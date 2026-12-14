import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:09:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function priceComparisonEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["World Bank, Eurostat, OECD and BIS price and currency comparison methods"],
		excludedEvidence: ["Exclude exchange-rate forecasts, individual price guarantees and comparisons that mix incompatible measures."]
	}, checkedAt);
}

export const internationalPriceClaims = [
	priceComparisonEntry({
		slug: "can-you-exchange-an-international-dollar-like-a-us-dollar",
		title: "Can you exchange an international dollar like a U.S. dollar?",
		bottomLine: "No. An international dollar is a statistical unit used to compare what money buys. For the relevant expenditure measure, it is scaled to the purchasing power of a U.S. dollar in the United States. An exchange office instead uses a market rate and may charge a fee.",
		stableCore: ["International dollars are produced by a purchasing-power conversion.", "They are not a separate currency that can be held or exchanged."],
		openQuestions: ["Is the table using international dollars or market-converted U.S. dollars?", "What expenditure measure and reference year define the unit?"],
		whatWouldChangeMinds: ["Check the unit and conversion factor in the source table."],
		misconceptions: ["An international-dollar GDP figure does not represent spendable U.S. dollars."],
		editorSummary: "International dollars are produced by a purchasing-power conversion.",
		population: "Cross-country figures expressed in international dollars.",
		scope: "Statistical comparison unit versus currency for transactions.",
		uncertainty: "Purchasing-power equivalence is for an aggregate, not each individual item.",
		sources: [
			reference("International Comparison Program: Frequently Asked Questions", "World Bank", "https://www.worldbank.org/en/programs/icp/faq", "Explains how purchasing power conversions and price level indexes should be interpreted."),
			reference("ICP 2021: Concepts and Definitions", "World Bank", "https://www.worldbank.org/en/brief/2021/04/30/icp2021-concepts-definitions", "Defines the comparison units and illustrates price level ratios against a shared base.")
		]
	}),
	priceComparisonEntry({
		slug: "why-can-country-gdp-rankings-change-after-a-purchasing-power-adjustment",
		title: "Why can country GDP rankings change after a purchasing-power adjustment?",
		bottomLine: "GDP converted at market rates shows the dollar value at those rates. GDP converted at purchasing power parities adjusts for differences in domestic prices. Where services and other local purchases cost less after market conversion, the adjustment can make the country's output look larger in volume terms and change its rank.",
		stableCore: ["Market and purchasing-power conversions use different factors.", "GDP rankings depend on which comparison is being made."],
		openQuestions: ["Are both rankings for the same year and group of economies?", "Is the comparison for total GDP or GDP per person?"],
		whatWouldChangeMinds: ["Rank the same set of economies with the two conversion methods and consistent source data."],
		misconceptions: ["A different rank is not automatically a mistake or a revision to recorded production."],
		editorSummary: "Market and purchasing-power conversions use different factors.",
		population: "GDP comparisons across economies.",
		scope: "Why a value ranking and a volume-oriented ranking may differ.",
		uncertainty: "Small gaps in rankings can be sensitive to estimates or revisions.",
		sources: [
			reference("Purchasing Power Parities", "OECD", "https://www.oecd.org/en/data/datasets/purchasing-power-parities.html", "Describes why GDP and components are adjusted to compare spending volumes across countries."),
			reference("ICP 2017 Frequently Asked Questions", "World Bank", "https://www.worldbank.org/en/brief/2020/05/19/faq", "Explains how domestic price levels can produce differences from market-rate GDP comparisons.")
		]
	}),
	priceComparisonEntry({
		slug: "does-a-price-level-index-of-120-mean-inflation-was-20-percent",
		title: "Does a price level index of 120 mean inflation was 20%?",
		bottomLine: "No. In a cross-country comparison with a reference economy set to 100, an index of 120 means the compared basket costs about 20% more than in that reference economy after market conversion. Inflation instead describes how prices changed over time. You need both the index's reference and its scope to interpret the number.",
		stableCore: ["A comparative price level index compares places within a period.", "An inflation rate compares prices across times within a population."],
		openQuestions: ["Is 100 tied to another economy or a base period?", "Which basket and year are being compared?"],
		whatWouldChangeMinds: ["Read the table's reference before converting index levels into percentages."],
		misconceptions: ["Being above 100 in a spatial index does not show prices rose that year."],
		editorSummary: "A comparative price level index compares places within a period.",
		population: "Cross-country comparative price level indexes.",
		scope: "Distinguish a relative level from an inflation rate.",
		uncertainty: "An aggregate price level does not describe every product or region.",
		sources: [
			reference("Price Level Indices", "OECD", "https://www.oecd.org/en/data/indicators/price-level-indices.html", "Defines cross-country price level comparisons as parities relative to market exchange rates."),
			reference("ICP 2021: Concepts and Definitions", "World Bank", "https://www.worldbank.org/en/brief/2021/04/30/icp2021-concepts-definitions", "Defines the comparison units and illustrates price level ratios against a shared base.")
		]
	}),
	priceComparisonEntry({
		slug: "why-can-actual-individual-consumption-differ-from-household-spending",
		title: "Why can actual individual consumption differ from household spending?",
		bottomLine: "Household spending records what households pay for goods and services. Actual individual consumption also counts individual services they receive through government or nonprofits, such as publicly funded education. Two households can use similar services even when the amount they personally pay differs.",
		stableCore: ["The measure includes individual services supplied outside direct household purchases.", "Collective services such as national defense are outside this household-focused measure."],
		openQuestions: ["Does the comparison use household expenditure or actual individual consumption?", "Who pays for services that households receive in each economy?"],
		whatWouldChangeMinds: ["Compare the household-paid and in-kind components for the same countries and year."],
		misconceptions: ["Less out-of-pocket spending does not necessarily mean households consume fewer individual services."],
		editorSummary: "The measure includes individual services supplied outside direct household purchases.",
		population: "National accounts comparisons of household expenditure and actual individual consumption.",
		scope: "Distinguish payer from consumer for individual goods and services.",
		uncertainty: "Per-person averages still conceal who has access to particular services.",
		sources: [
			reference("Purchasing Power Parities for Actual Individual Consumption", "OECD", "https://stats.oecd.org/wbos/fileview2.aspx?IDFile=97c3c711-dc8b-4a11-a20b-1bffed6cc638", "Defines which government-supplied individual services are included in actual individual consumption."),
			reference("Eurostat–OECD Methodological Manual on Purchasing Power Parities", "Eurostat and OECD", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/07/eurostat-oecd-methodological-manual-on-purchasing-power-parities-2023-edition_06ce94ae/c9829192-en.pdf", "Details the scope, compilation and interpretation of GDP and household consumption comparisons.")
		]
	}),
	priceComparisonEntry({
		slug: "can-a-countrys-price-level-index-predict-my-cost-of-living",
		title: "Can a country’s price level index predict my cost of living?",
		bottomLine: "It gives a broad comparison, but your bills can differ from it. The index reflects prices and spending for a national aggregate, while your rent, transport, goods and services depend on where you live and what you buy. Two people who move to the same place can experience very different changes in spending.",
		stableCore: ["A broad consumption basket represents an aggregate spending pattern.", "Location and individual spending weights can change a personal comparison."],
		openQuestions: ["Which city and expenses matter most to the reader?", "Is the published index for consumption or for all of GDP?"],
		whatWouldChangeMinds: ["Price a matched budget for the person's actual needs and locations."],
		misconceptions: ["The national index is not a quote for rent, travel or any household's bills."],
		editorSummary: "A broad consumption basket represents an aggregate spending pattern.",
		population: "National comparative price measures used to interpret household spending.",
		scope: "Limits of applying an aggregate index to a particular household.",
		uncertainty: "Regional prices, quality differences and taxes can change the comparison.",
		sources: [
			reference("Eurostat–OECD Methodological Manual on Purchasing Power Parities", "Eurostat and OECD", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/07/eurostat-oecd-methodological-manual-on-purchasing-power-parities-2023-edition_06ce94ae/c9829192-en.pdf", "Details the scope, compilation and interpretation of GDP and household consumption comparisons."),
			reference("Eurostat–OECD Methodological Manual on Purchasing Parities: Uses and Limitations", "Eurostat and OECD", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2007/05/eurostat-oecd-methodological-manual-on-purchasing-power-parities_g1gh7a92/9789264011335-en.pdf#page=43", "Explains why a national household basket can differ from an individual's costs after moving or traveling.")
		]
	}),
	priceComparisonEntry({
		slug: "why-use-a-consumption-price-adjustment-to-compare-wages",
		title: "Why use a consumption-price adjustment to compare wages across countries?",
		bottomLine: "A wage converted at the market exchange rate tells you its value in another currency. To ask how much workers can buy where they live, a consumption purchasing-power adjustment is more relevant. The OECD uses private-consumption parities for its average wage indicator, which still does not tell you a typical worker's take-home pay.",
		stableCore: ["A household consumption basket is closer to spending from wages than the full GDP basket.", "Average wages and disposable income answer different questions."],
		openQuestions: ["Are the wages gross or net of taxes and transfers?", "Is the statistic a mean, a median or a full-time-equivalent series?"],
		whatWouldChangeMinds: ["Compare wage definitions and use the consumption conversion appropriate to the measure."],
		misconceptions: ["A PPP-adjusted mean wage does not measure each household's budget."],
		editorSummary: "A household consumption basket is closer to spending from wages than the full GDP basket.",
		population: "OECD international wage comparisons.",
		scope: "Explain why the conversion is matched to consumer purchasing power.",
		uncertainty: "Differences in public services, work hours, household size and earnings distribution can matter.",
		sources: [
			reference("Average Annual Wages", "OECD", "https://www.oecd.org/en/data/indicators/average-annual-wages.html", "Specifies private-consumption parities for the wage comparison and distinguishes wages from take-home income."),
			reference("Purchasing Power Parities: Frequently Asked Questions", "OECD", "https://www.oecd.org/en/data/insights/data-explainers/2024/06/purchasing-power-parities---frequently-asked-questions-faqs.html", "Explains the expenditure coverage of GDP and household-consumption parities.")
		]
	}),
	priceComparisonEntry({
		slug: "does-every-year-of-purchasing-power-data-use-a-new-global-price-survey",
		title: "Does every year of purchasing-power data use a new global price survey?",
		bottomLine: "No. The International Comparison Program directly compares price and spending data for reference years. To estimate years outside those benchmarks, compilers can update a benchmark with changes in national price measures relative to a reference economy. A later round can therefore revise the picture given by a previous extrapolation.",
		stableCore: ["A benchmark and an extrapolation are different kinds of estimates.", "Price movements used in extrapolation need not match the results of a new international comparison."],
		openQuestions: ["Is the listed year a survey benchmark or a derived estimate?", "Which price index was used to update the conversion?"],
		whatWouldChangeMinds: ["Compare the earlier extrapolated figure with the later benchmark for the same year."],
		misconceptions: ["An annual value does not prove a fresh global price survey was run for that year."],
		editorSummary: "A benchmark and an extrapolation are different kinds of estimates.",
		population: "Purchasing power parity series covering benchmark and nonbenchmark years.",
		scope: "Distinguish direct international price comparisons from extrapolated values.",
		uncertainty: "Sources and procedures differ by aggregate, country and data release.",
		sources: [
			reference("How Do You Extrapolate the PPP Conversion Factors Estimated by the ICP?", "World Bank", "https://datahelpdesk.worldbank.org/knowledgebase/articles/665452-how-do-you-extrapolate-the-ppp-conversion-factors", "Describes updating benchmark conversions with relative price movements."),
			reference("International Comparison Program: Data", "World Bank", "https://www.worldbank.org/en/programs/icp/data", "Distinguishes reference-year results and derived time series in the ICP releases.")
		]
	}),
	priceComparisonEntry({
		slug: "what-is-the-difference-between-current-and-constant-international-dollars",
		title: "What is the difference between current and constant international dollars?",
		bottomLine: "A current international-dollar series uses the prices and conversions relevant to each year. A constant international-dollar series uses a fixed reference price basis so changes across time aim to reflect changes in output volume. Both adjust for cross-country purchasing power, but only the constant series is designed to remove price changes for growth comparisons.",
		stableCore: ["Current and constant series answer different cross-time questions.", "The constant series specifies a reference year for the price basis."],
		openQuestions: ["Is the purpose a comparison for one year or a growth comparison over time?", "Do all values come from the same indicator and reference basis?"],
		whatWouldChangeMinds: ["Compare the growth result from a constant series with the source's national-accounts volume growth measure."],
		misconceptions: ["The word international does not by itself mean the series is inflation-adjusted across time."],
		editorSummary: "Current and constant series answer different cross-time questions.",
		population: "Cross-country GDP series expressed in PPP terms.",
		scope: "Current versus constant price bases.",
		uncertainty: "Revisions to national accounts and PPP benchmarks can change the levels in either series.",
		sources: [
			reference("GDP, PPP: Current International Dollars", "World Bank", "https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.CD", "Publishes the current-price international-dollar GDP indicator."),
			reference("GDP, PPP: Constant 2021 International Dollars", "World Bank", "https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.KD", "Publishes PPP-converted GDP with a stated constant-price basis.")
		]
	}),
	priceComparisonEntry({
		slug: "does-a-purchasing-power-comparison-price-the-same-basket-in-every-country",
		title: "Does a purchasing-power comparison price the same basket in every country?",
		bottomLine: "The program uses a shared list of precisely described items, but each economy prices a selection suited to the products available and commonly purchased there. It also uses expenditure data to combine comparisons across categories. The result is not the price of one literal shopping cart that every household buys.",
		stableCore: ["Specifications help make prices comparable for matched products.", "Expenditure weights reflect what economies buy across categories."],
		openQuestions: ["Are the products comparable in quality and quantity?", "Does the published PPP refer to all GDP or a narrower category?"],
		whatWouldChangeMinds: ["Check the item specifications and methods before using the aggregate to compare particular purchases."],
		misconceptions: ["A single fast-food item cannot reproduce a comprehensive purchasing-power comparison."],
		editorSummary: "Specifications help make prices comparable for matched products.",
		population: "International Comparison Program item prices and expenditure categories.",
		scope: "How matched products and expenditure weights enter the comparison.",
		uncertainty: "Differences in availability and quality limit exact matching everywhere.",
		sources: [
			reference("International Comparison Program: Methodology", "World Bank", "https://www.worldbank.org/en/programs/icp/methodology", "Documents product selection, expenditure data and base invariance in multilateral aggregation."),
			reference("Eurostat–OECD Methodological Manual on Purchasing Power Parities", "Eurostat and OECD", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/07/eurostat-oecd-methodological-manual-on-purchasing-power-parities-2023-edition_06ce94ae/c9829192-en.pdf", "Details the scope, compilation and interpretation of GDP and household consumption comparisons.")
		]
	}),
	priceComparisonEntry({
		slug: "does-changing-the-reference-country-change-relative-purchasing-power-comparisons",
		title: "Does changing the reference country change relative purchasing-power comparisons?",
		bottomLine: "Simply choosing a different reference country for the same International Comparison Program results changes the units, not the relationship between two economies. That is different from adding or removing countries from the calculation. The program uses information across the comparison group, so changing the group itself can change the estimated relationship.",
		stableCore: ["The comparison method aims to preserve a pairwise ratio when the reference economy changes.", "Recomputing the comparison for a different set of economies is not simple rebasing."],
		openQuestions: ["Are the results merely expressed in a new reference unit?", "Did the countries, data vintage or expenditure category also change?"],
		whatWouldChangeMinds: ["Divide the same pair of published conversions under a common reference and compare after rebasing."],
		misconceptions: ["Reference-country invariance does not mean the estimates ignore other countries in the comparison."],
		editorSummary: "The comparison method aims to preserve a pairwise ratio when the reference economy changes.",
		population: "Multilateral purchasing power parity comparisons.",
		scope: "Separate changing the display unit from recalculating the comparison group.",
		uncertainty: "Rounded values can give small differences after recomputing ratios.",
		sources: [
			reference("International Comparison Program: Methodology", "World Bank", "https://www.worldbank.org/en/programs/icp/methodology", "Documents product selection, expenditure data and base invariance in multilateral aggregation."),
			reference("The Framework of the International Comparison Program", "World Bank", "https://thedocs.worldbank.org/en/doc/142371487091762302-0050022017/original/02Chapter1.pdf#page=21", "Explains why comparisons can be invariant to the reference economy yet depend on the full set of included economies.")
		]
	}),
	priceComparisonEntry({
		slug: "can-a-currency-strengthen-against-the-dollar-but-weaken-against-trading-partners",
		title: "Can a currency strengthen against the dollar but weaken against trading partners?",
		bottomLine: "Yes. The dollar rate is one pair. An effective exchange-rate index combines rates against multiple trading partners using weights. Other partner currencies can move enough in the opposite direction that the weighted index falls even while the currency rises against the dollar.",
		stableCore: ["A bilateral rate compares two currencies.", "An effective rate combines a set of bilateral movements using specified weights."],
		openQuestions: ["What currencies and weights are in the index?", "Do the dollar rate and the index use the same dates?"],
		whatWouldChangeMinds: ["Compare changes against major partners and the corresponding index rather than assuming the dollar pair dominates it."],
		misconceptions: ["One exchange-rate pair is not a measure of all external currency movements."],
		editorSummary: "A bilateral rate compares two currencies.",
		population: "BIS nominal effective and bilateral exchange-rate statistics.",
		scope: "How a basket comparison can differ from a dollar pair.",
		uncertainty: "Different coverage and weighting methods can yield different effective rates.",
		sources: [
			reference("Effective Exchange Rates: Overview", "Bank for International Settlements", "https://data.bis.org/topics/EER", "Defines effective rates, relative price adjustment and the meaning of the index reference level."),
			reference("Exchange Rate Statistics: Effective Exchange Rates", "Bank for International Settlements", "https://www.bis.org/statistics/tables_i_eer.pdf", "Explains the distinction among bilateral, nominal effective and real effective rates.")
		]
	}),
	priceComparisonEntry({
		slug: "how-can-a-real-effective-exchange-rate-rise-when-the-nominal-index-is-flat",
		title: "How can a real effective exchange rate rise when the nominal index is flat?",
		bottomLine: "The real index also accounts for prices. In the BIS convention, if the nominal index stays flat while domestic consumer prices rise faster than prices in trading partners, the real index can rise. The change describes relative prices in common currency terms, even without a move in the weighted nominal currency rate.",
		stableCore: ["The BIS real effective index adjusts the nominal index for relative consumer prices.", "Price movements and currency movements can reinforce or offset each other."],
		openQuestions: ["Which price measure is used for the real series?", "Are the partner basket and time period the same in both indexes?"],
		whatWouldChangeMinds: ["Compare nominal movements and relative inflation using the published series definitions."],
		misconceptions: ["A real appreciation does not require a simultaneous nominal appreciation."],
		editorSummary: "The BIS real effective index adjusts the nominal index for relative consumer prices.",
		population: "BIS effective exchange-rate indexes.",
		scope: "Separate the relative price adjustment from nominal exchange-rate changes.",
		uncertainty: "Effective measures using other prices or costs may behave differently.",
		sources: [
			reference("Effective Exchange Rates: Overview", "Bank for International Settlements", "https://data.bis.org/topics/EER", "Defines effective rates, relative price adjustment and the meaning of the index reference level."),
			reference("Exchange Rate Statistics: Effective Exchange Rates", "Bank for International Settlements", "https://www.bis.org/statistics/tables_i_eer.pdf", "Explains the distinction among bilateral, nominal effective and real effective rates.")
		]
	}),
	priceComparisonEntry({
		slug: "does-a-real-effective-exchange-rate-index-above-100-show-overvaluation",
		title: "Does a real effective exchange rate index above 100 show overvaluation?",
		bottomLine: "No. In the BIS series, 100 is the level in the chosen base period. A value of 110 is 10% above that base, but the base itself need not reflect an equilibrium exchange rate. Measuring overvaluation would require a separate benchmark and assumptions.",
		stableCore: ["An index reports changes relative to the base period.", "An equilibrium value is not part of the index definition."],
		openQuestions: ["Which period is set to 100?", "Is there a separate estimate of fair value or only an index chart?"],
		whatWouldChangeMinds: ["Check how the base period was chosen and evaluate any proposed equilibrium benchmark separately."],
		misconceptions: ["Changing the base can change whether the index is above 100 without changing the underlying economic data."],
		editorSummary: "An index reports changes relative to the base period.",
		population: "BIS real effective exchange-rate displays.",
		scope: "Explain the reference value of 100 rather than estimating misalignment.",
		uncertainty: "Equilibrium estimates can differ substantially across models.",
		sources: [
			reference("Effective Exchange Rates: Overview", "Bank for International Settlements", "https://data.bis.org/topics/EER", "Defines effective rates, relative price adjustment and the meaning of the index reference level."),
			reference("Effective Exchange Rates: Data", "Bank for International Settlements", "https://data.bis.org/topics/EER/data", "Labels the real exchange-rate indexes with their 2020 reference level and consumer-price basis.")
		]
	})
];
