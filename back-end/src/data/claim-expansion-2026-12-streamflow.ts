import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:43:00.000Z";
const topicSlug = "climate-and-environment";

export const streamflowClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-stream-gauge-measure-river-discharge-directly-all-the-time",
		title: "Does a stream gauge measure river discharge directly all the time?",
		bottomLine: "Usually no. Many stream gauges record water level continuously. Hydrologists use measurements of flow made at different levels to work out how to convert the gauge readings into a volume per second.",
		stableCore: [
			"Water level is called stage. Discharge is the volume passing a location in a given amount of time.",
			"The conversion, called a rating curve, belongs to that site. Some stations also use other measurements, such as water speed."
		],
		openQuestions: [
			"Which variables does the sensor measure?",
			"How does the agency calculate the published discharge at this station?"
		],
		whatWouldChangeMinds: ["Check the station method and compare its calculated discharge with direct measurements across the observed range."],
		misconceptions: ["A line labeled streamflow can include estimates made from measured water levels."],
		editorSummary: "Most continuous stream discharge records combine direct observations with an estimated relationship.",
		population: "Monitoring stations that use stage or other continuous observations to estimate flow.",
		scope: "Distinguish sensor observations from calculated discharge.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "The relationship can shift as the riverbed changes and may be less well constrained at rarely measured levels.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("Streamgaging Basics", "U.S. Geological Survey", undefined, "https://www.usgs.gov/mission-areas/water-resources/science/streamgaging-basics", "", "Explains periodic flow measurements and continuous estimates using a site-specific rating.", "technical_reference", "supports", checkedAt),
			researchSource("How Streamflow Is Measured", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/how-streamflow-measured", "", "Describes stage sensors, direct measurements of discharge and how a rating is built.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-river-stage-of-ten-feet-mean-the-river-is-ten-feet-deep",
		title: "Does a river stage of ten feet mean the river is ten feet deep?",
		bottomLine: "No. The gauge reports the water surface relative to a reference level at that site. The depth under the water depends on where the channel bottom is, and the depth over a nearby road depends on the elevation of that road.",
		stableCore: [
			"A gauge's zero is a surveying reference, not necessarily the lowest part of the channel.",
			"Flood stage is a local threshold used to describe when rising water begins to cause hazardous impacts. Ten feet can mean different things at different gauges."
		],
		openQuestions: [
			"What is the gauge's reference level?",
			"What impacts are listed for that site at the stage of interest?"
		],
		whatWouldChangeMinds: ["Compare the gauge datum and local impact table, and use surveyed elevations for any depth calculation."],
		misconceptions: ["The gauge reading is not the depth at every point around the river."],
		editorSummary: "Gauge stage is a reference-level measurement, and local impact thresholds have separate meanings.",
		population: "River gauges reporting water surface stage and local flood-stage thresholds.",
		scope: "Distinguish water-surface stage from bed depth and inundation depth.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "One gauge cannot describe the water surface or ground elevation across an entire floodplain.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("How Streamflow Is Measured", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/how-streamflow-measured", "", "Explains that a stage measurement is tied to a fixed reference elevation.", "technical_reference", "supports", checkedAt),
			researchSource("National Weather Service Glossary: Stage", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=STAGE", "", "Defines flood stage as a location-specific gauge height associated with impacts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-same-river-level-have-different-flow-rates-at-one-gauge",
		title: "Can the same river level have different flow rates at one gauge?",
		bottomLine: "Yes. Water can pass the gauge faster or slower at the same level. For example, a high river downstream can back water up and slow the current. Channel changes can also alter the usual link between level and flow.",
		stableCore: [
			"A simple rating works where water level has a sufficiently stable relationship with discharge.",
			"A flood wave or variable backwater can produce different discharge at the same gauge level. Some sites need extra observations or a method that accounts for changing flow."
		],
		openQuestions: [
			"Is the site influenced by water levels downstream?",
			"Were the compared observations made under similar channel and flow conditions?"
		],
		whatWouldChangeMinds: ["Compare direct discharge measurements at matched stages and document downstream conditions and channel changes."],
		misconceptions: ["A rating curve is a relationship calibrated to site conditions, not a permanent conversion of height into flow."],
		editorSummary: "The relation between water level and discharge can vary at the same gauge.",
		population: "River gauges subject to changing channel geometry, backwater or rapid flood waves.",
		scope: "Distinguish time-varying hydraulics and channel shifts from a stable stage-discharge relation.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "Whether differences matter depends on the gauge and the event.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("Dynamic Rating Method for Computing Discharge and Stage From Time-Series Data", "U.S. Geological Survey", 2025, "https://pubs.usgs.gov/publication/sir20245129/full", "10.3133/sir20245129", "Describes conditions such as variable backwater and fast-changing flow that make simple ratings unsuitable.", "technical_reference", "supports", checkedAt),
			researchSource("How Is a Rating Curve Used to Convert Gage Height Into Streamflow?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/how-a-rating-curve-used-convert-gage-height-streamflow", "", "Explains how channel changes, vegetation and floods can alter a stage-discharge relation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-highest-daily-average-the-same-as-a-rivers-peak-flow",
		title: "Is the highest daily average the same as a river's peak flow?",
		bottomLine: "Not necessarily. A river can reach a high level of discharge for an hour and run much lower for the rest of the day. The daily average smooths out that burst. An annual peak-flow series aims to capture the year's highest instantaneous rate.",
		stableCore: [
			"A daily mean summarizes the flow over the whole reporting day. A peak value describes a maximum rather than the amount of water that flowed all day.",
			"The two measures are useful for different questions. A short burst may dominate an instantaneous peak while contributing little to a daily average."
		],
		openQuestions: [
			"Is the downloaded value a daily mean or an instantaneous peak?",
			"Does the peak record give a date and enough information to match it to the event?"
		],
		whatWouldChangeMinds: ["Compare the official peak record and the daily mean for the event using the same gauge and units."],
		misconceptions: ["A lower daily average does not contradict a higher short-lived flood peak."],
		editorSummary: "Daily means and instantaneous peaks are distinct streamflow metrics.",
		population: "River records with daily means or annual instantaneous peaks.",
		scope: "Separate temporal aggregation from a difference in measurement units.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "Coverage and precision of peak dates vary across records.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("Get USGS Peak Data", "U.S. Geological Survey", undefined, "https://water.code-pages.usgs.gov/dataRetrieval/reference/read_waterdata_peaks.html", "", "Defines annual peak flow as the maximum instantaneous streamflow for the water year and describes date qualifiers.", "technical_reference", "supports", checkedAt),
			researchSource("StreamStats: Statistics Information Portal", "U.S. Geological Survey", undefined, "https://streamstats.usgs.gov/ss/?information-portal=statistics", "", "Defines separate daily-flow summaries and peak-based flood statistics.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-new-river-flow-readings-sometimes-change-later",
		title: "Why do new river flow readings sometimes change later?",
		bottomLine: "Agencies often publish readings before they finish checking them. Later field measurements can reveal a sensor problem or a shift in the relationship between water level and discharge. The agency may then revise the published value.",
		stableCore: [
			"Provisional values are released for timeliness and can be screened or revised.",
			"Field inspections and later measurements can support a different estimate, even if the first number looked plausible."
		],
		openQuestions: [
			"Is the present value marked provisional or approved?",
			"Does a new download give the same value and qualifier for that timestamp?"
		],
		whatWouldChangeMinds: ["Compare the archived preliminary value with the later agency-approved record and any applicable qualifiers."],
		misconceptions: ["A change after publication does not by itself identify an equipment fault or show that the station was wrong throughout the event."],
		editorSummary: "Provisional stream readings can change after quality review and additional field measurements.",
		population: "Near-real-time stream records from the U.S. Geological Survey.",
		scope: "Explain why an estimate can change between preliminary and approved releases.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "A change alone does not reveal its cause, and not every provisional series is approved for long-term publication.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("Provisional Data Statement", "U.S. Geological Survey", undefined, "https://waterdata.usgs.gov/provisional-data-statement/", "", "Describes routine screening, review and reasons preliminary values may subsequently change.", "technical_reference", "supports", checkedAt),
			researchSource("Current and Historical Instantaneous Data Availability", "U.S. Geological Survey", undefined, "https://waterdata.usgs.gov/iv-data-availability-statement/", "", "Distinguishes short-term provisional series from records intended for historical publication.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-us-water-year-begin-on-january-1",
		title: "Does a U.S. water year begin on January 1?",
		bottomLine: "No. In U.S. Geological Survey streamflow records, a water year runs from October 1 to September 30 and is named for the year it ends. Water year 2026 began October 1, 2025.",
		stableCore: [
			"A January observation has the same year number under both conventions, but an October observation belongs to the following U.S. water year.",
			"An annual summary can change simply because it uses a different twelve-month window. Compare annual records using the same date boundaries."
		],
		openQuestions: [
			"Which convention does the report use?",
			"Were the annual summaries calculated from the same twelve months?"
		],
		whatWouldChangeMinds: ["Check the documented period or recompute the two annual summaries from dated observations."],
		misconceptions: ["The U.S. water-year label is not the year of every observation included in it."],
		editorSummary: "U.S. Geological Survey water years use an October start and are named for the ending year.",
		population: "U.S. Geological Survey streamflow and surface-water summaries.",
		scope: "Identify the USGS water-year boundary and compare it with calendar-year aggregation.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "Other agencies or regions can use different reporting periods.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("Explanations for the National Water Conditions", "U.S. Geological Survey", undefined, "https://water.usgs.gov/nwc/explain_data.html", "", "Defines the U.S. Geological Survey water year and explains its naming convention.", "technical_reference", "supports", checkedAt),
			researchSource("Extract Water Year From a Date", "U.S. Geological Survey", undefined, "https://water.code-pages.usgs.gov/dataRetrieval/reference/calcWaterYear.html", "", "Documents the agency's date-to-water-year conversion with boundary examples.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-runoff-in-inches-mean-that-depth-of-water-covered-the-watershed",
		title: "Does runoff in inches mean that depth of water covered the watershed?",
		bottomLine: "No. Runoff depth is the amount of water that passed the outlet during a stated period, expressed as if it had been spread evenly over the drainage area. It does not describe water depth at any particular place.",
		stableCore: [
			"Dividing runoff volume by the contributing area gives a length, such as inches or millimeters. The measure helps compare runoff between basins of different sizes.",
			"Reported runoff and precipitation depth describe different quantities. Water can be stored, evaporate or enter the basin's waterways from other times or places."
		],
		openQuestions: [
			"Which drainage area and time interval were used?",
			"Does the report flag major water diversions or regulation?"
		],
		whatWouldChangeMinds: ["Convert the measured volume to a depth using the drainage area documented for that outlet."],
		misconceptions: ["A runoff depth is not an observation of standing water and is not a local flood depth."],
		editorSummary: "Runoff depth expresses a basin's discharge volume per area over a stated period.",
		population: "Watershed runoff reports using inches or millimeters of equivalent depth.",
		scope: "Distinguish area-normalized runoff from local water depth and point rainfall.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "The comparison depends on correct basin boundaries and consistent time intervals.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("Glossary of Hydrologic Terms", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/of/1994/0709w/report.pdf", "", "Defines runoff in inches as the equivalent depth if runoff were spread uniformly over the drainage area.", "technical_reference", "supports", checkedAt),
			researchSource("RCC Glossary", "U.S. Army Corps of Engineers", undefined, "https://www.nwd-wc.usace.army.mil/nws/hh/www/glossary.html", "", "Distinguishes annual runoff as a volume from its equivalent depth expressed in inches.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-90-percent-exceedance-flow-describe-a-large-flood",
		title: "Does a 90% exceedance flow describe a large flood?",
		bottomLine: "Usually no. On a daily flow-duration chart, the 90% exceedance flow is a rate the stream met or exceeded on about nine out of ten days in the data. A large flow is usually exceeded on far fewer days.",
		stableCore: [
			"The chart ranks flows instead of showing them in date order. It cannot tell you whether all the low-flow days were consecutive.",
			"A daily flow exceedance percentage is not the chance that a flood of a specified size occurs at least once in a year."
		],
		openQuestions: [
			"Does the chart show percent exceedance or percent nonexceedance?",
			"Is it based on daily flows, and which seasons and years does it include?"
		],
		whatWouldChangeMinds: ["Check the chart's axis and verify the threshold against ranked daily observations for the documented period."],
		misconceptions: ["A high exceedance percentage usually corresponds to a low flow threshold, not a large flow magnitude."],
		editorSummary: "A flow-duration exceedance value describes how often a rate was met or exceeded in the underlying series.",
		population: "Flow-duration charts based on daily river discharge values.",
		scope: "Distinguish percent exceedance, flow magnitude and annual flood probabilities.",
		excludedEvidence: ["Exclude inferring conditions at unmeasured places from a single gauge without additional data."],
		uncertainty: "Values depend on the selected season, period and treatment of missing records.",
		searchDatabases: ["U.S. agency hydrologic methods, definitions and technical reports"],
		sources: [
			researchSource("Duration Plots", "U.S. Geological Survey", undefined, "https://va.water.usgs.gov/duration_plots/fdp_description.htm", "", "Explains the alternative percentile and exceedance conventions used on flow-duration plots.", "technical_reference", "supports", checkedAt),
			researchSource("Low-Flow Statistics Computed for Streamflow Gages and Methods for Estimating Selected Low-Flow Statistics for Ungaged Stream Locations in Ohio, Water Years 1975–2020", "U.S. Geological Survey", 2024, "https://pubs.usgs.gov/publication/sir20245075/full", "10.3133/sir20245075", "Shows how observed daily flows are ranked to estimate exceedance thresholds such as 90%.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
