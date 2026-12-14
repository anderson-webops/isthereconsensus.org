import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:06:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function businessEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["Census Bureau and Bureau of Labor Statistics business demography methods and releases"],
		excludedEvidence: ["Exclude conclusions about individual businesses or causal effects from aggregate filing and job-flow data."]
	}, checkedAt);
}

export const businessDynamicsClaims = [
	businessEntry({
		slug: "do-us-business-applications-count-new-businesses-that-actually-opened",
		title: "Do U.S. business applications count businesses that actually opened?",
		bottomLine: "No. The Census Bureau's Business Applications series counts applications for an Employer Identification Number after filtering out certain types of filings. It records an application step, which can happen before hiring or sales and may never lead to an employer business.",
		stableCore: ["Business applications come from selected EIN filings.", "The Census Bureau tracks later employer formations in a separate series."],
		openQuestions: ["Does the headline say applications or employer formations?", "Did the release change filters or series definitions?"],
		whatWouldChangeMinds: ["Follow the same application cohort into the published formation series."],
		misconceptions: ["The word employer in Employer Identification Number does not mean payroll has started."],
		editorSummary: "Business applications come from selected EIN filings.",
		population: "U.S. Business Formation Statistics application records.",
		scope: "Distinguish filing activity from observed employer formation.",
		uncertainty: "The filtered series does not cover every way a business can begin operating.",
		sources: [
			reference("Business Formation Statistics: Definitions", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/definitions.html", "Defines filtered applications, high-propensity applications, formation horizons and elapsed duration."),
			reference("Business Formation Statistics: Methodology", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/methodology.html", "Documents payroll-based employer formation, cohorts, projection and timing.")
		]
	}),
	businessEntry({
		slug: "does-a-high-propensity-business-application-mean-payroll-has-started",
		title: "Does a high-propensity business application mean payroll has started?",
		bottomLine: "No. The label identifies applications with characteristics historically associated with starting payroll. It is assigned from the application, before the Bureau follows the record to see whether a business actually establishes payroll. Some applications in the group never do.",
		stableCore: ["High-propensity applications are a subset of the application series.", "A predictor of formation is not evidence of an observed outcome."],
		openQuestions: ["Which application characteristics are used in the selected data vintage?", "How long after filing does the formation comparison follow an application?"],
		whatWouldChangeMinds: ["Compare the classified applications with the later observed payroll outcomes."],
		misconceptions: ["High propensity is not a guarantee about a particular applicant."],
		editorSummary: "High-propensity applications are a subset of the application series.",
		population: "U.S. EIN applications classified in the high-propensity subseries.",
		scope: "Meaning and limits of a statistical application category.",
		uncertainty: "Classification criteria can be revised using updated formation records.",
		sources: [
			reference("Business Formation Statistics: Definitions", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/definitions.html", "Defines filtered applications, high-propensity applications, formation horizons and elapsed duration."),
			reference("Business Formation Statistics: About the Data", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/about_the_data.html", "Distinguishes applications from the employer formation measures constructed from payroll records.")
		]
	}),
	businessEntry({
		slug: "why-does-the-census-publish-projected-business-formations-for-past-months",
		title: "Why does the Census Bureau publish projected business formations for past months?",
		bottomLine: "The month labels the applications, not the month when all those businesses opened. A four-quarter formation estimate asks how many eventual employers will come from that filing cohort within four quarters. For recent cohorts the follow-up is incomplete, so the Census Bureau models the outcome until it can be observed.",
		stableCore: ["The formation series is keyed to application cohorts.", "A model can estimate a later payroll outcome before all cohort records are available."],
		openQuestions: ["Is the table showing observed, projected or combined formations?", "Is it using a four-quarter or eight-quarter window?"],
		whatWouldChangeMinds: ["Compare the projection with the later observed value for the same cohort and window."],
		misconceptions: ["A projected formation count is not a count of openings in the named month."],
		editorSummary: "The formation series is keyed to application cohorts.",
		population: "Business Formation Statistics employer formation cohorts.",
		scope: "Interpret the date and horizon of projected formations.",
		uncertainty: "Recent projections can change with new records and revised models.",
		sources: [
			reference("Business Formation Statistics: Methodology", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/methodology.html", "Documents payroll-based employer formation, cohorts, projection and timing."),
			reference("Business Formation Statistics Data Tables", "U.S. Census Bureau", "https://www.census.gov/data/tables/time-series/econ/bfs/business-formation-statistics.html", "Lists observed, projected and spliced formation series within different horizons.")
		]
	}),
	businessEntry({
		slug: "does-average-time-to-start-business-payroll-cover-applicants-who-never-hire",
		title: "Does the average time to start payroll include applications that never hire?",
		bottomLine: "No. The Census Bureau's four-quarter average duration is calculated only for applications that led to an employer formation within four quarters. The clock runs from application to recorded employer formation. It cannot tell you what the wait was for an applicant that never established payroll or took longer than the window.",
		stableCore: ["The four-quarter average is conditional on formation within four quarters.", "Its endpoint is a recorded first payroll tax liability, not a first sale."],
		openQuestions: ["Which formation window is used?", "What share of applications formed employers within that window?"],
		whatWouldChangeMinds: ["Compare duration and formation rates for the same filing cohort."],
		misconceptions: ["A shorter duration among successful applicants does not establish that more applications became employers."],
		editorSummary: "The four-quarter average is conditional on formation within four quarters.",
		population: "Business Formation Statistics average-duration measures.",
		scope: "Population and timing of the first-payroll duration measure.",
		uncertainty: "Averages can shift because the mix of applicants who form within the window changes.",
		sources: [
			reference("Business Formation Statistics: Definitions", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/definitions.html", "Defines filtered applications, high-propensity applications, formation horizons and elapsed duration."),
			reference("Business Formation Statistics: Methodology", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/methodology.html", "Documents payroll-based employer formation, cohorts, projection and timing.")
		]
	}),
	businessEntry({
		slug: "can-a-business-with-no-paid-workers-appear-in-us-business-statistics",
		title: "Can a business with no paid workers appear in U.S. business statistics?",
		bottomLine: "Yes. The Census Bureau has separate Nonemployer Statistics for qualifying businesses that have receipts but no paid employees. A self-employed owner can appear there without appearing in a count limited to employer businesses. Check which population the table covers.",
		stableCore: ["Nonemployer data include a business count and receipts.", "Employer-only tables count a different population."],
		openQuestions: ["Does the publication cover businesses without paid employees?", "What receipt and industry coverage rules apply?"],
		whatWouldChangeMinds: ["Check the methodology before interpreting a count of all businesses or adding different series together."],
		misconceptions: ["Having no paid employees does not mean the business could not have revenue."],
		editorSummary: "Nonemployer data include a business count and receipts.",
		population: "U.S. employer and nonemployer business statistics.",
		scope: "Explain why solo businesses can appear in one statistical series and not another.",
		uncertainty: "Some low-receipt or otherwise excluded activity is outside the published nonemployer data.",
		sources: [
			reference("Nonemployer Statistics: Frequently Asked Questions", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/nonemployer-statistics/about/faq.html", "Defines nonemployer businesses and their receipts, payroll and coverage conditions."),
			reference("Business Formation Statistics: About the Data", "U.S. Census Bureau", "https://www.census.gov/econ/bfs/about_the_data.html", "Distinguishes applications from the employer formation measures constructed from payroll records.")
		]
	}),
	businessEntry({
		slug: "can-one-firm-count-as-several-business-establishments",
		title: "Can one firm count as several business establishments?",
		bottomLine: "Yes. A firm can operate multiple locations, and business statistics can treat each location as an establishment. A chain opening another store can add one establishment without adding another firm. The unit matters when comparing business counts across places or industries.",
		stableCore: ["An establishment is normally a single business location.", "A firm can control more than one establishment."],
		openQuestions: ["Does the table count firms or establishments?", "Are establishments assigned to locations or grouped under common ownership?"],
		whatWouldChangeMinds: ["Check how a known multi-location company is represented in the chosen series."],
		misconceptions: ["A count of establishments is not a count of separate owners."],
		editorSummary: "An establishment is normally a single business location.",
		population: "U.S. measures of firms and establishments.",
		scope: "Distinguish business organizations from operating locations.",
		uncertainty: "Details of ownership and reporting units vary across statistical programs.",
		sources: [
			reference("Business Dynamics Statistics: About This Program", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/bds/about.html", "Defines firms and establishments and explains initial firm age."),
			reference("Business Employment Dynamics: Concepts", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/opub/hom/bdm/concepts.htm", "Defines openings, closings, births, deaths and establishment job changes.")
		]
	}),
	businessEntry({
		slug: "can-a-newly-recorded-firm-have-an-age-greater-than-zero",
		title: "Can a newly recorded firm have an age greater than zero in Census data?",
		bottomLine: "Yes. In Business Dynamics Statistics, a firm's initial age is based on its oldest establishment when it first appears. A newly recorded firm with an operating location that already had employees can therefore enter the series with a positive age. This differs from starting a firm with entirely new establishments.",
		stableCore: ["Initial firm age can come from pre-existing establishment history.", "A change in ownership need not erase the age of a location."],
		openQuestions: ["Does the new firm include establishments with an employment history?", "Is the statistic about firm or location age?"],
		whatWouldChangeMinds: ["Compare the recorded firm age with the pre-existing establishments' employment history."],
		misconceptions: ["A new identifier does not always start the statistical age counter at zero."],
		editorSummary: "Initial firm age can come from pre-existing establishment history.",
		population: "U.S. Census Bureau Business Dynamics Statistics firms.",
		scope: "How initial firm age is assigned.",
		uncertainty: "A new legal entity and a new economic establishment can be dated differently.",
		sources: [
			reference("Business Dynamics Statistics: About This Program", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/bds/about.html", "Defines firms and establishments and explains initial firm age."),
			reference("Business Dynamics Statistics Visualization Tools Glossary", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/research/ces/about/glossary-bds-visualization-tools.pdf", "Explains how pre-existing establishments can give a firm a nonzero initial age.")
		]
	}),
	businessEntry({
		slug: "does-every-reopening-count-as-a-new-business-birth",
		title: "Does every reopening count as a new establishment birth?",
		bottomLine: "No. In the Bureau of Labor Statistics job-flow data, openings can include locations that resume employment after a temporary shutdown. A birth is a narrower category based on the establishment's recent employment history. A seasonal location that reopens can be an opening without being counted as a birth.",
		stableCore: ["The openings category includes some returning establishments.", "Births are a subset of openings in Business Employment Dynamics."],
		openQuestions: ["Was the location employing workers during the recent lookback period?", "Does the series count establishments or firms?"],
		whatWouldChangeMinds: ["Look at the preceding quarters and apply the source's birth definition."],
		misconceptions: ["A reported opening need not indicate a new business owner or location."],
		editorSummary: "The openings category includes some returning establishments.",
		population: "Establishments in U.S. Business Employment Dynamics data.",
		scope: "Opening compared with establishment birth.",
		uncertainty: "A simple public count usually does not show why a particular location reopened.",
		sources: [
			reference("Business Employment Dynamics: Concepts", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/opub/hom/bdm/concepts.htm", "Defines openings, closings, births, deaths and establishment job changes."),
			reference("Business Employment Dynamics: Help and Information", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/help/one_screen/bd.htm", "Distinguishes births from all openings and deaths from all closings.")
		]
	}),
	businessEntry({
		slug: "why-are-us-business-establishment-deaths-reported-later-than-closings",
		title: "Why are U.S. establishment deaths reported later than closings?",
		bottomLine: "A location can report no employment this quarter and hire again next quarter. The Bureau of Labor Statistics waits for four consecutive quarters without jobs in the reference month before treating an establishment closing as a death. The delay helps distinguish a lasting exit from a temporary pause.",
		stableCore: ["A closing can be measured before the later employment history is known.", "Confirmed deaths are a subset of closings in Business Employment Dynamics."],
		openQuestions: ["Has enough time passed for the classification to be confirmed?", "Could the unit be seasonal or temporarily shut down?"],
		whatWouldChangeMinds: ["Follow the same establishment across the next three quarterly observations."],
		misconceptions: ["A closing count is not a contemporaneous count of permanent failures."],
		editorSummary: "A closing can be measured before the later employment history is known.",
		population: "Quarterly Business Employment Dynamics closing and death data.",
		scope: "Why confirmation uses later reference periods.",
		uncertainty: "Published deaths are an operational employment measure rather than a legal dissolution record.",
		sources: [
			reference("Business Employment Dynamics: Concepts", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/opub/hom/bdm/concepts.htm", "Defines openings, closings, births, deaths and establishment job changes."),
			reference("Business Employment Dynamics: Help and Information", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/help/one_screen/bd.htm", "Distinguishes births from all openings and deaths from all closings.")
		]
	}),
	businessEntry({
		slug: "does-an-establishment-survival-rate-measure-profitability",
		title: "Does an establishment survival rate measure profitability?",
		bottomLine: "No. The Bureau of Labor Statistics follows establishments that started in the same period and tracks which continue in its employment records. An establishment can remain open while losing money. An establishment can also close without its owners having experienced a business failure.",
		stableCore: ["Survival measures continued activity under an employment-based definition.", "A survival rate depends on the starting group and the years followed."],
		openQuestions: ["Which starting cohort and elapsed years are being compared?", "Would a profit measure or a firm-level measure better fit the question?"],
		whatWouldChangeMinds: ["Compare survival records with separate revenue and cost data before drawing conclusions about finances."],
		misconceptions: ["A closing is not proof of bankruptcy."],
		editorSummary: "Survival measures continued activity under an employment-based definition.",
		population: "U.S. Business Employment Dynamics establishment survival cohorts.",
		scope: "Separate employment record survival from financial performance.",
		uncertainty: "Closure reasons and financial health are not observed in the survival statistic itself.",
		sources: [
			reference("Outlast: State Establishment Survival Rates from 2000 to 2026", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/opub/ted/2026/outlast-state-establishment-survival-rates-from-2000-to-2026.htm", "Explains establishment survival as a measure based on employment records."),
			reference("Entrepreneurship and the U.S. Economy", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm", "Describes tracking establishment cohorts of a given birth year and reporting their employment.")
		]
	}),
	businessEntry({
		slug: "can-many-jobs-be-added-while-net-employment-falls",
		title: "Can many jobs be added while net employment falls?",
		bottomLine: "Yes. Some establishments can add jobs while others cut more. If openings and expansions add 1,000 jobs and closings and contractions remove 1,300, the net change is a loss of 300. The net number describes the balance, not the amount of change on each side.",
		stableCore: ["Gross gains and gross losses are separate sums across establishments.", "Net employment change subtracts losses from gains."],
		openQuestions: ["Do the gross totals use the same sectors and dates?", "Are the figures seasonal adjustments or unadjusted totals?"],
		whatWouldChangeMinds: ["Subtract the published gross losses from gross gains within a single compatible table."],
		misconceptions: ["A net loss does not mean no employers added jobs."],
		editorSummary: "Gross gains and gross losses are separate sums across establishments.",
		population: "U.S. private-sector Business Employment Dynamics aggregates.",
		scope: "Distinguish net employment change from job flows in both directions.",
		uncertainty: "Coverage and reference dates may differ from other employment releases.",
		sources: [
			reference("Business Employment Dynamics: Overview", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/bdm/bdmover.htm", "Defines net employment change as the difference between gross gains and gross losses."),
			reference("Business Employment Dynamics: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/bdm/bdmfaq.htm", "Distinguishes job counts at establishments from the JOLTS counts of hires and separations.")
		]
	}),
	businessEntry({
		slug: "does-hiring-a-replacement-count-as-a-gross-job-gain",
		title: "Does hiring a replacement count as a gross job gain?",
		bottomLine: "Not if the location has the same employment at the two points being compared. A worker leaving and another taking that place produce a separation and a hire, while the number of jobs at the establishment can remain unchanged. The U.S. worker-flow and job-flow surveys measure those different changes.",
		stableCore: ["Hires and separations measure movement of workers.", "Establishment job-flow measures compare the number of jobs at two reference points."],
		openQuestions: ["Is the reported figure hires or growth in establishment employment?", "Was the position vacant during either employment reference point?"],
		whatWouldChangeMinds: ["Check both worker turnover records and the two employment totals."],
		misconceptions: ["A workplace with unchanged employment can still have high turnover."],
		editorSummary: "Hires and separations measure movement of workers.",
		population: "U.S. JOLTS worker flows and Business Employment Dynamics job flows.",
		scope: "Replacement hiring versus changes in job totals.",
		uncertainty: "Timing of replacement and program coverage can affect the comparison.",
		sources: [
			reference("Business Employment Dynamics: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/bdm/bdmfaq.htm", "Distinguishes job counts at establishments from the JOLTS counts of hires and separations."),
			reference("Business Employment Dynamics: Concepts", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/opub/hom/bdm/concepts.htm", "Defines openings, closings, births, deaths and establishment job changes.")
		]
	}),
	businessEntry({
		slug: "can-a-small-worksite-count-as-part-of-a-large-firm",
		title: "Can a small worksite count as part of a large firm in jobs statistics?",
		bottomLine: "Yes. A local store may employ ten people and still belong to a company that employs thousands. A table grouped by firm size puts the store's jobs with the larger company. A table grouped by establishment size instead uses the staff at the location.",
		stableCore: ["Firm-size classes use employment across the firm.", "Establishment-size and firm-size classifications answer different questions."],
		openQuestions: ["What statistical unit defines the size group?", "Does the firm-size measure include locations outside the area being tabulated?"],
		whatWouldChangeMinds: ["Compare classifications for a known multi-location employer under both methods."],
		misconceptions: ["A job at a small worksite is not necessarily a job at a small firm."],
		editorSummary: "Firm-size classes use employment across the firm.",
		population: "U.S. employment figures tabulated by employer size.",
		scope: "How an employer's size class can differ from the site's.",
		uncertainty: "Employer ownership and the reference period can affect which size class is assigned.",
		sources: [
			reference("Research Data on Business Employment Dynamics by Age and Size", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/bdm/business-employment-dynamics-data-by-age-and-size.htm", "Distinguishes the firm-size breakdown from establishment-level dimensions in job-flow data."),
			reference("Business Dynamics Statistics: About This Program", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/bds/about.html", "Defines firms and establishments and explains initial firm age.")
		]
	})
];
