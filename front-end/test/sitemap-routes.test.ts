import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createDynamicSitemapLoader } from "../server/utils/sitemap-routes";

describe("bounded dynamic sitemap routes", () => {
	it("shares one refresh and caps concurrent claim requests", async () => {
		let topicCalls = 0;
		let activeClaims = 0;
		let peakClaims = 0;
		const load = createDynamicSitemapLoader({
			async fetchTopics() {
				topicCalls += 1;
				return Array.from({ length: 12 }, (_, index) => ({ slug: `topic-${index}` }));
			},
			async fetchClaims(_apiBase, slug) {
				activeClaims += 1;
				peakClaims = Math.max(peakClaims, activeClaims);
				await new Promise(resolve => setTimeout(resolve, 2));
				activeClaims -= 1;
				return [
					{ slug: `claim-${slug}` }
				];
			}
		});
		const [first, second, third] = await Promise.all([
			load("https://example.test"),
			load("https://example.test"),
			load("https://example.test")
		]);
		assert.deepEqual(first, second);
		assert.deepEqual(second, third);
		assert.equal(topicCalls, 1);
		assert.equal(peakClaims, 4);
		assert.equal(first.length, 24);
		assert.equal(first[12]?.path, "/consensus/topic-0/claim-topic-0");
		assert.equal(first[23]?.path, "/consensus/topic-11/claim-topic-11");
		assert.deepEqual(await load("https://example.test"), first);
		assert.equal(topicCalls, 1);
	});

	it("fails to static routes when the topic or claim budget is exceeded", async () => {
		let claimCalls = 0;
		const tooManyTopics = createDynamicSitemapLoader({
			async fetchTopics() {
				return Array.from({ length: 257 }, (_, index) => ({ slug: `topic-${index}` }));
			},
			async fetchClaims() {
				claimCalls += 1;
				return [];
			}
		});
		assert.deepEqual(await tooManyTopics("https://example.test"), []);
		assert.equal(claimCalls, 0);
		const tooManyClaims = createDynamicSitemapLoader({
			async fetchTopics() {
				return [
					{ slug: "topic" }
				];
			},
			async fetchClaims() {
				return Array.from({ length: 501 }, (_, index) => ({ slug: `claim-${index}` }));
			}
		});
		assert.deepEqual(await tooManyClaims("https://example.test"), []);
	});

	it("caches backend failures briefly rather than retrying each public request", async () => {
		let attempts = 0;
		const load = createDynamicSitemapLoader({
			async fetchTopics() {
				attempts += 1;
				throw new Error("synthetic backend failure");
			},
			async fetchClaims() {
				return [];
			}
		});
		assert.deepEqual(await load("https://example.test"), []);
		assert.deepEqual(await load("https://example.test"), []);
		assert.equal(attempts, 1);
	});
});
