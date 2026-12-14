import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:05:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function farmStatisticsEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "agriculture-and-food-systems",
		searchDatabases: ["USDA Census of Agriculture, annual farm and land estimates, and Economic Research Service farm typology"],
		excludedEvidence: ["Exclude comparisons with mismatched farm definitions and conclusions about individual operations inferred from aggregate statistics."]
	}, checkedAt);
}

export const farmStructureStatisticsClaims = [
	farmStatisticsEntry({
		slug: "can-the-us-agriculture-census-count-a-farm-without-a-thousand-dollars-in-current-sales",
		title: "Can the U.S. agriculture census count a farm that sold less than $1,000 that year?",
		bottomLine: "Yes. USDA's farm definition covers places that produced and sold at least $1,000 of agricultural products during the year or normally would have done so. A place can therefore meet the definition without recording $1,000 of actual sales that year. The definition concerns the operation and can include small rural or urban plots.",
		stableCore: ["Ordinary sales potential can qualify a place alongside actual sales.", "The operation does not have to cover a specified acreage by itself."],
		openQuestions: ["Does the table group farms by actual sales or by the farm definition?", "Was the operation producing agricultural products during the reference period?"],
		whatWouldChangeMinds: ["Check the survey definition before treating low reported sales as disqualifying."],
		misconceptions: ["Farm status does not necessarily imply at least $1,000 of receipts in every year."],
		editorSummary: "Ordinary sales potential can qualify a place alongside actual sales.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Does the table group farms by actual sales or by the farm definition?",
		uncertainty: "Specific USDA tables can apply additional filters after defining farms.",
		sources: [
			reference("2022 Census of Agriculture Frequently Asked Questions", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/AgCensus/FAQ/2022/", "Explains the farm definition, reporting cycle and the meaning of disclosure symbols."),
			reference("Farms and Land in Farms 2025 Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Todays_Reports/reports/fnlo0226.pdf", "Defines farms and farm acreage, and publishes annual farm counts and average sizes.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-land-in-farms-count-only-cropland",
		title: "Does “land in farms” count only cropland?",
		bottomLine: "No. USDA's land-in-farms series can include pasture, grazing land, woodland and other land that is part of a farm's operation. Harvested cropland is a narrower measure. A change in land in farms need not represent the same change in acres planted or harvested.",
		stableCore: ["Land in farms covers more uses than crop production.", "Harvested cropland is reported as a separate category."],
		openQuestions: ["Which land-use category changed?", "Does the land belong to the reported operation?"],
		whatWouldChangeMinds: ["Use the harvested area series when the question is how much land produced a harvested crop."],
		misconceptions: ["Total land in farms is not harvested cropland."],
		editorSummary: "Land in farms covers more uses than crop production.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Which land-use category changed?",
		uncertainty: "Some land can be included even when it is not currently cultivated or grazed.",
		sources: [
			reference("Farms and Land in Farms 2025 Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Todays_Reports/reports/fnlo0226.pdf", "Defines farms and farm acreage, and publishes annual farm counts and average sizes."),
			reference("2022 Census of Agriculture: U.S. National Level Data", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1%2C_Chapter_1_US/", "Provides separate tables for acreage, farms, livestock inventory and sales.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-usda-count-rented-acreage-in-the-operators-farm-size",
		title: "Does USDA count rented acreage in the operator’s farm size?",
		bottomLine: "Yes. The land-in-farms measure includes land the operator owns and operates and land rented from others as part of that operation. A 300-acre farm can therefore include land the operator does not own. The size of the operated farm and the operator's landholdings answer different questions.",
		stableCore: ["Operation size can include both owned and rented land.", "An owner and an operator can be different people."],
		openQuestions: ["Is the report about how much land is operated or owned?", "Which acres are rented in or rented out?"],
		whatWouldChangeMinds: ["Use tenure or ownership data to answer an ownership question."],
		misconceptions: ["Operating an acre is not the same as holding title to it."],
		editorSummary: "Operation size can include both owned and rented land.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Is the report about how much land is operated or owned?",
		uncertainty: "Tenure reporting depends on the survey's unit and period.",
		sources: [
			reference("Farms and Land in Farms 2025 Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Todays_Reports/reports/fnlo0226.pdf", "Defines farms and farm acreage, and publishes annual farm counts and average sizes."),
			reference("Tenure, Ownership, and Transition of Agricultural Land Survey", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/TOTAL/index.php", "Explains scope and distinguishes owner, landlord and operator roles.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-the-number-of-farm-producers-equal-the-number-of-farms",
		title: "Does the number of farm producers equal the number of farms?",
		bottomLine: "No. A farm is an operation, while the Census of Agriculture can count several people involved in its decisions as producers. In the 2022 census producer tables, data could be collected for up to four producers per farm. The producer total can therefore rise or fall differently from the farm count.",
		stableCore: ["The farm and the producer are different reporting units.", "More than one person can share decisions on a farm."],
		openQuestions: ["Is the statistic counting operations or recorded people?", "Does the table describe all recorded producers or a principal producer?"],
		whatWouldChangeMinds: ["Compare statistics with the same reporting unit and questionnaire scope."],
		misconceptions: ["One farm is not necessarily one producer."],
		editorSummary: "The farm and the producer are different reporting units.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Is the statistic counting operations or recorded people?",
		uncertainty: "Older censuses and different tables can apply different collection limits.",
		sources: [
			reference("2022 Census of Agriculture Highlights: Farm Producers", "USDA National Agricultural Statistics Service", "https://data.nass.usda.gov/Publications/Highlights/2024/Census22_HL_FarmProducers_FINAL.pdf", "Distinguishes numbers of producers and farms."),
			reference("Involvement in Decisionmaking by Selected Producer Characteristics", "USDA National Agricultural Statistics Service", "https://data.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1%2C_Chapter_1_US/st99_1_054_054.pdf", "Reports decision-making and the collection limit of four producers per farm.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-the-usda-landlord-survey-count-each-tenant-only-once",
		title: "Does USDA’s agricultural landlord survey count each tenant only once?",
		bottomLine: "No. In USDA's 2024 landlord survey publication, the number of tenants counts rental arrangements reported by landlords. If two landlords both rent acreage to the same tenant, each can report that tenant. A total of arrangements cannot establish how many distinct tenants rent agricultural land.",
		stableCore: ["The published tenant count uses landlord-reported relationships.", "One tenant can rent land from multiple landlords."],
		openQuestions: ["Is the table reporting arrangements, landlords or tenants as unique people?", "Could the same operator appear under multiple landlords?"],
		whatWouldChangeMinds: ["Use a dataset designed to identify distinct tenants if that is the goal."],
		misconceptions: ["Two reported tenant arrangements need not indicate two independent tenants."],
		editorSummary: "The published tenant count uses landlord-reported relationships.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Is the table reporting arrangements, landlords or tenants as unique people?",
		uncertainty: "The interpretation applies to the cited landlord survey measure.",
		sources: [
			reference("Tenure, Ownership, and Transition of Agricultural Land Survey", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/TOTAL/index.php", "Explains scope and distinguishes owner, landlord and operator roles."),
			reference("2024 Tenure, Ownership, and Transition of Agricultural Land Survey Methodology", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/AgCensus/2022/Online_Resources/TOTAL/quality_measures/2026_Total_Methodology.pdf#page=8", "Defines the number of tenants as rental arrangements reported by landlords.")
		]
	}),
	farmStatisticsEntry({
		slug: "-is-the-average-us-farm-size-the-size-of-the-middle-farm",
		title: "Is the average U.S. farm size the size of the middle farm?",
		bottomLine: "No. The usual published average is total land in farms divided by the number of farms. The median would be the acreage of the middle operation after sorting farms by size. Very large operations can raise the average, so the two measures can tell different stories.",
		stableCore: ["The arithmetic mean uses aggregate acres and the farm count.", "The median uses the middle position in the acreage distribution."],
		openQuestions: ["Does the source report a mean, a median or acreage groups?", "Has the size distribution changed at its largest end?"],
		whatWouldChangeMinds: ["Use size-group counts or the median to describe a typical operation."],
		misconceptions: ["The published average does not mean half of farms have more acres and half have fewer."],
		editorSummary: "The arithmetic mean uses aggregate acres and the farm count.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Does the source report a mean, a median or acreage groups?",
		uncertainty: "A grouped table can locate the median range without giving its exact value.",
		sources: [
			reference("Farms and Land in Farms 2025 Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Todays_Reports/reports/fnlo0226.pdf", "Defines farms and farm acreage, and publishes annual farm counts and average sizes."),
			reference("2022 Census of Agriculture: Summary by Size of Farm", "USDA National Agricultural Statistics Service", "https://data.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1%2C_Chapter_1_US/st99_1_071_071.pdf", "Shows the acreage distribution alongside average size.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-a-share-of-farms-equal-their-share-of-agricultural-production-value",
		title: "Does a share of farms equal those farms’ share of agricultural production value?",
		bottomLine: "No. A farm count weights every operation equally, while a value-of-production total gives more weight to farms that produce more in dollar terms. A group can include most farms but account for a smaller share of production value. Report which denominator answers the question.",
		stableCore: ["Farm shares tell how common a type of operation is.", "Production value shares describe a group's economic weight."],
		openQuestions: ["Is the denominator farms, acres, sales or production value?", "Which reporting year and farm categories are used?"],
		whatWouldChangeMinds: ["Compare count and value side by side instead of treating them as interchangeable."],
		misconceptions: ["Most farms in a category need not produce most of the dollar value."],
		editorSummary: "Farm shares tell how common a type of operation is.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Is the denominator farms, acres, sales or production value?",
		uncertainty: "Production value is not the same as a physical quantity across commodities.",
		sources: [
			reference("Small Family Farms’ Shares of U.S. Farms and Value of Production", "USDA Economic Research Service", "https://ers.usda.gov/data-products/charts-of-note/114161", "Reports farm counts, acreage and production-value shares separately."),
			reference("Farms by Concentration of Market Value of Agricultural Products Sold", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1%2C_Chapter_1_US/st99_1_041_041.pdf", "Reports the fewest farms responsible for specified shares of product sales value.")
		]
	}),
	farmStatisticsEntry({
		slug: "-can-an-incorporated-farm-still-count-as-a-family-farm",
		title: "Can an incorporated farm still count as a family farm in USDA statistics?",
		bottomLine: "Yes. USDA's Economic Research Service classifies family farms by who owns most of the business, including the operator and qualifying relatives. A farm can be incorporated and still be family-owned under that definition. Legal organization, acreage and family ownership are separate characteristics.",
		stableCore: ["Family classification depends on majority ownership.", "A corporate legal form does not by itself determine who owns the farm."],
		openQuestions: ["Who holds the majority of the business?", "Is the source reporting legal structure or the USDA family-farm classification?"],
		whatWouldChangeMinds: ["Use the ownership definition when comparing family and nonfamily farms."],
		misconceptions: ["Corporation is not the opposite of family farm in USDA tables."],
		editorSummary: "Family classification depends on majority ownership.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Who holds the majority of the business?",
		uncertainty: "Definitions outside the cited USDA typology can differ.",
		sources: [
			reference("Farm Structure and Contracting", "USDA Economic Research Service", "https://ers.usda.gov/topics/farm-economy/farm-structure-and-organization/farm-structure-and-contracting", "Defines family ownership and income-based size classes."),
			reference("Family Farming in the United States", "USDA Economic Research Service", "https://ers.usda.gov/amber-waves/2014/march/family-farming-in-the-united-states", "Explains the family ownership definition and distinguishes legal forms.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-usda-classify-small-family-farms-by-acres",
		title: "Does USDA’s small family farm classification depend on acreage?",
		bottomLine: "Not in the Economic Research Service typology. It classifies size using gross cash farm income, which is measured before expenses. Acreage and income can differ widely by commodity or region, so a farm with fewer acres need not fall into a lower income-based size category.",
		stableCore: ["Gross cash farm income is not acreage or net profit.", "Acreage is reported separately as a physical size measure."],
		openQuestions: ["Does the table use the economic typology or acreage groups?", "Which income components are included in its size measure?"],
		whatWouldChangeMinds: ["Check the threshold and the reported farm-size measure before comparing groups."],
		misconceptions: ["A smaller acreage does not automatically mean a smaller USDA income class."],
		editorSummary: "Gross cash farm income is not acreage or net profit.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Does the table use the economic typology or acreage groups?",
		uncertainty: "Some other USDA tables group farms by acres or by sales rather than this typology.",
		sources: [
			reference("Farm Structure and Contracting", "USDA Economic Research Service", "https://ers.usda.gov/topics/farm-economy/farm-structure-and-organization/farm-structure-and-contracting", "Defines family ownership and income-based size classes."),
			reference("America’s Farms and Ranches at a Glance: 2025 Edition", "USDA Economic Research Service", "https://ers.usda.gov/publications/113786", "Applies the USDA typology to data from the annual Agricultural Resource Management Survey.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-a-cattle-inventory-count-all-cattle-sold-during-the-year",
		title: "Does a cattle inventory count all cattle sold during the year?",
		bottomLine: "No. Inventory is a count at a specified date. Sales are a flow over the year. A farm that sold animals before the inventory date may have them in its sales report but not in its inventory. The 2022 agricultural census asked for cattle and calves on the farm on December 31 separately from sales.",
		stableCore: ["Inventory is a snapshot, while sales cover a period.", "The same operation can report different figures for inventory and sales."],
		openQuestions: ["What date does the inventory use?", "What definition and period apply to the sales figure?"],
		whatWouldChangeMinds: ["Use livestock sales for annual sales volume and inventory for the dated head count."],
		misconceptions: ["Higher annual sales do not imply the same number of animals were present at year-end."],
		editorSummary: "Inventory is a snapshot, while sales cover a period.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "What date does the inventory use?",
		uncertainty: "Inventory dates and transaction rules can differ by source.",
		sources: [
			reference("2022 Census of Agriculture Report Form Guide", "USDA National Agricultural Statistics Service", "https://data.nass.usda.gov/AgCensus/Report_Form_and_Instructions/2022_Report_Form/2022_Census_of_Agriculture_Report_Form_Guide.pdf#page=43", "Distinguishes cattle present on December 31 from cattle sold in the reference year."),
			reference("2022 Census of Agriculture: U.S. National Level Data", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1%2C_Chapter_1_US/", "Provides separate tables for acreage, farms, livestock inventory and sales.")
		]
	}),
	farmStatisticsEntry({
		slug: "-does-d-in-a-usda-census-of-agriculture-table-mean-zero",
		title: "Does “D” in a USDA Census of Agriculture table mean zero?",
		bottomLine: "No. A value marked “(D)” is withheld to avoid revealing information about individual operations. The census uses a separate symbol for zero. A suppressed county value is therefore not evidence that the county had no farms, acreage or sales in that category.",
		stableCore: ["Disclosure suppression is different from a measured zero.", "The reason for withholding is documented in the table notes."],
		openQuestions: ["Which symbol is actually present in the table cell?", "Is a broader aggregate publicly reported?"],
		whatWouldChangeMinds: ["Use a published aggregate or report the value as withheld rather than replacing it with zero."],
		misconceptions: ["A suppressed cell does not establish that the underlying count is zero."],
		editorSummary: "Disclosure suppression is different from a measured zero.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Which symbol is actually present in the table cell?",
		uncertainty: "The authorized public table may not support fine-grained totals for the question.",
		sources: [
			reference("2022 Census of Agriculture Frequently Asked Questions", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/AgCensus/FAQ/2022/", "Explains the farm definition, reporting cycle and the meaning of disclosure symbols."),
			reference("2022 Census of Agriculture: U.S. National Level Data", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1%2C_Chapter_1_US/", "Provides separate tables for acreage, farms, livestock inventory and sales.")
		]
	}),
	farmStatisticsEntry({
		slug: "-are-annual-usda-farm-number-estimates-the-same-as-a-new-agriculture-census",
		title: "Are annual USDA farm-count estimates the same as a new agriculture census?",
		bottomLine: "No. The U.S. Census of Agriculture is conducted every five years. USDA also publishes yearly estimates of farm numbers and land in farms. A figure between census years can reflect the annual estimates program without a new census having taken place.",
		stableCore: ["The census is the periodic detailed enumeration program.", "Annual reports provide estimates for the years between censuses as well."],
		openQuestions: ["Is the figure from the census or the annual survey program?", "What year and geography are covered?"],
		whatWouldChangeMinds: ["Use the named release and its methodology when comparing annual and census figures."],
		misconceptions: ["A yearly number of farms does not imply a yearly Census of Agriculture."],
		editorSummary: "The census is the periodic detailed enumeration program.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Is the figure from the census or the annual survey program?",
		uncertainty: "Annual and census figures can differ in estimation or revision procedures.",
		sources: [
			reference("Guide to the Census of Agriculture", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Census_of_Agriculture/index.php", "Explains census coverage, reporting period and five-year cadence."),
			reference("Farms and Land in Farms 2025 Summary", "USDA National Agricultural Statistics Service", "https://www.nass.usda.gov/Publications/Todays_Reports/reports/fnlo0226.pdf", "Defines farms and farm acreage, and publishes annual farm counts and average sizes.")
		]
	}),
	farmStatisticsEntry({
		slug: "-is-farm-household-income-only-money-earned-from-farming",
		title: "Is farm household income only money earned from farming?",
		bottomLine: "No. USDA’s household income measure includes income from farming and from outside the farm. A household can receive wages from another job or other nonfarm income even if its farm business earns little that year. The business's result and the household's total income answer different questions.",
		stableCore: ["Household income can include off-farm sources.", "Business income describes the agricultural operation rather than all family income."],
		openQuestions: ["Does the table cover the business or the operator household?", "Is the figure farm, off-farm or total income?"],
		whatWouldChangeMinds: ["Use the household source categories before drawing conclusions about what supports the household."],
		misconceptions: ["A headline about farm household income is not a farm profit figure."],
		editorSummary: "Household income can include off-farm sources.",
		population: "U.S. farming operations, producers and households covered by the cited USDA releases.",
		scope: "Does the table cover the business or the operator household?",
		uncertainty: "Household income estimates vary by farm type and the population included.",
		sources: [
			reference("Farm Household Well-being: Income and Wealth in Context", "USDA Economic Research Service", "https://ers.usda.gov/topics/farm-economy/farm-household-well-being/income-and-wealth-in-context", "Defines household income across farm and nonfarm sources."),
			reference("Farming and Farm Income", "USDA Economic Research Service", "https://www.ers.usda.gov/data-products/ag-and-food-statistics-charting-the-essentials/farming-and-farm-income", "Distinguishes farm household and operation income figures.")
		]
	})
];
