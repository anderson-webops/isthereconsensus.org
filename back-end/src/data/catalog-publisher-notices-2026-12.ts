import type { CompleteSeedClaim } from "./claims.js";

type Source = CompleteSeedClaim["sources"][number];
type PublisherRecord = Required<Pick<Source, "doi" | "pmid">>
	& Partial<Pick<Source, "pmcid" | "title" | "url" | "kind" | "appraisal" | "note">>
	& { notices: string[] };

const records: Record<string, PublisherRecord> = {
	"https://consensus.app/papers/iodine-and-mental-development-of-children-5-years-old-and-bougma-aboud/769d0afe76865d009b0d72e4c2b88aad/": {
		doi: "10.3390/nu5041384",
		pmid: "23609774",
		pmcid: "PMC3705354",
		note: "The review linked iodine deficiency with lower scores on tests of mental development in young children. The authors corrected estimates of the benefit of supplements. Differences in study quality limit the comparison.",
		notices: ["10.3390/nu6125770"]
	},
	"https://doi.org/10.1136/bmj.e4757": {
		doi: "10.1136/bmj.e4757",
		pmid: "22833605",
		note: "In the corrected analysis, people who first used sunbeds before age 35 had a higher risk of melanoma than people who never used them (relative risk 1.59, 95% CI 1.36 to 1.85).",
		notices: ["10.1136/bmj.e8503"]
	},
	"https://consensus.app/papers/efficacy-of-psilocybin-for-treating-symptoms-of-metaxa-clarke/15d30409f10a5c958b006241062bbe81/": {
		doi: "10.1136/bmj-2023-078084",
		pmid: "38692686",
		pmcid: "PMC11062320",
		note: "Trials found short-term improvement in depression symptoms, but expectations may affect the results. The BMJ closed its earlier concern after the authors removed duplicate results and recalculated effects. The findings remain preliminary.",
		notices: ["10.1136/bmj.q1025", "10.1136/bmj.r111"]
	},
	"https://consensus.app/papers/singledose-psilocybin-treatment-for-major-depressive-raison-sanacora/617fd4403c2c58be9fdc7dec9b9fb935/": {
		doi: "10.1001/jama.2023.14530",
		pmid: "37651119",
		pmcid: "PMC10472268",
		note: "In this trial of 104 adults receiving psychological support, depression scores fell more with psilocybin than with niacin through day 43. Side effects, including severe ones, were more common with psilocybin. The journal added an author and corrected a confidence interval for disability scores.",
		notices: ["10.1001/jama.2024.0828"]
	},
	"https://consensus.app/papers/control-group-outcomes-in-trials-of-psilocybin-ssris-or-hieronymus-lpez/2c5831e6b3b75317be8d29e441328887/": {
		doi: "10.1001/jamanetworkopen.2025.24119",
		pmid: "40736734",
		pmcid: "PMC12311713",
		title: "Control Group Outcomes in Trials of Psilocybin, SSRIs, or Esketamine for Depression: A Meta-Analysis",
		note: "Control groups improved less in psilocybin trials than in trials of other antidepressants. That difference could exaggerate the apparent benefit of psilocybin. The journal corrected the organization named in one author’s disclosure.",
		notices: ["10.1001/jamanetworkopen.2025.36707"]
	},
	"https://consensus.app/papers/social-media-use-and-internalizing-symptoms-in-clinical-fassi-thomas/1ed622e6b8415b8bbe516a5dd648f81c/": {
		doi: "10.1001/jamapediatrics.2024.2078",
		pmid: "38913335",
		pmcid: "PMC11197453",
		note: "The review found small links between social media use and symptoms of anxiety or depression in adolescents. Few studies examined clinical groups. Correcting one estimate for Snapchat use and depression did not change the overall conclusion.",
		notices: ["10.1001/jamapediatrics.2026.0629"]
	},
	"https://consensus.app/papers/effectiveness-of-child-safety-seats-vs-seat-belts-in-elliott-kallan/848f31e5a8a95cf1989742938b6d32b2/": {
		doi: "10.1001/archpedi.160.6.617",
		pmid: "16754824",
		note: "Children aged 2 to 6 in car crashes had a lower risk of death in properly used child restraints than in seat belts alone. The correction clarifies that the study included crashes in which a vehicle had to be towed.",
		notices: ["10.1001/archpedi.160.9.952"]
	},
	"https://consensus.app/papers/bicycle-injuries-and-helmet-use-a-systematic-review-and-olivier-creighton/ce9233c06e1257ea9fd9d525aed9b95d/": {
		doi: "10.1093/ije/dyw153",
		pmid: "27450862",
		note: "Across 40 studies of injured cyclists, helmet users had lower odds of head and facial injuries, including fatal head injuries. The authors corrected the sizes of two studies in the table.",
		notices: ["10.1093/ije/dyw360"]
	},
	"https://consensus.app/papers/carbon-monoxide-poisoning-mortality-in-the-united-states-hampson/014715f158115ffd8dc0b9a513ed307a/": {
		doi: "10.1080/15563650.2023.2237667",
		pmid: "37535036",
		note: "The researchers found no clear evidence that state laws requiring home alarms reduced deaths from accidental carbon monoxide poisoning. The correction changes the reported rate for Nebraska.",
		notices: ["10.1080/15563650.2024.2322236"]
	},
	"https://www.bmj.com/content/370/bmj.m3379": {
		doi: "10.1136/bmj.m3379",
		pmid: "32887691",
		title: "A living WHO guideline on drugs for covid-19 (2020-2023)",
		note: "The BMJ published this WHO guideline in 2020 and updated it through 2023. It distinguishes recommendations for non-severe COVID-19 from those for severe or critical illness.",
		notices: []
	},
	"https://jamanetwork.com/journals/jama/fullarticle/2801828": {
		doi: "10.1001/jama.2023.1650",
		pmid: "36807465",
		pmcid: "PMC9941969",
		title: "Effect of Higher-Dose Ivermectin for 6 Days vs Placebo on Time to Sustained Recovery in Outpatients With COVID-19: A Randomized Clinical Trial",
		url: "https://jamanetwork.com/journals/jama/fullarticle/2801827",
		note: "After including participants left out of the original analysis, the ACTIV-6 trial still found no significant difference in time to sustained recovery between outpatients who received higher-dose ivermectin and those who received a placebo.",
		notices: ["10.1001/jama.2024.8712", "10.1001/jama.2024.8723"]
	},
	"https://pubmed.ncbi.nlm.nih.gov/31429903/": {
		doi: "10.1001/jama.2019.10987",
		pmid: "31429903",
		note: "The U.S. Preventive Services Task Force describes when to assess family history and refer patients for genetic counseling and possible BRCA testing. The corrected figures describe the probability of cancer by age 70, not a percentage increase in risk.",
		notices: ["10.1001/jama.2019.17850"]
	},
	"https://pmc.ncbi.nlm.nih.gov/articles/PMC9171570/": {
		doi: "10.1093/ajhp/zxac064",
		pmid: "35230418",
		pmcid: "PMC9171570",
		title: "Comparison of FDA Table of Pharmacogenetic Associations and Clinical Pharmacogenetics Implementation Consortium guidelines",
		note: "This comparison explains why the FDA table of genetic associations and CPIC prescribing guidelines can differ. The correction concerns the acknowledgments.",
		notices: ["10.1093/ajhp/zxac183"]
	},
	"https://pmc.ncbi.nlm.nih.gov/articles/PMC5726391/": {
		doi: "10.1016/s0140-6736(17)31868-8",
		pmid: "28712537",
		pmcid: "PMC5726391",
		title: "Efficacy and safety of voretigene neparvovec (AAV2-hRPE65v2) in patients with RPE65-mediated inherited retinal dystrophy: a randomised, controlled, open-label, phase 3 trial",
		notices: ["10.1016/S0140-6736(17)32235-3"]
	},
	"https://pubmed.ncbi.nlm.nih.gov/31758858/": {
		doi: "10.1001/jamapsychiatry.2019.3986",
		pmid: "31758858",
		pmcid: "PMC6902232",
		title: "Long-term Outcomes of Cognitive Behavioral Therapy for Anxiety-Related Disorders: A Systematic Review and Meta-analysis",
		note: "The review found benefits of cognitive behavioral therapy for several anxiety-related disorders. The longest follow-up group included assessments at exactly 12 months as well as later visits.",
		notices: ["10.1001/jamapsychiatry.2020.1242"]
	},
	"https://pubmed.ncbi.nlm.nih.gov/37851421/": {
		doi: "10.1001/jamapsychiatry.2023.3971",
		pmid: "37851421",
		pmcid: "PMC10585589",
		title: "Psychotherapies for Generalized Anxiety Disorder in Adults: A Systematic Review and Network Meta-Analysis of Randomized Clinical Trials",
		note: "The analysis supported cognitive behavioral therapy for adults with generalized anxiety disorder. Correcting a double-counted group and a misread measure of variation changed the comparison of behavior therapy with a waiting list.",
		notices: ["10.1001/jamapsychiatry.2023.5480", "10.1001/jamapsychiatry.2023.5364"]
	},
	"https://pubmed.ncbi.nlm.nih.gov/30638909/": {
		doi: "10.1016/s0140-6736(18)31809-9",
		pmid: "30638909",
		notices: ["10.1016/S0140-6736(19)30119-9"]
	},
	"https://pubmed.ncbi.nlm.nih.gov/34285390/": {
		doi: "10.1038/s41436-021-01203-z",
		pmid: "34285390",
		pmcid: "PMC8488021",
		title: "Screening for autosomal recessive and X-linked conditions during pregnancy and preconception: a practice resource of the American College of Medical Genetics and Genomics (ACMG)",
		note: "The American College of Medical Genetics and Genomics describes who should be offered carrier screening and how it groups tests into tiers. The journal corrected wording in the practice resource.",
		notices: ["10.1038/s41436-021-01300-z"]
	},
	"https://pmc.ncbi.nlm.nih.gov/articles/PMC11945412/": {
		doi: "10.3390/nu17060965",
		pmid: "40289934",
		pmcid: "PMC11945412",
		kind: "context",
		appraisal: "not_appraised",
		note: "The authors selected studies comparing ketogenic diets with other diets for weight loss. They did not conduct a systematic review. Two authors founded the organization that funded the publication and helped prepare the manuscript.",
		notices: ["10.3390/nu18111701"]
	}
};

function reconcileSource(source: Source): Source {
	const record = records[source.url ?? ""];
	if (!record) return source;
	if (source.citationStatus !== "current" || (source.doi && source.doi !== record.doi)
		|| (source.pmid && source.pmid !== record.pmid) || (source.pmcid && source.pmcid !== record.pmcid)) {
		throw new Error(`Publisher baseline differs for ${source.url}`);
	}
	const { notices, ...metadata } = record;
	return {
		...source,
		...metadata,
		citationStatus: notices.length ? "corrected" : "current",
		citationCheckedAt: "2026-12-18T19:16:00.000Z",
		statusSources: [
			...new Set([
				...(source.statusSources ?? []),
				...notices.map(doi => `https://doi.org/${doi}`)
			])
		]
	};
}

export function reconcilePublisherNotices(claim: CompleteSeedClaim): CompleteSeedClaim {
	const sources = claim.sources.map(reconcileSource);
	return sources.some((source, index) => source !== claim.sources[index])
		? { ...claim, sources }
		: claim;
}
