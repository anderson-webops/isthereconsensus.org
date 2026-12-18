import type { Types } from "mongoose";
import type { ITopic } from "../models/schemas/Topic.js";
import type { PublicClaimSourceReadinessCounts } from "./publicClaimReadiness.js";
import { Claim } from "../models/schemas/Claim.js";
import { ClaimSource } from "../models/schemas/ClaimSource.js";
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

export async function loadClaimSourceReadinessCountMap(claimIds: Types.ObjectId[]) {
	const sourceCountMap = new Map<string, PublicClaimSourceReadinessCounts>();
	if (!claimIds.length) return sourceCountMap;
	const sourcesByClaim = await loadSourcesByClaim(claimIds);
	for (const [claimId, claimSources] of sourcesByClaim) {
		sourceCountMap.set(claimId, {
			...summarizeClaimSourceReadiness(claimSources),
			sourceBasis: publicSourceBasis(claimSources)
		});
	}
	return sourceCountMap;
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
