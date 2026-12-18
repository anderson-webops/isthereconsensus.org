import assert from "node:assert/strict";
import { execFile, spawn } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { once } from "node:events";
import { mkdir, mkdtemp, readFile, rm, stat, symlink, writeFile } from "node:fs/promises";
import net from "node:net";
import { join } from "node:path";
import process from "node:process";
import { setTimeout as delay } from "node:timers/promises";
import { promisify } from "node:util";
import mongoose from "mongoose";
import { observedEditorialCompletionBaseline } from "../back-end/src/data/claim-editorial-completion-baselines.ts";
import { defaultClaims } from "../back-end/src/data/claims.ts";
import { seedClaimFields, seedReviewDates } from "../back-end/src/data/seedClaims.ts";
import { Claim } from "../back-end/src/models/schemas/Claim.ts";
import { ClaimRefreshPromotion } from "../back-end/src/models/schemas/ClaimRefreshPromotion.ts";
import { ClaimSource } from "../back-end/src/models/schemas/ClaimSource.ts";
import { Topic } from "../back-end/src/models/schemas/Topic.ts";
import { createCatalogReviewProposal } from "../back-end/src/utils/catalogReviewProposal.ts";
import { refreshDigest } from "../back-end/src/utils/claimRefreshPromotion.ts";
import { applyCatalogBatch, prepareCatalogBatch } from "./lib/catalog-review-publication.mjs";

const execute = promisify(execFile);
const database = `catalog_rehearsal_${randomUUID().replaceAll("-", "")}`;
const receipts = ClaimRefreshPromotion.collection.name;
const holdIds = [
	26,
	72,
	169,
	238,
	345,
	521,
	593,
	611,
	612,
	613,
	721
];
const targets = createCatalogReviewProposal({ commit: "e2d51b44910da0fbdaac75de2871e7eecc181e2d", tree: "6dd5f8ec313998dab404a79bba4898ec94b6b617" }).targets;
const routes = new Map(defaultClaims.map((row, index) => [`${row.topicSlug}/${row.slug}`, index + 1]));
const selected = targets.map(row => routes.get(row.key)).filter(id => !holdIds.includes(id));
const articles = new Map();

async function startReplica(directory, child) {
	const server = net.createServer();
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	const host = `127.0.0.1:${server.address().port}`;
	await new Promise(done => server.close(done));
	const uri = `mongodb://${host}/${database}?directConnection=true`;
	child.process = spawn("mongod", [
		"--dbpath",
		directory,
		"--port",
		host.split(":")[1],
		"--bind_ip",
		"127.0.0.1",
		"--wiredTigerCacheSizeGB",
		"0.25",
		"--replSet",
		"catalogTest"
	], { stdio: "ignore" });
	await once(child.process, "spawn");
	const client = new mongoose.mongo.MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
	try {
		const admin = client.db("admin");
		await admin.command({
			replSetInitiate: {
				_id: "catalogTest",
				members: [
					{ _id: 0, host }
				]
			}
		});
		const limit = Date.now() + 30000;
		while (!(await admin.command({ hello: 1 })).isWritablePrimary) {
			assert.ok(Date.now() < limit);
			await delay(100);
		}
	}
	finally {
		await client.close();
	}
	await mongoose.connect(uri, { autoCreate: false, autoIndex: false });
	assert.equal(mongoose.connection.name, database);
	assert.equal(await mongoose.connection.db.listCollections().hasNext(), false);
	return uri;
}

function fixtureSource(item, claim, id) {
	const citation = new ClaimSource({ ...item, claim: claim._id });
	if (id === 96 && item.order <= 3) citation.statusSources.unshift("Crossref", "PubMed", "Europe PMC");
	if (id === 15 && item.order === 1) citation.citationCheckedAt = new Date("2026-07-02T22:33:57.000Z");
	return citation;
}

async function seedHistoricalSummaries() {
	const magnitudes = new Map([
		[129, "A 2024 JAMA review found 22 of 37 FDA-listed nononcologic surrogate markers had no eligible published meta-analysis; among pairs reporting r or R2, only 10 of 59 had at least one high-strength association. A 2019 oncology umbrella review found most settings had low, modest, or mixed correlations with overall survival."],
		[181, "NHTSA summarizes best-controlled fixed-camera studies as roughly 20% to 25% site-specific injury-crash reductions; the 2010 Cochrane review found reductions across all speed and crash studies it included, and a 2025 NYC quasi-experiment estimated 30% fewer collisions and 16% fewer injuries over seven months."]
	]);
	for (const id of [122, 129, 135, 167, 175, 181]) {
		const seed = defaultClaims[id - 1];
		const evidenceSummaries = magnitudes.has(id)
			? [
					{
						...seed.evidenceSummaries[0],
						magnitude: magnitudes.get(id)
					}
				]
			: observedEditorialCompletionBaseline(seed).evidenceSummaries;
		assert.ok(evidenceSummaries[0].magnitude.length > 280);
		await Claim.collection.updateOne({ _id: articles.get(id)._id }, {
			$set: { evidenceSummaries }
		});
	}
}

async function seed() {
	const topics = new Map();
	const sources = [];
	for (const id of [
		...selected,
		...holdIds,
		1
	]) {
		const row = defaultClaims[id - 1];
		const previous = observedEditorialCompletionBaseline(row);
		if (!topics.has(row.topicSlug)) topics.set(row.topicSlug, await Topic.create({ slug: row.topicSlug, title: row.topicSlug }));
		const claim = new Claim({
			...seedClaimFields(row),
			uncertaintyDrivers: previous.uncertaintyDrivers,
			...([20, 89, 97, 98].includes(id) && { uncertaintySummary: previous.uncertaintySummary }),
			...seedReviewDates(row),
			status: "published",
			topic: topics.get(row.topicSlug)._id,
			slug: row.slug,
			publishedAt: new Date("2026-12-01T12:00:00Z"),
			maintenance: { revision: 2, history: [] }
		});
		if (row.status === "draft") {
			claim.changeLog = [
				{ date: claim.publishedAt, kind: "publication", summary: "Fixture publication." }
			];
		}
		if ([101, 127].includes(id)) claim.uncertaintySummary = "The core direction of this claim is stable across the highest-weight sources. Most remaining uncertainty is about subgroup boundaries, effect size, or how the answer travels across settings, not whether the core conclusion reverses.";
		articles.set(id, claim);
		for (const item of row.sources) sources.push(fixtureSource(item, claim, id));
	}
	await Claim.insertMany([
		...articles.values()
	]);
	await seedHistoricalSummaries();
	await ClaimSource.insertMany(sources);
	await mongoose.connection.db.collection("readerfeedbacks").insertOne({ note: "Private fixture" });
	await ClaimSource.collection.createIndex({ claim: 1, order: 1 });
}

async function fingerprint() {
	const collections = await mongoose.connection.db.listCollections().toArray();
	const hashes = {};
	for (const { name } of collections) {
		const collection = mongoose.connection.db.collection(name);
		hashes[name] = refreshDigest({
			documents: await collection.find().sort({ _id: 1 }).toArray(),
			indexes: await collection.indexes()
		});
	}
	return hashes;
}

function evidence(plan, backupSha256) {
	return {
		mode: "rehearsal",
		planSha256: refreshDigest(plan),
		backupSha256,
		restoreRef: "fixture-restore",
		reconciliationRef: "fixture-overlap-check",
		approvalRef: "fixture-approval"
	};
}

async function checkRetainedReviews(backupSha256) {
	const history = JSON.parse(await readFile(new URL("../docs/living-evidence-publication-2026-09-13.json", import.meta.url), "utf8"));
	const reviewed = history.articles.map(row => routes.get(row.key)).filter(id => selected.includes(id));
	assert.equal(reviewed.length, 14);
	assert.equal(selected.filter(id => !reviewed.includes(id)).length, 629);
	const plan = await prepareCatalogBatch([15, 96]);
	const result = await Claim.collection.updateMany({
		_id: {
			$in: reviewed.map(id => articles.get(id)._id)
		}
	}, {
		$set: { reviewDateBasis: "editorial_review" }
	});
	assert.equal(result.modifiedCount, reviewed.length);
	const retained = await fingerprint();
	for (const id of reviewed) await assert.rejects(prepareCatalogBatch([15, id]), /retained review/);
	await assert.rejects(applyCatalogBatch(plan, evidence(plan, backupSha256)), /retained review/);
	await prepareCatalogBatch([15, 101, 127]);
	assert.deepEqual(await fingerprint(), retained);
}

async function checkConflicts(backupSha256) {
	for (const id of holdIds) await assert.rejects(prepareCatalogBatch([id]), /on hold/);
	for (const ids of [
		[],
		[6, 6],
		selected.slice(0, 21),
		[3002]
	]) await assert.rejects(prepareCatalogBatch(ids));
	const plan = await prepareCatalogBatch([6, 10, 98, 123, 414]);
	const approval = evidence(plan, backupSha256);
	await assert.rejects(applyCatalogBatch(plan, { ...approval, reconciliationRef: undefined }), /reconciliation reference/);
	await assert.rejects(applyCatalogBatch(plan, { ...approval, mode: "publication" }), /rehearsal evidence/);
	await assert.rejects(applyCatalogBatch(plan, {
		...approval,
		mode: "publication",
		rehearsalRef: "other-record",
		rehearsedScopeSha256: "0".repeat(64)
	}), /Rehearsal scope/);
	const ordinaryDatabase = { ...plan, database: "ordinary_catalog" };
	await assert.rejects(applyCatalogBatch(ordinaryDatabase, evidence(ordinaryDatabase, backupSha256)), /dedicated catalog_rehearsal/);
	await assert.rejects(applyCatalogBatch(plan, {
		...approval,
		planSha256: "0".repeat(64)
	}), /mismatch/);
	const otherDatabase = {
		...plan,
		target: "0".repeat(64)
	};
	await assert.rejects(applyCatalogBatch(otherDatabase, evidence(otherDatabase, backupSha256)), /Database identity/);
	const changed = JSON.parse(JSON.stringify(plan));
	changed.entries[0].change.fields.bottomLine = "Unapproved";
	await assert.rejects(applyCatalogBatch(changed, evidence(changed, backupSha256)), /changed after preview/);
	const stale = await prepareCatalogBatch([6], "2020-01-01T00:00:00.000Z");
	await assert.rejects(applyCatalogBatch(stale, evidence(stale, backupSha256)), /fresh plan/);
	const filter = { _id: articles.get(6)._id };
	await Claim.collection.updateOne(filter, {
		$set: { "maintenance.revision": 3 }
	});
	await assert.rejects(applyCatalogBatch(plan, approval), /changed after preview/);
	await Claim.collection.updateOne(filter, {
		$set: { "maintenance.revision": 2 }
	});
	await Claim.collection.updateOne(filter, {
		$set: {
			reviewedBy: new mongoose.Types.ObjectId()
		}
	});
	await assert.rejects(prepareCatalogBatch([6]), /retained review/);
	await Claim.collection.updateOne(filter, {
		$unset: { reviewedBy: 1 }
	});
	const overlap = { _id: articles.get(101)._id };
	await Claim.collection.updateOne(overlap, {
		$set: { uncertaintySummary: "Independent new finding." }
	});
	await assert.rejects(prepareCatalogBatch([101]), /reader baseline/);
	await Claim.collection.updateOne(overlap, {
		$set: { uncertaintySummary: articles.get(101).uncertaintySummary }
	});
	const source = { claim: articles.get(123)._id, order: 3 };
	await ClaimSource.collection.updateOne(source, {
		$set: { citationStatus: "retracted" }
	});
	await assert.rejects(prepareCatalogBatch([123]), /citation baseline/);
	await ClaimSource.collection.updateOne(source, {
		$set: { citationStatus: "current" }
	});
	const citation = await ClaimSource.findOne(source);
	const checks = mongoose.connection.db.collection("sourceintegritychecks");
	await checks.insertOne({ source: citation._id });
	await assert.rejects(prepareCatalogBatch([123]), /prior source check/);
	await checks.drop();
	const reviews = mongoose.connection.db.collection("sourcenoticereviews");
	await reviews.insertOne({ _id: citation._id, decision: "addressed" });
	await assert.rejects(prepareCatalogBatch([123]), /existing landscape or notice review/);
	await reviews.drop();
	const publications = mongoose.connection.db.collection("sourcepublications");
	await publications.insertOne({
		sourceIds: [citation._id]
	});
	await assert.rejects(prepareCatalogBatch([123]), /retained source reference/);
	await publications.drop();
	await mongoose.connection.db.command({
		collMod: receipts,
		validator: { actorType: "never" }
	});
	await assert.rejects(applyCatalogBatch(plan, approval), error => error.code === 121);
	await mongoose.connection.db.command({ collMod: receipts, validator: {} });
	assert.equal(await ClaimRefreshPromotion.countDocuments(), 0);
}

async function checkCommand(uri, directory, backup, backupSha256, mode, rehearsedScopeSha256) {
	const plan = join(directory, `plan-${mode}.json`);
	const approval = join(directory, `approval-${mode}.json`);
	const command = (...args) => execute(process.execPath, [
		"--import",
		"tsx",
		"scripts/promote-catalog-review.mjs",
		...args
	], {
		env: { PATH: process.env.PATH, MONGODB_URI: uri },
		timeout: 60000
	});
	const preview = [
		"--preview",
		"--ids",
		"15,96,101,127,754",
		"--plan",
		plan
	];
	const apply = [
		"--apply",
		mode,
		"--plan",
		plan,
		"--approval",
		approval,
		"--backup",
		backup
	];
	const result = await command(...preview);
	assert.equal((await stat(plan)).mode & 0o777, 0o600);
	const batch = JSON.parse(await readFile(plan, "utf8"));
	assert.equal(JSON.parse(result.stdout).planSha256, refreshDigest(batch));
	assert.equal(batch.entries.filter(item => item.change.reconciled.length).length, 2);
	await assert.rejects(command(...preview));
	const record = {
		...evidence(batch, backupSha256),
		mode,
		...(mode === "publication" && { rehearsalRef: "owned-fixture-only", rehearsedScopeSha256 })
	};
	await writeFile(approval, JSON.stringify({
		...record,
		backupSha256: "0".repeat(64)
	}), { mode: 0o600 });
	await assert.rejects(command(...apply), /Backup digest mismatch/);
	await writeFile(approval, JSON.stringify(record));
	const link = join(directory, `link-${mode}`);
	await symlink(plan, link);
	await assert.rejects(command(...apply.map(value => value === plan
		? link
		: value)));
	assert.equal(JSON.parse((await command(...apply)).stdout).status, "applied");
	const corrected = await ClaimSource.findOne({ claim: articles.get(96)._id, order: 3 });
	assert.deepEqual([
		...corrected.statusSources.slice(0, 3)
	], ["Crossref", "PubMed", "Europe PMC"]);
	assert.ok(corrected.statusSources.length >= 6);
	const after = await fingerprint();
	const replay = JSON.parse((await command(...apply)).stdout);
	assert.equal(replay.status, "already_applied");
	assert.deepEqual(await fingerprint(), after);
	await Claim.collection.updateOne({ _id: articles.get(101)._id }, {
		$set: { bottomLine: "Later edit" }
	});
	await assert.rejects(command(...apply), /changed since publication/);
	return replay.rehearsedScopeSha256;
}

async function checkCatalog(backupSha256) {
	assert.equal(selected.length, 643);
	const prior = await Claim.findById(articles.get(122)._id).lean();
	assert.ok(prior.evidenceSummaries[0].magnitude.length > 280);
	let batches = 0;
	for (let offset = 0; offset < selected.length; offset += 20) {
		const ids = selected.slice(offset, offset + 20);
		const plan = await prepareCatalogBatch(ids);
		const approval = evidence(plan, backupSha256);
		assert.equal(await applyCatalogBatch(plan, approval), "applied");
		assert.equal(await applyCatalogBatch(plan, approval), "already_applied");
		batches++;
	}
	assert.equal(await ClaimRefreshPromotion.countDocuments(), batches);
	const current = await Claim.findById(articles.get(122)._id).lean();
	assert.deepEqual(current.evidenceSummaries, prior.evidenceSummaries);
	for (const id of [...holdIds, 1]) {
		const article = await Claim.findById(articles.get(id)._id);
		assert.equal(article.readerUpdates.length, 0);
	}
	const corrections = await Claim.countDocuments({ "readerUpdates.0.kind": "correction" });
	assert.ok(corrections > 0 && corrections < 643);
	assert.equal(await Claim.countDocuments({ __v: 1 }), 643);
	assert.equal(await mongoose.connection.db.collection("readerfeedbacks").countDocuments({ note: "Private fixture" }), 1);
	console.log(JSON.stringify({
		applied: selected.length,
		replayed: selected.length,
		held: holdIds.length,
		corrections,
		batches
	}));
}

await mkdir(".ai-work/runs", { recursive: true });
const directory = await mkdtemp(".ai-work/runs/catalog-publication-");
const child = {};
try {
	const uri = await startReplica(directory, child);
	await seed();
	const initial = await fingerprint();
	const plan = await prepareCatalogBatch([6]);
	assert.deepEqual(await fingerprint(), initial);
	await assert.rejects(applyCatalogBatch(plan, evidence(plan, "0".repeat(64))), /receipt collection/);
	await mongoose.connection.db.createCollection(receipts);
	const before = await fingerprint();
	const backup = join(directory, "fixture.archive");
	process.umask(0o077);
	await execute("mongodump", [
		"--uri",
		uri,
		`--archive=${backup}`,
		"--gzip"
	]);
	const backupSha256 = createHash("sha256").update(await readFile(backup)).digest("hex");
	const restore = async () => {
		await execute("mongorestore", [
			"--uri",
			uri,
			`--archive=${backup}`,
			"--gzip",
			"--drop",
			"--stopOnError"
		]);
		assert.deepEqual(await fingerprint(), before);
	};
	await restore();
	await checkConflicts(backupSha256);
	assert.deepEqual(await fingerprint(), before);
	await checkRetainedReviews(backupSha256);
	await restore();
	const scope = await checkCommand(uri, directory, backup, backupSha256, "rehearsal");
	assert.match(scope, /^[a-f0-9]{64}$/);
	await restore();
	await checkCommand(uri, directory, backup, backupSha256, "publication", scope);
	await restore();
	await checkCatalog(backupSha256);
	await restore();
	console.log("Catalog rehearsal, replay, failure rollback and archive restoration passed.");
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
