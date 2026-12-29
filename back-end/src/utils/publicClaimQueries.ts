import type { QueryFilter, Types } from "mongoose";
import type { IClaim } from "../models/schemas/Claim.js";
import type { ITopic } from "../models/schemas/Topic.js";
import type { PublicClaimSourceReadinessCounts } from "./publicClaimReadiness.js";
import { Claim } from "../models/schemas/Claim.js";
import { ClaimSource } from "../models/schemas/ClaimSource.js";
import { Topic } from "../models/schemas/Topic.js";
import { toPublicEvidenceLandscape } from "./evidenceLandscape.js";
import {
	emptyPublicClaimSourceReadinessCounts,
	getPublicClaimReadiness,
	publicSourceBasis,
	summarizeClaimSourceReadiness
} from "./publicClaimReadiness.js";
import { toPublicClaim } from "./publicRecords.js";

async function loadSourcesByClaim(claimIds: Types.ObjectId[]) {
	const sources = await ClaimSource.find({
		claim: { $in: claimIds }
	}).lean();
	return Map.groupBy(sources, source => source.claim.toString());
}

export async function loadClaimSourceReadinessCountMap(claimIds: Types.ObjectId[], signal?: AbortSignal) {
	const sourceCountMap = new Map<string, PublicClaimSourceReadinessCounts>();
	const batchSize = 384;
	for (let start = 0; start < claimIds.length; start += batchSize) {
		signal?.throwIfAborted();
		const sources = await ClaimSource.find({
			claim: {
				$in: claimIds.slice(start, start + batchSize)
			}
		})
			.select("claim kind url doi pmid pmcid citationStatus evidenceProfile.publicationIntegrity.retracted -_id")
			.lean();
		for (const [claimId, claimSources] of Map.groupBy(sources, source => source.claim.toString())) {
			sourceCountMap.set(claimId, {
				...summarizeClaimSourceReadiness(claimSources),
				sourceBasis: publicSourceBasis(claimSources)
			});
		}
	}
	return sourceCountMap;
}

export function shareCatalogRead<Value>(load: (signal: AbortSignal) => Promise<Value>) {
	let active: { controller: AbortController; result: Promise<Value>; readers: number } | undefined;
	function start() {
		const controller = new AbortController();
		const result = load(controller.signal).finally(() => {
			if (active?.controller === controller) active = undefined;
		});
		return { controller, result, readers: 0 };
	}
	return async (signal: AbortSignal) => {
		signal.throwIfAborted();
		active ??= start();
		const batch = active;
		batch.readers++;
		const leave = () => {
			if (--batch.readers === 0 && active === batch) {
				active = undefined;
				batch.controller.abort();
			}
		};
		signal.addEventListener("abort", leave, { once: true });
		try {
			const result = await batch.result;
			signal.throwIfAborted();
			return result;
		}
		finally {
			signal.removeEventListener("abort", leave);
		}
	};
}

function catalogQuery(filter: QueryFilter<IClaim>) {
	return Claim.find(filter)
		.select("topic title slug status consensusBand agreementLevel evidenceCertainty confidenceScore reviewMode bottomLine searchCutoffAt lastReviewedAt publishedAt lastRetractionCheckAt editorSummary uncertaintySummary stableCore")
		.slice("openQuestions", 1)
		.slice("changeLog", 1)
		.slice("evidenceSummaries", 1);
}

function catalogSummary(claim: IClaim, source: PublicClaimSourceReadinessCounts) {
	return {
		_id: claim._id,
		title: claim.title,
		slug: claim.slug,
		consensusBand: claim.consensusBand,
		agreementLevel: claim.agreementLevel,
		evidenceCertainty: claim.evidenceCertainty,
		confidenceScore: claim.confidenceScore,
		reviewMode: claim.reviewMode,
		bottomLine: claim.bottomLine,
		sourceCount: source.sourceCount,
		sourceBasis: source.sourceBasis,
		searchCutoffAt: claim.searchCutoffAt,
		lastReviewedAt: claim.lastReviewedAt,
		publishedAt: claim.publishedAt,
		lastRetractionCheckAt: claim.lastRetractionCheckAt
	};
}

export async function loadPublicSearchCorpus(filter: QueryFilter<IClaim>, signal: AbortSignal, refresh = false) {
	const query = catalogQuery(filter).select("misconceptions misconceptionTags");
	if (refresh) query.maxTimeMS(1_000);
	const [claims, topics] = await Promise.all([
		query.lean(),
		Topic.find().sort({ order: 1, title: 1 }).lean()
	]);
	const topicById = new Map(topics.map(topic => [
		topic._id.toString(),
		topic
	]));
	const counts = await loadClaimSourceReadinessCountMap(claims.map(claim => claim._id), signal);
	signal.throwIfAborted();
	const searchableClaims = [];
	for (const claim of claims) {
		const source = counts.get(claim._id.toString());
		if (!source || !getPublicClaimReadiness(claim, source).isReady) continue;
		const topic = topicById.get(claim.topic.toString()) ?? null;
		searchableClaims.push({
			...catalogSummary(claim, source),
			status: claim.status,
			editorSummary: claim.editorSummary,
			stableCore: claim.stableCore,
			misconceptions: claim.misconceptions,
			misconceptionTags: claim.misconceptionTags,
			topic,
			topicSlug: topic?.slug ?? ""
		});
	}
	return { searchableClaims, topics };
}

export async function loadTopicHighlights(signal: AbortSignal) {
	const claims = await catalogQuery({ status: "published" })
		.select("evidenceLandscape")
		.slice("stableCore", 2)
		.sort({ lastReviewedAt: -1, publishedAt: -1, title: 1 })
		.lean();
	const counts = await loadClaimSourceReadinessCountMap(claims.map(claim => claim._id), signal);
	signal.throwIfAborted();
	const highlights = new Map<string, { claimCount: number; featuredClaims: unknown[] }>();
	for (const claim of claims) {
		const source = counts.get(claim._id.toString());
		if (!source || !getPublicClaimReadiness(claim, source).isReady) continue;
		const key = claim.topic.toString();
		const current = highlights.get(key) ?? { claimCount: 0, featuredClaims: [] };
		current.claimCount++;
		if (current.featuredClaims.length < 3) {
			current.featuredClaims.push({
				...catalogSummary(claim, source),
				evidenceLandscape: toPublicEvidenceLandscape(claim)
			});
		}
		highlights.set(key, current);
	}
	return highlights;
}

export async function loadPublicTopicClaims(topic: ITopic, limit?: number) {
	const claims = await Claim.find({ topic: topic._id, status: "published" })
		.sort({ lastReviewedAt: -1, publishedAt: -1, title: 1 })
		.lean();
	if (!claims.length) return { slugs: [], claims: [] };
	const sourcesByClaim = await loadSourcesByClaim(claims.map(claim => claim._id));
	const results = [];
	const slugs = [];
	for (const claim of claims) {
		const sources = sourcesByClaim.get(claim._id.toString()) ?? [];
		const counts = summarizeClaimSourceReadiness(sources);
		if (!getPublicClaimReadiness(claim, counts).isReady) continue;
		slugs.push(claim.slug);
		if (limit !== undefined && results.length >= limit) continue;
		results.push(toPublicClaim(claim, {
			topic,
			sourceCount: counts.sourceCount,
			sourceBasis: publicSourceBasis(sources),
			reviewSources: sources
		}));
	}
	return { slugs, claims: results };
}

export async function loadVisibleLibraryClaims(claimIds: string[]) {
	if (!claimIds.length) return [];
	const claims = await Claim.find({
		_id: { $in: claimIds },
		status: "published"
	})
		.populate("topic")
		.lean();
	const counts = await loadClaimSourceReadinessCountMap(claims.map(claim => claim._id));
	return claims.filter(
		claim =>
			claim.topic
			&& getPublicClaimReadiness(claim, counts.get(String(claim._id)) ?? emptyPublicClaimSourceReadinessCounts)
				.isReady
	);
}
