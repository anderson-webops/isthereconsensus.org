import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:25:12.000Z";
const topicSlug = "climate-and-environment";

export const climateReportingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-atmospheric-carbon-dioxide-rise-even-when-emissions-fall",
		title: "Can atmospheric carbon dioxide rise even when emissions fall?",
		bottomLine: "Yes. A drop in emissions means less carbon dioxide is being added than before. If human activity still adds more than land and oceans take up, the amount in the atmosphere keeps rising.",
		stableCore: [
			"Emissions count the amount released over time. Concentration describes how much carbon dioxide is present in the air.",
			"Land and ocean uptake vary from one year to the next, so a change in the annual rise in concentration does not measure the emissions change by itself."
		],
		openQuestions: [
			"How large were the changes in both emissions and uptake that year?",
			"Is the concentration reported as a global mean or at one monitoring site?"
		],
		whatWouldChangeMinds: ["Compare the measured growth in atmospheric carbon dioxide with emissions inventories and independent estimates of land and ocean uptake."],
		misconceptions: ["A slower rise in concentration is not a decline in concentration."],
		editorSummary: "Annual emissions and atmospheric concentration measure different parts of the carbon balance.",
		population: "Global human-caused carbon dioxide emissions and atmospheric carbon dioxide.",
		scope: "Explain the distinction between a flow into the atmosphere and the amount already there.",
		excludedEvidence: ["Exclude forecasts of the effect of a particular national policy."],
		uncertainty: "Year-to-year variability in natural uptake can amplify or mask a change in the emissions rate.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Global Carbon Budget 2025", "Earth System Science Data", 2026, "https://essd.copernicus.org/articles/18/3211/2026/essd-18-3211-2026.html", "10.5194/essd-18-3211-2026", "Estimates separate carbon flows from human activities into the atmosphere and the land and ocean sinks.", "landmark_study", "supports", checkedAt),
			researchSource("NOAA Annual Greenhouse Gas Index", "NOAA Global Monitoring Laboratory", undefined, "https://www.gml.noaa.gov/aggi/aggi.html", "", "Explains the difference between the sustained buildup of carbon dioxide and variability in its annual growth rate.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-a-remaining-carbon-budget-measure",
		title: "What does a remaining carbon budget measure?",
		bottomLine: "It estimates how much more net carbon dioxide the world can emit from a stated date while keeping long-term warming below a specified level with a stated chance. It counts total emissions over time rather than setting a limit for one year.",
		stableCore: [
			"Global warming caused by carbon dioxide is approximately proportional to cumulative net emissions.",
			"A budget depends on the temperature goal, the chance of meeting it and assumptions about other greenhouse gases. Updating any of these can change the estimate."
		],
		openQuestions: [
			"What date, warming level and probability does the estimate use?",
			"What does it assume about warming from methane and other emissions?"
		],
		whatWouldChangeMinds: ["Compare estimates using the same start date, temperature threshold, probability and non-CO2 assumptions."],
		misconceptions: ["A budget estimate is not an exact deadline or a guarantee that warming will stay below the selected level."],
		editorSummary: "A remaining carbon budget expresses a cumulative emissions allowance conditional on a temperature goal and probability.",
		population: "Global remaining budgets for human-caused net carbon dioxide emissions.",
		scope: "Explain the meaning of a budget without quoting a changing remaining amount.",
		excludedEvidence: ["Exclude national allocations and forecasts of a date at which a particular budget runs out."],
		uncertainty: "Budgets depend on estimates of past warming, Earth system responses and future non-CO2 emissions.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Global Carbon and Other Biogeochemical Cycles and Feedbacks", "Intergovernmental Panel on Climate Change", 2021, "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-5/", "", "Explains why cumulative net CO2 emissions underpin remaining carbon budgets and identifies major uncertainties.", "technical_reference", "supports", checkedAt),
			researchSource("Climate Change 2021: The Physical Science Basis, Summary for Policymakers", "Intergovernmental Panel on Climate Change", 2021, "https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/", "", "Defines a carbon budget in terms of warming, a stated probability and non-CO2 climate influences.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-cleaner-electricity-grid-still-emit-more-carbon-dioxide",
		title: "Can a cleaner electricity grid still emit more carbon dioxide?",
		bottomLine: "Yes. If a grid emits less carbon dioxide per kilowatt-hour but generates substantially more electricity, its total emissions can rise. A 10% drop in emissions per unit and a 20% rise in generation would produce an 8% rise in total emissions.",
		stableCore: [
			"Total emissions equal average emissions intensity multiplied by the amount of electricity generated, when both cover the same system and time period.",
			"An intensity measure can show a shift toward lower-emissions generation without establishing that fossil generation or total emissions fell."
		],
		openQuestions: [
			"Are emissions counted where electricity is generated or where it is used?",
			"Are the two comparisons based on the same gases, dates and system boundaries?"
		],
		whatWouldChangeMinds: ["Check the reported generation and average emissions per unit against the total for the same boundary and year."],
		misconceptions: ["An improvement per unit does not establish a reduction in the total."],
		editorSummary: "Grid intensity and electricity output can move in opposite directions, with the total determined by their product.",
		population: "Electricity generation and carbon dioxide emissions for a defined grid or region.",
		scope: "Explain the relationship between average emissions intensity and total emissions.",
		excludedEvidence: ["Exclude estimating the emissions impact of one customer's decision to use more electricity."],
		uncertainty: "Imports, grid boundaries and the treatment of upstream emissions can alter a comparison.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Electricity 2025: Emissions", "International Energy Agency", 2025, "https://www.iea.org/reports/electricity-2025/emissions", "", "Defines power-sector intensity and reports an example in which intensity fell but total emissions rose.", "technical_reference", "supports", checkedAt),
			researchSource("Climate Change 2023: Synthesis Report, Summary for Policymakers", "Intergovernmental Panel on Climate Change", 2023, "https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/", "", "Assesses cases in which growing activity outweighed decreases in emissions intensity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-methane-have-different-carbon-dioxide-equivalent-values",
		title: "Why does methane have different carbon dioxide equivalent values?",
		bottomLine: "It depends on the time window. Methane has a strong effect soon after it is released, but most of that effect fades faster than the effect of carbon dioxide. A comparison over 20 years therefore gives methane more weight relative to carbon dioxide than one over 100 years.",
		stableCore: [
			"Global warming potential compares the accumulated effect of a pulse of gas with the effect of an equal mass of carbon dioxide over a chosen time.",
			"A carbon dioxide equivalent converts different gases into a common accounting unit. It does not mean those gases behave identically or cause the same temperature change at every point in time."
		],
		openQuestions: [
			"Which time horizon, gas origins and assessment values did the inventory use?",
			"Is the comparison about the effect over a time period or temperature at a specific future date?"
		],
		whatWouldChangeMinds: ["Compare methane's physical mass and the stated conversion factors before comparing reports that use different metrics."],
		misconceptions: ["Different carbon dioxide equivalent values can describe the same amount of methane under different conventions."],
		editorSummary: "Methane's carbon dioxide equivalent depends on the time horizon and the conversion convention.",
		population: "Emissions accounting for methane under global warming potential conventions.",
		scope: "Distinguish physical mass from a convention for comparing climate effects.",
		excludedEvidence: ["Exclude method choices for a specific compliance program and topical policy prescriptions."],
		uncertainty: "Different metrics prioritize different climate outcomes, and assessment estimates carry uncertainty.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Understanding Global Warming Potentials", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/ghgemissions/understanding-global-warming-potentials", "", "Explains why methane receives more weight on a 20-year global warming potential than on a 100-year one.", "technical_reference", "supports", checkedAt),
			researchSource("The Earth's Energy Budget, Climate Feedbacks, and Climate Sensitivity", "Intergovernmental Panel on Climate Change", 2021, "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/", "", "Tabulates metrics for multiple time horizons and distinguishes fossil and non-fossil methane assumptions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-national-emissions-tallies-change-when-they-account-for-trade",
		title: "Why do national emissions tallies change when they account for trade?",
		bottomLine: "A territorial tally counts emissions where they occur. A consumption footprint assigns emissions from producing goods and services to the place where they are ultimately used. Imported goods can therefore raise a consumption footprint without raising emissions inside the importing country.",
		stableCore: [
			"The same factory emissions can fall under the producer's territory or the buyer's consumption depending on which method is used.",
			"A consumption footprint can add emissions embodied in imports and remove those associated with exports. The adjustment changes the allocation, not the emissions themselves."
		],
		openQuestions: [
			"Are the two inventories comparing the same gases, sectors and international activities?",
			"How does the calculation estimate emissions from imported inputs and intermediate goods?"
		],
		whatWouldChangeMinds: ["Compare territorial and consumption-based figures built with compatible boundaries and trace the trade adjustment."],
		misconceptions: ["Adding territorial and consumption footprints together can count the same emissions twice."],
		editorSummary: "Trade shifts who is assigned production emissions under consumption accounting.",
		population: "National and regional emissions inventories using production and consumption boundaries.",
		scope: "Explain the trade adjustment and distinguish the questions the two totals answer.",
		excludedEvidence: ["Exclude responsibility judgments and predictions of the effect of trade policy."],
		uncertainty: "Supply-chain models and inventory boundary choices can change estimates, especially for specific products.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Greenhouse Gas Footprint Indicators", "Organisation for Economic Co-operation and Development", undefined, "https://www.oecd.org/en/data/datasets/greenhouse-gas-footprint-indicators.html", "", "Documents demand-based footprints using intercountry production networks and emissions accounts.", "technical_reference", "supports", checkedAt),
			researchSource("Consumption-based accounting of CO2 emissions", "Proceedings of the National Academy of Sciences", 2010, "https://doi.org/10.1073/pnas.0906974107", "10.1073/pnas.0906974107", "Demonstrates how international trade can shift national emissions balances under consumption accounting.", "landmark_study", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-climate-charts-use-different-zero-lines",
		title: "Why do climate charts use different zero lines?",
		bottomLine: "Zero usually means the average temperature for a chosen reference period. If one chart uses a warmer period as its reference, the same year's anomaly will look smaller there. Changing only that reference shifts the whole series without changing its trend.",
		stableCore: [
			"A temperature anomaly is a difference from a reference temperature. It is not the absolute temperature.",
			"Re-express both charts relative to the same baseline before comparing anomaly levels. Different data coverage or methods can still leave discrepancies."
		],
		openQuestions: [
			"Which years and geographic area define each baseline?",
			"Did the differences arise from the baseline alone or from a different dataset?"
		],
		whatWouldChangeMinds: ["Put the same data on both baselines and verify that differences between dates remain unchanged."],
		misconceptions: ["A lower anomaly on a chart with a different reference does not by itself mean less warming in the underlying observations."],
		editorSummary: "A baseline sets the zero for anomalies; shifting the baseline alone leaves the trend unchanged.",
		population: "Charts of global or regional temperature anomalies.",
		scope: "Explain the effect of an additive baseline change with otherwise identical observations.",
		excludedEvidence: ["Exclude combining incompatible regional or seasonal series as if they were the same dataset."],
		uncertainty: "Coverage, averaging and data processing can cause differences that a baseline adjustment cannot remove.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("GISTEMP Frequently Asked Questions", "NASA Goddard Institute for Space Studies", undefined, "https://data.giss.nasa.gov/gistemp/faq/index.html", "", "Explains why the anomaly level changes with the baseline while the trend does not.", "technical_reference", "supports", checkedAt),
			researchSource("State of the Global Climate 2024", "World Meteorological Organization", 2025, "https://wmo.int/sites/default/files/2025-03/WMO-1368-2024_en.pdf", "", "Expresses six global temperature data records relative to a shared 1850–1900 reference for comparison.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-one-year-above-1-5-celsius-mean-long-term-warming-has-crossed-that-level",
		title: "Does one year above 1.5°C mean long-term warming has crossed that level?",
		bottomLine: "No. One year can be warmer than the underlying trend because climate varies from year to year. A year above 1.5°C relative to preindustrial temperatures is important, but it does not alone establish that the long-term average has crossed 1.5°C.",
		stableCore: [
			"Annual anomalies combine long-term human-caused warming with short-term variation, including influences such as El Niño.",
			"The IPCC assesses future global warming levels using 20-year averages compared with the 1850–1900 period. Estimates of recent long-term warming can use more than one method."
		],
		openQuestions: [
			"What baseline and averaging window does the headline use?",
			"How sensitive is the estimate of sustained warming to the choice of method?"
		],
		whatWouldChangeMinds: ["Compare annual values with an explicitly defined long-term estimate drawn from several temperature records."],
		misconceptions: ["Crossing the level for a year is neither a declaration of a sustained crossing nor evidence that the risk is unimportant."],
		editorSummary: "A single hot year and a sustained global warming level describe different time scales.",
		population: "Global mean surface temperature relative to preindustrial conditions.",
		scope: "Explain why interpreting a single-year event requires a long-term comparison.",
		excludedEvidence: ["Exclude declaring a date for sustained exceedance or interpreting treaty compliance."],
		uncertainty: "Dataset uncertainty and the method used to estimate the recent long-term level affect the numerical result.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("State of the Global Climate 2024", "World Meteorological Organization", 2025, "https://wmo.int/sites/default/files/2025-03/WMO-1368-2024_en.pdf", "", "Distinguishes individual warm years from long-term warming levels and discusses monitoring approaches.", "technical_reference", "supports", checkedAt),
			researchSource("Global Climate Highlights 2024", "Copernicus Climate Change Service", 2025, "https://climate.copernicus.eu/global-climate-highlights-2024", "", "Documents a warm calendar year while presenting the longer-term temperature series separately.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-net-zero-carbon-dioxide-make-global-temperatures-fall-immediately",
		title: "Does net-zero carbon dioxide make global temperatures fall immediately?",
		bottomLine: "No. Global warming caused by carbon dioxide is expected to roughly stabilize after net CO2 emissions reach zero. That does not undo past warming. Changes in methane and other climate influences can still move total global temperature.",
		stableCore: [
			"Net-zero CO2 means human-caused CO2 releases are balanced by human-caused CO2 removals over a specified period.",
			"Ocean heat uptake and carbon uptake change over different time scales. Global temperature after net zero need not follow the same path as atmospheric CO2 concentration."
		],
		openQuestions: [
			"What happens to non-CO2 emissions after net zero is reached?",
			"How much net warming or cooling might persist during the decades after net zero?"
		],
		whatWouldChangeMinds: ["Compare scenarios that reach net-zero CO2 with different paths for other climate influences and state the resulting uncertainty."],
		misconceptions: ["Reaching net-zero CO2 does not reset the climate to its preindustrial state."],
		editorSummary: "The warming due to CO2 is expected to roughly stabilize at net zero rather than immediately reverse.",
		population: "Global mean temperature after sustained global net-zero CO2 emissions.",
		scope: "Distinguish stabilizing CO2-induced warming from immediate global cooling.",
		excludedEvidence: ["Exclude claims about the effects of a single firm's or country's net-zero pledge."],
		uncertainty: "The post-zero temperature response is uncertain and depends on other emissions and Earth system feedbacks.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Global Carbon and Other Biogeochemical Cycles and Feedbacks", "Intergovernmental Panel on Climate Change", 2021, "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-5/", "", "Assesses temperature and concentration behavior after net-zero CO2 emissions, including the effects of continued carbon uptake.", "technical_reference", "supports", checkedAt),
			researchSource("Climate Change 2023: Synthesis Report, Summary for Policymakers", "Intergovernmental Panel on Climate Change", 2023, "https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/", "", "Distinguishes net-zero CO2 from the broader changes needed across other greenhouse gases.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-climate-scenarios-predictions-of-what-will-happen",
		title: "Are climate scenarios predictions of what will happen?",
		bottomLine: "Scenarios describe possible futures under stated assumptions. A climate projection estimates what could happen to the climate in one of those futures. If emissions follow another path, the long-term outcome can differ.",
		stableCore: [
			"Two projections can differ because they assume different future emissions, because their models respond differently, or both.",
			"Near-term climate forecasts often start from conditions observed today. A long-term scenario comparison instead asks how climate responds to different future paths."
		],
		openQuestions: [
			"Which assumptions about emissions and land use drive the result?",
			"Is the reported range across scenarios, across models or within runs that use the same assumptions?"
		],
		whatWouldChangeMinds: ["Read the scenario and model documentation and compare runs that hold one source of uncertainty constant."],
		misconceptions: ["The middle scenario in a set is not automatically the most likely outcome."],
		editorSummary: "A projection is conditional on a specified scenario; the scenario is not a forecast of which path society will take.",
		population: "Scenario-based long-term climate projections.",
		scope: "Distinguish conditional modeling from a forecast of actual future conditions.",
		excludedEvidence: ["Exclude ranking scenario probabilities and judging a specific model's historical accuracy."],
		uncertainty: "Future emissions are uncertain, and model response and internal variability add uncertainty within a scenario.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Framing, Context and Methods", "Intergovernmental Panel on Climate Change", 2021, "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-1/", "", "Explains the what-if role of scenario assumptions in the physical-science assessment.", "technical_reference", "supports", checkedAt),
			researchSource("Climate Change 2022: Impacts, Adaptation and Vulnerability, Annex II: Glossary", "Intergovernmental Panel on Climate Change", 2022, "https://www.ipcc.ch/report/ar6/wg2/chapter/annex-ii/", "", "Defines scenarios, projections and predictions and explains how a projection differs from an initialized prediction.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-a-tonne-of-carbon-different-from-a-tonne-of-carbon-dioxide",
		title: "Why is a tonne of carbon different from a tonne of carbon dioxide?",
		bottomLine: "A tonne of carbon counts the carbon atoms alone. A tonne of carbon dioxide also includes the two oxygen atoms in each molecule. When one tonne of carbon is fully converted into carbon dioxide, it forms about 3.67 tonnes of carbon dioxide.",
		stableCore: [
			"The approximate molecular masses are 12 for carbon and 44 for carbon dioxide, giving a conversion factor of 44 divided by 12.",
			"Carbon dioxide equivalent is a separate unit that weights the climate effects of other gases. The molecular mass conversion alone does not convert methane or nitrous oxide into carbon dioxide equivalents."
		],
		openQuestions: [
			"Does the report use tonnes of carbon, tonnes of carbon dioxide or carbon dioxide equivalents?",
			"Does it count all carbon present or just the part that was fully oxidized?"
		],
		whatWouldChangeMinds: ["Check the reported quantity and units before converting; use the molecular mass ratio only for carbon contained in CO2."],
		misconceptions: ["The added mass when carbon burns comes from oxygen, rather than extra carbon appearing."],
		editorSummary: "Carbon mass and carbon dioxide mass differ by the oxygen contribution to the molecule.",
		population: "CO2 quantities expressed as mass of elemental carbon or mass of the full molecule.",
		scope: "Explain a unit conversion, not a complete estimate of fuel emissions.",
		excludedEvidence: ["Exclude assuming that all carbon in a material or process becomes CO2."],
		uncertainty: "The conversion is fixed for the specified masses; the fraction released as carbon dioxide is a separate estimate.",
		searchDatabases: ["Climate assessments, atmospheric observations and emissions-accounting methods"],
		sources: [
			researchSource("Greenhouse Gas Equivalencies Calculator: Calculations and References", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references", "", "Applies the 44-to-12 molecular weight ratio in carbon dioxide emission calculations.", "technical_reference", "supports", checkedAt),
			researchSource("Global Carbon and Other Biogeochemical Cycles and Feedbacks", "Intergovernmental Panel on Climate Change", 2021, "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-5/", "", "Uses matching carbon and carbon dioxide mass units for global carbon-cycle quantities.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
