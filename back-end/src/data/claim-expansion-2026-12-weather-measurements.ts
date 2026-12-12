import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:10:00.000Z";
const topicSlug = "weather-and-forecasting";

export const weatherMeasurementClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-are-weather-station-thermometers-shielded-from-sunlight",
		title: "Why are weather station thermometers shielded from sunlight?",
		bottomLine: "A thermometer in direct sun can absorb light and become warmer than the air around it. A weather station shields the sensor from radiation and lets air flow around it, so it measures the air rather than how hot sunlight makes the instrument.",
		stableCore: [
			"A ventilated screen lets outside air reach the sensor while shading it. The Met Office, for example, describes placing its air temperature sensor in a slatted screen 1.25 meters above the ground.",
			"Where the station sits matters too. Nearby pavement, buildings or air-conditioning exhaust can influence the local air. Keeping the sensor shaded does not make a reading from any site representative of the wider area."
		],
		openQuestions: [
			"How large is the error from different screens in sunshine with little wind?",
			"How well does one station represent a neighborhood that varies in shade, pavement and building density?"
		],
		whatWouldChangeMinds: ["Side-by-side readings from sensors with the same calibration but different ventilation or placement."],
		misconceptions: ["Air temperature and sunlit pavement temperature are different measurements. Both can be accurate even when they differ."],
		editorSummary: "The screen keeps sunshine from warming the sensor while allowing outside air to reach it.",
		population: "Surface weather stations measuring air temperature near the ground.",
		scope: "Explain the role of radiation shields, ventilation and site exposure in air-temperature measurements.",
		excludedEvidence: ["Exclude heat index, radiant heat felt by people and infrared estimates of surface temperature."],
		uncertainty: "Shield design and airflow affect measurement errors, while nearby features affect the actual air being sampled.",
		searchDatabases: ["Meteorological agency and publisher references"],
		sources: [
			researchSource(
				"How we measure temperature",
				"Met Office",
				undefined,
				"https://weather.metoffice.gov.uk/guides/observations/how-we-measure-temperature",
				"",
				"The reference describes a ventilated screen for air temperatures and separate measurements of ground and concrete temperature.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Cooperative Weather Observer Program Siting Requirements",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/abq/coop_siting",
				"",
				"The siting guidance explains why temperature stations should avoid nearby pavement and other local heat sources.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-is-a-wind-gust-different-from-the-reported-wind-speed",
		title: "How is a wind gust different from the reported wind speed?",
		bottomLine: "The reported wind speed averages the wind over a set time. A gust captures a short peak within a longer observation period. A report can therefore show a modest average wind and a much stronger gust without either number being wrong.",
		stableCore: [
			"The Met Office uses the highest three-second average to measure a gust and normally reports the average wind over the preceding ten minutes.",
			"The US Automated Surface Observing System uses a two-minute average for the main wind speed in its aviation observations. Gust reporting follows its own criteria, so reporting windows should be checked before comparing stations."
		],
		openQuestions: [
			"How often does a sensor near buildings miss gusts measured at a more exposed site?",
			"How much does averaging over three or five seconds change the highest reported speed in a fast-moving storm?"
		],
		whatWouldChangeMinds: ["Comparisons from the same high-frequency wind record using each reporting window, with the same instrument exposure."],
		misconceptions: ["The reported gust speed is not added to the average speed. It is a separate measurement of a short peak."],
		editorSummary: "A gust is a brief peak. The main wind report averages slower and faster moments together.",
		population: "Surface wind observations published by operational weather stations.",
		scope: "Distinguish gusts from mean wind speeds measured over longer periods; retain network-specific reporting windows.",
		excludedEvidence: ["Exclude predicted gusts when explaining how a station measures them."],
		uncertainty: "Station exposure and the length of the averaging periods can change both numbers.",
		searchDatabases: ["Meteorological agency and publisher references"],
		sources: [
			researchSource(
				"How we measure wind",
				"Met Office",
				undefined,
				"https://weather.metoffice.gov.uk/guides/observations/how-we-measure-wind",
				"",
				"The Met Office explains its three-second gust measurement and ten-minute average wind.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Wind Sensor",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/asos/WindSensor.html",
				"",
				"The ASOS technical page describes its two-minute average wind speed and separate gust report.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-precipitation-gauge-miss-snow-in-windy-weather",
		title: "Why can a precipitation gauge miss snow in windy weather?",
		bottomLine: "Wind can carry flakes over or around the opening of a precipitation gauge instead of letting them fall in. When observers melt what the gauge caught, the amount of water can be smaller than the actual snowfall would have supplied.",
		stableCore: [
			"The gauge and its housing disturb the air around the opening. Slowly falling particles can be pushed away from that opening, so winds and light, dry snow often cause a larger shortfall.",
			"An eight-site field comparison of mixed and solid precipitation found an average undercount of 34% for unshielded gauges and 24% for gauges with a single Alter shield. Those are results from the study sites, not percentages to apply to every instrument or storm."
		],
		openQuestions: [
			"How much can correction methods improve measurements at unusually exposed locations?",
			"How do differences in flake size and wetness affect the amount that escapes the gauge?"
		],
		whatWouldChangeMinds: ["Tests across more exposed sites that compare gauges against a better-shielded reference during the same events."],
		misconceptions: ["A wind shield can improve a gauge's catch without eliminating the error."],
		editorSummary: "Wind can divert flakes around the gauge, so the amount collected may understate what fell.",
		population: "Precipitation gauges collecting snow and mixed precipitation in windy conditions.",
		scope: "Explain wind-related undercatch, including the difference between shielded and unshielded gauges.",
		excludedEvidence: ["Exclude snow depth and snowfall-to-water conversion ratios as measures of a gauge's catch efficiency."],
		uncertainty: "The size of the error depends on gauge design, the wind at the gauge opening and the type of precipitation.",
		searchDatabases: [
			"Meteorological agency and publisher references",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"Snow Measurement Guidelines",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/gsp/snow",
				"",
				"The observing guidance notes that gauges may catch less of the snowfall in stronger winds, especially when the snow is dry.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Analysis of single-Alter-shielded and unshielded measurements of mixed and solid precipitation from WMO-SPICE",
				"Hydrology and Earth System Sciences",
				2017,
				"https://doi.org/10.5194/hess-21-3525-2017",
				"10.5194/hess-21-3525-2017",
				"The study compared gauge configurations with a reference across eight sites and quantified the average undercatch.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-weather-balloons-measure-wind-high-in-the-air",
		title: "How do weather balloons measure wind high in the air?",
		bottomLine: "As a balloon rises, its instrument package sends back its position. The direction and speed of its horizontal drift show how the wind is moving at different heights. That is separate from the readings of temperature and humidity made by sensors on the package.",
		stableCore: [
			"The instrument package is called a radiosonde. A weather service can follow the balloon's position with satellite navigation or, in some systems, with ground tracking.",
			"A launch builds a profile as the instrument rises through different layers. The balloon also travels sideways, so the readings are taken along its path and at different times, rather than all at once over the launch point."
		],
		openQuestions: [
			"How much does a long drift affect the profile during a storm with sharp changes across short distances?",
			"How do balloon winds compare with other observing systems at the same height and time?"
		],
		whatWouldChangeMinds: ["Simultaneous comparisons with independent wind measurements and accurate records of the balloon's path."],
		misconceptions: ["The wind is usually inferred from motion. The instrument does not need a spinning wind gauge on the balloon."],
		editorSummary: "Tracking the balloon's drift reveals the wind in the air layers it passes through.",
		population: "Operational radiosondes used to measure the upper atmosphere.",
		scope: "Distinguish winds derived from horizontal motion from other variables measured by onboard sensors.",
		excludedEvidence: ["Exclude estimates of wind inferred from satellite-tracked clouds."],
		uncertainty: "One flight samples a moving path and may miss variations nearby or between launches.",
		searchDatabases: ["Meteorological agency and publisher references"],
		sources: [
			researchSource(
				"Radiosonde Observation",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/upperair/factsheet",
				"",
				"The fact sheet identifies the sensors on a radiosonde and explains how tracking its position yields wind speed and direction.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Fact Sheet 13: Upper Air Measurements",
				"Met Office",
				2023,
				"https://www.metoffice.gov.uk/binaries/content/assets/metofficegovuk/pdf/research/library-and-archive/library/publications/factsheets/factsheet_13-upper-air-measurements_2023.pdf",
				"",
				"The technical fact sheet describes balloon-borne measurements and alternative methods of deriving winds from the instrument's motion.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-radar-rainfall-total-differ-from-a-rain-gauge",
		title: "Why can a radar rainfall total differ from a rain gauge?",
		bottomLine: "A gauge collects rain at one spot on the ground. Radar uses signals returned by drops or ice in a volume of air to estimate a rainfall rate. Those two views can disagree, even when both instruments are working.",
		stableCore: [
			"A radar beam generally samples higher above the ground as it gets farther from the station. Rain can change before it reaches the surface, and melting snow or hail can produce a return that would suggest too much rain if treated as liquid drops.",
			"A gauge samples one point, so it can miss differences elsewhere in a radar map square. Some operational estimates combine radar's broad coverage with gauge measurements, but both inputs still have limits."
		],
		openQuestions: [
			"How much local variation is missed when a single gauge is used to check a radar map square?",
			"Which errors remain largest after gauge adjustment in mountainous terrain?"
		],
		whatWouldChangeMinds: ["Comparisons with dense gauge networks across a range of storms and distances from the radar."],
		misconceptions: ["A radar rainfall total is an estimate for an area, not a direct collection of water at every location in it."],
		editorSummary: "Radar estimates rainfall over an area; a gauge collects what falls at a particular point.",
		population: "Operational weather radar and surface rain gauges during rainfall events.",
		scope: "Compare quantitative rainfall amounts where rain reaches the ground; distinguish remote estimates from point measurements.",
		excludedEvidence: ["Exclude a radar echo that only indicates precipitation aloft when no surface amount is being estimated."],
		uncertainty: "Distance from radar, storm type, terrain and gauge spacing can affect the direction and size of the difference.",
		searchDatabases: ["Meteorological agency and publisher references"],
		sources: [
			researchSource(
				"WSR-88D Radar Rainfall Estimation: Capabilities, Limitations and Potential Improvements",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/mrx/radarrainfallestimates",
				"",
				"The technical review describes beam height, melting particles and problems interpreting comparisons with point gauges.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"ABRFC Precipitation Processing Methodology",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/abrfc/pcpn_methods",
				"",
				"The river forecast center documents how its process uses gauges and radar and explains errors from melting snow, hail and beam coverage.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-new-snowfall-exceed-the-depth-of-snow-on-the-ground",
		title: "Why can new snowfall exceed the depth of snow on the ground?",
		bottomLine: "Snowfall measures new snow over a period. Snow depth measures what is still on the ground when it is checked. New snow may settle or melt as it falls, so the total measured on a snow board can be larger than the depth remaining later.",
		stableCore: [
			"Observing programs keep new snowfall and snow on the ground as separate records. Snow depth can include old snow, while the new snowfall measurement is meant to reflect what fell during the reporting period.",
			"Snow can compact between readings or blow into drifts. The timing of measurements and where they are taken can change the reported depth without changing how much snow originally fell."
		],
		openQuestions: [
			"How different are totals from one daily measurement versus several observations through a storm?",
			"How well do automated depth readings capture new snow while older snow is settling?"
		],
		whatWouldChangeMinds: ["Simultaneous new-snow and total-depth measurements before, during and after storms that include melting or wind."],
		misconceptions: ["Snow depth can go down even during a day when some new snow falls."],
		editorSummary: "New snowfall tracks accumulation over time; snow depth is a reading taken at a particular time.",
		population: "Weather stations reporting new snowfall and snow on the ground.",
		scope: "Distinguish accumulation during a reporting period from the depth present when an observation is made.",
		excludedEvidence: ["Exclude snow-water equivalent ratios; those compare depth with the water contained in the snow."],
		uncertainty: "Reporting schedules, drifting, settling and melt affect comparisons between reports.",
		searchDatabases: ["Meteorological agency and publisher references"],
		sources: [
			researchSource(
				"Snow Measurement Guidelines",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/gsp/snow",
				"",
				"The US observing guidance distinguishes new snowfall, total snow depth and water equivalent as separate reports.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"MANCLIM Manual of Climatological Observations: Precipitation",
				"Environment and Climate Change Canada",
				undefined,
				"https://www.canada.ca/en/environment-climate-change/services/weather-manuals-documentation/manclim-climatological-observations/precipitation.html",
				"",
				"The Canadian manual provides separate methods for measuring newly fallen snow and total snow on the ground.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt)
];
