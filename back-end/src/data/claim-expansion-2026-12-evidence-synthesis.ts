import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:19:34.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const pooling = (note: string) => reference("Chapter 10: Analysing data and undertaking meta-analyses", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10", note);
const nonPooling = (note: string) => reference("Chapter 12: Synthesizing and presenting findings using other methods", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-12", note);
const effectMeasures = (note: string) => reference("Chapter 6: Choosing effect measures and computing estimates of effect", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06", note);
const interpretation = (note: string) => reference("Chapter 15: Interpreting results and drawing conclusions", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15", note);

function synthesisEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "consensus-foundations",
		searchDatabases: ["Cochrane Handbook and methodological research and guidance from journals and national research organizations"],
		excludedEvidence: ["Exclude recommendations about a specific treatment and conclusions about a review whose methods have not been checked."]
	}, checkedAt);
}

export const evidenceSynthesisClaims = [
	synthesisEntry({
		slug: "does-a-systematic-review-have-to-pool-all-the-studies",
		title: "Does a systematic review have to pool all the studies?",
		bottomLine: "No. A systematic review uses explicit methods to find, select and assess evidence. A meta-analysis is one way to combine comparable findings. If studies measure different outcomes or do not report enough information, a review can describe and compare the findings without producing one pooled number.",
		stableCore: ["A systematic search and a pooled effect estimate are different parts of a review.", "Results can be presented in structured groups without being averaged together."],
		openQuestions: ["Do the studies answer a question similar enough to combine?", "Do the reports provide effect estimates and uncertainty on comparable terms?"],
		whatWouldChangeMinds: ["Check what the review planned, what data it found and why it chose each synthesis method."],
		misconceptions: ["The lack of a pooled estimate does not by itself mean a review was unsystematic."],
		editorSummary: "Systematic review methods do not require a single pooled number.",
		population: "Systematic reviews of intervention effects.",
		scope: "Distinguish the review process from statistical pooling.",
		uncertainty: "Structured syntheses without pooling can answer different questions and still need clear methods.",
		sources: [
			nonPooling("Explains when alternatives to pooling are needed and how they can summarize evidence."),
			reference("Synthesis without meta-analysis (SWiM) in systematic reviews: reporting guideline", "The BMJ", "https://www.bmj.com/content/368/bmj.l6890", "Describes what transparent synthesis without a pooled effect should report.")
		]
	}),
	synthesisEntry({
		slug: "what-does-the-diamond-in-a-forest-plot-show",
		title: "What does the diamond in a forest plot show?",
		bottomLine: "The center of the usual diamond marks the pooled estimate. Its left and right tips mark the limits of the confidence interval for that estimate. A narrow diamond shows greater statistical precision under the model. It does not show that the underlying studies all found the same effect.",
		stableCore: ["Individual rows usually show the studies' estimates and intervals.", "The pooled diamond summarizes the group named on its row."],
		openQuestions: ["Does the diamond describe one subgroup or all included studies?", "What effect measure, confidence level and analysis model does the figure use?"],
		whatWouldChangeMinds: ["Read the figure key and check the individual estimates, the pooled estimate and any separate heterogeneity information."],
		misconceptions: ["The diamond's ends are not the smallest and largest effects observed in the studies."],
		editorSummary: "The diamond displays the pooled estimate and its confidence interval.",
		population: "Standard forest plots displaying pooled estimates and confidence intervals.",
		scope: "Explain the usual interpretation of the diamond without assuming every figure uses the same conventions.",
		uncertainty: "Some plots add separate symbols for prediction intervals or use different styles, so the key matters.",
		sources: [
			reference("The 5 min meta-analysis: understanding how to read and interpret a forest plot", "Eye", "https://www.nature.com/articles/s41433-021-01867-6", "Explains the individual study markers and the center and ends of the summary diamond."),
			pooling("Distinguishes pooled estimates, statistical uncertainty and differences between studies.")
		]
	}),
	synthesisEntry({
		slug: "does-a-larger-weight-mean-a-study-is-better-in-a-meta-analysis",
		title: "Does a larger weight mean a study is better in a meta-analysis?",
		bottomLine: "No. In many meta-analyses, a study gets more weight because its estimate is more precise or because of how the model handles variation between studies. Weight says how much that estimate contributes to the pooled number. A precise study can still have a serious design flaw.",
		stableCore: ["Common weighting methods use estimated precision rather than a quality score.", "Risk of bias is a separate assessment of how the result may have been distorted."],
		openQuestions: ["How did the analysts calculate the weights?", "Do the studies with the most weight have important bias concerns?"],
		whatWouldChangeMinds: ["Read the weighting rule and compare the pooled estimate under a planned analysis that addresses studies with major bias concerns."],
		misconceptions: ["A large square in a forest plot is not a certificate of high-quality methods."],
		editorSummary: "A study's weight and its risk of bias are different judgments.",
		population: "Meta-analyses using common precision-based weights.",
		scope: "Separate statistical influence from evidence quality.",
		uncertainty: "Some analyses use other weighting rules, so the particular model must be identified.",
		sources: [
			pooling("Defines inverse-variance weights and shows how random-effects methods modify them."),
			reference("Chapter 14: Completing ‘Summary of findings’ tables and grading the certainty of the evidence", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-14", "Explains separate judgments about risk of bias and certainty across an outcome's evidence.")
		]
	}),
	synthesisEntry({
		slug: "does-a-high-i-squared-tell-you-how-large-the-differences-between-studies-are",
		title: "Does a high I-squared tell you how large the differences between studies are?",
		bottomLine: "Not in the original units of the outcome. I-squared estimates the share of variation in study estimates attributed to real differences rather than sampling noise. Precise studies can yield a high I-squared even if their estimates differ only a little on a scale that matters to readers.",
		stableCore: ["I-squared is a relative measure of inconsistency.", "The size and direction of the individual effects matter alongside the statistic."],
		openQuestions: ["How precise are the contributing estimates?", "Would the observed spread matter in the units used to make the decision?"],
		whatWouldChangeMinds: ["Examine the forest plot and a measure of between-study spread on the effect scale rather than comparing I-squared percentages alone."],
		misconceptions: ["An I-squared of 80 percent does not mean that effect sizes differ by 80 percent."],
		editorSummary: "I-squared compares variation between studies with sampling uncertainty.",
		population: "Meta-analyses that report I-squared heterogeneity estimates.",
		scope: "Distinguish a relative inconsistency statistic from absolute differences.",
		uncertainty: "I-squared itself can be poorly estimated, especially when few studies contribute.",
		sources: [
			pooling("Explains heterogeneity measures and the limitations of simple I-squared thresholds."),
			reference("Measuring inconsistency in meta-analyses", "The BMJ", "https://pmc.ncbi.nlm.nih.gov/articles/PMC192859/", "Introduces I-squared and explains why its uncertainty and context matter.")
		]
	}),
	synthesisEntry({
		slug: "what-does-a-prediction-interval-add-to-a-meta-analysis",
		title: "What does a prediction interval add to a meta-analysis?",
		bottomLine: "A confidence interval around a pooled mean describes uncertainty about that mean. A prediction interval also reflects the estimated spread of true effects across studies. Under the model, it shows a range for the true effect in another comparable setting, which can be much wider than the interval around the mean.",
		stableCore: ["A precise average can coexist with effects that vary considerably across settings.", "A prediction interval addresses a new comparable study setting rather than a new individual."],
		openQuestions: ["How many studies were available to estimate variation?", "Is the new setting sufficiently like those studied for the prediction to be useful?"],
		whatWouldChangeMinds: ["Compare both intervals and assess the data and assumptions used to estimate differences between studies."],
		misconceptions: ["A prediction interval is not a guaranteed range for people taking part in the next study."],
		editorSummary: "A prediction interval adds the estimated variation among true study effects.",
		population: "Random-effects meta-analyses with a model for variation between studies.",
		scope: "Distinguish uncertainty about an average from uncertainty about a new comparable effect.",
		uncertainty: "A prediction interval can be unstable with few studies or misleading when the model fits poorly.",
		sources: [
			pooling("Discusses prediction intervals, including their interpretation and limitations with small sets of studies."),
			reference("Plea for routinely presenting prediction intervals in meta-analysis", "BMJ Open", "https://bmjopen.bmj.com/content/6/7/e010247", "Shows how predictions can differ from confidence intervals around pooled estimates.")
		]
	}),
	synthesisEntry({
		slug: "does-a-random-effects-meta-analysis-make-unlike-studies-comparable",
		title: "Does a random-effects meta-analysis make unlike studies comparable?",
		bottomLine: "No. A random-effects model allows the underlying effect to vary across studies. It can estimate the mean of a distribution of effects when the studies still address a question that makes sense to summarize. The model does not fix incompatible outcomes, serious bias or interventions too different to combine meaningfully.",
		stableCore: ["A common-effect model frames the analysis around one shared effect.", "A random-effects analysis models differences between study effects as well as sampling noise."],
		openQuestions: ["Does an average answer the review question?", "Are differences among studies understandable and relevant to the decision?"],
		whatWouldChangeMinds: ["Check clinical or substantive comparability before modeling and examine the study results alongside model sensitivity."],
		misconceptions: ["Changing the model does not make two studies measure the same outcome."],
		editorSummary: "A model for variation does not establish that pooling is meaningful.",
		population: "Pairwise syntheses considering common-effect and random-effects models.",
		scope: "Explain the role of the model without treating it as a remedy for incompatible evidence.",
		uncertainty: "Terminology and the target of a fixed-effects analysis vary; random-effects results depend on the modeled distribution and available data.",
		sources: [
			pooling("Explains assumptions behind different pooling models and why heterogeneity still needs substantive investigation."),
			reference("A basic introduction to fixed-effect and random-effects models for meta-analysis", "Research Synthesis Methods", "https://pubmed.ncbi.nlm.nih.gov/26061376/", "Explains how the models differ in assumptions and the target of the analysis.")
		]
	}),
	synthesisEntry({
		slug: "do-two-papers-on-the-same-study-count-as-two-independent-studies",
		title: "Do two papers on the same study count as two independent studies?",
		bottomLine: "No. One study can produce papers about different outcomes, different groups within the study or later follow-up. Those reports can contribute useful details. Counting the same participants twice as independent evidence for the same comparison can give the study too much weight.",
		stableCore: ["A paper is a report; a study is the underlying investigation.", "Separate reports should be linked before judging the amount of independent evidence."],
		openQuestions: ["Do the papers share a registration number, recruitment dates or participant groups?", "Do they report different outcomes, a later follow-up or the same result again?"],
		whatWouldChangeMinds: ["Use study identifiers and recruitment details to reconcile reports and recheck the synthesis with overlap accounted for."],
		misconceptions: ["Counting journal articles is not the same as counting independent replications."],
		editorSummary: "Several publications can report results from the same participants.",
		population: "Systematic reviews with multiple reports from one trial or study.",
		scope: "Distinguish reports from the underlying independent evidence.",
		uncertainty: "When publications omit identifiers, the extent of overlap can be difficult to establish.",
		sources: [
			reference("Chapter 5: Collecting data", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-05", "Explains how to link reports and keep studies as the unit of interest."),
			nonPooling("Discusses how syntheses should avoid treating nonindependent contributions as separate results.")
		]
	}),
	synthesisEntry({
		slug: "does-an-asymmetric-funnel-plot-prove-publication-bias",
		title: "Does an asymmetric funnel plot prove publication bias?",
		bottomLine: "No. Missing studies with less favorable results can make a funnel plot lopsided. So can real differences between what small and large studies tested, design differences, or chance. A lopsided plot suggests a question to investigate, rather than identifying its cause.",
		stableCore: ["Funnel plots compare estimates with study precision or size.", "More than one feature of the evidence can produce an association between effect size and precision."],
		openQuestions: ["Are small and large studies comparable in design and scope?", "Do registries or study records show results that were missing from the review?"],
		whatWouldChangeMinds: ["Look for direct evidence of unreported results and assess other explanations for the observed pattern."],
		misconceptions: ["A symmetric plot does not guarantee that every relevant result was reported."],
		editorSummary: "Funnel plot asymmetry can have several explanations besides publication bias.",
		population: "Cohorts of studies plotted by effect estimate and precision.",
		scope: "Interpret funnel asymmetry as an indicator, not a diagnosis.",
		uncertainty: "Plots and formal tests can be difficult to interpret with few studies or little variation in their precision.",
		sources: [
			reference("Chapter 13: Assessing risk of bias due to missing evidence in a meta-analysis", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-13", "Discusses alternative causes of small-study effects and limits of tests for asymmetry."),
			reference("Assessing certainty of evidence", "Australian National Health and Medical Research Council", "https://www.nhmrc.gov.au/guidelinesforguidelines/develop/assessing-certainty-evidence", "Presents funnel plots as one consideration in evaluating possible missing evidence.")
		]
	}),
	synthesisEntry({
		slug: "can-a-single-review-rate-its-evidence-with-different-certainty-for-different-outcomes",
		title: "Can one review rate the evidence for different outcomes with different certainty?",
		bottomLine: "Yes. A review might be confident about a frequently measured benefit and much less certain about an uncommon harm. In GRADE, the certainty rating applies to a particular outcome and comparison. Each outcome can have different data, precision and risk of bias.",
		stableCore: ["The same studies may provide different amounts of usable information for different outcomes.", "Certainty describes how much confidence to place in an estimate for a defined question."],
		openQuestions: ["Which outcome, comparison and time point does the rating describe?", "What reasons did the reviewers give for changing the rating?"],
		whatWouldChangeMinds: ["Read the outcome-specific evidence profile and check its reasons for concerns such as imprecision or indirectness."],
		misconceptions: ["High certainty for one outcome does not resolve uncertainty about every other outcome in the review."],
		editorSummary: "A certainty rating belongs to the outcome and comparison it describes.",
		population: "Evidence syntheses using GRADE to report certainty by outcome.",
		scope: "Distinguish outcome-specific certainty from a blanket score for the review.",
		uncertainty: "The categories involve judgments; explicit explanations help readers assess those judgments.",
		sources: [
			reference("Chapter 14: Completing ‘Summary of findings’ tables and grading the certainty of the evidence", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-14", "Describes outcome-specific evidence ratings and the domains used to judge certainty."),
			interpretation("Explains why readers should interpret uncertainty in the evidence for each benefit or harm.")
		]
	}),
	synthesisEntry({
		slug: "why-do-reviewers-repeat-a-meta-analysis-with-one-study-left-out",
		title: "Why do reviewers repeat a meta-analysis with one study left out?",
		bottomLine: "Leaving one study out at a time shows how strongly each study shapes the pooled result. If the estimate changes substantially after one is removed, it deserves a closer look. The change does not prove that the study was wrong or should be dropped from the main analysis.",
		stableCore: ["A sensitivity analysis can compare the full result with plausible alternatives.", "A large or unusual study can have a strong influence for several different reasons."],
		openQuestions: ["Did leaving the study out change the estimate, confidence interval or both?", "Was a difference in scope, precision or bias identified independently?"],
		whatWouldChangeMinds: ["Report how the estimate changes and examine study details before making a reasoned inclusion decision."],
		misconceptions: ["One influential result is not evidence of misconduct or a reason to discard data by itself."],
		editorSummary: "Omitting one study at a time tests how much each study drives the result.",
		population: "Meta-analyses that report sensitivity or influence checks.",
		scope: "Explain a one-study omission check without endorsing selective exclusions.",
		uncertainty: "A result stable to single omissions may still depend on shared biases or assumptions.",
		sources: [
			pooling("Describes sensitivity analysis as a way to test whether findings depend on analytic choices."),
			reference("Sensitivity Analysis in Meta-Analysis: A Tutorial", "Cochrane Evidence Synthesis and Methods", "https://onlinelibrary.wiley.com/doi/full/10.1002/cesm.70067", "Explains how excluding an individual study can reveal its influence without justifying automatic removal.")
		]
	}),
	synthesisEntry({
		slug: "can-a-meta-analysis-combine-scores-from-different-questionnaires",
		title: "Can a meta-analysis combine scores from different questionnaires?",
		bottomLine: "Sometimes. If questionnaires measure the same underlying outcome, reviewers can express differences in units of standard deviation instead of questionnaire points. This makes numbers on different scales easier to combine. It does not make scores for different outcomes interchangeable.",
		stableCore: ["A standardized mean difference expresses a group difference relative to a typical spread of scores.", "Scores must be oriented consistently so that an increase means the same direction across scales."],
		openQuestions: ["Do the questionnaires really measure the same thing?", "Does each study's spread reflect its choice of scale, or do the groups themselves differ in variability?"],
		whatWouldChangeMinds: ["Check what each scale measures and compare the standardized result with analyses using comparable original units."],
		misconceptions: ["A standardized mean difference is neither a percentage nor a number of points on the original questionnaire."],
		editorSummary: "Standardization can align units when questionnaires measure the same outcome.",
		population: "Meta-analyses of continuous outcomes measured on different scales.",
		scope: "Explain what score standardization changes and what it assumes.",
		uncertainty: "Population differences in variability can change the standardized measure even when underlying absolute differences are similar.",
		sources: [
			effectMeasures("Defines the standardized mean difference, scale direction and the assumption about between-study variability."),
			reference("When continuous outcomes are measured using different scales: guide for meta-analysis and interpretation", "The BMJ", "https://www.bmj.com/content/364/bmj.k4817.full", "Discusses the shared-construct assumption and interpretive choices for different scales.")
		]
	}),
	synthesisEntry({
		slug: "can-a-meta-analysis-compare-two-options-that-were-never-tested-head-to-head",
		title: "Can a meta-analysis compare two options that were never tested head to head?",
		bottomLine: "Sometimes. If one set of studies compares A with B and another compares C with B, a network meta-analysis can use B to estimate A versus C. The indirect comparison is credible only when the two sets are sufficiently alike in features that can change the effects being compared.",
		stableCore: ["Network meta-analysis can link comparisons through a shared comparator.", "The assumptions about comparability apply to factors that can modify the effect."],
		openQuestions: ["Was the shared comparator meaningfully similar across the studies?", "Did factors such as population, timing or setting differ in ways that could change the effects?"],
		whatWouldChangeMinds: ["Check the comparability of the contributing studies and, where available, compare indirect results with direct head-to-head evidence."],
		misconceptions: ["An indirect estimate is not equivalent to having randomly assigned participants to A or C in a head-to-head study."],
		editorSummary: "A common comparator can connect options when the studies are comparable.",
		population: "Connected networks of studies comparing multiple interventions.",
		scope: "Explain how indirect comparisons work and what their credibility depends on.",
		uncertainty: "Sparse connections or differences among studies can make an indirect comparison uncertain or misleading.",
		sources: [
			reference("Chapter 11: Undertaking network meta-analyses", "Cochrane", "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-11", "Explains indirect comparisons, the transitivity assumption and checks against direct evidence."),
			reference("Glossary", "Cochrane Comparing Multiple Interventions", "https://methods.cochrane.org/cmi/glossary", "Defines transitivity in terms of comparability of characteristics that may change effects.")
		]
	}),
	synthesisEntry({
		slug: "does-counting-statistically-significant-studies-show-what-a-review-found",
		title: "Does counting statistically significant studies show what a review found?",
		bottomLine: "Not reliably. Several small studies can estimate similar effects without any one of them clearing a significance cutoff. Counting them as votes against an effect would hide what their estimates show. A useful synthesis looks at effect direction, size and precision when those data are available.",
		stableCore: ["Statistical significance depends on the precision of an estimate as well as its size.", "A study that does not reach a cutoff does not necessarily estimate a zero effect."],
		openQuestions: ["Which estimates and intervals are available?", "Are studies being counted by estimated direction or by significance?"],
		whatWouldChangeMinds: ["Compare the threshold-based tally with a synthesis of comparable estimates or an explicit summary of their direction when estimates cannot be pooled."],
		misconceptions: ["A majority of nonsignificant results does not by itself show that an effect is absent."],
		editorSummary: "Counting significance labels can hide similar estimates from small studies.",
		population: "Evidence reviews of several studies reporting uncertainty or significance tests.",
		scope: "Explain why significance-based vote counting is an unreliable synthesis.",
		uncertainty: "When reports omit estimates, alternative summaries may answer a narrower question than a full meta-analysis.",
		sources: [
			nonPooling("Explains why vote counting based on statistical significance can lead to incorrect conclusions."),
			interpretation("Distinguishes the size and practical importance of an estimate from its statistical significance.")
		]
	})
];
