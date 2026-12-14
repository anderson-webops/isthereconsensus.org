import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:11:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function cropStatisticsEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["USDA crop survey documentation and agricultural balance sheets, university extension references"],
		excludedEvidence: ["Exclude farm-specific forecasts and comparisons that use different commodity, acreage or reporting definitions."]
	}, checkedAt);
}

export const cropStatisticsClaims = [
	cropStatisticsEntry({
		slug: "why-can-usda-report-fewer-acres-harvested-than-planted",
		title: "Why can USDA report fewer acres harvested than planted?",
		bottomLine: "Some planted acres never produce a harvest, and some acres are harvested for a different use than the one shown in the table. For instance, a corn table can list acres planted for all purposes but acres harvested only for grain. The gap is not automatically the area lost to bad weather.",
		stableCore: ["Planted acreage and harvested acreage measure different stages or uses.", "The stated harvest category can be narrower than the planting category."],
		openQuestions: ["Does harvested area cover grain only or all uses?", "Are the figures forecasts or end-of-season estimates?"],
		whatWouldChangeMinds: ["Check the commodity and utilization definitions before attributing the gap to crop losses."],
		misconceptions: ["Acres not harvested for grain can still be harvested for another use."],
		editorSummary: "Planted acreage and harvested acreage measure different stages or uses.",
		population: "U.S. crop area statistics, including corn planted and harvested for grain.",
		scope: "Explain why reported acreage can change with the definition.",
		uncertainty: "The breakdown by intended and actual use may not be reported for every area.",
		sources: [
			reference("Objective Yield Forecasting Methods", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Methodology_and_Data_Quality/Advanced_Topics/Yield%20Forecasting%20Program%20of%20NASS_2023.pdf", "Defines planted and harvested acreage, separates yield from production and describes forecast updates."),
			reference("2026 Acreage Report Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Newsroom/2026/06-30-2026.php", "Describes the June planted acreage survey and provides additional harvest-use figures.")
		]
	}),
	cropStatisticsEntry({
		slug: "is-national-crop-yield-the-simple-average-of-state-yields",
		title: "Is national crop yield the simple average of state yields?",
		bottomLine: "No. Yield per harvested acre is production divided by the area harvested. A state with more acres has more influence on the combined figure. For example, 100 acres at 100 bushels per acre and 900 acres at 200 bushels per acre combine to yield 190 bushels per acre, not 150.",
		stableCore: ["A combined yield is an acreage-weighted average of the yields of its parts.", "Production and harvested acres must refer to the same crop and use."],
		openQuestions: ["Do the area and production figures cover the same utilization?", "Could rounding or states without published detail affect the calculation?"],
		whatWouldChangeMinds: ["Sum the matching production and area figures and divide the totals."],
		misconceptions: ["A high yield in a small producing state does not receive the same weight as one on many acres."],
		editorSummary: "A combined yield is an acreage-weighted average of the yields of its parts.",
		population: "Crop production and harvested acreage combined across regions.",
		scope: "Aggregation of per-acre harvest yields.",
		uncertainty: "Ratios computed from rounded state figures can differ slightly from published national yields.",
		sources: [
			reference("Objective Yield Forecasting Methods", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Methodology_and_Data_Quality/Advanced_Topics/Yield%20Forecasting%20Program%20of%20NASS_2023.pdf", "Defines planted and harvested acreage, separates yield from production and describes forecast updates."),
			reference("Feed Grains Database: Documentation", "USDA Economic Research Service", "https://ers.usda.gov/data-products/feed-grains-database/documentation", "Explains crop yield, grain supply, balances and crop-specific marketing years.")
		]
	}),
	cropStatisticsEntry({
		slug: "can-total-crop-production-fall-while-yield-per-acre-rises",
		title: "Can total crop production fall while yield per acre rises?",
		bottomLine: "Yes. Total output depends on both yield and harvested area. If output per acre rises but enough fewer acres are harvested, the crop still gets smaller. One hundred acres at 100 bushels per acre yield 10,000 bushels; 80 acres at 110 yield 8,800.",
		stableCore: ["Production combines harvested area and crop yield.", "Changes in area and yield can offset each other."],
		openQuestions: ["Was the smaller area planted to a different crop or simply not harvested?", "Are yield and area based on comparable releases?"],
		whatWouldChangeMinds: ["Recalculate production from reported acres and yield in each year."],
		misconceptions: ["A record yield is not necessarily a record crop."],
		editorSummary: "Production combines harvested area and crop yield.",
		population: "Year-to-year comparisons of reported farm crop output.",
		scope: "Why yield and total production can move in opposite directions.",
		uncertainty: "The arithmetic does not identify why the number of acres changed.",
		sources: [
			reference("Objective Yield Forecasting Methods", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Methodology_and_Data_Quality/Advanced_Topics/Yield%20Forecasting%20Program%20of%20NASS_2023.pdf", "Defines planted and harvested acreage, separates yield from production and describes forecast updates."),
			reference("Feed Grains Database: Documentation", "USDA Economic Research Service", "https://ers.usda.gov/data-products/feed-grains-database/documentation", "Explains crop yield, grain supply, balances and crop-specific marketing years.")
		]
	}),
	cropStatisticsEntry({
		slug: "does-a-bushel-of-corn-weigh-the-same-as-a-bushel-of-wheat",
		title: "Does a bushel of corn weigh the same as a bushel of wheat?",
		bottomLine: "Not in standard U.S. crop weight conversions. The standard conversion uses 56 pounds per bushel of shelled corn and 60 pounds per bushel of wheat. A bushel is originally a volume, and the measured weight of grain in a test container can differ from the standard used to convert yield.",
		stableCore: ["Weight-equivalent bushels use commodity-specific conversion factors.", "A sample's measured test weight is different from the standard conversion factor."],
		openQuestions: ["Does the figure refer to reported yield or measured sample test weight?", "Was the grain adjusted to the reporting moisture basis?"],
		whatWouldChangeMinds: ["Check the commodity and conversion standard before comparing the weights."],
		misconceptions: ["Equal numbers of bushels do not imply equal weights across commodities."],
		editorSummary: "Weight-equivalent bushels use commodity-specific conversion factors.",
		population: "U.S. grain yield and weight reporting.",
		scope: "Distinguish a commodity conversion from actual weight per volume.",
		uncertainty: "Moisture and sample characteristics affect measured weight.",
		sources: [
			reference("Adjusting Crop Yield to a Standard Moisture Content", "University of Florida Extension", "https://ask.ifas.ufl.edu/publication/AG442", "Lists commodity-specific weight conversions and distinguishes weight and volume."),
			reference("Understanding Grain Discount Schedules", "Penn State Extension", "https://extension.psu.edu/understanding-grain-discount-schedules", "Distinguishes standard weight conversions from grain test measurements taken on a particular load.")
		]
	}),
	cropStatisticsEntry({
		slug: "does-50-percent-emerged-in-a-usda-report-mean-half-the-individual-plants-are-visible",
		title: "Does “50% emerged” mean half the individual plants in a state are visible?",
		bottomLine: "Not necessarily. USDA crop progress estimates the share of acres at or beyond a specified stage. In general, a reporter counts an acre at a stage once about half its plants reach that stage. The statewide figure is a share of acreage meeting the criterion, rather than a head count of plants.",
		stableCore: ["Crop progress percentages relate to acres.", "A plant-level rule helps decide whether an acre has reached a development stage."],
		openQuestions: ["Is the figure about plant development or a field operation such as harvesting?", "Which acres and survey date does the report cover?"],
		whatWouldChangeMinds: ["Check the specified field-stage threshold and acreage denominator."],
		misconceptions: ["A statewide percentage does not describe the fraction of plants on any one field."],
		editorSummary: "Crop progress percentages relate to acres.",
		population: "USDA weekly crop development and field progress.",
		scope: "Interpret the acreage meaning of an emergence percentage.",
		uncertainty: "Reports are estimates and timing can vary considerably within a state.",
		sources: [
			reference("Crop Progress and Crop Weather Terms and Definitions", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/National_Crop_Progress/terms_definitions.php", "Explains the acreage interpretation of reported progress and definitions of crop condition."),
			reference("Crop Progress and Conditions Survey", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Crop_Progress_and_Condition/", "Describes weekly survey updates on field activity, crop stage and condition.")
		]
	}),
	cropStatisticsEntry({
		slug: "does-a-good-or-excellent-crop-rating-tell-you-how-large-the-harvest-will-be",
		title: "Does a good or excellent crop rating tell you how large the harvest will be?",
		bottomLine: "It gives a picture of conditions at the reporting date. It does not give a harvest total. The weekly report rates acreage in condition categories, while final production also depends on how many acres are harvested and how much each yields after the rest of the growing season.",
		stableCore: ["Condition ratings and production estimates are different measures.", "Later weather and harvest losses can change the outcome after a condition report."],
		openQuestions: ["When in the crop's development was the rating made?", "Are acreage and a separate yield forecast also available?"],
		whatWouldChangeMinds: ["Compare ratings issued at the same stage with later harvest estimates across years."],
		misconceptions: ["A given share rated good or excellent does not translate directly into the same percentage of expected output."],
		editorSummary: "Condition ratings and production estimates are different measures.",
		population: "USDA crop-condition reports and later production estimates.",
		scope: "Use condition ratings as a snapshot rather than a harvest forecast.",
		uncertainty: "Reporter judgment, crop stage and local conditions affect comparisons.",
		sources: [
			reference("Crop Progress and Conditions Survey", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Crop_Progress_and_Condition/", "Describes weekly survey updates on field activity, crop stage and condition."),
			reference("Objective Yield Forecasting Methods", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Methodology_and_Data_Quality/Advanced_Topics/Yield%20Forecasting%20Program%20of%20NASS_2023.pdf", "Defines planted and harvested acreage, separates yield from production and describes forecast updates.")
		]
	}),
	cropStatisticsEntry({
		slug: "are-usda-spring-planting-intentions-the-same-as-actual-acres-planted",
		title: "Are USDA spring planting intentions the same as actual acres planted?",
		bottomLine: "No. The spring survey asks what growers intend to plant. A later acreage report takes a new look with planting farther along. Decisions can change between the surveys, so differences can reflect changed plans as well as updated measurement.",
		stableCore: ["Prospective Plantings measures plans early in the season.", "The Acreage report uses a later round of data collection."],
		openQuestions: ["How much planting was complete at the later survey date?", "Were weather, prices or other constraints different when farmers planted?"],
		whatWouldChangeMinds: ["Compare the reports for the same crop and area and check their survey dates."],
		misconceptions: ["A revision from intentions to the acreage estimate does not by itself show that the earlier survey was wrong."],
		editorSummary: "Prospective Plantings measures plans early in the season.",
		population: "USDA spring intentions and later U.S. acreage estimates.",
		scope: "Differentiate a plan from a subsequent acreage estimate.",
		uncertainty: "Even the later estimate can contain some still-intended acreage or revisions.",
		sources: [
			reference("Prospective Plantings, March 2026", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Todays_Reports/reports/pspl0326.pdf", "Describes the early-season planting intentions estimates and later acreage follow-up."),
			reference("2026 Acreage Report Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Newsroom/2026/06-30-2026.php", "Describes the June planted acreage survey and provides additional harvest-use figures.")
		]
	}),
	cropStatisticsEntry({
		slug: "why-can-usda-change-a-crop-production-forecast-before-harvest",
		title: "Why can USDA change a crop production forecast before harvest?",
		bottomLine: "A forecast combines estimated acres to harvest with expected yield. As the season advances, USDA can use additional field observations, survey responses and updated acreage. A change reflects a new estimate of what will be harvested, rather than a count of produce already brought in.",
		stableCore: ["Either the area estimate or the yield forecast can change the production forecast.", "Field observations and survey information are updated over the season."],
		openQuestions: ["Did the forecast change because of area, yield or both?", "Does the update include a fresh round of field measurements?"],
		whatWouldChangeMinds: ["Compare successive releases' area and yield components for the same crop."],
		misconceptions: ["Two forecasts are not independent measurements of final production."],
		editorSummary: "Either the area estimate or the yield forecast can change the production forecast.",
		population: "USDA crop production forecasts during the growing season.",
		scope: "Explain how revised evidence changes predicted harvested production.",
		uncertainty: "New weather and harvest conditions can still change the outcome.",
		sources: [
			reference("Objective Yield Forecasting Methods", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Methodology_and_Data_Quality/Advanced_Topics/Yield%20Forecasting%20Program%20of%20NASS_2023.pdf", "Defines planted and harvested acreage, separates yield from production and describes forecast updates."),
			reference("Crop Progress and Conditions Survey", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Crop_Progress_and_Condition/", "Describes weekly survey updates on field activity, crop stage and condition.")
		]
	}),
	cropStatisticsEntry({
		slug: "are-us-grain-stocks-the-same-as-the-current-years-harvest",
		title: "Are U.S. grain stocks the same as the current year’s harvest?",
		bottomLine: "No. Stocks measure what is in storage on a reference date. Production measures how much was harvested over a period. Grain in storage on a given day can include stock carried forward from an earlier crop, while some new grain may already have been used or shipped.",
		stableCore: ["Stocks describe a quantity at a point in time.", "Production is a flow over a growing and harvest period."],
		openQuestions: ["What is the date of the stocks estimate?", "Does the table combine grain stored on and off farms?"],
		whatWouldChangeMinds: ["Compare stocks with beginning inventories, new output, trade and use during the same period."],
		misconceptions: ["A fall in stocks does not mean the most recent harvest fell."],
		editorSummary: "Stocks describe a quantity at a point in time.",
		population: "U.S. grain inventories and crop production series.",
		scope: "Distinguish stored inventory from output.",
		uncertainty: "Survey coverage and whether the release separates old and new crop affect interpretation.",
		sources: [
			reference("Grain Stocks Survey", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Off-Farm_Grain_Stocks/", "Documents grain inventories by reference date and how stored amounts are surveyed."),
			reference("September 2026 Grain Stocks Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Newsroom/2026/09-30-2026.php", "Reports stocks on hand and separately discusses use and crop production revisions.")
		]
	}),
	cropStatisticsEntry({
		slug: "why-can-the-us-corn-and-wheat-marketing-years-start-in-different-months",
		title: "Why do U.S. corn and wheat marketing years start in different months?",
		bottomLine: "A marketing year covers a crop's selling and use season rather than running from January to December. USDA's local marketing year for U.S. corn starts September 1 and for U.S. wheat it starts June 1. An identical two-year label therefore can cover different months for two crops.",
		stableCore: ["Marketing years depend on the commodity and reporting system.", "For a crop, the year supplies the common window for stocks, use and other balance-sheet items."],
		openQuestions: ["Is the table using a domestic marketing year or an international trade year?", "Which months are included for each commodity?"],
		whatWouldChangeMinds: ["Convert both series to matched months before comparing totals intended to cover the same period."],
		misconceptions: ["A label such as 2025–26 does not identify the starting month by itself."],
		editorSummary: "Marketing years depend on the commodity and reporting system.",
		population: "U.S. corn and wheat supply and use reporting.",
		scope: "How crop-specific marketing years differ from calendar years.",
		uncertainty: "Some international tables use different trade-year conventions.",
		sources: [
			reference("Feed Grains Database: Documentation", "USDA Economic Research Service", "https://ers.usda.gov/data-products/feed-grains-database/documentation", "Explains crop yield, grain supply, balances and crop-specific marketing years."),
			reference("Wheat Data: Documentation", "USDA Economic Research Service", "https://www.ers.usda.gov/data-products/wheat-data/documentation", "Defines the June–May U.S. wheat marketing year.")
		]
	}),
	cropStatisticsEntry({
		slug: "can-ending-grain-stocks-rise-while-the-stocks-to-use-ratio-falls",
		title: "Can grain stocks rise while the stocks-to-use ratio falls?",
		bottomLine: "Yes. The ratio divides ending inventories by total use for the period. If ending stocks rise from 10 to 12 million bushels but use rises from 100 to 150 million, the ratio drops from 10% to 8%. The inventory grows, yet it is smaller relative to use.",
		stableCore: ["The stock amount and stocks-to-use ratio can move in different directions.", "The denominator must cover the same commodity and reporting period."],
		openQuestions: ["Does use include exports or only domestic consumption?", "Are both numbers final estimates or projections?"],
		whatWouldChangeMinds: ["Recalculate the ratio with the published definition of use in the same balance sheet."],
		misconceptions: ["A lower ratio does not prove inventory is falling in absolute terms."],
		editorSummary: "The stock amount and stocks-to-use ratio can move in different directions.",
		population: "Grain supply-and-use balance sheets.",
		scope: "Interpret the ratio without confusing it with an inventory level.",
		uncertainty: "Definitions of use and marketing-year timing affect comparisons.",
		sources: [
			reference("Interdependence of China, United States, and Brazil in Soybean Trade", "USDA Economic Research Service", "https://ers.usda.gov/sites/default/files/_laserfiche/publications/95697/ERR-272.pdf#page=19", "Defines a stocks-to-use comparison as ending stocks divided by use over the period."),
			reference("Feed Grains Database: Documentation", "USDA Economic Research Service", "https://ers.usda.gov/data-products/feed-grains-database/documentation", "Explains crop yield, grain supply, balances and crop-specific marketing years.")
		]
	}),
	cropStatisticsEntry({
		slug: "does-a-higher-value-of-crop-production-mean-farmers-made-more-profit",
		title: "Does a higher value of crop production mean farmers made more profit?",
		bottomLine: "Not necessarily. The value of production is a gross measure. If it rises while costs such as fuel, labor and inputs rise by more, net income can fall. The value produced in a year can also differ from cash receipts when crops are stored and sold later.",
		stableCore: ["Gross production value does not deduct production expenses.", "Cash receipts, production value and net income measure different parts of the farm accounts."],
		openQuestions: ["Is the headline about crop value, receipts or income after expenses?", "Do inventory changes or timing of sales matter in the period?"],
		whatWouldChangeMinds: ["Compare expenses, receipts and inventory adjustments alongside gross crop value."],
		misconceptions: ["Higher crop value is not equivalent to a larger profit margin."],
		editorSummary: "Gross production value does not deduct production expenses.",
		population: "U.S. agricultural sector financial statistics.",
		scope: "Differentiate gross output value, cash receipts and net income.",
		uncertainty: "Aggregate differences may not describe the result for a particular farm or crop.",
		sources: [
			reference("Farm Income and Wealth Statistics: Frequently Asked Questions", "USDA Economic Research Service", "https://www.ers.usda.gov/data-products/farm-income-and-wealth-statistics/faqs", "Separates production value, cash receipts and net income, including inventory timing."),
			reference("Documentation for Farm Sector Financial Ratios", "USDA Economic Research Service", "https://ers.usda.gov/data-products/farm-income-and-wealth-statistics/documentation-for-the-farm-sector-financial-ratios", "Distinguishes gross revenue measures from profitability and returns.")
		]
	}),
	cropStatisticsEntry({
		slug: "can-reported-acres-of-crops-harvested-exceed-the-area-of-harvested-cropland",
		title: "Can harvested acres by crop add up to more than the harvested cropland area?",
		bottomLine: "Yes. The same acre can be harvested for one crop and then used to grow and harvest another in the same year. A table by crop can count the acre under each crop. A table measuring distinct land harvested counts that acre only once.",
		stableCore: ["Crop acreage can count harvest use by commodity.", "A distinct-land total removes overlap from sequential use of the same parcel."],
		openQuestions: ["Does the table count parcels or sum acres across commodities?", "Are there exceptions for repeated cuttings of the same planting?"],
		whatWouldChangeMinds: ["Check definitions for double cropping and compare the crop sum with the land total."],
		misconceptions: ["An acreage sum greater than harvested cropland does not automatically indicate a reporting mistake."],
		editorSummary: "Crop acreage can count harvest use by commodity.",
		population: "USDA crop acreage and unique harvested cropland measures.",
		scope: "How double cropping affects acreage totals.",
		uncertainty: "Rules can vary for particular crops and repeated cuttings, such as hay.",
		sources: [
			reference("Irrigation and Water Management Survey: Appendix B", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/AgCensus/2022/Online_Resources/Farm_and_Ranch_Irrigation_Survey/appxb.pdf#page=3", "Explains why double-cropped acres can enter crop totals twice but harvested cropland once."),
			reference("Objective Yield Forecasting Methods", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Methodology_and_Data_Quality/Advanced_Topics/Yield%20Forecasting%20Program%20of%20NASS_2023.pdf", "Defines planted and harvested acreage, separates yield from production and describes forecast updates.")
		]
	})
];
