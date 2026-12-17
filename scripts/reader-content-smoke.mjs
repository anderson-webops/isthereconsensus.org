import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readerExpansionClaims } from "../back-end/dist/data/claim-expansion-reader.js";
import { reviewedCatalog } from "../back-end/dist/data/reviewedCatalog.js";
import { Claim } from "../back-end/dist/models/schemas/Claim.js";
import { createIsolatedBrowserPage } from "./isolated-browser-page.mjs";

export async function checkReaderContent({ api, browser, base, restartBackend }) {
	const context = await browser.createBrowserContext();
	const page = await createIsolatedBrowserPage(context, base);
	const errors = [];
	page.on("pageerror", error => errors.push(error.message));
	const snapshots = [];
	const require = createRequire(import.meta.url);
	try {
		const explanationQuery = encodeURIComponent("inflation compounds");
		const explanationSlug = "does-a-falling-inflation-rate-mean-that-prices-are-falling";
		for (const path of [`/claims?q=${explanationQuery}`, `/search/suggestions?q=${explanationQuery}`]) {
			const { data } = await api(path);
			assert.ok(data.claims.slice(0, 3).some(claim => claim.slug === explanationSlug), `${path}: stable-core concept missing`);
			for (const claim of data.claims) {
				assert.ok(!("editorNotes" in claim));
				assert.ok(!("submittedByEmail" in claim));
			}
		}
		const personalTreatmentQuery = encodeURIComponent("Should I stop my prescribed treatment based only on one headline?");
		for (const path of [`/claims?q=${personalTreatmentQuery}`, `/search/suggestions?q=${personalTreatmentQuery}`]) {
			const { data } = await api(path);
			assert.deepEqual(data.claims, [], `${path}: incidental evidence for an individual treatment decision`);
		}
		for (const entry of readerExpansionClaims) {
			const seed = reviewedCatalog.find(claim => claim.topicSlug === entry.topicSlug && claim.slug === entry.slug);
			const { data } = await api(`/topics/${seed.topicSlug}/claims/${seed.slug}`);
			assert.equal(data.claim.bottomLine, seed.bottomLine);
			assert.deepEqual(data.claim.stableCore, seed.stableCore);
			assert.deepEqual(data.claim.inclusionRules, seed.inclusionRules);
			assert.deepEqual(data.claim.exclusionRules, seed.exclusionRules);
			assert.equal(data.claim.sources.length, seed.sources.length);
			assert.deepEqual(data.claim.sources.map(source => [source.url, source.citationStatus, source.kind, source.appraisal]), seed.sources.map(source => [source.url, source.citationStatus, source.kind, source.appraisal]));
			const stored = await Claim.findOne({ slug: seed.slug }).lean();
			assert.ok(stored);
			assert.equal(await Claim.countDocuments({ topic: stored.topic, slug: stored.slug }), 1);
			assert.equal(stored.readerUpdates.length, 1);
			assert.equal(stored.readerUpdates[0].id, seed.readerAnnouncement.id);
			assert.equal(stored.lastReviewedAt.toISOString(), seed.searchCutoffAt);
			snapshots.push({ slug: stored.slug, id: String(stored._id), updates: JSON.stringify(stored.readerUpdates), reviewedAt: stored.lastReviewedAt.toISOString() });
			const response = await page.goto(`${base}/consensus/${seed.topicSlug}/${seed.slug}`, { waitUntil: "networkidle0" });
			assert.equal(response.status(), 200);
			await page.waitForFunction(title => document.querySelector("h1")?.textContent?.includes(title), {}, seed.title);
			await page.$eval("#review-status", element => { element.open = true; });
			const text = await page.$eval("main", element => element.innerText.replace(/\s+/g, " "));
			assert.ok(text.includes(seed.bottomLine), seed.slug);
			const scope = await page.$$eval('[aria-labelledby="review-scope-title"] .review-scope__group', groups =>
				groups.map(group => ({
					title: group.querySelector("h3").textContent.trim(),
					items: Array.from(group.querySelectorAll("li"), item => item.textContent.trim())
				}))
			);
			assert.deepEqual(scope, [
				{ title: "Included evidence", items: (seed.inclusionRules ?? []).map(rule => rule.trim()).filter(Boolean) },
				{ title: "Excluded evidence", items: (seed.exclusionRules ?? []).map(rule => rule.trim()).filter(Boolean) }
			].filter(group => group.items.length), `${seed.slug}: full recorded scope missing or changed`);
			assert.ok(text.includes("independent expert review not completed"));
			const technicalSources = seed.sources.filter(source => source.kind === "technical_reference");
			if (technicalSources.length) {
				const technicalGroup = await page.$(".source-group:has(.source-group__summary)");
				assert.ok(technicalGroup);
				await page.$$eval(".source-group", groups => {
					for (const group of groups) if (group.textContent.includes("Technical and measurement references")) group.open = true;
				});
				const rendered = await page.$eval("main", element => element.innerText);
				assert.ok(rendered.includes("not formal consensus statements"));
				for (const source of technicalSources) assert.ok(rendered.includes(source.title));
			}
			await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
			await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
			for (const color of ["light", "dark"]) {
				await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: color }]);
				await page.waitForFunction(color => document.documentElement.classList.contains("dark") === (color === "dark"), {}, color);
				for (const width of [1280, 320]) {
					await page.setViewport({ width, height: 900 });
					await page.evaluate(width => { document.documentElement.style.fontSize = width === 320 ? "200%" : "100%"; }, width);
					const result = await page.evaluate(() => globalThis.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] } }));
					assert.deepEqual(result.violations, [], `${seed.slug}: ${color}/${width}`);
					assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
				}
			}
		}
		await page.goto(`${base}/guides/browsing-privacy`, { waitUntil: "networkidle0" });
		await page.waitForSelector(".guide-source-list");
		assert.equal(await page.$$eval(".guide-review-links a", links => links.length), 3);
		const guideText = await page.$eval("main", element => element.innerText);
		assert.ok(guideText.includes("does not mean it can automatically decrypt"));
		assert.ok(guideText.includes("independent expert review has not been completed"));
		const originsResponse = await page.goto(`${base}/guides/reading-fossil-and-ancestry-evidence`, { waitUntil: "networkidle0" });
		assert.equal(originsResponse.status(), 200);
		await page.waitForSelector(".guide-source-list");
		assert.equal(await page.$$eval(".guide-review-links a", links => links.length), 5);
		const originsText = await page.$eval("main", element => element.innerText.replace(/\s+/g, " "));
		assert.ok(originsText.includes("still includes animal foods"));
		assert.ok(originsText.includes("not two independent studies"));
		assert.ok(originsText.includes("independent expert review has not been completed"));
		const spaceResponse = await page.goto(`${base}/guides/reading-space-observations`, { waitUntil: "networkidle0" });
		assert.equal(spaceResponse.status(), 200);
		await page.waitForSelector(".guide-source-list");
		assert.equal(await page.$$eval(".guide-review-links a", links => links.length), 10);
		const spaceText = await page.$eval("main", element => element.innerText.replace(/\s+/g, " "));
		assert.ok(spaceText.includes("not a resolved photograph"));
		assert.ok(spaceText.includes("not two independent confirmations"));
		assert.ok(spaceText.includes("not an exhaustive review of later comparisons"));
		assert.ok(spaceText.includes("independent expert review has not been completed"));
		for (const [slug, qualification, reviewCount] of [
			["reading-flood-and-groundwater-claims", "not a complete basin observation", 10],
			["reading-tides-waves-and-ocean-measurements", "not a universal zero-transport theorem", 10],
			["reading-heat-and-light-claims", "independent expert review has not been completed", 20],
			["reading-averages-percentages-and-probability", "Unknown is not measured zero", 20],
			["reading-electrical-quantities-and-circuit-claims", "Model agreement is not device certification", 20],
			["reading-motion-forces-and-energy-claims", "A conserved total does not freeze every part", 32],
			["reading-digital-security-and-data-protection-claims", "Authenticated is not a synonym for harmless or truthful", 16],
			["reading-weather-forecasts-and-measurements", "A radar pixel is not a rain gauge on every street", 18],
			["reading-test-scores-and-school-comparisons", "A ranking is not a curriculum map", 18],
			["reading-inflation-jobs-and-gdp-headlines", "A changed ruler is not a changed economy", 18]
		]) {
			const response = await page.goto(`${base}/guides/${slug}`, { waitUntil: "networkidle0" });
			assert.equal(response.status(), 200);
			await page.waitForSelector(".guide-source-list");
			assert.equal(await page.$$eval(".guide-review-links a", (links) => links.length), reviewCount);
			const text = await page.$eval("main", (element) => element.innerText.replace(/\s+/g, " "));
			assert.ok(text.includes(qualification));
			assert.ok(text.includes("independent expert review has not been completed"));
		}
		await restartBackend();
		for (const snapshot of snapshots) {
			const stored = await Claim.findOne({ slug: snapshot.slug }).lean();
			assert.equal(String(stored._id), snapshot.id);
			assert.equal(JSON.stringify(stored.readerUpdates), snapshot.updates);
			assert.equal(stored.lastReviewedAt.toISOString(), snapshot.reviewedAt);
			assert.equal(await Claim.countDocuments({ topic: stored.topic, slug: stored.slug }), 1);
		}
		assert.deepEqual(errors, []);
	}
	finally {
		await context.close();
	}
	console.log(`reader content: ${snapshots.length} unique seeded reviews, exact anonymous APIs, rendered qualifications, ${snapshots.length * 4} responsive accessibility cases, guide links and restart-stable dates/announcements passed`);
}
