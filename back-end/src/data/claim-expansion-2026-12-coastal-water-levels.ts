import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:32:00.000Z";
const topicSlug = "oceans-and-marine-science";
const agencyReferences = ["Oceanographic and geological agency references"];

export const coastalWaterLevelClaims = [
	reviewedEntry({
		topicSlug,
		slug: "what-does-a-negative-tide-height-mean",
		title: "What does a negative tide height mean?",
		bottomLine: "It means the water surface is below the reference level used by the tide table. In many U.S. tables, zero is the average height of the lower low tide over a reference period. An individual low tide can fall below that average.",
		stableCore: [
			"Water-level measurements need a reference height, called a datum. Mean Lower Low Water is a reference based on the lower low tide of each tidal day.",
			"The same water surface can have different reported heights if measured against different datums. A negative tide height is not a negative depth."
		],
		openQuestions: [
			"Which reference height does a particular tide table use?",
			"How much did wind or air pressure change the observed water level from the prediction?"
		],
		whatWouldChangeMinds: ["Compare the prediction and measured water level at the same station and time using the same datum."],
		misconceptions: ["Zero on a tide table does not mean the water has reached the seabed."],
		editorSummary: "A negative tide height is a water level below the table's chosen zero.",
		population: "Coastal tide tables and observational records that report heights relative to a water-level datum.",
		scope: "Explain a negative reading using Mean Lower Low Water as a common U.S. example.",
		excludedEvidence: ["Exclude comparisons with chart depths unless they use the same local reference level."],
		uncertainty: "Zero depends on the station and selected datum. Predicted tide and actual water level can differ.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("Tidal Datums", "NOAA Center for Operational Oceanographic Products and Services", undefined, "https://tidesandcurrents.noaa.gov/datum_options", "", "The technical reference defines Mean Lower Low Water and separates it from other tidal reference levels.", "technical_reference", "supports", checkedAt),
			researchSource("Tide Predictions Help", "NOAA Center for Operational Oceanographic Products and Services", undefined, "https://tidesandcurrents.noaa.gov/noaatidepredictionshelp.html", "", "NOAA explains how a prediction's reported height depends on the station and selected datum.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-wave-travel-upstream-as-the-tide-comes-in",
		title: "Why can a wave travel upstream as the tide comes in?",
		bottomLine: "In some shallow estuaries, a rising tide steepens into a moving front that travels upstream. This front is called a tidal bore. It can move against the river's usual downstream flow.",
		stableCore: [
			"A tidal bore is a sudden rise in water level that moves along the channel. A tide can also raise the water in a river without forming a bore.",
			"A large tidal rise and the right channel depth and shape favor bore formation. The speed of the incoming tide and the river's own flow also matter."
		],
		openQuestions: [
			"At what river discharge does an incoming tide form a visible bore in a particular estuary?",
			"How does the height of the wave change as it moves through shallower and deeper parts of the channel?"
		],
		whatWouldChangeMinds: ["Water-level and velocity records from several sites along the channel during rising tides and different river flows."],
		misconceptions: ["A tidal bore comes from the incoming tide. It does not require an earthquake or a landslide."],
		editorSummary: "A tidal bore is a steep front driven upstream by the rising tide.",
		population: "Estuaries and lower river channels where incoming tides can steepen into bores.",
		scope: "Describe bore formation and distinguish it from ordinary tidal water-level changes.",
		excludedEvidence: ["Exclude tsunami waves and waves caused by boats or dam releases."],
		uncertainty: "Whether a bore forms, how far it travels and how tall it becomes depend on local geometry and flow.",
		searchDatabases: [...agencyReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Catalog of worldwide tidal bore occurrences and characteristics", "U.S. Geological Survey", 1988, "https://pubs.usgs.gov/publication/cir1022", "10.3133/cir1022", "The technical circular describes common bore settings and the roles of channel depth, incoming tide and river outflow.", "technical_reference", "supports", checkedAt),
			researchSource("Tides and Tidal Datums", "NOAA National Ocean Service", undefined, "https://tidesandcurrents.noaa.gov/publications/Understanding_Tides_by_Steacy_finalFINAL11_30.pdf", "", "The engineering reference describes tidal bores as waves propagating into relatively shallow rivers or estuaries.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-saltwater-creep-upstream-along-a-riverbed",
		title: "Why can saltwater creep upstream along a riverbed?",
		bottomLine: "Seawater is denser than fresh water. Near some river mouths, it can spread upstream along the bottom while fresher water flows seaward above it. The layer of saltwater often thins toward its inland end, forming a salt wedge.",
		stableCore: [
			"When mixing is weak enough, the density difference can maintain layers instead of producing evenly brackish water from top to bottom.",
			"In the lower Mississippi River, strong freshwater flow tends to keep the wedge farther downstream. When river flow drops, the wedge can reach farther inland."
		],
		openQuestions: [
			"How much will a change in river flow move the upstream tip of the wedge?",
			"How do tides and channel shape change the salinity in the layer between river water and seawater?"
		],
		whatWouldChangeMinds: ["Repeated salinity profiles at several depths and sites during changes in tides and river discharge."],
		misconceptions: ["Fresh water moving downstream at the surface does not rule out saltwater moving upstream below it."],
		editorSummary: "Dense seawater can extend inland along the channel bottom beneath fresher river water.",
		population: "River mouths and lower estuaries where saltwater and fresh water occupy distinct layers.",
		scope: "Explain why a surface-water salt wedge can extend upstream.",
		excludedEvidence: ["Exclude underground saltwater intrusion through aquifers and cases where seawater is thoroughly mixed through the water column."],
		uncertainty: "A sharp wedge does not form in every estuary. Mixing, river flow and channel geometry affect the saltwater's reach.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("Estuaries Tutorial: Estuarine Circulation", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/education/tutorial_estuaries/est05_circulation.html", "", "The tutorial describes freshwater flowing over denser seawater and distinguishes a salt wedge from more mixed estuaries.", "technical_reference", "supports", checkedAt),
			researchSource("An Overview of the Mississippi River's Saltwater Wedge", "U.S. Army Corps of Engineers", undefined, "https://www.mvn.usace.army.mil/Missions/Engineering/Stage-and-Hydrologic-Data/SaltwaterWedge/SaltwaterWedgeOverview/", "", "This case describes denser seawater extending upstream and the influence of Mississippi River discharge.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-waves-travel-beneath-the-ocean-surface",
		title: "Can waves travel beneath the ocean surface?",
		bottomLine: "Yes. Ocean water can form layers of different density. An internal wave makes those layers rise and fall as the wave passes, even when there is little change in the height of the sea surface.",
		stableCore: [
			"Warmer or fresher water is often less dense and lies above denser water. Disturbing this layering can send a wave through the ocean interior.",
			"Tidal currents flowing over an underwater ridge can generate internal waves. Some change the roughness of the sea surface enough to leave bands visible in satellite images."
		],
		openQuestions: [
			"How far do internal waves from a particular ridge travel?",
			"Where do the waves break and mix water from different layers?"
		],
		whatWouldChangeMinds: ["Measurements of depth, temperature, salinity and currents that track a wave from its source across the ocean."],
		misconceptions: ["A band visible in a satellite image does not mean the full height of an internal wave appears at the surface."],
		editorSummary: "Internal waves move up and down within layers of ocean water and can leave subtle surface traces.",
		population: "Ocean water that forms stable layers of differing density.",
		scope: "Explain what moves in an internal wave and how tides can generate some of these waves.",
		excludedEvidence: ["Exclude ordinary surface wind waves and treat tidal generation as one mechanism, not the only one."],
		uncertainty: "Size, travel distance and visibility depend on local layering, currents and the shape of the seafloor.",
		searchDatabases: ["Consensus.app targeted paper search", ...agencyReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Internal Tide Generation in the Deep Ocean", "Annual Review of Fluid Mechanics", 2007, "https://doi.org/10.1146/annurev.fluid.39.050905.110227", "10.1146/annurev.fluid.39.050905.110227", "The review describes how tidal currents interacting with the seafloor generate waves in stratified water.", "context", "supports", checkedAt),
			researchSource("Internal Waves in the Indian Ocean", "NASA Earth Observatory", 2010, "https://science.nasa.gov/earth/earth-observatory/internal-waves-in-the-indian-ocean-44567/", "", "The illustrated technical explanation shows why waves below the surface can leave bands of smoother and rougher water above them.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-lakes-water-level-keep-rising-and-falling-after-a-storm",
		title: "Why can a lake’s water level keep rising and falling after a storm?",
		bottomLine: "Strong winds can push water toward one end of a lake. When the wind eases, the water can rock back and forth, raising and lowering the level at the shore. This standing wave is called a seiche.",
		stableCore: [
			"A seiche is an oscillation in a lake, harbor or other basin. In a simple end-to-end pattern, the water rises at one end as it falls at the other.",
			"The basin's shape and depth influence the time between peaks. The oscillation can continue after the disturbance that started it has passed."
		],
		openQuestions: [
			"Which part of the lake experiences the largest water-level swing after a wind event?",
			"How long will the oscillation remain measurable once the wind eases?"
		],
		whatWouldChangeMinds: ["Water gauges at both ends of the lake, with weather observations, can distinguish a repeating basin oscillation from changing wind or pressure."],
		misconceptions: ["A repeating rise and fall after a storm does not necessarily indicate a tide driven by the Moon."],
		editorSummary: "After wind pushes water to one end of a basin, the water can continue rocking between its shores.",
		population: "Lakes and other enclosed or partially enclosed basins disturbed by a storm.",
		scope: "Explain a standing water-level oscillation that can outlast a storm.",
		excludedEvidence: ["Exclude sustained changes in a lake's water supply, and distinguish the oscillation from the initial rise driven by the wind."],
		uncertainty: "The timing and height of the water-level swings vary by basin and weather event.",
		searchDatabases: agencyReferences,
		sources: [
			researchSource("What is a seiche?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/seiche.html", "", "The reference defines a seiche and explains how rebound after wind-driven piling can cause a continued oscillation.", "technical_reference", "supports", checkedAt),
			researchSource("Coastal Geohazards: Seiches", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/coastal-geohazards-seiches.htm", "", "The park service describes standing waves in enclosed and partially enclosed waters, including wind-driven examples in the Great Lakes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
