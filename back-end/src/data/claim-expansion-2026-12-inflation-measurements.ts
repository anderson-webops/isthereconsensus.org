import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:32:27.000Z";
const topicSlug = "economics-and-social-policy";

export const inflationMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-local-consumer-price-indexes-tell-you-which-city-costs-more",
		title: "Can local consumer price indexes tell you which city costs more?",
		bottomLine: "No. A local CPI tracks how prices have changed relative to that area’s own starting point. A city with the higher index may have had faster price growth while still being cheaper. To compare price levels across U.S. cities, use a measure designed for that purpose, such as the Bureau of Economic Analysis’s regional price parities.",
		stableCore: [
			"A common reference period does not mean cities started at the same price level.",
			"Regional price parities compare geographic price levels for a given year."
		],
		openQuestions: [
			"Is the question about price growth or a cross-city price comparison?",
			"Are the geographic areas and dates comparable?"
		],
		whatWouldChangeMinds: ["Use a same-year cross-area price measure to compare costs across cities."],
		misconceptions: ["A CPI of 200 in one city and 150 in another does not establish a price ratio between them."],
		editorSummary: "Use local CPI for changes over time and regional price parities for comparisons across places.",
		population: "U.S. metropolitan CPI and regional price measures.",
		scope: "Distinguish geographic price levels from local price growth.",
		excludedEvidence: ["Exclude using local index values as dollar costs or budget estimates."],
		uncertainty: "Metro boundaries and average spending patterns may differ from an individual’s needs.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Consumer Price Index: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/cpi/concepts.htm", "", "Explains why CPI index values cannot directly compare price levels across cities.", "technical_reference", "supports", checkedAt),
			researchSource("Regional Price Parities by State and Metro Area", "U.S. Bureau of Economic Analysis", undefined, "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area", "", "Defines regional price parities for geographic price-level comparisons.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-us-cpi-and-pce-inflation-disagree",
		title: "Why can U.S. CPI and PCE inflation disagree?",
		bottomLine: "They cover different spending and combine prices differently. The PCE measure includes some spending paid on people’s behalf, such as certain employer or government health payments. The CPI focuses on prices facing urban consumers, using a different mix of spending weights.",
		stableCore: [
			"Coverage, spending weights, formulas and other measurement details can all affect the difference.",
			"The gap is not a fixed adjustment that can be applied to every month."
		],
		openQuestions: [
			"Does the comparison use headline or core measures for both indexes?",
			"Which component or methodological difference contributed most in the period?"
		],
		whatWouldChangeMinds: ["Check the BEA’s reconciliation of the two indexes for the period."],
		misconceptions: ["Different readings do not imply that one of the series was miscalculated."],
		editorSummary: "CPI and PCE differ in scope, weighting and index construction.",
		population: "U.S. CPI-U and the PCE price index.",
		scope: "Explain sources of disagreement without ranking the indexes for all purposes.",
		excludedEvidence: ["Exclude treating the difference in one period as constant."],
		uncertainty: "Components and measurement effects contribute differently across periods.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("What Accounts for the Differences in the PCE Price Index and the Consumer Price Index?", "U.S. Bureau of Economic Analysis", undefined, "https://www.bea.gov/help/faq/555", "", "Groups CPI–PCE differences into formula, weights, scope and other effects.", "technical_reference", "supports", checkedAt),
			researchSource("Comparing the Consumer Price Index and the Personal Consumption Expenditures Price Index", "U.S. Bureau of Economic Analysis", 2007, "https://apps.bea.gov/scb/pdf/2007/11%20November/1107_cpipce.pdf", "", "Explains how the two series are reconciled and how their formulas differ.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-us-core-cpi-include-grocery-and-gasoline-prices",
		title: "Does U.S. core CPI include grocery and gasoline prices?",
		bottomLine: "No. Core CPI is the index for all items except food and energy, so it leaves out groceries and gasoline. Headline CPI includes them. Core is used to look for persistent changes that may be harder to see when food or energy prices swing sharply.",
		stableCore: [
			"The exclusion defines the core series; it does not change the headline index.",
			"Food or fuel changes can still pass through indirectly to items that core CPI includes."
		],
		openQuestions: [
			"Is the reported figure headline CPI or core CPI?",
			"Does the series measure CPI or another index with different category boundaries?"
		],
		whatWouldChangeMinds: ["Check the series definition and compare headline, core and relevant category changes for the same period."],
		misconceptions: ["Leaving a category out of core CPI does not mean its prices disappeared from official inflation data."],
		editorSummary: "Core CPI excludes food and energy; headline CPI retains them.",
		population: "U.S. all-items CPI and all-items CPI less food and energy.",
		scope: "Distinguish common headline and core CPI measures.",
		excludedEvidence: ["Exclude assuming different core indexes use identical food categories."],
		uncertainty: "Core inflation can still change quickly and is not guaranteed to forecast headline inflation.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Constructing Special Consumer Price Indexes and Their Percent Changes", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/constructing-special-cpis.htm", "", "Identifies all items less food and energy as a separately constructed CPI series.", "technical_reference", "supports", checkedAt),
			researchSource("Measuring Inflation: Headline, Core and ‘Supercore’ Services", "Federal Reserve Bank of St. Louis", 2024, "https://www.stlouisfed.org/on-the-economy/2024/may/measuring-inflation-headline-core-supercore-services", "", "Explains the purpose and limits of the common core measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-median-cpi-the-price-change-of-the-middle-item-on-a-shopping-list",
		title: "Is median CPI the price change of the middle item on a shopping list?",
		bottomLine: "No. The Cleveland Fed ranks CPI categories by their price changes and counts their spending weights. Median CPI takes the price change at the point where half the weight is on either side, rather than giving every listed category one vote.",
		stableCore: [
			"Which category supplies the median can change from month to month.",
			"Core CPI removes a fixed set of categories; median CPI finds the middle of the weighted distribution each period."
		],
		openQuestions: [
			"Are the categories ranked by their price change rather than by their prices?",
			"Does the published measure use a weighted median or a weighted trimmed mean?"
		],
		whatWouldChangeMinds: ["Check the published component weights and price changes to locate the median."],
		misconceptions: ["Median CPI is not an index of the median grocery price or the typical household’s shopping bill."],
		editorSummary: "Median CPI uses the midpoint of spending weight, not the midpoint of a raw category count.",
		population: "The Federal Reserve Bank of Cleveland’s median CPI.",
		scope: "Explain the weighted median of category inflation rates.",
		excludedEvidence: ["Exclude using the result as a full household cost measure."],
		uncertainty: "The result depends on how categories and weights are defined.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Median CPI", "Federal Reserve Bank of Cleveland", undefined, "https://www.clevelandfed.org/indicators-and-data/median-cpi", "", "Defines the median using expenditure weights and distinguishes the trimmed mean.", "technical_reference", "supports", checkedAt),
			researchSource("Measuring Inflation: Headline, Core and ‘Supercore’ Services", "Federal Reserve Bank of St. Louis", 2024, "https://www.stlouisfed.org/on-the-economy/2024/may/measuring-inflation-headline-core-supercore-services", "", "Distinguishes fixed exclusions from median and trimmed measures of inflation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-large-price-increase-in-a-small-cpi-category-drive-headline-inflation",
		title: "Does a large price increase in a small CPI category drive headline inflation?",
		bottomLine: "Not necessarily. The effect depends on both how much the price changed and how much weight the category has. A modest rise in a heavily weighted category can count for more than a sharp rise in a small category.",
		stableCore: [
			"Category weight reflects the expenditures represented by the index.",
			"A percentage change in one category is not its percentage-point contribution to headline inflation."
		],
		openQuestions: [
			"What share of the index does the category represent?",
			"How much of the headline change did the agency attribute to it?"
		],
		whatWouldChangeMinds: ["Use matched component weights and contributions for the period, where available."],
		misconceptions: ["The item with the largest price rise is not automatically the biggest driver of inflation."],
		editorSummary: "Read price changes together with their weights to assess influence on headline CPI.",
		population: "U.S. CPI categories and the all-items aggregation.",
		scope: "Explain why price movement and spending weight both matter.",
		excludedEvidence: ["Exclude computing exact contributions from rounded component changes alone."],
		uncertainty: "Weights vary by series and reference period.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Relative Importance and Weight Information for the Consumer Price Indexes", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/tables/relative-importance/", "", "Explains how spending weights combine component price changes into all-items CPI.", "technical_reference", "supports", checkedAt),
			researchSource("Constructing Special Consumer Price Indexes and Their Percent Changes", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/constructing-special-cpis.htm", "", "Shows how the weights enter CPI aggregates in practice.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-annual-average-inflation-the-same-as-december-to-december-inflation",
		title: "Is annual-average inflation the same as December-to-December inflation?",
		bottomLine: "No. Annual-average inflation compares the average price index for all twelve months of one year with the average for the previous year. December-to-December inflation compares only the two December values. A late-year jump can have a much larger effect on the December comparison.",
		stableCore: [
			"The annual average uses twelve index levels in each year, rather than one pair of monthly levels.",
			"A report can use either approach, so the dates and definition matter."
		],
		openQuestions: [
			"Does the table compare annual-average index levels or two year-end observations?",
			"Did large price moves occur early or late in the year?"
		],
		whatWouldChangeMinds: ["Compute the two measures from the same price index to see how timing changes the result."],
		misconceptions: ["Two different annual inflation figures can both be correct for the same price series."],
		editorSummary: "Annual-average and December-to-December inflation answer different timing questions.",
		population: "Annual summaries of U.S. CPI data.",
		scope: "Distinguish calendar-year averages from comparisons between year-end observations.",
		excludedEvidence: ["Exclude comparing unrelated price indexes or vintages as if only timing differed."],
		uncertainty: "The difference depends on the path of prices through both years.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Calculating Percent Changes", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/calculating-percent-changes.htm", "", "Provides the calculation for annual averages and for same-month year-over-year changes.", "technical_reference", "supports", checkedAt),
			researchSource("Consumer Price Index Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/questions-and-answers.htm", "", "Explains why annual-average inflation and December-to-December inflation can differ.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-you-add-monthly-inflation-rates-to-get-the-exact-yearly-rate",
		title: "Can you add monthly inflation rates to get the exact yearly rate?",
		bottomLine: "No. Each month’s rate applies to the price level left by the previous month. Two increases of 10% make prices 21% higher in total: a price of $100 rises to $110, then to $121. For the exact change over a span, compare the index at the beginning and end.",
		stableCore: [
			"Multiplying monthly price-change factors reproduces the endpoint change when the same series and full precision are used.",
			"Adding small changes may approximate a total, but rounding can introduce additional differences."
		],
		openQuestions: [
			"Do the monthly rates come from the same series?",
			"Are the underlying index values available instead of rounded rates?"
		],
		whatWouldChangeMinds: ["Compare the endpoint index values or compound the unrounded monthly factors."],
		misconceptions: ["A 10% increase followed by a 10% decrease does not return prices to the starting level."],
		editorSummary: "Changes in the price level compound across months.",
		population: "Successive percentage changes in a single price index.",
		scope: "Explain compounding and distinguish it from summation.",
		excludedEvidence: ["Exclude mixing adjusted and unadjusted rates or unmatched dates."],
		uncertainty: "Published rounded rates may not exactly reproduce the published total.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Calculating Percent Changes", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/calculating-percent-changes.htm", "", "States that summing monthly CPI changes does not yield the exact over-the-year change.", "technical_reference", "supports", checkedAt),
			researchSource("Math Calculations to Better Utilize CPI Data", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/cpi-math-calculations.pdf", "", "Shows how endpoint index values determine the percent change over any matched period.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-changing-the-cpi-reference-year-change-the-inflation-rate",
		title: "Does changing the CPI reference year change the inflation rate?",
		bottomLine: "No. If you only reset the reference period to 100, you multiply every index value by the same factor. The percentage change between two dates stays the same. That is different from updating the prices or weights used to build the index.",
		stableCore: [
			"The absolute change in index points can change after rebasing.",
			"Rounding may create small visible differences when percentages are calculated from published levels."
		],
		openQuestions: [
			"Did the publisher only rebase the index, or also revise its methods?",
			"Are both endpoints expressed on the same base?"
		],
		whatWouldChangeMinds: ["Compare percentage changes from consistently rebased data using enough precision."],
		misconceptions: ["A lower index number after rebasing does not indicate lower prices."],
		editorSummary: "Changing the reference period rescales index levels without changing inflation rates.",
		population: "Simple rebasing of an existing CPI series.",
		scope: "Distinguish a scale change from a methodological change.",
		excludedEvidence: ["Exclude treating a combined rebasing and methodology update as pure rescaling."],
		uncertainty: "Rounded data can obscure exact agreement between equivalent series.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Rebasing an Index", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/rebasing.htm", "", "Shows that rebasing places 100 at a different reference period without changing growth rates.", "technical_reference", "supports", checkedAt),
			researchSource("Calculating Percent Changes", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/factsheets/calculating-percent-changes.htm", "", "Explains the need to use a consistent base when calculating percent changes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-us-cpi-include-sales-taxes-and-income-taxes",
		title: "Does U.S. CPI include sales taxes and income taxes?",
		bottomLine: "It includes sales and excise taxes directly tied to purchases, but it excludes income taxes. CPI tracks the prices consumers pay for goods and services. Income taxes can change what a household has left to spend without changing the prices in the index.",
		stableCore: [
			"Some government charges for specific services are part of consumption prices.",
			"A change in a sales tax can affect CPI to the extent it changes the price paid for a measured item."
		],
		openQuestions: [
			"Is the charge paid as part of a specific purchase?",
			"Did the final purchase price change when the tax changed?"
		],
		whatWouldChangeMinds: ["Check how the agency defines the price for the item being tracked."],
		misconceptions: ["An increase in household tax bills does not always mean measurement of consumer prices will rise."],
		editorSummary: "CPI counts purchase-related taxes and excludes direct taxes on income.",
		population: "Taxes in the U.S. consumer price index.",
		scope: "Distinguish tax treatment by connection to the measured purchase.",
		excludedEvidence: ["Exclude calculating tax incidence or household disposable income from CPI alone."],
		uncertainty: "The effect of a particular sales-tax change also depends on the observed prices.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Consumer Price Index: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/cpi/concepts.htm", "", "Defines the consumer price sought and separates direct from indirect taxes.", "technical_reference", "supports", checkedAt),
			researchSource("Consumer Price Index Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/questions-and-answers.htm", "", "Explicitly lists sales and excise taxes as included and income taxes as excluded.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-unchanged-sticker-price-count-as-a-price-drop-in-cpi",
		title: "Can an unchanged sticker price count as a price drop in CPI?",
		bottomLine: "Yes. If a replacement product costs the same but has better features, the Bureau of Labor Statistics may estimate that the buyer is getting more for the same money. That can count as a fall in the quality-adjusted price. A loss of features can move the adjustment the other way.",
		stableCore: [
			"The adjustment tries to compare like with like when the old item is no longer available.",
			"One approach estimates the value of specific features from differences in observed prices across products."
		],
		openQuestions: [
			"Was there a replacement item with different features?",
			"Which adjustment method was appropriate for that item?"
		],
		whatWouldChangeMinds: ["Check the documented replacement and quality adjustment method rather than relying on sticker prices alone."],
		misconceptions: ["Quality adjustments can increase or decrease measured price change."],
		editorSummary: "CPI can record a change in price at constant quality even when the sticker price stays the same.",
		population: "Quality adjustments for replacement products in U.S. CPI samples.",
		scope: "Explain the concept using a feature change rather than a package-size change.",
		excludedEvidence: ["Exclude assuming every product replacement is adjusted with the same method."],
		uncertainty: "Estimates of feature value depend on available comparisons and model fit.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Quality Adjustment in the CPI", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/quality-adjustment/", "", "Describes adjustments for new product features and their possible directions.", "technical_reference", "supports", checkedAt),
			researchSource("Assessing and Improving the Accuracy of the CPI", "U.S. Bureau of Labor Statistics", 2024, "https://www.bls.gov/opub/mlr/2024/article/assessing-and-improving-the-accuracy-of-the-cpi.htm", "", "Explains how BLS estimates changes in quality when trying to isolate price movement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-us-producer-price-inflation-measure-the-prices-households-pay",
		title: "Does U.S. producer price inflation measure the prices households pay?",
		bottomLine: "No. The Producer Price Index tracks changes in prices received by domestic producers. The Consumer Price Index tracks prices paid by consumers. Differences in taxes, imports, and which purchasers and products are covered mean the two can move differently.",
		stableCore: [
			"Sales and excise taxes paid at purchase generally are not part of revenue received by a producer.",
			"A producer selling to a business can appear in a producer index even though the transaction is not a household purchase."
		],
		openQuestions: [
			"Is the producer series for a particular industry, product or stage of demand?",
			"Are producer prices being compared with prices for the same category of household purchases?"
		],
		whatWouldChangeMinds: ["Look at matching products and the chain from production to retail before drawing pass-through conclusions."],
		misconceptions: ["A change in PPI does not guarantee the same change in retail prices."],
		editorSummary: "PPI measures producer receipts; CPI measures the consumer purchase side.",
		population: "U.S. producer and consumer price indexes.",
		scope: "Distinguish the seller and buyer perspectives and statistical coverage.",
		excludedEvidence: ["Exclude treating all PPI changes as forecasts of CPI."],
		uncertainty: "The relationship depends on product mix, timing and markups.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Producer Price Index Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/ppi/faqs/questions-and-answers.htm", "", "Explains differences in who pays or receives the price, scope and taxes.", "technical_reference", "supports", checkedAt),
			researchSource("Consumer Price Index: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/cpi/concepts.htm", "", "Defines the price paid by consumers for CPI measurement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-us-chained-cpi-account-for-shifts-between-spending-categories",
		title: "Does U.S. chained CPI account for shifts between spending categories?",
		bottomLine: "Yes. The final chained CPI uses spending information from both sides of a price change. That gives it a way to reflect shifts between product categories, such as households buying less of a category that became relatively expensive. It does not assume that every household switches products.",
		stableCore: [
			"The regular CPI can reflect some substitutions within basic categories; the chained CPI uses a different method across categories.",
			"Final weights for chained CPI take time to gather, so early estimates can change."
		],
		openQuestions: [
			"Is the figure the initial or final chained CPI estimate?",
			"Is the spending shift within one basic category or between categories?"
		],
		whatWouldChangeMinds: ["Compare the same index series and release vintage before attributing a difference to substitution."],
		misconceptions: ["A shift in spending weights does not establish what every household bought."],
		editorSummary: "Final chained CPI reflects changes in spending across categories using later spending information.",
		population: "The U.S. chained CPI for urban consumers.",
		scope: "Explain how chained CPI handles cross-category changes and why vintages matter.",
		excludedEvidence: ["Exclude assuming chained CPI must be below CPI-U in every period."],
		uncertainty: "Spending data and approximation in preliminary estimates affect the result.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Frequently Asked Questions about the Chained Consumer Price Index", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/additional-resources/chained-cpi-questions-and-answers.htm", "", "Explains cross-category substitution and the steps from initial to final estimates.", "technical_reference", "supports", checkedAt),
			researchSource("Assessing and Improving the Accuracy of the CPI", "U.S. Bureau of Labor Statistics", 2024, "https://www.bls.gov/opub/mlr/2024/article/assessing-and-improving-the-accuracy-of-the-cpi.htm", "", "Compares how regular and chained CPI address substitution.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-cpi-spending-weight-tell-you-what-households-bought-this-month",
		title: "Does a CPI spending weight tell you what households bought this month?",
		bottomLine: "No. Regular CPI weights are built from earlier spending data. Published relative importance figures also reflect how component prices have moved since the weight reference period. Neither is a direct survey of what people bought in the current month.",
		stableCore: [
			"A category’s relative importance can rise because its price rose faster than other prices, even without an observed change in quantities.",
			"The weight reference period is distinct from the reference period used to set the index level to 100."
		],
		openQuestions: [
			"Is the figure a spending weight, its price-updated relative importance or a new spending survey?",
			"What dates were used to calculate it?"
		],
		whatWouldChangeMinds: ["Compare current spending survey data rather than inferring changes in shopping quantities from an index weight alone."],
		misconceptions: ["A rising relative importance is not by itself evidence that households buy more of the item."],
		editorSummary: "Regular CPI weights and price-updated relative importance are not live spending shares.",
		population: "U.S. regular CPI weights and published component relative importance.",
		scope: "Separate the weight data, reference periods and price updating.",
		excludedEvidence: ["Exclude treating published relative importance as a monthly quantity series."],
		uncertainty: "A lag in spending data can matter when households change purchases quickly.",
		searchDatabases: ["Official price index documentation from the Bureau of Labor Statistics, Bureau of Economic Analysis and Federal Reserve banks"],
		sources: [
			researchSource("Relative Importance and Weight Information for the Consumer Price Indexes", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/tables/relative-importance/", "", "Describes spending weights and distinguishes price-updated relative importance from current expenditures.", "technical_reference", "supports", checkedAt),
			researchSource("Frequently Asked Questions about the Chained Consumer Price Index", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cpi/additional-resources/chained-cpi-questions-and-answers.htm", "", "Contrasts regular CPI weights with changing monthly expenditures used in final chained CPI.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
