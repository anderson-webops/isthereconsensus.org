import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:51:00.000Z";
const topicSlug = "consensus-foundations";
const statisticalReferences = ["Statistical agency and publisher references"];
const publicationRecords = [...statisticalReferences, "Crossref publication and update records"];

export const statisticalComparisonClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-are-some-population-rates-adjusted-for-age",
		title: "Why are some population rates adjusted for age?",
		bottomLine: "For outcomes that vary by age, two places can have different overall rates simply because one has a larger share of older residents. Age adjustment compares their rates using the same mix of ages. That helps separate differences in age composition from differences in rates within age groups.",
		stableCore: [
			"Direct age adjustment takes each age group's rate and gives it a weight from a common reference population, rather than using that group's actual share of the local population.",
			"If two places have the same rates at every age but different mixes of ages, their observed overall rates may differ while their age-adjusted rates match."
		],
		openQuestions: [
			"How much does the comparison change when a different reference population is used?",
			"Are the patterns similar across age groups, or is the difference concentrated at certain ages?"
		],
		whatWouldChangeMinds: ["Compare published age-specific rates and reapply the same age groups and reference weights to both places."],
		misconceptions: ["An age-adjusted rate is a comparison measure, not the rate actually observed across the whole local population."],
		editorSummary: "Age adjustment compares rates using common age weights so that having an older or younger population does not drive the comparison.",
		population: "Populations with measured rates for defined age groups.",
		scope: "Explain direct age adjustment and distinguish it from an observed overall rate.",
		excludedEvidence: ["Exclude individual risk predictions and attempts to infer causes from age adjustment alone."],
		uncertainty: "Adjusted estimates depend on the chosen age groups and reference weights. They do not account for other differences between populations.",
		searchDatabases: statisticalReferences,
		sources: [
			researchSource("Age adjustment", "CDC National Center for Health Statistics", undefined, "https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm", "", "The reference explains the purpose and use of a standard age distribution and notes that age grouping affects results.", "technical_reference", "supports", checkedAt),
			researchSource("SEER*Stat Tutorials: Calculating Age-adjusted Rates", "U.S. National Cancer Institute", undefined, "https://seer.cancer.gov/seerstat/tutorials/aarates/definition.html", "", "The tutorial defines the age-adjusted rate as a weighted average using a standard population.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-low-survey-response-rate-mean-the-results-are-biased",
		title: "Does a low survey response rate mean the results are biased?",
		bottomLine: "A low response rate raises a question, but it does not show how biased the results are. What matters is whether people who did not answer differ from those who did in ways that affect the survey answers.",
		stableCore: [
			"A survey can miss many people while still representing a particular answer well if response is unrelated to that answer. Even with a higher response rate, a group with different views can be underrepresented if its members are less likely to respond.",
			"Bias can differ from one question to another in the same survey. Follow-ups with nonrespondents and comparisons with known population measures can help evaluate the risk."
		],
		openQuestions: [
			"How closely do respondents and nonrespondents resemble each other on the topic of interest?",
			"How much does weighting reduce observable differences, and which important differences might it miss?"
		],
		whatWouldChangeMinds: ["Compare answers from initial respondents with answers from a follow-up sample of nonrespondents or a suitable independent benchmark."],
		misconceptions: ["A response rate tells you how many took part under a stated counting rule, not which way any resulting bias goes."],
		editorSummary: "Who responds, and how they differ from those who do not, matters more for bias than the response rate alone.",
		population: "Surveys that invite a defined sample and receive responses from only part of it.",
		scope: "Distinguish response rates from bias due to nonresponse.",
		excludedEvidence: ["Exclude errors from question wording and claims about a particular poll without examining its design."],
		uncertainty: "The exact bias is often difficult to measure because answers from nonrespondents are usually missing.",
		searchDatabases: ["Consensus.app targeted paper search", ...publicationRecords],
		sources: [
			researchSource("Response Rate Overview", "American Association for Public Opinion Research", undefined, "https://aapor.org/wp-content/uploads/2022/12/Response-Rates-Overview-508.pdf", "", "The professional association recommends reporting response rates alongside other evidence of survey quality rather than using the rate alone.", "technical_reference", "supports", checkedAt),
			researchSource("The Impact of Nonresponse Rates on Nonresponse Bias: A Meta-Analysis", "Public Opinion Quarterly", 2008, "https://doi.org/10.1093/poq/nfn011", "10.1093/poq/nfn011", "The synthesis draws on 59 methodological studies to examine when nonresponse rates are associated with bias and when they are not.", "meta_analysis", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-looking-only-at-surviving-funds-make-past-returns-look-better",
		title: "Why can looking only at surviving funds make past returns look better?",
		bottomLine: "A list of funds still open today leaves out funds that shut down or merged. If poorer performers were more likely to disappear, the survivors' past returns can look better than the returns of all the funds that were available at the start.",
		stableCore: [
			"Defining a past sample by whether a fund exists today uses information that was not available when the past investment choices were made. Researchers call the resulting distortion survivorship bias.",
			"Keeping records for funds that later closed helps a comparison reflect the original set of choices. The effect depends on which funds drop out and why."
		],
		openQuestions: [
			"How different are the historical results when closed or merged funds are included in a particular dataset?",
			"How much does the effect change across the types of funds or lengths of the comparison?"
		],
		whatWouldChangeMinds: ["Compare results with and without later closures and mergers using the same starting funds, dates and calculation rules."],
		misconceptions: ["A database of funds still open can be useful for finding current options and still be misleading for assessing the original set of funds."],
		editorSummary: "Selecting funds based on survival can make their historical returns look better when weaker funds disappear.",
		population: "Historical studies of mutual funds that may later close or merge.",
		scope: "Explain survivorship as a sample-selection problem, using past fund returns as an example.",
		excludedEvidence: ["Exclude current investment recommendations and universal estimates of the size of the bias."],
		uncertainty: "Performance is not the only reason funds disappear, so the size and direction of the bias depend on the dataset and time period.",
		searchDatabases: publicationRecords,
		sources: [
			researchSource("Mutual Fund Survivorship", "The Review of Financial Studies", 2002, "https://doi.org/10.1093/rfs/15.5.1439", "10.1093/rfs/15.5.1439", "The landmark analysis tests how conditioning on survival affects historical mutual fund results.", "landmark_study", "supports", checkedAt),
			researchSource("A Case for Index Fund Portfolios", "S&P Dow Jones Indices", 2013, "https://www.spglobal.com/spdji/en/documents/spiva/2013-spiva-ferri-benke-case-for-index-fund-portfolios.pdf", "", "An industry report illustrates how including closed and merged funds can change the average in a historical comparison.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-neighborhood-average-tell-you-about-an-individual",
		title: "Can a neighborhood average tell you what is true of an individual?",
		bottomLine: "A neighborhood average describes the group. It does not tell you what is true of a particular resident. Even a pattern that holds across neighborhoods may be weaker, absent or reversed when you look at individuals.",
		stableCore: [
			"Suppose neighborhoods with higher average incomes also have more cyclists. That does not show that higher-income residents are the ones who cycle more within each neighborhood.",
			"Treating the relationship between groups as if it were the relationship between individuals is called the ecological fallacy. Group averages are still useful when the question is about the groups themselves."
		],
		openQuestions: [
			"Does the same relationship appear when people are compared within rather than between neighborhoods?",
			"Which neighborhood features might explain a pattern that does not appear at the individual level?"
		],
		whatWouldChangeMinds: ["Use data that separately measure the resident's characteristics and those of the neighborhood to compare relationships at both levels."],
		misconceptions: ["A relationship seen on a map is not proof that the same relationship holds between individual people."],
		editorSummary: "Group averages describe groups and cannot establish the same relationship among individuals.",
		population: "Studies comparing group-level averages, rates or relationships across places or organizations.",
		scope: "Distinguish inferences about groups from inferences about individuals.",
		excludedEvidence: ["Exclude efforts to infer a particular causal effect without suitable individual or multilevel data."],
		uncertainty: "Group and individual patterns may agree, but group data alone do not establish whether they do.",
		searchDatabases: publicationRecords,
		sources: [
			researchSource("Ecological Correlations and the Behavior of Individuals", "American Sociological Review", 1950, "https://doi.org/10.2307/2087176", "10.2307/2087176", "The landmark paper distinguishes correlations computed for groups from correlations computed for individuals.", "landmark_study", "supports", checkedAt),
			researchSource("The ecological fallacy", "BMJ", 2011, "https://www.bmj.com/content/343/bmj.d4670", "", "The statistics teaching article shows why analyses based on area-level data do not establish individual-level relationships.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-overlapping-confidence-intervals-rule-out-a-difference",
		title: "Do overlapping confidence intervals rule out a difference?",
		bottomLine: "No. Two separate 95% confidence intervals can overlap even when the difference between the estimates is statistically significant. To compare the estimates, look for a confidence interval for the difference itself.",
		stableCore: [
			"An interval around each estimate gives uncertainty about that estimate on its own. The uncertainty of their difference is a separate calculation.",
			"When the same people are measured twice, the two estimates are related. The uncertainty of the change should account for that pairing rather than comparing the two intervals as if the measurements were independent."
		],
		openQuestions: [
			"What do the plotted bars represent: confidence intervals, standard errors or something else?",
			"How are the estimates related, and what interval is appropriate for their difference?"
		],
		whatWouldChangeMinds: ["Calculate the difference and its interval using the sampling design, including any pairing or shared observations."],
		misconceptions: ["Overlap of two 95% intervals is not proof of no difference, and a statistically detectable difference need not be practically important."],
		editorSummary: "To compare estimates, use an interval for their difference rather than judging the overlap of separate intervals.",
		population: "Graphs or tables comparing two estimates with separate confidence intervals.",
		scope: "Explain why interval overlap is not a general substitute for an analysis of the difference.",
		excludedEvidence: ["Exclude universal visual thresholds for overlap and assumptions that all plotted error bars represent 95% confidence intervals."],
		uncertainty: "The appropriate comparison depends on the estimation method and how much information the estimates share.",
		searchDatabases: publicationRecords,
		sources: [
			researchSource("On Judging the Significance of Differences by Examining the Overlap Between Confidence Intervals", "The American Statistician", 2001, "https://doi.org/10.1198/000313001317097960", "10.1198/000313001317097960", "The methodological paper compares overlap rules with direct significance tests under common statistical assumptions.", "context", "supports", checkedAt),
			researchSource("Understanding Confidence Intervals (CIs) and Effect Size Estimation", "Association for Psychological Science", undefined, "https://www.psychologicalscience.org/observer/understanding-confidence-intervals-cis-and-effect-size-estimation", "", "The guide explains how independent intervals can overlap despite a detectable difference and recommends an interval for the difference when measurements are paired.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-is-the-difference-between-a-percent-and-a-percentage-point",
		title: "What’s the difference between a percent and a percentage point?",
		bottomLine: "A percentage point is the gap between two percentages. A percent change compares that gap with the starting value. Moving from 10% to 12% is an increase of 2 percentage points, or 20% relative to where it started.",
		stableCore: [
			"To find a change in percentage points, subtract the old percentage from the new one.",
			"To find a relative percent change, divide the difference by the starting value and multiply by 100. This calculation needs a nonzero starting value."
		],
		openQuestions: [
			"What starting rate does a reported relative increase use?",
			"Does rounding hide a difference between the advertised change and one calculated from the displayed rates?"
		],
		whatWouldChangeMinds: ["Check the original rates and recalculate both the absolute difference and the change relative to the starting value."],
		misconceptions: ["An increase of 2 percentage points does not always mean a 2% increase."],
		editorSummary: "Percentage points give the difference between two rates; percent change gives the difference relative to the starting rate.",
		population: "Changes or comparisons reported using two percentage values.",
		scope: "Distinguish percentage-point differences from relative changes in percentages.",
		excludedEvidence: ["Exclude changes in total counts when the denominators of the percentages are not given."],
		uncertainty: "The arithmetic is fixed; the interpretation depends on what the percentages measure and which value is the starting point.",
		searchDatabases: statisticalReferences,
		sources: [
			researchSource("Percentages and percentage points", "Office for National Statistics", undefined, "https://service-manual.ons.gov.uk/content/numbers/percentages", "", "The official writing guide defines a percentage point as the difference between percentages.", "technical_reference", "supports", checkedAt),
			researchSource("Glossary: Percentage change", "Eurostat", undefined, "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3APercentage_change", "", "The statistical glossary explains how a percentage change is calculated relative to an earlier value.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
