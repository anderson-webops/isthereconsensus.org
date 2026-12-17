import type { Types } from "mongoose";
import { Claim } from "../models/schemas/Claim.js";
import { ClaimSource } from "../models/schemas/ClaimSource.js";
import { Topic } from "../models/schemas/Topic.js";
import { recordedDate } from "../utils/claimReviewStatus.js";
import { recordSeedReaderAnnouncement } from "../utils/seedReaderAnnouncement.js";
import { reviewedCatalog as defaultClaims } from "./reviewedCatalog.js";

type SeedClaimSource = (typeof defaultClaims)[number]["sources"][number];
type SeedClaim = (typeof defaultClaims)[number];

interface RetiredSeedClaim {
	topicSlug: string;
	slug: string;
	archivedAt: string;
	summary: string;
}

interface SeedSourceUpdate {
	$set?: Record<string, unknown>;
	$unset?: Record<string, "">;
}

interface SeedClaimUpdate {
	$set?: Record<string, unknown>;
}

interface RetiredSeedClaimUpdate {
	$set: {
		status: "archived";
	};
	$addToSet: {
		changeLog: {
			date: Date;
			kind: "update";
			summary: string;
		};
	};
}

export interface SeedClaimsOptions {
	synchronizeExisting?: boolean;
}

export function seedSourceIdentity(source: Pick<SeedClaimSource, "title" | "publisher" | "order" | "doi" | "pmid" | "pmcid" | "url">) {
	for (const field of ["doi", "pmid", "pmcid", "url"] as const) {
		if (source[field]) return { [field]: source[field] };
	}
	return {
		title: source.title,
		...(source.publisher
			? { publisher: source.publisher }
			: {}),
		order: source.order
	};
}

export function canMatchSeedSourceByOrder(existing: ExistingClaimSourceForSeedSync, source: SeedClaimSource) {
	for (const field of ["doi", "pmid", "pmcid"] as const) {
		if (existing[field] && source[field] && existing[field] !== source[field]) return false;
	}
	return (![
		existing.url,
		existing.doi,
		existing.pmid,
		existing.pmcid
	].some(Boolean)) || (existing.title === source.title && existing.publisher === source.publisher);
}

export async function seedClaimSources(claimId: Types.ObjectId, sources: SeedClaimSource[]) {
	for (const source of sources) {
		let existingSource = await ClaimSource.findOne({
			claim: claimId,
			...seedSourceIdentity(source)
		});
		if (!existingSource && typeof source.order === "number") {
			const candidate = await ClaimSource.findOne({ claim: claimId, order: source.order });
			if (candidate && canMatchSeedSourceByOrder(candidate, source)) existingSource = candidate;
		}
		if (!existingSource) {
			await ClaimSource.create({
				claim: claimId,
				...source,
				citationCheckedAt: source.citationCheckedAt
					? new Date(source.citationCheckedAt)
					: undefined
			});
			continue;
		}
		const sourceUpdate = buildSeedSourceUpdate(existingSource, source);
		if (hasSeedSourceUpdate(sourceUpdate)) await ClaimSource.updateOne({ _id: existingSource._id }, sourceUpdate);
	}
}

interface ExistingClaimSourceForSeedSync {
	kind?: string;
	title?: string;
	publisher?: string;
	year?: number;
	url?: string;
	doi?: string;
	pmid?: string;
	pmcid?: string;
	isAnchor?: boolean;
	appraisal?: string;
	citationStatus?: string;
	citationCheckedAt?: Date | string;
	statusSources?: string[];
	stance?: string;
	note?: string;
	order?: number;
}

const optionalSeedStringFields = [
	"publisher",
	"url",
	"doi",
	"pmid",
	"pmcid"
] as const;

export const retiredSeedClaims: RetiredSeedClaim[] = [
	{
		topicSlug: "nutrition-and-diet",
		slug:
			"is-higher-potassium-intake-from-foods-or-potassium-salt-substitutes-recommended-for-blood-pressure",
		archivedAt: "2026-07-04T16:12:07.000Z",
		summary:
			"Archived the overlapping combined potassium page so coverage stays split between food-based potassium and potassium-enriched salt substitutes."
	}
];

function toSeedDate(value: string) {
	return new Date(value);
}

function datesMatch(existingValue: Date | string | undefined, seedValue: Date) {
	if (!existingValue) return false;
	const existingDate = existingValue instanceof Date
		? existingValue
		: new Date(existingValue);
	return !Number.isNaN(existingDate.getTime()) && existingDate.getTime() === seedValue.getTime();
}

function stringArraysMatch(existingValues: string[] | undefined, seedValues: string[]) {
	if (!existingValues || existingValues.length !== seedValues.length) return false;
	return existingValues.every((value, index) => value === seedValues[index]);
}

function hasSeedSourceUpdate(update: SeedSourceUpdate) {
	return Boolean(Object.keys(update.$set ?? {}).length || Object.keys(update.$unset ?? {}).length);
}

function hasSeedClaimUpdate(update: SeedClaimUpdate) {
	return Boolean(Object.keys(update.$set ?? {}).length);
}

export function seedClaimFields(seed: SeedClaim) {
	return {
		title: seed.title,
		status: seed.status,
		consensusBand: seed.consensusBand,
		agreementLevel: seed.agreementLevel,
		evidenceCertainty: seed.evidenceCertainty,
		confidenceScore: seed.confidenceScore,
		reviewMode: seed.reviewMode,
		bottomLine: seed.bottomLine,
		stableCore: seed.stableCore,
		openQuestions: seed.openQuestions,
		whatWouldChangeMinds: seed.whatWouldChangeMinds,
		misconceptions: seed.misconceptions,
		misconceptionTags: seed.misconceptionTags,
		editorSummary: seed.editorSummary,
		uncertaintySummary: seed.uncertaintySummary,
		uncertaintyDrivers: seed.uncertaintyDrivers,
		searchDatabases: seed.searchDatabases,
		searchCutoffAt: toSeedDate(seed.searchCutoffAt),
		inclusionRules: seed.inclusionRules,
		exclusionRules: seed.exclusionRules,
		surveillanceSpec: seed.surveillanceSpec,
		appraisalTools: seed.appraisalTools,
		evidenceSummaries: seed.evidenceSummaries,
		institutionalAnchors: seed.institutionalAnchors,
		authorLine: seed.authorLine,
		reviewerLine: seed.reviewerLine,
		coiSummary: seed.coiSummary,
		independenceSummary: seed.independenceSummary,
		lastRetractionCheckAt: toSeedDate(seed.lastRetractionCheckAt),
		changeLog: seed.changeLog.map(entry => ({
			...entry,
			date: toSeedDate(entry.date)
		}))
	};
}

function normalizeSeedValue(value: unknown): unknown {
	if (value instanceof Date) return value.toISOString();
	if (Array.isArray(value)) return value.map(normalizeSeedValue);
	if (value && typeof value === "object") {
		if ("toObject" in value && typeof value.toObject === "function") {
			return normalizeSeedValue(value.toObject());
		}

		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => key !== "_id")
				.sort(([left], [right]) => left.localeCompare(right))
				.map(([key, entryValue]) => [
					key,
					normalizeSeedValue(entryValue)
				])
		);
	}
	return value;
}

function seedValuesMatch(existingValue: unknown, seedValue: unknown) {
	return JSON.stringify(normalizeSeedValue(existingValue)) === JSON.stringify(normalizeSeedValue(seedValue));
}

export function buildSeedClaimUpdate(existingClaim: Record<string, unknown>, seed: SeedClaim): SeedClaimUpdate {
	const $set: Record<string, unknown> = {};

	for (const [field, seedValue] of Object.entries(seedClaimFields(seed))) {
		if (!seedValuesMatch(existingClaim[field], seedValue)) {
			$set[field] = seedValue;
		}
	}

	return Object.keys($set).length
		? { $set }
		: {};
}

export function buildRetiredSeedClaimUpdate(retired: RetiredSeedClaim): RetiredSeedClaimUpdate {
	return {
		$set: {
			status: "archived"
		},
		$addToSet: {
			changeLog: {
				date: toSeedDate(retired.archivedAt),
				kind: "update",
				summary: retired.summary
			}
		}
	};
}

export function buildSeedSourceUpdate(
	existingSource: ExistingClaimSourceForSeedSync,
	source: SeedClaimSource
): SeedSourceUpdate {
	const $set: Record<string, unknown> = {};
	const $unset: Record<string, ""> = {};

	function setIfChanged(field: keyof ExistingClaimSourceForSeedSync, value: unknown) {
		if (existingSource[field] !== value) {
			$set[field] = value;
		}
	}

	function syncOptionalString(field: (typeof optionalSeedStringFields)[number]) {
		const value = source[field] ?? "";
		if (value) {
			setIfChanged(field, value);
			return;
		}
		if (existingSource[field]) {
			$unset[field] = "";
		}
	}

	setIfChanged("kind", source.kind);
	setIfChanged("title", source.title);
	for (const field of optionalSeedStringFields) {
		syncOptionalString(field);
	}
	if (typeof source.year === "number") {
		setIfChanged("year", source.year);
	}
	else if (existingSource.year) {
		$unset.year = "";
	}
	setIfChanged("isAnchor", Boolean(source.isAnchor));
	setIfChanged("appraisal", source.appraisal ?? "not_appraised");
	setIfChanged("citationStatus", source.citationStatus ?? "current");
	if (source.citationCheckedAt) {
		const citationCheckedAt = new Date(source.citationCheckedAt);
		if (!datesMatch(existingSource.citationCheckedAt, citationCheckedAt)) {
			$set.citationCheckedAt = citationCheckedAt;
		}
	}
	else if (existingSource.citationCheckedAt) {
		$unset.citationCheckedAt = "";
	}
	const statusSources = source.statusSources ?? [];
	if (!stringArraysMatch(existingSource.statusSources, statusSources)) {
		$set.statusSources = statusSources;
	}
	setIfChanged("stance", source.stance);
	setIfChanged("note", source.note);
	setIfChanged("order", source.order);

	return {
		...(Object.keys($set).length
			? { $set }
			: {}),
		...(Object.keys($unset).length
			? { $unset }
			: {})
	};
}

function seedKey(topicSlug: string, slug: string) {
	return `${topicSlug}/${slug}`;
}

/**
 * Import time is publication infrastructure, not evidence of a new review.
 * Use only dated review/publication records; cosmetic updates do not refresh it.
 */
export function seedReviewDates(seed: Pick<SeedClaim, "changeLog">) {
	const dates = seed.changeLog
		.filter(entry => ["review", "publication"].includes(entry.kind))
		.map(entry => recordedDate(entry.date))
		.filter((date): date is string => Boolean(date))
		.sort();
	// A legacy entry with only updates can supply its earliest content-record
	// date, explicitly labelled source_record, never an asserted expert review.
	const latest
		= dates.at(-1)
			?? seed.changeLog
				.map(entry => recordedDate(entry.date))
				.filter((date): date is string => Boolean(date))
				.sort()[0];
	return latest
		? {
				lastReviewedAt: new Date(latest),
				reviewDateBasis: "source_record" as const,
				nextReviewAt: new Date(new Date(latest).getTime() + 180 * 24 * 60 * 60 * 1000)
			}
		: {};
}

async function archiveRetiredSeedClaims(activeSeedKeys: Set<string>) {
	for (const retired of retiredSeedClaims) {
		if (activeSeedKeys.has(seedKey(retired.topicSlug, retired.slug))) continue;

		const topic = await Topic.findOne({ slug: retired.topicSlug });
		if (!topic) continue;

		await Claim.updateOne(
			{
				topic: topic._id,
				slug: retired.slug,
				status: { $ne: "archived" }
			},
			buildRetiredSeedClaimUpdate(retired)
		);
	}
}

async function synchronizeSeedClaim(seed: SeedClaim, synchronizeExisting: boolean) {
	const topic = await Topic.findOne({ slug: seed.topicSlug });
	if (!topic) return;

	const existingClaim = await Claim.findOne({ topic: topic._id, slug: seed.slug });
	const claim
		= existingClaim
			?? (await Claim.create({
				topic: topic._id,
				slug: seed.slug,
				...seedClaimFields(seed),
				...seedReviewDates(seed),
				publishedAt: seed.status === "published"
					? new Date()
					: undefined
			}));

	if (existingClaim && !synchronizeExisting) {
		return;
	}

	const claimUpdate = buildSeedClaimUpdate({
		...claim.toObject()
	}, seed);
	const missingFields: Record<string, unknown> = {
		...(claimUpdate.$set ?? {})
	};
	if (!claim.agreementLevel) missingFields.agreementLevel = seed.agreementLevel;
	if (!claim.evidenceCertainty) missingFields.evidenceCertainty = seed.evidenceCertainty;
	if (!claim.reviewMode) missingFields.reviewMode = seed.reviewMode;
	// Existing dates and schedules retain their provenance, including unknown
	// provenance. A synchronization must not fabricate a completed review.
	if (seed.status === "published" && !claim.publishedAt) missingFields.publishedAt = new Date();
	if (hasSeedClaimUpdate({ $set: missingFields })) {
		await Claim.updateOne({ _id: claim._id }, {
			$set: missingFields,
			$inc: { __v: 1 }
		});
	}

	await seedClaimSources(claim._id, seed.sources);
	await recordSeedReaderAnnouncement(claim._id, seed.readerAnnouncement);
}

export async function seedClaims(options: SeedClaimsOptions = {}) {
	const synchronizeExisting = options.synchronizeExisting === true;
	const activeSeedKeys = new Set(defaultClaims.map(seed => seedKey(seed.topicSlug, seed.slug)));

	for (const seed of defaultClaims) {
		await synchronizeSeedClaim(seed, synchronizeExisting);
	}

	if (synchronizeExisting) {
		await archiveRetiredSeedClaims(activeSeedKeys);
	}
}
