import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:01:19.000Z";
const topicSlug = "consensus-foundations";

export const trialMethodsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-can-extreme-measurements-look-more-ordinary-when-repeated",
		title: "Why can extreme measurements look more ordinary when repeated?",
		bottomLine: "An unusually high or low reading can partly reflect a temporary fluctuation. People picked because of an extreme first reading tend to have less extreme readings the next time, even without an intervention. This pattern is called regression to the mean.",
		stableCore: [
			"If a school picks students after an unusually poor practice test, some may score closer to their usual level on the next one. The result is a tendency for the selected group, not a prediction for each student.",
			"To learn whether a tutoring program helps, compare the selected students with a group chosen by the same rule that does not receive the program. A before-and-after change alone cannot separate the effect of tutoring from ordinary fluctuation."
		],
		openQuestions: [
			"How much does using several starting measurements reduce the apparent improvement?",
			"Do the comparison groups face similar changes between the first and second measurements?"
		],
		whatWouldChangeMinds: ["A controlled comparison that selects both groups in the same way and measures them on the same schedule."],
		misconceptions: ["An extreme follow-up result can occur, too. Regression to the mean describes a group average, not a rule that every reading moves toward the center."],
		editorSummary: "Selecting unusually high or low scores can create an apparent change even when the underlying average stays the same.",
		population: "Groups selected for an unusually high or low measurement, with a second measurement of the same outcome.",
		scope: "Separate ordinary variation in repeated measurements from a change caused by a program or treatment.",
		excludedEvidence: ["Exclude unselected groups when illustrating the effect of selecting extreme starting values."],
		uncertainty: "The amount of apparent change depends on how variable the outcome is and how strongly the measurements are related.",
		searchDatabases: [
			"Publisher and methods guidance",
			"Crossref publication and update records",
			"PubMed linked corrections"
		],
		sources: [
			researchSource(
				"Statistic Notes: Regression towards the mean",
				"BMJ",
				1994,
				"https://doi.org/10.1136/bmj.308.6942.1499",
				"10.1136/bmj.308.6942.1499",
				"Explains why a group selected for extreme scores tends to have less extreme scores when measured again.",
				"technical_reference",
				"supports",
				checkedAt
			),
			{
				...researchSource(
					"Regression to the mean: what it is and how to deal with it",
					"International Journal of Epidemiology",
					2005,
					"https://doi.org/10.1093/ije/dyh299",
					"10.1093/ije/dyh299",
					"The article explains the effect of selecting extreme values. A 2015 correction changes its formula and numerical example; neither is used here.",
					"technical_reference",
					"supports",
					checkedAt
				),
				citationStatus: "corrected",
				statusSources: ["https://doi.org/10.1093/ije/dyh299", "https://doi.org/10.1093/ije/dyv161", "https://pubmed.ncbi.nlm.nih.gov/26270438/"]
			}
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-trials-that-randomize-schools-have-to-account-for-schools-in-the-analysis",
		title: "Why do trials that randomize schools have to account for schools in the analysis?",
		bottomLine: "When a trial assigns whole schools to a program, students in the same school share teachers, routines and other conditions. Counting those students as if they were all assigned independently can make the result look more precise than it is.",
		stableCore: [
			"A cluster trial assigns groups such as schools, clinics or neighborhoods. Researchers may measure outcomes for each person, but the analysis still needs to account for which people share a cluster.",
			"One option is to compare summaries for each cluster. Another is to analyze individual outcomes with a method that accounts for similarities within clusters. Either approach depends on how the study was designed and how many groups it assigned."
		],
		openQuestions: [
			"How similar were outcomes among people in the same cluster?",
			"Does the result change if the analysis accounts for differences in the size of the schools?"
		],
		whatWouldChangeMinds: ["An analysis that reports the number of assigned clusters and checks how the result changes under appropriate ways of accounting for them."],
		misconceptions: ["Measuring hundreds of students does not turn a trial that assigned six schools into a trial with hundreds of independent assignments."],
		editorSummary: "The number of schools assigned and the similarity of students within each school both affect the precision of the result.",
		population: "Experiments assigning intact groups and measuring individual or group outcomes.",
		scope: "Assess how group assignment and within-group similarity affect the analysis and the uncertainty around estimates.",
		excludedEvidence: ["Exclude trials that independently assign each person within each school when discussing assignment by school."],
		uncertainty: "Few clusters and uneven group sizes can make estimates less precise or more sensitive to the analysis method.",
		searchDatabases: [
			"Publisher and methods guidance",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"Consort 2010 statement: extension to cluster randomised trials",
				"BMJ",
				2012,
				"https://www.bmj.com/content/345/bmj.e5661",
				"10.1136/bmj.e5661",
				"The reporting extension asks trials to describe the level of assignment, the number of clusters and how clustering was handled.",
				"guideline",
				"supports",
				checkedAt
			),
			researchSource(
				"Chapter 23: Including variants on randomized trials",
				"Cochrane Handbook for Systematic Reviews of Interventions",
				undefined,
				"https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-23",
				"",
				"The handbook explains why ignoring clustering can produce intervals that are too narrow and describes analyses at the cluster and individual levels.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-missing-follow-up-results-bias-a-randomized-trial",
		title: "Can missing follow-up results bias a randomized trial?",
		bottomLine: "Yes. If people with poorer outcomes are less likely to be measured at follow-up, the participants who remain can make an intervention look more successful than it was. Random assignment does not eliminate this problem after the trial begins.",
		stableCore: [
			"Missing results matter most when the chance of being measured is related to the outcome. Equal dropout percentages in two groups can still hide different reasons for leaving.",
			"Researchers can check how the result changes under different plausible assumptions about the missing outcomes. That shows how much the conclusion depends on assumptions, but cannot reveal the actual missing results."
		],
		openQuestions: [
			"Why did people miss follow-up, and did the reasons differ by group?",
			"How different would the unmeasured outcomes need to be to change the conclusion?"
		],
		whatWouldChangeMinds: ["Better follow-up or a sensitivity analysis showing that plausible missing outcomes would not reverse the result."],
		misconceptions: ["There is no universal dropout percentage below which every trial is safe from this bias."],
		editorSummary: "The reasons for missing follow-up can matter as much as the number of people who missed it.",
		population: "Randomized trials with missing measurements of an outcome after participants are assigned.",
		scope: "Assess whether missing outcomes could change an estimate or its interpretation; distinguish bias from lower precision.",
		excludedEvidence: ["Exclude missing baseline information when it has no bearing on which outcomes are observed."],
		uncertainty: "The link between unmeasured outcomes and the reason they are missing often cannot be tested directly.",
		searchDatabases: [
			"Publisher and methods guidance",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"The Prevention and Treatment of Missing Data in Clinical Trials",
				"National Academies Press",
				2010,
				"https://www.nationalacademies.org/publications/12955",
				"10.17226/12955",
				"The report recommends preventing missing outcomes and examining whether conclusions depend on assumptions about what went unmeasured.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Chapter 8: Assessing risk of bias in a randomized trial",
				"Cochrane Handbook for Systematic Reviews of Interventions",
				2024,
				"https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-08",
				"",
				"The handbook asks whether an outcome's true value may have influenced whether it was measured, not simply how many values are missing.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-trials-compare-people-in-the-groups-they-were-assigned",
		title: "Why do trials compare people in the groups they were assigned?",
		bottomLine: "Keeping people in their assigned groups helps preserve the fair comparison created by randomization. If some people stop or switch, the result still addresses what happened when people were assigned to each option, rather than what would happen if everyone followed it exactly.",
		stableCore: [
			"An intention-to-treat analysis compares people according to how they were assigned. Comparing only those who stuck with the program can mix its effect with differences between people who could or chose to keep going and those who did not.",
			"The effect of following a program is a separate question and can be useful. Answering it credibly requires more than dropping people who did not follow their assignment. Missing measurements can also limit an analysis by assigned group."
		],
		openQuestions: [
			"How much did participants switch or stop, and what reasons did they report?",
			"Does a prespecified analysis of adherence tell a different story under credible assumptions?"
		],
		whatWouldChangeMinds: ["Reports that distinguish the effect of assignment from the effect of adherence and show who contributed to each estimate."],
		misconceptions: ["The phrase 'intention to treat' does not guarantee that every assigned participant had a measured result."],
		editorSummary: "Comparing people by their original assignment answers a different question from comparing people by what they actually did.",
		population: "Randomized trials where some participants do not follow the option they were assigned.",
		scope: "Compare assigned-group analysis with analyses based on treatment received or adherence.",
		excludedEvidence: ["Exclude trials that were not randomized; assignment in such studies does not create the same comparison."],
		uncertainty: "Differences between assignment and adherence effects depend on how and why people switch and whether outcomes are missing.",
		searchDatabases: [
			"Publisher and methods guidance",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"CONSORT 2025 explanation and elaboration: updated guideline for reporting randomised trials",
				"BMJ",
				2025,
				"https://www.bmj.com/content/389/bmj-2024-081124",
				"10.1136/bmj-2024-081124",
				"The reporting guideline asks authors to specify who was analyzed and in which group and to state how missing data were handled.",
				"guideline",
				"supports",
				checkedAt
			),
			researchSource(
				"Chapter 8: Assessing risk of bias in a randomized trial",
				"Cochrane Handbook for Systematic Reviews of Interventions",
				2024,
				"https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-08",
				"",
				"The handbook separates the effect of assignment from the effect of adhering to what was assigned and describes different risks of bias.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-noninferior-mean-in-a-trial",
		title: "What does noninferior mean in a trial?",
		bottomLine: "It means the results rule out being worse than the comparison by a prespecified amount on the outcome tested, under the study's assumptions. It does not mean the options are identical. A small loss might be acceptable if the new option is easier to use or has other benefits.",
		stableCore: [
			"The allowed loss is called the noninferiority margin. Suppose higher scores are better and the trial sets a five-point margin. An interval from four points worse to one point better supports noninferiority; an interval from six points worse to one point better does not.",
			"The margin needs justification, and the comparison needs to work well enough for the trial to detect a meaningful loss. A conventional test finding no significant difference cannot replace this analysis."
		],
		openQuestions: [
			"Why did the researchers choose that margin instead of a stricter one?",
			"Would the conclusion hold if people who switched options or missed follow-up were treated differently in the analysis?"
		],
		whatWouldChangeMinds: ["Evidence that the chosen margin reflects a meaningful loss and an analysis showing that the conclusion is robust to likely departures from the study plan."],
		misconceptions: ["Noninferiority on one outcome says nothing by itself about side effects, cost or other outcomes."],
		editorSummary: "A noninferiority result is meaningful only in relation to its stated margin and outcome.",
		population: "Trials testing whether an intervention falls no more than a stated amount below an active comparison.",
		scope: "Interpret the estimated difference and uncertainty against the prespecified margin for the outcome tested.",
		excludedEvidence: ["Exclude ordinary superiority trials with nonsignificant results as evidence of noninferiority."],
		uncertainty: "The conclusion depends on the chosen margin, performance of the comparison and the methods used to handle deviations and missing outcomes.",
		searchDatabases: [
			"Publisher and methods guidance",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"Reporting of Noninferiority and Equivalence Randomized Trials: Extension of the CONSORT 2010 Statement",
				"JAMA",
				2012,
				"https://jamanetwork.com/journals/jama/fullarticle/1487502",
				"10.1001/jama.2012.87802",
				"The reporting extension calls for justification of the margin and presentation of intervals against it.",
				"guideline",
				"supports",
				checkedAt
			),
			researchSource(
				"Non-Inferiority Clinical Trials",
				"U.S. Food and Drug Administration",
				2016,
				"https://www.fda.gov/regulatory-information/search-fda-guidance-documents/non-inferiority-clinical-trials",
				"",
				"US guidance for drug trials explains choosing a margin and assessing whether the active comparison can support the intended inference.",
				"guideline",
				"supports",
				checkedAt
			)
		]
	}, checkedAt)
];
