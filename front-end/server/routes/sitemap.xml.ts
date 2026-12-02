import { defineEventHandler, setHeader } from "h3";
import { useRuntimeConfig } from "nitropack/runtime";
import { evidenceComparisons } from "../../src/data/comparisons";
import { readingGuides } from "../../src/data/reading-guides";
import { buildApiUrl } from "../../src/utils/api";
import { createDynamicSitemapLoader } from "../utils/sitemap-routes";

const httpPattern = /^https?:\/\//;
const trailingSlashPattern = /\/$/;
const leadingSlashPattern = /^\//;

function xmlEscape(value: string) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll("\"", "&quot;")
		.replaceAll("'", "&apos;");
}

function formatLastmod(value?: string) {
	if (!value) return "";
	const parsed = new Date(value);
	if (Number.isNaN(parsed.getTime())) return "";
	return parsed.toISOString();
}

function resolveApiBase(configured: string, origin: string) {
	if (httpPattern.test(configured)) return configured.replace(trailingSlashPattern, "");

	return new URL(configured.replace(leadingSlashPattern, ""), `${origin}/`)
		.toString()
		.replace(trailingSlashPattern, "");
}

const loadDynamicRoutes = createDynamicSitemapLoader({
	async fetchTopics(apiBase, signal) {
		const response = await $fetch<{ topics?: Array<{ slug: string; updatedAt?: string }> }>(
			buildApiUrl(apiBase, "/topics"),
			{ signal, retry: 0 }
		);
		return response.topics ?? [];
	},
	async fetchClaims(apiBase, slug, signal) {
		const response = await $fetch<{
			claims?: Array<{ slug: string; updatedAt?: string; lastReviewedAt?: string }>;
		}>(buildApiUrl(apiBase, `/topics/${slug}/claims`), { signal, retry: 0 });
		return response.claims ?? [];
	}
});

export default defineEventHandler(async (event) => {
	const config = useRuntimeConfig(event);
	const origin = new URL(String(config.public.siteUrl || "https://isthereconsensus.org")).origin;
	const apiBase = resolveApiBase(String(config.apiInternalBase || config.public.apiBase || "/api"), origin);
	const staticRoutes: Array<{ path: string; lastmod?: string }> = [
		{ path: "/" },
		{ path: "/account-deletion-and-retention" },
		{ path: "/ask" },
		{ path: "/automation-and-ai" },
		{ path: "/community-guidelines" },
		{ path: "/conflicts-and-funding" },
		{ path: "/consensus" },
		{ path: "/compare" },
		{ path: "/roadmap" },
		{ path: "/copyright-and-trademark" },
		{ path: "/corrections" },
		{ path: "/expert-review-program" },
		{ path: "/explainers" },
		{ path: "/guides" },
		{ path: "/misconceptions" },
		{ path: "/moderation-and-appeals" },
		{ path: "/privacy" },
		{ path: "/standards" },
		{ path: "/terms" }
	];

	const dynamicRoutes = await loadDynamicRoutes(apiBase);

	const seen = new Set<string>();
	const guideRoutes = readingGuides.map(guide => ({ path: `/guides/${guide.slug}`, lastmod: guide.checkedAt }));
	const comparisonRoutes = evidenceComparisons.map(comparison => ({
		path: `/compare/${comparison.slug}`,
		lastmod: comparison.checkedAt
	}));
	const body = [
		...staticRoutes,
		...guideRoutes,
		...comparisonRoutes,
		...dynamicRoutes
	]
		.filter((entry) => {
			if (seen.has(entry.path)) return false;
			seen.add(entry.path);
			return true;
		})
		.map((entry) => {
			const loc = new URL(entry.path, `${origin}/`).toString();
			const lastmod = formatLastmod(entry.lastmod);
			return `<url><loc>${xmlEscape(loc)}</loc>${
				lastmod
					? `<lastmod>${xmlEscape(lastmod)}</lastmod>`
					: ""
			}</url>`;
		})
		.join("");

	setHeader(event, "content-type", "application/xml; charset=utf-8");

	return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`;
});
