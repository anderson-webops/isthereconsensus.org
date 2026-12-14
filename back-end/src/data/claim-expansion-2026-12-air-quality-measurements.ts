import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:41:07.000Z";
const topicSlug = "climate-and-environment";

export const airQualityMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-the-us-air-quality-index-add-up-all-the-pollutants",
		title: "Does the US Air Quality Index add up all the pollutants?",
		bottomLine: "No. The U.S. index converts each reported pollutant measurement to a score on its own scale, then reports the highest score. A single index number can therefore hide which pollutant is driving it or what the other reported pollutants are doing.",
		stableCore: [
			"The overall number represents the largest available pollutant score.",
			"Two places can have the same index number because of different pollutants."
		],
		openQuestions: [
			"Which pollutant had the highest score?",
			"Which pollutants were available for the area and time?"
		],
		whatWouldChangeMinds: ["Check the pollutant-specific readings to compare two locations with the same headline number."],
		misconceptions: ["The U.S. index is not a sum or average of pollutant scores."],
		editorSummary: "The overall number represents the largest available pollutant score.",
		population: "U.S. Air Quality Index reports.",
		scope: "Explain how pollutant-specific scores determine the overall index.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "The public score depends on which pollutants were actually available for reporting.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Technical Assistance Document for Reporting the Air Quality Index", "U.S. Environmental Protection Agency", undefined, "https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf", "", "Specifies taking the maximum across pollutant-specific index values.", "technical_reference", "supports", checkedAt),
			researchSource("AirNow Interactive Map", "AirNow", undefined, "https://gispub.epa.gov/airnow/", "", "Explains how the interactive map displays the highest available NowCast across the pollutants it shows.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-current-aqi-an-instant-reading",
		title: "Is the current AQI an instant reading?",
		bottomLine: "No. In AirNow, the current AQI often uses a NowCast, which combines measurements from several recent hours. It is designed to respond to changing conditions. It can differ from both a single sensor reading right now and the completed daily AQI.",
		stableCore: [
			"A posted hourly number can be calculated using measurements from earlier hours.",
			"For fine particles the completed daily index uses a 24-hour concentration average."
		],
		openQuestions: [
			"Is the display showing a NowCast, a daily result, or a forecast?",
			"How quickly have concentrations changed over the last few hours?"
		],
		whatWouldChangeMinds: ["Compare records with the same averaging method before interpreting a difference."],
		misconceptions: ["An hourly display does not mean the calculation used only one hour."],
		editorSummary: "A posted hourly number can be calculated using measurements from earlier hours.",
		population: "AirNow current and daily particle pollution displays.",
		scope: "Distinguish the NowCast from an instantaneous measurement and a completed daily report.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "The influence of earlier measurements changes with recent conditions and data availability.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Using the Air Quality Index", "AirNow", undefined, "https://www.airnow.gov/aqi/aqi-basics/using-air-quality-index/", "", "Distinguishes the current NowCast from a complete daily AQI and explains the use of multiple hours.", "technical_reference", "supports", checkedAt),
			researchSource("Wildfire Smoke: A Guide for Public Health Officials", "U.S. Environmental Protection Agency", undefined, "https://document.airnow.gov/wildfire-smoke-guide.pdf", "", "Describes how the particle NowCast reacts when the concentration changes quickly.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-pm10-already-include-pm2-5",
		title: "Does PM10 already include PM2.5?",
		bottomLine: "Yes. PM10 includes both fine particles and a larger size fraction. PM2.5 is the fine fraction selected by a smaller size cut point. Adding the two measures would count much of the fine material twice.",
		stableCore: [
			"Both terms refer to particle size ranges rather than a chemical ingredient.",
			"The larger fraction between the two cut points is often called coarse PM."
		],
		openQuestions: [
			"Were the two values measured together at the same location?",
			"Is the reported coarse quantity labeled PM10 minus PM2.5?"
		],
		whatWouldChangeMinds: ["Check the definitions and comparable sampling methods before subtracting or comparing concentrations."],
		misconceptions: ["PM10 is not simply the particles that are larger than PM2.5."],
		editorSummary: "Both terms refer to particle size ranges rather than a chemical ingredient.",
		population: "Air reports that give PM10 and PM2.5 measurements.",
		scope: "Explain the overlapping size ranges and their difference.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "The instruments’ size selection is gradual rather than an exact on-off cutoff.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Particulate Matter Basics", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/pm-pollution/particulate-matter-pm-basics", "", "Defines the overlapping particle size categories.", "technical_reference", "supports", checkedAt),
			researchSource("Overview of Particulate Matter Air Quality in the United States", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2025-08/pm_2024.pdf", "", "Explains aerodynamic size cut points and the larger fraction between them.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-air-samples-with-the-same-pm2-5-have-very-different-numbers-of-particles",
		title: "Can two air samples with the same PM2.5 have very different numbers of particles?",
		bottomLine: "Yes. A PM2.5 concentration summarizes the mass of fine particles per volume of air. Many very small particles can weigh the same as a much smaller number of larger fine particles. You need a particle count or size distribution to tell the difference.",
		stableCore: [
			"Mass concentration and particle number concentration are different quantities.",
			"Very small particles can contribute a lot to the count but little to total mass."
		],
		openQuestions: [
			"Was the instrument reporting a mass estimate or a particle count?",
			"Which particle sizes were included?"
		],
		whatWouldChangeMinds: ["Compare size-resolved number measurements when the count matters."],
		misconceptions: ["The same mass reading does not establish the same number or sizes of particles."],
		editorSummary: "Mass concentration and particle number concentration are different quantities.",
		population: "Ambient air samples containing fine and ultrafine particles.",
		scope: "Distinguish particle count from fine particle mass.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "Converting between them requires assumptions about size, shape and density.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Introduction to Ambient Air Pollution", "World Health Organization", undefined, "https://cdn.who.int/media/docs/default-source/air-pollution-documents/air-quality-and-health/m1_intro-ambient-ap.pdf", "", "Explains why ultrafine particles can have large counts and low mass contributions.", "technical_reference", "supports", checkedAt),
			researchSource("Particle Emissions from Mobile Sources: Ultrafine Particle Emissions and Definition", "Science of the Total Environment", undefined, "https://pmc.ncbi.nlm.nih.gov/articles/PMC9074695/", "", "Describes the distinct size distributions for particle number and mass.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-pm2-5-reading-tell-whether-the-particles-came-from-smoke-or-traffic",
		title: "Can a PM2.5 reading tell whether the particles came from smoke or traffic?",
		bottomLine: "The number alone cannot. It gives the total mass of particles in a size range, not their ingredients or origin. Investigators can use chemical measurements, wind, location and timing together to assess which sources contributed.",
		stableCore: [
			"More than one source can contribute particles to the same air sample.",
			"Some particles form in the atmosphere after gases are emitted."
		],
		openQuestions: [
			"Was particle chemistry measured?",
			"What potential sources were upwind at the time?"
		],
		whatWouldChangeMinds: ["Look for consistent composition, timing and weather evidence before attributing a rise to one source."],
		misconceptions: ["A rise in PM2.5 is not a unique fingerprint for smoke or traffic."],
		editorSummary: "More than one source can contribute particles to the same air sample.",
		population: "Ambient particle monitors reporting total fine particle concentration.",
		scope: "Distinguish a total from evidence about its sources.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "Chemical signatures can overlap or change as particles travel.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Particulate Matter Basics", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/pm-pollution/particulate-matter-pm-basics", "", "Identifies multiple particle sources and notes that some particles form in the air.", "technical_reference", "supports", checkedAt),
			researchSource("Guidance for PM2.5 Permit Modeling", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/sites/default/files/2020-09/documents/guidance_for_pm25_permit_modeling.pdf", "", "Describes the use of composition measurements alongside mass in source attribution.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-humidity-affect-a-low-cost-air-particle-sensors-readings",
		title: "Can humidity affect a low-cost air particle sensor’s readings?",
		bottomLine: "Yes. Many low-cost particle sensors estimate mass from how particles scatter light. In humid air, some particles take up water and scatter more light. A reading can therefore change in part because of humidity rather than because more dry particle material was added.",
		stableCore: [
			"An optical sensor does not weigh all the particles it reports.",
			"Some networks apply corrections that use relative humidity and other observations."
		],
		openQuestions: [
			"Was the outdoor humidity different between the two readings?",
			"Does the displayed value include a correction?"
		],
		whatWouldChangeMinds: ["Compare sensor data with a nearby reference monitor and humidity records before interpreting the difference."],
		misconceptions: ["A higher raw optical reading does not always mean more dry particles entered the air."],
		editorSummary: "An optical sensor does not weigh all the particles it reports.",
		population: "Optical fine-particle sensors used outdoors.",
		scope: "Explain how particle growth and measurement method affect readings.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "The direction and size of the effect depend on particles and sensor design.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Enhanced Air Sensor Guidebook", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017AWL.TXT", "", "Reviews optical particle sensors and notes that humidity and particle properties can affect them.", "technical_reference", "supports", checkedAt),
			researchSource("AirNow Fire and Smoke Map: Building Trust in Air Quality Sensors", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2024-10/wed130_sensors_evans.pdf", "", "Describes the use of relative humidity in correcting some sensor records.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-compare-an-air-sensor-with-a-reference-monitor-in-the-same-place",
		title: "Why compare an air sensor with a reference monitor in the same place?",
		bottomLine: "Putting the two instruments next to each other lets them sample similar air under similar conditions. That makes it easier to see whether the sensor consistently reads too high or too low. Comparing monitors across town can instead mix instrument differences with real differences in the air.",
		stableCore: [
			"Running instruments together is called collocation.",
			"A comparison across several conditions tells more than a single side-by-side reading."
		],
		openQuestions: [
			"Did the instruments sample the same air at the same times?",
			"Were the concentration and weather ranges similar to those expected later?"
		],
		whatWouldChangeMinds: ["Use matched-time data under a range of conditions to interpret any persistent difference."],
		misconceptions: ["Two monitors agreeing for one hour is not a complete evaluation of performance."],
		editorSummary: "Running instruments together is called collocation.",
		population: "Field evaluation of low-cost ambient air sensors.",
		scope: "Explain what collocation helps control when comparing instruments.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "A correction tested in one place or season may not apply everywhere.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Air Sensor Collocation: A Method to Check and Compare Sensor Measurements", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2022-10/Brown_Ryan_Air_Sensors_Collocation_Shelters_Wed_1610_508.pdf", "", "Defines collocation and its use in evaluating bias and precision.", "technical_reference", "supports", checkedAt),
			researchSource("Enhanced Air Sensor Guidebook", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017AWL.TXT", "", "Discusses comparing instruments under representative real-world conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-smoke-plume-on-a-satellite-map-mean-smoke-has-reached-the-ground",
		title: "Does a smoke plume on a satellite map mean smoke has reached the ground?",
		bottomLine: "No. A satellite can detect smoke above the area without showing that people at ground level are in it. An elevated plume can pass over a site with little change at its surface monitor. Ground readings and information about plume height are needed to distinguish the two.",
		stableCore: [
			"The map shows where smoke is detected overhead.",
			"Clouds or nighttime can limit some satellite smoke observations."
		],
		openQuestions: [
			"Did nearby surface monitors also show an increase?",
			"Is there evidence about the vertical position of the plume?"
		],
		whatWouldChangeMinds: ["Compare the overhead plume with surface observations at matching times."],
		misconceptions: ["A mapped plume is not a direct measurement of ground-level concentration."],
		editorSummary: "The map shows where smoke is detected overhead.",
		population: "Satellite smoke overlays and surface air quality measurements.",
		scope: "Distinguish an overhead detection from smoke at ground level.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "Surface monitors can miss local variation and satellite detections have observation limits.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("AirNow Fire and Smoke Map", "AirNow", undefined, "https://fire.airnow.gov/", "", "Explains that smoke visible on the map may not affect ground-level air quality.", "technical_reference", "supports", checkedAt),
			researchSource("Wildfire Smoke: A Guide for Public Health Officials", "U.S. Environmental Protection Agency", undefined, "https://document.airnow.gov/wildfire-smoke-guide.pdf", "", "Describes using surface measurements and other information to interpret satellite plumes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-air-quality-beside-a-highway-differ-from-the-reading-across-town",
		title: "Can air quality beside a highway differ from the reading across town?",
		bottomLine: "Yes. For some pollutants, concentrations can be higher near busy roads and can change over relatively short distances. Wind direction, traffic and surrounding terrain influence the pattern. A monitor placed to represent a wider area answers a different question from one beside the road.",
		stableCore: [
			"Monitoring networks can deliberately include near-road sites and sites intended to represent larger areas.",
			"Some pollutants change more sharply with distance from roadways than others."
		],
		openQuestions: [
			"Is the comparison for the same pollutant and time?",
			"Was the location upwind or downwind of the highway?"
		],
		whatWouldChangeMinds: ["Use measurements from both settings under comparable traffic and weather conditions."],
		misconceptions: ["A city-wide reading does not establish the same concentration at every curb."],
		editorSummary: "Monitoring networks can deliberately include near-road sites and sites intended to represent larger areas.",
		population: "Outdoor air monitoring near roads and in surrounding neighborhoods.",
		scope: "Explain how monitor siting changes what a reading represents.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "Distance patterns depend on pollutant, traffic and local airflow.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Near-Road NO₂ Monitoring Technical Assistance Document", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100EPRZ.TXT", "", "Describes how wind and siting affect near-road nitrogen dioxide gradients.", "technical_reference", "supports", checkedAt),
			researchSource("Interactive Map of Air Quality Monitors", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/outdoor-air-quality-data/interactive-map-air-quality-monitors", "", "Identifies near-road monitoring sites as a distinct part of the wider network.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-ground-level-ozone-rise-far-from-the-sources-of-its-ingredients",
		title: "Can ground-level ozone rise far from the sources of its ingredients?",
		bottomLine: "Yes. Ground-level ozone can form when other pollutants react in sunlight. Air can travel while those reactions occur, and wind can carry ozone away from where it formed. Measurable ozone can therefore build up away from the original emissions.",
		stableCore: [
			"Ground-level ozone is mainly formed in the air from precursor pollutants.",
			"Wind can move precursors, ozone, or both before a monitor detects a change."
		],
		openQuestions: [
			"Was the site downwind during sunny conditions?",
			"Did the air mass pass areas with substantial precursor emissions?"
		],
		whatWouldChangeMinds: ["Compare ozone, precursor pollutants and wind records before assigning the rise to a nearby source."],
		misconceptions: ["The location of a high ozone reading does not identify the location of its causes."],
		editorSummary: "Ground-level ozone is mainly formed in the air from precursor pollutants.",
		population: "Ground-level ozone formed in outdoor air.",
		scope: "Explain the roles of chemistry and transport in rural and downwind ozone.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "Weather and the mixture of precursor pollutants affect when and where ozone rises.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Ground-Level Ozone Basics", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/ground-level-ozone-pollution/ground-level-ozone-basics", "", "Explains sunlight-driven ozone chemistry and long-distance transport.", "technical_reference", "supports", checkedAt),
			researchSource("Integrated Science Assessment for Ozone and Related Photochemical Oxidants", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2026-07/ozone_final_isa_2013.PDF", "", "Describes why ozone is classified as a secondary pollutant.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-humid-air-look-hazier-without-a-comparable-rise-in-dry-particle-mass",
		title: "Can humid air look hazier without a comparable rise in dry particle mass?",
		bottomLine: "Yes. Some particles absorb water from humid air, which can make them larger and better at scattering light. The view can become hazier without a similarly sized increase in the dry material those particles contain.",
		stableCore: [
			"The view depends on how strongly particles scatter or absorb light, not just on their dry mass.",
			"Particle composition can change the strength of the humidity response."
		],
		openQuestions: [
			"Had the humidity changed before visibility dropped?",
			"Was the haze associated with particle growth, droplets, or new emissions?"
		],
		whatWouldChangeMinds: ["Compare humidity, the particle mass record and visibility rather than using the view as a concentration measurement."],
		misconceptions: ["The loss of a clear view does not specify how much dry particle mass was added."],
		editorSummary: "The view depends on how strongly particles scatter or absorb light, not just on their dry mass.",
		population: "Outdoor visibility changes in humid air.",
		scope: "Explain why haze and dry particle mass need not change in proportion.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "Particle size, chemistry and light conditions all affect visibility.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("Basic Information About Visibility", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/visibility/basic-information-about-visibility", "", "Describes stronger scattering by some particle types in humid conditions.", "technical_reference", "supports", checkedAt),
			researchSource("Review of Particulate Matter Air Quality Standards: Staff Paper", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1009MLC.TXT", "", "Explains how humidity-driven particle growth affects light scattering.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-current-air-quality-reading-change-after-it-was-first-posted",
		title: "Can a current air quality reading change after it was first posted?",
		bottomLine: "Yes. AirNow reports recent measurements before the full validation used for EPA’s regulatory record. A preliminary number can be changed or removed after review. That does not mean the whole record is unreliable; it means the two versions serve different purposes.",
		stableCore: [
			"The preliminary record prioritizes timely reporting.",
			"Full regulatory validation occurs separately from the live display."
		],
		openQuestions: [
			"Is the comparison between a current display and a later archive?",
			"Does the underlying record carry a qualifier or change in status?"
		],
		whatWouldChangeMinds: ["Use the validated dataset for a historical comparison and check the time and site identifiers."],
		misconceptions: ["A number visible in a current map is not necessarily final historical data."],
		editorSummary: "The preliminary record prioritizes timely reporting.",
		population: "Preliminary AirNow measurements and validated U.S. regulatory records.",
		scope: "Distinguish timely reporting from full validation.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "A later discrepancy can also reflect a different averaging window or monitor.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("About the Data", "AirNow", undefined, "https://smoke.airnow.gov/about-the-data/", "", "Explains that preliminary AirNow readings do not undergo the same validation as the regulatory database.", "technical_reference", "supports", checkedAt),
			researchSource("AirNow Interactive Map", "AirNow", undefined, "https://gispub.epa.gov/airnow/", "", "Labels displayed observations as preliminary and subject to change.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-gap-in-the-air-quality-map-mean-there-is-no-pollution-there",
		title: "Does a gap in the air quality map mean there is no pollution there?",
		bottomLine: "No. A gap can mean there is no nearby instrument reporting that pollutant, or there are not enough measurements to calculate the displayed value. It does not assign the area a concentration of zero.",
		stableCore: [
			"A monitor can measure some pollutants and not others.",
			"Reporting can stop temporarily during maintenance or a data outage."
		],
		openQuestions: [
			"Does the map indicate missing information or a measured result?",
			"Which monitoring sites and pollutants are included in that layer?"
		],
		whatWouldChangeMinds: ["Inspect the monitor list and time of the last valid reading before interpreting a gap."],
		misconceptions: ["No reported result is not the same as a clean-air reading."],
		editorSummary: "A monitor can measure some pollutants and not others.",
		population: "Public ambient air quality maps and monitor records.",
		scope: "Distinguish missing coverage from a low measured value.",
		excludedEvidence: ["Exclude estimating individual exposure or health risk from one map display or measurement."],
		uncertainty: "Locations without direct measurements may not match nearby points in the network.",
		searchDatabases: ["U.S. EPA and AirNow monitoring methods, World Health Organization training materials and published aerosol measurement research"],
		sources: [
			researchSource("AirNow Interactive Map", "AirNow", undefined, "https://gispub.epa.gov/airnow/", "", "Explains which pollutants appear on the public map and what the reported data represent.", "technical_reference", "supports", checkedAt),
			researchSource("Interactive Map of Air Quality Monitors", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/outdoor-air-quality-data/interactive-map-air-quality-monitors", "", "Shows that monitoring types and locations differ across the network.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
