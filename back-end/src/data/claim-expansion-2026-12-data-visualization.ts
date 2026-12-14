import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:03:09.000Z";
const topicSlug = "consensus-foundations";

export const dataVisualizationClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-do-bar-charts-usually-start-at-zero",
		title: "Why do bar charts usually start at zero?",
		bottomLine: "The length of each bar represents the value. Starting at zero keeps those lengths proportional: a bar for 100 is twice as long as one for 50. Start the axis at 40 and the longer bar becomes six times as long as the shorter one.",
		stableCore: [
			"Axis labels can still give the correct numbers even when the visible bars exaggerate their ratio.",
			"A line chart shows values by position and connects them to show change. A clearly labeled shorter range can help readers see small changes."
		],
		openQuestions: [
			"Does the reader need to compare levels or see small changes?",
			"Would a dot plot show the differences without making bar length carry the wrong message?"
		],
		whatWouldChangeMinds: ["Compare the same values in a zero-based bar chart and a chart that uses position rather than bar length."],
		misconceptions: ["The same zero-baseline rule does not apply to every chart type."],
		editorSummary: "A zero baseline preserves proportional lengths in ordinary bars.",
		population: "Ordinary bars whose lengths represent nonnegative values.",
		scope: "Compare legibility and proportional length under different axis starts.",
		excludedEvidence: ["Exclude bars that explicitly encode intervals with two endpoints."],
		uncertainty: "The best alternative to bars depends on what comparison readers need to make.",
		searchDatabases: ["Statistical agency, data visualization and statistical methods references"],
		sources: [
			researchSource("Axes and gridlines", "Office for National Statistics", undefined, "https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines", "", "Explains why filled bars should start at zero and separates bars from charts that encode values by position.", "technical_reference", "supports", checkedAt),
			researchSource("Truncating the Y-Axis: Threat or Menace?", "ACM CHI", 2020, "https://arxiv.org/abs/1907.02035", "10.1145/3313831.3376222", "Tests how axis truncation changes perceived effect size, including when the break is visually marked.", "landmark_study", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-equal-spacing-mean-on-a-logarithmic-chart",
		title: "What does equal spacing mean on a logarithmic chart?",
		bottomLine: "Equal distances represent equal ratios. On a log axis, going from 10 to 20 takes the same space as going from 100 to 200: both values double. On a linear axis, the second increase takes ten times as much space.",
		stableCore: [
			"A sequence that grows by the same percentage in every equal time interval forms a straight line when the value axis is logarithmic and time is linear.",
			"A standard logarithmic axis for positive values cannot show zero or negative values."
		],
		openQuestions: [
			"Does the question call for comparing amounts added or rates of growth?",
			"How were zero or missing observations handled?"
		],
		whatWouldChangeMinds: ["Compare the same positive values on linear and log axes with clear labels and check which comparison each makes easier."],
		misconceptions: ["A straight rising line on a log value axis need not mean the same amount was added each period."],
		editorSummary: "A logarithmic axis gives equal spacing to equal multiplicative changes.",
		population: "Charts with standard logarithmic axes for positive numbers.",
		scope: "Explain spacing and slope when time is linear.",
		excludedEvidence: ["Exclude alternative transformations designed to plot zero or negative values."],
		uncertainty: "A log chart can make relative growth clear while making absolute differences harder to judge.",
		searchDatabases: ["Statistical agency, data visualization and statistical methods references"],
		sources: [
			researchSource("Logarithmic y-axes", "data.europa.eu", undefined, "https://data.europa.eu/apps/data-visualisation-guide/logarithmic-y-axes", "", "Contrasts linear and logarithmic displays and explains the value of log spacing for percentage comparisons.", "technical_reference", "supports", checkedAt),
			researchSource("Coordinate systems and axes", "Fundamentals of Data Visualization", 2019, "https://clauswilke.com/dataviz/coordinate-systems-axes.html", "", "Explains that equal moves on a log scale multiply by the same factor.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-shading-a-map-by-raw-counts-be-misleading",
		title: "Why can shading a map by raw counts be misleading?",
		bottomLine: "A populous area can have more events even when each resident is no more likely to experience one. If two areas each report 100 events but one has ten times as many residents, its count per resident is one tenth as high.",
		stableCore: [
			"Maps shaded by rates can compare areas using a common denominator, such as events per 1,000 residents in the same period.",
			"Totals still answer a different question. For example, they can help show where the most service requests arrived."
		],
		openQuestions: [
			"Does the denominator match the population that could experience the event?",
			"How imprecise are rates from areas with few residents or events?"
		],
		whatWouldChangeMinds: ["Compare count and rate maps drawn from the same observations, and check denominators and uncertainty before ranking places."],
		misconceptions: ["A darker area on a count map does not establish a higher individual risk."],
		editorSummary: "Counts show how many events occurred; rates account for the size of the population at risk.",
		population: "Maps that color entire geographic areas by event data.",
		scope: "Distinguish total events from rates across places.",
		excludedEvidence: ["Exclude estimates of individual risk from neighborhood averages."],
		uncertainty: "Rates can still differ because of population composition, inconsistent reporting or chance.",
		searchDatabases: ["Statistical agency, data visualization and statistical methods references"],
		sources: [
			researchSource("Choropleth maps", "Office for National Statistics", undefined, "https://service-manual.ons.gov.uk/data-visualisation/chart-types/choropleth-maps", "", "Recommends reporting rates in area-shaded maps when comparing geography.", "technical_reference", "supports", checkedAt),
			researchSource("Describing Epidemiologic Data", "CDC Field Epidemiology Manual", undefined, "https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html", "", "Explains rate-based area maps and why plotting only case counts omits the population denominator.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-do-box-plot-whiskers-show",
		title: "What do box plot whiskers show?",
		bottomLine: "Check the legend. In a common box plot, the whiskers reach the lowest and highest observations within a cutoff based on the width of the central half of the data. Some box plots instead extend the whiskers to the minimum and maximum.",
		stableCore: [
			"The box covers roughly the middle half of the values, from the first to the third quartile. A line usually marks the median.",
			"One common rule sets cutoffs 1.5 times the box width beyond each end of the box. Whiskers stop at actual observations within the cutoffs; more extreme points are plotted separately."
		],
		openQuestions: [
			"Which convention did the author or software use?",
			"How many observations does each box summarize?"
		],
		whatWouldChangeMinds: ["Read the chart note or software settings and reconstruct the whiskers from the data."],
		misconceptions: ["A point beyond a whisker is worth checking, but its position alone does not show that it is an error."],
		editorSummary: "Whiskers vary by convention; the legend or method defines their endpoints.",
		population: "Box plots for a single numeric distribution or comparisons across groups.",
		scope: "Explain common whisker conventions and the meaning of separate points.",
		excludedEvidence: ["Exclude notches and other additions used for different statistical purposes."],
		uncertainty: "Software can use slightly different quartile calculations, especially for small samples.",
		searchDatabases: ["Statistical agency, data visualization and statistical methods references"],
		sources: [
			researchSource("Box Plot", "NIST/SEMATECH e-Handbook of Statistical Methods", undefined, "https://itl.nist.gov/div898/handbook/eda/section3/boxplot.htm", "", "Describes simple min-to-max whiskers and a variant based on interquartile-range fences.", "technical_reference", "supports", checkedAt),
			researchSource("Box Plot Statistics", "R Documentation", undefined, "https://stat.ethz.ch/R-manual/R-devel/library/grDevices/help/boxplot.stats.html", "", "Defines common whisker endpoints and documents how setting the coefficient to zero gives extremes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-datasets-share-a-correlation-and-still-look-different",
		title: "Can datasets share a correlation and still look different?",
		bottomLine: "Yes. The same correlation can come from a roughly straight cloud of points, a curved pattern or data where one unusual point has a large influence. A scatter plot lets you see which pattern produced the number.",
		stableCore: [
			"Pearson correlation describes the direction and strength of a linear relationship. It does not describe the full shape of the data.",
			"Anscombe's quartet is a constructed example: four datasets share almost the same correlation and fitted line but look very different when plotted."
		],
		openQuestions: [
			"Does the relationship look roughly straight throughout the observed range?",
			"Does the apparent pattern change substantially when an influential point is checked?"
		],
		whatWouldChangeMinds: ["Plot the paired data and compare fits and residuals, with any unusual observations documented rather than silently dropped."],
		misconceptions: ["Matching correlations and fitted lines do not mean the data have the same structure."],
		editorSummary: "A scatter plot can reveal patterns that a single correlation or regression line hides.",
		population: "Paired numeric observations summarized with Pearson correlation or simple linear regression.",
		scope: "Explain why the same linear summary can describe different point patterns.",
		excludedEvidence: ["Exclude causal conclusions based on a scatter plot."],
		uncertainty: "Overlapping points, restricted ranges and measurement error can still obscure patterns in a plot.",
		searchDatabases: ["Statistical agency, data visualization and statistical methods references"],
		sources: [
			researchSource("Graphs in Statistical Analysis", "The American Statistician", 1973, "https://doi.org/10.1080/00031305.1973.10478966", "10.1080/00031305.1973.10478966", "Introduces the constructed examples illustrating why graphical checks complement summary statistics.", "landmark_study", "supports", checkedAt),
			researchSource("Plotting data", "University College London", 2024, "https://www.homepages.ucl.ac.uk/~ucfbpve/geostats/latex/index.html", "", "Reproduces Anscombe's data pairs and scatter plots for direct comparison.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
