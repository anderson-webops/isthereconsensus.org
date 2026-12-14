import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:08:48.000Z";
const topicSlug = "weather-and-forecasting";

export const snowpackMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-snowpack-get-shallower-without-losing-water",
		title: "Can snowpack get shallower without losing water?",
		bottomLine: "Yes. Snow can settle as its ice grains pack more closely together. If no water enters or leaves, the pack becomes denser and shallower while its snow water equivalent stays the same.",
		stableCore: [
			"Snow water equivalent describes the amount of water stored in the pack, expressed as a depth of liquid water.",
			"A depth change alone cannot distinguish settling from meltwater draining away."
		],
		openQuestions: [
			"Did snow water equivalent change at the same location?",
			"Were wind, melting or sublimation also present?"
		],
		whatWouldChangeMinds: ["Compare snow depth and water equivalent over matching dates before attributing the change."],
		misconceptions: ["Less snow depth does not necessarily mean less stored water."],
		editorSummary: "Settling can reduce snow depth without reducing snow water equivalent.",
		population: "Snowpack monitored over time at a fixed location.",
		scope: "Distinguish compaction from loss of water mass.",
		excludedEvidence: ["Exclude inferring the cause of a measured change from a depth record alone."],
		uncertainty: "Real snowpacks can settle while gaining or losing water at the same time.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Snow Accumulation and Ablation Model Documentation", "National Weather Service", undefined, "https://www.weather.gov/media/owp/oh/hrl/docs/22snow17.pdf", "", "States that changing density can change depth while water equivalent stays constant.", "technical_reference", "supports", checkedAt),
			researchSource("Science of Snow", "National Snow and Ice Data Center", undefined, "https://nsidc.org/learn/parts-cryosphere/snow/science-snow", "", "Explains snowpack structure and the distinction between its depth and water content.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-a-snow-pillow-measure-water-without-melting-the-snow",
		title: "How can a snow pillow measure water without melting the snow?",
		bottomLine: "The snow pressing on the pillow has weight. The instrument senses the added pressure and converts it to the depth of water that would weigh the same over the same area. It can track snow water equivalent while the snow remains in place.",
		stableCore: [
			"A separate snow depth sensor can report how tall the pack is.",
			"A pillow samples the snow resting on its footprint, not every patch nearby."
		],
		openQuestions: [
			"Is the reported number from the water-equivalent sensor or the depth sensor?",
			"Do nearby measurements agree when snow is uneven?"
		],
		whatWouldChangeMinds: ["Compare the station’s water-equivalent readings with local field measurements if the record is unusual."],
		misconceptions: ["A snow pillow measures load, not just how high snow piles up."],
		editorSummary: "Pressure from the snowpack can be converted to equivalent depth of water.",
		population: "Automated mountain snow monitoring stations with snow pillows.",
		scope: "Explain the weight-based measurement without equipment instructions.",
		excludedEvidence: ["Exclude extrapolating one sensor’s result to the whole watershed."],
		uncertainty: "Conditions at the sensor and uneven snow loading can affect the reading.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("California Water Supply Outlook: SNOTEL and Snow Course Overview", "USDA Natural Resources Conservation Service", 2025, "https://www.nrcs.usda.gov/sites/default/files/2025-04/CA%20Water%20Supply%20Outlook%20Report-April%202025.pdf#page=27", "", "Identifies pressure-sensing snow pillows and separate snow depth sensors at SNOTEL stations.", "technical_reference", "supports", checkedAt),
			researchSource("National Weather Service Glossary: Snow Terms", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=SNOW", "", "Describes the link between snow load on a pillow and water-equivalent depth.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-map-of-snow-cover-show-how-much-water-is-in-the-snow",
		title: "Does a map of snow cover show how much water is in the snow?",
		bottomLine: "No. A snow-cover map shows where snow is present or how much of an area is covered. The same area could have a thin dusting or a deep pack. To estimate stored water, look for a snow water equivalent product rather than a coverage map.",
		stableCore: [
			"Snow cover extent is an area measure; snow water equivalent is a water amount per area.",
			"Clouds or vegetation can obscure snow in some optical observations."
		],
		openQuestions: [
			"Does the map legend describe extent, depth or water equivalent?",
			"Are there areas the satellite did not directly observe that day?"
		],
		whatWouldChangeMinds: ["Check the product description and compare with a water-equivalent estimate where available."],
		misconceptions: ["A larger white area on a map does not automatically store more water."],
		editorSummary: "Snow cover tells you where snow lies, not how much water it holds.",
		population: "Satellite snow-cover maps and snow water equivalent products.",
		scope: "Distinguish snow-covered area from stored water.",
		excludedEvidence: ["Exclude assuming all pixels have direct observations or the same snow depth."],
		uncertainty: "Detection and coverage depend on the instrument and retrieval method.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("About Snow Today", "National Snow and Ice Data Center", undefined, "https://nsidc.org/snow-today/about-snow-today", "", "States that its satellite snow-cover data do not directly provide depth or water equivalent.", "technical_reference", "supports", checkedAt),
			researchSource("Airborne Snow Observatory Data", "National Snow and Ice Data Center", undefined, "https://nsidc.org/data/aso/data", "", "Lists snow depth and water equivalent separately among airborne snow products.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-does-airborne-lidar-help-estimate-snowpack-water",
		title: "How does airborne lidar help estimate snowpack water?",
		bottomLine: "Lidar can map the height of the snow surface. Subtracting the height of the snow-free ground gives an estimate of depth. A water-equivalent map also needs information about density, because the same depth of light and dense snow holds different amounts of water.",
		stableCore: [
			"Depth comes from comparing surfaces that must line up geographically.",
			"A water-equivalent estimate can combine measured depth with density inferred from a model and field data."
		],
		openQuestions: [
			"Were the snow-covered and bare-ground maps made on comparable terrain?",
			"What information was used to estimate density?"
		],
		whatWouldChangeMinds: ["Check both the depth measurements and the density estimate before treating the map as stored water."],
		misconceptions: ["A laser-measured depth is not itself a direct measurement of snow mass."],
		editorSummary: "Remote snow depth and density information can be combined to estimate water storage.",
		population: "Airborne mapping of seasonal mountain snow.",
		scope: "Describe elevation differencing and the additional density information needed.",
		excludedEvidence: ["Exclude treating every lidar return as a direct measurement of water quantity."],
		uncertainty: "Vegetation, alignment and density variability can affect the mapped result.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Measuring Snow Depth from Uncrewed Aircraft Systems Lidar", "U.S. Geological Survey", 2022, "https://eros.usgs.gov/doi-remote-sensing-activities/2021/usgs/measuring-snow-depth-uncrewed-aircraft-systems-lidar", "", "Shows that airborne snow depth was calculated by subtracting mapped terrain from the snow surface.", "technical_reference", "supports", checkedAt),
			researchSource("Airborne Snow Observatory: Snow Depth and Snow Water Equivalent Mapping", "National Snow and Ice Data Center", 2016, "https://nsidc.org/sites/default/files/painter_etal_2016_rse_0.pdf#page=6", "", "Describes combining lidar snow depth with spatially varying density to estimate water equivalent.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-80-percent-of-median-snowpack-mean-the-80th-percentile",
		title: "Does 80% of median snowpack mean the 80th percentile?",
		bottomLine: "No. It means the measured water equivalent is 0.8 times the reference median. For example, eight inches of water equivalent is 80% of a ten-inch median. A percentile instead tells you how the reading ranks among past years.",
		stableCore: [
			"Percent of median expresses how far a value is from a reference amount.",
			"A percentile depends on how the past observations are distributed, not just on their middle value."
		],
		openQuestions: [
			"Does the chart label the number as a fraction of the median or as a percentile rank?",
			"Which date and historical years does the comparison use?"
		],
		whatWouldChangeMinds: ["Check both the daily median and the historical observations before converting a ratio into a rank."],
		misconceptions: ["An 80% reading is below its median, while an 80th-percentile reading generally ranks above most past values."],
		editorSummary: "Percent of median is a ratio; percentile is a historical rank.",
		population: "Snow water equivalent summaries comparing a date against historical records.",
		scope: "Distinguish two common percentage labels.",
		excludedEvidence: ["Exclude inferring a percentile from the ratio alone."],
		uncertainty: "Small samples and tied observations can affect reported ranks.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Frequently Asked Snow Survey Questions: Montana", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/state-offices/montana/montana-snow-survey/frequently-asked-snow-survey-questions-montana", "", "Defines the daily percent-of-median calculation.", "technical_reference", "supports", checkedAt),
			researchSource("Interactive Snow Chart Help", "USDA Natural Resources Conservation Service", undefined, "https://www.wcc.nrcs.usda.gov/ftpref/support/states/NV/assets/InteractiveChartHelp.pdf", "", "Displays percent of median and historical percentile as distinct values.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-percent-of-normal-snowpack-change-when-the-reference-period-changes",
		title: "Can percent-of-normal snowpack change when the reference period changes?",
		bottomLine: "Yes. The percent compares a measurement with a value calculated from earlier years. The same eight inches is 80% of a ten-inch benchmark and 100% of an eight-inch benchmark. A new reference period can change the percentage without changing the measured amount.",
		stableCore: [
			"The reference is specific to a place, time of year and statistical definition.",
			"Consistent comparisons use the same historical baseline and measure."
		],
		openQuestions: [
			"Which years supplied the normal value?",
			"Was the benchmark a daily median, a daily average or a seasonal peak?"
		],
		whatWouldChangeMinds: ["Use the measured water equivalent and a common reference period when comparing reports."],
		misconceptions: ["A revised percent of normal does not mean the instrument reading was revised."],
		editorSummary: "Changing the historical denominator can change how the same measurement is reported.",
		population: "Snow water equivalent normals and reported anomalies.",
		scope: "Explain changes caused by reference-period selection.",
		excludedEvidence: ["Exclude attributing a difference between calculated normals to one climate cause without analysis."],
		uncertainty: "The consequence of a new reference depends on the distribution for each site and date.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Climatic and Hydrologic Normals", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/resources/data-and-reports/climatic-and-hydrologic-normals", "", "Explains how changing the reference period can change percent-of-normal snowpack.", "technical_reference", "supports", checkedAt),
			researchSource("Interactive Snow Chart Help", "USDA Natural Resources Conservation Service", undefined, "https://www.wcc.nrcs.usda.gov/ftpref/support/states/NV/assets/InteractiveChartHelp.pdf", "", "Distinguishes reference-period choices and daily median from median peak.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-april-first-always-the-day-mountain-snowpack-reaches-its-peak",
		title: "Is April 1 always the day mountain snowpack reaches its peak?",
		bottomLine: "No. April 1 is a standard comparison date in many western U.S. snow reports. The highest water content can occur earlier or later. A warm March can reduce the April reading after an earlier peak, while a late storm can build the pack beyond April 1.",
		stableCore: [
			"A fixed calendar date makes comparisons across years easier.",
			"The observed seasonal peak is the highest recorded water equivalent, whenever it occurs."
		],
		openQuestions: [
			"Does the report describe April 1 or the maximum recorded during the season?",
			"Did substantial accumulation or melt occur on either side of that date?"
		],
		whatWouldChangeMinds: ["Check the daily record before treating one benchmark day as the seasonal maximum."],
		misconceptions: ["The April 1 report and the seasonal peak are different observations."],
		editorSummary: "April 1 is a benchmark, not a rule for when snow accumulation peaks.",
		population: "Western U.S. mountain snowpack reporting.",
		scope: "Distinguish a conventional comparison date from the variable seasonal maximum.",
		excludedEvidence: ["Exclude applying the benchmark to every climate or basin."],
		uncertainty: "Timing varies by location, elevation and the year’s weather.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Climatic and Hydrologic Normals", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/resources/data-and-reports/climatic-and-hydrologic-normals", "", "Documents normals that identify the actual seasonal peak and its date each year.", "technical_reference", "supports", checkedAt),
			researchSource("An Early Start to Runoff and Reduced Seasonal Volume", "USDA Natural Resources Conservation Service", 2026, "https://www.nrcs.usda.gov/state-offices/colorado/news/an-early-start-to-runoff-and-reduced-seasonal-volume", "", "Gives an example of peak snow water equivalent occurring earlier than April in many basins.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-there-be-a-snow-drought-even-with-near-normal-precipitation",
		title: "Can there be a snow drought even with near-normal precipitation?",
		bottomLine: "Yes. If more precipitation falls as rain, or snow melts before it can build up, the water stored as snow can be low despite near-normal total precipitation. A dry snow drought is different: limited precipitation is a main reason little snow accumulates.",
		stableCore: [
			"Snow drought describes a deficit in snowpack for the time of year.",
			"Total precipitation counts rain as well as the water content of snow."
		],
		openQuestions: [
			"Did storms fall as rain at elevations that usually get snow?",
			"Was the low pack mostly due to limited precipitation, early melting or both?"
		],
		whatWouldChangeMinds: ["Compare precipitation, temperature and snow water equivalent rather than using any of them alone."],
		misconceptions: ["Normal seasonal precipitation does not guarantee normal water storage in snow."],
		editorSummary: "Warm conditions can reduce snowpack despite a near-normal precipitation total.",
		population: "Seasonal snowpacks exposed to different precipitation and temperature conditions.",
		scope: "Distinguish warm and dry snow drought mechanisms.",
		excludedEvidence: ["Exclude using snowpack alone to diagnose all types of drought."],
		uncertainty: "Mixed causes are possible and vary across a basin.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Snow Drought", "NOAA National Integrated Drought Information System", undefined, "https://www.drought.gov/what-is-drought/snow-drought", "", "Defines warm and dry snow drought and distinguishes them from total precipitation.", "technical_reference", "supports", checkedAt),
			researchSource("Drought and Snowpack Data", "NOAA National Integrated Drought Information System", undefined, "https://www.drought.gov/topics/snow-drought", "", "Shows how rain rather than snow or early melt can leave low snowpack.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-peak-snow-water-equivalent-count-all-the-snow-that-fell-that-winter",
		title: "Does peak snow water equivalent count all the snow that fell that winter?",
		bottomLine: "No. It is the most water stored in the snowpack at one time. Earlier snow can melt and drain away before later snow falls. In that case the total water that arrived as snow through the season can exceed the maximum amount stored at once.",
		stableCore: [
			"Storage at one time is different from precipitation accumulated over many dates.",
			"Adding daily or monthly snowpack readings would also count some of the same stored snow repeatedly."
		],
		openQuestions: [
			"Is the record for water currently in snow or for precipitation accumulated through the season?",
			"Did melt or other losses occur before the peak?"
		],
		whatWouldChangeMinds: ["Compare the continuous snowpack record with a separate precipitation record."],
		misconceptions: ["The peak reading is not a running total of everything that fell."],
		editorSummary: "Peak snow water equivalent measures maximum storage, not seasonal input.",
		population: "Snow water equivalent time series within a winter.",
		scope: "Distinguish a maximum stock from cumulative precipitation.",
		excludedEvidence: ["Exclude adding snow water equivalent readings as if each reading were new snowfall."],
		uncertainty: "Not all precipitation falls as snow, and observations can use different intervals.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Water Supply in the Conterminous United States, Alaska, Hawaii, and Puerto Rico, Water Years 2010–20", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/pp1894B/full", "", "Uses maximum snow water equivalent to summarize storage without double-counting persisting snow.", "technical_reference", "supports", checkedAt),
			researchSource("Climatic and Hydrologic Normals", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/resources/data-and-reports/climatic-and-hydrologic-normals", "", "Explains how annual seasonal peak SWE and peak dates are identified.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-snow-disappear-without-first-turning-into-liquid-water",
		title: "Can snow disappear without first turning into liquid water?",
		bottomLine: "Yes. Through sublimation, ice can change directly into water vapor and return to the air. That water does not immediately become meltwater at the site. Wind, humidity and exposure influence the amount lost this way.",
		stableCore: [
			"Wind can also move snow horizontally, which is different from sublimation.",
			"Sublimation can occur while the snow surface remains below freezing."
		],
		openQuestions: [
			"Was the observed change a loss of snow water content or movement of snow to another location?",
			"Were the air and wind conditions consistent with sublimation?"
		],
		whatWouldChangeMinds: ["Use mass-balance and weather observations to separate vapor loss from melting or drifting."],
		misconceptions: ["A shrinking snowpack does not mean all of its lost water became runoff."],
		editorSummary: "Sublimation transfers water directly from ice to vapor.",
		population: "Seasonal snowpacks with physical losses to the atmosphere.",
		scope: "Explain sublimation as one part of the snow water balance.",
		excludedEvidence: ["Exclude estimating a loss fraction for any site from weather alone."],
		uncertainty: "The contribution is difficult to measure and varies substantially across terrain and weather.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Snowpack Sublimation: Measurements and Modeling in the Colorado River Basin", "U.S. Geological Survey", undefined, "https://www.usgs.gov/centers/colorado-water-science-center/science/snowpack-sublimation-measurements-and-modeling", "", "Describes sublimation and its uncertain contribution to snowpack water loss.", "technical_reference", "supports", checkedAt),
			researchSource("From Snow to Flow", "U.S. Geological Survey", undefined, "https://water.usgs.gov/vizlab/snow-to-flow/index.html", "", "Explains direct vapor loss and the influence of wind.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-basins-with-similar-snowpack-produce-different-spring-runoff",
		title: "Can two basins with similar snowpack produce different spring runoff?",
		bottomLine: "Yes. Snowpack is one source of water, but some melt can soak into dry soil, evaporate or stay in storage rather than reaching the river promptly. Rainfall, soil conditions and the timing of melt can produce different runoff even when snowpack water content is similar.",
		stableCore: [
			"Dry ground can absorb more of the water in some settings than already wet ground.",
			"Streamflow can also include groundwater and rain, not just direct snowmelt."
		],
		openQuestions: [
			"Were soil conditions and spring rainfall comparable?",
			"Is the comparison about peak flow, spring runoff volume or streamflow later in the year?"
		],
		whatWouldChangeMinds: ["Compare snow and rainfall inputs with observed soil moisture, streamflow and basin storage."],
		misconceptions: ["Stored snow water is not a one-for-one forecast of river water."],
		editorSummary: "Soil, weather and storage help determine how much snowpack contributes to streamflow.",
		population: "Snow-fed drainage basins.",
		scope: "Explain why runoff can differ at similar snow storage.",
		excludedEvidence: ["Exclude making a location-specific water supply or flood forecast."],
		uncertainty: "The relative roles of storage and runoff vary with geology, climate and weather.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("From Snow to Flow", "U.S. Geological Survey", undefined, "https://water.usgs.gov/vizlab/snow-to-flow/index.html", "", "Explains why antecedent soil moisture affects the fraction of melt that reaches streams.", "technical_reference", "supports", checkedAt),
			researchSource("Water Supply Forecasting", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/programs-initiatives/sswsf-snow-survey-and-water-supply-forecasting-program/water-supply", "", "Lists precipitation and prior streamflow as possible predictors in addition to snow water equivalent.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-one-snotel-station-tell-you-how-much-snow-water-is-in-an-entire-basin",
		title: "Does one SNOTEL station tell you how much snow water is in an entire basin?",
		bottomLine: "Not by itself. A SNOTEL station measures conditions at one location, while snowpack can vary with elevation, exposure, vegetation and wind. A station can be a useful indicator, but mapping basin-wide storage requires evidence beyond that one reading.",
		stableCore: [
			"Station placement is chosen for consistent observations and may not include wind-scoured ridges or every elevation band.",
			"A basin estimate may combine stations, manual surveys, remote measurement and models."
		],
		openQuestions: [
			"Which terrain and elevations does the station represent?",
			"Does the report give a station reading, a station-based index or an estimated basin total?"
		],
		whatWouldChangeMinds: ["Check the geographic coverage and estimation method before using a point reading as a basin total."],
		misconceptions: ["One station’s anomaly does not prove the entire watershed has the same anomaly."],
		editorSummary: "A SNOTEL reading is local evidence that can inform, but not directly measure, basin storage.",
		population: "Mountain snow monitoring networks and basin-scale estimates.",
		scope: "Distinguish point data from an estimate across a landscape.",
		excludedEvidence: ["Exclude applying a single station percentage uniformly across a basin."],
		uncertainty: "Representativeness depends on terrain, network design and the estimation method.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Frequently Asked Snow Survey Questions: Montana", "USDA Natural Resources Conservation Service", undefined, "https://www.nrcs.usda.gov/state-offices/montana/montana-snow-survey/frequently-asked-snow-survey-questions-montana", "", "Describes station siting and why exposed or strongly wind-affected terrain may not be represented.", "technical_reference", "supports", checkedAt),
			researchSource("National Engineering Handbook: Data Site Selection", "USDA Natural Resources Conservation Service", undefined, "https://directives.nrcs.usda.gov/sites/default/files2/1720456649/Chapter%203%20-%20Data%20Site%20Selection.pdf", "", "Describes different site and sampling types used for snow survey observations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-rain-on-snow-always-produce-rapid-melting",
		title: "Does rain on snow always produce rapid melting?",
		bottomLine: "No. A cold snowpack can absorb rain or freeze some of it before releasing much water. A pack already near melting can respond differently during a warm, windy storm. The outcome depends on the condition of the pack and how much energy the storm transfers to it.",
		stableCore: [
			"Rain adds water; extra melt is a separate contribution to runoff.",
			"Air, wind and radiation can contribute energy as well as the heat carried by rain."
		],
		openQuestions: [
			"Was the pack cold and dry or already near melting?",
			"How much rain fell, and were the weather conditions favorable for transferring heat to the snow?"
		],
		whatWouldChangeMinds: ["Use observations of snow water content and streamflow together with weather data to examine an event."],
		misconceptions: ["Rain falling onto snow does not automatically release all the water held in the pack."],
		editorSummary: "The condition of the snow and the storm influence how much melt joins the rain.",
		population: "Rain falling on seasonal snowpacks.",
		scope: "Explain why the melt response varies without giving event alerts.",
		excludedEvidence: ["Exclude predicting flood safety from the presence of rain and snow alone."],
		uncertainty: "Response depends on terrain, previous weather and the condition of the snowpack.",
		searchDatabases: ["Public USDA snow survey documentation, NOAA hydrology resources, USGS water science references and NSIDC snow data"],
		sources: [
			researchSource("Rain-on-Snow Snowmelt Modeling", "NOAA California Nevada River Forecast Center", undefined, "https://www.cnrfc.noaa.gov/publications/Rain_on_snow.pdf", "", "Contrasts warm rain-on-snow events with events on snowpacks that remain cold.", "technical_reference", "supports", checkedAt),
			researchSource("Snowmelt Runoff and the Water Cycle", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/snowmelt-runoff-and-water-cycle", "", "Explains why rain-on-snow can raise runoff and why outcomes depend on local conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
