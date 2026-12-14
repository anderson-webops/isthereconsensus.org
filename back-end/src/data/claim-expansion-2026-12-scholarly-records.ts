import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:40:46.000Z";
const topicSlug = "consensus-foundations";

export const scholarlyRecordsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-doi-link-keep-working-when-a-paper-moves",
		title: "Does a DOI link keep working when a paper moves?",
		bottomLine: "Usually, if the organization responsible for the DOI updates its destination. The DOI stays the same while the address it points to changes. It may lead to a landing page even if the full text is unavailable.",
		stableCore: [
			"A DOI is a persistent identifier that can be followed as a link. It identifies a particular object separately from the web address used to reach it.",
			"A broken DOI link can result from an out-of-date destination or a registration problem. It does not by itself mean the paper was withdrawn."
		],
		openQuestions: [
			"Does the link resolve to a page with the expected title and publication details?",
			"Has the organization registered a new address for the same DOI?"
		],
		whatWouldChangeMinds: ["Compare the DOI record with the publisher's publication page and check where the link currently resolves."],
		misconceptions: ["A DOI does not guarantee access to the full text or certify the research."],
		editorSummary: "A DOI can survive a URL change when its destination is maintained.",
		population: "Scholarly objects with registered digital object identifiers.",
		scope: "Explain the persistence of the identifier separately from the current availability of its destination.",
		excludedEvidence: ["Exclude inferring a study's findings or quality from unidentified or unverified records."],
		uncertainty: "The system is designed for persistence, but individual records still need maintenance.",
		searchDatabases: ["Scholarly registry, publishing standards and research assessment sources"],
		sources: [
			researchSource("DOI Handbook", "DOI Foundation", undefined, "https://www.doi.org/doi-handbook/html/", "", "Explains how DOI records can change their location information without changing the identifier.", "technical_reference", "supports", checkedAt),
			researchSource("Display Guidelines", "Crossref", undefined, "https://www.crossref.org/display-guidelines/", "", "Describes a Crossref DOI as both an identifier and a persistent link.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-one-data-doi-point-to-more-than-one-version-over-time",
		title: "Can one data DOI point to more than one version over time?",
		bottomLine: "Yes. A repository may keep the same DOI for minor changes, and some repositories offer a separate DOI for the dataset as a whole. To reproduce an analysis, record the exact version or release used.",
		stableCore: [
			"DataCite recommends registering a new DOI for a major change and linking the version records. The organization maintaining the data determines what counts as major.",
			"A DOI for a collection of versions and a DOI for a fixed release answer different questions: where to find the dataset and which release was used."
		],
		openQuestions: [
			"Does the DOI identify a specific release or the dataset across releases?",
			"Which version does the repository list for the files that were analyzed?"
		],
		whatWouldChangeMinds: ["Follow the version links to the cited release and compare its listed files and version metadata with the analysis records."],
		misconceptions: ["A DOI in a citation does not always identify an unchanging set of files."],
		editorSummary: "Dataset version metadata can matter even when the cited DOI stays the same.",
		population: "Versioned datasets in repositories that register DOIs.",
		scope: "Distinguish minor updates, major releases and collection-level identifiers.",
		excludedEvidence: ["Exclude inferring a study's findings or quality from unidentified or unverified records."],
		uncertainty: "Repositories differ in their version policies and in whether they expose historical downloads.",
		searchDatabases: ["Scholarly registry, publishing standards and research assessment sources"],
		sources: [
			researchSource("Versioning", "DataCite", undefined, "https://support.datacite.org/docs/versioning", "", "Sets out recommendations for minor edits, major changes and links between DOI records.", "technical_reference", "supports", checkedAt),
			researchSource("Manage Versions", "Zenodo", undefined, "https://help.zenodo.org/docs/deposit/manage-versions/", "", "Explains how new versions have separate identifiers and remain linked to earlier versions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-correction-notice-mean-the-main-result-was-withdrawn",
		title: "Does a correction notice mean the main result was withdrawn?",
		bottomLine: "No. A correction tells you what was changed. It might fix an author name, a figure label or a reported number. Read the notice to see whether it affects the finding you plan to cite.",
		stableCore: [
			"A retraction is a separate status. Journals may retract a paper when its findings are unreliable, whether the cause is an honest error or misconduct. Other grounds for retraction also exist.",
			"A saved PDF can predate a published correction. The journal page and linked notices give readers a way to check for later changes."
		],
		openQuestions: [
			"Which results or parts of the paper does the notice identify?",
			"Does the corrected text still support the specific claim being cited?"
		],
		whatWouldChangeMinds: ["Read the original paper, correction notice and revised result together before relying on the affected conclusion."],
		misconceptions: ["A correction is not interchangeable with a retraction, and neither label alone identifies the reason for the change."],
		editorSummary: "The notice describes the scope of a correction and its relevance to a particular result.",
		population: "Published scholarly articles with linked editorial updates.",
		scope: "Distinguish corrections from full retractions and inspect the finding affected.",
		excludedEvidence: ["Exclude inferring a study's findings or quality from unidentified or unverified records."],
		uncertainty: "Update metadata can be incomplete, and publishers may use different labels or processes.",
		searchDatabases: ["Scholarly registry, publishing standards and research assessment sources"],
		sources: [
			researchSource("Version Control, Corrections, and Retractions", "Crossref", undefined, "https://www.crossref.org/documentation/crossmark/version-control-corrections-and-retractions/", "", "Explains how substantively changed publications can be linked to separate editorial notices.", "technical_reference", "supports", checkedAt),
			researchSource("Retraction Guidelines", "Committee on Publication Ethics", 2019, "https://members.publicationethics.org/sites/default/files/retraction-guidelines-cope.pdf", "", "Distinguishes retraction from correction and lists reasons a journal may retract an article.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-higher-citation-count-mean-a-paper-has-stronger-evidence",
		title: "Does a higher citation count mean a paper has stronger evidence?",
		bottomLine: "No. A citation count measures how often indexed work refers to a paper. Authors may cite it to build on it, criticize it or describe an earlier idea. To judge the evidence, read the methods and the relevant follow-up studies.",
		stableCore: [
			"Different fields cite at different rates, and older papers generally have had more time to collect citations.",
			"Citation databases cover different publications. A count can help locate influential work, but it does not say whether those citations agree with the paper."
		],
		openQuestions: [
			"Which database, publication years and field are being compared?",
			"Do later papers independently test the result, or mainly mention it?"
		],
		whatWouldChangeMinds: ["Read a sample of citations in context and assess the original study and the best independent follow-ups."],
		misconceptions: ["A frequently cited result has not necessarily been frequently replicated."],
		editorSummary: "Citation counts describe attention within an index, not the strength of a result.",
		population: "Article-level counts in scholarly citation databases.",
		scope: "Separate the frequency and context of citations from evidence quality.",
		excludedEvidence: ["Exclude inferring a study's findings or quality from unidentified or unverified records."],
		uncertainty: "Coverage, disciplinary practices and elapsed time affect the size and interpretation of counts.",
		searchDatabases: ["Scholarly registry, publishing standards and research assessment sources"],
		sources: [
			researchSource("DORA Indicators Guidance", "Declaration on Research Assessment", 2024, "https://sfdora.org/wp-content/uploads/2024/05/DORA_indicators_guidance.pdf", "", "Explains what citation counts measure, limitations of database coverage and the need for contextual judgment.", "technical_reference", "supports", checkedAt),
			researchSource("Bibliometrics: The Leiden Manifesto for Research Metrics", "Nature", 2015, "https://doi.org/10.1038/520429a", "10.1038/520429a", "Calls for field-aware metrics that support rather than replace qualitative assessment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-free-to-read-paper-necessarily-allow-reuse-of-its-figures",
		title: "Does a free-to-read paper necessarily allow reuse of its figures?",
		bottomLine: "No. Being able to read a paper for free tells you about access. A license, separate permission or applicable exception determines whether you can reuse a figure. Check the caption as well as the article license.",
		stableCore: [
			"A Creative Commons license can grant reuse in advance under stated conditions. Those conditions vary by license.",
			"A figure credited to a third party may be excluded from the license that covers the rest of the article."
		],
		openQuestions: [
			"Which license applies to the version and figure you want to use?",
			"Does the caption give separate credit or state a restriction?"
		],
		whatWouldChangeMinds: ["Check the article's license statement and figure credit against the terms for the intended reuse."],
		misconceptions: ["An unlocked PDF and a reuse license communicate different rights."],
		editorSummary: "Reading access alone does not establish that a figure is covered by a reuse license.",
		population: "Scholarly articles available to read without payment.",
		scope: "Distinguish reading access from the stated reuse terms of individual figures.",
		excludedEvidence: ["Exclude inferring a study's findings or quality from unidentified or unverified records."],
		uncertainty: "Separate rights and jurisdiction-specific exceptions can affect particular uses.",
		searchDatabases: ["Scholarly registry, publishing standards and research assessment sources"],
		sources: [
			researchSource("Licensing and Copyright", "Directory of Open Access Journals", undefined, "https://doaj.org/apply/copyright-and-licensing/", "", "Explains article licensing and how separately credited third-party text and figures can appear in licensed work.", "technical_reference", "supports", checkedAt),
			researchSource("Frequently Asked Questions", "Creative Commons", undefined, "https://creativecommons.org/faq/", "", "Explains that a license only covers rights the licensor can grant and that third-party rights may remain.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-orcid-id-distinguish-two-researchers-with-the-same-name",
		title: "Can an ORCID iD distinguish two researchers with the same name?",
		bottomLine: "Yes, if each identifier is correctly linked to its researcher. An ORCID iD can also link work that one person published under different names. Check who supplied the links if attribution matters.",
		stableCore: [
			"ORCID assigns a persistent person identifier that stays with a researcher across institutions and name changes.",
			"A researcher can add entries to their own record; publishers and institutions can also add information. The source shown for an entry helps explain where the attribution came from."
		],
		openQuestions: [
			"Was the identifier supplied by the researcher through ORCID, or inferred from a name match?",
			"Which organization or individual added the specific work or affiliation?"
		],
		whatWouldChangeMinds: ["Compare the identifier attached to the publication with the ORCID record and its attributed source."],
		misconceptions: ["The identifier does not independently verify every work or affiliation on the record."],
		editorSummary: "An authenticated ORCID iD helps disambiguate authors; individual record entries have their own provenance.",
		population: "Scholarly records containing researcher names and ORCID identifiers.",
		scope: "Explain name disambiguation and the separate task of verifying a claimed affiliation or work.",
		excludedEvidence: ["Exclude inferring a study's findings or quality from unidentified or unverified records."],
		uncertainty: "Public records can be incomplete, and matching by name alone can attach the wrong identifier.",
		searchDatabases: ["Scholarly registry, publishing standards and research assessment sources"],
		sources: [
			researchSource("What Is an ORCID iD and How Do I Use It?", "ORCID", undefined, "https://support.orcid.org/hc/en-us/articles/360006897334-What-is-an-ORCID-iD-and-how-do-I-use-it", "", "Describes the persistent person identifier and its role in reducing name ambiguity.", "technical_reference", "supports", checkedAt),
			researchSource("Trust Markers: Interpreting the Trustworthiness of an ORCID Record", "ORCID", undefined, "https://info.orcid.org/interpreting-the-trustworthiness-of-an-orcid-record/", "", "Shows how to distinguish self-asserted items from information supplied by trusted organizations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
