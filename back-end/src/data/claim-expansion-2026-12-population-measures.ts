import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T03:58:00.000Z";
const topicSlug = "economics-and-social-policy";

export const populationMeasureClaims = [
	reviewedEntry({
		topicSlug,
		slug: "is-period-life-expectancy-a-prediction-for-babies-born-today",
		title: "Is period life expectancy a prediction for babies born today?",
		bottomLine: "No. Period life expectancy is the average lifespan a hypothetical group would have if it faced the death rates observed at each age during the measured period. Babies born today will encounter different rates as they grow older.",
		stableCore: [
			"The calculation combines death rates for people of different ages during the same period.",
			"Cohort life expectancy instead follows people born in the same period through the rates they face at different ages. If some of those rates are in the future, they must be projected."
		],
		openQuestions: [
			"How much have death rates at different ages changed since the measured period?",
			"How sensitive is the cohort projection to its assumptions about future death rates?"
		],
		whatWouldChangeMinds: ["Compare period and cohort life tables, and check which future rates in the cohort table are projections."],
		misconceptions: ["A fall in period life expectancy does not establish that today's newborns will live shorter lives."],
		editorSummary: "Period life expectancy summarizes current mortality rates rather than forecasting an individual lifespan.",
		population: "Life tables reporting life expectancy at birth.",
		scope: "Distinguish period and cohort life expectancy.",
		excludedEvidence: ["Exclude personal forecasts and measures of years spent in good health."],
		uncertainty: "Estimates depend on the quality of death and population data; cohort projections also depend on future rates.",
		searchDatabases: ["Official demographic statistics and methodology"],
		sources: [
			researchSource("Period and cohort life expectancy explained", "Office for National Statistics", undefined, "https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/lifeexpectancies/methodologies/periodandcohortlifeexpectancyexplained", "", "Explains the distinct assumptions behind period and cohort life expectancy.", "technical_reference", "supports", checkedAt),
			researchSource("Guide to mortality measures", "Stats NZ", undefined, "https://www.stats.govt.nz/methods/guide-to-mortality-measures/", "", "Illustrates how the two types of life tables use mortality rates differently.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-total-fertility-rate-tell-us-how-many-children-women-will-have",
		title: "Does the total fertility rate tell us how many children women will have?",
		bottomLine: "It summarizes birth rates at different ages in one period. It describes how many children a woman would have if she experienced those rates throughout her childbearing years. It does not track what a real group of women ultimately does.",
		stableCore: [
			"The period measure combines birth rates for people who are different ages in the same year.",
			"Completed cohort fertility measures births to a real group born in the same period as that group ages. If births are postponed, the period rate can fall even if some of those births occur later."
		],
		openQuestions: [
			"How much of a recent change reflects people having children later?",
			"Are different birth cohorts eventually having different numbers of children?"
		],
		whatWouldChangeMinds: ["Compare birth rates by age and completed fertility for cohorts whose childbearing years are largely complete."],
		misconceptions: ["A low period rate on its own cannot tell us whether births were postponed or will never occur."],
		editorSummary: "Period fertility describes current birth rates, while completed fertility tracks a real cohort.",
		population: "Population statistics on births and fertility.",
		scope: "Distinguish total fertility rate from completed cohort fertility.",
		excludedEvidence: ["Exclude individual fertility predictions and claims about why people choose when to have children."],
		uncertainty: "The period rate can change with the timing of births as well as the eventual number.",
		searchDatabases: ["Official demographic statistics and methodology"],
		sources: [
			researchSource("User guide to birth statistics", "Office for National Statistics", undefined, "https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths/methodologies/userguidetobirthstatistics", "", "Defines the period total fertility rate and distinguishes it from average family size in a real cohort.", "technical_reference", "supports", checkedAt),
			researchSource("Completed Cohort Fertility Rates", "Australian Bureau of Statistics", undefined, "https://www.abs.gov.au/articles/completed-cohort-fertility-rates", "", "Contrasts annual age-specific fertility with births accumulated by women from the same birth cohort.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-population-grow-after-fertility-reaches-replacement-level",
		title: "Can population keep growing after fertility reaches replacement level?",
		bottomLine: "Yes. If a population has many young people entering the ages at which they tend to have children, births can still outnumber deaths. It takes time for the age distribution to adjust. This effect is called population momentum.",
		stableCore: [
			"Replacement-level fertility refers to replacing one generation in the long run under given mortality conditions, apart from migration.",
			"Birth and death counts depend on how many people are at each age, not just on rates measured for people of a given age."
		],
		openQuestions: [
			"How will the age distribution affect births and deaths over the coming decades?",
			"How much of projected growth is due to migration rather than population momentum?"
		],
		whatWouldChangeMinds: ["Compare projections with and without migration, keeping fertility and mortality assumptions explicit."],
		misconceptions: ["Replacement-level fertility does not mean births and deaths immediately balance."],
		editorSummary: "A young age distribution can sustain population growth after fertility reaches replacement level.",
		population: "Populations with varying age distributions and fertility rates.",
		scope: "Explain why population growth can persist after a fertility change.",
		excludedEvidence: ["Exclude forecasts about a specific country and treating replacement fertility as identical everywhere."],
		uncertainty: "The size and duration of momentum depend on the age distribution and how fertility and mortality evolve.",
		searchDatabases: ["Official demographic statistics and methodology"],
		sources: [
			researchSource("Global Population Growth and Sustainable Development", "United Nations Department of Economic and Social Affairs", undefined, "https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2022_global_population_growth.pdf", "", "Explains how a youthful age distribution can sustain growth at replacement fertility.", "technical_reference", "supports", checkedAt),
			researchSource("World Population Prospects 2024: Summary of Results", "United Nations Department of Economic and Social Affairs", undefined, "https://digitallibrary.un.org/record/4053940", "", "Distinguishes population momentum from the separate contributions of fertility, mortality and migration.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-population-grow-while-deaths-outnumber-births",
		title: "Can a population grow while deaths outnumber births?",
		bottomLine: "Yes. If more people move in than move out, that net migration can outweigh a shortfall in births. Population change depends on both the balance of births and deaths and the balance of people arriving and leaving.",
		stableCore: [
			"Natural change is births minus deaths. It is negative when deaths outnumber births.",
			"Net migration is arrivals minus departures across the area's boundary. It can be positive even while many people move away."
		],
		openQuestions: [
			"How much of the change in a particular place came from each component?",
			"Were the components measured directly or estimated from other data?"
		],
		whatWouldChangeMinds: ["Compare births, deaths and migration estimates for the same boundary and period."],
		misconceptions: ["A growing population does not necessarily have more births than deaths."],
		editorSummary: "Migration can offset a shortfall in births when accounting for population change.",
		population: "Population estimates for places with defined boundaries.",
		scope: "Distinguish natural change and net migration.",
		excludedEvidence: ["Exclude changes in geographic boundaries and treating net migration as all movement."],
		uncertainty: "Published estimates may include adjustments and revisions, especially where migration is difficult to measure.",
		searchDatabases: ["Official demographic statistics and methodology"],
		sources: [
			researchSource("Population and Housing Unit Estimates Glossary", "U.S. Census Bureau", undefined, "https://www.census.gov/programs-surveys/popest/about/glossary.html", "", "Defines the components of population change used in U.S. estimates.", "technical_reference", "supports", checkedAt),
			researchSource("Components of population change", "Washington State Office of Financial Management", undefined, "https://ofm.wa.gov/data-research/population-demographics/estimates/components-population-change/", "", "Explains how natural change and migration contribute and why migration can be estimated as a residual.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
