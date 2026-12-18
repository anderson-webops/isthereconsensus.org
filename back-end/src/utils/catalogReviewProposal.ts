import { createHash } from "node:crypto";
import { defaultClaims } from "../data/claims.js";
import { decemberReview, indexedCatalog, reviewedCatalog } from "../data/reviewedCatalog.js";

const stages = {
	"initial": { baseline: defaultClaims, proposed: decemberReview, kind: "catalog-review-2026-12" },
	"citation-titles": { baseline: decemberReview, proposed: indexedCatalog, kind: "catalog-citation-titles-2026-12" },
	"publisher-notices": { baseline: indexedCatalog, proposed: reviewedCatalog, kind: "catalog-publisher-notices-2026-12" }
} as const;

const fields = [
	"title",
	"consensusBand",
	"agreementLevel",
	"evidenceCertainty",
	"bottomLine",
	"editorSummary",
	"uncertaintySummary",
	"uncertaintyDrivers",
	"evidenceSummaries",
	"stableCore",
	"openQuestions",
	"misconceptions",
	"whatWouldChangeMinds"
] as const;

export function createCatalogReviewProposal(source: { commit: string; tree: string }, scope: keyof typeof stages = "initial") {
	if (![source.commit, source.tree].every(value => /^[a-f\d]{40}$/.test(value))) {
		throw new Error("Exact source commit and tree are required.");
	}

	const { baseline, proposed, kind } = stages[scope];
	const targets = baseline.flatMap((before, index) => {
		const after = proposed[index];
		const key = `${before.topicSlug}/${before.slug}`;
		if (!after || `${after.topicSlug}/${after.slug}` !== key) throw new Error(`Review identity changed: ${key}`);
		if (after === before) return [];
		const changedFields = fields.filter(field => JSON.stringify(before[field]) !== JSON.stringify(after[field]));
		return [
			{
				key,
				publicApiPath: `/api/topics/${before.topicSlug}/claims/${before.slug}`,
				expectedSourceBaseline: Object.fromEntries(fields.map(field => [field, before[field]])),
				changedFields,
				proposedFields: Object.fromEntries(changedFields.map(field => [field, after[field]])),
				expectedSources: before.sources,
				proposedSources: after.sources
			}
		];
	});

	return {
		schemaVersion: 1,
		kind,
		source,
		contentSha256: createHash("sha256").update(JSON.stringify(targets)).digest("hex"),
		publicationStatus: "not_published",
		constraints: [
			"Match published routes and exact source baselines, holding divergent text, citations, notices or human assessments for reconciliation.",
			"Preserve history, schedules, review dates, source identities for retained works and all private state.",
			"Verify recoverable backup, isolated application and rollback, idempotence and public readback."
		],
		targets
	};
}
