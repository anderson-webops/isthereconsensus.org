import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:08:02.000Z";

export const measurementClaims = [
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "does-taring-a-scale-calibrate-it",
		title: "Does taring a scale calibrate it?",
		bottomLine: "No. Taring subtracts the weight of a container so the scale can show what you add to it. Calibration compares the scale's readings with reference weights to establish how the readings relate to known loads.",
		stableCore: [
			"A tared scale can show zero under a container and still read too high or too low when weight is added.",
			"Calibration establishes a relationship with reference values. Adjusting the scale to change how it reads is a separate step."
		],
		openQuestions: [
			"How well does the scale measure loads near the weights you use?",
			"Does moving the load on the platform change the reading?"
		],
		whatWouldChangeMinds: ["Compare indicated readings at several loads with reference weights that have known uncertainty."],
		misconceptions: ["A zero display after taring shows the container is excluded from the indication, not that other readings are accurate."],
		editorSummary: "Taring accounts for a container; calibration checks the relationship between indicated and reference loads.",
		population: "Scales with a tare function and a container holding material.",
		scope: "Separate net weighing, calibration and adjustment.",
		excludedEvidence: ["Exclude legal certification requirements for trade scales."],
		uncertainty: "Tare and calibration behavior can vary across devices and load ranges.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("Weighing and Scales FAQs", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/owm/faqs/weighing-and-scales-faqs", "", "Explains gross, tare and net load and how a tare function accounts for packaging.", "technical_reference", "supports", checkedAt),
			researchSource("International Vocabulary of Metrology, 3rd edition", "Joint Committee for Guides in Metrology", 2012, "https://www.bipm.org/en/doi/10.59161/jcgm200-2012", "", "Defines calibration against measurement standards and distinguishes it from instrument adjustment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consensus-foundations",
		slug: "what-is-the-difference-between-measurement-accuracy-and-precision",
		title: "What's the difference between measurement accuracy and precision?",
		bottomLine: "Accuracy is how close a measurement is to the value you're trying to find. Precision is how close repeated readings are to each other. A scale that consistently reads five grams too high can be precise without being accurate.",
		stableCore: [
			"Repeated readings under stated conditions can show how much a measurement varies.",
			"A comparison with a suitable reference can reveal an offset that repeated measurements of an unknown object would miss."
		],
		openQuestions: [
			"Were repeated readings taken under the same conditions or across operators and instruments?",
			"How well is the comparison value itself known?"
		],
		whatWouldChangeMinds: ["Repeat the measurement and compare the results with a reference whose uncertainty is small enough to detect the discrepancy."],
		misconceptions: ["Several readings that agree closely do not by themselves establish that the readings are right."],
		editorSummary: "Precision measures agreement among repeated values; accuracy concerns closeness to the quantity's value.",
		population: "Repeated measurements of a stable physical quantity.",
		scope: "Distinguish agreement among measurements from agreement with a reference.",
		excludedEvidence: ["Exclude legal accuracy classes and claims that the true value can always be known exactly."],
		uncertainty: "Precision depends on the stated conditions, and reference values have uncertainty.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("International Vocabulary of Metrology, 3rd edition", "Joint Committee for Guides in Metrology", 2012, "https://www.bipm.org/en/doi/10.59161/jcgm200-2012", "", "Defines measurement accuracy and precision as separate concepts and ties precision to specified conditions.", "technical_reference", "supports", checkedAt),
			researchSource("Significant Figures", "OpenStax University Physics Volume 1", undefined, "https://openstax.org/books/university-physics-volume-1/pages/1-6-significant-figures", "", "Uses repeated and reference measurements to illustrate the distinction.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "does-a-digital-display-with-more-digits-measure-more-accurately",
		title: "Does a display with more digits measure more accurately?",
		bottomLine: "Not necessarily. A display can count in small steps even if the sensor cannot reliably tell those steps apart. An instrument can also give a steady reading with many digits and still be off by more than the last digit.",
		stableCore: [
			"The display increment is the smallest change the screen can show. Effective resolution is the smallest input change that produces a detectable response.",
			"Measurement uncertainty can also include calibration, drift, repeatability and how the instrument is used."
		],
		openQuestions: [
			"What is the smallest input difference the instrument consistently detects?",
			"How large is its uncertainty under the conditions of use?"
		],
		whatWouldChangeMinds: ["Apply known small input steps and compare the responses across repetitions and reference values."],
		misconceptions: ["A display that reads to 0.01 units does not guarantee a measurement within 0.01 units."],
		editorSummary: "Display increments describe the readout, not the instrument's overall accuracy or uncertainty.",
		population: "Digital readouts on physical measuring instruments.",
		scope: "Separate displayed digits, effective resolution and measurement uncertainty.",
		excludedEvidence: ["Exclude ratings for specific products or claims about a regulated accuracy class."],
		uncertainty: "A fine display may be useful when the rest of the measurement process supports it.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("Resolution", "NIST/SEMATECH e-Handbook of Statistical Methods", undefined, "https://itl.nist.gov/div898/handbook/mpc/section4/mpc451.htm", "", "Warns that display digit count does not establish the effective resolution of an instrument.", "technical_reference", "supports", checkedAt),
			researchSource("Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results", "National Institute of Standards and Technology", 1994, "https://physics.nist.gov/cuu/pdf/tn1297.pdf", "", "Explains how measurement uncertainty includes multiple contributions beyond readout steps.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consensus-foundations",
		slug: "does-averaging-repeated-measurements-remove-a-constant-error",
		title: "Does averaging repeated measurements remove a constant error?",
		bottomLine: "No. Averaging can reduce random scatter, but an error shared by all readings remains. If a thermometer always reads one degree high, the average will still tend to be one degree high.",
		stableCore: [
			"For independent readings with comparable random scatter, the uncertainty from that scatter falls as the number of readings increases.",
			"Calibration or another independent reference can uncover a shared offset that extra repetitions alone cannot detect."
		],
		openQuestions: [
			"Are successive readings independent, or do they share drift or slow changes?",
			"Can the instrument be checked against an independent reference?"
		],
		whatWouldChangeMinds: ["Compare separate series of repeated measurements against a common reference and estimate the shared offset and random scatter separately."],
		misconceptions: ["A mean with little statistical scatter can still be far from the reference value."],
		editorSummary: "Averaging reduces some random uncertainty while leaving a constant measurement offset in place.",
		population: "Repeated observations of a stable quantity with an instrument that may have a shared offset.",
		scope: "Explain the behavior of independent random error and constant systematic error under averaging.",
		excludedEvidence: ["Exclude techniques that deliberately reverse or independently estimate certain offsets."],
		uncertainty: "Correlated errors and changing conditions can limit how much repetition helps.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results", "National Institute of Standards and Technology", 1994, "https://physics.nist.gov/cuu/pdf/tn1297.pdf", "", "Formalizes random and systematic error and gives the standard uncertainty of a mean for independent repeated observations.", "technical_reference", "supports", checkedAt),
			researchSource("International Vocabulary of Metrology, 3rd edition", "Joint Committee for Guides in Metrology", 2012, "https://www.bipm.org/en/doi/10.59161/jcgm200-2012", "", "Defines systematic measurement error as a component that stays constant or varies predictably across repetitions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "why-read-the-bottom-of-waters-meniscus-at-eye-level",
		title: "Why read the bottom of water's meniscus at eye level?",
		bottomLine: "Water often curves up the sides of clean glass, so its center marks the bottom of the curve. Reading that point at eye level avoids making it appear higher or lower against the scale just because of your viewing angle.",
		stableCore: [
			"The curved liquid surface is called a meniscus. For water that wets the glass, the usual reading is at its lowest point.",
			"Viewing from above or below shifts the apparent alignment of the surface and the graduation marks. This viewing-angle error is called parallax."
		],
		openQuestions: [
			"Which convention does the glassware use for this liquid?",
			"Is the meniscus clear enough to align with the graduation?"
		],
		whatWouldChangeMinds: ["Compare readings taken from above, at and below the reference level with the same liquid volume."],
		misconceptions: ["Use the convention specified for the liquid and instrument; not every meniscus is concave or read from the bottom."],
		editorSummary: "Eye-level alignment controls parallax when reading the concave meniscus of water in graduated glassware.",
		population: "Water or another transparent wetting liquid in clean graduated glassware.",
		scope: "Explain the specific surface and view used to read the volume.",
		excludedEvidence: ["Exclude opaque liquids, convex menisci and digital volume sensors."],
		uncertainty: "Wetting, visibility and the instrument's calibration can still affect the result.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("Selected Procedures for Volumetric Calibrations", "National Institute of Standards and Technology", 2019, "https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.7383-2019.pdf", "", "Describes alignment and viewing conventions that minimize parallax when reading a meniscus.", "technical_reference", "supports", checkedAt),
			researchSource("The Calibration of Small Volumetric Laboratory Glassware", "National Bureau of Standards", undefined, "https://www.nist.gov/system/files/documents/calibrations/74-461.pdf", "", "Explains the relationship between glass wetting, meniscus shape and volume measurement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "why-specify-temperature-when-measuring-length",
		title: "Why specify temperature when measuring length precisely?",
		bottomLine: "The object and the measuring tool can both change size as they warm or cool. A reference temperature lets people compare lengths measured in different places by accounting for expansion or contraction.",
		stableCore: [
			"Industrial dimensional measurements commonly use 20 °C as the reference temperature.",
			"For a material with an expansion coefficient of 12 micrometers per meter per degree, a one-meter part changes by about 120 micrometers when its temperature changes by 10 °C."
		],
		openQuestions: [
			"What is the part's temperature rather than just the room temperature?",
			"How well are the object's and the instrument's expansion coefficients known?"
		],
		whatWouldChangeMinds: ["Measure the same part after it has stabilized at two known temperatures, then test whether the corrected lengths agree."],
		misconceptions: ["Being at room temperature does not guarantee that the part, tool and reference are all at the same temperature."],
		editorSummary: "A reference temperature makes precise dimensions comparable when materials expand or contract.",
		population: "Precision length measurements of solid parts and reference standards.",
		scope: "Explain reference temperature and the scale of a thermal correction for a simple example.",
		excludedEvidence: ["Exclude calculations for a particular alloy or structures with uneven heating."],
		uncertainty: "Corrections depend on the material and actual temperature, both of which can be uncertain.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("20 °C: A Short History of the Standard Reference Temperature for Industrial Dimensional Measurements", "Journal of Research of the National Institute of Standards and Technology", 2007, "https://nvlpubs.nist.gov/nistpubs/jres/112/1/v112.n01.a01.pdf", "", "Explains thermal expansion as the reason for adopting a standard reference temperature.", "technical_reference", "supports", checkedAt),
			researchSource("Engineering Metrology Toolbox: Frequently Asked Questions", "National Institute of Standards and Technology", undefined, "https://emtoolbox.nist.gov/faq/faq.asp", "", "Gives the 20 °C reference and illustrates material-dependent expansion with steel gauge blocks.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consensus-foundations",
		slug: "why-report-a-measurement-and-its-uncertainty-to-the-same-place",
		title: "Why round a measurement to the decimal place of its uncertainty?",
		bottomLine: "It keeps the estimate and its uncertainty at the same scale. If your best estimate is 12.347 meters and the reported uncertainty is 0.08 meters, you can write 12.35 ± 0.08 meters. The extra thousandths digit adds little useful information to the final report.",
		stableCore: [
			"Round the uncertainty using the reporting convention, then round the estimate to the same decimal place when both use the same units.",
			"Keep enough digits during calculation to avoid accumulating rounding error before reporting the result."
		],
		openQuestions: [
			"Does the report distinguish standard uncertainty from expanded uncertainty?",
			"Is this result going into another calculation that needs more retained digits?"
		],
		whatWouldChangeMinds: ["Check the stated reporting rules and compare end-of-calculation rounding with rounding at earlier steps."],
		misconceptions: ["Writing more calculator digits does not reduce uncertainty in the measurement."],
		editorSummary: "Final reported precision should reflect the evaluated uncertainty while calculations retain enough working digits.",
		population: "Measurements reported with numerical uncertainties in the same units.",
		scope: "Explain the reporting convention rather than how to estimate uncertainty.",
		excludedEvidence: ["Exclude exact numbers and mandatory domain-specific formatting rules."],
		uncertainty: "The number of uncertainty digits and rounding method depend on the reporting standard and intended use.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("Rounding Expanded Uncertainties and Calibration Values", "National Institute of Standards and Technology", 2019, "https://www.nist.gov/system/files/documents/2019/05/14/glp-9-rounding-20190506.pdf", "", "Specifies rounding the result to the decimal place of the uncertainty and avoiding premature rounding.", "technical_reference", "supports", checkedAt),
			researchSource("Guide to the Expression of Uncertainty in Measurement: Reporting Uncertainty", "Joint Committee for Guides in Metrology", 2008, "https://www.iso.org/sites/JCGM/GUM/JCGM100/C045315e-html/C045315e_FILES/MAIN_C045315e/07_e.html", "", "Explains how many uncertainty digits are usually needed and why later calculations may require extra digits.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "why-does-an-air-thermometer-take-time-to-settle",
		title: "Why does an air thermometer take time to settle?",
		bottomLine: "The sensor has to warm or cool toward the air around it. Its reading therefore lags a sudden change in air temperature. How quickly it catches up depends on the sensor and how well air flows past it.",
		stableCore: [
			"The displayed reading can update faster than the sensor physically responds.",
			"With a simple exponential response, one time constant is how long the sensor takes to register about 63% of a sudden temperature change. It is not the time needed to settle fully."
		],
		openQuestions: [
			"What airflow was used when the manufacturer measured response time?",
			"Does a shield or housing slow the response of the complete setup?"
		],
		whatWouldChangeMinds: ["Expose the complete setup to a known step in air temperature and record how quickly its readings approach the new value."],
		misconceptions: ["A slow response in changing air does not by itself show that the thermometer is miscalibrated at a steady temperature."],
		editorSummary: "A contact air sensor needs time to exchange heat with its surroundings, even when its readout updates quickly.",
		population: "Contact sensors measuring air temperature.",
		scope: "Explain response lag and how the thermal setup affects it.",
		excludedEvidence: ["Exclude medical thermometry, infrared sensors and universal wait-time recommendations."],
		uncertainty: "A real sensor need not follow a single simple time constant under all conditions.",
		searchDatabases: ["Standards, measurement guides and technical studies"],
		sources: [
			researchSource("Response times of meteorological air temperature sensors", "Quarterly Journal of the Royal Meteorological Society", 2020, "https://rmets.onlinelibrary.wiley.com/doi/full/10.1002/qj.3817", "10.1002/qj.3817", "Measures how sensor design and airflow affect thermal response and explains the 63% convention.", "landmark_study", "supports", checkedAt),
			researchSource("Fundamental Sensor Response Time Limitations of Practical Air Temperature Measurement", "Geophysical Research Letters", 2025, "https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025GL118464", "10.1029/2025GL118464", "Examines practical response limits of the installed air-temperature sensor and its surroundings.", "landmark_study", "supports", checkedAt)
		]
	}, checkedAt)
];
