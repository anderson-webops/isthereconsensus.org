import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:18:30.000Z";
const topicSlug = "oceans-and-marine-science";

export const fisheryAssessmentsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-fish-stock-assessment-cover-an-entire-species",
		title: "Does a fish stock assessment cover an entire species?",
		bottomLine: "Not necessarily. An assessment may cover a population in one geographic area or a management group with defined boundaries. Different stocks of the same species can have different sizes, trends and fishing pressure.",
		stableCore: [
			"A biological stock often describes fish of the same species that mix and breed within an area.",
			"A management unit can reflect what can be measured or managed together, so its boundaries do not always separate populations perfectly."
		],
		openQuestions: [
			"Which region and stock name does the report identify?",
			"Was one biological stock analyzed or were several groups assessed together?"
		],
		whatWouldChangeMinds: ["Compare the assessment boundaries before generalizing a regional finding to the species."],
		misconceptions: ["A stock status in one region is not a global conservation rating for the whole species."],
		editorSummary: "A stock is the defined unit for a population assessment.",
		population: "Marine fisheries stock assessments.",
		scope: "Distinguish a taxonomic species, a biological population and a management unit.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Migration and overlapping populations can make management boundaries imperfect.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Understanding Population Assessments", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/insight/understanding-population-assessments", "", "Defines biological fish stocks and describes assessment units.", "technical_reference", "supports", checkedAt),
			researchSource("The Stock Concept", "Food and Agriculture Organization", undefined, "https://www.fao.org/4/a0653e/a0653e04.htm", "", "Explains operational stock boundaries and how management can group fish populations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-stock-be-overfished-after-overfishing-has-stopped",
		title: "Can a stock be overfished after overfishing has stopped?",
		bottomLine: "Yes. Overfishing refers to an excessive fishing rate. Overfished describes a stock whose size falls below a threshold. A decrease in fishing pressure can happen before the number or total weight of fish recovers.",
		stableCore: [
			"Stopping overfishing changes current pressure, while rebuilding depends on survival, growth and the arrival of young fish.",
			"A stock can also cross the threshold for being overfished before reaching a higher rebuilding target."
		],
		openQuestions: [
			"What do the report's separate fishing-rate and biomass status entries say?",
			"Which thresholds apply to those two entries?"
		],
		whatWouldChangeMinds: ["Compare the biomass and fishing mortality estimates with their respective reference points over time."],
		misconceptions: ["Ending overfishing does not immediately restore biomass."],
		editorSummary: "The current rate of fishing and the current size of a stock are separate statuses.",
		population: "Federally assessed marine fish stocks and their management classifications.",
		scope: "Explain the distinction between overfishing, overfished status and rebuilding.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Thresholds and recovery targets depend on the assessment and management plan.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Fish Stock Sustainability", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/national/population-assessments/fish-stock-sustainability", "", "Explains stock size and current fishing pressure as separate determinations.", "technical_reference", "supports", checkedAt),
			researchSource("Status of Stocks 2025", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/national/sustainable-fisheries/status-stocks-2025", "", "Distinguishes crossing the overfished threshold from completing rebuilding.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-fish-landings-count-all-fish-caught",
		title: "Do fish landings count all fish caught?",
		bottomLine: "No. Landings record fish brought ashore. A broader catch measure can include fish returned to the water as well. Estimates of fishing deaths may include fish that die after release, even when they never appear in landings.",
		stableCore: [
			"A catch table may count fish by number or weight, and some sources use catch and landings as distinct technical terms.",
			"Discarding can be due to regulations or market conditions. Some released fish survive, so discards are not automatically all deaths."
		],
		openQuestions: [
			"Does the table report landings, total captures or fishing removals?",
			"How did the study estimate the fate of released fish?"
		],
		whatWouldChangeMinds: ["Check the catch definitions and compare landings with available discard and release-survival estimates."],
		misconceptions: ["Dockside records alone do not always describe the full impact of fishing on a stock."],
		editorSummary: "Landings and total catch or removals measure different quantities.",
		population: "Commercial and recreational fisheries statistics.",
		scope: "Separate what comes ashore from catches and fishing mortality.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Discard coverage, survival estimates and reporting definitions vary.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Catch and Landings", "Food and Agriculture Organization", undefined, "https://www.fao.org/cwp-on-fishery-statistics/handbook/capture-fisheries-statistics/catch-and-landings/en/", "", "Distinguishes quantities landed, released or discarded and their accounting by weight.", "technical_reference", "supports", checkedAt),
			researchSource("Sustainable Seafood Glossary", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/national/sustainable-seafood/glossary-sustainable-seafood", "", "Defines catch, bycatch and landings in NOAA fisheries reports.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-fish-catches-per-trip-stay-high-as-the-stock-gets-smaller",
		title: "Can fish catches per trip stay high as the stock gets smaller?",
		bottomLine: "Yes. The number of fish caught per trip can stay high if fish remain concentrated where boats target them, or if gear or fishing practices become more effective. That rate may then fall more slowly than the stock itself.",
		stableCore: [
			"Catch per unit effort is an indicator, not a direct census. The effort unit can be a trip, a day or another measure.",
			"Scientists can adjust for changes in gear, location and timing, then compare the adjusted results with independent surveys."
		],
		openQuestions: [
			"Did the places, gear or practices used to catch fish change?",
			"Do independent measures of abundance show the same trend as the catch rate?"
		],
		whatWouldChangeMinds: ["Compare standardized catch rates with fishery-independent surveys covering the stock's range."],
		misconceptions: ["A steady catch rate from targeted fishing is not proof of a steady stock size."],
		editorSummary: "Catchability can change and weaken the link between catch rate and abundance.",
		population: "Fishery catch-per-unit-effort series used as abundance indicators.",
		scope: "Distinguish catch rates and the catchability assumptions needed to interpret them.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Standardization improves comparisons but may not account for every shift in fishing or stock distribution.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Introduction to Stock Assessment: Components of Stock Assessment", "Fisheries and Oceans Canada", undefined, "https://www.dfo-mpo.gc.ca/science/species-especes/fisheries-halieutiques/assessment-evaluation/module-1/09-eng.html", "", "Explains catchability and use of catch per effort as an abundance index.", "technical_reference", "supports", checkedAt),
			researchSource("Standardizing Catch Rates: Is Logbook Information by Itself Enough?", "ICES Journal of Marine Science", 2008, "https://academic.oup.com/icesjms/article/65/2/255/733342", "10.1093/icesjms/fsm179", "Evaluates limitations of logbook data when standardizing catch rates for abundance inference.", "landmark_study", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-scientists-survey-fish-separately-from-commercial-catches",
		title: "Why do scientists survey fish separately from commercial catches?",
		bottomLine: "A research survey can sample locations and times according to a planned design, even where commercial boats are not fishing. That gives scientists a second picture of how fish are distributed and how abundance changes.",
		stableCore: [
			"Commercial catches are useful but can reflect where boats choose to go, along with gear, prices and rules.",
			"Independent surveys can still miss fish that their gear does not catch well or that have moved outside the sampled area."
		],
		openQuestions: [
			"Did the survey use comparable gear, seasons and locations across years?",
			"How much of the stock's range and age distribution did it cover?"
		],
		whatWouldChangeMinds: ["Check whether survey and catch indicators agree after accounting for each sampling design."],
		misconceptions: ["Independent sampling reduces some biases but does not mean every fish was counted."],
		editorSummary: "Designed research surveys complement records from fishing operations.",
		population: "Marine fisheries with survey and fishery-dependent data.",
		scope: "Explain why researchers collect independent indicators without dismissing commercial catch records.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Survey selectivity and changes in fish distribution can affect the resulting index.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Fish Stock Assessment 101: Data Required for Assessing U.S. Fish Stocks", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/feature-story/fish-stock-assessment-101-series-part-1-data-required-assessing-us-fish-stocks", "", "Describes planned fishery-independent sampling and comparisons with dockside data.", "technical_reference", "supports", checkedAt),
			researchSource("Stock Assessment Model Descriptions", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/insight/stock-assessment-model-descriptions", "", "Explains how surveys provide abundance indexes for stock assessment models.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-spawning-stock-biomass-the-weight-of-every-fish-in-the-stock",
		title: "Is spawning stock biomass the weight of every fish in the stock?",
		bottomLine: "No. It estimates the weight of fish mature enough to reproduce, not all fish. Two stocks with the same total weight can have different spawning biomass if one contains a larger share of immature fish.",
		stableCore: [
			"Some assessments count mature females or apply other reproduction-specific conventions. The report should say which definition it uses.",
			"A weight estimate for mature fish is not a direct count of eggs or young fish that will survive."
		],
		openQuestions: [
			"Does the assessment define spawning biomass for all mature fish or a particular sex?",
			"How did it account for maturity and weight by age or size?"
		],
		whatWouldChangeMinds: ["Compare the total and spawning biomass series alongside the model's maturity assumptions."],
		misconceptions: ["A large group of juveniles may add to total biomass without adding much spawning biomass yet."],
		editorSummary: "Spawning biomass describes a reproductive portion of the stock.",
		population: "Assessments using mature biomass or a comparable spawning metric.",
		scope: "Distinguish spawning biomass from total biomass and reproductive success.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Definitions and maturity schedules vary by species and assessment.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Introduction to Stock Assessment: Components of Stock Assessment", "Fisheries and Oceans Canada", undefined, "https://www.dfo-mpo.gc.ca/science/species-especes/fisheries-halieutiques/assessment-evaluation/module-1/09-eng.html", "", "Defines spawning stock biomass and explains related population measures.", "technical_reference", "supports", checkedAt),
			researchSource("Stock Assessment Model Descriptions", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/insight/stock-assessment-model-descriptions", "", "Documents how assessments use size and age data to estimate stock measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-fish-recruitment-mean-how-many-eggs-were-laid",
		title: "Does fish recruitment mean how many eggs were laid?",
		bottomLine: "No. In a stock assessment, recruitment usually counts how many young fish reach a specified size, age or other stage where the model begins to track them. Many eggs or larvae may not survive to that stage.",
		stableCore: [
			"A group born around the same time is called a year class. Recruitment can vary greatly between year classes.",
			"The recruitment age or size can differ by stock and model, so the reported year may be a birth year or a year of entry into the assessed group."
		],
		openQuestions: [
			"At what age or stage does this assessment count recruitment?",
			"Which survey or data are used to estimate the strength of the year class?"
		],
		whatWouldChangeMinds: ["Read the model definition and compare age-specific abundance estimates across years."],
		misconceptions: ["A high spawning output does not guarantee a strong year class at the assessed age."],
		editorSummary: "Recruitment estimates the young fish reaching a defined stage.",
		population: "Age- or size-structured marine fish stock assessments.",
		scope: "Distinguish recruitment, hatch counts and spawning output.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Early survival varies and recruitment can be difficult to estimate before fish enter a survey or fishery.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Introduction to Stock Assessment: Components of Stock Assessment", "Fisheries and Oceans Canada", undefined, "https://www.dfo-mpo.gc.ca/science/species-especes/fisheries-halieutiques/assessment-evaluation/module-1/09-eng.html", "", "Describes recruitment as fish entering the modeled population and distinguishes it from spawning biomass.", "technical_reference", "supports", checkedAt),
			researchSource("Otolith Recruitment", "Fisheries and Oceans Canada", undefined, "https://www.dfo-mpo.gc.ca/science/species-especes/otoliths/scientists/recruitment-eng.html", "", "Describes estimating year-class strength and linking it with earlier spawning and growth information.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-scientists-estimate-the-age-of-fish-for-stock-assessments",
		title: "How do scientists estimate the age of fish for stock assessments?",
		bottomLine: "For many species, researchers examine growth marks in otoliths, small mineral structures in a fish's inner ear. After verifying how often the marks form, they can estimate age from the pattern. Other species or studies use scales or different structures.",
		stableCore: [
			"Researchers must check whether a visible mark corresponds to a year or a different period. Not every visible band is an annual mark.",
			"Age data from a sample help estimate the mix of ages in catches or surveys and how growth changes through life."
		],
		openQuestions: [
			"Which structure and reading method were used for this species?",
			"How was the frequency of increments verified?"
		],
		whatWouldChangeMinds: ["Compare independent readings or known-age validation before treating a band count as reliable age data."],
		misconceptions: ["Fish of the same length do not always have the same age."],
		editorSummary: "Validated growth marks can provide age information for assessed fish.",
		population: "Fish ageing programs supporting marine stock assessment.",
		scope: "Describe age estimation and validation without assuming one structure works for all fish.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Accuracy varies by species, age and the quality of the readings.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Fisheries Biology: Age and Growth Data Sources and Uses", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/southeast/population-assessments/fisheries-biology-age-and-growth-data-sources-and-uses", "", "Describes otoliths and other structures used to generate age and growth information.", "technical_reference", "supports", checkedAt),
			researchSource("Otolith Recruitment", "Fisheries and Oceans Canada", undefined, "https://www.dfo-mpo.gc.ca/science/species-especes/otoliths/scientists/recruitment-eng.html", "", "Shows how age-related otolith information supports assessment of young fish and year classes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-unknown-fish-stock-status-mean-the-stock-is-healthy",
		title: "Does unknown fish stock status mean the stock is healthy?",
		bottomLine: "No. It means the agency lacks sufficient evidence to classify the stock for the status being reported. The available data might support judging current fishing pressure without supporting a reliable estimate of stock size, or the reverse.",
		stableCore: [
			"An assessment can still provide some management advice when information is insufficient for a formal status determination.",
			"Status may be revised when an older assessment no longer supports the conclusion or new evidence becomes available."
		],
		openQuestions: [
			"Which status is unknown: current fishing pressure, biomass, or both?",
			"What was the last assessment, and which data does it rely on?"
		],
		whatWouldChangeMinds: ["Check the latest assessment documentation and the reason a formal determination was unavailable."],
		misconceptions: ["Unknown status is evidence of a classification limit, not an estimate of good or poor condition."],
		editorSummary: "A missing status is distinct from a favourable or unfavourable determination.",
		population: "Government fishery reports with status designations.",
		scope: "Distinguish insufficient information from an assessment outcome.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "The reason for an unknown designation can differ among stocks and reporting periods.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Procedural Guidance for Changing Assessed Stock Status From Known to Unknown", "NOAA Fisheries", undefined, "https://media.fisheries.noaa.gov/2021-01/01-101-11.pdf", "", "Explains when prior evidence becomes insufficient and how status components can be determined separately.", "technical_reference", "supports", checkedAt),
			researchSource("National Fish Stock Assessment Report", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/national/population-assessments/fish-stock-assessment-report", "", "Describes how data-limited assessment methods provide different kinds of management information.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-fisherys-annual-catch-limit-the-same-as-its-overfishing-limit",
		title: "Is a fishery’s annual catch limit the same as its overfishing limit?",
		bottomLine: "Not necessarily. In the U.S. federal framework, the overfishing limit is a scientific reference value. Uncertainty can lead to a lower acceptable biological catch, and the annual catch limit cannot exceed that amount.",
		stableCore: [
			"These figures answer different questions: where a biological limit is estimated and how much catch managers allow.",
			"An annual catch limit is also different from the amount actually caught, which has to be estimated or monitored separately."
		],
		openQuestions: [
			"Does the published table show an overfishing limit, acceptable biological catch, annual limit or actual catch?",
			"What scientific uncertainty or management considerations explain any difference?"
		],
		whatWouldChangeMinds: ["Compare the assessment and the adopted management limits for the same stock and year."],
		misconceptions: ["An adopted limit is not automatically the highest estimated biological threshold."],
		editorSummary: "Biological reference values and management catch limits are separate steps.",
		population: "U.S. federally managed fisheries using annual catch limits.",
		scope: "Explain the categories rather than advise on any individual fishery rule.",
		excludedEvidence: ["Exclude inferring current stock status or applicable harvest rules without the relevant assessment and official decision."],
		uncertainty: "Methods and applicable requirements depend on the stock and management framework.",
		searchDatabases: ["Public fishery assessment methods, reporting standards and published stock assessment research"],
		sources: [
			researchSource("Setting an Annual Catch Limit", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/insight/setting-annual-catch-limit", "", "Describes the sequence from the overfishing limit to acceptable biological catch and the annual catch limit.", "technical_reference", "supports", checkedAt),
			researchSource("Fish Stock Sustainability", "NOAA Fisheries", undefined, "https://www.fisheries.noaa.gov/national/population-assessments/fish-stock-sustainability", "", "Explains how biological reference points guide management of stock size and fishing pressure.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
