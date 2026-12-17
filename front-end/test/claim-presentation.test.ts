import type { ClaimEvidenceSummary } from "../src/types/board.js";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	distinctMisconceptions,
	hasTechnicalBasis,
	isGeneratedFallbackEvidenceSummary,
	selectDistinctUncertaintyLimits,
	selectReviewScopeGroups,
	selectVisibleEvidenceSummaries
} from "../src/utils/claim-presentation.js";

const title = "Are atoms physically real?";
const bottomLine = "Yes. Their physical effects can be measured.";

describe("recorded review scope", () => {
	it("keeps included and excluded evidence separate and ordered", () => {
		assert.deepEqual(
			selectReviewScopeGroups({
				inclusionRules: [" First criterion. ", "Second criterion."],
				exclusionRules: ["Excluded setting."]
			}),
			[
				{
					key: "included",
					title: "Included evidence",
					items: ["First criterion.", "Second criterion."]
				},
				{
					key: "excluded",
					title: "Excluded evidence",
					items: ["Excluded setting."]
				}
			]
		);
	});

	it("does not invent scope criteria for missing or blank legacy fields", () => {
		for (const claim of [
			undefined,
			null,
			{},
			{ inclusionRules: [], exclusionRules: [] },
			{
				inclusionRules: [" ", "\n"]
			}
		]) {
			assert.deepEqual(selectReviewScopeGroups(claim), []);
		}
		assert.deepEqual(
			selectReviewScopeGroups({
				exclusionRules: ["Not reviewed.", ""]
			}),
			[
				{
					key: "excluded",
					title: "Excluded evidence",
					items: ["Not reviewed."]
				}
			]
		);
	});

	it("preserves full long criteria and treats markup as data", () => {
		const criterion = `${"A full scope qualification. ".repeat(30)}<script>not executable</script>`;
		assert.equal(
			selectReviewScopeGroups({
				inclusionRules: [criterion]
			})[0]?.items[0],
			criterion
		);
	});

	it("never mutates input arrays or silently discards repeated rules", () => {
		const inclusionRules = Object.freeze([" A criterion. ", " A criterion. "]);
		const claim = {
			inclusionRules: [...inclusionRules],
			exclusionRules: [" Outside scope. "]
		};
		const before = structuredClone(claim);
		assert.equal(selectReviewScopeGroups(claim)[0]?.items.length, 2);
		assert.deepEqual(claim, before);
	});
});

const generatedSummary: ClaimEvidenceSummary = {
	question: title,
	population: "Public-facing summary built from the highest-weight evidence available for this claim.",
	finding: bottomLine,
	effectDirection: "supports",
	certainty: "high",
	limitations: ["Which interpretations best explain the formalism?"]
};

describe("claim presentation", () => {
	it("distinguishes a technical basis from a research synthesis or a dispute", () => {
		const sources = [
			{ kind: "technical_reference" }
		];
		assert.equal(hasTechnicalBasis({ consensusBand: "broad", sources }), true);
		assert.equal(hasTechnicalBasis({ consensusBand: "mixed", sources }), false);
		assert.equal(hasTechnicalBasis({ consensusBand: "broad", sources: [] }), false);
		assert.equal(hasTechnicalBasis({
			consensusBand: "broad",
			sources: [
				...sources,
				{ kind: "meta_analysis" }
			]
		}), false);
	});

	it("keeps a statement of fact out of the misconception list when it is already presented as settled", () => {
		assert.deepEqual(distinctMisconceptions(["One fact."], ["One  fact.", "A different claim."]), ["A different claim."]);
	});

	it("omits an empty findings panel and repeated uncertainty without editing the recorded evidence", () => {
		const population = "Adults in the trial.";
		const uncertaintySummary = "Results after one year are unknown.";
		const scope = ["First month only.", `Population and setting: ${population}`];
		const context = { scope, uncertaintySummary, certainty: "high" as const };
		const summary = {
			...generatedSummary,
			population,
			limitations: [uncertaintySummary]
		};
		const before = structuredClone(summary);
		assert.deepEqual(selectVisibleEvidenceSummaries([summary], title, bottomLine, context), []);
		assert.deepEqual(selectDistinctUncertaintyLimits({
			drivers: [scope[0]!, uncertaintySummary, "Small sample."].map(detail => ({ type: "other", detail })),
			openQuestions: [],
			evidenceSummaries: [],
			alreadyShown: [...scope, uncertaintySummary]
		}), ["Small sample."]);
		assert.deepEqual(summary, before);
	});

	it("preserves a distinct subgroup, effect, limit and case-sensitive unit", () => {
		const summary = {
			...generatedSummary,
			population: "First-time participants.",
			magnitude: "2 mW",
			limitations: ["Up to 2 MW.", "Up to 2 mW."]
		};
		assert.deepEqual(selectVisibleEvidenceSummaries([summary], title, bottomLine, {
			scope: [], uncertaintySummary: "Up to 2 MW."
		}), [
			{
				...summary,
				finding: "",
				limitations: ["Up to 2 mW."]
			}
		]);
	});

	it("hides the generated evidence summary that restates the claim", () => {
		assert.equal(isGeneratedFallbackEvidenceSummary(generatedSummary, title, bottomLine), true);
		assert.deepEqual(selectVisibleEvidenceSummaries([generatedSummary], title, bottomLine), []);
	});

	it("keeps an authored outcome summary", () => {
		const authoredSummary: ClaimEvidenceSummary = {
			...generatedSummary,
			question: "What do atom-by-atom experiments show?",
			population: "Scanning-probe and ion-trap experiments.",
			finding: "Individual atoms can be resolved and manipulated."
		};

		assert.deepEqual(selectVisibleEvidenceSummaries([authoredSummary], title, bottomLine), [authoredSummary]);
	});

	it("removes duplicate and retired limits while preserving authored limitations", () => {
		const openQuestion = "Which interpretations best explain the formalism?";
		const limits = selectDistinctUncertaintyLimits({
			drivers: [
				{ type: "other", detail: openQuestion },
				{
					type: "implementation",
					detail: "Policy, communication, or rollout choices can change practical outcomes even when the underlying evidence direction is settled."
				},
				{ type: "other", detail: "Microscope images require instrument-specific interpretation." }
			],
			openQuestions: [openQuestion],
			evidenceSummaries: [
				{
					...generatedSummary,
					limitations: [openQuestion, "Microscope images require instrument-specific interpretation."]
				}
			]
		});

		assert.deepEqual(limits, ["Microscope images require instrument-specific interpretation."]);
	});
});
