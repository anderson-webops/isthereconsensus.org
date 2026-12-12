import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T23:09:00.000Z";
const topicSlug = "economics-and-social-policy";
const agencyReferences = ["Official economic statistics and central bank publications"];

export const economicHeadlineClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-annual-inflation-change-even-when-prices-stay-flat-this-month",
		title: "Can annual inflation change even when prices stay flat this month?",
		bottomLine: "Yes. Annual inflation compares this month's prices with the same month a year ago. If that earlier comparison point changes, the annual rate can rise or fall even when the price index has stayed flat since last month.",
		stableCore: [
			"Suppose an index stays at 110 this month and next. If it was 100 in the first comparison month last year and 110 in the next, the annual rate drops from 10% to zero even though the current index does not move.",
			"This is a base effect. The annual rate still reports the correct twelve-month change; it answers a different question from the latest one-month change."
		],
		openQuestions: [
			"How much of a change in an annual rate comes from this month's change rather than the change that dropped out?",
			"Does a comparison over several recent months tell the same story?"
		],
		whatWouldChangeMinds: ["Recalculate annual changes from the original index values and compare them with recent monthly changes on a consistent series."],
		misconceptions: ["A drop in the annual rate does not show that prices fell this month."],
		editorSummary: "The annual inflation rate can move when the price level a year earlier changes, even if current prices do not.",
		population: "Monthly price indexes reported as changes from the same month a year earlier.",
		scope: "Explain how the moving comparison month changes a twelve-month rate independently of the latest monthly change.",
		excludedEvidence: ["Exclude forecasts and comparisons across indexes with different definitions."],
		uncertainty: "Whether a base effect raises or lowers the rate depends on the two comparison months. It does not identify the cause of the original price move.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("Understanding the consumer price index", "Bank of Canada", 2021, "https://www.bankofcanada.ca/2021/05/understanding-consumer-price-index/", "", "The explainer describes the twelve-month calculation and illustrates why a change in the earlier comparison price matters.", "technical_reference", "supports", checkedAt),
			researchSource("Base effects and their impact on HICP inflation in early 2005", "European Central Bank", 2005, "https://www.ecb.europa.eu/pub/pdf/other/mb200501_focus03.en.pdf", "", "The technical note distinguishes the latest monthly move from the prior year's change dropping out of the window.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-us-inflation-index-account-for-shrinking-packages",
		title: "Does the U.S. inflation index account for shrinking packages?",
		bottomLine: "Yes. When the Bureau of Labor Statistics identifies a change in the quantity of an otherwise comparable product, it accounts for the change in the Consumer Price Index. For example, if a $4 bag shrinks from 400 grams to 320 grams, the price per gram rises 25%, even though the sticker price stays the same.",
		stableCore: [
			"The index aims to compare prices at a constant quantity and quality. Analysts can treat a package size change as a change in the effective price.",
			"The change in one item's unit price is not the change in the whole index. Its effect depends on how that item is weighted alongside everything else being tracked."
		],
		openQuestions: [
			"How soon is a size change identified in the sampled stores?",
			"How is a package change handled when the recipe or quality also changes?"
		],
		whatWouldChangeMinds: ["Check the product's tracked quantity, observed price and the treatment the statistical agency applies in its index."],
		misconceptions: ["A product's price per unit can rise even if the amount printed on the price tag stays the same."],
		editorSummary: "U.S. CPI methods can count a smaller package at the same sticker price as an increase in the price per unit.",
		population: "Comparable packaged items sampled for the U.S. Consumer Price Index.",
		scope: "Explain how identified package-size changes enter the U.S. price index.",
		excludedEvidence: ["Exclude claims that every package change is detected and estimates of shrinkflation's contribution in an unspecified period."],
		uncertainty: "Coverage depends on the sample and detection of changes. Changes in a product's other features can require different adjustments.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("Getting less for the same price? Explore how the CPI measures “shrinkflation” and its impact on inflation", "U.S. Bureau of Labor Statistics", 2023, "https://www.bls.gov/opub/btn/volume-12/measuring-shrinkflation-and-its-impact-on-inflation.htm", "", "The article describes detection of size changes and works through an example of a stable sticker price with a higher price per unit.", "technical_reference", "supports", checkedAt),
			researchSource("Consumer Price Index Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/questions-and-answers.htm", "", "The reference lists package size and quantity changes among the adjustments the CPI can make.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-us-payroll-jobs-numbers-get-revised",
		title: "Why do U.S. payroll jobs numbers get revised?",
		bottomLine: "The first payroll estimate comes out before all employers in the survey have reported. The next two releases add more reports and update the monthly estimate. A separate annual update checks survey estimates against a much broader count based on employer records.",
		stableCore: [
			"The initial release is an estimate from the information available at the time. Additional payroll reports can raise or lower it.",
			"The annual benchmark uses administrative employment records for broad coverage. The monthly revisions and the annual benchmark serve different purposes."
		],
		openQuestions: [
			"How much of a reported change comes from newly received reports versus recalculated seasonal patterns?",
			"Does the revision change the longer-term trend or mostly affect one month's estimate?"
		],
		whatWouldChangeMinds: ["Compare the original release, the next two updates and the later benchmark for the same month and series."],
		misconceptions: ["A revision changes the estimate for the month; it does not mean employers added or removed those jobs after the month ended."],
		editorSummary: "U.S. payroll estimates are revised as additional survey reports and benchmark records become available.",
		population: "Monthly U.S. nonfarm payroll employment estimates from the establishment survey.",
		scope: "Distinguish routine monthly revisions from annual benchmarking.",
		excludedEvidence: ["Exclude the separate household survey and motives inferred from the direction of a revision."],
		uncertainty: "The size and direction of a revision vary. Even later estimates remain subject to measurement limitations.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("Presentation: Current Employment Statistics", "U.S. Bureau of Labor Statistics Handbook of Methods", undefined, "https://www.bls.gov/opub/hom/ces/presentation.htm", "", "The handbook explains that preliminary reports are updated twice before the annual benchmark and gives details on benchmarking.", "technical_reference", "supports", checkedAt),
			researchSource("Why are there revisions to the jobs numbers?", "U.S. Bureau of Labor Statistics", 2013, "https://www.bls.gov/opub/btn/volume-2/revisions-to-jobs-numbers.htm", "", "The overview explains why some payroll records are unavailable by the first release and how later reports are incorporated.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-hiring-be-high-when-total-employment-barely-changes",
		title: "Can hiring be high when total employment barely changes?",
		bottomLine: "Yes. Hiring counts people added to payrolls. Net job growth measures the change in the total number of jobs, which also reflects people leaving payrolls. If hires and departures nearly balance, many people can start jobs while the total changes very little.",
		stableCore: [
			"A business can hire a replacement for someone who quits without increasing its headcount. The hire and the departure are separate events.",
			"In the U.S. Job Openings and Labor Turnover Survey, hires and separations measure flows over the month. The difference can estimate net change, but it need not match the separate monthly payroll survey exactly."
		],
		openQuestions: [
			"How much of the hiring in an industry coincides with workers leaving?",
			"Do different surveys show the same trend once their timing and definitions are considered?"
		],
		whatWouldChangeMinds: ["Compare hires and separations for the same period and group of employers, then compare with the reported net change."],
		misconceptions: ["A large number of hires is not the same as a large number of additional jobs."],
		editorSummary: "Hires and departures can both be large even when the total number of jobs barely changes.",
		population: "Establishment payrolls and U.S. statistics on hires and separations.",
		scope: "Distinguish gross flows of workers into and out of jobs from a net change in jobs.",
		excludedEvidence: ["Exclude job advertisements as a measure of completed hires and exact equality across different surveys."],
		uncertainty: "Published estimates can differ because surveys sample and count employment at different times and in different ways.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("JOLTS Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/jlt/jltfaq.htm", "", "BLS defines hires and separations and explains how their difference compares with payroll survey estimates.", "technical_reference", "supports", checkedAt),
			researchSource("Occupational Separations Methodology Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/emp/documentation/separations-faqs.htm", "", "The reference explains the distinction between replacement and growth and identifies hires minus separations as a proxy for net change.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-unsold-goods-count-in-gdp",
		title: "Can unsold goods count in GDP?",
		bottomLine: "Yes. GDP measures production during a period, not just sales during that period. If a business produces goods and puts them in stock, the increase in inventories can count in GDP. When the goods are sold later, drawing down inventory keeps the earlier production from being counted again.",
		stableCore: [
			"In U.S. national accounts, additions to inventories minus withdrawals are included as part of investment. Inventories can include finished goods and partly completed production.",
			"Accounting for withdrawals helps separate current production from the sale of goods made earlier. An increase in the book value of old stock due only to higher prices does not represent newly produced goods."
		],
		openQuestions: [
			"How much of a period's output change reflects final sales versus inventory accumulation?",
			"To what extent does an inventory increase reflect planned stockbuilding rather than slower sales?"
		],
		whatWouldChangeMinds: ["Compare the published inventory component with final sales and available volume measures for the same period."],
		misconceptions: ["Producing a good and later selling it does not count the same production twice."],
		editorSummary: "GDP can count unsold production through inventory investment and offsets it when previously produced goods are sold.",
		population: "Domestic production, final sales and private inventories in the U.S. national accounts.",
		scope: "Explain the timing of GDP recognition when goods are produced and sold in different periods.",
		excludedEvidence: ["Exclude business tax accounting and treat this as an explanation of aggregate accounting rather than individual revenue."],
		uncertainty: "The accounting principle is fixed, but estimates can change as agencies receive better data on physical quantities and prices.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("NIPA Handbook, Chapter 7: Change in Private Inventories", "U.S. Bureau of Economic Analysis", undefined, "https://www.bea.gov/resources/methodologies/nipa-handbook/pdf/chapter-07.pdf", "", "The chapter explains why current production is counted through stock additions and prior production is offset through withdrawals.", "technical_reference", "supports", checkedAt),
			researchSource("Change in private inventories", "U.S. Bureau of Economic Analysis", undefined, "https://www.bea.gov/help/glossary/change-private-inventories-cipi", "", "The glossary distinguishes the change in physical stock from changes in recorded inventory values due to price changes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-new-fixed-mortgage-rates-automatically-fall-when-the-fed-cuts-rates",
		title: "Do new fixed mortgage rates automatically fall when the Fed cuts rates?",
		bottomLine: "No. The Fed targets a short-term interest rate. Rates on new U.S. fixed mortgages are tied more closely to longer-term borrowing rates and mortgage market conditions. They can stay the same or rise after a Fed cut if those other factors move in the opposite direction.",
		stableCore: [
			"Longer-term interest rates reflect expectations about future rates and inflation. A move that investors already expected can be reflected in mortgage rates before the Fed announces it.",
			"The gap between mortgage rates and a benchmark such as the ten-year Treasury yield can also change. Investors weigh factors such as the chance that borrowers will repay or refinance early."
		],
		openQuestions: [
			"How much of a particular move in mortgage rates came from the Treasury yield and how much from the mortgage spread?",
			"How much of the news was already reflected in rate quotes before the announcement?"
		],
		whatWouldChangeMinds: ["Compare Treasury yields and mortgage rate quotes around several decisions, separating expected policy changes from surprises."],
		misconceptions: ["A Fed cut does not rewrite the interest rate on an existing fixed-rate loan."],
		editorSummary: "New fixed mortgage rates depend on long-term market rates and mortgage spreads, so they need not move with a Fed cut.",
		population: "Market rates on newly issued U.S. fixed-rate mortgages.",
		scope: "Explain the difference between the Fed's short-term policy rate and how longer-term fixed mortgage rates are priced.",
		excludedEvidence: ["Exclude forecasts, refinancing advice and rates on variable-rate mortgages or home equity lines."],
		uncertainty: "The size and direction of the mortgage-rate response depend on which expectations and spreads change at the same time.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("What Determines Mortgage Rates?", "Federal Reserve Bank of St. Louis", 2026, "https://www.stlouisfed.org/publications/page-one-economics/2026/oct/what-determines-mortgage-rates", "", "The guide distinguishes the policy rate from long-term yields and describes why mortgage rates may not fall after a cut.", "technical_reference", "supports", checkedAt),
			researchSource("What drives mortgage rates and their response to monetary policy changes", "Federal Reserve Bank of Dallas", 2026, "https://www.dallasfed.org/research/economics/2026/0507", "", "The analysis explains how the Treasury yield and mortgage spread can move differently and how prepayment and uncertainty influence the spread.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
