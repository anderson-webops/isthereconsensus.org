import type { CatalogCorrection } from "./catalog-corrections-2026-12.js";
import type { CompleteSeedClaim } from "./claims.js";
import { revisedAnswers } from "./catalog-answers-2026-12.js";
import { catalogCorrections } from "./catalog-corrections-2026-12.js";
import { updatedReferences } from "./catalog-links-2026-12.js";
import { correctionNotices } from "./catalog-notices-2026-12.js";
import { defaultClaims } from "./claims.js";

type Source = CompleteSeedClaim["sources"][number];

const checkedAt = "2026-12-17T02:19:00.000Z";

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

function reviewSource(source: Source, replacement?: Partial<Source>): Source {
	const changedWork = replacement?.doi && replacement.doi !== source.doi;
	const notices = !changedWork && source.doi
		? correctionNotices[source.doi.toLowerCase()]
		: undefined;
	if (!replacement && !notices) return source;
	if (!replacement && source.citationStatus === "corrected") return source;
	if (source.citationStatus && source.citationStatus !== "current") {
		throw new Error(`Existing integrity status needs reconciliation: ${source.title}`);
	}

	const next = {
		...source,
		...replacement,
		citationCheckedAt: checkedAt
	};
	if (changedWork) replaceStudy(next, replacement);
	if (notices) {
		next.citationStatus = "corrected";
		next.statusSources = [
			...new Set([
				...(next.statusSources ?? []),
				...notices
			])
		];
	}
	if (next.pmid && next.pmid !== source.pmid) {
		next.statusSources = [
			...new Set([
				...(next.statusSources ?? []),
				`https://pubmed.ncbi.nlm.nih.gov/${next.pmid}/`
			])
		];
	}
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
		if (!addition.doi) throw new Error(`Missing DOI on additional study for ${claim.slug}`);
		const url = `https://doi.org/${addition.doi}`;
		revised.push({
			...addition,
			url,
			citationStatus: "current",
			citationCheckedAt: checkedAt,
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

export const reviewedCatalog = defaultClaims.map(reviewCatalogEntry);
