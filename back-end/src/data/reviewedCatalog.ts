import type { CatalogCorrection } from "./catalog-corrections-2026-12.js";
import type { CompleteSeedClaim } from "./claims.js";
import { revisedAnswers } from "./catalog-answers-2026-12.js";
import { catalogCorrections } from "./catalog-corrections-2026-12.js";
import { updatedReferences } from "./catalog-links-2026-12.js";
import { correctionNotices } from "./catalog-notices-2026-12.js";
import { reconcilePublisherNotices } from "./catalog-publisher-notices-2026-12.js";
import { defaultClaims } from "./claims.js";

type Source = CompleteSeedClaim["sources"][number];

const checkedAt = "2026-12-17T03:06:00.000Z";

function replaceStudy(source: Source, replacement: Partial<Source>) {
	if (!replacement.pmid) delete source.pmid;
	if (!replacement.pmcid) delete source.pmcid;
	source.url = replacement.url ?? `https://doi.org/${source.doi}`;
	source.appraisal = replacement.appraisal ?? "not_appraised";
	source.statusSources = [source.url];
}

function updateReference(source: Source, replacement?: Partial<Source>) {
	const reference = replacement ?? updatedReferences[source.url ?? ""];
	if (!reference?.url || source.doi || replacement?.doi) return reviewSource(source, replacement);
	if (source.pmid || source.pmcid || source.citationStatus !== "current") {
		throw new Error(`Reference needs reconciliation: ${source.title}`);
	}
	const { year, ...fields } = reference;
	const revised: Source = {
		...source,
		...fields,
		appraisal: "not_appraised",
		citationCheckedAt: checkedAt,
		statusSources: [reference.url]
	};
	if (year === null) delete revised.year;
	else if (year !== undefined) revised.year = year;
	return revised;
}

function updateStudyIdentity(next: Source, source: Source, replacement?: Partial<Source>) {
	if (!replacement?.doi || replacement.doi === source.doi) return;
	const pubMedUrl = source.pmid && source.pmid === next.pmid
		? `https://pubmed.ncbi.nlm.nih.gov/${source.pmid}/`
		: undefined;
	const retainedUrl = pubMedUrl === source.url && pubMedUrl === next.url
		? pubMedUrl
		: undefined;
	if (source.doi || (!retainedUrl && !source.url?.startsWith("https://consensus.app/papers/"))) {
		replaceStudy(next, replacement);
		return;
	}
	next.url = retainedUrl ?? `https://doi.org/${replacement.doi}`;
	next.statusSources = [
		...new Set([
			...(source.statusSources ?? []),
			next.url
		])
	];
}

function updatePubMedIdentity(next: Source, source: Source, replacement?: Partial<Source>) {
	if (next.pmid !== source.pmid && next.pmcid && !replacement?.pmcid) {
		throw new Error(`Verify the PubMed Central ID when changing the PubMed ID: ${source.title}`);
	}
	if (next.pmid === source.pmid && next.pmcid === source.pmcid) return;
	const links = new Set(next.statusSources);
	if (next.pmid) links.add(`https://pubmed.ncbi.nlm.nih.gov/${next.pmid}/`);
	if (next.pmcid) links.add(`https://pmc.ncbi.nlm.nih.gov/articles/${next.pmcid}/`);
	next.statusSources = [...links];
}

function reviewSource(source: Source, replacement?: Partial<Source>): Source {
	const doi = replacement?.doi ?? source.doi;
	const notices = doi && correctionNotices[doi.toLowerCase()];
	if (!replacement && !notices) return source;
	const linkingNotice = notices && !replacement && source.citationStatus === "corrected";
	if (linkingNotice && notices.every(url => source.statusSources?.includes(url))) return source;
	if (source.citationStatus && source.citationStatus !== "current" && !linkingNotice) {
		throw new Error(`Existing integrity status needs reconciliation: ${source.title}`);
	}

	if (!notices && replacement && Object.keys(replacement).every(key => ["kind", "stance", "isAnchor"].includes(key))) {
		return {
			...source,
			...replacement
		};
	}

	const next = {
		...source,
		...replacement,
		citationCheckedAt: replacement?.citationCheckedAt ?? checkedAt
	};
	updateStudyIdentity(next, source, replacement);
	if (notices) {
		next.citationStatus = "corrected";
		next.statusSources = [
			...new Set([
				...(next.statusSources ?? []),
				...notices
			])
		];
	}
	updatePubMedIdentity(next, source, replacement);
	return next;
}

function reviewSources(claim: CompleteSeedClaim, correction?: CatalogCorrection) {
	const pending = new Map(Object.entries(correction?.sources ?? {}));
	const revised: Source[] = [];
	for (const source of claim.sources) {
		const key = source.doi ?? source.url ?? "";
		const replacement = pending.get(key);
		pending.delete(key);
		if (replacement === null) {
			if (source.citationStatus !== "current" || correctionNotices[key.toLowerCase()]) {
				throw new Error(`Cannot remove a source with an integrity notice: ${key}`);
			}
			continue;
		}
		revised.push(updateReference(source, replacement));
	}
	if (pending.size) {
		throw new Error(`Citation baseline differs for ${claim.slug}: ${[
			...pending.keys()
		].join(", ")}`);
	}
	for (const addition of correction?.add ?? []) {
		const url = addition.doi
			? `https://doi.org/${addition.doi}`
			: addition.url;
		if (!url || new URL(url).protocol !== "https:") throw new Error(`Missing secure reference for ${claim.slug}`);
		revised.push({
			...addition,
			url,
			citationStatus: "current",
			citationCheckedAt: addition.citationCheckedAt ?? checkedAt,
			statusSources: [url]
		});
	}
	return revised;
}

export function reviewCatalogEntry(claim: CompleteSeedClaim): CompleteSeedClaim {
	const key = `${claim.topicSlug}/${claim.slug}`;
	const correction = catalogCorrections[key];
	const sources = reviewSources(claim, correction);
	if (!correction && !revisedAnswers[key] && sources.every((source, index) => source === claim.sources[index])) return claim;
	const bottomLine = correction?.bottomLine ?? revisedAnswers[key] ?? claim.bottomLine;
	const title = correction?.title ?? claim.title;
	const uncertaintySummary = correction?.uncertaintySummary ?? claim.uncertaintySummary;
	const reviseLimit = (text: string) => text === claim.uncertaintySummary
		? uncertaintySummary
		: text;
	return {
		...claim,
		title,
		stableCore: correction?.stableCore ?? claim.stableCore,
		whatWouldChangeMinds: correction?.whatWouldChangeMinds ?? claim.whatWouldChangeMinds,
		sources,
		bottomLine,
		uncertaintySummary,
		editorSummary: correction?.editorSummary ?? claim.editorSummary,
		agreementLevel: correction?.agreementLevel ?? claim.agreementLevel,
		evidenceSummaries: claim.evidenceSummaries.map(summary => ({
			...summary,
			question: summary.question === claim.title
				? title
				: summary.question,
			finding: summary.finding === claim.bottomLine
				? bottomLine
				: summary.finding,
			limitations: summary.limitations.map(reviseLimit)
		})),
		uncertaintyDrivers: claim.uncertaintyDrivers.map(driver => ({
			...driver,
			detail: reviseLimit(driver.detail)
		}))
	};
}

export const decemberReview = defaultClaims.map(reviewCatalogEntry);

const indexedTitles = new Map([
	["10.1016/j.jacc.2019.03.009", "2019 ACC/AHA Guideline on the Primary Prevention of Cardiovascular Disease: Executive Summary: A Report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines"],
	["33399425", "Consumer Testing for Disease Risk: ACOG Committee Opinion Summary, Number 816"],
	["23966427", "Sugar-sweetened beverages and weight gain in children and adults: a systematic review and meta-analysis"],
	["20693348", "Sugar-sweetened beverages and risk of metabolic syndrome and type 2 diabetes: a meta-analysis"],
	["36789935", "Sugar-sweetened beverage consumption and weight gain in children and adults: a systematic review and meta-analysis of prospective cohort studies and randomized controlled trials"],
	["40581370", "Effectiveness of the Adjuvanted Recombinant Zoster Vaccine in Adults ≥50 Years in the United States"],
	["10.1007/s11065-021-09515-2", "A Game a Day Keeps Cognitive Decline Away? A Systematic Review and Meta-Analysis of Commercially-Available Brain Training Programs in Healthy and Cognitively Impaired Older Adults"],
	["10.1097/adm.0000000000000732", "Executive Summary of the American Society of Addiction Medicine (ASAM) Clinical Practice Guideline on Alcohol Withdrawal Management"],
	["10.1016/j.clnu.2018.05.001", "The effect of glutamine supplementation on athletic performance, body composition, and immune function: A systematic review and a meta-analysis of clinical trials"]
]);

export const indexedCatalog = decemberReview.map((claim) => {
	const sources = claim.sources.map((source) => {
		const title = indexedTitles.get(source.doi?.toLowerCase() ?? source.pmid ?? "");
		return title && title !== source.title
			? { ...source, title }
			: source;
	});
	return sources.some((source, index) => source !== claim.sources[index])
		? { ...claim, sources }
		: claim;
});

export const reviewedCatalog = indexedCatalog.map(reconcilePublisherNotices);
