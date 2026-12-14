import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T03:56:00.000Z";
const topicSlug = "earth-and-geoscience";

export const groundwaterClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-do-some-sinkholes-open-suddenly",
		title: "Why do some sinkholes open suddenly?",
		bottomLine: "Water can slowly dissolve soluble rock beneath the ground. A layer of soil may hold above the opening for a time, then give way suddenly. Other sinkholes form gradually as loose material settles into openings.",
		stableCore: [
			"The underground space can grow long before the ground surface changes visibly.",
			"Whether the surface settles slowly or collapses depends in part on the material above the rock."
		],
		openQuestions: [
			"What does the soil and rock beneath a particular depression look like?",
			"Is the ground still changing or did the depression form during an earlier event?"
		],
		whatWouldChangeMinds: ["Compare the shape of the depression with geological records and professional subsurface surveys."],
		misconceptions: ["A sudden opening does not mean the rock dissolved suddenly."],
		editorSummary: "Sudden collapse can be the last stage of a much slower process.",
		population: "Ground above soluble rock such as limestone.",
		scope: "Distinguish gradual settling from sudden collapse over a void.",
		excludedEvidence: ["Exclude diagnosing individual properties and depressions caused by broken utilities."],
		uncertainty: "Surface appearance alone is not enough to determine the cause.",
		searchDatabases: ["Geological survey and groundwater technical references"],
		sources: [
			researchSource("Sinkholes", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/sinkholes", "", "Explains dissolution, gradual cover subsidence and sudden cover collapse.", "technical_reference", "supports", checkedAt),
			researchSource("Sinkhole FAQ", "Florida Department of Environmental Protection", undefined, "https://floridadep.gov/fgs/sinkholes/content/sinkhole-faq", "", "Describes three common sinkhole types and how their formation differs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-pumping-fresh-groundwater-draw-in-saltwater",
		title: "Can pumping fresh groundwater draw in saltwater?",
		bottomLine: "Yes. Pumping can lower water levels or pressure in a coastal aquifer. That can allow salty water to move inland or upward from deeper layers, raising the salt content of water in some wells.",
		stableCore: [
			"Freshwater flow can help hold back saltwater in a coastal aquifer. Pumping can alter that flow.",
			"The saltwater may arrive from the coast or from a salty part of the groundwater system below the freshwater."
		],
		openQuestions: [
			"Which pathway is most important at a particular well?",
			"How far and how quickly does the boundary move as pumping changes?"
		],
		whatWouldChangeMinds: ["Track water levels and salinity at several depths and compare them with pumping records."],
		misconceptions: ["Rising salt content does not always mean seawater entered directly from the shoreline."],
		editorSummary: "Pumping can change groundwater flow enough for salty water to move toward a freshwater well.",
		population: "Coastal aquifers and other aquifers near saline groundwater.",
		scope: "Explain how pumping can shift the boundary between fresh and salty groundwater.",
		excludedEvidence: ["Exclude salt wedges in open rivers and judgments about whether individual wells are safe to drink."],
		uncertainty: "The location and timing of intrusion depend on the geology, recharge and pattern of pumping.",
		searchDatabases: ["Geological survey and groundwater technical references"],
		sources: [
			researchSource("Water-Quality Factors Affecting Ground-Water Sustainability", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/circ/circ1186/html/wq_factors.html", "", "Connects pumping with movement of the freshwater–saltwater boundary.", "technical_reference", "supports", checkedAt),
			researchSource("Ground Water in Freshwater-Saltwater Environments of the Atlantic Coast", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/circ/2003/circ1262/", "", "Distinguishes lateral intrusion from movement of saltwater from deeper zones.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-is-a-perched-water-table",
		title: "What is a perched water table?",
		bottomLine: "A perched water table forms when some groundwater collects above a local layer that slows downward flow, such as clay. An unsaturated zone below it separates that shallow water from the main water table.",
		stableCore: [
			"Water can fill pores above a local layer even when some of the rock underneath remains unsaturated.",
			"A shallow water level measured in a perched zone may not represent the regional groundwater level."
		],
		openQuestions: [
			"Does the shallow saturated zone persist during drier months?",
			"How far does the layer that holds up the water extend?"
		],
		whatWouldChangeMinds: ["Compare groundwater levels and subsurface layers at several locations and depths over time."],
		misconceptions: ["Finding water at one depth does not mean every layer beneath it is saturated."],
		editorSummary: "Locally trapped water can form a separate water table above the regional one.",
		population: "Ground with a local layer that slows drainage above the regional water table.",
		scope: "Distinguish a perched water table from the regional water table.",
		excludedEvidence: ["Exclude confined groundwater whose pressure can raise water in a well."],
		uncertainty: "The size and persistence of a perched zone depend on recharge, drainage and the extent of the underlying layer.",
		searchDatabases: ["Geological survey and groundwater technical references"],
		sources: [
			researchSource("Groundwater level terminology", "British Geological Survey", undefined, "https://www.bgs.ac.uk/groundwater/data/groundwater-levels/groundwater-level-terminology/", "", "Describes local water tables above layers that impede downward flow.", "technical_reference", "supports", checkedAt),
			researchSource("Estimated Depth to Ground Water and Configuration of the Water Table in the Portland, Oregon Area", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/sir/2008/5059/section2.html", "", "Distinguishes perched groundwater from confined groundwater and the regional water table.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-water-from-one-well-have-a-single-age",
		title: "Does water from one well have a single age?",
		bottomLine: "Usually not. A well can draw water that entered the ground at different times and followed different paths. A sample can therefore contain recent recharge mixed with water that has been underground much longer.",
		stableCore: [
			"Groundwater age usually refers to the time since water entered the groundwater system, not the age of the well.",
			"Dissolved substances that vary with time can help estimate ages. A single result can be hard to interpret when water of different ages mixes."
		],
		openQuestions: [
			"Does the sample draw from a narrow depth range or several layers?",
			"Would different tracers support the same explanation of the mixture?"
		],
		whatWouldChangeMinds: ["Compare multiple tracer results with the depths the well draws from and with measurements of groundwater flow."],
		misconceptions: ["One apparent age does not mean all the water in the sample entered the ground that long ago."],
		editorSummary: "A well sample may mix water recharged at many different times.",
		population: "Wells drawing groundwater from one or more flow paths.",
		scope: "Explain groundwater age and how mixing affects its interpretation.",
		excludedEvidence: ["Exclude dating a specific well or using age as a measure of drinking-water safety."],
		uncertainty: "Age estimates depend on the tracers used and assumptions about flow and mixing.",
		searchDatabases: ["Geological survey and groundwater technical references"],
		sources: [
			researchSource("Groundwater Age", "U.S. Geological Survey", undefined, "https://www.usgs.gov/mission-areas/water-resources/science/groundwater-age", "", "Explains why a well often draws water of multiple ages.", "technical_reference", "supports", checkedAt),
			researchSource("USGS Groundwater Dating Lab: Background", "U.S. Geological Survey", undefined, "https://water.usgs.gov/lab/chlorofluorocarbons/background/", "", "Describes apparent age and the effect of sampling across multiple water-bearing zones.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
