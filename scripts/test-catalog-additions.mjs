import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { once } from "node:events";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { promisify } from "node:util";
import mongoose from "mongoose";
import { catalogExpansionReleases } from "../back-end/src/data/catalogExpansion.ts";
import { defaultClaims } from "../back-end/src/data/claims.ts";
import { Claim } from "../back-end/src/models/schemas/Claim.ts";
import { ClaimRefreshPromotion } from "../back-end/src/models/schemas/ClaimRefreshPromotion.ts";
import { ClaimSource } from "../back-end/src/models/schemas/ClaimSource.ts";
import { CoverageRequest } from "../back-end/src/models/schemas/CoverageRequest.ts";
import { SourceNoticeReview } from "../back-end/src/models/schemas/SourceNoticeReview.ts";
import { SourcePublication } from "../back-end/src/models/schemas/SourcePublication.ts";
import { publishApprovedSourceClaim } from "../back-end/src/utils/approvedReaderPublication.ts";
import { refreshDigest } from "../back-end/src/utils/claimRefreshPromotion.ts";
import { applyAdditions, prepareAdditions, rehearsalScope } from "./lib/catalog-additions.mjs";
import { fingerprint } from "./lib/catalog-review-publication.mjs";
import { startReplica } from "./lib/catalog-test-replica.mjs";

const execute = promisify(execFile);
const suffix = randomUUID().replaceAll("-", "");
const database = `catalog_rehearsal_${suffix}`;
const restored = `catalog_test_copy_${suffix}`;
const batches = { B26A: 1, B27A: 10, B28A: 8 };
const ids = [
	1690,
	2035,
	2072,
	2074,
	2075,
	2078,
	2211,
	2218,
	2219,
	2223,
	2300,
	2597,
	2598,
	2635,
	2637,
	2709,
	2710,
	2781
];

async function reconcile(expected) {
	for (const id of ids) {
		const seed = defaultClaims[id - 1];
		const release = catalogExpansionReleases.find(group => group.claims.some(row => row.topicSlug === seed.topicSlug && row.slug === seed.slug));
		assert.equal(await publishApprovedSourceClaim(seed, release.id), expected);
	}
}

async function inventory() {
	const data = {};
	for (const model of [
		Claim,
		ClaimSource,
		SourcePublication,
		CoverageRequest,
		SourceNoticeReview,
		ClaimRefreshPromotion
	]) {
		data[model.modelName] = await model.collection.find({}).sort({ _id: 1 }).toArray();
	}
	return data;
}

function checkPreserved(before, after) {
	assert.equal(after.Claim.length, 18);
	assert.equal(after.ClaimSource.length, before.ClaimSource.length + 19);
	assert.equal(after.ClaimRefreshPromotion.length, 3);
	for (const name of ["SourcePublication", "CoverageRequest", "SourceNoticeReview"]) {
		assert.deepEqual(after[name], before[name]);
	}
	for (const source of before.ClaimSource) {
		assert.deepEqual(after.ClaimSource.find(row => row._id.equals(source._id)), source);
	}
	for (const [index, claim] of before.Claim.entries()) {
		const { updatedAt, changeLog, ...fields } = after.Claim[index];
		assert.ok(updatedAt >= claim.updatedAt);
		assert.equal(changeLog.length, claim.changeLog.length + 1);
		assert.deepEqual(changeLog.slice(0, -1), claim.changeLog);
		assert.deepEqual({ ...fields, updatedAt: claim.updatedAt, changeLog: claim.changeLog }, {
			...claim,
			__v: (claim.__v ?? 0) + 1,
			sourceRevision: (claim.sourceRevision ?? 0) + 1
		});
	}
}

async function checkFailures(backupSha256) {
	await assert.rejects(prepareAdditions("15"), /reviewed additive batch/);
	const plan = await prepareAdditions("B27A");
	const approval = {
		kind: plan.kind,
		mode: "rehearsal",
		backupSha256,
		planSha256: refreshDigest(plan),
		approvalRef: "fixture-approval",
		restoreRef: "fixture-restore"
	};
	const entry = plan.entries.at(-1);
	const target = { _id: entry.sourceIds[0] };
	const baseline = fingerprint(await inventory());
	const stale = {
		...plan,
		preparedAt: new Date(0).toISOString()
	};
	await assert.rejects(applyAdditions(stale, {
		...approval,
		planSha256: refreshDigest(stale)
	}), /fresh additive plan/);
	const modified = JSON.parse(JSON.stringify(plan));
	modified.entries[0].append[0].candidate.url = "https://example.com/";
	await assert.rejects(applyAdditions(modified, {
		...approval,
		planSha256: refreshDigest(modified)
	}), /baseline changed/);
	const journal = { key: entry.key };
	await SourcePublication.collection.updateOne(journal, {
		$set: { state: "pending" }
	});
	await assert.rejects(applyAdditions(plan, approval), /journal/);
	await SourcePublication.collection.updateOne(journal, {
		$set: { state: "published" }
	});
	await SourceNoticeReview.collection.insertOne({ ...target, claim: entry.claimId });
	await assert.rejects(applyAdditions(plan, approval), /dependent review/);
	await SourceNoticeReview.collection.deleteOne(target);
	const partial = await ClaimSource.collection.insertOne({ ...entry.append[0].candidate, claim: entry.claimId });
	await assert.rejects(applyAdditions(plan, approval), /original citations/);
	await ClaimSource.collection.deleteOne({ _id: partial.insertedId });
	const receipts = ClaimRefreshPromotion.collection.name;
	await mongoose.connection.db.command({
		collMod: receipts,
		validator: { actorType: "reject-fixture" }
	});
	await assert.rejects(applyAdditions(plan, approval), { code: 121 });
	await mongoose.connection.db.command({ collMod: receipts, validator: {} });
	assert.equal(fingerprint(await inventory()), baseline);
}

async function checkRows(plan, receipt) {
	for (const [index, entry] of plan.entries.entries()) {
		const postimage = receipt.changes.postimages[index];
		for (const [offset, addition] of entry.append.entries()) {
			const source = await ClaimSource.findById(postimage.insertedIds[offset]).lean();
			assert.equal(source.claim.toString(), entry.claimId);
			for (const [field, value] of Object.entries(addition.candidate)) assert.deepEqual(source[field], value);
			assert.equal(source.citationCheckedAt ?? null, null);
			assert.deepEqual(source.statusSources ?? [], []);
		}
	}
}

async function exercise(uri, directory, backup, backupSha256, scopes) {
	const mode = scopes.size ? "publication" : "rehearsal";
	const command = async (...args) => {
		const result = await execute(process.execPath, [
			"--import",
			"tsx",
			"scripts/promote-catalog-additions.mjs",
			...args
		], {
			env: { MONGODB_URI: uri, PATH: process.env.PATH },
			timeout: 60000
		});
		return JSON.parse(result.stdout);
	};
	const before = await inventory();
	for (const [batch, count] of Object.entries(batches)) {
		const planPath = join(directory, `${mode}-${batch}.json`);
		const approvalPath = join(directory, `${mode}-${batch}-approval.json`);
		const preview = await command("--preview", "--batch", batch, "--plan", planPath);
		const plan = JSON.parse(await readFile(planPath, "utf8"));
		assert.equal(preview.planSha256, refreshDigest(plan));
		assert.equal(plan.entries.flatMap(entry => entry.append).length, count);
		const approval = {
			kind: plan.kind,
			mode,
			backupSha256,
			planSha256: preview.planSha256,
			approvalRef: "fixture-approval",
			restoreRef: "fixture-restore"
		};
		if (mode === "publication") {
			await assert.rejects(applyAdditions(plan, approval), /rehearsal evidence/);
			approval.rehearsalRef = "isolated-replay";
			approval.rehearsedScopeSha256 = scopes.get(batch);
		}
		await writeFile(approvalPath, JSON.stringify(approval), { mode: 0o600 });
		const apply = file => command("--apply", mode, "--plan", planPath, "--approval", approvalPath, "--backup", file);
		if (batch === "B26A") await assert.rejects(apply(planPath), /Backup digest mismatch/);
		assert.equal((await apply(backup)).status, "applied");
		const post = fingerprint(await inventory());
		const replay = await apply(backup);
		assert.equal(replay.status, "already_applied");
		assert.equal(fingerprint(await inventory()), post);
		if (mode === "rehearsal") {
			assert.equal(replay.rehearsedScopeSha256, rehearsalScope(plan, backupSha256));
			scopes.set(batch, replay.rehearsedScopeSha256);
		}
		const receipt = await ClaimRefreshPromotion.findById(preview.planSha256).lean();
		await checkRows(plan, receipt);
		await assert.rejects(prepareAdditions(batch), /Prior additive receipt/);
		const target = { _id: receipt.changes.postimages[0].insertedIds[0] };
		const original = await ClaimSource.collection.findOne(target);
		await ClaimSource.collection.deleteOne(target);
		await assert.rejects(applyAdditions(plan, approval), /postimage changed/);
		await ClaimSource.collection.insertOne(original);
	}
	const after = await inventory();
	checkPreserved(before, after);
	await reconcile("preserved");
	assert.equal(fingerprint(await inventory()), fingerprint(after));
}

process.umask(0o077);
await mkdir(".ai-work/runs", { recursive: true });
const directory = await mkdtemp(".ai-work/runs/catalog-additions-");
const child = {};
try {
	const uri = await startReplica(directory, child, database);
	await mongoose.connection.db.createCollection(ClaimRefreshPromotion.collection.name);
	await reconcile("published");
	const baseline = fingerprint(await inventory());
	const backup = join(directory, "fixture.archive");
	await execute("mongodump", [
		"--uri",
		uri,
		`--archive=${backup}`,
		"--gzip"
	]);
	const backupSha256 = createHash("sha256").update(await readFile(backup)).digest("hex");
	await checkFailures(backupSha256);
	const scopes = new Map();
	await exercise(uri, directory, backup, backupSha256, scopes);
	const copyUri = uri.replace(database, restored);
	await mongoose.disconnect();
	const recover = async () => {
		await execute("mongorestore", [
			"--uri",
			uri.replace(database, ""),
			`--archive=${backup}`,
			"--gzip",
			"--drop",
			"--stopOnError",
			`--nsFrom=${database}.*`,
			`--nsTo=${restored}.*`
		]);
		await mongoose.connect(copyUri, { autoCreate: false, autoIndex: false });
		assert.equal(fingerprint(await inventory()), baseline);
	};
	await recover();
	await exercise(copyUri, directory, backup, backupSha256, scopes);
	await mongoose.disconnect();
	await recover();
	console.log("Passed both modes on isolated copies: 3 batches, 18 articles, 19 additions, conflict rejection, rollback, replay and recovery.");
}
finally {
	await mongoose.disconnect();
	if (child.process?.pid && child.process.exitCode === null && child.process.signalCode === null) {
		const stopped = once(child.process, "exit");
		child.process.kill("SIGTERM");
		await stopped;
	}
	await rm(directory, { recursive: true, force: true });
}
