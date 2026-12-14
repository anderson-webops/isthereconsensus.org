import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:10:50.000Z";
const topicSlug = "energy-and-infrastructure";

export const buildingEnvelopeClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-ach50-tell-you-how-much-outdoor-air-enters-a-home-day-to-day",
		title: "Does ACH50 tell you how much outdoor air enters a home day to day?",
		bottomLine: "No. ACH50 reports leakage with a test fan holding a pressure difference of 50 pascals. Day-to-day air exchange depends on weather, fans and open windows as well as the building’s leaks.",
		stableCore: [
			"The test pressure provides a common reference for comparing airtightness.",
			"A gap can carry different amounts of air at different pressures."
		],
		openQuestions: [
			"Were windows or fans operating during the period of interest?",
			"Was air exchange measured in the same season?"
		],
		whatWouldChangeMinds: ["Compare the test result with an air-exchange measurement under the conditions of interest."],
		misconceptions: ["An ACH50 of 4 does not mean the home normally exchanges four house volumes of air each hour."],
		editorSummary: "ACH50 measures airtightness at a specified pressure, not everyday outdoor-air exchange.",
		population: "Residential enclosure tests and normal operating conditions.",
		scope: "Distinguish measured airtightness from real-world air exchange.",
		excludedEvidence: ["Exclude fixed conversions to day-to-day ventilation."],
		uncertainty: "Actual air exchange varies over the day and across seasons.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Enclosure Leakage Test", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/enclosure-leakage-test", "", "Defines ACH50 at an imposed test pressure.", "technical_reference", "supports", checkedAt),
			researchSource("Building Science Introduction: Air Flow", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/information/building-science-introduction-air-flow", "", "Explains the pressures that drive airflow during normal use.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-homes-with-the-same-ach50-have-different-blower-door-airflows",
		title: "Can two homes with the same ACH50 have different blower-door airflows?",
		bottomLine: "Yes. ACH50 divides blower-door airflow by the tested volume. A home with twice the tested volume needs twice the airflow to have the same ACH50.",
		stableCore: [
			"CFM50 is the airflow in cubic feet per minute at 50 pascals.",
			"ACH50 equals CFM50 times 60 divided by tested volume in cubic feet."
		],
		openQuestions: [
			"Which spaces counted toward the reported volume?",
			"Were both tests run with comparable boundaries?"
		],
		whatWouldChangeMinds: ["Check the recorded airflow and volume for both homes."],
		misconceptions: ["Equal ACH50 does not mean equal test airflow."],
		editorSummary: "ACH50 accounts for the size of the tested enclosure.",
		population: "Homes reporting leakage at 50 pascals.",
		scope: "Explain how test volume changes the normalized result.",
		excludedEvidence: ["Exclude estimating the size of individual gaps from ACH50."],
		uncertainty: "The comparison depends on consistent measurement of the tested volume.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Enclosure Leakage Test", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/enclosure-leakage-test", "", "Gives the formula for converting CFM50 to ACH50.", "technical_reference", "supports", checkedAt),
			researchSource("Building Science Introduction: Air Flow", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/information/building-science-introduction-air-flow", "", "Explains how the building enclosure defines the boundary for airflow.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-blower-door-number-tell-you-where-a-home-leaks",
		title: "Can a blower-door number tell you where a home leaks?",
		bottomLine: "No. The airflow reading tells you how much air passes through the tested enclosure in total. A separate inspection can help locate individual leaks while the fan makes them easier to detect.",
		stableCore: [
			"Different patterns of openings can produce the same total result.",
			"Repeating the test after repairs can show how total leakage changed."
		],
		openQuestions: [
			"Which suspected gaps connect to outdoors or unconditioned space?",
			"Did a local inspection identify the same gaps before and after repair?"
		],
		whatWouldChangeMinds: ["Pair the test result with observations at suspected leaks."],
		misconceptions: ["The most visible gap is not necessarily the largest contributor to the reading."],
		editorSummary: "A blower-door reading totals leakage without locating it.",
		population: "Homes tested for whole-enclosure air leakage.",
		scope: "Separate aggregate airflow from leak location.",
		excludedEvidence: ["Exclude estimates of airflow at a particular gap from aggregate readings."],
		uncertainty: "Inspection conditions affect which gaps are detectable.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Enclosure Leakage Test", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/enclosure-leakage-test", "", "Describes the enclosure test’s aggregate measurement.", "technical_reference", "supports", checkedAt),
			researchSource("Look for Missing Insulation Using Thermal Imaging", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/diy-guides/look-missing-insulation-using-thermal-imaging", "", "Shows how thermal inspection during depressurization can help locate suspected leaks.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-windy-day-make-the-same-house-draftier",
		title: "Can a windy day make the same house draftier?",
		bottomLine: "Yes. Wind changes the pressure on different sides of a house. Even if the gaps stay the same, more air can pass through some of them, and the direction of flow can change as the wind shifts.",
		stableCore: [
			"An exposed wall can experience a different pressure from a sheltered one.",
			"Temperature differences and indoor fans can also drive airflow."
		],
		openQuestions: [
			"Which sides face the wind when the draft appears?",
			"Was an exhaust fan or air handler running?"
		],
		whatWouldChangeMinds: ["Compare drafts at the same opening under different wind and fan conditions."],
		misconceptions: ["A stronger draft does not necessarily mean a new gap formed."],
		editorSummary: "Wind can change leakage airflow without changing the gaps.",
		population: "Houses exposed to changing wind.",
		scope: "Explain why drafts differ with weather.",
		excludedEvidence: ["Exclude predicting whole-house leakage from wind speed alone."],
		uncertainty: "Shielding, wind direction and locations of gaps affect the result.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Building Science Introduction: Air Flow", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/information/building-science-introduction-air-flow", "", "Explains wind pressure around buildings and its effect on airflow.", "technical_reference", "supports", checkedAt),
			researchSource("Single-Zone Stack-Dominated Infiltration Modeling", "Lawrence Berkeley National Laboratory", undefined, "https://eta-publications.lbl.gov/sites/default/files/max_sherman_-_single-zone_stack-dominated_infiltration_modeling.pdf", "", "Treats wind and the stack effect as distinct drivers of infiltration.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-outdoor-air-leak-in-downstairs-and-indoor-air-leak-out-upstairs",
		title: "Why can outdoor air leak in downstairs and indoor air leak out upstairs?",
		bottomLine: "When a home is warmer than the outdoors, the indoor air is less dense. The resulting pressure difference can draw air through lower gaps and push air out through higher ones. This is called the stack effect.",
		stableCore: [
			"The pressure difference generally grows with height and the temperature difference.",
			"If indoor air is cooler than outdoor air, the stack effect can reverse."
		],
		openQuestions: [
			"Where are the largest gaps relative to the building’s height?",
			"Are wind or fans stronger than the stack effect at the time?"
		],
		whatWouldChangeMinds: ["Compare indoor and outdoor pressure at different heights."],
		misconceptions: ["Air can leak in and out at different heights at the same time."],
		editorSummary: "The stack effect can drive inward and outward flow at different heights.",
		population: "Heated or cooled buildings with openings at different heights.",
		scope: "Explain how differences in air density affect vertical leakage.",
		excludedEvidence: ["Exclude using the stack effect alone to predict flow at one opening."],
		uncertainty: "Wind, fans and the distribution of gaps can shift or overwhelm the pattern.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Building Science Introduction: Air Flow", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/information/building-science-introduction-air-flow", "", "Explains how density differences create stack pressure that varies with height.", "technical_reference", "supports", checkedAt),
			researchSource("Single-Zone Stack-Dominated Infiltration Modeling", "Lawrence Berkeley National Laboratory", undefined, "https://eta-publications.lbl.gov/sites/default/files/max_sherman_-_single-zone_stack-dominated_infiltration_modeling.pdf", "", "Analyzes how air density and the distribution of leaks affect stack-driven airflow.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-sealing-drafts-remove-the-need-for-ventilation",
		title: "Does sealing drafts remove the need for ventilation?",
		bottomLine: "No. Air sealing limits outdoor air coming in through random gaps. Ventilation brings outdoor air in on purpose or removes stale indoor air. An airtight home still needs a way to exchange air.",
		stableCore: [
			"Air through gaps varies with wind and temperature.",
			"A ventilation system can supply outdoor air at a planned rate."
		],
		openQuestions: [
			"How does the home get outdoor air after sealing?",
			"Was the delivered ventilation airflow measured?"
		],
		whatWouldChangeMinds: ["Assess the home’s outdoor-air supply after changes to the enclosure."],
		misconceptions: ["A lower blower-door result does not demonstrate better ventilation."],
		editorSummary: "Airtightness and planned outdoor airflow serve different purposes.",
		population: "Residential air sealing and outdoor-air ventilation.",
		scope: "Separate enclosure tightness from planned air exchange.",
		excludedEvidence: ["Exclude prescribing a rate for a particular dwelling."],
		uncertainty: "Actual air exchange depends on operation, system design and weather.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("HVAC Whole-House Ventilation", "U.S. Department of Energy", undefined, "https://bsesc.energy.gov/energy-basics/hvac-whole-house-ventilation-0", "", "Describes planned ventilation as a separate function from airtight construction.", "technical_reference", "supports", checkedAt),
			researchSource("Whole-House Ventilation Strategies for New Homes", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/whole-house-ventilation-strategies-new-homes", "", "Explains how different systems provide controlled ventilation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-bathroom-exhaust-fan-ventilate-the-whole-house",
		title: "Does a bathroom exhaust fan ventilate the whole house?",
		bottomLine: "A bathroom fan usually runs for short periods to remove moisture and odors near their source. It can also be part of a whole-home ventilation system if it is designed and operated for that purpose.",
		stableCore: [
			"Local exhaust targets one room or activity.",
			"Air removed by an exhaust fan must be replaced, whether through openings or a supply system."
		],
		openQuestions: [
			"Is the fan set up for intermittent or whole-home use?",
			"Where does replacement air come from?"
		],
		whatWouldChangeMinds: ["Check the system design and delivered airflow before treating a bathroom fan as whole-home ventilation."],
		misconceptions: ["A fan in the bathroom does not establish the overall ventilation rate."],
		editorSummary: "Local exhaust and whole-home ventilation can share equipment but have different jobs.",
		population: "Homes with bathroom exhaust fans.",
		scope: "Distinguish intermittent local exhaust from ongoing whole-home ventilation.",
		excludedEvidence: ["Exclude choosing a fan or specifying a required rate."],
		uncertainty: "Dual-purpose operation depends on the design and controls.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("HVAC Whole-House Ventilation", "U.S. Department of Energy", undefined, "https://bsesc.energy.gov/energy-basics/hvac-whole-house-ventilation-0", "", "Distinguishes intermittent local exhaust from whole-home ventilation.", "technical_reference", "supports", checkedAt),
			researchSource("Addressing Indoor Environmental Concerns During Remodeling", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/indoor-air-quality-iaq/addressing-indoor-environmental-concerns-during-remodeling", "", "Notes that bathroom fans can be part of a system serving the whole house.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-all-the-air-from-leaky-ducts-escape-outdoors",
		title: "Does all the air from leaky ducts escape outdoors?",
		bottomLine: "No. Ducts can leak inside the heated or cooled part of a house. That air can stay indoors but miss the room it was meant to reach. Leaks outside that boundary can exchange air with an attic, crawlspace or the outdoors.",
		stableCore: [
			"Total duct leakage includes leaks on either side of the air boundary.",
			"A leakage-to-outdoors test is intended to isolate the portion outside that boundary."
		],
		openQuestions: [
			"Which ducts are outside the air boundary?",
			"Does the report give total leakage or leakage to outdoors?"
		],
		whatWouldChangeMinds: ["Compare the duct locations with the type and result of the leakage test."],
		misconceptions: ["A total duct leakage number is not the amount lost outdoors."],
		editorSummary: "Interior duct leaks can still affect how well air reaches rooms.",
		population: "Residential forced-air duct systems.",
		scope: "Distinguish indoor distribution losses from airflow across the enclosure.",
		excludedEvidence: ["Exclude predictions of annual losses from a single leakage value."],
		uncertainty: "The impact varies with duct location and whether supply or return ducts leak.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Duct Leakage Tests", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/duct-leakage-tests", "", "Defines total duct leakage and duct leakage to outside.", "technical_reference", "supports", checkedAt),
			researchSource("Sealing and Insulating of Ducts in Existing Homes", "U.S. Department of Energy", undefined, "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/meas_guide_seal_ducts.pdf", "", "Explains how leaks inside conditioned spaces can affect air delivery.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-thermal-camera-tell-whether-a-cold-wall-is-leaky-or-poorly-insulated",
		title: "Can a thermal camera tell whether a cold wall is leaky or poorly insulated?",
		bottomLine: "A single thermal image usually cannot tell. An air leak and a gap in insulation can both cool an indoor wall surface in winter. Seeing the pattern change during a blower-door test can help distinguish the two.",
		stableCore: [
			"The camera shows surface temperature patterns, not direct air movement.",
			"A substantial indoor-outdoor temperature difference makes many defects easier to see."
		],
		openQuestions: [
			"Does the pattern change under a pressure difference?",
			"Could framing or recent sun exposure explain the pattern?"
		],
		whatWouldChangeMinds: ["Compare images before and during a controlled pressure test, then inspect the location directly."],
		misconceptions: ["A cold patch is not proof of a specific defect."],
		editorSummary: "A pressure comparison helps distinguish two causes of cold patches.",
		population: "Thermal inspections of residential walls.",
		scope: "Interpret surface temperature patterns in a building diagnosis.",
		excludedEvidence: ["Exclude seeing or diagnosing hidden objects through the wall."],
		uncertainty: "Reflective surfaces and small temperature differences can complicate interpretation.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Look for Missing Insulation Using Thermal Imaging", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/diy-guides/look-missing-insulation-using-thermal-imaging", "", "Illustrates differing patterns for suspected missing insulation and air leaks under depressurization.", "technical_reference", "supports", checkedAt),
			researchSource("Enclosure Leakage Test", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/enclosure-leakage-test", "", "Describes how a controlled pressure difference is imposed and measured.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-r-value-on-insulation-describe-the-entire-wall",
		title: "Does the R-value on insulation describe the entire wall?",
		bottomLine: "No. The label describes the insulation product. A wall also contains framing and other layers. Heat can pass more easily through some parts of the wall, so the wall’s overall R-value can differ from the label.",
		stableCore: [
			"R-value describes resistance to heat flow.",
			"An assembly can have heat paths with different thermal resistance."
		],
		openQuestions: [
			"Does the quoted number describe the product, a wall section, or the entire assembly?",
			"How much of the wall is framing?"
		],
		whatWouldChangeMinds: ["Compare assembly values with comparable boundaries rather than comparing product labels alone."],
		misconceptions: ["The center-of-cavity rating is not automatically the whole-wall rating."],
		editorSummary: "The insulation label and the overall wall resistance describe different things.",
		population: "Insulated framed wall assemblies.",
		scope: "Separate insulation-product ratings from assembly ratings.",
		excludedEvidence: ["Exclude giving a numerical rating to an unspecified wall."],
		uncertainty: "The result depends on the wall layers, framing and which edges and openings the calculation includes.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Advanced Framing: Minimum Wall Studs", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/advanced-framing-minimum-wall-studs", "", "Distinguishes center-of-cavity and whole-wall thermal resistance.", "technical_reference", "supports", checkedAt),
			researchSource("Parallel Path R-Value", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/redcalc/tool/parallel-path-r-value", "", "Shows how the area and resistance of each heat path affect total resistance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-an-air-barrier-and-a-vapor-retarder-the-same-thing",
		title: "Are an air barrier and a vapor retarder the same thing?",
		bottomLine: "No. An air barrier limits air moving through cracks and openings. A vapor retarder slows water vapor passing through a material itself. One layer can do both jobs if the material resists vapor and the assembly stops airflow.",
		stableCore: [
			"Moving air can carry water vapor through a leak.",
			"Water vapor can also move through materials by diffusion."
		],
		openQuestions: [
			"Does the material resist water vapor movement?",
			"Are the seams and edges continuous enough to control airflow?"
		],
		whatWouldChangeMinds: ["Check both the material’s vapor rating and how it connects to the surrounding air barrier."],
		misconceptions: ["A vapor-retarding sheet with open seams does not automatically stop airflow."],
		editorSummary: "Air barriers and vapor retarders address different ways moisture travels.",
		population: "Moisture and air control layers in residential assemblies.",
		scope: "Distinguish air transport from vapor diffusion.",
		excludedEvidence: ["Exclude selecting materials or layer positions for an individual building."],
		uncertainty: "The drying potential of a wall depends on the climate and the other layers.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Building Science Introduction: Moisture Flow", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/information/building-science-introduction-moisture-flow", "", "Explains air-transported moisture and vapor diffusion as distinct mechanisms.", "technical_reference", "supports", checkedAt),
			researchSource("Building Science Introduction: Air Flow", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/information/building-science-introduction-air-flow", "", "Explains why a continuous barrier is needed to limit airflow.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-energy-recovery-ventilator-work-like-a-dehumidifier",
		title: "Does an energy recovery ventilator work like a dehumidifier?",
		bottomLine: "No. An energy recovery ventilator can transfer water vapor between incoming and outgoing air. In humid weather that can reduce the moisture brought in by ventilation. The incoming air can still add moisture indoors.",
		stableCore: [
			"A heat recovery ventilator is intended mainly to exchange heat; an energy recovery ventilator also transfers moisture.",
			"The difference between the air streams affects which way moisture transfers."
		],
		openQuestions: [
			"How moist are the incoming and outgoing air streams?",
			"Is separate equipment removing moisture from indoor air?"
		],
		whatWouldChangeMinds: ["Check indoor humidity alongside outdoor conditions and equipment operation."],
		misconceptions: ["Reducing incoming moisture is not the same as drying the home."],
		editorSummary: "Energy recovery may reduce how much humidity ventilation adds.",
		population: "Residential heat and energy recovery ventilators.",
		scope: "Distinguish moisture recovery from active dehumidification.",
		excludedEvidence: ["Exclude selecting equipment or predicting a home’s humidity from equipment type alone."],
		uncertainty: "Moisture transfer depends on the unit and the air conditions.",
		searchDatabases: ["Building America Solution Center, U.S. Department of Energy, U.S. Environmental Protection Agency and Lawrence Berkeley National Laboratory public technical references"],
		sources: [
			researchSource("Whole House Ventilation Strategies for Existing Homes", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/whole-house-ventilation-strategies-existing-homes", "", "Explains why removing some moisture from incoming air does not make an ERV a dehumidifier.", "technical_reference", "supports", checkedAt),
			researchSource("Whole-House Ventilation Strategies for New Homes", "Pacific Northwest National Laboratory", undefined, "https://basc.pnnl.gov/resource-guides/whole-house-ventilation-strategies-new-homes", "", "Distinguishes recovery ventilation from dedicated dehumidification.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
