import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:31:08.000Z";
const topicSlug = "weather-and-forecasting";

export const forecastInterpretationClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-the-hurricane-forecast-cone-show-everywhere-the-storm-can-cause-damage",
		title: "Does the hurricane forecast cone show everywhere the storm can cause damage?",
		bottomLine: "No. The cone shows uncertainty about where the storm's center may travel. Hurricane winds, heavy rain and coastal flooding can extend well outside it. Use the current local warnings and hazard maps to check what could affect you.",
		stableCore: [
			"For the standard U.S. National Hurricane Center cone, widths come from historical errors in forecast center positions at each lead time.",
			"The center can track outside the cone. A wider cone later in the forecast does not mean the storm itself is expected to grow wider."
		],
		openQuestions: [
			"Which cone product and advisory time are being shown?",
			"What do the separate wind, rain and surge forecasts say about a particular location?"
		],
		whatWouldChangeMinds: ["Compare the latest center-track graphic with its legend and the relevant local hazard products."],
		misconceptions: ["Being outside the cone does not mean being outside the storm's hazards."],
		editorSummary: "The track cone describes uncertainty about the storm's center, not the reach of hazardous conditions.",
		population: "Standard U.S. National Hurricane Center tropical cyclone track graphics.",
		scope: "Explain the cone and point readers to separate hazard information.",
		excludedEvidence: ["Exclude situation-specific evacuation advice and methodology for experimental cones."],
		uncertainty: "Individual storms can depart from historical error patterns, and separate local hazards evolve as forecasts update.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("Definition of the NHC Track Forecast Cone", "National Hurricane Center", undefined, "https://www.nhc.noaa.gov/aboutcone.shtml?text=", "", "Defines the standard cone using historical errors in the forecast center at successive lead times.", "technical_reference", "supports", checkedAt),
			researchSource("Understand Forecast Information", "National Oceanic and Atmospheric Administration", undefined, "https://www.noaa.gov/understand-forecast-information", "", "Distinguishes the hurricane center track from separate forecast products for rainfall, wind and other hazards.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "whats-the-difference-between-a-tornado-watch-and-a-warning",
		title: "What's the difference between a tornado watch and a warning?",
		bottomLine: "In the U.S., a tornado watch means conditions are favorable for tornadoes in or near the watch area. A tornado warning means a tornado has been sighted or indicated by radar. If a warning covers your location, seek shelter immediately and follow official instructions.",
		stableCore: [
			"A watch often covers a larger region for several hours. A warning is generally for a smaller area facing a more immediate threat.",
			"A tornado warning can be issued even if no watch is already in effect."
		],
		openQuestions: [
			"What area and time does the current alert cover?",
			"Has the local weather office issued a newer alert?"
		],
		whatWouldChangeMinds: ["Consult current alerts from the National Weather Service and compare the affected locations and times."],
		misconceptions: ["A warning does not require a visual sighting or a previously issued watch."],
		editorSummary: "A watch calls for readiness; a warning calls for immediate action in the affected area.",
		population: "National Weather Service tornado alerts in the United States.",
		scope: "Distinguish the two types of alert and retain the immediate-action meaning of a warning.",
		excludedEvidence: ["Exclude interpreting live radar or recommending a site-specific shelter plan."],
		uncertainty: "Other countries use different alert systems; current local alerts take precedence over any general explanation.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("Understand Tornado Alerts", "National Weather Service", undefined, "https://www.weather.gov/safety/tornado-ww", "", "Defines the watch and warning and links them to readiness and immediate shelter.", "technical_reference", "supports", checkedAt),
			researchSource("National Weather Service Glossary: Warning", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=WARNING", "", "Confirms that radar can trigger a warning and a watch is not a prerequisite.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-hurricane-category-tell-you-how-much-flooding-to-expect",
		title: "Does a hurricane category tell you how much flooding to expect?",
		bottomLine: "No. The Saffir-Simpson category rates a hurricane's maximum sustained wind. A lower-category hurricane can still produce dangerous rain flooding or storm surge. A local flood forecast answers a different question than the category.",
		stableCore: [
			"Rainfall flooding depends on how much rain falls, where it falls and how fast water can drain.",
			"Storm surge also depends on the size and path of the storm, the shape of the coast and other local conditions."
		],
		openQuestions: [
			"What flood hazards are identified for the location?",
			"What do surge, rainfall and river forecasts show independently of wind intensity?"
		],
		whatWouldChangeMinds: ["Compare flooding with storm-specific surge and rain products rather than using the wind category alone."],
		misconceptions: ["A hurricane category is not a ranking of all the dangers a storm can bring."],
		editorSummary: "The wind category and flooding forecasts report different hazards.",
		population: "Hurricanes classified using the Saffir-Simpson Hurricane Wind Scale.",
		scope: "Explain the category's limits for rain and coastal flooding.",
		excludedEvidence: ["Exclude personal flood-risk estimates and instructions for a specific storm."],
		uncertainty: "The same category can accompany different local flood outcomes as rainfall, track and terrain change.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("Saffir-Simpson Hurricane Wind Scale", "National Hurricane Center", undefined, "https://www.nhc.noaa.gov/aboutsshws.php", "", "Defines the category solely by maximum sustained wind and explicitly excludes surge and rain flooding.", "technical_reference", "supports", checkedAt),
			researchSource("Storm Surge Overview", "National Hurricane Center", undefined, "https://www.nhc.noaa.gov/surge/", "", "Describes why surge depends on storm and coastline characteristics beyond a storm's category.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-storm-surge-the-same-as-storm-tide",
		title: "Is storm surge the same as storm tide?",
		bottomLine: "No. Storm surge is the rise in sea level above the predicted astronomical tide caused by a storm. Storm tide includes both the predicted tide and the surge. The same surge can therefore produce a higher water level at high tide.",
		stableCore: [
			"If the predicted tide is 2 feet above a stated reference and the surge is 3 feet, the storm tide is about 5 feet above that same reference, before considering waves.",
			"A separate inundation estimate can describe water depth above normally dry ground, which is not the same as height above a tide reference."
		],
		openQuestions: [
			"What reference level does the reported height use?",
			"Does the product show a predicted tide, surge, total water level or depth above ground?"
		],
		whatWouldChangeMinds: ["Read the official product legend and compare heights only when their reference levels and time periods match."],
		misconceptions: ["A three-foot surge does not mean three feet of water above the ground everywhere."],
		editorSummary: "Storm tide includes the ordinary tide as well as the storm-driven rise; inundation uses ground level as its reference.",
		population: "Coastal water levels during storms.",
		scope: "Distinguish storm surge, storm tide and above-ground inundation.",
		excludedEvidence: ["Exclude calculating water depth at a specific address."],
		uncertainty: "Timing of the tide, wave action and terrain can change local flooding.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("What is the difference between storm surge and storm tide?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/stormsurge-stormtide.html", "", "Defines the difference between storm surge and storm tide.", "technical_reference", "supports", checkedAt),
			researchSource("Defining Storm Surge, Storm Tide, and Inundation", "National Weather Service", undefined, "https://slosh.nws.noaa.gov/etsurge/DefineAGL.pdf", "", "Distinguishes heights referenced to the tide from water depths above ground.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-100-year-flood-happen-twice-in-a-few-years",
		title: "Can a 100-year flood happen twice in a few years?",
		bottomLine: "Yes. A 100-year flood means a flood of that size or larger has an estimated 1% chance in any given year at that place. There is no waiting period after one happens.",
		stableCore: [
			"If the yearly probability stayed at 1% and years were independent, the chance of at least one such flood in 30 years would be about 26%.",
			"The flood level linked to that probability depends on the location and the data and methods used to estimate it."
		],
		openQuestions: [
			"When was the local probability or map last updated?",
			"Have changing land use, river conditions or rainfall altered the risk?"
		],
		whatWouldChangeMinds: ["Review an updated local flood-frequency analysis and check its assumptions before comparing events across decades."],
		misconceptions: ["One flood does not reset a century-long clock."],
		editorSummary: "A return period describes annual exceedance probability, not a schedule for rare floods.",
		population: "Flood-frequency statistics at a defined location.",
		scope: "Explain the 1% annual chance and a conditional multi-year example.",
		excludedEvidence: ["Exclude predictions for individual properties and advice about insurance requirements."],
		uncertainty: "Actual probabilities can change, and estimates from short records can be imprecise.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("The 100-Year Flood", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/100-year-flood", "", "Explains that the 100-year label means 1% annual chance and that events can recur in nearby years.", "technical_reference", "supports", checkedAt),
			researchSource("Floodplain Management Study Guide and Desk Reference", "Federal Emergency Management Agency", undefined, "https://www.fema.gov/sites/default/files/documents/fema-480_floodplain-management-study-guide_local-officials.pdf", "", "Describes the annual-chance flood and explains why multiple events can occur within much less than a century.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-equal-chances-seasonal-outlook-predict-normal-weather",
		title: "Does an equal-chances seasonal outlook predict normal weather?",
		bottomLine: "No. In the U.S. Climate Prediction Center's usual three-category outlook, equal chances means below-normal, near-normal and above-normal conditions each have about a one-in-three chance. Near-normal is one possible outcome.",
		stableCore: [
			"The categories refer to where a month's or season's average temperature or total precipitation falls in the historical distribution.",
			"An outlook for the whole period does not specify which individual days will be hot, cold, wet or dry."
		],
		openQuestions: [
			"Is the map for temperature or precipitation, and what period does it cover?",
			"What reference years and category boundaries were used?"
		],
		whatWouldChangeMinds: ["Read the full category probabilities and the map legend for the particular period and region."],
		misconceptions: ["A white equal-chances area is not a prediction that readings will stay near the average."],
		editorSummary: "Equal chances means the seasonal outlook does not favor any of the three categories.",
		population: "Standard three-category U.S. Climate Prediction Center outlooks.",
		scope: "Explain equal chances as a statement of forecast probabilities.",
		excludedEvidence: ["Exclude claims about forecast skill for a particular region or season."],
		uncertainty: "Different products can use different periods and thresholds; check the published legend.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("Guide to Interpreting Climate Prediction Center Products", "National Weather Service", undefined, "https://www.weather.gov/afc/GuideToInterpretCPCProducts", "", "Defines equal chances as one-third probability in each category and provides interpretation examples.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding NOAA's Monthly and Seasonal Climate Outlooks", "National Oceanic and Atmospheric Administration", undefined, "https://www.climate.gov/news-features/understanding-climate/understanding-noaas-monthly-and-seasonal-climate-outlooks", "", "Explains that seasonal probabilities apply to categories of the historical distribution, not to daily weather.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-doppler-radar-show-little-motion-when-wind-is-strong",
		title: "Why can Doppler radar show little motion when wind is strong?",
		bottomLine: "A single radar measures how fast targets move toward or away from it. A strong wind blowing across its beam can appear slow on the velocity image because very little of the motion is along the beam.",
		stableCore: [
			"Weather radar infers motion from targets such as raindrops. The reported velocity is the component along the beam, called radial velocity.",
			"A radar can sample air well above the surface. A near-zero radial velocity is not an observation of calm surface wind."
		],
		openQuestions: [
			"Where is the radar located relative to the feature?",
			"What is the beam height and what targets produced the returns?"
		],
		whatWouldChangeMinds: ["Compare the velocity image with the beam orientation and independent wind observations at a comparable height."],
		misconceptions: ["A radar velocity color does not by itself give the full wind speed or direction."],
		editorSummary: "A single radar measures motion along its beam and cannot directly measure motion across it.",
		population: "Single-station Doppler weather-radar velocity products.",
		scope: "Explain the radial component and its relation to actual wind.",
		excludedEvidence: ["Exclude diagnosing tornadoes or other live hazards from an image."],
		uncertainty: "Beam height, target motion and processing can affect how the data relate to winds at a particular place.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("National Weather Service Glossary: Doppler", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=doppler", "", "Defines Doppler radar radial velocity as motion parallel to the radar beam.", "technical_reference", "supports", checkedAt),
			researchSource("Area Radars", "National Weather Service", undefined, "https://www.weather.gov/cle/Area_Radars", "", "Explains why radar velocity can understate wind speed when the motion is not parallel to the beam.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-us-drought-monitor-predict-next-months-drought",
		title: "Does the U.S. Drought Monitor predict next month's drought?",
		bottomLine: "No. The weekly U.S. Drought Monitor maps recent conditions. Its authors combine rainfall, soil moisture, streamflow and other evidence. Separate outlooks estimate how drought may change in the future.",
		stableCore: [
			"A drought map is not just a rainfall map. Water stores, vegetation and observations of impacts can provide evidence on different timescales.",
			"The reported category can reflect both short-term soil or crop conditions and longer-term changes in rivers, reservoirs or groundwater."
		],
		openQuestions: [
			"Which week's data were available by the cutoff?",
			"Are the impacts short-term, long-term or both?"
		],
		whatWouldChangeMinds: ["Check the date and type of map before comparing observed drought status with an outlook."],
		misconceptions: ["A current drought category does not say exactly how wet or dry the next month will be."],
		editorSummary: "The U.S. Drought Monitor summarizes recent observed conditions, while outlooks address future change.",
		population: "Weekly U.S. Drought Monitor maps.",
		scope: "Explain what the monitoring product measures and its time boundary.",
		excludedEvidence: ["Exclude predicting local drought impacts and interpreting eligibility for government programs."],
		uncertainty: "The map synthesizes evidence and may not capture every local variation or rain event after its cutoff.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("What is the U.S. Drought Monitor?", "National Drought Mitigation Center", undefined, "https://droughtmonitor.unl.edu/About/WhatistheUSDM.aspx", "", "Describes the evidence inputs and explicitly distinguishes recent conditions from a forecast.", "technical_reference", "supports", checkedAt),
			researchSource("Drought Classification", "U.S. Drought Monitor", undefined, "https://droughtmonitor.unl.edu/About/AbouttheData/DroughtClassification.aspx", "", "Explains the drought categories, timescales and impacts represented.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-atmospheric-river-category-tell-you-how-deep-flooding-will-be",
		title: "Does an atmospheric river category tell you how deep flooding will be?",
		bottomLine: "No. The atmospheric river scale describes how much water vapor is moving through the air and how long that flow lasts at a location. Flood depth also depends on how much rain actually falls, wetness of the ground and how the water drains.",
		stableCore: [
			"The published scale ranks peak water-vapor transport and adjusts for how long atmospheric river conditions continue.",
			"Terrain can help turn moving moisture into rain or snow. Wet soils, burn scars and the shape of a watershed affect how rapidly water runs off."
		],
		openQuestions: [
			"What rainfall, snow level and streamflow do the local forecasts show?",
			"What were the soil and watershed conditions before the event?"
		],
		whatWouldChangeMinds: ["Compare moisture transport with local precipitation forecasts and hydrological observations instead of inferring flood depth from the category."],
		misconceptions: ["The category describes the moisture flow, not a predicted water depth at a house or road."],
		editorSummary: "Atmospheric river strength and duration help describe the event, while local flood forecasts estimate the consequences.",
		population: "Atmospheric river categories and related precipitation impacts.",
		scope: "Distinguish moisture-transport categories from local flooding outcomes.",
		excludedEvidence: ["Exclude using a category as the sole basis for a safety decision."],
		uncertainty: "Local impacts depend on terrain, runoff, snow and rainfall patterns as well as the incoming moisture.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("A Scale to Characterize the Strength and Impacts of Atmospheric Rivers", "Bulletin of the American Meteorological Society", 2019, "https://pubs.usgs.gov/publication/70202024", "10.1175/BAMS-D-18-0023.1", "Introduces a category scale based on peak moisture transport and event duration and discusses vulnerability factors.", "landmark_study", "supports", checkedAt),
			researchSource("Ask the Scientist: Extreme Rainfall, Why It Happens and How We Predict It", "National Oceanic and Atmospheric Administration", undefined, "https://www.noaa.gov/stories/ask-scientist-extreme-rainfall-why-it-happens-and-how-we-predict-it", "", "Explains why rainfall rate, soil moisture and terrain affect flash flooding.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-one-dry-day-disprove-an-80-percent-rain-forecast",
		title: "Does one dry day disprove an 80% rain forecast?",
		bottomLine: "No. A forecast of 80% allows for both rain and no rain. To check whether forecasts giving 80% are reliable, look at many occasions with that forecast and see whether the defined rain event happened about eight times out of ten.",
		stableCore: [
			"The test needs the same event definition, forecast horizon and matching observations. A weather station at a different location might not verify the forecast that was issued.",
			"Good calibration is only one part of forecast quality. A forecast that always gives the historic average can be calibrated without distinguishing rainy situations from dry ones."
		],
		openQuestions: [
			"How many comparable 80% forecasts are available?",
			"Does the forecaster give probabilities that help distinguish higher-risk from lower-risk cases?"
		],
		whatWouldChangeMinds: ["Group repeated forecasts by the issued probability and compare each group's observed event frequency with its predicted probability."],
		misconceptions: ["An event happening after a low probability, or failing after a high probability, does not alone establish poor calibration."],
		editorSummary: "Forecast reliability concerns frequencies across many comparable events, not certainty in one case.",
		population: "Probability forecasts for a clearly defined weather event.",
		scope: "Explain calibration using an illustrative rain forecast.",
		excludedEvidence: ["Exclude judging a particular forecast provider without verification data."],
		uncertainty: "Small samples and differences in event definitions can make measured calibration misleading.",
		searchDatabases: ["Weather service product documentation, hydrology references and forecast verification research"],
		sources: [
			researchSource("Forecast User Guide: Statistical Concepts for Probabilistic Data", "European Centre for Medium-Range Weather Forecasts", undefined, "https://confluence.ecmwf.int/spaces/FUG/pages/673551875/Section%2B12.B%2BStatistical%2BConcepts%2B-%2BProbabilistic%2BData", "", "Explains why reliability compares issued probabilities with observed frequencies and separates calibration from other quality measures.", "technical_reference", "supports", checkedAt),
			researchSource("Guidelines for Streamflow Forecast Verification", "World Meteorological Organization", 2025, "https://public.wmo.int/resources/meteoworld/meteoworld-june-2025/guidelines-streamflow-forecast-verification", "", "Defines reliability as consistency between forecast probability and observed frequency.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
