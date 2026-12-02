export interface SitemapRoute {
	path: string;
	lastmod?: string;
}

export interface SitemapTopic {
	slug: string;
	updatedAt?: string;
}

export interface SitemapClaim {
	slug: string;
	updatedAt?: string;
	lastReviewedAt?: string;
}

interface SitemapSource {
	fetchTopics: (apiBase: string, signal: AbortSignal) => Promise<SitemapTopic[]>;
	fetchClaims: (apiBase: string, slug: string, signal: AbortSignal) => Promise<SitemapClaim[]>;
}

const CACHE_DURATION_MS = 5 * 60 * 1000;
const FAILURE_DURATION_MS = 30 * 1000;
const REFRESH_TIMEOUT_MS = 10 * 1000;
const MAX_TOPICS = 256;
const MAX_CLAIMS_PER_TOPIC = 500;
const MAX_DYNAMIC_ROUTES = 10_000;
const MAX_CONCURRENT_REQUESTS = 4;

export function createDynamicSitemapLoader(source: SitemapSource) {
	let cached: { apiBase: string; routes: SitemapRoute[]; expiresAt: number } | undefined;
	let pending: { apiBase: string; promise: Promise<SitemapRoute[]> } | undefined;

	async function refresh(apiBase: string): Promise<SitemapRoute[]> {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), REFRESH_TIMEOUT_MS);
		try {
			const topics = await source.fetchTopics(apiBase, controller.signal);
			if (!Array.isArray(topics) || topics.length > MAX_TOPICS) throw new Error("Sitemap topic limit exceeded");
			const topicRoutes: SitemapRoute[] = topics.map(({ slug, updatedAt }) => ({
				path: `/consensus/${slug}`,
				lastmod: updatedAt
			}));
			const claimGroups: SitemapRoute[][] = Array.from({ length: topics.length }, () => []);
			let nextTopic = 0;
			let claimCount = 0;
			const workerCount = Math.min(MAX_CONCURRENT_REQUESTS, topics.length);
			const workers = Array.from({ length: workerCount }, async () => {
				while (nextTopic < topics.length && !controller.signal.aborted) {
					const topicIndex = nextTopic++;
					const topic = topics[topicIndex];
					const claims = await source.fetchClaims(apiBase, topic.slug, controller.signal);
					if (!Array.isArray(claims) || claims.length > MAX_CLAIMS_PER_TOPIC) {
						controller.abort();
						throw new Error("Sitemap claim limit exceeded");
					}
					claimCount += claims.length;
					if (claimCount + topics.length > MAX_DYNAMIC_ROUTES) {
						controller.abort();
						throw new Error("Sitemap route limit exceeded");
					}
					claimGroups[topicIndex] = claims.map(({ slug, updatedAt, lastReviewedAt }) => ({
						path: `/consensus/${topic.slug}/${slug}`,
						lastmod: updatedAt || lastReviewedAt || topic.updatedAt
					}));
				}
			});
			const results = await Promise.allSettled(workers);
			if (controller.signal.aborted || results.some(result => result.status === "rejected")) {
				throw new Error("Sitemap refresh failed");
			}
			return topicRoutes.concat(claimGroups.flat());
		}
		finally {
			clearTimeout(timeout);
		}
	}

	return async function loadDynamicRoutes(apiBase: string): Promise<SitemapRoute[]> {
		if (cached && cached.apiBase === apiBase && cached.expiresAt > Date.now()) return cached.routes;
		if (pending?.apiBase === apiBase) return pending.promise;
		if (pending) return [];
		const promise = refresh(apiBase)
			.then((routes) => {
				cached = { apiBase, routes, expiresAt: Date.now() + CACHE_DURATION_MS };
				return routes;
			})
			.catch(() => {
				cached = { apiBase, routes: [], expiresAt: Date.now() + FAILURE_DURATION_MS };
				return [];
			})
			.finally(() => {
				pending = undefined;
			});
		pending = { apiBase, promise };
		return promise;
	};
}
