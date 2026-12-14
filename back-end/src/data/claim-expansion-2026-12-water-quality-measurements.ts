import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:17:01.000Z";
const topicSlug = "climate-and-environment";

export const waterQualityMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "is-water-at-ph-5-twice-as-acidic-as-water-at-ph-6",
		title: "Is water at pH 5 twice as acidic as water at pH 6?",
		bottomLine: "No. A drop from pH 6 to pH 5 means a tenfold increase in hydrogen ion activity. That does not tell you how much acid was added to the water or how much base would be needed to neutralize it.",
		stableCore: [
			"A change of one pH unit represents a factor of ten in hydrogen ion activity.",
			"Water that resists pH changes can need more added acid to reach the same pH."
		],
		openQuestions: [
			"Were the samples measured under comparable conditions?",
			"Is the number being used to compare pH or the amount of acid required?"
		],
		whatWouldChangeMinds: ["Use the pH scale for the activity comparison and a separate acid or base test for buffering."],
		misconceptions: ["The difference between pH 5 and 6 is not a one-unit increase on a linear scale."],
		editorSummary: "A change of one pH unit represents a factor of ten in hydrogen ion activity.",
		population: "Water samples with measured pH.",
		scope: "Explain the logarithmic scale without estimating total acidity.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "The change in pH alone does not reveal what caused it.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("pH and Water", "U.S. Geological Survey", 2026, "https://www.usgs.gov/water-science-school/science/ph-and-water", "", "Explains the tenfold difference between adjacent pH units.", "technical_reference", "supports", checkedAt),
			researchSource("Alkalinity and Water", "U.S. Geological Survey", 2026, "https://www.usgs.gov/water-science-school/science/alkalinity-and-water", "", "Explains why the acid needed to change pH depends on buffering.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-water-samples-have-the-same-ph-and-different-alkalinity",
		title: "Can two water samples have the same pH and different alkalinity?",
		bottomLine: "Yes. pH describes the current state of the water. Alkalinity describes how much acid it can neutralize. Two samples can start at the same pH, yet the sample with higher alkalinity can take more added acid to reach the same lower pH.",
		stableCore: [
			"Bicarbonate and carbonate contribute to alkalinity in many natural waters.",
			"Laboratories can measure alkalinity by tracking pH as acid is added."
		],
		openQuestions: [
			"Was alkalinity measured or inferred from pH alone?",
			"How much acid does each sample neutralize before reaching the test endpoint?"
		],
		whatWouldChangeMinds: ["Compare the measured alkalinities or acid-response curves for the two samples."],
		misconceptions: ["A sample at a given pH does not have a fixed alkalinity."],
		editorSummary: "Bicarbonate and carbonate contribute to alkalinity in many natural waters.",
		population: "Freshwater samples with pH and alkalinity measurements.",
		scope: "Distinguish current pH from acid-neutralizing capacity.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "Several different dissolved substances can contribute to the measured result.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("Alkalinity and Water", "U.S. Geological Survey", 2026, "https://www.usgs.gov/water-science-school/science/alkalinity-and-water", "", "Defines alkalinity as buffering capacity and explains its measurement.", "technical_reference", "supports", checkedAt),
			researchSource("Collecting and Processing Stream Water Samples", "U.S. Geological Survey", undefined, "https://water.usgs.gov/nawqa/pnsp/pubs/ofr94-455/sw-t.html", "", "Documents separate field measurements for pH and alkalinity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-water-hardness-and-alkalinity-the-same-if-both-use-the-same-units",
		title: "Are water hardness and alkalinity the same if both use the same units?",
		bottomLine: "No. Hardness mainly reflects dissolved calcium and magnesium. Alkalinity measures how much acid the water can neutralize. Both can be reported in milligrams per liter as calcium carbonate, a common reference unit that does not make the two measurements interchangeable.",
		stableCore: [
			"Carbonate rocks can contribute both hardness and alkalinity in the same water.",
			"Calcium or magnesium can occur with other ions, including sulfate."
		],
		openQuestions: [
			"Does the report label the number as hardness or alkalinity?",
			"Which ions have actually been measured?"
		],
		whatWouldChangeMinds: ["Read the parameter name and compare separate test results instead of assuming the units describe the same property."],
		misconceptions: ["A result expressed as calcium carbonate does not necessarily mean that amount of calcium carbonate is in the sample."],
		editorSummary: "Carbonate rocks can contribute both hardness and alkalinity in the same water.",
		population: "Natural waters and laboratory reports using calcium-carbonate equivalents.",
		scope: "Distinguish hardness, alkalinity and their reporting units.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "The relation between hardness and alkalinity depends on the mix of dissolved ions.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("Hardness of Water", "U.S. Geological Survey", 2026, "https://www.usgs.gov/water-science-school/science/hardness-water", "", "Defines hardness and explains its expression as calcium carbonate.", "technical_reference", "supports", checkedAt),
			researchSource("Collecting and Processing Stream Water Samples", "U.S. Geological Survey", undefined, "https://water.usgs.gov/nawqa/pnsp/pubs/ofr94-455/sw-t.html", "", "Shows that alkalinity can be reported using the same calcium carbonate reference unit.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-are-water-conductivity-readings-often-reported-at-25-degrees-celsius",
		title: "Why are water conductivity readings often reported at 25 degrees Celsius?",
		bottomLine: "The same water can conduct electricity differently when its temperature changes. Reporting conductivity at a common reference temperature makes it easier to compare samples without mistaking warming or cooling for a change in dissolved ions.",
		stableCore: [
			"A measurement reported at 25 degrees Celsius can be calculated from a reading at a different temperature.",
			"Temperature corrections depend in part on which ions are present."
		],
		openQuestions: [
			"Is the report showing raw conductivity or specific conductance?",
			"Were the same correction methods used for both samples?"
		],
		whatWouldChangeMinds: ["Check the reference temperature and instrument settings before comparing readings."],
		misconceptions: ["A number reported at 25 degrees Celsius does not mean the water was physically heated or cooled to that temperature."],
		editorSummary: "A measurement reported at 25 degrees Celsius can be calculated from a reading at a different temperature.",
		population: "Electrical readings in water monitoring.",
		scope: "Explain why specific conductance uses a standard reference temperature.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "Corrections can be less accurate for unusual mixtures, including very acidic water.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("National Field Manual: Specific Conductance", "U.S. Geological Survey", 2019, "https://pubs.usgs.gov/tm/09/a6.3/tm9-a6_3.pdf", "", "Describes standardization to 25 degrees Celsius and its limitations.", "technical_reference", "supports", checkedAt),
			researchSource("Specific Conductance: Theoretical Considerations and Application to Analytical Quality Control", "U.S. Geological Survey", 1988, "https://pubs.usgs.gov/publication/wsp2311", "", "Explains how temperature and the ionic composition affect conductivity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-conductivity-meter-tell-which-salts-are-dissolved-in-water",
		title: "Can a conductivity meter tell which salts are dissolved in water?",
		bottomLine: "No. A conductivity reading reflects the combined effect of dissolved ions. Different mixtures can give the same reading. A meter can help track changes, but identifying the ions requires measurements that distinguish them.",
		stableCore: [
			"Ions differ in how much they contribute to electrical conductivity.",
			"Associations between a specific ion and conductivity can be useful when calibrated for a particular water source."
		],
		openQuestions: [
			"Is the usual ion mixture known at this site?",
			"Did runoff or another input change the mixture since calibration?"
		],
		whatWouldChangeMinds: ["Compare conductivity with laboratory measurements of individual ions."],
		misconceptions: ["One conductivity value does not identify the salt responsible."],
		editorSummary: "Ions differ in how much they contribute to electrical conductivity.",
		population: "Freshwater samples measured with conductivity meters.",
		scope: "Distinguish bulk conductivity from identification of individual ions.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "A site-specific relationship can weaken when the underlying mixture changes.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("National Field Manual: Specific Conductance", "U.S. Geological Survey", 2019, "https://pubs.usgs.gov/tm/09/a6.3/tm9-a6_3.pdf", "", "Defines specific conductance as an indirect measure of dissolved ions.", "technical_reference", "supports", checkedAt),
			researchSource("Specific Conductance: Theoretical Considerations and Application to Analytical Quality Control", "U.S. Geological Survey", 1988, "https://pubs.usgs.gov/publication/wsp2311", "", "Relates contributions from distinct ionic species to the combined reading.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-samples-with-the-same-dissolved-oxygen-have-different-percent-saturation",
		title: "Can two samples with the same dissolved oxygen have different percent saturation?",
		bottomLine: "Yes. Milligrams per liter tells you how much oxygen is dissolved. Percent saturation compares that amount with what the water would hold at equilibrium with the air under local conditions. Warm and cold water with the same oxygen concentration can therefore have different saturation percentages.",
		stableCore: [
			"Temperature, pressure and salinity affect the equilibrium concentration.",
			"Warm water generally holds less oxygen at equilibrium than colder water under otherwise comparable conditions."
		],
		openQuestions: [
			"Were the water temperature and salinity measured alongside oxygen?",
			"Did the reports use the same pressure assumptions?"
		],
		whatWouldChangeMinds: ["Compare concentrations and recalculate saturation under each sample’s own conditions if needed."],
		misconceptions: ["A concentration in milligrams per liter cannot be converted to a universal saturation percentage."],
		editorSummary: "Temperature, pressure and salinity affect the equilibrium concentration.",
		population: "Water monitoring that reports oxygen concentration or percent saturation.",
		scope: "Distinguish oxygen concentration from a condition-dependent percentage.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "Measurement error in temperature, pressure or salinity can affect the calculated percentage.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("Water-Quality Monitoring Strategy for Mount Hope Bay and the Taunton River Estuary", "U.S. Geological Survey", 2024, "https://pubs.usgs.gov/publication/sir20245049/full", "", "Lists oxygen units and inputs to the saturation calculation.", "technical_reference", "supports", checkedAt),
			researchSource("CADDIS: Dissolved Oxygen", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/caddis/dissolved-oxygen", "", "Explains why the concentration at saturation changes with temperature.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-afternoon-oxygen-reading-miss-the-lowest-oxygen-level-in-a-stream",
		title: "Can an afternoon oxygen reading miss the lowest oxygen level in a stream?",
		bottomLine: "Yes. In a stream with enough light and aquatic plant or algal growth, photosynthesis can raise oxygen during the day. Oxygen can drop overnight while respiration continues. A single afternoon reading can miss the lower part of the cycle.",
		stableCore: [
			"Oxygen can vary across hours even at the same sampling site.",
			"Mixing, flow and temperature also affect daily patterns."
		],
		openQuestions: [
			"Was oxygen recorded overnight as well as during the day?",
			"Did weather or flow change between measurements?"
		],
		whatWouldChangeMinds: ["Compare readings taken through a full day and night before identifying the daily low."],
		misconceptions: ["One afternoon sample does not establish the overnight oxygen level."],
		editorSummary: "Oxygen can vary across hours even at the same sampling site.",
		population: "Streams with daily variation in dissolved oxygen.",
		scope: "Explain why sampling time matters for oxygen minima.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "The pattern and the timing of the minimum vary by site and conditions.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("CADDIS: Dissolved Oxygen", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/caddis/dissolved-oxygen", "", "Describes daytime oxygen increases and nighttime declines.", "technical_reference", "supports", checkedAt),
			researchSource("Dissolved Oxygen Factsheet", "U.S. Environmental Protection Agency", 2021, "https://www.epa.gov/system/files/documents/2021-07/parameter-factsheet_do.pdf", "", "Explains photosynthesis, respiration and other processes that change dissolved oxygen.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-nondetect-on-a-water-test-mean-the-concentration-was-zero",
		title: "Does nondetect on a water test mean the concentration was zero?",
		bottomLine: "No. It means the result did not meet the method’s criteria for reporting a detection. There may be none of the substance, or it may be present at a level too low for the method to detect or report reliably.",
		stableCore: [
			"A reporting limit depends on the method and sometimes the sample.",
			"Laboratories can report certain low measurements as estimates rather than as nondetections."
		],
		openQuestions: [
			"What limit and qualifier appear beside the result?",
			"Did the test cover the substance of interest?"
		],
		whatWouldChangeMinds: ["Use the reporting limit and qualifier to interpret a nondetect rather than substituting a measured zero."],
		misconceptions: ["Nondetect is not the same as a measured concentration of zero."],
		editorSummary: "A reporting limit depends on the method and sometimes the sample.",
		population: "Laboratory measurements of specific substances in water.",
		scope: "Interpret nondetection without drawing health or regulatory conclusions.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "A nondetect gives limited information about concentrations below the relevant threshold.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("N-STEPS: Data Considerations", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/n-steps-online/data-considerations", "", "Explains detection and quantitation limits and the meaning of censored results.", "technical_reference", "supports", checkedAt),
			researchSource("Using the USGS National Water Quality Laboratory LT-MDL to Evaluate and Analyze Data", "U.S. Geological Survey", 2008, "https://pubs.usgs.gov/of/2008/1227/", "", "Describes the USGS laboratory conventions and uncertainty at low concentrations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-better-water-test-find-more-detections-without-a-rise-in-concentration",
		title: "Can a better water test find more detections without a rise in concentration?",
		bottomLine: "Yes. If the later test can detect lower concentrations, it can report results that the earlier test would have marked nondetect. A higher fraction of detections can come from a change in testing rather than a change in the water.",
		stableCore: [
			"The threshold can differ across laboratories, methods or years.",
			"Changing the threshold can change a detection percentage even when the underlying distribution is unchanged."
		],
		openQuestions: [
			"Did the laboratory or method change during the monitoring period?",
			"Were the same thresholds used to compare detections?"
		],
		whatWouldChangeMinds: ["Compare the detection rates at a common threshold or analyze the data with their actual reporting limits."],
		misconceptions: ["More detections do not automatically mean the substance became more common."],
		editorSummary: "The threshold can differ across laboratories, methods or years.",
		population: "Water-monitoring records assembled across time or laboratory methods.",
		scope: "Distinguish changes in detection from changes in occurrence.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "Shifts in sites or sampling seasons can affect detection rates too.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("N-STEPS: Data Considerations", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/n-steps-online/data-considerations", "", "Discusses varying treatment of nondetects and the importance of recording the limits.", "technical_reference", "supports", checkedAt),
			researchSource("Using the USGS National Water Quality Laboratory LT-MDL to Evaluate and Analyze Data", "U.S. Geological Survey", 2008, "https://pubs.usgs.gov/of/2008/1227/", "", "Shows how multiple censoring levels complicate comparisons of water quality.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-dissolved-mean-on-a-filtered-water-test",
		title: "What does dissolved mean on a filtered water test?",
		bottomLine: "It usually refers to what passed through the filter specified for that analysis. For many inorganic USGS analyses the filter has pores about 0.45 micrometers wide. Some tiny particles can pass through, so this is a measurement definition rather than proof that everything in the filtrate was present as individual molecules or ions.",
		stableCore: [
			"Material retained by the filter is excluded from that result.",
			"A result from an unfiltered sample depends on its own preparation and measurement method."
		],
		openQuestions: [
			"What pore size and preparation method were specified?",
			"Does the report say dissolved, total, or total recoverable?"
		],
		whatWouldChangeMinds: ["Compare the methods and sampled fractions before comparing concentrations across reports."],
		misconceptions: ["Filtered concentrations do not necessarily equal unfiltered or total recoverable concentrations."],
		editorSummary: "Material retained by the filter is excluded from that result.",
		population: "Water chemistry reports with filtered and unfiltered measurements.",
		scope: "Explain the operational meaning of dissolved.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "The fraction that passes depends on the test method and the material in the sample.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("Methods for Determination of Inorganic Substances in Water and Fluvial Sediments", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/twri/twri5-a3/pdf/twri_5-A3_a.pdf", "", "Defines dissolved using a 0.45-micrometer filter and distinguishes total recoverable.", "technical_reference", "supports", checkedAt),
			researchSource("Vital Signs Monitoring: Protecting Water", "U.S. National Park Service", undefined, "https://home.nps.gov/subjects/protectingwater/vital-signs-monitoring.htm", "", "Lists common water-sample fractions and notes that filter sizes vary by analyte.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-composite-water-sample-tell-you-the-highest-concentration-during-a-storm",
		title: "Can a composite water sample tell you the highest concentration during a storm?",
		bottomLine: "Generally no. Mixing samples collected at different times gives a result for the mixture. A brief high concentration may be diluted by cleaner samples. To estimate the peak, you need individual samples or sensor readings frequent enough to catch it.",
		stableCore: [
			"A composite can be weighted by time or by the amount of water flowing.",
			"How a composite is assembled determines what the result represents."
		],
		openQuestions: [
			"Were the subsamples kept and analyzed separately?",
			"How often were samples collected during the storm?"
		],
		whatWouldChangeMinds: ["Compare composite results with individual time-stamped observations when peak concentration matters."],
		misconceptions: ["An overall sample for a storm does not provide its highest short-term value."],
		editorSummary: "A composite can be weighted by time or by the amount of water flowing.",
		population: "Stormwater monitoring with individual or composite sampling.",
		scope: "Distinguish a combined result from a short-term peak.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "Even separate samples can miss a peak if the event changes between readings.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("Sample Submission Procedures for the Laboratory and Technical Services Branch", "U.S. Environmental Protection Agency", 2019, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100Y14F.TXT", "", "Distinguishes discrete, time-weighted and flow-weighted sample collection.", "technical_reference", "supports", checkedAt),
			researchSource("Estimating Concentrations of Road-Salt Constituents in Highway Runoff from Measurements of Specific Conductance", "U.S. Geological Survey", 1999, "https://pubs.usgs.gov/wri/wri99-4077/", "", "Reports within-storm fluctuations that discrete or composite sampling may not represent.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-water-monitoring-teams-test-a-field-blank",
		title: "Why do water monitoring teams test a field blank?",
		bottomLine: "A field blank starts with water expected to contain no measurable amount of the substance being tested. It is exposed to the relevant sampling steps. A detection in the blank can reveal that some of the measured substance may have come from the sampling process rather than the site.",
		stableCore: [
			"A blank can pick up material from equipment, handling or transport.",
			"A field blank is different from a sample collected from the river, lake or well."
		],
		openQuestions: [
			"Which steps did the blank go through?",
			"Were the related environmental results close to the blank result?"
		],
		whatWouldChangeMinds: ["Compare blanks with nearby environmental samples and the recorded collection procedure."],
		misconceptions: ["A detection in a blank is not a measurement of the sampled water body."],
		editorSummary: "A blank can pick up material from equipment, handling or transport.",
		population: "Field quality-control data from water-sampling projects.",
		scope: "Explain how field blanks detect possible contamination bias.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "A clean blank does not rule out every possible problem for every environmental sample.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("Design, Analysis, and Interpretation of Field Quality-Control Data for Water-Sampling Projects", "U.S. Geological Survey", 2015, "https://pubs.usgs.gov/tm/04/c04/", "", "Defines blanks and explains their use for estimating contamination bias.", "technical_reference", "supports", checkedAt),
			researchSource("Quality-Control Design for Surface-Water Sampling in the National Water-Quality Network", "U.S. Geological Survey", 2018, "https://pubs.usgs.gov/of/2018/1018/ofr20181018.pdf", "", "Explains which sampling steps field blanks are intended to represent.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-can-two-matching-water-samples-tell-you-about-a-measurement",
		title: "What can two matching water samples tell you about a measurement?",
		bottomLine: "If samples collected or split as replicates agree, the method gave similar results for that pair under those conditions. Agreement helps assess repeatability. Both samples can still share the same error, so agreement alone does not prove accuracy.",
		stableCore: [
			"Repeated collection can test sampling variability as well as laboratory variability.",
			"Splitting one sample tests fewer steps than collecting a second sample."
		],
		openQuestions: [
			"Were the two samples collected separately or split from one container?",
			"Do many pairs agree across sites and concentration ranges?"
		],
		whatWouldChangeMinds: ["Compare replicate results alongside blanks and other quality checks before drawing conclusions about accuracy."],
		misconceptions: ["Matching results do not rule out an error shared by both samples."],
		editorSummary: "Repeated collection can test sampling variability as well as laboratory variability.",
		population: "Water monitoring projects that collect or split replicate samples.",
		scope: "Distinguish repeatability from accuracy and shared bias.",
		excludedEvidence: ["Exclude conclusions about an individual water source without suitable site-specific measurements."],
		uncertainty: "A single pair gives limited evidence about performance under different conditions.",
		searchDatabases: ["Public U.S. Geological Survey, Environmental Protection Agency and National Park Service technical references"],
		sources: [
			researchSource("Design, Analysis, and Interpretation of Field Quality-Control Data for Water-Sampling Projects", "U.S. Geological Survey", 2015, "https://pubs.usgs.gov/tm/04/c04/", "", "Distinguishes replicate estimates of variability from checks for contamination bias.", "technical_reference", "supports", checkedAt),
			researchSource("Quality-Control Design for Surface-Water Sampling in the National Water-Quality Network", "U.S. Geological Survey", 2018, "https://pubs.usgs.gov/of/2018/1018/ofr20181018.pdf", "", "Explains how split replicates and separately collected replicates capture different sources of variation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
