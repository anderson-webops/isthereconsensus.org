import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:52:00.000Z";
const topicSlug = "climate-and-environment";

export const oceanCirculationClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-wind-driven-ocean-currents-always-flow-in-the-direction-of-the-wind",
		title: "Do wind-driven ocean currents always flow in the direction of the wind?",
		bottomLine: "No. Wind transfers motion to surface water, but Earth's rotation deflects the flow. In the idealized Ekman model, the net wind-driven transport is to the right of the wind in the Northern Hemisphere and to the left in the Southern Hemisphere.",
		stableCore: [
			"The current's direction can change with depth. The net transport across the wind-driven layer is different from the current right at the surface.",
			"The familiar right-angle result describes an idealized layer away from the equator. Coastlines, pressure gradients and tides can change the observed flow."
		],
		openQuestions: [
			"Is the map showing flow at one depth or the net transport over a layer?",
			"What other currents are present at the site?"
		],
		whatWouldChangeMinds: ["Compare wind measurements with a profile of currents through the upper ocean."],
		misconceptions: ["A right-angle transport rule does not predict the direction of every floating object."],
		editorSummary: "Rotation deflects wind-driven surface flow and its net transport.",
		population: "Wind-driven upper-ocean circulation away from the equator.",
		scope: "Distinguish the idealized net wind-driven transport from local current direction.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "The approximation depends on latitude, wind conditions and the local circulation.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("The Ekman Spiral", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/education/tutorial_currents/04currents4.html", "", "Explains the turning of currents at different depths and net transport perpendicular to the wind in the idealized model.", "technical_reference", "supports", checkedAt),
			researchSource("Currents, Waves, and Tides", "Smithsonian Ocean", undefined, "https://ocean.si.edu/planet-ocean/tides-currents/currents-waves-and-tides", "", "Describes how wind stress, friction and Earth's rotation shape upper-ocean movement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-windy-coast-get-colder-surface-water",
		title: "Why can a windy coast get colder surface water?",
		bottomLine: "In some places, wind and Earth's rotation move surface water away from the coast. Deeper water rises to replace it. That water is often colder and can contain nutrients that help support plankton growth.",
		stableCore: [
			"The direction of the wind relative to the shoreline matters. Other wind patterns can move water toward shore instead.",
			"A cold surface patch can have other causes, so temperature alone does not identify upwelling."
		],
		openQuestions: [
			"Were winds and surface transport favorable for upwelling?",
			"Did nearby water profiles show colder water moving toward the surface?"
		],
		whatWouldChangeMinds: ["Compare winds, coastal current observations and measurements of temperature at different depths."],
		misconceptions: ["Coastal wind does not cause upwelling in every direction or on every shore."],
		editorSummary: "Upwelling can cool the coastal surface by bringing deeper water upward.",
		population: "Coastlines where wind can drive offshore surface transport.",
		scope: "Explain wind-driven coastal upwelling rather than diagnose an individual cold patch.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "Nutrient supply and biological response depend on the water source, season and local circulation.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("What Is Upwelling?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/upwelling.html", "", "Explains removal and replacement of surface water and contrasts upwelling with downwelling.", "technical_reference", "supports", checkedAt),
			researchSource("Local Physical Indicators", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/west-coast/science-data/local-physical-indicators", "", "Describes indicators used to track cold, nutrient-rich coastal water and wind-driven surface transport.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-satellite-tracked-ocean-drifter-measure-the-current-right-at-the-surface",
		title: "Does a satellite-tracked ocean drifter measure the current right at the surface?",
		bottomLine: "A standard NOAA surface drifter has a float at the surface, but its underwater anchor is centered about 15 meters below it. The float's track is used to estimate current at that depth, as long as the anchor remains attached.",
		stableCore: [
			"The underwater anchor, called a drogue, helps the instrument follow water rather than the wind acting on the float.",
			"The instrument measures its position through time. Researchers calculate velocity from the changes in position."
		],
		openQuestions: [
			"Does the instrument metadata show the drogue was attached?",
			"Which design and target depth were used?"
		],
		whatWouldChangeMinds: ["Check deployment and drogue records and compare the velocity with observations at the intended depth."],
		misconceptions: ["The satellite provides positions; it does not directly sense the water moving past the drifter."],
		editorSummary: "A standard drogued drifter estimates near-surface current at its target depth.",
		population: "Global Drifter Program-style instruments used to estimate upper-ocean flow.",
		scope: "Separate float position, drogue depth and estimated water velocity.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "Wind slip, waves and drogue loss can affect how well motion represents the intended current.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("Global Drifter Program: Frequently Asked Questions", "NOAA Atlantic Oceanographic and Meteorological Laboratory", undefined, "https://www.aoml.noaa.gov/phod/gdp/faq.php", "", "Describes the float, the drogue centered at 15 meters and the use of positions to calculate velocity.", "technical_reference", "supports", checkedAt),
			researchSource("In Situ Global Drifter Product Quality Information Document", "Copernicus Marine Service", undefined, "https://documentation.marine.copernicus.eu/SQO/CMEMS-INS-SQO-013-044.pdf", "", "Details drift measurements and sources of departure from current at the nominal drogue depth.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-argo-floats-measure-ocean-conditions-only-where-they-surface",
		title: "Do Argo floats measure ocean conditions only where they surface?",
		bottomLine: "No. A typical Core Argo float measures conditions while rising through the water. It surfaces to obtain a position and send its data. One profile describes how conditions change with depth along that ascent.",
		stableCore: [
			"Core floats use conductivity, temperature and pressure to determine salinity and describe the water column.",
			"A typical profiling depth is about 2,000 meters, while the float usually drifts between profiles at a shallower parking depth."
		],
		openQuestions: [
			"Which Argo mission and maximum profile depth are in the record?",
			"Which data were collected on ascent and which correspond to the surface position?"
		],
		whatWouldChangeMinds: ["Check the profile metadata and pressure levels instead of assigning every observation to the surface."],
		misconceptions: ["A reported surface position is not a reading of temperature or salinity all the way along the submerged drift path."],
		editorSummary: "Core Argo measures depth profiles and transmits them at the surface.",
		population: "Core Argo profiling floats.",
		scope: "Distinguish depth measurements, parking intervals and the time spent transmitting at the surface.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "Mission settings, sampled depths and the distance covered during ascent vary.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("How Do Floats Work?", "Argo", undefined, "https://argo.ucsd.edu/how-do-floats-work/", "", "Describes Core Argo parking, profiling and surface communication.", "technical_reference", "supports", checkedAt),
			researchSource("Argo Program", "NOAA Atlantic Oceanographic and Meteorological Laboratory", undefined, "https://www.aoml.noaa.gov/argo/", "", "Explains how the profiling array complements other ocean observations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-satellites-estimate-ocean-currents-from-the-height-of-the-sea-surface",
		title: "Can satellites estimate ocean currents from the height of the sea surface?",
		bottomLine: "Yes. Radar altimeters measure sea surface height. After accounting for the reference surface and other effects, scientists use the slope to estimate the part of the surface current governed by pressure differences and Earth's rotation.",
		stableCore: [
			"Height measured by an altimeter and current estimated from that height are different variables.",
			"Some products combine the height-derived component with wind and temperature information to estimate additional motion."
		],
		openQuestions: [
			"Does the product show a height-derived current or a combined estimate?",
			"How well does its resolution capture the conditions of interest?"
		],
		whatWouldChangeMinds: ["Compare product documentation and validate the estimate against nearby direct velocity observations."],
		misconceptions: ["A satellite current map does not directly measure all water motion at every depth."],
		editorSummary: "Altimetry supports model-based estimates of the large-scale surface circulation.",
		population: "Satellite altimetry and derived surface current products.",
		scope: "Separate the measurement of height from estimates of geostrophic or total flow.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "Small scales, coasts and regions close to the equator can require other observations or methods.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("Ocean Surface Topography", "NASA Jet Propulsion Laboratory", undefined, "https://podaac.jpl.nasa.gov/OceanSurfaceTopography", "", "Explains radar range, the reference geoid and the use of topography to study circulation.", "technical_reference", "supports", checkedAt),
			researchSource("OSCAR Surface Currents: Near Real Time, Version 2.0", "NASA Jet Propulsion Laboratory", undefined, "https://podaac.jpl.nasa.gov/dataset/oscar_l4_oc_nrt_v2.0", "", "Documents a velocity product combining satellite heights, winds and temperatures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-ocean-eddy-carry-coastal-water-out-into-the-open-sea",
		title: "Can an ocean eddy carry coastal water out into the open sea?",
		bottomLine: "Yes. A rotating patch of water can separate from a coastal current and travel away while keeping some of the original water in its center. Other eddies stir and mix surrounding water instead of carrying a clearly bounded core.",
		stableCore: [
			"A Gulf of Alaska example combined satellite height observations and ship profiles to identify a warm core carrying coastal water offshore.",
			"The signature of an eddy on the surface is a clue about its circulation; samples from different depths can help establish where the water came from."
		],
		openQuestions: [
			"Is the rotating feature following a track away from the coast?",
			"Does its core have temperature, salinity or other properties consistent with the proposed source?"
		],
		whatWouldChangeMinds: ["Track the feature over time and compare water properties inside it with those near shore and outside the feature."],
		misconceptions: ["A visible swirl alone does not prove how far water has been carried."],
		editorSummary: "Some ocean eddies transport distinct water masses while they travel.",
		population: "Migrating ocean eddies and their associated water masses.",
		scope: "Distinguish offshore transport by a coherent eddy from local circulation or mixing.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "How much water is carried and for how long depends on the eddy and its interaction with surrounding currents.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("What Is an Eddy?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/eddy.html", "", "Defines an eddy and illustrates the surface patterns that circular flows can produce.", "technical_reference", "supports", checkedAt),
			researchSource("Tracking Eddies That Feed the Sea", "NASA Earth Observatory", undefined, "https://science.nasa.gov/earth/earth-observatory/tracking-eddies-that-feed-the-sea/", "", "Documents satellite and ship observations of an eddy exporting coastal water in the Gulf of Alaska.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-gulf-stream-the-same-as-the-entire-atlantic-overturning-circulation",
		title: "Is the Gulf Stream the same as the entire Atlantic overturning circulation?",
		bottomLine: "No. The Gulf Stream is a strong upper-ocean current. The Atlantic Meridional Overturning Circulation, or AMOC, describes a broader pattern in which warm upper waters move northward and colder deep waters return southward.",
		stableCore: [
			"Wind and large-scale circulation both matter for the upper currents. The overturning cannot be described by looking at one surface current alone.",
			"A local measurement of Gulf Stream speed and an estimate of Atlantic overturning transport describe different quantities."
		],
		openQuestions: [
			"Is the measurement for one current, or does it include transport across a section and through different depths?",
			"Which location and averaging period are being reported?"
		],
		whatWouldChangeMinds: ["Check the observing system's definition and compare like transport measures before interpreting differences."],
		misconceptions: ["A change in one surface current statistic does not directly measure the whole overturning circulation."],
		editorSummary: "The Gulf Stream participates in Atlantic circulation but is not the entire overturning system.",
		population: "North Atlantic upper currents and the basin-scale overturning circulation.",
		scope: "Explain definitions and measurement scope without forecasting future circulation.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "The contribution of different processes and currents depends on the section and metric used.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("What Is the AMOC?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/amoc.html", "", "Defines the overturning and relates northward surface flow to the deeper return pathway.", "technical_reference", "supports", checkedAt),
			researchSource("Currents, Waves, and Tides", "Smithsonian Ocean", undefined, "https://ocean.si.edu/planet-ocean/tides-currents/currents-waves-and-tides", "", "Distinguishes wind-driven and density-related components of circulation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-zero-sea-level-anomaly-mean-the-ocean-surface-is-flat",
		title: "Does zero sea-level anomaly mean the ocean surface is flat?",
		bottomLine: "No. Zero anomaly means sea surface height at a location is close to its own reference average. Different places can match their averages and still have different absolute heights.",
		stableCore: [
			"A height anomaly subtracts a mean height that can vary from place to place.",
			"A map of anomaly alone does not show the full height slope used to infer geostrophic currents. The average slope may still be present."
		],
		openQuestions: [
			"What reference mean does the anomaly use?",
			"Does the map show anomaly, full dynamic topography or another height variable?"
		],
		whatWouldChangeMinds: ["Compare the variable definitions and reconstruct comparable heights before interpreting a slope."],
		misconceptions: ["Zero anomaly does not mean zero height or zero current."],
		editorSummary: "A sea-level anomaly measures departure from a local reference rather than the complete shape of the surface.",
		population: "Gridded sea surface height and anomaly products.",
		scope: "Distinguish local departures from absolute height and surface slope.",
		excludedEvidence: ["Exclude interpreting an isolated observation as a global trend or a local navigation forecast."],
		uncertainty: "Reference periods and height conventions differ across products.",
		searchDatabases: ["Ocean observing program methods, agency product documentation and oceanographic technical references"],
		sources: [
			researchSource("Sea Surface Height Variables and Their Definitions", "Copernicus Marine Service", undefined, "https://help.marine.copernicus.eu/en/articles/6025269-sea-surface-height-variables-and-their-definitions", "", "Defines anomaly as the difference between observed sea surface height and the mean sea surface.", "technical_reference", "supports", checkedAt),
			researchSource("Ocean Surface Topography", "NASA Jet Propulsion Laboratory", undefined, "https://podaac.jpl.nasa.gov/OceanSurfaceTopography", "", "Describes actual sea surface topography relative to a reference and its use in studying circulation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
