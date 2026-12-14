import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:39:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function disabilityEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "health-and-medicine",
		searchDatabases: ["Census disability definitions, CDC disability survey methods, BLS labor survey documentation, and Washington Group and UNICEF question sets"],
		excludedEvidence: ["Exclude medical diagnoses, legal eligibility decisions, and estimates without a defined survey population."]
	}, checkedAt);
}

export const disabilityStatisticsClaims = [
	disabilityEntry({
		slug: "do-functional-disability-surveys-count-only-people-with-a-medical-diagnosis",
		title: "Do functional disability surveys count only people with a medical diagnosis?",
		bottomLine: "No. Instruments such as the Washington Group Short Set ask about difficulty doing activities, including seeing, moving, or communicating. A person can report a difficulty without naming a diagnosis. By the same token, someone with a diagnosis might report no difficulty in the activities the survey asks about.",
		stableCore: ["Functional questions measure difficulties in selected activities.", "A diagnosis count and a functional difficulty estimate answer different questions."],
		openQuestions: ["Does the questionnaire ask about a diagnosis or an activity?", "Which difficulties are outside the instrument's coverage?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["A diagnosis count and a functional difficulty estimate answer different questions."],
		editorSummary: "Functional questions measure difficulties in selected activities.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Does the questionnaire ask about a diagnosis or an activity?",
		uncertainty: "A negative response cannot rule out every disability or health condition.",
		sources: [
			reference("Short Set: Frequently Asked Questions", "Washington Group on Disability Statistics", "https://www.washingtongroup-disability.com/resources/frequently-asked-questions/short-set/", "Explains functional domains, purposes, limitations, and the recommended severity threshold."),
			reference("How Disability Data Are Collected from the American Community Survey", "U.S. Census Bureau", "https://www.census.gov/topics/health/disability/guidance/data-collection-acs.html", "Describes six functional difficulty questions and the ACS disability definition.")
		]
	}),
	disabilityEntry({
		slug: "why-can-two-us-surveys-give-different-disability-estimates-with-similar-questions",
		title: "Why can two U.S. surveys give different disability estimates with similar questions?",
		bottomLine: "The questions are only one part of a survey. The American Community Survey and the Behavioral Risk Factor Surveillance System can reach different people, use different interview modes, and weight their answers differently. Compare estimates for the same ages and population before interpreting the gap.",
		stableCore: ["The same functional questions can yield different estimates across survey designs.", "Recruitment, population coverage, and weighting can affect comparisons."],
		openQuestions: ["Are both estimates for the same ages and places?", "Who was able to respond in each survey's interview mode?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["Recruitment, population coverage, and weighting can affect comparisons."],
		editorSummary: "The same functional questions can yield different estimates across survey designs.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Are both estimates for the same ages and places?",
		uncertainty: "The difference cannot be attributed to any one design feature without further analysis.",
		sources: [
			reference("Disability Datasets", "Centers for Disease Control and Prevention", "https://www.cdc.gov/dhds/datasets/index.html", "Compares sampling, modes, coverage, and question sets across U.S. disability surveys."),
			reference("Methods for the Disability and Health Data System", "Centers for Disease Control and Prevention", "https://www.cdc.gov/dhds/methods/", "Explains BRFSS survey design, weights, population coverage, and disability estimates.")
		]
	}),
	disabilityEntry({
		slug: "does-the-acs-ask-every-age-group-all-six-disability-questions",
		title: "Does the American Community Survey ask every age group all six disability questions?",
		bottomLine: "No. In ACS disability statistics, hearing and vision are covered for all ages. The cognitive, mobility, and self-care questions apply from age five, and the independent-living question applies from age 15. Use the age groups listed for each measure when comparing estimates.",
		stableCore: ["The questions used in ACS disability estimates vary by age.", "A difficulty not asked in an age group is not a reported absence of that difficulty."],
		openQuestions: ["Which ages are included in this measure?", "Does the comparison use the same questions at both ages?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["A difficulty not asked in an age group is not a reported absence of that difficulty."],
		editorSummary: "The questions used in ACS disability estimates vary by age.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Which ages are included in this measure?",
		uncertainty: "This answer refers to the ACS, not all surveys that use similar questions.",
		sources: [
			reference("American Community Survey Subject Definitions: Disability Status", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/acs/tech_docs/subject_definitions/2021_ACSSubjectDefinitions.pdf#page=63", "Documents differing age coverage for categories of functional difficulty."),
			reference("Disability Datasets", "Centers for Disease Control and Prevention", "https://www.cdc.gov/dhds/datasets/index.html", "Compares sampling, modes, coverage, and question sets across U.S. disability surveys.")
		]
	}),
	disabilityEntry({
		slug: "can-you-add-disability-type-percentages-to-get-the-any-disability-percent",
		title: "Can you add disability-type percentages to get the 'any disability' percentage?",
		bottomLine: "No. A person can report more than one difficulty and appear in several type-specific rows. The 'any disability' estimate counts each qualifying person once. If 12 people report mobility difficulty and 8 report hearing difficulty, adding the rows counts 20 reports, but there may be fewer than 20 people.",
		stableCore: ["Type-specific groups can overlap.", "An any-disability measure counts distinct people who meet its criteria."],
		openQuestions: ["Do the percentages use the same age and population denominators?", "Is an unduplicated total available?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["An any-disability measure counts distinct people who meet its criteria."],
		editorSummary: "Type-specific groups can overlap. An any-disability measure counts distinct people who meet its criteria.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Do the percentages use the same age and population denominators?",
		uncertainty: "How much the types overlap varies by group and survey.",
		sources: [
			reference("Disability and Health Data System Frequently Asked Questions", "Centers for Disease Control and Prevention", "https://www.cdc.gov/dhds/faq/index.html", "Documents overlapping disability groups and the unduplicated any-disability estimate."),
			reference("How Disability Data Are Collected from the American Community Survey", "U.S. Census Bureau", "https://www.census.gov/topics/health/disability/guidance/data-collection-acs.html", "Describes six functional difficulty questions and the ACS disability definition.")
		]
	}),
	disabilityEntry({
		slug: "why-does-changing-the-severity-cutoff-change-a-disability-estimate",
		title: "Why does changing the severity cutoff change a disability estimate?",
		bottomLine: "A survey can record several degrees of difficulty. The Washington Group's standard Short Set analysis counts someone if at least one of the six domains is rated at a lot of difficulty or cannot do at all. A measure that also includes some difficulty generally counts more people. Both should identify the cutoff used.",
		stableCore: ["Severity categories are recorded before they are grouped for reporting.", "Different cutoffs can produce different estimates from the same responses."],
		openQuestions: ["Which response qualifies for the reported total?", "Does the total require difficulty in one or several domains?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["Different cutoffs can produce different estimates from the same responses."],
		editorSummary: "Severity categories are recorded before they are grouped for reporting.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Which response qualifies for the reported total?",
		uncertainty: "The recommended cutoff applies to the specified Washington Group analysis, not to disability definitions for other purposes.",
		sources: [
			reference("Short Set: Frequently Asked Questions", "Washington Group on Disability Statistics", "https://www.washingtongroup-disability.com/resources/frequently-asked-questions/short-set/", "Explains functional domains, purposes, limitations, and the recommended severity threshold."),
			reference("Conceptual Framework", "Washington Group on Disability Statistics", "https://www.washingtongroup-disability.com/about/conceptual-framework/", "Describes functional-difficulty scales and different cutoffs for reported prevalence.")
		]
	}),
	disabilityEntry({
		slug: "do-vision-difficulty-survey-questions-count-everyone-who-wears-glasses",
		title: "Do vision difficulty survey questions count everyone who wears glasses?",
		bottomLine: "No. The ACS vision item asks about blindness or serious difficulty seeing even when wearing glasses. The Washington Group item likewise asks about difficulty with glasses for a person who wears them. Wearing glasses alone does not say how much difficulty the person still has.",
		stableCore: ["Some vision items ask about difficulty with a normally used aid.", "An aid's use alone does not determine the vision-difficulty response."],
		openQuestions: ["Does the item refer to vision with glasses or without glasses?", "What level of residual difficulty is counted in the published measure?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["An aid's use alone does not determine the vision-difficulty response."],
		editorSummary: "Some vision items ask about difficulty with a normally used aid.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Does the item refer to vision with glasses or without glasses?",
		uncertainty: "The result depends on question wording and on whether the person has and uses glasses.",
		sources: [
			reference("How Disability Data Are Collected from the American Community Survey", "U.S. Census Bureau", "https://www.census.gov/topics/health/disability/guidance/data-collection-acs.html", "Describes six functional difficulty questions and the ACS disability definition."),
			reference("Short Set on Functioning: Question Specifications", "Washington Group on Disability Statistics", "https://www.washingtongroup-disability.com/fileadmin/uploads/wg/Documents/Events/17/WG-Document-4-The-Washington-Group-Short-Set-on-Functioning-Question-Specifications.pdf#page=3", "Explains how to interpret responses with glasses or hearing aids.")
		]
	}),
	disabilityEntry({
		slug: "are-disability-survey-answers-always-reported-by-the-person-they-describe",
		title: "Are disability survey answers always reported by the person they describe?",
		bottomLine: "No. In some surveys a household member or another proxy can answer for someone else. Other survey designs prefer a direct answer, with a proxy allowed when a person cannot participate. Documentation matters because a proxy may know some difficulties better than others.",
		stableCore: ["Proxy reporting and direct self-report are different interview approaches.", "Whether a proxy is used depends on the survey design and interview circumstances."],
		openQuestions: ["Who was allowed to respond for whom?", "Were interview accommodations available before using a proxy?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["Whether a proxy is used depends on the survey design and interview circumstances."],
		editorSummary: "Proxy reporting and direct self-report are different interview approaches.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Who was allowed to respond for whom?",
		uncertainty: "The direction and size of any difference cannot be assumed for every question.",
		sources: [
			reference("Most Commonly Asked Questions", "Washington Group on Disability Statistics", "https://www.washingtongroup-disability.com/resources/frequently-asked-questions/most-commonly-asked-questions/", "Explains when proxy reporting may be used and when direct response is preferable."),
			reference("Short Set on Functioning: Enhanced", "Washington Group on Disability Statistics", "https://www.washingtongroup-disability.com/question-sets/wg-short-set-on-functioning-enhanced-wg-ss-enhanced/", "Documents use of direct interview responses where possible and specific proxy exceptions.")
		]
	}),
	disabilityEntry({
		slug: "why-do-child-functioning-surveys-use-different-questions-at-different-ages",
		title: "Why do child functioning surveys use different questions at different ages?",
		bottomLine: "Activities expected of a preschooler differ from those expected of a school-age child. The UNICEF and Washington Group Child Functioning Module uses separate questionnaires for ages 2 to 4 and 5 to 17. For example, the older group's module covers skills and activities such as learning and making friends.",
		stableCore: ["Age-specific questions reflect different developmental expectations.", "The two questionnaires cover overlapping but not identical areas of functioning."],
		openQuestions: ["Which questionnaire and age range produced the estimate?", "Are both groups being compared on the same reported activity?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["The two questionnaires cover overlapping but not identical areas of functioning."],
		editorSummary: "Age-specific questions reflect different developmental expectations.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Which questionnaire and age range produced the estimate?",
		uncertainty: "An estimate for one age group may use activities that were not asked of the other.",
		sources: [
			reference("Module on Child Functioning: Questionnaires", "UNICEF and Washington Group on Disability Statistics", "https://data.unicef.org/resources/module-child-functioning/", "Describes age-specific instruments for children aged 2 to 17."),
			reference("Module on Child Functioning: Manual for Interviewers", "UNICEF and Washington Group on Disability Statistics", "https://data.unicef.org/wp-content/uploads/2025/07/CFM_Manual-for-interviewers-ENGLISH-July-2025.pdf#page=5", "Lists the two age-specific questionnaires and notes the role of the primary caregiver.")
		]
	}),
	disabilityEntry({
		slug: "is-an-acs-functional-disability-estimate-the-same-as-veterans-service-connected-disability",
		title: "Is an ACS functional disability estimate the same as veterans' service-connected disability?",
		bottomLine: "No. The ACS functional measure comes from questions about day-to-day activities. The separate service-connected disability item asks veterans about their reported rating or status. A veteran may be counted in one measure, both, or neither. The two totals answer different questions.",
		stableCore: ["The ACS asks about service-connected disability separately from functional difficulties.", "Functional survey responses do not establish whether a condition is connected to service."],
		openQuestions: ["Which question produced the statistic?", "Does the table cross-tabulate the two measures for the same veterans?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["Functional survey responses do not establish whether a condition is connected to service."],
		editorSummary: "The ACS asks about service-connected disability separately from functional difficulties.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Which question produced the statistic?",
		uncertainty: "This distinction concerns survey reporting and does not determine eligibility.",
		sources: [
			reference("Trends in Veterans Disability Status and Service-Connected Disability: 2008–2022", "U.S. Census Bureau", "https://www2.census.gov/library/publications/2024/demo/acs-58.pdf", "Separately tabulates ACS functional disability and reported service-connected disability."),
			reference("How Disability Data Are Collected from the American Community Survey", "U.S. Census Bureau", "https://www.census.gov/topics/health/disability/guidance/data-collection-acs.html", "Describes six functional difficulty questions and the ACS disability definition.")
		]
	}),
	disabilityEntry({
		slug: "does-the-standard-labor-survey-disability-measure-capture-every-work-limiting-condition",
		title: "Does the standard labor survey disability measure capture every work-limiting condition?",
		bottomLine: "No. The U.S. Current Population Survey's standard disability measure uses six functional difficulty questions. A separate supplement asks whether a health condition or difficulty limits work. These groups overlap, but a person can report a work limitation without meeting the standard six-question definition.",
		stableCore: ["Functional survey disability and work limitation are different measures.", "Employment is an outcome that can be tabulated alongside either measure."],
		openQuestions: ["Which variable did the table use to define the reporting group?", "Was the measure collected in the monthly survey or a supplement?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["Employment is an outcome that can be tabulated alongside either measure."],
		editorSummary: "Functional survey disability and work limitation are different measures.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Which variable did the table use to define the reporting group?",
		uncertainty: "The groups depend on survey definitions and are not determinations of work capacity for individuals.",
		sources: [
			reference("People with a Disability: Labor Force Characteristics", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/news.release/disabl.htm", "Describes disability status and labor-force classifications in the Current Population Survey."),
			reference("People with Health Conditions or Difficulties that Limit Work", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/news.release/dissup.htm", "Separately measures work limitations and standard survey disability status.")
		]
	}),
	disabilityEntry({
		slug: "is-a-neighborhood-disability-map-always-a-direct-count-of-residents",
		title: "Is a neighborhood disability map always a direct count of residents?",
		bottomLine: "No. Some maps use a statistical model to estimate local prevalence from surveys and population data. CDC's PLACES program uses this approach for small areas, including census tracts. A modeled percentage can help describe places without a large direct survey sample, but it carries uncertainty and does not identify individual residents.",
		stableCore: ["Small-area models combine survey relationships with local population information.", "A modeled percentage is different from a tally of surveyed local residents."],
		openQuestions: ["Does the map describe direct responses or modeled estimates?", "Which survey year, population inputs, and interval does it use?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["A modeled percentage is different from a tally of surveyed local residents."],
		editorSummary: "Small-area models combine survey relationships with local population information.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Does the map describe direct responses or modeled estimates?",
		uncertainty: "Small-area estimates depend on the model and available inputs.",
		sources: [
			reference("PLACES Methodology", "Centers for Disease Control and Prevention", "https://www.cdc.gov/places/methodology/index.html", "Explains how survey and population inputs produce modeled small-area estimates."),
			reference("PLACES Frequently Asked Questions", "Centers for Disease Control and Prevention", "https://www.cdc.gov/places/faqs/", "Describes interpretation of model-based estimates and geographic data.")
		]
	}),
	disabilityEntry({
		slug: "can-acs-disability-estimates-before-and-after-2008-be-compared-directly",
		title: "Can ACS disability estimates before and after 2008 be compared directly?",
		bottomLine: "No. The Census Bureau changed the disability questions in the 2008 American Community Survey and advises against comparing those estimates directly with 2007 or earlier figures. A jump across that boundary could be due to the way disability was measured.",
		stableCore: ["The ACS introduced a revised disability question set in 2008.", "A change in the questionnaire can break a statistical time series."],
		openQuestions: ["Does the chart cross the 2008 questionnaire change?", "Is there a documented comparison using the same questions?"],
		whatWouldChangeMinds: ["Compare the population, item wording, response cutoff, and analysis method for the estimate."],
		misconceptions: ["A change in the questionnaire can break a statistical time series."],
		editorSummary: "The ACS introduced a revised disability question set in 2008.",
		population: "Respondents and represented populations in cited U.S. surveys and Washington Group instruments.",
		scope: "Does the chart cross the 2008 questionnaire change?",
		uncertainty: "The ACS guidance applies to the series on either side of that change.",
		sources: [
			reference("Comparing 2008 American Community Survey Data", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/acs/guidance/comparing-acs-data/2008.html", "Documents the break in comparability of disability estimates at the 2008 questionnaire change."),
			reference("How Disability Data Are Collected from the American Community Survey", "U.S. Census Bureau", "https://www.census.gov/topics/health/disability/guidance/data-collection-acs.html", "Describes six functional difficulty questions and the ACS disability definition.")
		]
	})
];
