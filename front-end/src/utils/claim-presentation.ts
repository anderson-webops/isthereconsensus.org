import type { Claim, ClaimEvidenceSummary, ClaimUncertaintyDriver } from "~/types/board";

export function selectResearchPreparation(claim?: Pick<Claim, "preparation" | "authorLine" | "reviewerLine"> | null) {
	if (claim?.preparation) return claim.preparation;
	const aiAssisted = /\bAI[- ]assist|\bAI agent\b|with AI assistance/i.test(
		`${claim?.authorLine ?? ""} ${claim?.reviewerLine ?? ""}`
	);
	return {
		method: aiAssisted ? ("ai_assisted" as const) : ("not_recorded" as const),
		label: aiAssisted ? "AI-assisted research summary" : "Preparation method not recorded",
		independentExpertReview: "not_recorded" as const
	};
}

export function shortAnswerLabel(bottomLine?: string) {
	const answer = bottomLine?.trim() ?? "";
	if (/^yes[.!](?:\s|$)/i.test(answer)) return "Yes";
	if (/^yes[,;:]|^usually yes\b/i.test(answer)) return "Yes, with limits";
	if (/^no[.!](?:\s|$)/i.test(answer)) return "No";
	if (/^no[,;:]/i.test(answer)) return "No, with limits";
	if (/^(?:it depends|depends on|mixed|evidence is mixed)\b/i.test(answer)) return "Depends on context";
	if (/^(?:unclear|not yet|we do not know)\b/i.test(answer)) return "Uncertain";
	return null;
}

export function regulatoryContextLabel(title?: string) {
	return /\bFDA[- ]approved\b/i.test(title ?? "")
		? "United States: FDA approval"
		: null;
}

const genericExclusion
	= "Do not interpret average group differences as guaranteed individual results or as a measured percentage of expert agreement.";

export function selectReviewScopeGroups(claim?: Pick<Claim, "inclusionRules" | "exclusionRules"> | null) {
	return [
		{ key: "included", title: "Included evidence", items: claim?.inclusionRules ?? [] },
		{ key: "excluded", title: "Excluded evidence", items: claim?.exclusionRules ?? [] }
	]
		.map(group => ({
			...group,
			items: group.items.map(item => item.trim()).filter(item => item && item !== genericExclusion)
		}))
		.filter(group => group.items.length > 0);
}

const generatedFallbackPopulation
	= "Public-facing summary built from the highest-weight evidence available for this claim.";

const retiredFallbackLimits = new Set(
	[
		"Most remaining uncertainty is about which subgroups, settings, or exposure levels look different from the main population-level finding.",
		"The direction is stable, but the exact size of the effect or risk can still move across syntheses and real-world settings.",
		"Policy, communication, or rollout choices can change practical outcomes even when the underlying evidence direction is settled.",
		"The main direction looks durable, but effect size, baseline risk, or subgroup differences are still moving enough to matter.",
		"Results may not travel equally well across populations, settings, or implementation contexts.",
		"Longer follow-up or a newer synthesis could tighten or narrow the current public-facing answer.",
		"Some of the evidence comes from adjacent populations, proxy outcomes, or partial versions of the public claim rather than a direct test of it.",
		"Study-design limitations, confounding, or uneven measurement still make the body of evidence vulnerable to revision.",
		"Longer follow-up and stronger syntheses could still shift both the size and the interpretation of the current signal.",
		"High-weight sources do not yet converge cleanly on one interpretation of the evidence.",
		"Effect estimates and practical risk ranges are still unstable enough that a stronger synthesis could materially change the summary.",
		"The evidence base still leans on partial, proxy, or otherwise indirect signals rather than a direct durable answer."
	].map(normalizeText)
);

function normalizeText(value?: string) {
	return value?.trim().replace(/\s+/g, " ").toLocaleLowerCase() ?? "";
}

export function isGeneratedFallbackEvidenceSummary(
	summary: ClaimEvidenceSummary,
	claimTitle?: string,
	bottomLine?: string
) {
	const population = normalizeText(summary.population);
	return (
		population.startsWith(normalizeText(generatedFallbackPopulation))
		&& normalizeText(summary.question) === normalizeText(claimTitle)
		&& normalizeText(summary.finding) === normalizeText(bottomLine)
	);
}

function comparableText(value?: string) {
	return value?.trim().replace(/\s+/g, " ") ?? "";
}

interface EvidenceBasis {
	consensusBand?: Claim["consensusBand"];
	sourceBasis?: Claim["sourceBasis"];
	sources?: { kind: string; citationStatus?: string }[];
}

export function sourceBasisLabel(claim: EvidenceBasis) {
	if (hasTechnicalBasis(claim)) return "Technical references";
	if (hasPrimaryStudyBasis(claim)) return "Primary research";
	return undefined;
}

export function hasTechnicalBasis(claim?: EvidenceBasis | null) {
	if (claim?.consensusBand !== "broad") return false;
	if (!claim.sources) return claim.sourceBasis === "technical";
	return claim.sources.length > 0 && claim.sources.every(source => source.kind === "technical_reference");
}

export function hasPrimaryStudyBasis(claim?: EvidenceBasis | null) {
	if (claim?.consensusBand !== "broad" && claim?.consensusBand !== "strong") return false;
	if (!claim.sources) return claim.sourceBasis === "primary";
	const evidence = claim.sources.filter(source => source.kind !== "context");
	return evidence.length > 0 && evidence.every(source => source.kind === "landmark_study"
		&& source.citationStatus !== "retracted" && source.citationStatus !== "expression_of_concern");
}

const preventionPath = "/consensus/health-and-medicine/should-menopausal-hormone-therapy-be-used-to-prevent-chronic-disease-in-most-postmenopausal-adults";
const treatmentPath = "/consensus/reproductive-and-sexual-health/is-menopausal-hormone-therapy-effective-for-hot-flashes-with-risks-that-should-be-individualized";

export function relatedClinicalQuestion(path: string) {
	if (path === preventionPath) return { path: treatmentPath, label: "Hormone therapy for hot flashes" };
	if (path === treatmentPath) return { path: preventionPath, label: "Hormone therapy for chronic disease prevention" };
	return null;
}

export function distinctMisconceptions(stableCore: string[], misconceptions: string[]) {
	const settled = new Set(stableCore.map(comparableText));
	return misconceptions.filter(item => !settled.has(comparableText(item)));
}

interface EvidenceContext {
	scope: string[];
	uncertaintySummary?: string;
	certainty?: Claim["evidenceCertainty"];
	band?: Claim["consensusBand"];
}

export function selectVisibleEvidenceSummaries(
	summaries: ClaimEvidenceSummary[],
	claimTitle?: string,
	bottomLine?: string,
	context?: EvidenceContext
) {
	const visible = new Set([
		...(context?.scope ?? []),
		context?.uncertaintySummary
	].map(comparableText));
	return summaries.flatMap((summary) => {
		if (isGeneratedFallbackEvidenceSummary(summary, claimTitle, bottomLine)) return [];
		if (!context) return [summary];
		const finding = comparableText(summary.finding) === comparableText(bottomLine)
			? ""
			: summary.finding;
		const population = visible.has(comparableText(`Population and setting: ${summary.population}`))
			? undefined
			: summary.population;
		const limitations = (summary.limitations ?? []).filter(item =>
			!visible.has(comparableText(item)) && comparableText(item) !== comparableText(population)
		);
		const direction = context.band === "mixed" || context.band === "unclear"
			? context.band
			: "supports";
		if (
			!finding && !population && !summary.magnitude && !limitations.length
			&& comparableText(summary.question) === comparableText(claimTitle)
			&& summary.certainty === context.certainty && summary.effectDirection === direction
		) {
			return [];
		}
		return [
			{
				...summary,
				finding,
				population,
				limitations
			}
		];
	});
}

interface SelectUncertaintyLimitsOptions {
	drivers: ClaimUncertaintyDriver[];
	openQuestions: string[];
	evidenceSummaries: ClaimEvidenceSummary[];
	alreadyShown?: string[];
	limit?: number;
}

export function selectDistinctUncertaintyLimits({
	drivers,
	openQuestions,
	evidenceSummaries,
	alreadyShown = [],
	limit = 4
}: SelectUncertaintyLimitsOptions) {
	const visible = new Set([
		...openQuestions,
		...alreadyShown
	].map(comparableText));
	const seen = new Set<string>();
	const limits: string[] = [];
	const candidates = [
		...drivers.map(driver => driver.detail),
		...evidenceSummaries.flatMap(summary => summary.limitations ?? [])
	];

	for (const candidate of candidates) {
		const trimmed = candidate.trim();
		const normalized = comparableText(trimmed);
		if (
			!normalized
			|| visible.has(normalized)
			|| retiredFallbackLimits.has(normalizeText(trimmed))
			|| seen.has(normalized)
		) {
			continue;
		}
		seen.add(normalized);
		limits.push(trimmed);
		if (limits.length >= limit) break;
	}

	return limits;
}
