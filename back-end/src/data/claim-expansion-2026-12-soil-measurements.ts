import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:54:30.000Z";
const topicSlug = "agriculture-and-food-systems";

export const soilMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-clay-soil-always-hold-more-water-that-plant-roots-can-use",
		title: "Does clay soil always hold more water that plant roots can use?",
		bottomLine: "No. Clay-rich soil can hold a lot of water, but some of it stays bound too tightly for roots to extract. The amount roots can use depends on how much remains after drainage and how much is still held when plants can no longer take it up readily.",
		stableCore: [
			"Available water capacity describes the difference between field capacity and the permanent wilting point.",
			"A medium-textured soil can supply more usable water than a very clayey one even when the clayey soil contains more total water."
		],
		openQuestions: [
			"How much water does the soil hold at each of the two reference points?",
			"How deep can roots reach in the actual profile?"
		],
		whatWouldChangeMinds: ["Compare measured water retention across the root zone rather than total moisture in one surface sample."],
		misconceptions: ["More water in the soil does not necessarily mean more water available to plants."],
		editorSummary: "Plant-available water depends on how tightly the soil holds it.",
		population: "Mineral soils with contrasting particle sizes.",
		scope: "Distinguish stored water from water available to roots.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Soil structure, rooting depth and the crop affect how much of the stored water is accessible.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Available Water Capacity", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/sites/default/files/2022-10/nrcs142p2_051590.pdf", "", "Defines available water capacity and shows how soil texture affects it.", "technical_reference", "supports", checkedAt),
			researchSource("Soil Basics: Texture, Structure, and Pore Space", "University of Maryland Extension", undefined, "https://www.extension.umd.edu/resource/soil-basics-texture-structure-and-pore-space", "", "Describes how different pores affect both drainage and water retention.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-soils-with-the-same-texture-absorb-water-at-different-rates",
		title: "Can two soils with the same texture absorb water at different rates?",
		bottomLine: "Yes. Texture describes how much sand, silt and clay a soil contains. Structure describes how those particles group together and form connected pores. Two samples with the same texture can have very different pathways for water.",
		stableCore: [
			"Root channels and gaps between aggregates can admit water quickly where they are connected to the surface.",
			"Traffic or other disturbance can close some of these pathways without changing the percentages of sand, silt and clay."
		],
		openQuestions: [
			"Do the soils differ in compaction, aggregation or surface cover?",
			"Were the infiltration measurements made at comparable starting moisture levels?"
		],
		whatWouldChangeMinds: ["Measure infiltration under matched conditions and compare the pore structure and surface condition of each soil."],
		misconceptions: ["A textural name alone does not determine the rate at which water enters soil."],
		editorSummary: "Structure and connected pore space can distinguish soils of the same texture.",
		population: "Soils with similar particle-size distributions but different physical condition.",
		scope: "Distinguish texture from structure and infiltration.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Initial moisture and slow layers below the surface can also influence measured rates.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Soil Basics: Texture, Structure, and Pore Space", "University of Maryland Extension", undefined, "https://www.extension.umd.edu/resource/soil-basics-texture-structure-and-pore-space", "", "Separates particle-size composition from aggregation and describes their effects on infiltration.", "technical_reference", "supports", checkedAt),
			researchSource("Soil Compaction", "University of Minnesota Extension", undefined, "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/soil-compaction", "", "Explains how compaction changes pore space and water movement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-thin-soil-crust-increase-runoff-even-when-the-soil-below-is-dry",
		title: "Can a thin soil crust increase runoff even when the soil below is dry?",
		bottomLine: "Yes. If a crust slows entry at the surface, rain can arrive faster than it penetrates and move across the surface. That can happen before the soil underneath has filled with water.",
		stableCore: [
			"Raindrop impact can break apart exposed aggregates. Fine particles can block the openings at the surface and form a seal.",
			"A dry layer below a crust can still absorb water if it reaches that layer. Runoff by itself does not show whether the entire profile is saturated."
		],
		openQuestions: [
			"Is a seal visible at the surface?",
			"Does the rain intensity exceed the surface infiltration rate?"
		],
		whatWouldChangeMinds: ["Compare entry rates through intact and unsealed surface patches under comparable moisture and rainfall conditions."],
		misconceptions: ["Dry soil below the surface does not guarantee that rain can enter rapidly."],
		editorSummary: "A thin surface seal can control infiltration into a drier underlying soil.",
		population: "Exposed soils subject to surface sealing during rain or irrigation.",
		scope: "Explain infiltration-limited runoff rather than assume all ponding has the same cause.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "The effect depends on texture, surface cover, rainfall and the strength of the seal.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Soil Crusts", "USDA Natural Resources Conservation Service", undefined, "https://nrcs.usda.gov/sites/default/files/2022-10/Soil%20Crusts.pdf", "", "Explains how rain can disrupt aggregates, seal surface pores and lower infiltration.", "technical_reference", "supports", checkedAt),
			researchSource("Soil Erosion: Causes and Effects", "Government of Ontario", undefined, "https://www.ontario.ca/page/soil-erosion-causes-and-effects", "", "Connects crust formation to reduced infiltration and describes the role of ground cover.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-one-bulk-density-cutoff-enough-to-identify-compaction-in-all-soils",
		title: "Is one bulk density cutoff enough to identify compaction in all soils?",
		bottomLine: "No. Bulk density is the dry mass of soil per unit volume, including its pores. Sandy and clayey soils can have different normal bulk densities. Interpret a reading in light of the soil's texture, depth and the condition of nearby comparable soil.",
		stableCore: [
			"Compaction can reduce large pores used by roots and water even if the texture has not changed.",
			"Root restriction may also reflect dry soil or a naturally dense layer, so bulk density and observations of roots can tell different parts of the story."
		],
		openQuestions: [
			"What soil texture and depth does the reading represent?",
			"How does it compare with a similar layer outside the traffic path?"
		],
		whatWouldChangeMinds: ["Compare matched measurements and look for independent signs such as root shapes or restricted water entry."],
		misconceptions: ["A bulk density that is typical for one soil may be restrictive in another."],
		editorSummary: "Bulk density interpretation requires soil context and a comparison.",
		population: "Agricultural soils evaluated for compaction or restricted rooting.",
		scope: "Avoid applying one density threshold across unlike soils.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Indicators and thresholds vary between textures and sampling depths.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Soil Compaction", "University of Minnesota Extension", undefined, "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/soil-compaction", "", "Describes texture differences, pore changes and root restriction in compacted soil.", "technical_reference", "supports", checkedAt),
			researchSource("Soil Compaction", "North Dakota State University Extension", undefined, "https://www.ndsu.edu/agriculture/ag-hub/ag-topics/crop-production/soil-health/aggregation-erosion/soil-compaction", "", "Explains the physical indicators and practical interpretation of field compaction.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-one-mixed-soil-sample-reveal-every-low-nutrient-spot-in-a-field",
		title: "Can one mixed soil sample reveal every low-nutrient spot in a field?",
		bottomLine: "No. A composite sample combines soil taken from several places. Its result represents the mixture, so a small area with a low reading can be masked by higher readings from other parts of the field.",
		stableCore: [
			"Composite sampling is useful for characterizing a relatively uniform management area.",
			"A separate sample from a distinct zone preserves the local result. Comparing samples also requires a consistent depth and method."
		],
		openQuestions: [
			"Were distinct soil or management zones combined in one sample?",
			"Were the portions taken to the depth used to interpret the lab result?"
		],
		whatWouldChangeMinds: ["Test defined zones separately and compare their results with the composite."],
		misconceptions: ["A composite value does not describe the spread of values among its sampling locations."],
		editorSummary: "A mixed sample summarizes a sampled area but cannot show where values differ.",
		population: "Composite agronomic soil tests from cultivated fields.",
		scope: "Distinguish representative averages from maps of local variability.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Reliability depends on how the cores were selected and how uniform the sampled area was.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Sampling Soils for Testing", "University of Wisconsin–Madison Division of Extension", undefined, "https://cropsandsoils.extension.wisc.edu/articles/sampling-soils-for-testing/", "", "Discusses variability, sampling grids and matching sampling depth to calibration.", "technical_reference", "supports", checkedAt),
			researchSource("Soil Sampling Depth and Collection Techniques for Soil Fertility and Soil Health Testing", "University of Missouri Extension", undefined, "https://extension.missouri.edu/publications/g9070", "", "Describes composite sampling, management zones and consistency of sampling depth.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-soil-phosphorus-numbers-directly-comparable-between-labs",
		title: "Are soil phosphorus numbers directly comparable between labs?",
		bottomLine: "Not always. Labs can use different chemicals to extract phosphorus from soil. The tests can produce different numbers on the same sample, and each number needs to be interpreted against guidance calibrated for that method.",
		stableCore: [
			"A routine extractable-phosphorus test is an index for interpreting nutrient availability, not a count of all phosphorus atoms in the sample.",
			"Matching units does not make different extractants equivalent. Some regions publish comparisons for particular soil and test combinations."
		],
		openQuestions: [
			"Which extractant and reporting units did each lab use?",
			"Is there a conversion validated for these methods and soils?"
		],
		whatWouldChangeMinds: ["Reanalyze split samples using a consistent method and compare interpretations calibrated for the crop and region."],
		misconceptions: ["A difference between two test numbers may reflect the procedure rather than a change in the field."],
		editorSummary: "Soil test phosphorus is method-dependent and requires calibrated interpretation.",
		population: "Agronomic laboratory tests for extractable soil phosphorus.",
		scope: "Distinguish method effects from nutrient changes and unit conversions.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Agreement between tests depends on the extractants and soil properties.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Soil Testing Lab Selection and Recommended Analytical Methods for Oregon", "Oregon State University Extension Service", undefined, "https://extension.oregonstate.edu/catalog/em-9423-soil-testing-lab-selection-recommended-analytical-methods-oregon", "", "Describes method selection and the need to calibrate soil tests against crop response.", "technical_reference", "supports", checkedAt),
			researchSource("Interpreting Soil Phosphorus and Potassium Tests", "University of Delaware Cooperative Extension", undefined, "https://www.udel.edu/academics/colleges/canr/cooperative-extension/fact-sheets/interpreting-soil-phosphorus-and-potassium-tests/", "", "Explains how methods and units cause numerical differences between laboratory results.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-soils-with-the-same-ph-need-different-amounts-of-lime",
		title: "Can two soils with the same pH need different amounts of lime?",
		bottomLine: "Yes. The pH reading tells you how acidic the soil is under the test conditions. It does not show how strongly the soil resists a change. Two soils at the same pH can have different stores of acidity associated with clay and organic matter.",
		stableCore: [
			"A buffer test helps estimate the soil's reserve acidity and how strongly it resists a pH change.",
			"Lime requirement also depends on the target pH and the depth that the recommendation is intended to cover."
		],
		openQuestions: [
			"Were both results obtained by the same pH method?",
			"What target pH and buffer result apply to each soil?"
		],
		whatWouldChangeMinds: ["Compare the laboratory buffer measurements and recommendations for the same crop and sampling depth."],
		misconceptions: ["Equal starting pH does not imply equal resistance to pH change."],
		editorSummary: "Buffering explains why matching soil pH does not imply matching lime needs.",
		population: "Acid mineral soils tested for agricultural lime requirement.",
		scope: "Distinguish acidity measured by pH from reserve acidity and a crop-specific recommendation.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Laboratories use different buffer tests and calibration systems.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Explanation of Soil Tests", "Virginia Cooperative Extension", undefined, "https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/452/452-701/452-701.html", "", "Explains why two soils at the same pH can have different reserve acidity and lime requirements.", "technical_reference", "supports", checkedAt),
			researchSource("Soil pH", "University of Illinois Extension", undefined, "https://extension.illinois.edu/crops/soil-ph", "", "Separates the use of measured soil pH and buffer tests in lime recommendations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-high-soil-salinity-reading-show-that-sodium-is-the-problem",
		title: "Does a high soil salinity reading show that sodium is the problem?",
		bottomLine: "No. Electrical conductivity indicates how well a soil extract carries current, which depends on dissolved ions collectively. It does not identify how much is sodium or whether sodium is high relative to calcium and magnesium.",
		stableCore: [
			"Salinity and sodicity describe different properties of soil. A sample can be high in dissolved salts without an unusually high sodium balance.",
			"A separate index, the sodium adsorption ratio, helps characterize the sodium condition of the soil solution."
		],
		openQuestions: [
			"What extraction method was used for the conductivity reading?",
			"Are sodium, calcium and magnesium results reported for the same extract?"
		],
		whatWouldChangeMinds: ["Compare conductivity with ion-specific measurements and the sodium adsorption ratio."],
		misconceptions: ["Conductivity alone cannot identify which ions dominate the sample."],
		editorSummary: "A high conductivity identifies a salinity signal, not its composition or a sodicity diagnosis.",
		population: "Soil salinity and sodium-status tests on laboratory extracts.",
		scope: "Separate total dissolved salt effects from sodium balance.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Extraction conditions and soil chemistry affect how results should be compared.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Soil Survey Manual", "USDA Natural Resources Conservation Service", 2017, "https://www.nrcs.usda.gov/sites/default/files/2022-09/The-Soil-Survey-Manual.pdf", "", "Distinguishes salinity classes based on conductivity from sodium status described by a separate ratio.", "technical_reference", "supports", checkedAt),
			researchSource("Soil Survey Field and Laboratory Methods Manual", "USDA Natural Resources Conservation Service", 2014, "https://www.nrcs.usda.gov/sites/default/files/2023-01/SSIR51.pdf", "", "Describes conductivity and soluble salt tests and separate evaluation of sodicity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-higher-carbon-percentage-prove-that-a-field-stores-more-soil-carbon",
		title: "Does a higher carbon percentage prove that a field stores more soil carbon?",
		bottomLine: "No. A percentage is the amount of carbon per unit mass of soil. The carbon stored per hectare also depends on how much soil is included in the sampled layer. Changes in density can alter that relationship.",
		stableCore: [
			"To estimate an amount per area, researchers combine concentration with soil mass over a defined layer and account for coarse fragments where relevant.",
			"When treatments change bulk density, equal-depth samples may represent different masses. Comparing an equivalent soil mass can help separate that effect from a change in carbon."
		],
		openQuestions: [
			"Do both measurements represent comparable soil layers or masses?",
			"Were bulk density and coarse fragments measured using compatible methods?"
		],
		whatWouldChangeMinds: ["Calculate stocks on matching depth and mass bases where appropriate and compare uncertainties."],
		misconceptions: ["A higher percentage in the surface sample does not establish an increase across the whole soil profile."],
		editorSummary: "Carbon concentration and carbon stock are different quantities.",
		population: "Agricultural soil carbon sampling and comparisons through time or between plots.",
		scope: "Distinguish carbon per unit mass from stock per unit area.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Small changes are hard to separate from variation across locations, depths and visits.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Protocol for Measurement, Monitoring, Reporting and Verification of Soil Organic Carbon in Agricultural Landscapes", "Food and Agriculture Organization", undefined, "https://www.fao.org/fileadmin/user_upload/GSP/MRV/GSP_MRV_Protocol_A4_EN_002.pdf", "", "Documents soil stock calculation using concentration, soil mass and sampling information.", "technical_reference", "supports", checkedAt),
			researchSource("Estimating Soil Organic Carbon Stocks in Fixed Depth and Fixed Mass of Soil", "Oklahoma State University Extension", undefined, "https://extension.okstate.edu/fact-sheets/estimating-soil-organic-carbon-stocks-in-fixed-depth-and-fixed-mass-of-soil", "", "Explains the differences between fixed-depth and equivalent-mass estimates.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-single-high-soil-respiration-reading-prove-the-soil-is-healthier",
		title: "Does a single high soil respiration reading prove the soil is healthier?",
		bottomLine: "No. The reading measures carbon dioxide leaving the soil during the test. Roots and organisms can contribute, and the rate can change with moisture and temperature. It is one indicator to compare under similar conditions.",
		stableCore: [
			"The test reflects current biological activity as well as the immediate measurement conditions.",
			"A higher rate in one test does not by itself show that soil carbon is increasing, that nutrients are adequate or that soil structure improved."
		],
		openQuestions: [
			"Were temperature and moisture comparable across readings?",
			"What do other indicators and repeated measurements show?"
		],
		whatWouldChangeMinds: ["Repeat measurements under documented conditions and compare them with other soil functions and carbon stock data."],
		misconceptions: ["A temporary rise in respiration is not a complete measure of soil quality or long-term carbon balance."],
		editorSummary: "Respiration reflects both soil activity and the conditions during measurement.",
		population: "Agricultural soil respiration measurements interpreted as soil indicators.",
		scope: "Explain interpretation without using a single reading as an overall health diagnosis.",
		excludedEvidence: ["Exclude extrapolating a single sample to unmeasured areas or replacing a regionally calibrated field recommendation."],
		uncertainty: "Rates vary with roots, season, moisture, temperature and test protocol.",
		searchDatabases: ["Agricultural extension, soil survey methods and field measurement protocols"],
		sources: [
			researchSource("Soil Respiration", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/sites/default/files/2022-10/soil_respiration.pdf", "", "Describes soil surface carbon dioxide release and its dependence on soil conditions.", "technical_reference", "supports", checkedAt),
			researchSource("Soil Quality Test Kit Guide", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/sites/default/files/2022-10/Soil%20Quality%20Test%20Kit%20Guide.pdf", "", "Discusses variability in respiration tests and the effects of measurement conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
