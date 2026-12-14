import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:16:06.000Z";

export const householdIndicatorsClaims = [
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "why-do-the-two-us-poverty-measures-give-different-rates",
		title: "Why do the two U.S. poverty measures give different rates?",
		bottomLine: "They count different resources and use different thresholds. The official measure compares pretax money income with a national threshold that varies by family size and composition. The Supplemental Poverty Measure also counts some benefits, subtracts some necessary costs and adjusts for geographic differences in housing costs.",
		stableCore: [
			"The supplemental measure includes resources such as food assistance and refundable tax credits. It also accounts for taxes and expenses such as medical out-of-pocket costs.",
			"The two measures do not always put a particular family on the same side of the poverty line."
		],
		openQuestions: [
			"Which benefits or expenses explain a difference for the population being discussed?",
			"Do the figures use the same year and the same revision of each series?"
		],
		whatWouldChangeMinds: ["Compare the two measures on the same population and use the published definitions to trace differences in resources and thresholds."],
		misconceptions: ["The difference between rates is not automatically the effect of one policy, because several definitions change together."],
		editorSummary: "U.S. poverty rates differ when measures use different definitions of household resources and needs.",
		population: "Official and supplemental U.S. Census Bureau poverty estimates.",
		scope: "Explain the construction of the two rates rather than compare a particular year's estimates.",
		excludedEvidence: ["Exclude individual eligibility determinations and claims that one measure answers every poverty question."],
		uncertainty: "Published estimates depend on survey data, definitions and subsequent revisions.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("How the Census Bureau Measures Poverty", "U.S. Census Bureau", undefined, "https://www.census.gov/topics/income-poverty/poverty/guidance/poverty-measures.html", "", "Defines the income and thresholds used for the official measure.", "technical_reference", "supports", checkedAt),
			researchSource("What's the Difference Between the Supplemental and Official Poverty Measures?", "U.S. Census Bureau", 2023, "https://www.census.gov/newsroom/blogs/random-samplings/2023/09/difference-supplemental-and-official-poverty-measures.html", "", "Compares the threshold, resource and population definitions of both measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "are-us-poverty-thresholds-and-poverty-guidelines-the-same",
		title: "Are U.S. poverty thresholds and poverty guidelines the same?",
		bottomLine: "No. The Census Bureau uses poverty thresholds to estimate how many people are in poverty. The U.S. Department of Health and Human Services publishes simpler guidelines used for some administrative purposes. A program's own rules determine how those guidelines apply.",
		stableCore: [
			"The statistical thresholds vary with family composition, including the ages of some household members.",
			"The guidelines simplify the statistical thresholds. A program may apply a multiple of its relevant guideline and define countable income separately."
		],
		openQuestions: [
			"Is the figure used in statistical reporting or program administration?",
			"Which year's definition and geographic coverage apply?"
		],
		whatWouldChangeMinds: ["Read the statistical series documentation and the separate published program rule before comparing figures."],
		misconceptions: ["The phrase federal poverty level can refer to different figures depending on context."],
		editorSummary: "Poverty thresholds support statistics; poverty guidelines serve some administrative uses.",
		population: "U.S. federal statistical thresholds and HHS poverty guidelines.",
		scope: "Distinguish the two published sets of figures and their uses.",
		excludedEvidence: ["Exclude advice about eligibility for a particular program or household."],
		uncertainty: "Programs differ in how they define family size, income and relevant thresholds.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Frequently Asked Questions Related to the Poverty Guidelines and Poverty", "U.S. Department of Health and Human Services", undefined, "https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines/frequently-asked-questions-related-poverty-guidelines-poverty", "", "Explains the statistical versus administrative distinction and the limitations of the phrase federal poverty level.", "technical_reference", "supports", checkedAt),
			researchSource("How the Census Bureau Measures Poverty", "U.S. Census Bureau", undefined, "https://www.census.gov/topics/income-poverty/poverty/guidance/poverty-measures.html", "", "Explains how the Census Bureau applies thresholds in poverty estimates.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "can-poverty-deepen-without-a-rise-in-the-poverty-rate",
		title: "Can poverty deepen without a rise in the poverty rate?",
		bottomLine: "Yes. The poverty rate counts people below a threshold. It stays the same if those same people fall further below it. A poverty-gap measure describes the size of those shortfalls.",
		stableCore: [
			"A person just below the line counts the same in the headcount as a person far below it.",
			"One common poverty-gap index averages proportional shortfalls across the whole population, counting those above the line as having no shortfall."
		],
		openQuestions: [
			"Which poverty line and definition of resources are being used?",
			"Is the gap averaged across everyone or only across those below the line?"
		],
		whatWouldChangeMinds: ["Report both the share below the line and the size of the shortfalls using a consistent definition over time."],
		misconceptions: ["An unchanged headcount does not establish that economic conditions among people in poverty stayed the same."],
		editorSummary: "The poverty rate measures how many fall below a line; the gap captures how far they fall below it.",
		population: "Statistical measures of poverty based on a defined income or consumption threshold.",
		scope: "Distinguish prevalence from depth.",
		excludedEvidence: ["Exclude estimates of material hardship not based on the same line or resource measure."],
		uncertainty: "Thresholds, definitions and data quality affect both the count and the measured gap.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Poverty gap at national poverty lines", "World Bank World Development Indicators", undefined, "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SI.POV.NAGP", "", "Defines the population-average poverty gap, including zero shortfalls for people above the line.", "technical_reference", "supports", checkedAt),
			researchSource("How does the U.S. Census Bureau define ratio of income to poverty?", "U.S. Census Bureau", undefined, "https://www.census.gov/help/topics/faq.how-does-the-us-census-bureau-define-ratio-of-income-to-poverty.html", "", "Explains how ratios to the U.S. poverty threshold distinguish different levels of shortfall.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "can-a-household-have-a-high-income-and-low-net-worth",
		title: "Can a household have a high income and low net worth?",
		bottomLine: "Yes. Income measures money coming in over a period. Net worth measures what the household owns minus what it owes at a point in time. A household can earn a lot this year and still have substantial debts and few assets.",
		stableCore: [
			"Assets can include cash, investments and a home. Debts such as mortgages and other loans reduce net worth.",
			"A household can also have substantial net worth but little current income or little cash immediately available to spend."
		],
		openQuestions: [
			"What assets and debts does the survey include?",
			"How much of the household's wealth is readily available rather than tied up in property or retirement accounts?"
		],
		whatWouldChangeMinds: ["Compare income across the same time period and calculate net worth from consistently valued assets and liabilities."],
		misconceptions: ["A high income rank does not establish an equally high wealth rank."],
		editorSummary: "Income measures a flow over time; net worth measures a balance after debts.",
		population: "Households and families measured in income and wealth surveys.",
		scope: "Explain the distinction between earnings or income and net worth.",
		excludedEvidence: ["Exclude recommendations about borrowing, investing or optimal savings."],
		uncertainty: "Survey definitions, asset valuations and reference dates can affect comparisons.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("The Wealth of Households: 2021", "U.S. Census Bureau", 2023, "https://www.census.gov/content/dam/Census/library/publications/2023/demo/p70br-183.pdf", "", "Defines household wealth as assets less debts and compares wealth across income groups.", "technical_reference", "supports", checkedAt),
			researchSource("Survey of Consumer Finances, 1989–2022", "Federal Reserve Board", undefined, "https://www.federalreserve.gov/econres/scf/dataviz/scf/chart/", "", "Reports separate income, asset, liability and net-worth measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "can-average-pay-rise-without-any-worker-getting-a-raise",
		title: "Can average pay rise without any worker getting a raise?",
		bottomLine: "Yes. If fewer people work in lower-paid jobs, the average among people still working can rise even if every remaining worker earns the same hourly wage as before.",
		stableCore: [
			"The change in a cross-sectional average reflects both individual wage changes and changes in who is counted or how many hours they work.",
			"A matched-worker series follows pay for the same people over time. A fixed-weight index can instead reduce the effect of shifts between broad job categories."
		],
		openQuestions: [
			"Did the mix of industries, jobs or hours change?",
			"Does the measure follow the same people or compare everyone working in each period?"
		],
		whatWouldChangeMinds: ["Compare the overall wage average with matched-worker changes and a fixed-weight compensation index."],
		misconceptions: ["An increase in average pay does not show that every worker, or even most workers, got a raise."],
		editorSummary: "The average wage can change when the mix of workers or hours changes.",
		population: "Aggregate hourly wages and measures designed to control for differences in who or what is counted.",
		scope: "Explain how changing composition can affect a wage headline.",
		excludedEvidence: ["Exclude claims about a specific labor-market event without checking the relevant series."],
		uncertainty: "Matched measures omit some workers, and broad job categories cannot control every change in composition.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Reweighting and Recoding in the ECI", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/eci/factsheets/eci-reweighting-and-recoding.htm", "", "Explains how fixed industry and occupation weights control for certain employment shifts.", "technical_reference", "supports", checkedAt),
			researchSource("Wage Growth Tracker", "Federal Reserve Bank of Atlanta", undefined, "https://www.atlantafed.org/research-and-data/data/wage-growth-tracker", "", "Describes how person-level matched wage changes are calculated and who is missing from that sample.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "does-the-same-income-buy-the-same-amount-in-different-us-cities",
		title: "Does the same income buy the same amount in different U.S. cities?",
		bottomLine: "Not necessarily. Housing, services and other goods can cost different amounts. A regional price index helps compare what the same income can buy across places in the same year.",
		stableCore: [
			"The U.S. Bureau of Economic Analysis compares local price levels with a national reference. A value of 110 means that the measured price level is 10% above that reference.",
			"A regional price comparison is not the same as a local inflation rate, which tracks how prices change over time."
		],
		openQuestions: [
			"Does the household's spending resemble the basket behind the regional index?",
			"How much of the overall price difference comes from housing?"
		],
		whatWouldChangeMinds: ["Compare incomes using price levels for the same year and geography, then check major expenses separately."],
		misconceptions: ["A single regional adjustment cannot tell every household exactly how its expenses would change after moving."],
		editorSummary: "The same dollar income can have different buying power in different regions.",
		population: "Regional price levels and income comparisons within the United States.",
		scope: "Explain purchasing-power adjustments across places.",
		excludedEvidence: ["Exclude personal moving advice and forecasts of individual living costs."],
		uncertainty: "Regional averages conceal variation within cities and across household spending patterns.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Regional Price Parities by State and Metro Area", "U.S. Bureau of Economic Analysis", undefined, "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area", "", "Defines regional price parities relative to the national level for a specific year.", "technical_reference", "supports", checkedAt),
			researchSource("Technical Notes on Regional Price Parities and Implicit Regional Price Deflators", "U.S. Bureau of Economic Analysis", undefined, "https://www.bea.gov/news/technical-notes-regional-price-parities-and-implicit-regional-price-deflators", "", "Shows how to adjust nominal income by regional price levels for geographic comparison.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "why-is-a-house-purchase-price-not-used-as-us-cpi-shelter-cost",
		title: "Why isn't a house's purchase price used as U.S. CPI shelter cost?",
		bottomLine: "The U.S. Consumer Price Index tracks the cost of the shelter you use, rather than the price of buying a house as an asset. For owner-occupied homes it estimates how the rental value of comparable shelter changes.",
		stableCore: [
			"Owners' equivalent rent is a way to price the shelter service an owner gets by living in the home.",
			"The index uses observed rents, with weights and adjustments, to estimate that price change. Home sale prices and a buyer's mortgage costs answer different questions."
		],
		openQuestions: [
			"Is the question about inflation in shelter services or the affordability of purchasing a home?",
			"What is the weight of the shelter component in the index being discussed?"
		],
		whatWouldChangeMinds: ["Compare the methods and units of the rental-equivalence series and a home-price or affordability series."],
		misconceptions: ["Not counting a home sale directly does not mean the CPI leaves out owner-occupied housing."],
		editorSummary: "Rental equivalence treats shelter as something consumed and the house purchase as an asset transaction.",
		population: "Owner-occupied primary housing in the U.S. CPI.",
		scope: "Explain the distinction between shelter services and acquiring a house.",
		excludedEvidence: ["Exclude claims about the best index for a particular buyer and CPI methods in other countries."],
		uncertainty: "Rental equivalence is an index estimate and may not match an owner's cash expenses.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Treatment of Owner-Occupied Housing in the CPI", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/additional-resources/treatment-owner-occupied-housing.htm", "", "Explains why the CPI uses rental equivalence to measure owner-occupied shelter services.", "technical_reference", "supports", checkedAt),
			researchSource("Measuring Price Change in the CPI: Rent and Rental Equivalence", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/owners-equivalent-rent-and-rent.htm", "", "Describes the survey and how it measures rent and rental equivalence.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "can-a-raise-leave-you-with-less-buying-power",
		title: "Can a raise leave you with less buying power?",
		bottomLine: "Yes. If your pay goes up 3% and prices go up 5% over the same period, your pay buys about 2% less of the basket used to measure those prices.",
		stableCore: [
			"Nominal pay is the dollar amount. Real pay divides that amount by a price index relative to a base period.",
			"The exact change compares ratios: 1.03 divided by 1.05 is approximately 0.981. Subtracting inflation from the wage growth rate is a close approximation for small changes."
		],
		openQuestions: [
			"Which price index is appropriate for the pay and population in question?",
			"Are hourly pay, weekly earnings and take-home income being kept separate?"
		],
		whatWouldChangeMinds: ["Compare nominal pay and the chosen price index over identical start and end dates."],
		misconceptions: ["A positive pay change in dollars does not establish a gain in purchasing power."],
		editorSummary: "Real pay rises only when nominal pay grows faster than the price index used to adjust it.",
		population: "Pay and consumer prices compared over the same period.",
		scope: "Explain nominal versus real pay with a hypothetical calculation.",
		excludedEvidence: ["Exclude financial advice and claims about one person's exact cost of living."],
		uncertainty: "A general price index approximates buying power for a basket that may differ from a particular household's purchases.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Income and the Consumer Price Index (CPI)", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/income.htm", "", "Defines real and nominal income and gives the price-index adjustment formula.", "technical_reference", "supports", checkedAt),
			researchSource("Real Earnings Technical Note", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/news.release/realer.tn.htm", "", "Explains the use of consumer price indexes to convert U.S. earnings measures to constant dollars.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consensus-foundations",
		slug: "can-two-places-with-the-same-gini-have-different-income-distributions",
		title: "Can two places with the same Gini score have different income distributions?",
		bottomLine: "Yes. The Gini score summarizes inequality in one number. Two places can have the same score even if lower-paid households receive different shares of income or the highest-paid households take different shares.",
		stableCore: [
			"The score is based on the gap between equality and a curve showing how total income is shared across the population, ordered from lowest to highest income.",
			"If everyone's income doubles, the shares remain the same and the Gini stays the same. The score describes relative inequality, not the amount of income available."
		],
		openQuestions: [
			"Do the two scores use the same income definition, population and survey method?",
			"What do the bottom and top income shares show that the single score leaves out?"
		],
		whatWouldChangeMinds: ["Inspect the full distribution and compare income shares and levels alongside the Gini score."],
		misconceptions: ["Equal Gini scores do not mean equal poverty rates, equal living standards or identical income shares."],
		editorSummary: "Different income distributions can yield the same inequality summary.",
		population: "Gini coefficients computed on distributions of income.",
		scope: "Explain what a one-number measure can and cannot convey.",
		excludedEvidence: ["Exclude comparisons that mix income, wealth and consumption Gini estimates."],
		uncertainty: "Survey methods and treatment of taxes, transfers and household size affect comparisons.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Gini Index", "World Bank DataBank", undefined, "https://databank.worldbank.org/metadataglossary/gender-statistics/series/SI.POV.GINI", "", "Explicitly notes that different Lorenz curves can yield the same Gini value.", "technical_reference", "supports", checkedAt),
			researchSource("Income Inequality", "Organisation for Economic Co-operation and Development", undefined, "https://www.oecd.org/en/data/indicators/income-inequality.html", "", "Defines the income-distribution measure and identifies which income concept it uses.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "economics-and-social-policy",
		slug: "why-can-rents-for-new-tenants-move-differently-from-cpi-rent",
		title: "Why can new-tenant rents move differently from CPI rent?",
		bottomLine: "New-tenant measures track rents that people pay when they move in. U.S. CPI rent also tracks continuing rentals, including leases whose rents have not changed. A change in new lease prices can therefore appear gradually in the broader index.",
		stableCore: [
			"A measure of rents actually paid by new tenants is also different from a measure based on prices advertised in listings.",
			"The CPI rent component is designed to reflect changes across tenants generally, while a new-tenant index answers a question about households entering a lease."
		],
		openQuestions: [
			"Does the series track advertised prices, new-tenant payments or all rents?",
			"Are the measures covering comparable homes, dates and locations?"
		],
		whatWouldChangeMinds: ["Compare new-tenant and all-tenant rents from the same survey to separate coverage differences from data-source differences."],
		misconceptions: ["Two rent indexes can disagree without either one making an error, because they may measure different groups."],
		editorSummary: "New-tenant and all-tenant indexes describe different portions of the rental market.",
		population: "U.S. rental-price indexes for new and continuing tenants.",
		scope: "Explain differences in coverage and timing.",
		excludedEvidence: ["Exclude a prediction about next month's rent index or a particular lease."],
		uncertainty: "The lag and size of the difference depend on market conditions, turnover and index methodology.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("New Tenant Rent Index", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/pir/new-tenant-rent.htm", "", "Defines the research new-tenant index and confirms the official CPI rent component includes new and continuing rents.", "technical_reference", "supports", checkedAt),
			researchSource("Disentangling Rent Index Differences: Data, Methods, and Scope", "American Economic Review: Insights", 2024, "https://doi.org/10.1257/aeri.20220685", "10.1257/aeri.20220685", "Compares rent indexes constructed from the same underlying survey to examine the effect of covering new tenants versus all tenants.", "landmark_study", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consensus-foundations",
		slug: "does-an-acs-five-year-estimate-describe-the-last-year",
		title: "Does an ACS five-year estimate describe the last year?",
		bottomLine: "No. A five-year American Community Survey estimate describes the whole period. An estimate labeled 2020–2024 uses survey data from all five years, so it is not a snapshot of 2024.",
		stableCore: [
			"Pooling five years increases the sample used to estimate characteristics of small places, at the cost of showing less current information.",
			"Two five-year releases one year apart share four years of observations. Their difference should not be read as the change between their last two years."
		],
		openQuestions: [
			"Is the goal to describe a small place or measure the latest annual change?",
			"Are the periods and survey definitions comparable, and what are the margins of error?"
		],
		whatWouldChangeMinds: ["Check the release period and compare like with like, using nonoverlapping multiyear releases where possible."],
		misconceptions: ["A five-year ACS release is not simply the arithmetic mean of five published one-year estimates."],
		editorSummary: "Five-year ACS estimates summarize pooled data over a period rather than a single year.",
		population: "American Community Survey one-year and five-year estimates.",
		scope: "Explain period estimates, precision and overlapping years.",
		excludedEvidence: ["Exclude using the ACS as an exact count of a population."],
		uncertainty: "Actual precision depends on the estimate and its published margin of error.",
		searchDatabases: ["Official statistical methodology and economic research"],
		sources: [
			researchSource("Using 1-Year or 5-Year American Community Survey Data", "U.S. Census Bureau", undefined, "https://www.census.gov/programs-surveys/acs/guidance/estimates.html", "", "Explains the tradeoff between timeliness and sample size in one-year and five-year ACS products.", "technical_reference", "supports", checkedAt),
			researchSource("General Guidelines for Using the American Community Survey", "U.S. Census Bureau", undefined, "https://www.census.gov/help/topics/faq.what-are-some-general-guidelines-for-using-the-acs.html", "", "Warns against treating multiyear estimates as their last year and recommends comparisons across nonoverlapping periods.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
