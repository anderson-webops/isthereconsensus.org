import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:52:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function waterEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["U.S. Geological Survey National Water Availability Assessment, modeled water-use data and historical withdrawal inventories"],
		excludedEvidence: ["Exclude interpretations that equate different water-use measures or combine totals with mismatched accounting boundaries."]
	}, checkedAt);
}

export const waterUseStatisticsClaims = [
	waterEntry({
		slug: "is-water-withdrawal-the-same-as-water-consumption",
		title: "Is water withdrawal the same as water consumption?",
		bottomLine: "No. A withdrawal takes water from a source, while consumptive use is the part that does not return to the immediate water environment. Some water evaporates or becomes part of a crop or product; some returns to a river or aquifer. The volume withdrawn can therefore be much larger than the volume consumed.",
		stableCore: ["Withdrawal describes water taken from a source.", "Consumption excludes water returned to the immediate water environment."],
		openQuestions: ["Where and when does the water return?", "What geographic area does the estimate cover?"],
		whatWouldChangeMinds: ["Use both withdrawal and consumption figures when comparing demands on a source."],
		misconceptions: ["Withdrawal is not a synonym for water permanently lost."],
		editorSummary: "Withdrawal describes water taken from a source.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Where and when does the water return?",
		uncertainty: "Local accounting boundaries can affect how a transfer or return is classified.",
		sources: [
			reference("Water-Use Terms and Concepts", "U.S. Geological Survey", "https://pubs.usgs.gov/chapter11/chapter11M.html", "Defines withdrawal, consumptive use, return flow and transfer."),
			reference("Water Use Across the Conterminous United States, Water Years 2010–20", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/pp1894D/full", "Compares water-use categories, cooling systems, irrigation and modeled public supply.")
		]
	}),
	waterEntry({
		slug: "does-public-supply-water-withdrawal-only-count-household-use",
		title: "Does public-supply water withdrawal count only household use?",
		bottomLine: "No. A public supplier can withdraw water for delivery to homes, businesses and other customers. Some water can also be used by the system or lost in distribution. Household deliveries are a separate measure from the full volume a utility takes from a source.",
		stableCore: ["Public supply describes who withdraws the water.", "Domestic delivery describes water delivered for household use."],
		openQuestions: ["Is the number a withdrawal or a delivery?", "Which users and system uses are included?"],
		whatWouldChangeMinds: ["Use domestic deliveries when estimating water delivered to homes."],
		misconceptions: ["A public-supply withdrawal total is not a residential meter total."],
		editorSummary: "Public supply describes who withdraws the water.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Is the number a withdrawal or a delivery?",
		uncertainty: "Suppliers and reports may differ in how they allocate deliveries.",
		sources: [
			reference("Public Supply and Domestic Water Use in the United States, 2015", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2017/1131/ofr20171131.pdf", "Defines household deliveries and self-supplied domestic withdrawals."),
			reference("Water Use Across the Conterminous United States, Water Years 2010–20", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/pp1894D/full", "Compares water-use categories, cooling systems, irrigation and modeled public supply.")
		]
	}),
	waterEntry({
		slug: "do-household-water-use-totals-include-private-wells",
		title: "Do household water-use totals include private wells?",
		bottomLine: "They can. The U.S. Geological Survey's total domestic use combines water delivered by public suppliers and water households obtain themselves, usually from private wells. A figure specifically for domestic deliveries includes only the public-supply part. Check which population a per-person rate uses.",
		stableCore: ["Self-supplied households withdraw water directly for their own use.", "Domestic deliveries are only one component of total domestic use."],
		openQuestions: ["Is the figure for all households or only public-supply customers?", "Does the population denominator match those water volumes?"],
		whatWouldChangeMinds: ["Match the delivery and withdrawal categories to the population covered."],
		misconceptions: ["Utility billing totals do not include households using their own wells."],
		editorSummary: "Self-supplied households withdraw water directly for their own use.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Is the figure for all households or only public-supply customers?",
		uncertainty: "Self-supply may rely on estimates where meters are not available.",
		sources: [
			reference("Public Supply and Domestic Water Use in the United States, 2015", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2017/1131/ofr20171131.pdf", "Defines household deliveries and self-supplied domestic withdrawals."),
			reference("Estimated Use of Water in the United States in 2015", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/1441/circ1441.pdf", "Documents the domestic, public supply and other national accounting categories.")
		]
	}),
	waterEntry({
		slug: "can-adding-public-withdrawals-and-household-deliveries-count-the-same-water-twice",
		title: "Can adding public withdrawals and household deliveries count the same water twice?",
		bottomLine: "Yes. A utility can first withdraw water and then deliver part of it to households. These numbers describe different steps for the same water. Adding that delivery to the utility withdrawal would double-count it if the goal is to total withdrawals from the environment.",
		stableCore: ["Withdrawal and delivery are separate points in the accounting chain.", "A delivery need not involve another removal from the environment."],
		openQuestions: ["Is the goal to total withdrawals or end uses?", "Are the supply and delivery rows already tied to the same withdrawals?"],
		whatWouldChangeMinds: ["Trace each flow before combining withdrawals with deliveries."],
		misconceptions: ["A water sale is not necessarily a new withdrawal."],
		editorSummary: "Withdrawal and delivery are separate points in the accounting chain.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Is the goal to total withdrawals or end uses?",
		uncertainty: "Transfers and distribution losses can prevent the individual flow totals from matching.",
		sources: [
			reference("Concepts, Approaches, and Methods for Determining Water Use", "U.S. Geological Survey", "https://pubs.usgs.gov/chapter11/chapter11B.html", "Traces the difference between withdrawals, deliveries, transfers, reuse and instream use."),
			reference("Water Use Across the Conterminous United States, Water Years 2010–20", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/pp1894D/full", "Compares water-use categories, cooling systems, irrigation and modeled public supply.")
		]
	}),
	waterEntry({
		slug: "can-water-be-withdrawn-from-one-watershed-and-used-in-another",
		title: "Can water be withdrawn from one watershed and used in another?",
		bottomLine: "Yes. A canal, tunnel or pipe can move water across a drainage divide. Figures by place of use can then show demand in the receiving watershed, while a withdrawal inventory can show the volume taken in the source watershed. The distinction matters when comparing maps with local supply.",
		stableCore: ["The source location and the place of use can differ.", "An interbasin transfer moves water across drainage boundaries."],
		openQuestions: ["Does the map show withdrawals or modeled use at the destination?", "At what watershed scale is the transfer reported?"],
		whatWouldChangeMinds: ["Locate both the source and the destination before comparing local totals."],
		misconceptions: ["A map of where water is used does not identify every source it came from."],
		editorSummary: "The source location and the place of use can differ.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Does the map show withdrawals or modeled use at the destination?",
		uncertainty: "Transfers can appear within a single region or across regions depending on the map scale.",
		sources: [
			reference("Water Use Across the Conterminous United States, Water Years 2010–20", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/pp1894D/full", "Compares water-use categories, cooling systems, irrigation and modeled public supply."),
			reference("Water Availability in the U.S.: Modeling Water Use", "U.S. Geological Survey", "https://water.usgs.gov/vizlab/water-availability/07-water-use", "Distinguishes places of use from withdrawals and explains modeled daily averages.")
		]
	}),
	waterEntry({
		slug: "do-total-water-withdrawals-include-salty-water",
		title: "Do total water withdrawals include salty water?",
		bottomLine: "They can. The U.S. Geological Survey's all-water withdrawal totals include fresh and saline water where reported. Some power plants, for example, withdraw saline water for cooling. A decline in the all-water total is not enough to show the same decline in freshwater demand.",
		stableCore: ["Water source and salinity are separate attributes.", "A fresh-only total excludes the saline part."],
		openQuestions: ["Is the table for freshwater or all water?", "Which categories account for the saline volume?"],
		whatWouldChangeMinds: ["Use the freshwater subtotal when the question is demand on freshwater sources."],
		misconceptions: ["Total withdrawals should not all be attributed to freshwater."],
		editorSummary: "Water source and salinity are separate attributes.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Is the table for freshwater or all water?",
		uncertainty: "Reported categories and salinity treatment depend on the data release.",
		sources: [
			reference("Total Water Use in the United States", "U.S. Geological Survey", "https://www.usgs.gov/water-science-school/science/total-water-use-united-states", "Reports freshwater and saline-water withdrawals separately in the national water summary."),
			reference("Withdrawal and Consumption of Water by Thermoelectric Power Plants in the United States, 2015", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/sir20195103", "Analyzes power plant withdrawals and consumption by water source and cooling method.")
		]
	}),
	waterEntry({
		slug: "can-a-power-plant-withdraw-less-water-but-consume-a-larger-fraction",
		title: "Can a power plant withdraw less water but consume a larger fraction?",
		bottomLine: "Yes. A recirculating cooling system typically withdraws less water than once-through cooling. It can lose a larger share of the water it withdraws to evaporation. A larger consumed fraction does not by itself establish a larger volume consumed, since the starting withdrawal can be smaller.",
		stableCore: ["Recirculating systems reuse some cooling water inside the plant.", "Evaporation can make consumption a larger share of a smaller withdrawal."],
		openQuestions: ["Are withdrawals or consumption being compared, and per unit of what?", "Do the plants use the same source and cooling technology?"],
		whatWouldChangeMinds: ["Compare both consumption and withdrawals per comparable amount of generation."],
		misconceptions: ["A higher percentage consumed does not mean a higher total volume consumed."],
		editorSummary: "Recirculating systems reuse some cooling water inside the plant.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Are withdrawals or consumption being compared, and per unit of what?",
		uncertainty: "Cooling type, location and operating conditions affect both volumes.",
		sources: [
			reference("Water Use Across the Conterminous United States, Water Years 2010–20", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/pp1894D/full", "Compares water-use categories, cooling systems, irrigation and modeled public supply."),
			reference("Withdrawal and Consumption of Water by Thermoelectric Power Plants in the United States, 2015", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/sir20195103", "Analyzes power plant withdrawals and consumption by water source and cooling method.")
		]
	}),
	waterEntry({
		slug: "is-all-the-water-passing-through-a-hydropower-turbine-a-withdrawal",
		title: "Is all the water passing through a hydropower turbine a withdrawal?",
		bottomLine: "No. The U.S. Geological Survey distinguishes instream use from withdrawals. Water passing through turbines and continuing downstream can be counted as instream use rather than included in offstream withdrawal totals. This accounting distinction does not rule out effects on river flows or reservoir evaporation.",
		stableCore: ["Instream use can be quantified separately from withdrawals.", "Water passed through turbines is not automatically counted in a national withdrawal total."],
		openQuestions: ["Does the project divert water away from the channel?", "Is the report measuring flow through equipment or taking water from a source?"],
		whatWouldChangeMinds: ["Use the matching accounting category when comparing hydropower with other uses."],
		misconceptions: ["Remaining outside an offstream total does not establish that a dam has no effect on water availability."],
		editorSummary: "Instream use can be quantified separately from withdrawals.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Does the project divert water away from the channel?",
		uncertainty: "Project design and reporting boundaries determine how water movements are categorized.",
		sources: [
			reference("Concepts, Approaches, and Methods for Determining Water Use", "U.S. Geological Survey", "https://pubs.usgs.gov/chapter11/chapter11B.html", "Traces the difference between withdrawals, deliveries, transfers, reuse and instream use."),
			reference("Water-Use Terms and Concepts", "U.S. Geological Survey", "https://pubs.usgs.gov/chapter11/chapter11M.html", "Defines withdrawal, consumptive use, return flow and transfer.")
		]
	}),
	waterEntry({
		slug: "does-irrigation-consumptive-use-include-rain-falling-on-crops",
		title: "Does irrigation consumptive use include rain falling directly on crops?",
		bottomLine: "Not in the U.S. Geological Survey's crop irrigation model. That estimate isolates the part of crop and soil water loss supplied by irrigation from streams, other surface waters or aquifers. Rain and snow falling directly on the field can also support plant growth and evaporation, but their contribution is left out of the irrigation figure.",
		stableCore: ["Total crop evapotranspiration can involve water from several sources.", "This irrigation measure separates withdrawals used by crops from direct precipitation."],
		openQuestions: ["Does the chart show total water loss to the atmosphere or only the irrigation share?", "How does the model distinguish irrigation from precipitation?"],
		whatWouldChangeMinds: ["Use the modeled irrigation share when estimating consumptive use of withdrawn water."],
		misconceptions: ["A wet field's total evaporation is not all attributable to irrigation."],
		editorSummary: "Total crop evapotranspiration can involve water from several sources.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Does the chart show total water loss to the atmosphere or only the irrigation share?",
		uncertainty: "Dividing observed water loss among sources requires a model.",
		sources: [
			reference("Crop Irrigation Consumptive Water-Use Model", "U.S. Geological Survey", "https://water.usgs.gov/nwaa-data/data/water-use/wu-irrigation-cu/wu-irrigation-cu_README.html", "Defines irrigation consumption separately from direct rain or snow."),
			reference("Irrigation Water Use", "U.S. Geological Survey", "https://www.usgs.gov/mission-areas/water-resources/science/irrigation-water-use/", "Describes measured and modeled irrigation sources, area and consumption.")
		]
	}),
	waterEntry({
		slug: "does-an-annual-gallons-per-day-water-use-estimate-show-the-busiest-day",
		title: "Does an annual gallons-per-day water-use estimate show the busiest day?",
		bottomLine: "No. A year-level figure expressed in gallons per day summarizes the period as a daily average. Actual demand can vary across seasons or days. Two watersheds with the same annual average can have different peak demands, and a monthly average still cannot identify a specific daily peak.",
		stableCore: ["The unit per day does not establish the time resolution of the input data.", "Monthly and annual averages are different from the largest daily value."],
		openQuestions: ["What period was used to calculate the average?", "Are actual daily measurements available for the source?"],
		whatWouldChangeMinds: ["Use a finer timescale and enough observations to estimate peaks."],
		misconceptions: ["An annual average is not a daily maximum or a daily measurement."],
		editorSummary: "The unit per day does not establish the time resolution of the input data.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "What period was used to calculate the average?",
		uncertainty: "The available time resolution varies by dataset and use category.",
		sources: [
			reference("Water Availability in the U.S.: Modeling Water Use", "U.S. Geological Survey", "https://water.usgs.gov/vizlab/water-availability/07-water-use", "Distinguishes places of use from withdrawals and explains modeled daily averages."),
			reference("Accessing Water Use Data", "U.S. Geological Survey", "https://www.usgs.gov/mission-areas/water-resources/science/accessing-water-use-data/", "Lists the modeled sectors, geographic coverage and reporting time steps.")
		]
	}),
	waterEntry({
		slug: "is-reclaimed-wastewater-a-new-withdrawal-from-a-river-or-aquifer",
		title: "Is reclaimed wastewater a new withdrawal from a river or aquifer?",
		bottomLine: "Not when treated wastewater is sent directly for another use. A facility can use that supply instead of taking more water from a river or aquifer. Reports can show reclaimed water deliveries separately from fresh withdrawals, so a total for water used in an activity can include more than its new withdrawals.",
		stableCore: ["Direct reuse can provide a supply without another withdrawal from a natural source.", "Reclaimed deliveries and fresh withdrawals are different accounting flows."],
		openQuestions: ["Was the water reused directly or returned to a source before later withdrawal?", "Does the reported use total include reclaimed water alongside withdrawals?"],
		whatWouldChangeMinds: ["Track the reclaimed-water component separately before estimating new demand on natural sources."],
		misconceptions: ["All water delivered for a use need not be newly withdrawn water."],
		editorSummary: "Direct reuse can provide a supply without another withdrawal from a natural source.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Was the water reused directly or returned to a source before later withdrawal?",
		uncertainty: "The treatment depends on the flow path and the reporting definition.",
		sources: [
			reference("Concepts, Approaches, and Methods for Determining Water Use", "U.S. Geological Survey", "https://pubs.usgs.gov/chapter11/chapter11B.html", "Traces the difference between withdrawals, deliveries, transfers, reuse and instream use."),
			reference("Estimated Use of Water in the United States in 2015", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/1441/circ1441.pdf", "Documents the domestic, public supply and other national accounting categories.")
		]
	}),
	waterEntry({
		slug: "do-newer-modeled-water-use-totals-cover-every-historical-category",
		title: "Do newer modeled U.S. water-use totals cover every historical category?",
		bottomLine: "No. A newer Geological Survey assessment models public supply, crop irrigation, and thermoelectric use across the lower 48 states. The 2015 compilation also reports categories such as mining, livestock and aquaculture. Comparing the totals without aligning categories and geography could create a false trend.",
		stableCore: ["The modeled assessment and historical compilation have different coverage.", "A missing sector can mean it was outside the model, not that its water use was zero."],
		openQuestions: ["Do the totals cover the same categories and geographic areas?", "Was each value measured, compiled or modeled?"],
		whatWouldChangeMinds: ["Compare matching sectors and geography before drawing a trend from the two products."],
		misconceptions: ["A later date does not guarantee broader coverage."],
		editorSummary: "The modeled assessment and historical compilation have different coverage.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Do the totals cover the same categories and geographic areas?",
		uncertainty: "The Data Companion may release new categories over time.",
		sources: [
			reference("Accessing Water Use Data", "U.S. Geological Survey", "https://www.usgs.gov/mission-areas/water-resources/science/accessing-water-use-data/", "Lists the modeled sectors, geographic coverage and reporting time steps."),
			reference("Summary of Estimated Water Use in the United States in 2015", "U.S. Geological Survey", "https://www.usgs.gov/publications/summary-estimated-water-use-united-states-2015", "Summarizes the eight withdrawal categories of the historical compilation.")
		]
	}),
	waterEntry({
		slug: "does-more-irrigated-land-always-mean-more-water-withdrawn-for-irrigation",
		title: "Does more irrigated land always mean more water withdrawn for irrigation?",
		bottomLine: "No. The total depends on the acres irrigated and how much water is needed per acre. More rainfall can reduce the irrigation needed, while a dry year or a change in the crops grown can increase that need. A larger irrigated area alone does not show how much water was withdrawn.",
		stableCore: ["Irrigated area and the application rate both affect total demand.", "Weather and crop mix can change the amount needed per acre."],
		openQuestions: ["Did water applied per acre change?", "Were rainfall and crops comparable between the periods?"],
		whatWouldChangeMinds: ["Compare acreage and irrigation rates using the same geographic and seasonal coverage."],
		misconceptions: ["An acreage total does not provide a withdrawal volume by itself."],
		editorSummary: "Irrigated area and the application rate both affect total demand.",
		population: "Water withdrawals, consumption and uses tracked in U.S. Geological Survey data.",
		scope: "Did water applied per acre change?",
		uncertainty: "Withdrawals can also depend on losses while moving water to a field.",
		sources: [
			reference("Water Use Across the Conterminous United States, Water Years 2010–20", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/pp1894D/full", "Compares water-use categories, cooling systems, irrigation and modeled public supply."),
			reference("Irrigation Water Use", "U.S. Geological Survey", "https://www.usgs.gov/mission-areas/water-resources/science/irrigation-water-use/", "Describes measured and modeled irrigation sources, area and consumption.")
		]
	})
];
