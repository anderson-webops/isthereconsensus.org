import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:16:00.000Z";
const topicSlug = "science-communication";

export const pollingMethodsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-polls-overall-margin-of-error-also-apply-to-its-smallest-groups",
		title: "Does a poll’s overall margin of error also apply to its smallest groups?",
		bottomLine: "Usually no. A subgroup uses only part of the full sample, and its estimate is often less precise. For a subgroup result, look for the margin or interval calculated for that group rather than borrowing the overall figure.",
		stableCore: [
			"The relevant number of observations is how many people contributed to the subgroup estimate.",
			"Weighting and the survey design can affect precision even when two groups have the same number of respondents."
		],
		openQuestions: [
			"How many respondents were in the group after any screening?",
			"Does the reported uncertainty account for the design and weighting of that group?"
		],
		whatWouldChangeMinds: ["Use the subgroup's own standard error or uncertainty interval from the study methodology."],
		misconceptions: ["A large national sample does not guarantee precise numbers for every age or regional subgroup."],
		editorSummary: "Subgroup estimates generally require subgroup-specific measures of precision.",
		population: "Public opinion surveys reporting overall and subgroup results.",
		scope: "Distinguish overall sampling precision from precision within population subsets.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "Actual precision depends on sample allocation, weights and what share of respondents gave the answer.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Understanding the Margin of Error in Election Polls", "Pew Research Center", 2016, "https://www.pewresearch.org/short-reads/2016/09/08/understanding-the-margin-of-error-in-election-polls/", "", "Explains why the margins of error of subgroups can be larger than the full-sample margin.", "technical_reference", "supports", checkedAt),
			researchSource("Margin of Sampling Error", "American Association for Public Opinion Research", undefined, "https://aapor.org/wp-content/uploads/2023/01/Margin-of-Sampling-Error-508.pdf", "", "Describes how sample size and design affect sampling precision.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-polls-margin-of-sampling-error-cover-every-way-the-result-can-be-wrong",
		title: "Does a poll’s margin of sampling error cover every way the result can be wrong?",
		bottomLine: "No. It describes uncertainty from observing a sample instead of everyone, under the stated design. It does not automatically include bias from who answered, how the question was phrased or who was left out of the sample frame.",
		stableCore: [
			"Some non-sampling problems can persist even in a very large survey.",
			"A poll can present a small sampling margin while other sources of uncertainty remain important."
		],
		openQuestions: [
			"What sample design and weighting are reflected in the interval?",
			"Could the contact methods, population coverage or questionnaire affect the estimate?"
		],
		whatWouldChangeMinds: ["Read the methodology and compare results from designs with different potential sources of error."],
		misconceptions: ["A narrow sampling interval does not certify that a poll has little total error."],
		editorSummary: "Sampling uncertainty is only one component of survey error.",
		population: "Probability-sample public opinion estimates with reported sampling margins.",
		scope: "Separate uncertainty due to sampled cases from other limitations.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "Non-sampling error is often harder to quantify than sampling variability.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Margin of Sampling Error", "American Association for Public Opinion Research", undefined, "https://aapor.org/wp-content/uploads/2023/01/Margin-of-Sampling-Error-508.pdf", "", "Explains what the margin of sampling error does and does not account for.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding the Margin of Error in Election Polls", "Pew Research Center", 2016, "https://www.pewresearch.org/short-reads/2016/09/08/understanding-the-margin-of-error-in-election-polls/", "", "Discusses coverage, measurement and turnout-model errors alongside sampling precision.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-all-online-polls-opt-in-nonprobability-polls",
		title: "Are all online polls opt-in nonprobability polls?",
		bottomLine: "No. Online describes how people answer. A survey can randomly select households for invitations and collect answers on a website. An open opt-in poll recruits people differently even if its questionnaire looks similar.",
		stableCore: [
			"Recruitment and response mode are separate design choices.",
			"An uncertainty interval for an opt-in sample may depend on modeling assumptions rather than known chances of selection."
		],
		openQuestions: [
			"Who could receive an invitation, and how were they selected?",
			"Were people recruited by probability sampling or by opting in to a panel or open link?"
		],
		whatWouldChangeMinds: ["Check recruitment and weighting documentation before interpreting the poll's population estimates or interval."],
		misconceptions: ["A website questionnaire does not tell you how the sample was recruited."],
		editorSummary: "Survey mode does not determine whether recruitment is probability-based.",
		population: "Online public opinion surveys with different recruitment designs.",
		scope: "Distinguish selection probability from the method used to record answers.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "A probability recruitment design does not eliminate nonresponse or coverage concerns.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Sampling Methods for Political Polling", "American Association for Public Opinion Research", undefined, "https://aapor.org/wp-content/uploads/2022/12/Sampling-Methods-for-Political-Polling-508.pdf", "", "Explains probability and nonprobability sample selection in public opinion polls.", "technical_reference", "supports", checkedAt),
			researchSource("How Do Americans Take Our Surveys?", "Pew Research Center", 2024, "https://www.pewresearch.org/short-reads/2024/06/26/how-do-people-in-the-us-take-pew-research-center-surveys-anyway/", "", "Describes survey participants recruited for a probability-based panel who can answer online.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-weighting-a-poll-to-match-demographics-remove-all-selection-bias",
		title: "Does weighting a poll to match demographics remove all selection bias?",
		bottomLine: "No. Weighting can make the sample match known totals for characteristics such as age. Bias can remain if respondents within those groups differ from people who did not answer in ways related to the question.",
		stableCore: [
			"Weighting gives some responses more influence than others, rather than collecting new responses from missing people.",
			"Unequal weights can change statistical precision. Better alignment on measured variables is not proof of alignment on unmeasured ones."
		],
		openQuestions: [
			"Which population benchmarks and variables did the pollster use?",
			"Could people with different views be missing even within the same weighting categories?"
		],
		whatWouldChangeMinds: ["Compare against credible benchmarks and evaluate how estimates vary with plausible alternatives to the weighting model."],
		misconceptions: ["A demographic match does not establish that all opinions are represented in the correct proportions."],
		editorSummary: "Weights address measured differences but can leave unmeasured selection differences.",
		population: "Public opinion estimates that use demographic and other survey weights.",
		scope: "Explain the capability and limits of adjustment.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "Results depend on benchmarks and on how well weighting variables relate to both response and the topic.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Understanding a Credibility Interval and How It Differs From the Margin of Sampling Error", "American Association for Public Opinion Research", undefined, "https://aapor.org/statements/understanding-a-credibility-interval-and-how-it-differs-from-the-margin-of-sampling-error-in-a-public-opinion-poll/", "", "Discusses adjustment for nonparticipation and the uncertainty that remains after weighting.", "technical_reference", "supports", checkedAt),
			researchSource("Understand Transparency in Polling", "Roper Center for Public Opinion Research", undefined, "https://ropercenter.cornell.edu/polling-and-public-opinion/understand-transparency-polling", "", "Explains why recruitment, weighting variables and their disclosure affect interpretation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-same-question-get-different-answers-by-phone-and-online",
		title: "Can the same question get different answers by phone and online?",
		bottomLine: "Yes. People may answer differently when speaking to an interviewer than when filling in a survey privately. The way choices are heard or seen can also change responses.",
		stableCore: [
			"A difference between two unrelated phone and web polls could instead come from the people they recruited, the dates or the questionnaire.",
			"Randomly assigning similar participants to the two formats helps isolate the effect of how the question is asked."
		],
		openQuestions: [
			"Were people randomly assigned to the response formats?",
			"Were the wording and response choices presented comparably?"
		],
		whatWouldChangeMinds: ["Compare a controlled mode experiment before attributing a difference in ordinary polls to the format alone."],
		misconceptions: ["A phone-to-web change can shift estimates without a real change in opinion."],
		editorSummary: "The interview format can affect answers independently of who was recruited.",
		population: "Public opinion items asked by a live interviewer or in a self-administered online survey.",
		scope: "Distinguish mode effects from sample, time and wording differences.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "The size and direction of the effect depend on the item and survey context.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Phone vs. Online Surveys: Why Do Respondents’ Answers Sometimes Differ?", "Pew Research Center", 2019, "https://www.pewresearch.org/short-reads/2019/02/07/phone-vs-online-surveys-why-do-respondents-answers-sometimes-differ-by-mode/", "", "Explains how interviewer presence and response format can change some answers.", "technical_reference", "supports", checkedAt),
			researchSource("Comparing Survey Results From Telephone and Web Surveys", "Pew Research Center", 2017, "https://assets.pewresearch.org/wp-content/uploads/sites/12/2017/03/30145921/Mode-Study-3-31-2017-FINAL.pdf", "", "Describes a randomized comparison designed to isolate phone versus web effects.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-choosing-an-issue-from-a-list-mean-voters-would-have-named-it-unprompted",
		title: "Does choosing an issue from a list mean voters would have named it unprompted?",
		bottomLine: "No. A list asks which offered option a respondent chooses. An open question asks what they can name on their own. The two formats can produce different rankings because the list changes which options are easy to consider.",
		stableCore: [
			"Omitting plausible options or changing their order can affect which one is selected.",
			"Open answers still need coding to turn people's words into comparable categories."
		],
		openQuestions: [
			"Were people given options, and exactly which ones?",
			"If replies were open-ended, how were the categories assigned?"
		],
		whatWouldChangeMinds: ["Compare results from randomly assigned open and closed versions of the same question."],
		misconceptions: ["A top choice from a fixed list is not necessarily the first issue people would mention on their own."],
		editorSummary: "Prompted choice and spontaneous recall measure different responses.",
		population: "Public opinion priority questions asked in open and closed formats.",
		scope: "Distinguish offered response choices from unprompted answers.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "Results depend on question wording, list content and how open responses are coded.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Writing Survey Questions", "Pew Research Center", undefined, "https://www.pewresearch.org/writing-survey-questions/", "", "Compares open and closed questions and discusses how answer choices and order affect responses.", "technical_reference", "supports", checkedAt),
			researchSource("Questionnaire Design and Translation", "Pew Research Center", undefined, "https://www.pewresearch.org/questionnaire-design-and-translation/", "", "Describes questionnaire design choices affecting comparisons.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-registered-voter-and-likely-voter-polls-measuring-the-same-group",
		title: "Are registered-voter and likely-voter polls measuring the same group?",
		bottomLine: "Not necessarily. A registered-voter estimate covers people classified as registered. A likely-voter estimate applies a model or set of rules to put more emphasis on people expected to vote, or includes only those who meet the survey's cutoff.",
		stableCore: [
			"Two pollsters can use different turnout assumptions on similar interviews and produce different likely-voter estimates.",
			"A turnout model does not observe what every person will do on election day."
		],
		openQuestions: [
			"Does the study label the result adults, registered voters or likely voters?",
			"How did the pollster model likely turnout?"
		],
		whatWouldChangeMinds: ["Compare both estimates from the same interviews and check how respondents were included or weighted."],
		misconceptions: ["A likely-voter figure is not simply a registered-voter figure with a different label."],
		editorSummary: "Likely-voter estimates use an additional turnout assumption to describe a narrower target.",
		population: "U.S. pre-election polls reporting different electorate populations.",
		scope: "Distinguish registration status from a modeled likelihood of turning out.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "The performance of a turnout model can change across elections and populations.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Can Likely U.S. Voter Models Be Improved? Measuring the Likelihood to Vote", "Pew Research Center", 2016, "https://www.pewresearch.org/methods/2016/01/07/measuring-the-likelihood-to-vote/", "", "Describes threshold-based and probabilistic approaches to likely-voter estimates.", "technical_reference", "supports", checkedAt),
			researchSource("Understand Transparency in Polling", "Roper Center for Public Opinion Research", undefined, "https://ropercenter.cornell.edu/polling-and-public-opinion/understand-transparency-polling", "", "Shows how target population and turnout modeling influence published results.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-polls-publication-date-tell-you-when-people-were-interviewed",
		title: "Does a poll’s publication date tell you when people were interviewed?",
		bottomLine: "No. The publication date tells you when the results were released. Field dates tell you when responses were collected. A poll released after an event can contain mostly interviews from before it.",
		stableCore: [
			"A result can combine responses from several days, so even the last field date does not describe every interview.",
			"Consecutive releases from a rolling tracker can include overlapping stretches of interviews."
		],
		openQuestions: [
			"When did interviewing begin and end?",
			"How much of the field period occurred before the event being discussed?"
		],
		whatWouldChangeMinds: ["Use interview dates and, if available, sample splits by day to interpret timing."],
		misconceptions: ["The latest release is not always the freshest set of interviews."],
		editorSummary: "Field dates, rather than release dates, locate survey responses in time.",
		population: "Public opinion polls with known collection windows.",
		scope: "Distinguish fieldwork timing from reporting and publication.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "Without dates for individual responses, the distribution of interviews within the field period may remain unknown.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Sources of Variation in Published Election Polling: A Primer", "American Association for Public Opinion Research", undefined, "https://aapor.org/wp-content/uploads/2022/12/Election-Polling-AAPOR-2015-primary_cz120215-FINAL-1.pdf", "", "Explains field-period differences and recurring interview windows in tracking polls.", "technical_reference", "supports", checkedAt),
			researchSource("Polling Accuracy", "American Association for Public Opinion Research", undefined, "https://aapor.org/polling-accuracy/", "", "Separates polling snapshots from prediction and discusses how to interpret published polls.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-polling-average-still-be-biased-if-many-polls-agree",
		title: "Can a polling average still be biased if many polls agree?",
		bottomLine: "Yes. Combining surveys can reduce some random variation, but a shared source of error can affect them in the same direction. Polls might miss similar people, use similar adjustment methods or make similar assumptions about turnout.",
		stableCore: [
			"Poll results can also differ in field dates and target populations. Averages depend on which polls are included and how they are weighted.",
			"Historical comparisons with a relevant outcome can help identify systematic error, but one election does not settle the accuracy of all future polls."
		],
		openQuestions: [
			"Do the included polls use genuinely different recruitment and weighting approaches?",
			"Does the average separate likely-voter, registered-voter and adult samples?"
		],
		whatWouldChangeMinds: ["Check the aggregation rules and compare its historical errors with those of the contributing polls."],
		misconceptions: ["Agreement among surveys is not proof that their errors are independent."],
		editorSummary: "Aggregation can reduce random variation while retaining shared bias.",
		population: "Aggregates of public opinion or pre-election polls.",
		scope: "Distinguish precision from accuracy when surveys share design limitations.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "Shared errors and dependence among results are often difficult to estimate in real time.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("Polling Accuracy", "American Association for Public Opinion Research", undefined, "https://aapor.org/polling-accuracy/", "", "Describes polling averages and discusses sources of polling error across election cycles.", "technical_reference", "supports", checkedAt),
			researchSource("Sources of Variation in Published Election Polling: A Primer", "American Association for Public Opinion Research", undefined, "https://aapor.org/wp-content/uploads/2022/12/Election-Polling-AAPOR-2015-primary_cz120215-FINAL-1.pdf", "", "Documents common and differing field procedures, sampling and weighting choices among pollsters.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-change-between-two-polls-show-which-people-changed-their-minds",
		title: "Does a change between two polls show which people changed their minds?",
		bottomLine: "No. Separate polls can estimate how an opinion changed across a group without interviewing the same individuals. To observe which respondents changed their answers, researchers need repeated responses from those same people.",
		stableCore: [
			"A panel can track individuals and show changes in opposite directions that cancel out in the overall percentage.",
			"A panel has additional considerations: some people may stop responding, and repeated questions can potentially affect responses."
		],
		openQuestions: [
			"Were the respondents linked across the two interviews or independently sampled?",
			"How did researchers handle people who did not take part in both waves?"
		],
		whatWouldChangeMinds: ["Compare responses for the same sampled participants and assess whether changes in participation could affect the result."],
		misconceptions: ["Stable overall support can coexist with some people switching in both directions."],
		editorSummary: "Individual change and change in the population average require different evidence.",
		population: "Repeated public opinion measurements from cross-sectional samples or linked panels.",
		scope: "Distinguish change in a group's estimated share from observed transitions by individuals.",
		excludedEvidence: ["Exclude inferring a current election result or political preference from a general survey-method explanation."],
		uncertainty: "Panel attrition, inconsistent responses and conditioning can affect interpretation.",
		searchDatabases: ["Survey-method research, professional polling standards and public opinion study documentation"],
		sources: [
			researchSource("How Do Americans Take Our Surveys?", "Pew Research Center", 2024, "https://www.pewresearch.org/short-reads/2024/06/26/how-do-people-in-the-us-take-pew-research-center-surveys-anyway/", "", "Explains how reinterviewing a panel makes it possible to study changes for the same people.", "technical_reference", "supports", checkedAt),
			researchSource("Measuring the Risks of Panel Conditioning in Survey Research", "Pew Research Center", 2021, "https://www.pewresearch.org/methods/2021/06/09/measuring-the-risks-of-panel-conditioning-in-survey-research/", "", "Evaluates the possibility that repeated survey participation itself can affect responses.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
