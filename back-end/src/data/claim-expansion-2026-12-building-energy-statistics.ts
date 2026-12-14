import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:16:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function buildingEnergyEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["U.S. Energy Information Administration commercial building surveys and ENERGY STAR benchmark technical references"],
		excludedEvidence: ["Exclude claims of actual energy savings or certification for particular buildings based on ratings or benchmarks alone."]
	}, checkedAt);
}

export const buildingEnergyStatisticsClaims = [
	buildingEnergyEntry({
		slug: "can-a-building-with-lower-energy-use-intensity-use-more-energy-overall",
		title: "Can a building with lower energy use intensity use more energy overall?",
		bottomLine: "Yes. Energy use intensity is annual energy divided by floor area. A 100,000-square-foot building at 40 kBtu per square foot uses twice as much energy as a 25,000-square-foot building at 80. Compare total energy for the whole building and intensity when size is part of the comparison.",
		stableCore: ["Energy use intensity divides by floor area.", "Total annual energy depends on both intensity and area."],
		openQuestions: ["Did the buildings use the same definition of floor area?", "Are both values site energy or both source energy?"],
		whatWouldChangeMinds: ["Read the intensity alongside the area and the absolute annual total."],
		misconceptions: ["A lower intensity does not necessarily mean a smaller energy total."],
		editorSummary: "Energy use intensity divides by floor area.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Did the buildings use the same definition of floor area?",
		uncertainty: "Energy use intensity alone does not control for every difference in building operations.",
		sources: [
			reference("What Is Energy Use Intensity?", "ENERGY STAR", "https://www.energystar.gov/buildings/benchmark/understand-metrics/what-eui", "Defines the energy-to-floor-area ratio and distinguishes site and source metrics."),
			reference("CBECS Terminology", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/terminology.php", "Defines aggregate intensity, site electricity and primary energy terminology.")
		]
	}),
	buildingEnergyEntry({
		slug: "-is-a-commercial-building-energy-intensity-average-a-simple-average-of-buildings",
		title: "Is aggregate commercial building energy intensity a simple average of buildings?",
		bottomLine: "No. The U.S. Energy Information Administration usually reports aggregate intensity as total energy divided by total floor area. A large building contributes more floor area and therefore has more influence than a small one. Taking an average of separate building intensities gives a different statistic unless the weighting happens to agree.",
		stableCore: ["Aggregate energy intensity uses pooled energy and floor area.", "An unweighted building average gives each building equal influence."],
		openQuestions: ["Was the intensity pooled or averaged across buildings?", "How much floor area does each building represent in the survey?"],
		whatWouldChangeMinds: ["Use the formula and sample weights documented for the published figure."],
		misconceptions: ["An average per square foot is not necessarily the average value for one building."],
		editorSummary: "Aggregate energy intensity uses pooled energy and floor area.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Was the intensity pooled or averaged across buildings?",
		uncertainty: "Some reports publish medians or property-level averages instead.",
		sources: [
			reference("CBECS Terminology", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/terminology.php", "Defines aggregate intensity, site electricity and primary energy terminology."),
			reference("What Is Energy Use Intensity?", "ENERGY STAR", "https://www.energystar.gov/buildings/benchmark/understand-metrics/what-eui", "Defines the energy-to-floor-area ratio and distinguishes site and source metrics.")
		]
	}),
	buildingEnergyEntry({
		slug: "-is-site-energy-the-same-as-source-energy-for-a-building",
		title: "Is site energy the same as source energy for a building?",
		bottomLine: "No. Site energy is used at the building. Source energy also accounts for the energy used to produce and deliver the energy it receives. Electricity can therefore have a higher source value than the energy recorded at the outlet. Keep the same accounting boundary when comparing two buildings.",
		stableCore: ["Site energy describes use at the property boundary.", "Source energy includes upstream conversion and delivery requirements."],
		openQuestions: ["Which boundary does the benchmark use?", "Which fuels and electricity factors are applied?"],
		whatWouldChangeMinds: ["Use the same site or source basis on both sides of an energy comparison."],
		misconceptions: ["A source-energy figure is not the building's utility-meter total."],
		editorSummary: "Site energy describes use at the property boundary.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Which boundary does the benchmark use?",
		uncertainty: "Conversion factors depend on the benchmarking system and its assumptions.",
		sources: [
			reference("Portfolio Manager Technical Reference: Source Energy", "ENERGY STAR", "https://portfoliomanager.energystar.gov/pdf/reference/Source%20Energy.pdf", "Explains the building boundary, conversion factors and upstream energy."),
			reference("CBECS Terminology", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/terminology.php", "Defines aggregate intensity, site electricity and primary energy terminology.")
		]
	}),
	buildingEnergyEntry({
		slug: "-does-equal-building-electricity-use-mean-equal-greenhouse-gas-emissions",
		title: "Does equal building electricity use mean equal greenhouse gas emissions?",
		bottomLine: "Not necessarily. The same number of kilowatt-hours can have different associated emissions where the grid generation mix differs. Building emissions tools can also distinguish location-based estimates from estimates based on qualifying electricity purchases. Compare figures calculated with the same method before attributing differences to building efficiency.",
		stableCore: ["Electricity use and the emissions assigned to it are different quantities.", "The accounting method and emissions factors affect the comparison."],
		openQuestions: ["Which grid region and year supply the emissions factor?", "Is the inventory location-based or market-based?"],
		whatWouldChangeMinds: ["Compare matching emissions methods and energy data."],
		misconceptions: ["Equal electricity use does not imply equal emissions under different factors."],
		editorSummary: "Electricity use and the emissions assigned to it are different quantities.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Which grid region and year supply the emissions factor?",
		uncertainty: "Electricity emissions estimates depend on the data and boundary used.",
		sources: [
			reference("How Portfolio Manager Calculates Emissions", "ENERGY STAR", "https://www.energystar.gov/buildings/benchmark/understand-metrics/how", "Describes building-associated greenhouse gas accounting and emissions factors."),
			reference("Portfolio Manager Technical Reference: Green Power", "ENERGY STAR", "https://portfoliomanager.energystar.gov/pdf/reference/Green%20Power.pdf", "Distinguishes market-based from location-based emissions.")
		]
	}),
	buildingEnergyEntry({
		slug: "-does-an-energy-star-score-of-75-mean-a-building-uses-75-percent-less-energy",
		title: "Does an ENERGY STAR score of 75 mean a building uses 75% less energy?",
		bottomLine: "No. The building score shows how its adjusted energy performance ranks against similar buildings. A score of 75 is roughly the top quartile, not a percentage reduction in energy use. To find how much less energy the building used, compare its energy quantity to a clearly defined baseline.",
		stableCore: ["A building score is a relative ranking against peers.", "A percentage reduction compares energy amounts to a baseline."],
		openQuestions: ["Which building group is used for the comparison?", "Does the question ask about rank or actual change in energy use?"],
		whatWouldChangeMinds: ["Use matched energy totals for savings rather than subtracting or reinterpreting scores."],
		misconceptions: ["A score of 75 does not mean a 75% energy saving."],
		editorSummary: "A building score is a relative ranking against peers.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Which building group is used for the comparison?",
		uncertainty: "The models differ by property type and can be updated.",
		sources: [
			reference("How the 1–100 ENERGY STAR Score Is Calculated", "ENERGY STAR", "https://www.energystar.gov/buildings/benchmark/understand-metrics/how-score-calculated", "Explains the score's relative peer comparison and the benchmark model."),
			reference("Analyze Benchmarking Results", "ENERGY STAR", "https://www.energystar.gov/buildings/benchmark/analyze-benchmarking-results", "Distinguishes scores, other intensity metrics and benchmark improvement targets.")
		]
	}),
	buildingEnergyEntry({
		slug: "-does-a-high-energy-star-score-automatically-certify-a-building",
		title: "Does a high ENERGY STAR score automatically certify a building?",
		bottomLine: "No. A score of at least 75 can make a commercial building eligible to apply, but certification also requires verification and approval. The ENERGY STAR program awards certification annually. A score reported without the certification year or status is therefore not proof that certification was awarded.",
		stableCore: ["A score and an awarded certification are separate records.", "The application requires verification by an eligible licensed professional."],
		openQuestions: ["Was a certification application actually approved?", "What year does the certification cover?"],
		whatWouldChangeMinds: ["Check the certification record rather than the benchmark score alone."],
		misconceptions: ["Reaching 75 does not automatically put a building in the certified registry."],
		editorSummary: "A score and an awarded certification are separate records.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Was a certification application actually approved?",
		uncertainty: "A past certification does not establish current-year certification.",
		sources: [
			reference("ENERGY STAR Certification for Buildings", "ENERGY STAR", "https://www.energystar.gov/buildings/building-recognition/building-certification", "Explains score eligibility, independent verification and annual certification."),
			reference("How to Apply for ENERGY STAR Certification", "ENERGY STAR", "https://www.energystar.gov/buildings/building-recognition/building-certification/how-apply", "Details application and verification after a qualifying score.")
		]
	}),
	buildingEnergyEntry({
		slug: "-is-weather-normalized-building-energy-use-the-actual-metered-amount",
		title: "Is weather-normalized building energy use the amount actually metered?",
		bottomLine: "No. Weather normalization estimates what the building would have used under typical local weather, based on how its energy use varies with temperature. The result can differ from the metered total in an unusually cold or hot year. It does not, by itself, remove changes in how the building was operated.",
		stableCore: ["Metered energy reflects actual conditions during the period.", "Weather normalization applies a modeled weather adjustment."],
		openQuestions: ["How unusual was the weather relative to the reference?", "Did occupancy or operating hours also change?"],
		whatWouldChangeMinds: ["Read metered and weather-normalized values alongside the operational record."],
		misconceptions: ["A normalized figure is not a second utility reading."],
		editorSummary: "Metered energy reflects actual conditions during the period.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "How unusual was the weather relative to the reference?",
		uncertainty: "The usefulness of normalization depends on the quality of the energy and weather relationship.",
		sources: [
			reference("Portfolio Manager Technical Reference: Climate and Weather", "ENERGY STAR", "https://portfoliomanager.energystar.gov/pdf/reference/Climate%20and%20Weather.pdf", "Explains the model used to adjust actual consumption to typical local weather."),
			reference("Portfolio Manager Help", "ENERGY STAR", "https://portfoliomanager.energystar.gov/pm/help?lang=en", "Defines weather-normalized energy and treatment of building operating conditions.")
		]
	}),
	buildingEnergyEntry({
		slug: "-does-a-missing-energy-star-building-score-mean-the-building-is-inefficient",
		title: "Does a missing ENERGY STAR building score mean the building is inefficient?",
		bottomLine: "No. A building can have no score because its property type is ineligible or the tool lacks the required data. It can still have reported energy use intensity or other measures. Interpret the missing score as a scoring or data limitation unless there is separate evidence about performance.",
		stableCore: ["The scoring model is available only where eligibility conditions are met.", "Other benchmarks can exist without a score."],
		openQuestions: ["Is the property type eligible for this score?", "Are the required energy and operating inputs present?"],
		whatWouldChangeMinds: ["Check score eligibility and use an appropriate benchmark where scoring is unavailable."],
		misconceptions: ["An absent score is not equivalent to a low score."],
		editorSummary: "The scoring model is available only where eligibility conditions are met.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Is the property type eligible for this score?",
		uncertainty: "Eligibility can depend on the mix of uses and completeness of data.",
		sources: [
			reference("Eligibility Criteria for the 1–100 ENERGY STAR Score", "ENERGY STAR", "https://www.energystar.gov/buildings/benchmark/understand-metrics/score-criteria", "Explains which property types and inputs can qualify for scoring."),
			reference("Analyze Benchmarking Results", "ENERGY STAR", "https://www.energystar.gov/buildings/benchmark/analyze-benchmarking-results", "Distinguishes scores, other intensity metrics and benchmark improvement targets.")
		]
	}),
	buildingEnergyEntry({
		slug: "-does-the-us-commercial-buildings-energy-survey-cover-only-businesses",
		title: "Does the U.S. Commercial Buildings Energy Consumption Survey cover only businesses?",
		bottomLine: "No. The Energy Information Administration classifies buildings by their main activity for this survey. Eligible commercial buildings can include schools, hospitals and places of worship, not just privately run shops and offices. The survey's definition describes the use of the building rather than whether it operates for profit.",
		stableCore: ["Commercial in CBECS includes institutional as well as business functions.", "Buildings must meet the survey's scope and size criteria."],
		openQuestions: ["What activity category does the building fall into?", "Does the building meet the survey's minimum coverage criteria?"],
		whatWouldChangeMinds: ["Check the survey's activity definitions before comparing business-only totals."],
		misconceptions: ["A government or nonprofit building can qualify for this commercial survey."],
		editorSummary: "Commercial in CBECS includes institutional as well as business functions.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "What activity category does the building fall into?",
		uncertainty: "Mixed-use buildings are classified using the survey's stated activity rules.",
		sources: [
			reference("Frequently Asked Questions About CBECS", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/faq.php", "Describes building eligibility, study population, energy sources, and sources of consumption data."),
			reference("CBECS Building Type Definitions", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/building-type-definitions.php", "Defines commercial categories including civic, educational, health and religious uses.")
		]
	}),
	buildingEnergyEntry({
		slug: "-is-the-number-of-us-commercial-buildings-the-number-eia-interviewed",
		title: "Is EIA’s national commercial building count the number of buildings it interviewed?",
		bottomLine: "No. The Commercial Buildings Energy Consumption Survey uses a probability sample to estimate the number of eligible buildings nationwide. Each responding building can represent multiple buildings through its survey weight. The published national total is a population estimate rather than the number of completed interviews.",
		stableCore: ["A probability sample represents a wider population.", "Adjusted survey weights are used to estimate the total."],
		openQuestions: ["Is the table reporting observations or weighted totals?", "What building categories and regions are in the sample?"],
		whatWouldChangeMinds: ["Use the sampling documentation to interpret totals and uncertainty."],
		misconceptions: ["Millions of represented buildings do not imply millions of interviews."],
		editorSummary: "A probability sample represents a wider population.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Is the table reporting observations or weighted totals?",
		uncertainty: "Weights and response adjustments depend on the survey round.",
		sources: [
			reference("Frequently Asked Questions About CBECS", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/faq.php", "Describes building eligibility, study population, energy sources, and sources of consumption data."),
			reference("How We Chose Buildings for the 2018 CBECS", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/reports/2018/methodology/sampling.php", "Explains sample selection and estimates based on adjusted sample weights.")
		]
	}),
	buildingEnergyEntry({
		slug: "-are-commercial-building-heating-and-lighting-totals-metered-separately-in-the-eia-survey",
		title: "Are commercial building heating and lighting totals metered separately in the EIA survey?",
		bottomLine: "Not generally. The Energy Information Administration combines building and energy data with models to estimate how much was used for heating, lighting and other purposes. The resulting national end-use totals are estimates, not readings from separate meters for each activity in every building.",
		stableCore: ["Building totals and end-use estimates answer different questions.", "Engineering and survey inputs help allocate energy to uses."],
		openQuestions: ["Which components of the estimate are modeled?", "What assumptions were used about equipment and operating hours?"],
		whatWouldChangeMinds: ["Use a building's own end-use measurements if the question concerns its actual equipment loads."],
		misconceptions: ["An estimated heating share is not a nationwide meter reading for heating."],
		editorSummary: "Building totals and end-use estimates answer different questions.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Which components of the estimate are modeled?",
		uncertainty: "End-use estimates vary in accuracy and scope with survey data and model choices.",
		sources: [
			reference("How We Estimated Energy End-Use Consumption in the 2018 CBECS", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/reports/2018/estimated-end-use.php", "Describes how end-use estimates are modeled from building and energy data."),
			reference("How We Collected Data Using the 2018 CBECS Buildings Survey", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/reports/2018/data-collection-buildings.php", "Describes the building survey and its fuel and equipment inputs.")
		]
	}),
	buildingEnergyEntry({
		slug: "-does-sum-of-major-fuels-in-cbecs-cover-every-energy-source",
		title: "Does “sum of major fuels” in CBECS cover every energy source?",
		bottomLine: "No. The Energy Information Administration uses that label for site electricity, natural gas, fuel oil and district heat. A survey can collect information about other sources such as propane without including their amounts in this total. Check the category definition before reading it as all energy used.",
		stableCore: ["The major-fuels subtotal has a defined list of energy sources.", "Information on whether a source is used is distinct from including it in that subtotal."],
		openQuestions: ["Which energy sources appear in the reported total?", "Is a fuel missing from the subtotal or absent at the building?"],
		whatWouldChangeMinds: ["Reconcile energy categories before comparing with an all-fuel inventory."],
		misconceptions: ["A label reading major fuels does not mean every source is included."],
		editorSummary: "The major-fuels subtotal has a defined list of energy sources.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Which energy sources appear in the reported total?",
		uncertainty: "Coverage can differ between CBECS data products and other energy surveys.",
		sources: [
			reference("Frequently Asked Questions About CBECS", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/faq.php", "Describes building eligibility, study population, energy sources, and sources of consumption data."),
			reference("Guide to the 2012 Commercial Buildings Energy Consumption Survey", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/data/2012/guide.php", "Defines the sum of major fuels measure and other source entries.")
		]
	}),
	buildingEnergyEntry({
		slug: "-do-commercial-buildings-survey-totals-equal-commercial-energy-sales-totals",
		title: "Do commercial building energy surveys and commercial energy sales measure the same thing?",
		bottomLine: "Not exactly. The building survey groups energy use by the type of building. Supply statistics can group sales by classified customer accounts. For example, a meter account's classification may not match the main activity of the building. The two totals can differ even when each is correctly calculated.",
		stableCore: ["Building-based and account-based reporting have different units.", "Some energy sources and activities have different coverage in the two products."],
		openQuestions: ["Is the quantity allocated to a building or a supplier account?", "Which fuels and sector definitions do the tables include?"],
		whatWouldChangeMinds: ["Match fuel and sector coverage before comparing totals."],
		misconceptions: ["All commercial sales are not necessarily sales to buildings classified as commercial by the survey."],
		editorSummary: "Building-based and account-based reporting have different units.",
		population: "Commercial and institutional buildings covered by U.S. energy surveys and benchmarking tools.",
		scope: "Is the quantity allocated to a building or a supplier account?",
		uncertainty: "Differences in boundaries and data collection can affect both levels and trends.",
		sources: [
			reference("Relationship of CBECS to EIA Supply Surveys", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/relationship-to-eia-supply-surveys.php", "Explains why commercial sector supply and building-based consumption figures differ."),
			reference("Frequently Asked Questions About CBECS", "U.S. Energy Information Administration", "https://www.eia.gov/consumption/commercial/faq.php", "Describes building eligibility, study population, energy sources, and sources of consumption data.")
		]
	})
];
