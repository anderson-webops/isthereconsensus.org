import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { revisedAnswers } from "../src/data/catalog-answers-2026-12.js";
import { catalogCorrections } from "../src/data/catalog-corrections-2026-12.js";
import { updatedReferences } from "../src/data/catalog-links-2026-12.js";
import { correctionNotices } from "../src/data/catalog-notices-2026-12.js";
import { defaultClaims } from "../src/data/claims.js";
import { reviewCatalogEntry, reviewedCatalog } from "../src/data/reviewedCatalog.js";
import { seedClaimFields } from "../src/data/seedClaims.js";
import { Claim } from "../src/models/schemas/Claim.js";
import { ClaimSource } from "../src/models/schemas/ClaimSource.js";
import { createCatalogReviewProposal } from "../src/utils/catalogReviewProposal.js";
import { summarizeClaimSourceReadiness } from "../src/utils/publicClaimReadiness.js";

const catalog = new Map(reviewedCatalog.map(claim => [`${claim.topicSlug}/${claim.slug}`, claim]));
const changed = reviewedCatalog.filter((claim, index) => claim !== defaultClaims[index]);
const updated = reviewedCatalog.flatMap((claim, index) => claim.sources.filter(source => !defaultClaims[index]!.sources.includes(source)));

function studyIdentifiers(source: (typeof updated)[number]) {
	const url = decodeURIComponent(source.url ?? "");
	const linked = {
		doi: url.match(/^https?:\/\/(?:www\.)?doi\.org\/(10\.[^?#]+)/i)?.[1]?.toLowerCase(),
		pmid: url.match(/^https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/i)?.[1],
		pmcid: url.match(/^https?:\/\/(?:pmc|www)\.ncbi\.nlm\.nih\.gov\/(?:pmc\/)?articles\/(PMC\d+)/i)?.[1]
	};
	const ids = {
		doi: source.doi?.toLowerCase(),
		pmid: source.pmid,
		pmcid: source.pmcid
	};
	for (const field of ["doi", "pmid", "pmcid"] as const) {
		if (!linked[field]) continue;
		if (ids[field]) assert.equal(ids[field], linked[field], source.url);
		ids[field] = linked[field];
	}
	return Object.entries(ids).filter((entry): entry is [string, string] => Boolean(entry[1]));
}

describe("December catalog review", () => {
	it("applies each revised answer once and validates every proposed article", async () => {
		for (const [key, answer] of Object.entries(revisedAnswers)) {
			assert.equal(catalog.get(key)?.bottomLine, answer, key);
		}
		for (const claim of changed) {
			await new Claim({
				...seedClaimFields(claim),
				slug: claim.slug,
				topic: "123456789012345678901234"
			}).validate();
		}
	});

	it("replaces the five shared prompts with article-specific checks while retaining open questions", () => {
		const counts = new Map<string, number>();
		for (const check of defaultClaims.flatMap(claim => claim.whatWouldChangeMinds)) {
			counts.set(check, (counts.get(check) ?? 0) + 1);
		}
		const replacements = new Set<string>();
		for (const [index, before] of defaultClaims.entries()) {
			if (!before.whatWouldChangeMinds.some(check => counts.get(check)! > 1)) continue;
			const after = reviewedCatalog[index]!;
			assert.equal(after.whatWouldChangeMinds.length, 1, before.slug);
			const replacement = after.whatWouldChangeMinds[0]!.trim();
			assert.ok(replacement && !counts.has(replacement), before.slug);
			assert.deepEqual(after.openQuestions, before.openQuestions);
			replacements.add(replacement);
		}
		assert.equal(replacements.size, 64);
	});

	it("checks study identifiers against the indexed work before publication", () => {
		const records = [
			["10.1001/jamanetworkopen.2021.20391", "34436612", "Primary Ovarian Insufficiency"],
			["10.1111/idj.12469", "30697711", "Promoting oral health"],
			["10.3389/fneur.2022.911996", "35832171", "Continual Positive Airway Pressure Therapy"],
			["10.1016/S2213-8587(15)00291-0", "26377054", "over 15-year follow-up"],
			["10.1038/s41588-019-0379-x", "30926966", "may exacerbate health disparities"],
			["10.1016/j.jtho.2021.06.017", "34246791", "Advanced NSCLC: A Consensus Statement"],
			["10.1007/s40572-014-0020-1", "25328861", "Following Smoke-Free Legislations"],
			["10.1136/bmj.l4570", "31434697", "accelerometry measured physical activity and sedentary time"],
			["10.1093/nsr/nwae047", "38883300", "high-temperature conventional superconductivity"],
			["10.1016/S0140-6736(07)61835-2", "18221781", "CONSORT for reporting randomised trials"],
			["10.2215/CJN.0000000000000568", "39792537", "Sodium-Glucose Cotransporter 2 Inhibitors"],
			["10.1001/jamapediatrics.2024.5542", "39761023", "Fluoride Exposure"],
			["10.1002/14651858.CD011161.pub2", "27455163", "Sun protection"],
			["10.1016/j.sleep.2018.09.030", "30529774", "obstructive sleep apnea"],
			["10.1289/ehp.1408092", "24911630", "Lung Cancer"],
			["10.1289/EHP7932", "33730866", "Blood Lead Levels"],
			["10.1371/journal.pone.0264661", "35947594", "medRxiv preprints"],
			["10.1001/jama.2024.6739", "38888913", "Weight Management"],
			["10.1093/eurheartj/ehab454", "34333589", "adiposity"],
			["10.1111/jsr.13939", "37434463", "melatonin and ramelteon"],
			["10.1098/rstb.2005.1711", "16553317", "Tropical forests"],
			["10.1519/JSC.0000000000000434", "24552795", "Cold-Water Immersion"],
			["10.1093/ajcn/nqac123", "35670128", "ultra-processed foods"],
			["10.1126/sciadv.abq0135", "36223462", "fishing gear lost"],
			["10.1002/14651858.CD001800.pub5", "42754260", "cardiac rehabilitation"],
			["10.1007/s11904-017-0363-y", "28875422", "Public Order Outcomes"],
			["10.1016/j.drugpo.2018.09.009", "30344005", "young adults"],
			["10.1126/science.abh3629", "34882461", "tropical forest recovery"],
			["10.1126/science.adp4671", "40048533", "butterfly declines"]
		] as const;
		for (const [doi, pmid, title] of records) {
			const matches = updated.filter(source => source.doi === doi);
			assert.ok(matches.length, doi);
			for (const source of matches) {
				assert.equal(source.pmid, pmid, doi);
				assert.ok(source.title.toLowerCase().includes(title.toLowerCase()), doi);
			}
		}
	});

	it("uses a consistent year for repeated works and the cited edition rather than a protocol or earlier version", () => {
		const years = new Map<string, number>();
		for (const source of reviewedCatalog.flatMap(claim => claim.sources)) {
			if (!source.year) continue;
			const doi = source.doi?.toLowerCase();
			for (const key of [doi, source.url]) {
				if (!key) continue;
				if (years.has(key)) assert.equal(source.year, years.get(key), key);
				years.set(key, source.year);
			}
		}
		assert.equal(years.get("10.1002/cl2.1112"), 2020);
		assert.equal(years.get("10.12688/f1000research.52894.2"), 2022);
		assert.equal(years.get("10.1136/bmjopen-2020-048478"), 2022);
		assert.equal(years.get("10.4401/ag-7655"), 2019);
		assert.equal(years.get("https://www.nice.org.uk/guidance/ng222/chapter/recommendations"), 2022);
	});

	it("distinguishes a small pooled benefit from reliable matching for individual students", () => {
		const matching = catalog.get("education-and-learning/does-matching-instruction-to-a-students-learning-style-improve-achievement")!;
		assert.match(matching.bottomLine, /small average benefit/);
		assert.match(matching.uncertaintySummary, /quality/);
		assert.equal(matching.sources.find(source => source.doi === "10.1111/j.1539-6053.2009.01038.x")?.isAnchor, false);
		const analysis = matching.sources.find(source => source.doi === "10.3389/fpsyg.2024.1428732")!;
		assert.equal(analysis.kind, "meta_analysis");
		assert.equal(analysis.pmid, "39055994");
		assert.ok(analysis.isAnchor);
	});

	it("links the LK-99 measurement rather than the editorial and distinguishes technical explanations from systematic reviews", () => {
		const physics = catalog.get("physics-and-chemistry/has-room-temperature-superconductivity-at-ordinary-pressure-been-independently-confirmed")!;
		const experiment = physics.sources[2]!;
		assert.equal(experiment.title, "Ferromagnetic half levitation of LK-99-like synthetic samples");
		assert.equal(experiment.doi, "10.1007/s11433-023-2201-9");
		assert.equal(experiment.publisher, "Science China Physics, Mechanics & Astronomy");
		assert.equal(experiment.kind, "landmark_study");
		assert.deepEqual(experiment.statusSources, ["https://doi.org/10.1007/s11433-023-2201-9"]);
		assert.equal(physics.sources[0]?.kind, "technical_reference");
		assert.equal(physics.sources[1]?.kind, "context");
		const messaging = catalog.get("physics-and-chemistry/does-quantum-entanglement-allow-faster-than-light-messaging")!;
		assert.ok(messaging.sources.every(source => source.kind === "technical_reference"));
		assert.equal(messaging.sources[2]?.title, "Nonlocal Quantum Information Transfer Without Superluminal Signalling and Communication");
		assert.equal(messaging.sources[2]?.doi, "10.1007/s10701-016-9987-9");
	});

	it("preserves provenance when adding a DOI to the same PubMed record", () => {
		const url = "https://pubmed.ncbi.nlm.nih.gov/29897866/";
		const baseline = defaultClaims.find(claim => claim.sources.some(source => source.url === url))!;
		const original = baseline.sources.find(source => source.url === url)!;
		const revised = reviewCatalogEntry(baseline).sources.find(source => source.url === url)!;
		assert.equal(revised.doi, "10.1056/NEJMoa1800389");
		assert.equal(revised.pmid, original.pmid);
		const labels = ["Crossref", "PubMed", "Europe PMC"];
		assert.deepEqual(revised.statusSources, [...labels, url]);
		assert.deepEqual(original.statusSources, labels);

		const divergent = structuredClone(baseline);
		divergent.sources.find(source => source.url === url)!.pmid = "123456";
		const replacement = reviewCatalogEntry(divergent).sources.find(source => source.url === url)!;
		assert.deepEqual(replacement.statusSources, [url]);
	});

	it("pairs PubMed Central records with the verified PubMed and DOI identities", () => {
		const records = [
			["10.1289/EHP7932", "33730866", "PMC7969125"],
			["10.1136/bmj.323.7304.81", "11451782", "PMC34542"],
			["10.1371/journal.pone.0264661", "35947594", "PMC9365132"]
		] as const;
		for (const [doi, pmid, pmcid] of records) {
			const source = updated.find(row => row.doi === doi);
			assert.equal(source?.pmid, pmid, doi);
			assert.equal(source?.pmcid, pmcid, doi);
			assert.ok(source?.statusSources?.includes(`https://pmc.ncbi.nlm.nih.gov/articles/${pmcid}/`), doi);
			assert.ok(source?.statusSources?.includes("Crossref"), doi);
		}
		const baseline = defaultClaims.find(claim => claim.slug === "does-the-hpv-vaccine-cause-fertility-problems")!;
		const divergent = structuredClone(baseline);
		const oldSource = divergent.sources.find(source => source.doi === "10.1001/jamanetworkopen.2021.20391")!;
		oldSource.pmcid = "PMC123456";
		assert.throws(() => reviewCatalogEntry(divergent), /Verify the PubMed Central ID/);
	});

	it("separates six overlaps, scopes the EPA label and keeps shortened questions aligned with the evidence", () => {
		const refocused = reviewedCatalog.filter((claim, index) => claim.title !== defaultClaims[index]?.title);
		assert.equal(refocused.length, 10);
		assert.equal(new Set(reviewedCatalog.map(claim => claim.title)).size, 3001);
		for (const claim of refocused) {
			assert.equal(claim.evidenceSummaries[0]?.question, claim.title);
			assert.equal(claim.evidenceSummaries[0]?.finding, claim.bottomLine);
		}
	});

	it("records every citation check and distinguishes direct evidence from background", () => {
		for (const claim of reviewedCatalog) {
			for (const source of claim.sources) {
				assert.ok(source.citationStatus && Number.isFinite(Date.parse(source.citationCheckedAt ?? "")), source.title);
			}
			if (claim.consensusBand !== "strong" && claim.consensusBand !== "broad") continue;
			assert.ok(claim.sources.some(source => source.isAnchor && source.kind !== "context"), claim.slug);
			assert.ok(claim.sources.some(source => source.kind !== "context" && source.stance !== "context"), claim.slug);
		}
		const fluoride = updated.find(source => source.doi === "10.1001/jamapediatrics.2024.5542")!;
		assert.equal(fluoride.pmcid, "PMC11877182");
		assert.equal(fluoride.citationCheckedAt, "2026-12-17T04:37:11.000Z");
		assert.ok(fluoride.statusSources?.includes("https://pubmed.ncbi.nlm.nih.gov/39761023/"));
		const boarding = catalog.get("public-policy-and-safety/does-boarding-through-every-door-cut-time-at-bus-stops")!;
		assert.deepEqual(boarding.sources.filter(source => source.isAnchor).map(source => source.doi), ["10.3141/2538-08"]);
		assert.equal(boarding.sources[2]?.kind, "landmark_study");
	});

	it("generates only bounded source changes for a protected review", () => {
		const identity = {
			commit: "1".repeat(40),
			tree: "2".repeat(40)
		};
		const proposal = createCatalogReviewProposal(identity);
		assert.equal(proposal.publicationStatus, "not_published");
		assert.equal(proposal.targets.length, 654);
		assert.equal(proposal.contentSha256, "f8d8256caf3a5dcfb748833be7210a9181782fda69455064bb558941030ce513");
		assert.equal(proposal.contentSha256, createCatalogReviewProposal(identity).contentSha256);
		for (const target of proposal.targets) {
			assert.deepEqual(Object.keys(target.proposedFields), target.changedFields);
			assert.ok(target.changedFields.every(field => !/status|date|reviewed|author|score/i.test(field)));
			assert.ok(catalog.has(target.key));
		}
	});

	it("isolates indexed title corrections from the original proposal and preserves all other fields", () => {
		const identity = {
			commit: "1".repeat(40),
			tree: "2".repeat(40)
		};
		const initial = createCatalogReviewProposal(identity);
		const titles = createCatalogReviewProposal(identity, "citation-titles");
		assert.equal(titles.kind, "catalog-citation-titles-2026-12");
		assert.equal(titles.targets.length, 8);
		const keys = new Set([
			...initial.targets,
			...titles.targets
		].map(target => target.key));
		assert.deepEqual(keys, new Set(changed.map(claim => `${claim.topicSlug}/${claim.slug}`)));
		const titlesById = new Map([
			["10.1016/j.jacc.2019.03.009", "Cardiovascular Disease: Executive Summary"],
			["33399425", "Committee Opinion Summary, Number 816"],
			["23966427", "Sugar-sweetened beverages and weight gain"],
			["20693348", "type 2 diabetes: a meta-analysis"],
			["36789935", "prospective cohort studies and randomized controlled trials"],
			["40581370", "≥50 Years in the United States"],
			["10.1007/s11065-021-09515-2", "Healthy and Cognitively Impaired Older Adults"],
			["10.1097/adm.0000000000000732", "Executive Summary of the American Society of Addiction Medicine"],
			["10.1016/j.clnu.2018.05.001", "The effect of glutamine supplementation"]
		]);
		const checked: string[] = [];
		for (const target of titles.targets) {
			assert.deepEqual(target.changedFields, []);
			const prior = initial.targets.find(item => item.key === target.key);
			if (prior) assert.deepEqual(target.expectedSources, prior.proposedSources);
			assert.equal(target.proposedSources.length, target.expectedSources.length);
			for (const [index, source] of target.proposedSources.entries()) {
				const before = target.expectedSources[index]!;
				if (before.title === source.title) {
					assert.deepEqual(source, before);
					continue;
				}
				const id = source.doi?.toLowerCase() ?? source.pmid!;
				assert.ok(titlesById.has(id) && source.title.includes(titlesById.get(id)!), id);
				assert.deepEqual(source, { ...before, title: source.title });
				checked.push(id);
			}
		}
		assert.equal(checked.length, 10);
		assert.deepEqual(new Set(checked), new Set(titlesById.keys()));
	});

	it("keeps resolvers and repeated paper identifiers consistent across the full catalog", () => {
		const pairs = new Map<string, string>();
		for (const source of reviewedCatalog.flatMap(claim => claim.sources)) {
			const ids = studyIdentifiers(source);
			for (const [, id] of ids) {
				for (const [field, value] of ids) {
					if (id === value) continue;
					const key: string = `${id}:${field}`;
					assert.equal(pairs.get(key) ?? value, value, source.title);
					pairs.set(key, value);
				}
			}
		}
	});

	it("removes failed destinations from both citations and integrity links", () => {
		const failed = new Set([
			...Object.keys(updatedReferences),
			"https://www.cmog.org/article/does-glass-flow"
		]);
		assert.equal(failed.size, 23);
		const affected = defaultClaims.filter(row => row.sources.some(source => failed.has(source.url ?? "")));
		assert.equal(affected.length, 29);
		for (const row of affected) {
			const claim = catalog.get(`${row.topicSlug}/${row.slug}`)!;
			for (const source of claim.sources) {
				assert.ok(!failed.has(source.url ?? ""), claim.slug);
				assert.ok(!source.statusSources?.some(link => failed.has(link)), claim.slug);
			}
		}
	});

	it("preserves every route, publication record, review date and historical source baseline", () => {
		assert.equal(catalog.size, 3001);
		for (const key of Object.keys(catalogCorrections)) assert.ok(catalog.has(key), key);
		for (const [index, claim] of reviewedCatalog.entries()) {
			const before = defaultClaims[index]!;
			assert.equal(catalog.get(`${before.topicSlug}/${before.slug}`), claim);
			assert.deepEqual(claim.changeLog, before.changeLog);
			assert.equal(claim.searchCutoffAt, before.searchCutoffAt);
			assert.equal(claim.lastRetractionCheckAt, before.lastRetractionCheckAt);
			assert.equal(claim.status, before.status);
			if (before === claim) continue;
			const readiness = summarizeClaimSourceReadiness(claim.sources);
			assert.ok(readiness.linkedSourceCount >= 2, claim.slug);
			assert.ok(readiness.decisionWeightSourceCount >= 1, claim.slug);
			assert.equal(new Set(claim.sources.map(source => source.doi ?? source.url)).size, claim.sources.length, claim.slug);
			for (const summary of claim.evidenceSummaries) {
				if (before.bottomLine !== claim.bottomLine) assert.notEqual(summary.finding, before.bottomLine);
			}
		}
	});

	it("validates replacement metadata, notice links and preserved legacy labels", async () => {
		const corrected = updated.filter(source => source.citationStatus === "corrected");
		assert.equal(corrected.length, 110);
		assert.deepEqual(new Set(corrected.map(source => source.doi!.toLowerCase())), new Set(Object.keys(correctionNotices)));
		for (const source of updated) {
			await new ClaimSource({ ...source, claim: "123456789012345678901234" }).validate();
			if (source.url?.startsWith("https://doi.org/")) assert.equal(source.url, `https://doi.org/${source.doi}`);
			if (source.citationStatus !== "corrected") continue;
			for (const url of correctionNotices[source.doi!.toLowerCase()]!) {
				assert.equal(new URL(url).protocol, "https:");
				assert.ok(source.statusSources?.includes(url));
			}
		}
		const trial = corrected.find(source => source.doi === "10.1007/s10940-014-9236-3");
		assert.ok(trial?.statusSources?.includes("Crossref"));
		assert.ok(trial?.statusSources?.includes("https://doi.org/10.1007/s10940-019-09423-y"));
		const organicFoods = corrected.find(source => source.doi === "10.7326/0003-4819-157-5-201209040-00007");
		for (const link of [
			"https://pubmed.ncbi.nlm.nih.gov/22944875/",
			"https://doi.org/10.7326/0003-4819-157-7-201210020-00021",
			"https://doi.org/10.7326/0003-4819-157-9-201211060-00026"
		]) {
			assert.ok(organicFoods?.statusSources?.includes(link));
		}
	});

	it("keeps the corrected scope of results when a study appears on more than one page", () => {
		const meals = updated.filter(source => source.doi === "10.1016/j.cmet.2019.05.008");
		assert.equal(meals.length, 2);
		for (const citation of meals) {
			assert.match(citation.note, /meal/);
			assert.match(citation.note, /daily/);
			assert.equal(citation.citationStatus, "corrected");
		}
		const markers = updated.find(source => source.doi === "10.1016/j.ebiom.2019.08.069")!;
		assert.match(markers.note, /did not show the same effect in skin/);
		assert.notEqual(markers.appraisal, "high");
	});

	it("uses the corrected estimates and preserves direct links and provenance when identifying a study", () => {
		const citation = updated.find(source => source.doi === "10.1038/s41562-023-01623-8")!;
		assert.equal(citation.citationStatus, "corrected");
		assert.ok(citation.statusSources?.includes("Crossref"));
		assert.ok(citation.statusSources?.includes("https://doi.org/10.1038/s41562-025-02294-3"));
		assert.match(citation.note, /245 effect sizes from 75 reports/);
		assert.match(citation.note, /0\.11/);
		assert.doesNotMatch(citation.note, /205 effect|60,861|0\.19/);
		for (const [index, claim] of reviewedCatalog.entries()) {
			const before = defaultClaims[index]!;
			if (before.sources.every(source => source.url?.startsWith("https://consensus.app/"))) {
				assert.ok(claim.sources.some(source => source.url?.startsWith("https://doi.org/")), claim.slug);
			}
		}
	});

	it("suspends reliance on the disputed insect estimate without erasing the notice or calling it a retraction", () => {
		const claim = catalog.get("ecology-and-conservation/are-all-insect-populations-collapsing-at-the-same-rate-everywhere")!;
		const disputed = claim.sources.find(source => source.doi === "10.1126/science.aax9931")!;
		assert.equal(disputed.citationStatus, "expression_of_concern");
		assert.equal(disputed.isAnchor, false);
		assert.equal(disputed.stance, "context");
		assert.equal(disputed.kind, "context");
		assert.ok(disputed.statusSources?.includes("https://doi.org/10.1126/science.aee6983"));
		assert.ok(claim.sources.some(source => source.isAnchor && source.pmid === "40048533"));
		assert.doesNotMatch(claim.bottomLine, /freshwater/i);
		assert.match(claim.uncertaintySummary, /expression of concern/);
		const baseline = defaultClaims.find(item => item.slug === claim.slug)!;
		assert.equal(baseline.sources[0]?.citationStatus, "current");
		const divergent = structuredClone(baseline);
		divergent.sources[0]!.citationStatus = "retracted";
		assert.throws(() => reviewCatalogEntry(divergent), /reconciliation/);
		divergent.sources[0]!.doi = "10.1000/different";
		assert.throws(() => reviewCatalogEntry(divergent), /baseline differs/);
	});

	it("keeps study integrity dates when only the role changes and separates guides from experiments", () => {
		const index = reviewedCatalog.findIndex(claim => claim.title === "Can tactile maps help blind people learn an unfamiliar layout?");
		const sources = reviewedCatalog[index]!.sources;
		assert.equal(sources[0]?.isAnchor, false);
		assert.deepEqual(sources.slice(1).map(source => source.kind), ["landmark_study", "landmark_study"]);
		assert.ok(sources.slice(1).every(source => source.isAnchor && source.stance === "supports"));
		assert.deepEqual(sources.map(source => source.citationCheckedAt), defaultClaims[index]!.sources.map(source => source.citationCheckedAt));
	});

	it("aligns the agreement field to the published band and retains the outcome qualifications", () => {
		const expected = {
			broad: "broad_qualified",
			strong: "strong",
			mixed: "divided",
			unclear: "frontier"
		};
		for (const claim of changed) {
			assert.equal(claim.agreementLevel, expected[claim.consensusBand], claim.slug);
		}
	});
});
