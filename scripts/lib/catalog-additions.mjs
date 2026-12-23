import { readFileSync } from "node:fs";
import mongoose from "mongoose";
import { catalogExpansionReleases } from "../../back-end/src/data/catalogExpansion.ts";
import { defaultClaims } from "../../back-end/src/data/claims.ts";
import { Claim } from "../../back-end/src/models/schemas/Claim.ts";
import { ClaimRefreshPromotion } from "../../back-end/src/models/schemas/ClaimRefreshPromotion.ts";
import { ClaimRevision } from "../../back-end/src/models/schemas/ClaimRevision.ts";
import { ClaimSource } from "../../back-end/src/models/schemas/ClaimSource.ts";
import { CoverageRequest } from "../../back-end/src/models/schemas/CoverageRequest.ts";
import { EvidenceLandscapeReview } from "../../back-end/src/models/schemas/EvidenceLandscapeReview.ts";
import { SourceIntegrityCheck } from "../../back-end/src/models/schemas/SourceIntegrityCheck.ts";
import { SourceNoticeReview } from "../../back-end/src/models/schemas/SourceNoticeReview.ts";
import { SourcePublication } from "../../back-end/src/models/schemas/SourcePublication.ts";
import { approvedReaderDraft } from "../../back-end/src/utils/approvedReaderPublication.ts";
import { refreshDigest } from "../../back-end/src/utils/claimRefreshPromotion.ts";
import { getPublicClaimReadiness, summarizeClaimSourceReadiness } from "../../back-end/src/utils/publicClaimReadiness.ts";
import { readerExpansionValueHash } from "../../back-end/src/utils/readerExpansionProposal.ts";
import {
	checkAppendBaseline,
	fingerprint,
	matchVersion,
	requireMatch,
	reviewedCatalogTarget,
	snapshot,
	targetIdentity
} from "./catalog-review-publication.mjs";

const kind = "catalog-additive-citations-2026-12-v1";
const implementationSha256 = refreshDigest([
	"../promote-catalog-additions.mjs",
	"./catalog-additions.mjs",
	"./catalog-command.mjs",
	"./catalog-review-publication.mjs",
	"../../package-lock.json"
].map(path => readFileSync(new URL(path, import.meta.url), "utf8")));
const batches = new Map([
	[
		"B26A",
		{
			ids: [1690],
			hash: "93e27b0f9bf255d0b577ec627a794d06afdd21ab748ccf7b262a754a4064ca2b"
		}
	],
	[
		"B27A",
		{
			ids: [
				2035,
				2072,
				2074,
				2075,
				2078,
				2211,
				2218,
				2219,
				2223
			],
			hash: "de6155fad772ec4fd5a5f37947006d836b9b75c9e7459706710ddce5ae304fca"
		}
	],
	[
		"B28A",
		{
			ids: [
				2300,
				2597,
				2598,
				2635,
				2637,
				2709,
				2710,
				2781
			],
			hash: "1ed3ffe144493cca56c7bc646aca8e1799d87a989b34a97759097fb1f947f74e"
		}
	]
]);

function reviewedRows(batch) {
	const definition = batches.get(batch);
	requireMatch(definition, "Select one reviewed additive batch.");
	const rows = definition.ids.map((article) => {
		const target = reviewedCatalogTarget(article);
		const append = [];
		for (const proposed of target.proposedSources) {
			const retained = target.expectedSources.find(row => row.order === proposed.order);
			if (retained.url === proposed.url) continue;
			const candidate = { ...proposed, order: target.expectedSources.length + append.length + 1 };
			delete candidate.citationCheckedAt;
			delete candidate.statusSources;
			append.push({ retainedOrder: retained.order, retainedUrl: retained.url, candidate });
		}
		return {
			article,
			key: target.key,
			publicBaselineSourceSha256: refreshDigest(target.expectedSources),
			append,
			deferredArticleFields: target.changedFields
		};
	});
	requireMatch(refreshDigest(rows) === definition.hash, "Additive selection or payload changed.");
	return rows;
}

function ready(claim, sources) {
	requireMatch(getPublicClaimReadiness(claim, summarizeClaimSourceReadiness(sources)).isReady, "Article is not public-ready.");
}

async function readState(article, session) {
	const { key, claim, sources } = await snapshot(article, session);
	const ids = sources.map(row => row._id);
	const journals = await SourcePublication.find({
		$or: [
			{ key },
			{ claimId: claim._id },
			{
				sourceIds: { $in: ids }
			}
		]
	}).limit(2).session(session).lean();
	const journal = journals[0];
	const seed = defaultClaims[article - 1];
	const release = catalogExpansionReleases.find(group => group.claims.some(row => row.topicSlug === seed.topicSlug && row.slug === seed.slug));
	requireMatch(journals.length === 1 && journal.state === "published" && journal.publishedAt
		&& journal.key === key && journal.claimId.equals(claim._id) && release && journal.releaseId === release.id
		&& journal.contentHash === readerExpansionValueHash({
			fields: approvedReaderDraft(seed, claim.topic),
			sources: seed.sources
		})
		&& journal.sourceIds.length === seed.sources.length && journal.sourceIds.every((id, index) => id.equals(ids[index])), `#${article}: published source journal or retained identities differ.`);
	const coverage = await CoverageRequest.findById(journal.coverageId).session(session).lean();
	requireMatch(coverage?.claimId?.equals(claim._id) && coverage.topicId?.equals(claim.topic) && coverage.status === "published", `#${article}: coverage link changed.`);
	requireMatch(!await ClaimRevision.exists({ claim: claim._id }).session(session)
		&& !await EvidenceLandscapeReview.exists({
			$or: [
				{ claimId: claim._id },
				{
					"snapshot.sourceEvidenceProfiles.claimSourceId": { $in: ids }
				}
			]
		}).session(session)
		&& !await Claim.exists({
			"evidenceLandscape.boundaryConditions.sourceIds": { $in: ids }
		}).session(session)
		&& !await SourceIntegrityCheck.exists({
			$or: [
				{ claim: claim._id },
				{
					source: { $in: ids }
				}
			]
		}).session(session)
		&& !await SourceNoticeReview.exists({
			$or: [
				{ claim: claim._id },
				{
					_id: { $in: ids }
				}
			]
		}).session(session), `#${article}: dependent review or source check requires reconciliation.`);
	ready(claim, sources);
	return {
		id: article,
		key,
		claim,
		sources,
		linked: fingerprint({ journal, coverage })
	};
}

function databaseIdentity() {
	return targetIdentity([SourcePublication, CoverageRequest, ClaimRefreshPromotion]);
}

async function bind(batch, preparedAt, target, session) {
	const entries = [];
	const states = [];
	const rows = reviewedRows(batch);
	requireMatch(!await ClaimRefreshPromotion.exists({
		"changes.kind": kind,
		"selection": {
			$in: rows.map(row => row.key)
		}
	}).session(session), "Prior additive receipt exists. Replay its exact plan.");
	for (const row of rows) {
		const state = await readState(row.article, session);
		checkAppendBaseline(state);
		const { claim, sources } = state;
		const projected = [...sources];
		for (const { candidate } of row.append) {
			requireMatch(!projected.some(current => current.order === candidate.order
				|| ["url", "doi", "pmid", "pmcid"].some(field => candidate[field] && current[field] === candidate[field])), `#${row.article}: occupied citation order or identity.`);
			const addition = new ClaimSource({ ...candidate, claim: claim._id });
			await addition.validate();
			projected.push(addition.toObject());
		}
		ready(claim, projected);
		entries.push({
			...row,
			claimId: claim._id,
			version: claim.__v,
			sourceIds: sources.map(source => source._id),
			beforeSha256: fingerprint(state)
		});
		states.push(state);
	}
	const plan = {
		kind,
		implementationSha256,
		batch,
		definitionHash: batches.get(batch).hash,
		ids: entries.map(entry => entry.article),
		database: mongoose.connection.name,
		target,
		preparedAt,
		entries
	};
	return { plan, states };
}

export async function prepareAdditions(batch) {
	return (await bind(batch, new Date().toISOString(), await databaseIdentity(), null)).plan;
}

export function rehearsalScope(plan, backupSha256) {
	return refreshDigest({
		kind,
		implementationSha256,
		batch: plan.batch,
		definitionHash: plan.definitionHash,
		backupSha256,
		entries: plan.entries
	});
}

function checkApproval(plan, approval) {
	const { mode, backupSha256, planSha256, approvalRef, restoreRef, rehearsalRef, rehearsedScopeSha256 } = approval;
	const reference = value => typeof value === "string" && /^[a-z0-9][\w.:/-]{2,159}$/i.test(value);
	requireMatch(plan.kind === kind && approval.kind === kind && plan.implementationSha256 === implementationSha256
		&& plan.database === mongoose.connection.name && refreshDigest(plan) === planSha256
		&& batches.has(plan.batch) && plan.definitionHash === batches.get(plan.batch).hash
		&& refreshDigest(plan.ids) === refreshDigest(batches.get(plan.batch).ids), "Additive plan or target mismatch.");
	requireMatch(reference(approvalRef) && reference(restoreRef) && typeof backupSha256 === "string"
		&& /^[a-f0-9]{64}$/.test(backupSha256), "Backup and approval references required.");
	const isolated = /^catalog_rehearsal_\w+$/.test(plan.database);
	if (mode === "rehearsal") {
		requireMatch(isolated && rehearsalRef === undefined && rehearsedScopeSha256 === undefined, "A dedicated rehearsal database is required.");
	}
	else {
		requireMatch(mode === "publication" && !isolated && reference(rehearsalRef)
			&& rehearsedScopeSha256 === rehearsalScope(plan, backupSha256), "Matching additive rehearsal evidence required.");
	}
}

async function appendArticle(before, entry, appliedAt, session) {
	const { claim, sources, id } = before;
	const inserted = [];
	for (const { candidate } of entry.append) {
		const source = new ClaimSource({
			...candidate,
			claim: claim._id,
			createdAt: appliedAt,
			updatedAt: appliedAt
		});
		await source.save({ session, timestamps: false });
		inserted.push(source.toObject());
	}
	const history = {
		kind: "update",
		date: appliedAt,
		summary: inserted.length === 1
			? "Added a supporting citation."
			: "Added two supporting citations."
	};
	const result = await Claim.updateOne({
		...matchVersion(claim),
		status: "published"
	}, {
		$inc: { __v: 1, sourceRevision: 1 },
		$set: { updatedAt: appliedAt },
		$push: { changeLog: history }
	}, { session, timestamps: false, runValidators: true });
	requireMatch(result.matchedCount === 1, `#${id}: article changed concurrently.`);
	const expected = {
		...before,
		claim: {
			...claim,
			__v: (claim.__v ?? 0) + 1,
			sourceRevision: (claim.sourceRevision ?? 0) + 1,
			updatedAt: appliedAt,
			changeLog: [
				...(claim.changeLog ?? []),
				history
			]
		},
		sources: [
			...sources,
			...inserted
		]
	};
	const after = await readState(id, session);
	requireMatch(fingerprint(expected) === fingerprint(after), `#${id}: additive readback mismatch.`);
	return {
		id,
		insertedIds: inserted.map(row => row._id),
		afterSha256: fingerprint(after)
	};
}

async function verifyReplay(plan, approval, receipt, session) {
	requireMatch(receipt.definitionHash === plan.definitionHash && receipt.backupSha256 === approval.backupSha256
		&& receipt.changes.approvalHash === refreshDigest(approval) && receipt.changes.kind === kind
		&& refreshDigest(receipt.selection) === refreshDigest(plan.entries.map(row => row.key))
		&& refreshDigest(receipt.before) === refreshDigest(plan.entries)
		&& receipt.changes.postimages.length === plan.ids.length, "Receipt or approval mismatch.");
	for (const [index, id] of plan.ids.entries()) {
		const post = receipt.changes.postimages[index];
		const state = await readState(id, session);
		const inserted = state.sources.slice(plan.entries[index].sourceIds.length);
		requireMatch(post.id === id && post.afterSha256 === fingerprint(state) && state.claim.updatedAt.getTime() === receipt.appliedAt.getTime()
			&& inserted.length === plan.entries[index].append.length
			&& refreshDigest(post.insertedIds) === refreshDigest(inserted.map(row => row._id)), `#${id}: publication postimage changed.`);
	}
	return "already_applied";
}

export async function applyAdditions(plan, approval) {
	checkApproval(plan, approval);
	const target = await databaseIdentity();
	requireMatch(plan.target === target, "Database identity differs from preview.");
	const hello = await mongoose.connection.db.admin().command({ hello: 1 });
	requireMatch(hello.setName || hello.msg === "isdbgrid", "MongoDB transactions are required.");
	const session = await mongoose.startSession();
	try {
		return await session.withTransaction(async () => {
			const receipt = await ClaimRefreshPromotion.findById(approval.planSha256).session(session).lean();
			if (receipt) return verifyReplay(plan, approval, receipt, session);
			const age = Date.now() - Date.parse(plan.preparedAt);
			requireMatch(age >= 0 && age <= 86400000, "Prepare a fresh additive plan.");
			const fresh = await bind(plan.batch, plan.preparedAt, target, session);
			requireMatch(refreshDigest(fresh.plan) === approval.planSha256, "Additive baseline changed after preview.");
			const appliedAt = new Date();
			const postimages = [];
			for (const [index, before] of fresh.states.entries()) {
				postimages.push(await appendArticle(before, fresh.plan.entries[index], appliedAt, session));
			}
			await new ClaimRefreshPromotion({
				_id: approval.planSha256,
				appliedAt,
				actorType: "system",
				operatorNote: `${kind} ${plan.batch} ${approval.mode}: ${approval.approvalRef}; restore: ${approval.restoreRef}; rehearsal: ${approval.rehearsalRef ?? "in progress"}`,
				backupSha256: approval.backupSha256,
				definitionHash: plan.definitionHash,
				selection: plan.entries.map(row => row.key),
				before: fresh.plan.entries,
				changes: {
					kind,
					approvalHash: refreshDigest(approval),
					postimages
				}
			}).save({ session });
			return "applied";
		}, {
			readConcern: { level: "snapshot" },
			writeConcern: { w: "majority" },
			readPreference: "primary",
			maxCommitTimeMS: 10000,
			timeoutMS: 60000
		});
	}
	finally {
		await session.endSession();
	}
}
