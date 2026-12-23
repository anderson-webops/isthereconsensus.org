import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";
import mongoose from "mongoose";
import { observedEditorialCompletionBaseline } from "../../back-end/src/data/claim-editorial-completion-baselines.ts";
import { defaultClaims } from "../../back-end/src/data/claims.ts";
import { Claim } from "../../back-end/src/models/schemas/Claim.ts";
import { ClaimRefreshPromotion } from "../../back-end/src/models/schemas/ClaimRefreshPromotion.ts";
import { ClaimSource } from "../../back-end/src/models/schemas/ClaimSource.ts";
import { EvidenceLandscapeReview } from "../../back-end/src/models/schemas/EvidenceLandscapeReview.ts";
import { SourceIntegrityCheck } from "../../back-end/src/models/schemas/SourceIntegrityCheck.ts";
import { SourceNoticeReview } from "../../back-end/src/models/schemas/SourceNoticeReview.ts";
import { SourcePublication } from "../../back-end/src/models/schemas/SourcePublication.ts";
import { Topic } from "../../back-end/src/models/schemas/Topic.ts";
import { createCatalogReviewProposal } from "../../back-end/src/utils/catalogReviewProposal.ts";
import { canonicalRefreshJSON, RefreshConflict, refreshDigest } from "../../back-end/src/utils/claimRefreshPromotion.ts";
import { getPublicClaimReadiness, summarizeClaimSourceReadiness } from "../../back-end/src/utils/publicClaimReadiness.ts";
import { planReaderPublication } from "../../back-end/src/utils/readerUpdates.ts";

const source = {
	commit: "e2d51b44910da0fbdaac75de2871e7eecc181e2d",
	tree: "6dd5f8ec313998dab404a79bba4898ec94b6b617"
};
const definitionHash = "f8d8256caf3a5dcfb748833be7210a9181782fda69455064bb558941030ce513";
const proposal = createCatalogReviewProposal(source);
const numbers = new Map(defaultClaims.map((claim, index) => [`${claim.topicSlug}/${claim.slug}`, index + 1]));
const targets = new Map(proposal.targets.map(target => [
	numbers.get(target.key),
	target
]));
const holds = new Set([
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
]);
const legacyUncertainty = "The core direction of this claim is stable across the highest-weight sources. Most remaining uncertainty is about subgroup boundaries, effect size, or how the answer travels across settings, not whether the core conclusion reverses.";
const replacements = new Set([
	78,
	407,
	414,
	437,
	547,
	574,
	589,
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
]);
const sourceFields = [
	"order",
	"title",
	"year",
	"kind",
	"stance",
	"publisher",
	"url",
	"doi",
	"pmid",
	"pmcid",
	"note",
	"appraisal",
	"isAnchor",
	"citationStatus",
	"citationCheckedAt",
	"statusSources"
];
const ordinaryDefaults = new ClaimSource().toObject();
const ordinaryProfile = ordinaryDefaults.evidenceProfile;
const maxBytes = 8 * 1024 * 1024;

function requireMatch(condition, reason) {
	if (!condition) throw new RefreshConflict(reason);
}

function same(left, right) {
	return canonicalRefreshJSON(left ?? null) === canonicalRefreshJSON(right ?? null);
}

function fingerprint(value) {
	return refreshDigest(mongoose.mongo.BSON.EJSON.serialize(value, { relaxed: false }));
}

async function targetIdentity(extra = []) {
	requireMatch(Claim.db === mongoose.connection, "Use the locked workspace installation.");
	const names = [Topic, Claim, ClaimSource, ...extra].map(model => model.collection.name);
	const collections = await mongoose.connection.db.listCollections({
		name: { $in: names },
		type: "collection"
	}).toArray();
	requireMatch(collections.length === names.length && collections.every(row => row.info?.uuid), "Expected existing catalog collections.");
	return fingerprint(Object.fromEntries(collections.map(row => [row.name, row.info.uuid])));
}

const identities = Array.from(targets, ([id, target]) => [id, target.key]);
requireMatch(proposal.contentSha256 === definitionHash && targets.size === 654
	&& createHash("sha256").update(JSON.stringify(identities)).digest("hex") === "62d4b48b7ed72aa5b46e526939649ab779b5f8c9d681cc01de978b2ef4d253a5", "Catalog or route numbering changed.");

function select(ids) {
	requireMatch(Array.isArray(ids) && ids.length >= 1 && ids.length <= 20 && new Set(ids).size === ids.length, "Select 1 to 20 distinct article numbers.");
	for (const id of ids) {
		requireMatch(targets.has(id), "Article outside the reviewed proposal.");
		requireMatch(!holds.has(id), `Article #${id} remains on hold.`);
	}
}

async function snapshot(id, session) {
	const { key } = targets.get(id);
	const [topicSlug, slug] = key.split("/");
	const topics = await Topic.find({ slug: topicSlug }).limit(2).session(session).lean();
	requireMatch(topics.length === 1, `#${id}: topic mismatch.`);
	const claims = await Claim.find({ topic: topics[0]._id, slug }).select("+maintenance").limit(2).session(session).lean();
	requireMatch(claims.length === 1 && claims[0].status === "published", `#${id}: expected one published article.`);
	const claim = claims[0];
	const sources = await ClaimSource.find({ claim: claim._id }).select("+integrityMonitoring").sort({ order: 1, _id: 1 }).limit(101).session(session).lean();
	return {
		id,
		key,
		claim,
		sources,
		fingerprint: fingerprint({ claim, sources })
	};
}

function matchesSourceField(id, row, field, expected) {
	const stored = row[field] === undefined
		? ordinaryDefaults[field]
		: row[field];
	if (same(stored, expected)) return true;
	if (field === "citationCheckedAt" && id === 15 && row.order === 1) return same(stored, "2026-07-02T22:33:57.000Z");
	if (field !== "statusSources") return false;
	const retainedLabels = ([90, 96].includes(id) && row.order <= 3)
		|| (id === 104 && row.order <= 2) || (id === 202 && row.pmid === "29897866");
	return retainedLabels && same(stored, [
		"Crossref",
		"PubMed",
		"Europe PMC",
		...expected
	]);
}

function sourcePatch(id, row, before, after) {
	const fields = {};
	const unset = {};
	for (const field of sourceFields) {
		const expected = before[field];
		requireMatch(matchesSourceField(id, row, field, expected), `#${id}:${row.order}: citation baseline differs in ${field}.`);
		if (!after || same(expected, after[field])) continue;
		if (field === "year" && after.year === undefined) unset.year = 1;
		else fields[field] = after[field];
	}
	return { fields, unset };
}

function checkSource(id, row, baseline, proposed) {
	const label = `#${id}:${row.order}`;
	const before = new ClaimSource(baseline).toObject();
	const after = proposed && new ClaimSource(proposed).toObject();
	const replaces = after && replacements.has(id) && before.url !== after.url;
	const changedDoi = after && before.doi && before.doi !== after.doi;
	const { fields, unset } = sourcePatch(id, row, before, after);
	if (!after || replaces || changedDoi) {
		requireMatch(!row.integrityMonitoring && before.citationStatus === "current", `${label}: retained monitoring or warning.`);
	}
	const modified = Object.keys(fields).length || unset.year;
	if (!after || modified) {
		requireMatch(same(row.evidenceProfile ?? ordinaryProfile, ordinaryProfile), `${label}: retained evidence assessment.`);
	}
	if (!after || replaces) return { remove: row._id, insert: proposed };
	if (!modified) return {};
	if (fields.statusSources && !changedDoi && before.url === after.url) {
		fields.statusSources = [
			...new Set([
				...(row.statusSources ?? []),
				...after.statusSources
			])
		];
	}
	return {
		update: { sourceId: row._id, fields, unset },
		changedDoi
	};
}

const retainedText = new Map([
	[20, "72a39647e55c1dc39f36d19ce3e6239a5ce21b4c0aa7b1d9fd787f1a8d4bba43"],
	[89, "0b6b9fd85ef82ab5f1b39925b31c47c5b0c609ba00dbfef317326ed3c24e963c"],
	[97, "0b6b9fd85ef82ab5f1b39925b31c47c5b0c609ba00dbfef317326ed3c24e963c"],
	[98, "0b6b9fd85ef82ab5f1b39925b31c47c5b0c609ba00dbfef317326ed3c24e963c"],
	[122, "d4b17d116b11a1e8938a9c36c37028f521de4da200e519999ae05e1b464841f3"],
	[128, "72a39647e55c1dc39f36d19ce3e6239a5ce21b4c0aa7b1d9fd787f1a8d4bba43"],
	[129, "dc1d578068306be6e1b403182c90f3e41a076544d648ae1cf013fb036cf77599"],
	[134, "72a39647e55c1dc39f36d19ce3e6239a5ce21b4c0aa7b1d9fd787f1a8d4bba43"],
	[135, "7dd83b6c1f2767e6553adf1d56bd96496c6ec41c5bc309fc923279e997f6e188"],
	[140, "72a39647e55c1dc39f36d19ce3e6239a5ce21b4c0aa7b1d9fd787f1a8d4bba43"],
	[167, "b26bbc677303998b6d4a9ef9df253bc496ae7875dd2b029dda4df723cd314d2a"],
	[175, "cf6d08ca6c0e544820a55dc4d911d4fd6986ab501b7bcabb350d463a2c492a18"],
	[181, "6a4b9fffe1ddb6e63c3b184dc066c0cd63455c4efe7340912dbc25b4ca32a6e0"]
]);
const driverSuffixes = defaultClaims.flatMap((seed) => {
	const drivers = observedEditorialCompletionBaseline(seed).uncertaintyDrivers;
	const suffix = drivers.slice(seed.uncertaintyDrivers.length);
	return suffix.length
		? [suffix]
		: [];
});

function retainedVariant(id, field, stored, expected) {
	if (targets.get(id).changedFields.includes(field)) return false;
	if (field === "uncertaintyDrivers" && Array.isArray(stored)) {
		const extra = stored.slice(expected.length);
		return extra.length > 0 && same(stored.slice(0, expected.length), expected)
			&& driverSuffixes.some(suffix => same(extra, suffix.slice(0, extra.length)));
	}
	return ["uncertaintySummary", "evidenceSummaries"].includes(field) && stored !== undefined
		&& retainedText.get(id) === refreshDigest(stored);
}

function reconcileText({ id, claim }) {
	const target = targets.get(id);
	const landscape = claim.evidenceLandscape;
	const workflow = landscape?.workflow;
	requireMatch(!claim.reviewedBy && claim.reviewDateBasis !== "editorial_review" && !workflow?.reviewedById && !workflow?.approvedById
		&& (workflow?.status ?? "not_started") === "not_started" && !landscape?.publicFlags?.showEvidenceLandscape,	`#${id}: retained review requires editorial reconciliation.`);
	const expected = new Claim(target.expectedSourceBaseline).toObject();
	const reconciled = [];
	const retained = [];
	for (const field of Object.keys(target.expectedSourceBaseline)) {
		if (same(claim[field], expected[field])) continue;
		if (retainedVariant(id, field, claim[field], expected[field])) {
			retained.push(field);
			continue;
		}
		if ([101, 127].includes(id) && field === "uncertaintySummary" && claim[field] === legacyUncertainty) {
			reconciled.push(field);
			continue;
		}
		throw new RefreshConflict(`#${id}: reader baseline differs in ${field}.`);
	}
	return { reconciled, retained };
}

export { fingerprint, matchVersion, requireMatch, snapshot, targetIdentity };

export function reviewedCatalogTarget(id) {
	select([id]);
	return targets.get(id);
}

export function checkAppendBaseline(state) {
	const { id, sources } = state;
	const { expectedSources } = reviewedCatalogTarget(id);
	reconcileText(state);
	requireMatch(sources.length === expectedSources.length, `#${id}: expected only the original citations.`);
	for (const [index, row] of sources.entries()) {
		const baseline = new ClaimSource(expectedSources[index]).toObject();
		sourcePatch(id, row, baseline);
		requireMatch(!row.integrityMonitoring && baseline.citationStatus === "current"
			&& same(row.evidenceProfile ?? ordinaryProfile, ordinaryProfile), `#${id}: citation assessment or monitoring requires review.`);
	}
}

function sourceChanges({ id, sources }) {
	const target = targets.get(id);
	const baseline = new Map(target.expectedSources.map(row => [row.order, row]));
	const proposed = new Map(target.proposedSources.map(row => [row.order, row]));
	requireMatch(baseline.size === sources.length && new Set(sources.map(row => row.order)).size === sources.length, `#${id}: citation inventory differs.`);
	const insert = target.proposedSources.filter(row => !baseline.has(row.order));
	const remove = [];
	const update = [];
	const changedIdentifiers = [];
	for (const row of sources) {
		requireMatch(baseline.has(row.order), `#${id}: source order differs.`);
		const change = checkSource(id, row, baseline.get(row.order), proposed.get(row.order));
		if (change.remove) remove.push(change.remove);
		if (change.insert) insert.push(change.insert);
		if (change.update) update.push(change.update);
		if (change.changedDoi) changedIdentifiers.push(row._id);
	}
	return {
		insert,
		update,
		remove,
		changedIdentifiers
	};
}

async function planArticle(state, session) {
	const { id, claim } = state;
	const target = targets.get(id);
	const { reconciled, retained } = reconcileText(state);
	const { insert, update, remove, changedIdentifiers } = sourceChanges(state);
	const edited = [
		...remove,
		...update.map(item => item.sourceId)
	];
	if (edited.length || insert.length) {
		requireMatch(!await EvidenceLandscapeReview.exists({ claimId: claim._id }).session(session)
			&& !await SourceNoticeReview.exists({
				_id: { $in: edited }
			}).session(session), `#${id}: existing landscape or notice review.`);
	}
	if (remove.length || changedIdentifiers.length) {
		requireMatch(!await SourceIntegrityCheck.exists({
			source: {
				$in: [
					...remove,
					...changedIdentifiers
				]
			}
		}).session(session), `#${id}: prior source check requires reconciliation.`);
	}
	if (remove.length) {
		requireMatch(!await SourcePublication.exists({
			sourceIds: { $in: remove }
		}).session(session)
		&& !await Claim.exists({
			"evidenceLandscape.boundaryConditions.sourceIds": { $in: remove }
		}).session(session)
		&& !await EvidenceLandscapeReview.exists({
			"snapshot.sourceEvidenceProfiles.claimSourceId": { $in: remove }
		}).session(session), `#${id}: retained source reference.`);
	}
	const fields = target.proposedFields;
	const proposalArticle = new Claim({
		...claim,
		...target.expectedSourceBaseline,
		...fields
	});
	const candidateSources = target.proposedSources.map(row => new ClaimSource({ ...row, claim: claim._id }));
	await proposalArticle.validate();
	for (const row of candidateSources) await row.validate();
	requireMatch(getPublicClaimReadiness({
		...claim,
		...fields
	}, summarizeClaimSourceReadiness(candidateSources)).isReady, `#${id}: candidate is not public-ready.`);
	const patch = {
		fields,
		reconciled,
		retained,
		insert,
		update,
		remove
	};
	const history = announcement(patch);
	if (history.kind === "correction") requireMatch((claim.readerUpdates?.length ?? 0) < 100, `#${id}: full reader history.`);
	return { ...patch, history };
}

async function preparePlan(ids, preparedAt, target, session) {
	const entries = [];
	for (const id of ids) {
		const before = await snapshot(id, session);
		entries.push({ before, change: await planArticle(before, session) });
	}
	const plan = {
		kind: proposal.kind,
		version: 1,
		source,
		definitionHash,
		database: mongoose.connection.name,
		target,
		ids,
		preparedAt,
		entries
	};
	requireMatch(Buffer.byteLength(canonicalRefreshJSON(plan)) <= maxBytes, "Plan exceeds 8 MiB; select fewer articles.");
	return plan;
}

export async function prepareCatalogBatch(ids, preparedAt = new Date().toISOString()) {
	select(ids);
	return preparePlan(ids, preparedAt, await targetIdentity(), null);
}

function matchVersion(row) {
	return {
		_id: row._id,
		__v: row.__v ?? { $exists: false },
		updatedAt: row.updatedAt ?? { $exists: false }
	};
}

function announcement(change) {
	const notices = change.update.filter(item => item.fields.citationStatus);
	const parts = [];
	if (notices.some(item => item.fields.citationStatus === "expression_of_concern")) parts.push("Added a journal expression of concern.");
	if (notices.some(item => item.fields.citationStatus === "corrected")) parts.push("Linked journal corrections.");
	if (change.insert.length || change.remove.length) parts.push("Revised the source list.");
	else if (!notices.length && change.update.length) parts.push("Corrected citation details.");
	if (change.fields.agreementLevel) parts.push("Updated the assessment of scientific agreement.");
	if (change.fields.bottomLine) parts.push("Clarified the answer.");
	else if (change.fields.title) parts.push("Clarified the question.");
	else if (change.fields.uncertaintySummary || change.fields.whatWouldChangeMinds) parts.push("Clarified the limits of the evidence.");
	else if (change.fields.evidenceSummaries || change.fields.editorSummary) parts.push("Revised the evidence summary.");
	const summary = parts.join(" ");
	requireMatch(summary && summary.length <= 240, "An explicit reader history entry is required.");
	return {
		kind: notices.length || change.remove.length || change.fields.agreementLevel
			? "correction"
			: "update",
		summary
	};
}

async function writeArticle({ before, change }, session, appliedAt) {
	const { claim, sources, id } = before;
	for (const row of sources) {
		const filter = {
			...matchVersion(row),
			claim: claim._id
		};
		if (change.remove.includes(row._id)) {
			const result = await ClaimSource.deleteOne(filter, { session });
			requireMatch(result.deletedCount === 1, `#${id}: source changed.`);
		}
		const patch = change.update.find(item => item.sourceId === row._id);
		if (patch) {
			const result = await ClaimSource.updateOne(filter, {
				$set: patch.fields,
				$unset: patch.unset,
				$inc: { __v: 1 }
			}, { session, runValidators: true });
			requireMatch(result.matchedCount === 1, `#${id}: concurrent source change.`);
		}
	}
	for (const row of change.insert) await new ClaimSource({ ...row, claim: claim._id }).save({ session });
	const history = { ...change.history, date: appliedAt };
	const publication = planReaderPublication({
		previouslyPublished: true,
		kind: history.kind === "correction"
			? "correction"
			: "none",
		bottomLineImpact: "not_assessed",
		summary: history.summary,
		now: appliedAt
	});
	requireMatch(publication.ok, `#${id}: reader announcement failed.`);
	const push = { changeLog: history };
	if (publication.update) {
		push.readerUpdates = {
			$each: [publication.update],
			$position: 0
		};
	}
	const changedSources = change.update.length + change.insert.length + change.remove.length > 0;
	const result = await Claim.updateOne({
		...matchVersion(claim),
		status: "published"
	}, {
		...(Object.keys(change.fields).length && { $set: change.fields }),
		$push: push,
		$inc: {
			__v: 1,
			...(changedSources && { sourceRevision: 1 })
		}
	}, { session, runValidators: true });
	requireMatch(result.matchedCount === 1, `#${id}: concurrent article change.`);
	const after = await snapshot(id, session);
	checkReadback(after, before, change, history, publication.update);
	return after.fingerprint;
}

function checkReadback(after, before, change, history, update) {
	const { id, claim } = before;
	requireMatch(getPublicClaimReadiness(after.claim, summarizeClaimSourceReadiness(after.sources)).isReady, `#${id}: updated article is not public-ready.`);
	const target = targets.get(id);
	const expected = new Claim({
		...claim,
		...change.fields
	}).toObject();
	const modified = [
		...target.changedFields,
		"changeLog",
		"readerUpdates",
		"updatedAt",
		"__v"
	];
	const changedSources = change.update.length + change.remove.length + change.insert.length > 0;
	if (changedSources) modified.push("sourceRevision");
	requireMatch(sameRetained(claim, after.claim, modified)
		&& (after.claim.sourceRevision ?? 0) === (claim.sourceRevision ?? 0) + Number(changedSources),	`#${id}: retained article data changed.`);
	for (const original of before.sources) {
		const current = after.sources.find(row => row._id.equals(original._id));
		if (change.remove.includes(original._id)) {
			requireMatch(!current, `#${id}: unexpected retained source.`);
			continue;
		}
		const patch = change.update.find(item => item.sourceId === original._id);
		const permitted = patch
			? [
					...Object.keys(patch.fields),
					...Object.keys(patch.unset),
					"updatedAt",
					"__v"
				]
			: [];
		requireMatch(current && sameRetained(original, current, permitted), `#${id}: retained source identity or data changed.`);
	}
	requireMatch(target.changedFields.every(field => same(after.claim[field], expected[field]))
		&& same(after.claim.readerUpdates, update
			? [
					update,
					...(claim.readerUpdates ?? [])
				]
			: claim.readerUpdates)
		&& same(after.claim.changeLog, [...claim.changeLog, history]),	`#${id}: article readback failed.`);
	requireMatch(after.sources.length === target.proposedSources.length && target.proposedSources.every((row) => {
		const actual = after.sources.find(item => item.order === row.order);
		const wanted = new ClaimSource(row).toObject();
		return actual && sourceFields.every(field => field === "statusSources"
			? wanted.statusSources.every(value => actual.statusSources?.includes(value))
			: same(actual[field] ?? ordinaryDefaults[field], wanted[field]));
	}), `#${id}: citation readback failed.`);
}

function sameRetained(original, current, modified) {
	const retained = row => Object.fromEntries(Object.entries(row).filter(([field]) => !modified.includes(field)));
	return fingerprint(retained(original)) === fingerprint(retained(current));
}

export function rehearsalScope(plan, backupSha256) {
	return refreshDigest({
		definitionHash,
		backupSha256,
		entries: plan.entries.map(({ before, change }) => ({ id: before.id, fingerprint: before.fingerprint, change }))
	});
}

function checkApproval(plan, approval) {
	const { mode, planSha256, backupSha256, approvalRef, restoreRef, rehearsalRef } = approval;
	const reference = value => typeof value === "string" && /^[a-z0-9][\w.:/-]{2,159}$/i.test(value);
	requireMatch(["rehearsal", "publication"].includes(mode) && reference(approvalRef) && reference(restoreRef)
		&& (mode === "rehearsal" || reference(rehearsalRef)), "Missing operator approval, restore or rehearsal evidence.");
	requireMatch(typeof backupSha256 === "string" && /^[a-f0-9]{64}$/.test(backupSha256), "Backup digest required.");
	if (approval.reconciliationRef !== undefined || plan.entries.some(({ change }) => change.reconciled.length || change.retained.length)) {
		requireMatch(reference(approval.reconciliationRef), "Review retained or overlapping text and provide a reconciliation reference.");
	}
	if (mode === "rehearsal") {
		requireMatch(/^catalog_rehearsal_\w+$/.test(plan.database) && rehearsalRef === undefined, "Use a dedicated catalog_rehearsal_ database for isolated rehearsal.");
	}
	else {
		requireMatch(approval.rehearsedScopeSha256 === rehearsalScope(plan, backupSha256), "Rehearsal scope, snapshot or backup differs from publication.");
	}
	requireMatch(plan.database === mongoose.connection.name && plan.definitionHash === definitionHash
		&& plan.kind === proposal.kind && same(plan.source, source) && refreshDigest(plan) === planSha256,	"Reviewed plan, source or database mismatch.");
	select(plan.ids);
}

export async function applyCatalogBatch(plan, approval) {
	checkApproval(plan, approval);
	const target = await targetIdentity();
	requireMatch(plan.target === target, "Database identity differs from preview.");
	const { planSha256, backupSha256 } = approval;
	const database = mongoose.connection.db;
	const hello = await database.admin().command({ hello: 1 });
	requireMatch(hello.setName || hello.msg === "isdbgrid", "MongoDB transactions are required.");
	requireMatch(await database.listCollections({ name: ClaimRefreshPromotion.collection.name, type: "collection" }).hasNext(), "An approved operator receipt collection is required.");
	const session = await mongoose.startSession();
	try {
		return await session.withTransaction(async () => {
			const receipt = await ClaimRefreshPromotion.findById(planSha256).session(session).lean();
			if (receipt) {
				requireMatch(receipt.definitionHash === definitionHash && receipt.backupSha256 === backupSha256
					&& receipt.changes.approvalHash === refreshDigest(approval), "Receipt or approval mismatch.");
				for (const id of plan.ids) {
					requireMatch((await snapshot(id, session)).fingerprint === receipt.changes.after[id], `#${id}: changed since publication.`);
				}
				return "already_applied";
			}
			const age = Date.now() - Date.parse(plan.preparedAt);
			requireMatch(age >= 0 && age <= 24 * 60 * 60 * 1000, "Prepare a fresh plan.");
			const fresh = await preparePlan(plan.ids, plan.preparedAt, target, session);
			requireMatch(refreshDigest(fresh) === planSha256, "State changed after preview.");
			const appliedAt = new Date();
			const after = {};
			for (const entry of fresh.entries) after[entry.before.id] = await writeArticle(entry, session, appliedAt);
			await new ClaimRefreshPromotion({
				_id: planSha256,
				appliedAt,
				actorType: "system",
				operatorNote: `${approval.mode}: ${approval.approvalRef}; restore: ${approval.restoreRef}; rehearsal: ${approval.rehearsalRef ?? "in progress"}; reconciliation: ${approval.reconciliationRef ?? "none"}`,
				backupSha256,
				definitionHash,
				selection: fresh.entries.map(item => item.before.key),
				before: fresh.entries.map(item => item.before),
				changes: {
					approvalHash: refreshDigest(approval),
					after,
					patches: fresh.entries.map(item => item.change)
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
