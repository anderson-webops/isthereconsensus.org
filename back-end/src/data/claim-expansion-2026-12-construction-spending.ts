import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:50:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function constructionEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["Census Bureau Value of Construction Put in Place survey releases and Bureau of Economic Analysis methodology"],
		excludedEvidence: ["Exclude spending comparisons with inconsistent coverage or period definitions and conclusions about individual contracts from survey totals."]
	}, checkedAt);
}

export const constructionSpendingClaims = [
	constructionEntry({
		slug: "does-monthly-construction-spending-count-only-projects-that-finish",
		title: "Does monthly construction spending count only projects that finish that month?",
		bottomLine: "No. The U.S. Census Bureau aims to measure the value of construction put in place during the month. Work on a project started earlier can count even when it will not finish for months. The entire project budget is not assigned to the month it opens.",
		stableCore: ["The measure covers work on projects already underway.", "Large projects can contribute across several periods."],
		openQuestions: ["What stage of work did the project reach during the month?", "Does this category use actual progress or another estimating method?"],
		whatWouldChangeMinds: ["Use completions data if the question is how many projects finished."],
		misconceptions: ["A project need not open before some of its construction enters the spending total."],
		editorSummary: "The measure covers work on projects already underway.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "What stage of work did the project reach during the month?",
		uncertainty: "Some categories use payments or modeled construction progress.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Construction Spending: About the Survey", "U.S. Census Bureau", "https://www.census.gov/construction/c30/about_the_survey.html", "Explains the estimating and revision procedures for the survey.")
		]
	}),
	constructionEntry({
		slug: "does-construction-spending-include-buying-the-land",
		title: "Does U.S. construction spending include buying the land?",
		bottomLine: "No. The Census construction spending series excludes land acquisition. On a new building site it can include site preparation and permanent improvements, even though the price paid for the land is outside the measure. A purchase price for the parcel therefore cannot stand in for the value of construction on it.",
		stableCore: ["Land purchases are outside the spending series.", "Site preparation and fixed improvements can be included."],
		openQuestions: ["Does the quoted project cost bundle land and construction?", "Which site improvements are included?"],
		whatWouldChangeMinds: ["Separate acquisition costs from qualifying work before comparing figures."],
		misconceptions: ["Money spent on the site is not automatically construction spending."],
		editorSummary: "Land purchases are outside the spending series.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Does the quoted project cost bundle land and construction?",
		uncertainty: "Other capital outlay statistics may include land purchases under different definitions.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Government Finance and Employment Classification Manual", "U.S. Census Bureau", "https://www2.census.gov/govs/class/classfull.pdf#page=203", "Distinguishes construction from land and equipment purchases and explains own-workforce labor.")
		]
	}),
	constructionEntry({
		slug: "does-construction-spending-include-both-renovation-and-routine-maintenance",
		title: "Does construction spending include both renovations and routine maintenance?",
		bottomLine: "The Census series includes major renovations, additions and replacements, while routine maintenance and repairs are excluded. A complete replacement of a roof can count, while patching a small leak ordinarily does not. A rising total can therefore reflect substantial work on buildings that already exist.",
		stableCore: ["The series covers improvements to existing structures.", "Maintenance and repairs are excluded from the construction measure."],
		openQuestions: ["Is the work a replacement, addition or routine repair?", "Does the table identify improvements separately?"],
		whatWouldChangeMinds: ["Classify what the work does rather than relying on the general project label."],
		misconceptions: ["A construction total is not limited to brand-new buildings."],
		editorSummary: "The series covers improvements to existing structures.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Is the work a replacement, addition or routine repair?",
		uncertainty: "The boundary depends on the type and extent of the work.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Construction Spending Program", "U.S. Census Bureau", "https://www.census.gov/construction/c30/c30index.html", "Describes coverage of new structures and improvements to existing structures.")
		]
	}),
	constructionEntry({
		slug: "does-factory-construction-spending-count-every-production-machine",
		title: "Does factory construction spending count every production machine?",
		bottomLine: "No. The Census Bureau counts factory construction and the costs of installing qualifying fixed facilities. It generally excludes stand-alone production machinery such as printing or packaging machines. A foundation built to support a machine may count even though the machine itself does not.",
		stableCore: ["A structure and its production equipment are separate categories.", "Some integral or specified fixed equipment is included."],
		openQuestions: ["Is the cost for the structure, its supports or the machine itself?", "Does the equipment fall under an explicit inclusion?"],
		whatWouldChangeMinds: ["Check the definitions before treating a factory investment announcement as construction spending."],
		misconceptions: ["Total factory investment can be larger than the reported construction component."],
		editorSummary: "A structure and its production equipment are separate categories.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Is the cost for the structure, its supports or the machine itself?",
		uncertainty: "Some site-fabricated facilities and specifically listed equipment have their own treatment.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Summary of National Income and Product Accounts Methodologies", "Bureau of Economic Analysis", "https://apps.bea.gov/scb/issues/2026/09-september/0926-nipa-methodologies.htm", "Distinguishes structures from equipment and describes price adjustments for real measures.")
		]
	}),
	constructionEntry({
		slug: "are-data-centers-in-the-census-office-construction-category",
		title: "Are data centers in the Census office construction category?",
		bottomLine: "Yes. Census construction tables can show data centers as a separate line under office construction. That label describes how the construction is classified; it does not mean the building is a conventional office or that the figure includes the purchase of servers and racks.",
		stableCore: ["Data center construction is a subcategory of office construction in the cited tables.", "The value of a facility excludes certain equipment such as servers and racks."],
		openQuestions: ["Does the source use the office total or its data center line?", "Does a cited investment figure include equipment as well?"],
		whatWouldChangeMinds: ["Look at the data center line before attributing a change in office construction to ordinary offices."],
		misconceptions: ["An office construction total can include more than buildings with offices."],
		editorSummary: "Data center construction is a subcategory of office construction in the cited tables.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Does the source use the office total or its data center line?",
		uncertainty: "Other datasets may classify data centers differently.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Value of Construction Put in Place: Regions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/pdf/region.pdf", "Presents data centers under office and shows building categories separately.")
		]
	}),
	constructionEntry({
		slug: "does-hiring-a-private-contractor-make-a-project-private-construction",
		title: "Does hiring a private contractor make a project private construction?",
		bottomLine: "No. The U.S. Census construction series classifies projects by ownership during construction. Work on a government-owned building can count as public construction even if the work is done by a private firm. The contractor's identity does not determine the ownership category.",
		stableCore: ["The survey distinguishes government and private ownership.", "A public owner may contract with a private builder."],
		openQuestions: ["Who owned the project while it was being built?", "Is the other report describing ownership, funding or the contractor?"],
		whatWouldChangeMinds: ["Verify ownership during construction before assigning the series category."],
		misconceptions: ["Work by a private firm is not necessarily counted as private construction."],
		editorSummary: "The survey distinguishes government and private ownership.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Who owned the project while it was being built?",
		uncertainty: "Complex ownership arrangements require the relevant reporting definition.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Construction Spending Survey Methodology", "U.S. Census Bureau", "https://www.census.gov/construction/c30/meth.html", "Describes the construction survey and its components by ownership.")
		]
	}),
	constructionEntry({
		slug: "is-every-office-owned-by-a-manufacturer-counted-as-manufacturing-construction",
		title: "Is every office owned by a manufacturer counted as manufacturing construction?",
		bottomLine: "No. Census treats an office built at a manufacturing site as manufacturing construction. An office for the same company built away from a manufacturing site is classified as office construction. The owner being a manufacturer does not settle which type is reported.",
		stableCore: ["Classification can distinguish facilities on and off manufacturing sites.", "A manufacturer's headquarters can appear outside the manufacturing category."],
		openQuestions: ["Is the office on a manufacturing site?", "What construction activity does the company's investment figure cover?"],
		whatWouldChangeMinds: ["Check the building's location and use before grouping its construction with factories."],
		misconceptions: ["Manufacturing construction is not a total of everything manufacturing companies build."],
		editorSummary: "Classification can distinguish facilities on and off manufacturing sites.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Is the office on a manufacturing site?",
		uncertainty: "Other statistics may group investments by company industry rather than use or site.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Value of Construction Put in Place: Regions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/pdf/region.pdf", "Presents data centers under office and shows building categories separately.")
		]
	}),
	constructionEntry({
		slug: "is-a-months-annual-rate-the-amount-actually-spent-that-month",
		title: "Is a month’s annual construction spending rate the amount spent that month?",
		bottomLine: "No. The Census Bureau removes typical seasonal effects and multiplies the resulting monthly rate by 12. A reported annual rate of $1.2 trillion means the seasonally adjusted month ran at a pace of $100 billion, not that $1.2 trillion was spent in that month. The unadjusted monthly table is a separate series.",
		stableCore: ["The published annual rate scales the adjusted month by 12.", "It expresses a pace rather than a prediction for the year."],
		openQuestions: ["Is the figure an annualized rate or an unadjusted monthly amount?", "Does the comparison use the same seasonal treatment?"],
		whatWouldChangeMinds: ["Use the unadjusted monthly series to read the published dollar total for the month."],
		misconceptions: ["The annual-rate figure should not be added across all 12 months as if each were a monthly total."],
		editorSummary: "The published annual rate scales the adjusted month by 12.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Is the figure an annualized rate or an unadjusted monthly amount?",
		uncertainty: "The adjusted level and published unadjusted amount need not match after dividing by 12.",
		sources: [
			reference("Construction Spending: Seasonal Adjustment Questions and Answers", "U.S. Census Bureau", "https://www.census.gov/construction/c30/seasonal_adj_ques.html", "Explains seasonal adjustment and how monthly estimates are annualized."),
			reference("August 2026 Monthly Construction Spending Report", "U.S. Census Bureau", "https://www.census.gov/construction/c30/pdf/pr202608.pdf", "Presents adjusted annual rates, unadjusted figures, and uncertainty for published changes.")
		]
	}),
	constructionEntry({
		slug: "does-seasonally-adjusted-construction-spending-remove-inflation",
		title: "Does seasonally adjusted construction spending remove inflation?",
		bottomLine: "No. Seasonal adjustment removes recurring patterns associated with the time of year. The Census construction spending release states that its annual rates are not adjusted for price changes. Higher nominal spending can reflect higher construction prices even if the amount of work does not increase.",
		stableCore: ["A seasonal adjustment and a price adjustment answer different questions.", "The spending release reports dollar values that can reflect price changes."],
		openQuestions: ["Did construction prices change over the comparison period?", "Which price index matches the kind of construction being studied?"],
		whatWouldChangeMinds: ["Use an appropriate price-adjusted measure when comparing the volume of work."],
		misconceptions: ["A seasonally adjusted series is not automatically expressed in constant dollars."],
		editorSummary: "A seasonal adjustment and a price adjustment answer different questions.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Did construction prices change over the comparison period?",
		uncertainty: "Different types of structures can have different cost trends.",
		sources: [
			reference("August 2026 Monthly Construction Spending Report", "U.S. Census Bureau", "https://www.census.gov/construction/c30/pdf/pr202608.pdf", "Presents adjusted annual rates, unadjusted figures, and uncertainty for published changes."),
			reference("Summary of National Income and Product Accounts Methodologies", "Bureau of Economic Analysis", "https://apps.bea.gov/scb/issues/2026/09-september/0926-nipa-methodologies.htm", "Distinguishes structures from equipment and describes price adjustments for real measures.")
		]
	}),
	constructionEntry({
		slug: "why-can-a-previous-months-construction-spending-estimate-change",
		title: "Why can a previous month’s construction spending estimate change?",
		bottomLine: "New information can arrive after the first release. The Census Bureau can revise monthly construction estimates when it receives late reports or updates estimates from other sources. It can also update seasonal factors. Compare values from the same release version if the question is how spending moved over time.",
		stableCore: ["Early values may change when more data are available.", "Seasonally adjusted history can change with revised factors."],
		openQuestions: ["Are the two figures from one release or different releases?", "Does the change appear in unadjusted as well as adjusted figures?"],
		whatWouldChangeMinds: ["Use a single data vintage for comparisons unless studying revisions explicitly."],
		misconceptions: ["A revised figure is not a second period of construction spending."],
		editorSummary: "Early values may change when more data are available.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Are the two figures from one release or different releases?",
		uncertainty: "Monthly and annual estimates have different revision schedules.",
		sources: [
			reference("Construction Spending: About the Survey", "U.S. Census Bureau", "https://www.census.gov/construction/c30/about_the_survey.html", "Explains the estimating and revision procedures for the survey."),
			reference("Historical Value Put in Place", "U.S. Census Bureau", "https://www.census.gov/construction/c30/historical_data.html", "Provides seasonally adjusted, unadjusted, and annual tables.")
		]
	}),
	constructionEntry({
		slug: "can-construction-done-by-a-citys-own-crew-count-as-spending",
		title: "Can construction done by a city’s own crew count as construction spending?",
		bottomLine: "Yes. The Census measure can include qualifying construction done by the owner's own workforce. A city does not have to sign a contract with a private builder for the labor on a qualifying project to count. Routine maintenance remains outside the construction measure regardless of who performs it.",
		stableCore: ["The measure can include labor by the owner or by a contractor.", "The activity must still meet the construction definition."],
		openQuestions: ["Is the crew doing major construction or routine maintenance?", "How does the owner allocate labor to the project?"],
		whatWouldChangeMinds: ["Use the project accounting and type of work rather than contractor announcements alone."],
		misconceptions: ["No contractor payment does not mean no construction activity was recorded."],
		editorSummary: "The measure can include labor by the owner or by a contractor.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Is the crew doing major construction or routine maintenance?",
		uncertainty: "Internal labor allocations can be measured differently than invoices.",
		sources: [
			reference("Construction Spending Definitions", "U.S. Census Bureau", "https://www.census.gov/construction/c30/definitions.html", "Defines qualifying construction, exclusions, value put in place, and project classification."),
			reference("Government Finance and Employment Classification Manual", "U.S. Census Bureau", "https://www2.census.gov/govs/class/classfull.pdf#page=203", "Distinguishes construction from land and equipment purchases and explains own-workforce labor.")
		]
	}),
	constructionEntry({
		slug: "is-every-dollar-in-the-construction-spending-estimate-reported-by-a-project-owner",
		title: "Is every dollar in the construction spending estimate reported by a project owner?",
		bottomLine: "No. The Census Bureau combines a survey of sampled projects with information and estimates for other parts of construction activity. The national total is an estimate, not a sum of invoices from every project. Read the methodology if the distinction matters for a specific kind of work.",
		stableCore: ["Sampled projects are used to estimate wider activity.", "Other sources and methods are used for some components."],
		openQuestions: ["Which sources feed the category of interest?", "Is its estimate based on a sample or another procedure?"],
		whatWouldChangeMinds: ["Check the reporting method for the category before interpreting changes."],
		misconceptions: ["A precisely printed total does not imply a complete census of invoices."],
		editorSummary: "Sampled projects are used to estimate wider activity.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "Which sources feed the category of interest?",
		uncertainty: "The share and type of estimation vary across categories.",
		sources: [
			reference("Construction Spending Reporting Forms", "U.S. Census Bureau", "https://www.census.gov/construction/c30/forms.html", "Distinguishes sampled project reports from the remaining estimated work."),
			reference("Construction Spending: About the Survey", "U.S. Census Bureau", "https://www.census.gov/construction/c30/about_the_survey.html", "Explains the estimating and revision procedures for the survey.")
		]
	}),
	constructionEntry({
		slug: "does-a-positive-construction-spending-estimate-prove-spending-rose",
		title: "Does a positive estimate of the change in construction spending establish that it rose?",
		bottomLine: "Not by itself. Look at the uncertainty interval printed with the Census estimate. For an illustrative change of +0.4% with a margin of 0.8 percentage points, the interval includes zero. The release would not distinguish that estimate from no change at its stated confidence level.",
		stableCore: ["The point estimate and uncertainty margin need to be read together.", "An interval including zero leaves the direction unresolved at that confidence level."],
		openQuestions: ["What margin is published with this comparison?", "Is the figure month-to-month or year-over-year?"],
		whatWouldChangeMinds: ["Read the confidence interval and the release's significance note before claiming a change."],
		misconceptions: ["An estimated increase can be consistent with no change."],
		editorSummary: "The point estimate and uncertainty margin need to be read together.",
		population: "U.S. construction activity covered by the Value of Construction Put in Place estimates.",
		scope: "What margin is published with this comparison?",
		uncertainty: "The interval describes uncertainty under the survey procedure rather than every possible error.",
		sources: [
			reference("Statistical Quality Standards: Economic Indicator Variables", "U.S. Census Bureau", "https://www.census.gov/about/policies/quality/standards/appendixe2.html", "Explains significance notes when the interval about a reported change includes zero."),
			reference("August 2026 Monthly Construction Spending Report", "U.S. Census Bureau", "https://www.census.gov/construction/c30/pdf/pr202608.pdf", "Presents adjusted annual rates, unadjusted figures, and uncertainty for published changes.")
		]
	})
];
