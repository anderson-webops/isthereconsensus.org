import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:10:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function patentStatisticsEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["WIPO IP Statistics, OECD patent indicators, and European and United States patent office documentation"],
		excludedEvidence: ["Exclude advice about individual patent rights and interpretations that treat aggregate counts as direct measures of innovation or value."]
	}, checkedAt);
}

export const patentStatisticsClaims = [
	patentStatisticsEntry({
		slug: "does-dividing-this-years-patent-grants-by-this-years-applications-give-an-approval-rate",
		title: "Do this year’s patent grants divided by this year’s filings give an approval rate?",
		bottomLine: "No. Many grants this year came from applications filed in earlier years, and many new applications still await a decision. The two annual totals describe different events. To estimate the grant rate for a group of filings, follow those applications to their outcomes and say how pending cases are handled.",
		stableCore: ["Grant and filing totals group events by different dates.", "A filing group needs time to accumulate final decisions."],
		openQuestions: ["How much follow-up does the group have?", "Are unresolved or abandoned applications included in the denominator?"],
		whatWouldChangeMinds: ["Use linked application outcomes rather than dividing two annual totals."],
		misconceptions: ["An annual ratio above 100% would not mean every application was granted."],
		editorSummary: "Grant and filing totals group events by different dates.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "How much follow-up does the group have?",
		uncertainty: "Grant rates depend on the filing cohort and treatment of outstanding cases.",
		sources: [
			reference("World Intellectual Property Indicators 2026: Patent Statistics", "World Intellectual Property Organization", "https://www.wipo.int/web-publications/world-intellectual-property-indicators-2026/en/patent-statistics.html", "Reports filing, grant, family and origin indicators with statistical definitions."),
			reference("OECD Patent Statistics Manual", "Organisation for Economic Co-operation and Development", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2009/02/oecd-patent-statistics-manual_g1gh9fa4/9789264056442-en.pdf", "Describes event dates, attribution, fraction counting, timeliness and limitations of patent indicators.")
		]
	}),
	patentStatisticsEntry({
		slug: "are-patents-in-force-the-same-as-this-years-grants",
		title: "Are patents in force the same as this year’s patent grants?",
		bottomLine: "No. Patents in force are the rights still active at a reporting date, including many granted in earlier years. Grants describe decisions during a period. The active total can fall despite new grants if enough existing rights expire or otherwise cease to be in force.",
		stableCore: ["In-force counts are a stock at a date.", "Grant counts are a flow during a time interval."],
		openQuestions: ["What date does the in-force snapshot use?", "Does the series include rights granted by a regional office?"],
		whatWouldChangeMinds: ["Compare like measures and reporting dates to interpret a change."],
		misconceptions: ["A granted patent does not necessarily remain in force in later years."],
		editorSummary: "Patents in force count active rights on a specific reporting date.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "What date does the in-force snapshot use?",
		uncertainty: "Jurisdiction and office reporting can affect the in-force total.",
		sources: [
			reference("World Intellectual Property Indicators 2026: Glossary", "World Intellectual Property Organization", "https://www.wipo.int/web-publications/world-intellectual-property-indicators-2026/en/glossary.html", "Defines patent families, grants and patents in force."),
			reference("IP Statistics Data Collection Explanatory Notes", "World Intellectual Property Organization", "https://www.wipo.int/en/web/ip-statistics/data-collection/explanatory-notes", "Distinguishes grants issued, in-force reporting and regional-office treatment.")
		]
	}),
	patentStatisticsEntry({
		slug: "does-a-count-at-a-countrys-patent-office-count-only-domestic-applicants",
		title: "Does a country’s patent office count only applications from domestic applicants?",
		bottomLine: "No. The office total includes filings it received from resident and nonresident applicants. A separate measure groups applications by applicant origin and can count filings made abroad. A country can rank differently by office activity and by the filings of applicants based there.",
		stableCore: ["Office counts are grouped by where an application was filed.", "Origin counts are grouped by the applicant attribution rule."],
		openQuestions: ["Does the chart show office or origin?", "Are foreign filings or regional offices included?"],
		whatWouldChangeMinds: ["Use the origin series for a question about applicants based in an economy."],
		misconceptions: ["A filing at a country's office does not establish that its applicant lives there."],
		editorSummary: "Office counts are grouped by where an application was filed.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Does the chart show office or origin?",
		uncertainty: "Regional offices can require additional reporting conventions.",
		sources: [
			reference("World Intellectual Property Indicators 2026: Patent Statistics", "World Intellectual Property Organization", "https://www.wipo.int/web-publications/world-intellectual-property-indicators-2026/en/patent-statistics.html", "Reports filing, grant, family and origin indicators with statistical definitions."),
			reference("About the WIPO IP Statistics Data Center", "World Intellectual Property Organization", "https://www.wipo.int/en/web/ip-statistics/about", "Defines origin, resident and nonresident counts, and family methodology.")
		]
	}),
	patentStatisticsEntry({
		slug: "does-applicant-country-tell-you-the-inventors-country",
		title: "Does patent applicant country tell you the inventor’s country?",
		bottomLine: "Not necessarily. WIPO origin statistics commonly use the residence of the first named applicant. A separate inventor-based measure uses the inventor's address. An organization in one country can apply for a patent for work by inventors in another, so the two maps answer different questions.",
		stableCore: ["The applicant and inventor are distinct roles in patent records.", "Applicant origin is not necessarily the inventor's residence."],
		openQuestions: ["Which role is used for geographic attribution?", "How does the series handle several listed applicants or inventors?"],
		whatWouldChangeMinds: ["Check the attribution field before making claims about where invention took place."],
		misconceptions: ["A first applicant address does not locate every named inventor."],
		editorSummary: "The applicant and inventor are distinct roles in patent records.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Which role is used for geographic attribution?",
		uncertainty: "Inventor residence can differ from the actual site of the work.",
		sources: [
			reference("About the WIPO IP Statistics Data Center", "World Intellectual Property Organization", "https://www.wipo.int/en/web/ip-statistics/about", "Defines origin, resident and nonresident counts, and family methodology."),
			reference("Patent Applications to the EPO by Country of Applicants and Inventors", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/pat_ep_tot_esms.htm", "Distinguishes applicant and inventor attribution and use of fractional counting.")
		]
	}),
	patentStatisticsEntry({
		slug: "can-one-patent-count-as-a-fraction-in-a-countrys-statistics",
		title: "Can one patent count as a fraction in a country’s statistics?",
		bottomLine: "Yes. In fractional counting, one patent can be divided among countries represented by its inventors. If two inventors live in different countries and are weighted equally, each country receives half a count. Other tables may give a whole count to each country or use the first applicant instead.",
		stableCore: ["Fractional counts divide credit under a defined rule.", "One document can contribute to several national totals."],
		openQuestions: ["Does the table count applicants or inventors?", "Does it split credit or use whole or first-listed counts?"],
		whatWouldChangeMinds: ["Use the same attribution and fraction rules before comparing national totals."],
		misconceptions: ["A fractional statistical count is not a partial patent grant."],
		editorSummary: "Fractional counts divide credit under a defined rule.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Does the table count applicants or inventors?",
		uncertainty: "Weights can differ across datasets and according to missing address information.",
		sources: [
			reference("OECD Patent Statistics Manual", "Organisation for Economic Co-operation and Development", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2009/02/oecd-patent-statistics-manual_g1gh9fa4/9789264056442-en.pdf", "Describes event dates, attribution, fraction counting, timeliness and limitations of patent indicators."),
			reference("Patent Applications to the EPO by Country of Applicants and Inventors", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/pat_ep_tot_esms.htm", "Distinguishes applicant and inventor attribution and use of fractional counting.")
		]
	}),
	patentStatisticsEntry({
		slug: "do-multiple-patent-filings-in-different-countries-always-mean-different-inventions",
		title: "Do patent filings in different countries always represent different inventions?",
		bottomLine: "No. An applicant can file related applications in several jurisdictions concerning the same invention. Counting applications counts each filing, while a patent family indicator groups certain related filings using links such as common priority. This reduces some duplication but does not turn families into an exact census of inventions.",
		stableCore: ["One invention can generate applications at several patent offices.", "Families group applications according to documented relationships."],
		openQuestions: ["Is the report counting application documents or families?", "Which priority or relationship links define the family?"],
		whatWouldChangeMinds: ["Use a family-based indicator when duplicate filings would distort the comparison."],
		misconceptions: ["Several filings are not automatically several inventions."],
		editorSummary: "One invention can generate applications at several patent offices.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Is the report counting application documents or families?",
		uncertainty: "A family is a database grouping rather than a complete test of technical equivalence.",
		sources: [
			reference("World Intellectual Property Indicators 2026: Glossary", "World Intellectual Property Organization", "https://www.wipo.int/web-publications/world-intellectual-property-indicators-2026/en/glossary.html", "Defines patent families, grants and patents in force."),
			reference("Patent Families", "World Intellectual Property Organization", "https://app.etisc.sak.prd.web1.wipo.int/node/4063", "Explains grouping related filings across jurisdictions for analysis.")
		]
	}),
	patentStatisticsEntry({
		slug: "are-all-patent-family-counts-based-on-the-same-grouping",
		title: "Do all patent family counts use the same grouping rules?",
		bottomLine: "No. For example, the European Patent Office's simple family generally groups records using the same set of relevant priorities. Its extended family can link members through a shared priority, even through intermediate records. The same collection of documents can therefore produce different family counts.",
		stableCore: ["A simple family and an extended family apply different grouping rules.", "Indirect priority links can join records into a broader group."],
		openQuestions: ["What family definition does the database use?", "Were priorities or relationship records updated between extracts?"],
		whatWouldChangeMinds: ["Use the same definition and dataset version for comparisons."],
		misconceptions: ["One family's membership in one database need not match another database's grouping."],
		editorSummary: "A simple family and an extended family apply different grouping rules.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "What family definition does the database use?",
		uncertainty: "Special rules apply to certain related applications in the simple family.",
		sources: [
			reference("DOCDB Simple Patent Family", "European Patent Office", "https://www.epo.org/en/searching-for-patents/helpful-resources/first-time-here/patent-families/docdb", "Documents the simpler priority grouping and treatment of some related applications."),
			reference("INPADOC Extended Patent Family", "European Patent Office", "https://www.epo.org/en/searching-for-patents/helpful-resources/first-time-here/patent-families/inpadoc", "Describes direct and indirect links through shared priorities.")
		]
	}),
	patentStatisticsEntry({
		slug: "does-a-pct-filing-count-as-a-worldwide-patent-grant",
		title: "Does a PCT filing count as a worldwide patent grant?",
		bottomLine: "No. A Patent Cooperation Treaty filing is an international application that can lead to examination by national or regional offices. It is not itself a grant covering the world. A table of PCT applications therefore measures use of a filing route rather than the number of patents granted through that route.",
		stableCore: ["The PCT application and the later grant are separate events.", "National or regional offices make decisions on patent rights."],
		openQuestions: ["Does the statistic count international filings, national phase entries or grants?", "At which stage are applications included in the table?"],
		whatWouldChangeMinds: ["Read the filing-route label before interpreting an international patent total."],
		misconceptions: ["One PCT application is not one enforceable worldwide patent."],
		editorSummary: "The PCT application and the later grant are separate events.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Does the statistic count international filings, national phase entries or grants?",
		uncertainty: "The number of later offices involved can differ across applications.",
		sources: [
			reference("Introduction to the Patent Cooperation Treaty", "World Intellectual Property Organization", "https://www.wipo.int/en/web/pct-system/introduction", "Explains the international application procedure and the later office-specific phases."),
			reference("Protecting Your Inventions Abroad: PCT Frequently Asked Questions", "World Intellectual Property Organization", "https://www.wipo.int/en/web/pct-system/faqs/faqs", "Distinguishes filing an international application from grant decisions.")
		]
	}),
	patentStatisticsEntry({
		slug: "can-a-patent-be-counted-in-different-years-in-different-tables",
		title: "Can a patent appear in different years in different tables?",
		bottomLine: "Yes. A dataset can count by priority year, filing year, publication year or grant year. A later filing claiming an earlier application as its priority can have a different priority year, and examination can put the grant later still. These series describe different moments in the record.",
		stableCore: ["Patent records can contain multiple relevant dates.", "Choosing the date changes which events appear in a year's count."],
		openQuestions: ["Which date field sets the year in each series?", "Do both tables count applications or only grants?"],
		whatWouldChangeMinds: ["Align the date definitions before comparing yearly trends."],
		misconceptions: ["A grant year's total does not isolate inventions first recorded that year."],
		editorSummary: "Patent records can contain multiple relevant dates.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Which date field sets the year in each series?",
		uncertainty: "The date chosen and follow-up needed affect how current a series can be.",
		sources: [
			reference("OECD Patent Statistics Manual", "Organisation for Economic Co-operation and Development", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2009/02/oecd-patent-statistics-manual_g1gh9fa4/9789264056442-en.pdf", "Describes event dates, attribution, fraction counting, timeliness and limitations of patent indicators."),
			reference("PCT International Search and Preliminary Examination Guidelines: Priority", "World Intellectual Property Organization", "https://www.wipo.int/en/web/pct-system/texts/ispe/6_01_05", "Explains the relationship between filing date and an earlier priority.")
		]
	}),
	patentStatisticsEntry({
		slug: "can-the-newest-patent-filing-year-look-low-in-a-publication-database",
		title: "Can the newest patent filing year look low just because applications haven’t been published yet?",
		bottomLine: "Yes. A database limited to published documents cannot show applications that are still awaiting publication. Many U.S. utility and plant applications publish around 18 months after the earliest filing date for which benefit is sought, subject to exceptions. A recent cohort can fill in later as more documents become public.",
		stableCore: ["Filing and publication are not simultaneous.", "Unpublished documents limit how complete recent filing cohorts appear."],
		openQuestions: ["Does the source count filings received or publicly available records?", "Has enough time passed to observe most publications in the cohort?"],
		whatWouldChangeMinds: ["Use mature cohorts or an official filing series to check a suspected recent decline."],
		misconceptions: ["A dip in visible filings is not by itself a dip in applications received."],
		editorSummary: "Filing and publication are not simultaneous.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Does the source count filings received or publicly available records?",
		uncertainty: "Publication intervals and exceptions vary with jurisdiction and application type.",
		sources: [
			reference("Manual of Patent Examining Procedure: Eighteen-Month Publication", "United States Patent and Trademark Office", "https://www.uspto.gov/web/offices/pac/mpep/s1120.html", "States timing and exceptions for eligible U.S. application publications."),
			reference("OECD Patent Statistics Manual", "Organisation for Economic Co-operation and Development", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2009/02/oecd-patent-statistics-manual_g1gh9fa4/9789264056442-en.pdf", "Describes event dates, attribution, fraction counting, timeliness and limitations of patent indicators.")
		]
	}),
	patentStatisticsEntry({
		slug: "do-us-patent-totals-always-count-only-utility-patents",
		title: "Do U.S. patent totals always count only utility patents?",
		bottomLine: "No. The United States distinguishes utility, design and plant patents. Some series include several types, while a table specifically labeled utility patents excludes the others. A total for all included types can move differently from a utility-only series.",
		stableCore: ["U.S. patent types are reported as separate categories in some tables.", "Comparisons depend on which document types are included."],
		openQuestions: ["Does the source include design, plant or reissue records?", "What patent type does the headline actually name?"],
		whatWouldChangeMinds: ["Compare matching types and counts before interpreting growth."],
		misconceptions: ["All-patent and utility-only totals are not interchangeable."],
		editorSummary: "U.S. patent types are reported as separate categories in some tables.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Does the source include design, plant or reissue records?",
		uncertainty: "International series can classify designs and other rights separately from patents.",
		sources: [
			reference("Patent Essentials", "United States Patent and Trademark Office", "https://www.uspto.gov/patents/basics/essentials", "Defines utility, design and plant patent types."),
			reference("Patents Dashboard", "United States Patent and Trademark Office", "https://www.uspto.gov/dashboard/patents/", "Defines application categories and the first action and final disposition clocks.")
		]
	}),
	patentStatisticsEntry({
		slug: "does-first-office-action-pendency-tell-you-how-long-it-takes-to-get-a-patent",
		title: "Does first-office-action pendency tell you how long it takes to get a patent?",
		bottomLine: "No. In USPTO statistics, first-office-action pendency runs from filing to the examiner's first written action. It is not the time to a grant. Total pendency measures time to final disposition, which can include abandonment as well as issuance. An average does not predict the duration of a particular application.",
		stableCore: ["The first written action is an intermediate examination milestone.", "A final disposition includes outcomes other than a grant."],
		openQuestions: ["Which milestone stops the clock in the reported series?", "How does the table define the set of cases measured?"],
		whatWouldChangeMinds: ["Use the pendency measure whose endpoint matches the question."],
		misconceptions: ["A first office action is not final approval."],
		editorSummary: "The first written action is an intermediate examination milestone.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "Which milestone stops the clock in the reported series?",
		uncertainty: "Handling of particular case types can vary across published series.",
		sources: [
			reference("Patents Dashboard", "United States Patent and Trademark Office", "https://www.uspto.gov/dashboard/patents/", "Defines application categories and the first action and final disposition clocks."),
			reference("FY 2026 Agency Financial Report", "United States Patent and Trademark Office", "https://www.uspto.gov/sites/default/files/documents/USPTOFY2026AFR.pdf#page=26", "Distinguishes first-office-action and total pendency measures.")
		]
	}),
	patentStatisticsEntry({
		slug: "does-a-high-patent-citation-count-prove-high-commercial-value",
		title: "Does a high patent citation count prove high commercial value?",
		bottomLine: "No. Citations from later patent documents can be used as one indicator of technological influence. They do not directly measure sales, licensing revenue or profits. Older patents have had longer to receive citations, and citation practices can vary across fields and offices.",
		stableCore: ["A citation count records a feature of later documents.", "Comparable citation windows and technology cohorts matter."],
		openQuestions: ["How long did each patent have to gather citations?", "Were field and office differences addressed?"],
		whatWouldChangeMinds: ["Use independent commercial outcomes if the question is about financial value."],
		misconceptions: ["A high citation total is not a direct measure of revenue."],
		editorSummary: "A citation count records a feature of later documents.",
		population: "Patent records and aggregated patent indicators from the cited public offices and OECD datasets.",
		scope: "How long did each patent have to gather citations?",
		uncertainty: "Citation practices and database coverage can affect which links are recorded.",
		sources: [
			reference("Measuring Patent Quality: Indicators of Technological and Economic Value", "Organisation for Economic Co-operation and Development", "https://www.oecd.org/en/publications/measuring-patent-quality_5k4522wkw1r8-en.html", "Explains the use of technology- and date-based cohorts in patent quality indicators."),
			reference("OECD Patent Statistics Manual", "Organisation for Economic Co-operation and Development", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2009/02/oecd-patent-statistics-manual_g1gh9fa4/9789264056442-en.pdf", "Describes event dates, attribution, fraction counting, timeliness and limitations of patent indicators.")
		]
	})
];
