import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:13:30.000Z";
const topicSlug = "economics-and-social-policy";

export const housingStatisticsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-housing-permits-count-homes-that-are-already-built",
		title: "Do housing permits count homes that are already built?",
		bottomLine: "No. A permit records authorization to build. A housing start records the beginning of construction under the survey definition, and a completion records a later milestone. Some permitted homes never start, and some areas do not require permits.",
		stableCore: [
			"A large apartment building can contribute many housing units to the permit count even though it is one building.",
			"Permits, starts and completions in one month can refer to projects authorized at different times."
		],
		openQuestions: [
			"Is the number counting housing units or construction permits as documents?",
			"Is the release describing authorizations, starts or completions?"
		],
		whatWouldChangeMinds: ["Check each stage in the same survey and follow a cohort through construction when the question is how many units were finished."],
		misconceptions: ["More authorized units do not mean the same number became available that month."],
		editorSummary: "Housing permits measure one stage of the building pipeline.",
		population: "U.S. privately owned new residential construction statistics.",
		scope: "Distinguish permit authorization, starts and completions.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Lags, cancellations and local permit coverage affect the relationship between series.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("Survey of Construction: Definitions", "U.S. Census Bureau", undefined, "https://www.census.gov/construction/soc/definitions.html", "", "Defines authorized units, starts and completions and distinguishes construction stages.", "technical_reference", "supports", checkedAt),
			researchSource("New Residential Construction: Relationship Between Permits, Starts, and Completions", "U.S. Census Bureau", undefined, "https://www.census.gov/construction/pdf/nrc_relationships.pdf", "", "Explains permit coverage, abandonment and the relationship between reported stages.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-us-new-home-sales-figures-only-count-closed-transactions",
		title: "Do U.S. new-home sales figures only count closed transactions?",
		bottomLine: "No. The U.S. Census Bureau counts a new single-family house as sold when a sales contract is signed or a deposit is accepted. That can happen before construction is complete or the transaction closes.",
		stableCore: [
			"The survey records whether the home was not started, under construction or completed at the time of sale.",
			"A recorded sale is not removed merely because the original transaction fails to close; the survey does not follow it through closing."
		],
		openQuestions: [
			"Is the source the Census new-home sales series or a database of closings?",
			"What stage of construction was recorded at the time of the agreement?"
		],
		whatWouldChangeMinds: ["Compare the event definitions and dates before reconciling Census sales with recorded deeds or closings."],
		misconceptions: ["A home counted as sold is not necessarily already occupied or complete."],
		editorSummary: "Census new-home sales record a contract or accepted deposit rather than closing.",
		population: "U.S. Census Bureau new single-family home sales.",
		scope: "Explain the reporting event and separate it from construction or settlement.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "The definition applies to this survey and may differ from other sales datasets.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("Survey of Construction: Definitions", "U.S. Census Bureau", undefined, "https://www.census.gov/construction/soc/definitions.html", "", "Defines a sale by the contract or deposit and explains that the survey does not follow closing.", "technical_reference", "supports", checkedAt),
			researchSource("Economic Indicators", "U.S. Census Bureau", undefined, "https://www.census.gov/economic-indicators/", "", "Identifies the Census new-home sales indicator and describes its coverage.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-six-months-of-housing-supply-predict-that-the-market-will-run-out-in-six-months",
		title: "Does six months of housing supply predict that the market will run out in six months?",
		bottomLine: "No. It compares homes currently for sale with the current selling pace. If 600 homes are available and 100 sell per month, that is six months of supply at that pace. It is not a forecast of future sales or listings.",
		stableCore: [
			"Months of supply can rise because more homes are listed or because sales slow.",
			"The new-home measure has a specific inventory scope. An existing-home series can refer to a different stock of homes."
		],
		openQuestions: [
			"Which types of listings are in the inventory?",
			"Are inventory and sales using compatible timing and adjustment conventions?"
		],
		whatWouldChangeMinds: ["Calculate the ratio from the stated inventory and monthly sales pace and inspect the underlying series separately."],
		misconceptions: ["The ratio is not the typical time an individual home spends on the market."],
		editorSummary: "Months of supply describes inventory relative to the sales rate.",
		population: "Housing inventory and sales statistics.",
		scope: "Distinguish a stock-to-flow measure from a prediction or listing duration.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Reported ratios can change quickly as both inputs move.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("New Residential Sales Release: Frequently Asked Questions", "U.S. Census Bureau", undefined, "https://www.census.gov/construction/pdf/nrs_release_faqs.pdf", "", "Defines months of supply as existing inventory divided by the current sales pace under a no-additions assumption.", "technical_reference", "supports", checkedAt),
			researchSource("Survey of Construction: Definitions", "U.S. Census Bureau", undefined, "https://www.census.gov/construction/soc/definitions.html", "", "Defines the for-sale inventory and the timing of new-home sales records.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-median-sale-price-rise-without-a-typical-home-becoming-more-valuable",
		title: "Can the median sale price rise without a typical home becoming more valuable?",
		bottomLine: "Yes. The median sale price is the middle price among homes that sold. If a larger share of sales come from expensive neighborhoods or larger houses, the median can rise even if comparable homes did not become more expensive.",
		stableCore: [
			"A repeat-sales index estimates price changes using transactions for the same properties over time to help reduce differences in the mix of homes sold.",
			"Repeat-sales measures have their own limits: they cover particular transactions and may not fully account for renovations or other property changes."
		],
		openQuestions: [
			"Did the types or locations of homes sold change between periods?",
			"Is there a comparable price index for the same area and property group?"
		],
		whatWouldChangeMinds: ["Check transaction composition and compare the median with a repeat-sales or other quality-adjusted index."],
		misconceptions: ["A higher median transaction price does not show that every property appreciated."],
		editorSummary: "Sales mix can move a median independently of comparable-home prices.",
		population: "Residential sale-price summaries and home price indexes.",
		scope: "Distinguish a transaction median from an index that seeks to hold quality more constant.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Small samples, market coverage and property changes can affect index comparisons.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("FHFA House Price Index: Frequently Asked Questions", "Federal Housing Finance Agency", undefined, "https://www.fhfa.gov/faqs/hpi", "", "Explains the difference between a weighted repeat-sales index and a median sale price.", "technical_reference", "supports", checkedAt),
			researchSource("House Price Indexes: Technical Description", "Federal Housing Finance Agency", undefined, "https://www.fhfa.gov/research/papers/house-price-indexes-hpi-technical-description", "", "Describes how repeated property transactions are used to estimate price movements.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-new-lease-rents-fall-while-the-official-rent-index-is-still-rising",
		title: "Can new-lease rents fall while the official rent index is still rising?",
		bottomLine: "Yes. New-tenant rents describe the price faced by renters moving into a unit. The official U.S. Consumer Price Index rent series also covers existing leases and renewals. Those rents can reflect increases agreed to earlier and move on a different schedule.",
		stableCore: [
			"Rents for all tenants can change more slowly than rents being set for new occupants.",
			"The BLS new-tenant research index uses observed rents from its housing survey. It is not identical to an index of advertised asking rents."
		],
		openQuestions: [
			"Does the source track advertised, newly agreed or ongoing rents?",
			"Are the areas, dates and types of units comparable?"
		],
		whatWouldChangeMinds: ["Compare the official rent series with new-tenant figures over multiple periods and document their different coverage."],
		misconceptions: ["Two rent indexes moving in opposite directions do not necessarily contradict each other."],
		editorSummary: "New-lease and all-tenant measures track different parts of the rental market.",
		population: "U.S. official and research rent indexes.",
		scope: "Separate rents for recently moved tenants from rent changes across the occupied stock.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Different sample sizes, timing and revision practices can affect short-term readings.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("New Tenant Rent Index", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/pir/new-tenant-rent.htm", "", "Defines the new-tenant index and contrasts it with the official measure covering all rents.", "technical_reference", "supports", checkedAt),
			researchSource("Measuring Price Change in the CPI: Rent and Rental Equivalence", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/owners-equivalent-rent-and-rent.htm", "", "Describes the housing survey and how rents are measured through time.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-owners-equivalent-rent-measure-mortgage-payments-or-home-sale-prices",
		title: "Does owners’ equivalent rent measure mortgage payments or home sale prices?",
		bottomLine: "Neither. The U.S. Consumer Price Index uses it to estimate changes in what it would cost to rent comparable shelter. Mortgage principal and the price paid to acquire the home are not direct inputs to the monthly price change in this measure.",
		stableCore: [
			"The Bureau of Labor Statistics estimates changes from rent observations rather than tracking house-sale prices.",
			"The measure represents the cost of the shelter service provided by owning a home, not the homeowner's full monthly cash expenses."
		],
		openQuestions: [
			"Is the question about shelter inflation, the home as an asset or a household's payment?",
			"Does the figure come from a rental, sale-price or mortgage-cost series?"
		],
		whatWouldChangeMinds: ["Use a series designed for the quantity being compared and check how it treats owner-occupied units."],
		misconceptions: ["A homeowner's unchanged mortgage does not imply that the shelter index cannot rise."],
		editorSummary: "Owners’ equivalent rent tracks an imputed shelter price rather than a transaction or mortgage payment.",
		population: "The owner-occupied housing component of the U.S. Consumer Price Index.",
		scope: "Explain the statistical concept without assessing a household's mortgage costs.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Rental observations and housing weights may differ from one owner's home or location.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("Measuring Price Change in the CPI: Rent and Rental Equivalence", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/owners-equivalent-rent-and-rent.htm", "", "Defines rental equivalence and describes the use of rental data rather than owner-occupied prices.", "technical_reference", "supports", checkedAt),
			researchSource("Treatment of Owner-Occupied Housing in the CPI", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/additional-resources/treatment-owner-occupied-housing.htm", "", "Explains why the CPI distinguishes shelter services from purchases of owner-occupied homes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-rental-vacancy-rate-count-every-empty-home",
		title: "Does the rental vacancy rate count every empty home?",
		bottomLine: "No. It describes the share of the relevant rental inventory that is vacant and offered for rent. A seasonal property, a unit offered only for sale or another unit held off the market is not a vacant rental offering.",
		stableCore: [
			"The Census Bureau separates vacant units into categories such as for rent, for sale, seasonal, and rented or sold but not yet occupied.",
			"A place can have many empty homes without having many units offered to prospective renters."
		],
		openQuestions: [
			"Is the statistic about rental vacancies or all vacant housing units?",
			"Which vacancy categories are included in its numerator and inventory denominator?"
		],
		whatWouldChangeMinds: ["Check the published formula and review each vacancy category separately."],
		misconceptions: ["An empty unit is not automatically part of the rental market."],
		editorSummary: "Rental vacancy measures available rentals rather than all vacant properties.",
		population: "U.S. Census Housing Vacancy Survey statistics.",
		scope: "Distinguish rental availability from general housing vacancy.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Sampling precision and differences between vacant-unit categories matter for local comparisons.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("Housing Vacancies and Homeownership: Definitions", "U.S. Census Bureau", undefined, "https://www.census.gov/housing/hvs/definitions.html", "", "Defines the relevant vacant categories and the rental inventory used for the rate.", "technical_reference", "supports", checkedAt),
			researchSource("Housing Vacancies and Homeownership: Frequently Asked Questions", "U.S. Census Bureau", undefined, "https://www.census.gov/housing/hvs/data/faq.html", "", "Explains that seasonal and other vacant units are excluded from the rental vacancy-rate formula.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-gross-rent-the-same-as-the-amount-on-the-lease",
		title: "Is gross rent the same as the amount on the lease?",
		bottomLine: "Not always. In the American Community Survey, gross rent adds estimated costs for utilities and fuels that the renter pays separately to the contract rent. If those expenses are already included or not paid separately, there may be little or no difference.",
		stableCore: [
			"Gross rent makes units easier to compare when one lease includes utilities and another requires separate payments.",
			"A listing or private rent index may use a different definition and omit these costs."
		],
		openQuestions: [
			"Which costs are included in the lease payment already?",
			"Is the figure from an ACS gross-rent table or a contract-rent measure?"
		],
		whatWouldChangeMinds: ["Compare separately paid utilities and the survey definition before treating the two figures as interchangeable."],
		misconceptions: ["Gross rent does not mean the landlord collected the whole amount."],
		editorSummary: "Gross rent measures rent plus specified renter-paid utility and fuel costs.",
		population: "U.S. American Community Survey housing rent data.",
		scope: "Distinguish lease amounts from defined gross rental costs.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Utility payments are estimated and may vary over time or among otherwise similar units.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("Measuring Housing Affordability", "U.S. Census Bureau", 2024, "https://www2.census.gov/about/training-workshops/2024/2024-08-08-housing-presentation.pdf", "", "Lists which housing costs are included in the ACS gross-rent measure.", "technical_reference", "supports", checkedAt),
			researchSource("Change to Monthly Contract Rent Estimates", "U.S. Census Bureau", 2025, "https://www.census.gov/programs-surveys/acs/technical-documentation/user-notes/2025-06.html", "", "Describes gross rent as contract rent plus estimated utility and fuel costs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-homeownership-rate-count-the-share-of-people-who-hold-a-deed",
		title: "Does the homeownership rate count the share of people who hold a deed?",
		bottomLine: "No. The standard U.S. measure is the share of occupied housing units that are owner-occupied. A child living with a parent who owns the home does not add another homeowner to the count. Vacant units are outside the denominator.",
		stableCore: [
			"A home can be owner-occupied whether the owner has a mortgage or owns it outright.",
			"The rate is sensitive to changes in the number of renter households, not just the number of owner-occupied homes."
		],
		openQuestions: [
			"Is the rate expressed per housing unit, household or person?",
			"How did the numerator and number of occupied units each change?"
		],
		whatWouldChangeMinds: ["Check the tenure table and use person-level data if the question is about owners as individuals."],
		misconceptions: ["A homeownership rate is not the fraction of residents whose names appear on deeds."],
		editorSummary: "U.S. homeownership statistics use occupied housing units as their denominator.",
		population: "Housing tenure statistics for occupied units.",
		scope: "Separate household or occupied-unit ownership from person counts and legal title records.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Group quarters and vacant units have different treatment from occupied housing units.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("Housing Vacancies and Homeownership: Definitions", "U.S. Census Bureau", undefined, "https://www.census.gov/housing/hvs/definitions.html", "", "Defines owner occupancy and measures the homeownership rate against occupied housing units.", "technical_reference", "supports", checkedAt),
			researchSource("Housing Topics", "U.S. Census Bureau", undefined, "https://www.census.gov/topics/housing/guidance/topics.html", "", "Distinguishes housing inventory, occupancy status and tenure statistics.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-spending-30-percent-of-income-on-housing-mean-the-same-burden-for-everyone",
		title: "Does spending 30% of income on housing mean the same burden for everyone?",
		bottomLine: "No. Thirty percent is a common benchmark for summarizing housing costs relative to income. Two households spending the same share can have very different amounts left for food, transport and other needs.",
		stableCore: [
			"The calculation depends on which housing costs and income are included. For renters, an ACS gross-rent measure includes specified utilities and fuels paid separately.",
			"A ratio describes how much of income housing absorbs. A residual-income measure asks how much is left after housing costs."
		],
		openQuestions: [
			"Does the comparison include the same housing costs and income definition for both households?",
			"How much remains after housing, and what other costs does the household face?"
		],
		whatWouldChangeMinds: ["Compare the housing shares alongside actual income left after housing and other basic expenses."],
		misconceptions: ["A common reporting benchmark is not a personalized affordability threshold."],
		editorSummary: "Equal housing cost shares do not imply equal financial room for other spending.",
		population: "Household housing affordability statistics.",
		scope: "Distinguish a population benchmark from a household's remaining resources.",
		excludedEvidence: ["Exclude inferring property-specific prices, personal affordability or policy effects from a single published statistic."],
		uncertainty: "Income volatility, household size and nonhousing costs can change the interpretation.",
		searchDatabases: ["U.S. government housing series documentation, index methodology and survey definitions"],
		sources: [
			researchSource("Measuring Housing Affordability", "U.S. Census Bureau", 2024, "https://www2.census.gov/about/training-workshops/2024/2024-08-08-housing-presentation.pdf", "", "Explains the Census Bureau's housing affordability calculations and cost definitions.", "technical_reference", "supports", checkedAt),
			researchSource("More Than 19 Million Renters Burdened by Housing Costs", "U.S. Census Bureau", 2022, "https://www.census.gov/newsroom/press-releases/2022/renters-burdened-by-housing-costs.html", "", "Describes the common reporting threshold and how it is used to classify households.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
