import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T23:06:00.000Z";
const topicSlug = "energy-and-infrastructure";
const engineeringReferences = ["Building science and physics technical references"];

export const everydayHeatClaims = [
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "how-does-a-vacuum-flask-keep-drinks-hot-or-cold",
		title: "How does a vacuum flask keep drinks hot or cold?",
		bottomLine: "A vacuum flask has two walls with very little air between them. This slows heat transfer through the gap. Reflective surfaces reduce heat transfer by radiation, and a lid limits exchange through the opening. The same design slows heat moving in or out.",
		stableCore: [
			"Removing most of the gas from between the walls makes it harder for heat to cross the gap through gas conduction or air movement.",
			"Infrared radiation can still cross a vacuum. Reflective surfaces limit that exchange, but heat can still move through solid connections around the neck or lid."
		],
		openQuestions: [
			"Does more heat move through the lid or through the walls in a particular flask?",
			"How much does opening the lid change how quickly the contents reach room temperature?"
		],
		whatWouldChangeMinds: ["Measure how quickly otherwise identical contents change temperature in flasks with different gaps, surfaces or closures."],
		misconceptions: ["A vacuum flask slows temperature change; it does not create heat or actively cool its contents."],
		editorSummary: "The vacuum gap, reflective surfaces and lid slow different routes for heat to enter or leave.",
		population: "Double-walled vacuum flasks used to hold liquids.",
		scope: "Explain the role of empty space, reflective surfaces and the closure in slowing heat flow.",
		excludedEvidence: ["Exclude active heating or refrigeration and estimates of safe food storage time."],
		uncertainty: "Retention depends on the flask design, fill level and how often it is opened.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Vacuum Flask", "University of Queensland Physics Museum", undefined, "https://physicsmuseum.uq.edu.au/vacuum-flask", "", "The museum description explains the separate functions of the vacuum gap and silvered surfaces.", "technical_reference", "supports", checkedAt),
			researchSource("How Things Work: Thermal Energy", "University of Hong Kong Department of Physics", undefined, "https://www.physics.hku.hk/~phys1055/lectures/chap01.html", "", "The physics lecture distinguishes conduction and convection from radiative transfer in a vacuum flask.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-ceiling-fan-feel-cool-without-lowering-room-temperature",
		title: "Why can a ceiling fan feel cool without lowering room temperature?",
		bottomLine: "A ceiling fan moves the air already in the room. The moving air can carry warmth away from your skin and help moisture evaporate. That can change how cool you feel without lowering the average temperature of the room.",
		stableCore: [
			"When air is cooler than skin, moving air can increase heat transfer away from the body. It can also help evaporation by replacing moist air immediately next to the skin.",
			"A circulating fan can mix warmer and cooler layers so a thermometer in one spot may change. A fan inside a closed room does not remove heat the way an air conditioner does."
		],
		openQuestions: [
			"How much does airflow vary across the room?",
			"How much of a measured temperature change is due to mixing rather than to heat leaving the room?"
		],
		whatWouldChangeMinds: ["Measure airflow and air temperature at several locations with the fan on and off, while keeping ventilation and air conditioning unchanged."],
		misconceptions: ["Feeling cooler in moving air does not mean the air itself has become cooler."],
		editorSummary: "A ceiling fan changes how air moves around the body without actively removing heat from the room.",
		population: "Ordinary indoor rooms using a ceiling fan for circulation.",
		scope: "Distinguish the cooling sensation from a change in average room air temperature.",
		excludedEvidence: ["Exclude advice for extreme heat, personal safety thresholds and fans that exchange air with the outdoors."],
		uncertainty: "The sensation depends on air temperature, moisture and airflow; a fan's motor also adds some heat.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Energy-Saving Hacks To Beat the Summer Heat", "U.S. Department of Energy", undefined, "https://www.energy.gov/indianenergy/articles/energy-saving-hacks-beat-summer-heat", "", "The reference explains that circulating fans move existing air and can increase evaporation from skin.", "technical_reference", "supports", checkedAt),
			researchSource("Energy Renovations: HVAC", "U.S. Department of Energy Building America", 2011, "https://www.energy.gov/sites/default/files/2013/11/f5/hvac_guide.pdf", "", "The technical guide distinguishes personal cooling by circulating fans from cooling the room.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-double-pane-windows-slow-heat-loss",
		title: "Why do double-pane windows slow heat loss?",
		bottomLine: "The two panes enclose a gap filled with air or another gas. Heat moves more slowly across that gap than through a solid sheet of glass of the same thickness. A coating inside some windows also reduces heat transfer by infrared radiation.",
		stableCore: [
			"Two panes and an enclosed gap add resistance to heat flow. The gap works by keeping the gas between the panes rather than by circulating room air through it.",
			"The frame and edge of the glazed unit also conduct heat. The insulating performance at the center of the glass does not describe the whole window."
		],
		openQuestions: [
			"How much of the heat loss goes through the glass, the spacer and the frame?",
			"How do changes in gas fill and coatings affect heat flow in a particular window?"
		],
		whatWouldChangeMinds: ["Compare heat flow through complete windows at the same temperature difference, with air leakage measured separately."],
		misconceptions: ["The improvement comes chiefly from the insulated gap and related features, not just from having more glass."],
		editorSummary: "An enclosed gas gap slows heat transfer, while an optional low-emissivity coating reduces radiative exchange.",
		population: "Insulated double-pane windows compared with single-pane windows.",
		scope: "Explain heat flow through a two-pane glazing unit and distinguish it from whole-window performance.",
		excludedEvidence: ["Exclude cost estimates and claims about replacements without comparing the complete windows."],
		uncertainty: "Performance depends on the gap, gas, coatings, frame and installation. Air leakage is a separate source of heat loss.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("High-Performance Window Systems: Glass", "U.S. Department of Energy Building Science Education", undefined, "https://bsesc.energy.gov/energy-basics/high-performance-window-systems-glass", "", "The guide explains insulating gas gaps and the role of low-emissivity coatings.", "technical_reference", "supports", checkedAt),
			researchSource("THERM NFRC 2.1 Simulation Manual", "Lawrence Berkeley National Laboratory", undefined, "https://windows.lbl.gov/sites/default/files/pub-3147.pdf", "", "The manual describes how gas gaps, edge details and frames affect insulating glass and whole-window heat transfer.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-is-a-thermal-bridge-in-an-insulated-wall",
		title: "What is a thermal bridge in an insulated wall?",
		bottomLine: "A thermal bridge is a path that lets heat cross a wall more easily than it does through nearby areas. For example, a stud can conduct heat from one side to the other even when the spaces between the studs are well insulated.",
		stableCore: [
			"Heat can cross the insulated cavities and the framing at the same time. A more conductive path increases the heat flow through the whole wall.",
			"A layer of insulation that runs across the framing puts additional resistance in that path. This differs from adding more insulation only between the studs."
		],
		openQuestions: [
			"How much of a particular wall's heat flow goes through its framing and connections?",
			"How significant are thermal bridges at junctions compared with those in the main part of the wall?"
		],
		whatWouldChangeMinds: ["Combine whole-wall heat flow measurements with measurements across its insulated areas and framing."],
		misconceptions: ["Thermal bridging can occur through a solid wall with no draft. It is different from heat carried by air leaking through a gap."],
		editorSummary: "A thermal bridge is a local route for heat to bypass the more insulating parts of a wall.",
		population: "Walls containing both insulating material and more conductive components.",
		scope: "Explain the effect of framing and other alternate paths on whole-wall heat flow.",
		excludedEvidence: ["Exclude specific renovation designs and claims that a photo alone can diagnose heat loss."],
		uncertainty: "The importance of each path depends on its material, area, shape and the way neighboring parts connect.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("ZEB Technologies: Building Envelope & Architectural Considerations", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/buildings/zeb-technologies-building-envelope-architectural-considerations", "", "The technical overview explains why insulation spanning the framing can reduce thermal bridging.", "technical_reference", "supports", checkedAt),
			researchSource("Gut Rehab Thermal Break Guide", "U.S. Department of Energy Building America", undefined, "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/gut_rehab_thermal_break_guide.pdf", "", "The guide shows heat bypassing cavity insulation through framing and explains the effect on whole-wall resistance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-cool-roof-have-to-be-white",
		title: "Does a cool roof have to be white?",
		bottomLine: "No. What matters is how much sunlight the surface reflects and how readily it releases heat as infrared radiation. Some darker-looking roofs reflect much of the invisible near-infrared part of sunlight, so they can stay cooler than conventional roofs of a similar color.",
		stableCore: [
			"Visible color describes the light you can see reflected. It does not specify how much energy the surface reflects at wavelengths your eyes cannot see.",
			"Solar reflectance limits the heat a roof absorbs from sunlight. Thermal emittance affects how readily that roof radiates heat away."
		],
		openQuestions: [
			"How do the roof's reflectance and emittance change after years of weathering?",
			"How much does a cooler surface change the heat entering a building with an already insulated roof?"
		],
		whatWouldChangeMinds: ["Compare solar reflectance, emittance and surface temperatures on matched roofs before and after weathering."],
		misconceptions: ["Two roofs with much the same visible color can reach different temperatures in the same sunshine."],
		editorSummary: "A cool roof's performance depends on its response to the full solar spectrum and its ability to radiate heat.",
		population: "Roof surfaces exposed to sunlight, including lighter and darker-looking reflective materials.",
		scope: "Explain cool-roof properties without ranking particular roofing products.",
		excludedEvidence: ["Exclude annual cost and carbon savings estimates without climate and building information."],
		uncertainty: "The effect on the surface is not the same as the effect on whole-building energy. Reflecting sunlight can also reduce useful warmth in winter.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Consumer Guide to Cool Roofs", "U.S. Department of Energy", 2021, "https://www.energy.gov/sites/default/files/2021-08/ES-CoolRoofs_080921.pdf", "", "The guide describes cool-colored materials and explains the importance of reflectance, emittance and aging.", "technical_reference", "supports", checkedAt),
			researchSource("Cool Roofs", "Lawrence Berkeley National Laboratory Heat Island Group", undefined, "https://heatisland.lbl.gov/index.php/coolscience/cool-roofs", "", "The technical explanation distinguishes reflecting incoming sunlight from emitting longer-wavelength thermal radiation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-is-thermal-mass-different-from-insulation",
		title: "How is thermal mass different from insulation?",
		bottomLine: "Insulation slows heat flow. Thermal mass stores heat as it warms up and releases heat as it cools. An exposed concrete floor can absorb some heat during the day and release it later, but it does not replace a layer that reduces heat flow out of the building.",
		stableCore: [
			"Thermal mass can shift the timing of temperature changes. How well it can do that depends on whether heat can move between the material and the room.",
			"Insulation reduces heat transfer for a given temperature difference. Dense materials can store substantial heat without providing much resistance to heat crossing them."
		],
		openQuestions: [
			"How much do daily temperature swings change with the amount of mass exposed to the room?",
			"How does the benefit change if the building does not have a cooler period overnight?"
		],
		whatWouldChangeMinds: ["Compare buildings with equal insulation but different thermal mass across several heating and cooling cycles."],
		misconceptions: ["A room that warms more slowly does not necessarily lose less heat over a whole day."],
		editorSummary: "Thermal mass stores and releases heat; insulation slows how quickly heat flows.",
		population: "Buildings where walls or floors can exchange stored heat with occupied rooms.",
		scope: "Distinguish the timing effects of heat storage from resistance to heat transfer.",
		excludedEvidence: ["Exclude universal claims of energy savings and recommendations for a specific climate or building."],
		uncertainty: "The benefit depends on where the mass is placed and when stored heat can be released. It may be small when temperatures do not vary much.",
		searchDatabases: ["Consensus.app targeted paper search", ...engineeringReferences, "Crossref publication and update records"],
		sources: [
			researchSource("ZEB Technologies: Passive Design Techniques", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/buildings/zeb-technologies-passive-design-techniques", "", "The guide describes why thermal mass can reduce temperature swings and when the temperature cycle limits the effect.", "technical_reference", "supports", checkedAt),
			researchSource("Coupling of thermal mass and natural ventilation in buildings", "Energy and Buildings", 2008, "https://doi.org/10.1016/j.enbuild.2007.08.001", "10.1016/j.enbuild.2007.08.001", "The model illustrates how storage in building materials and ventilation affect indoor temperatures together.", "context", "supports", checkedAt)
		]
	}, checkedAt)
];
