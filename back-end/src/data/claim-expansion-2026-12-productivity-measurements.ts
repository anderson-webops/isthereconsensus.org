import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:28:03.000Z";
const topicSlug = "economics-and-social-policy";

export const productivityMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-productivity-rise-while-an-industry-produces-less",
		title: "Can productivity rise while an industry produces less?",
		bottomLine: "Yes. Labor productivity is output per hour. If output falls from 100 to 90 units while work falls from 100 to 75 hours, productivity rises from 1 to 1.2 units per hour even as total output falls.",
		stableCore: [
			"Output and hours worked can move in the same direction at different rates.",
			"A productivity number alone does not show whether total output rose."
		],
		openQuestions: [
			"What happened to output and hours separately?",
			"Do the two series cover the same workers and period?"
		],
		whatWouldChangeMinds: ["Compare the numerator and denominator before attributing the change to growth."],
		misconceptions: ["Falling production does not necessarily mean falling output per hour."],
		editorSummary: "Output and hours worked can move in the same direction at different rates.",
		population: "Industry and aggregate measures of labor productivity.",
		scope: "Show how output per hour can rise when both components fall.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "The ratio alone does not explain why hours or output changed.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Why Does Productivity Change?", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/k12/productivity-101/content/what-is-productivity/why-does-productivity-change.htm", "", "Shows how different changes in output and hours affect productivity.", "technical_reference", "supports", checkedAt),
			researchSource("Handbook of Methods: Productivity and Costs, Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/opt/concepts.htm", "", "Defines labor productivity as real output divided by hours worked.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-higher-output-per-hour-prove-employees-are-working-harder",
		title: "Does higher output per hour prove employees are working harder?",
		bottomLine: "No. More output per hour can come from better equipment, different products, worker experience, or changes in how work is organized. The statistic compares hours with output. It does not measure effort directly.",
		stableCore: [
			"Output per hour is usually calculated for a company, industry or sector.",
			"Several changes can improve the ratio without a change in personal effort."
		],
		openQuestions: [
			"Did equipment or work organization change?",
			"Did the mix of products or workers change?"
		],
		whatWouldChangeMinds: ["Look for new information on the production process before attributing the gain to effort."],
		misconceptions: ["The word labor in labor productivity refers to the denominator, not the sole source of the change."],
		editorSummary: "Output per hour is usually calculated for a company, industry or sector.",
		population: "Productivity statistics for workers grouped within businesses or sectors.",
		scope: "Distinguish a production ratio from a measure of personal effort.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "Several drivers can change at the same time.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Understanding the Labor Productivity and Compensation Gap", "U.S. Bureau of Labor Statistics", 2017, "https://www.bls.gov/opub/btn/volume-6/understanding-the-labor-productivity-and-compensation-gap.htm", "", "Lists capital, technology, organization and workforce skills as possible drivers.", "technical_reference", "supports", checkedAt),
			researchSource("GDP per Hour Worked", "OECD", undefined, "https://www.oecd.org/en/data/indicators/gdp-per-hour-worked.html", "", "Clarifies that output per hour reflects the use of labor together with other inputs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-output-per-worker-rise-even-when-output-per-hour-stays-flat",
		title: "Can output per worker rise even when output per hour stays flat?",
		bottomLine: "Yes. If people work more hours on average and make the same amount per hour, each worker can produce more during the period. Output per worker rises, but output per hour stays the same.",
		stableCore: [
			"The number of workers and the number of hours worked are different measures of labor input.",
			"Changes in part-time work can affect average hours and therefore the difference."
		],
		openQuestions: [
			"Does the series use workers or hours in its denominator?",
			"Did overtime or part-time work change?"
		],
		whatWouldChangeMinds: ["Compare hours per worker before interpreting a change in output per worker."],
		misconceptions: ["A gain in output per worker does not necessarily mean more output per hour."],
		editorSummary: "The number of workers and the number of hours worked are different measures of labor input.",
		population: "Companies, sectors or countries with output and labor measures.",
		scope: "Distinguish per-worker from per-hour production.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "Comparable employee and hours definitions matter when comparing countries.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("How Is Productivity Measured? Labor Input", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/k12/productivity-101/content/how-is-productivity-measured/labor.htm", "", "Explains why output per worker and output per hour are different measures.", "technical_reference", "supports", checkedAt),
			researchSource("GDP per Hour Worked", "OECD", undefined, "https://www.oecd.org/en/data/indicators/gdp-per-hour-worked.html", "", "Defines hours worked as the labor input for its GDP per hour series.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-paid-holidays-counted-as-hours-worked-in-us-productivity-statistics",
		title: "Are paid holidays counted as hours worked in US productivity statistics?",
		bottomLine: "Generally no. The U.S. Bureau of Labor Statistics aims to measure hours actually worked. Paid vacation and holidays are compensation benefits rather than production time. Hours worked can also include people such as proprietors who are outside an employee payroll count.",
		stableCore: [
			"Payroll hours and actual hours worked differ.",
			"The category of worker matters when checking the coverage of the denominator."
		],
		openQuestions: [
			"Does the labor input come from payroll or from an adjusted hours measure?",
			"Are self-employed workers included in the specific series?"
		],
		whatWouldChangeMinds: ["Check the denominator definition and the adjustments applied to paid hours."],
		misconceptions: ["Being paid for an hour does not automatically make it an hour worked."],
		editorSummary: "Payroll hours and actual hours worked differ.",
		population: "U.S. Bureau of Labor Statistics measures of labor input.",
		scope: "Distinguish worked hours, paid leave and payroll employment.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "Adjustments and labor coverage vary by statistical program.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("How Is Productivity Measured? Labor Input", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/k12/productivity-101/content/how-is-productivity-measured/labor.htm", "", "Explains the difference between hours paid and hours worked.", "technical_reference", "supports", checkedAt),
			researchSource("Handbook of Methods: Major Sector Productivity, Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/msp/concepts.htm", "", "Describes the treatment of paid leave and the coverage of major-sector labor input.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-higher-sales-prices-automatically-increase-measured-labor-productivity",
		title: "Do higher sales prices automatically increase measured labor productivity?",
		bottomLine: "No. Official output-per-hour measures generally use output adjusted for price changes. If a store sells the same goods with the same hours at higher prices, its revenue rises, but that increase alone does not establish higher real output per hour.",
		stableCore: [
			"Nominal sales mix price changes with changes in quantities and product mix.",
			"An output price index is used to separate price changes from real output growth."
		],
		openQuestions: [
			"Are the sales or output figures adjusted for price changes?",
			"Did the kinds or quantities of goods sold change?"
		],
		whatWouldChangeMinds: ["Compare the real output and hours series rather than the dollar sales total alone."],
		misconceptions: ["More revenue per hour and more real output per hour are not interchangeable."],
		editorSummary: "Nominal sales mix price changes with changes in quantities and product mix.",
		population: "Business or industry labor productivity using price-adjusted output.",
		scope: "Distinguish nominal revenue from real output.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "The choice of price index and treatment of quality changes affect the estimate.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("How Is Productivity Measured? Output", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/k12/productivity-101/content/how-is-productivity-measured/output.htm", "", "Explains how productivity estimates use adjusted output rather than sales alone.", "technical_reference", "supports", checkedAt),
			researchSource("Sales Versus Margins: Alternative Measures of Output and Productivity for Retail Trade", "U.S. Bureau of Labor Statistics", 2025, "https://www.bls.gov/opub/mlr/2025/article/sales-versus-margins.htm", "", "Describes how the U.S. retail productivity measure uses deflated revenue.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-pay-per-hour-rise-while-labor-cost-per-unit-of-output-falls",
		title: "Can pay per hour rise while labor cost per unit of output falls?",
		bottomLine: "Yes. If production per hour rises faster than compensation per hour, the labor cost per unit falls. For example, producing 12 rather than 10 units per hour at a compensation cost of 22 rather than 20 dollars per hour lowers labor cost from 2 dollars to about 1.83 dollars per unit.",
		stableCore: [
			"Unit labor cost compares labor compensation with real output.",
			"Compensation can include employer-paid benefits as well as wages."
		],
		openQuestions: [
			"Did compensation or output per hour grow faster?",
			"Is the series measuring wages or total compensation?"
		],
		whatWouldChangeMinds: ["Compare compensation per hour and real output per hour over the same period."],
		misconceptions: ["An increase in hourly pay does not automatically raise labor cost per unit."],
		editorSummary: "Unit labor cost compares labor compensation with real output.",
		population: "Industry and sector unit labor cost measures.",
		scope: "Explain the relation between hourly compensation and labor cost per unit.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "A drop in unit labor cost does not establish a drop in total production cost.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Handbook of Methods: Productivity and Costs, Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/opt/concepts.htm", "", "Defines unit labor costs and distinguishes them from nonlabor costs.", "technical_reference", "supports", checkedAt),
			researchSource("Handbook of Methods: Industry Productivity, Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/inp/concepts.htm", "", "Expresses unit labor cost as hourly compensation divided by labor productivity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-productivity-and-workers-purchasing-power-grow-at-different-rates",
		title: "Why can productivity and workers’ purchasing power grow at different rates?",
		bottomLine: "Output per hour and purchasing power measure different things. Employers’ compensation can grow at a different rate from the value of what workers produce. The cost of what workers buy can also change at a different rate from the prices of what their employers sell.",
		stableCore: [
			"Measured compensation may include benefits as well as pay.",
			"Average compensation and the earnings of a typical individual are not the same statistic."
		],
		openQuestions: [
			"Is the chart using wages or total compensation?",
			"Which price index was used to adjust each series?"
		],
		whatWouldChangeMinds: ["Compare the worker group, pay measure and price indices before interpreting the size of the difference."],
		misconceptions: ["Choosing a price index for one series does not settle how the gains were distributed."],
		editorSummary: "Measured compensation may include benefits as well as pay.",
		population: "Comparisons of aggregate labor productivity and real compensation.",
		scope: "Distinguish distribution effects from differences in price adjustment.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "The measured difference depends on sector coverage, period and comparison measure.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Understanding the Labor Productivity and Compensation Gap", "U.S. Bureau of Labor Statistics", 2017, "https://www.bls.gov/opub/btn/volume-6/understanding-the-labor-productivity-and-compensation-gap.htm", "", "Separates changes in labor’s income share from differences in price adjustments.", "technical_reference", "supports", checkedAt),
			researchSource("Handbook of Methods: Productivity and Costs, Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/opt/concepts.htm", "", "Defines real output per hour and compensation measures used in productivity statistics.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-economys-productivity-rise-because-hours-shift-between-industries",
		title: "Can the economy’s productivity rise because hours shift between industries?",
		bottomLine: "Yes. If more hours are worked in industries with higher output per hour, the combined output per hour can rise even if no industry improves its own rate. Changes within industries and changes in the mix can happen at the same time.",
		stableCore: [
			"The aggregate depends partly on how hours are distributed.",
			"Comparing industry results helps distinguish changes within sectors from changes in their relative sizes."
		],
		openQuestions: [
			"Which industries gained or lost hours?",
			"Did the within-industry rates also change?"
		],
		whatWouldChangeMinds: ["Use a breakdown of industry contributions rather than treating the aggregate as a change shared by all industries."],
		misconceptions: ["An economy-wide gain does not mean every industry became more productive."],
		editorSummary: "The aggregate depends partly on how hours are distributed.",
		population: "Economy-wide per-hour output and its industry components.",
		scope: "Explain how changing work shares affect the aggregate.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "The importance of reallocation differs across economies and periods.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Industry Contributions to Aggregate Labour Productivity Growth", "OECD", 2025, "https://www.oecd.org/en/publications/oecd-compendium-of-productivity-indicators-2025_b024d9e1-en/full-report/industry-contributions-to-aggregate-labour-productivity-growth_7b23db75.html", "", "Analyzes shifts in hours across industries separately from within-industry changes.", "technical_reference", "supports", checkedAt),
			researchSource("GDP per Hour Worked", "OECD", undefined, "https://www.oecd.org/en/data/indicators/gdp-per-hour-worked.html", "", "Defines the total output and hours used in the aggregate productivity indicator.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-total-factor-productivity-directly-measure-how-much-technology-improved",
		title: "Does total factor productivity directly measure how much technology improved?",
		bottomLine: "No. Total factor productivity measures the change in output left after accounting for changes in the inputs measured by the model. Better technology can contribute, but so can changes in organization, how heavily equipment is used, and errors in measured inputs or output.",
		stableCore: [
			"Total factor productivity is also called multifactor productivity.",
			"Its size depends on the quality and scope of the input estimates."
		],
		openQuestions: [
			"Which inputs were included in the calculation?",
			"Did other changes affect output or how inputs were measured?"
		],
		whatWouldChangeMinds: ["Look for separate evidence about technology before assigning it the full change."],
		misconceptions: ["The unexplained part of output growth is not a direct count of inventions."],
		editorSummary: "Total factor productivity is also called multifactor productivity.",
		population: "Growth accounting and total factor productivity measures.",
		scope: "Separate a calculated remainder from the causes that can change it.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "Changing the set or quality of measured inputs can change the result.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Productivity Research and Program Development: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/dpr/faqs.htm", "", "Defines multifactor productivity growth as growth not accounted for by measured inputs.", "technical_reference", "supports", checkedAt),
			researchSource("Productivity Glossary", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/productivity/glossary.htm", "", "Defines total factor productivity and describes influences on the residual.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-more-equipment-per-worker-raise-output-per-hour-without-raising-total-factor-productivity",
		title: "Can more equipment per worker raise output per hour without raising total factor productivity?",
		bottomLine: "Yes. Workers can produce more per hour with more or better equipment. If the output gain is accounted for by the extra measured capital input, labor productivity can rise while total factor productivity stays unchanged.",
		stableCore: [
			"Capital intensity describes how much productive capital is used per hour of work.",
			"Labor productivity accounts for hours alone in the denominator, while total factor productivity also accounts for capital."
		],
		openQuestions: [
			"Did the estimate include changes in capital services?",
			"Did the workforce mix also change?"
		],
		whatWouldChangeMinds: ["Compare the estimated contribution of capital intensity with measured labor productivity growth."],
		misconceptions: ["Higher output per hour need not mean more output per unit of all inputs combined."],
		editorSummary: "Capital intensity describes how much productive capital is used per hour of work.",
		population: "Productivity growth when capital use changes relative to work hours.",
		scope: "Explain why the two productivity indicators can move differently.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "The result depends on how capital inputs are measured and weighted.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Handbook of Methods: Major Sector Productivity, Calculation", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/msp/calculation.htm", "", "Decomposes labor productivity growth into capital intensity, workforce composition and multifactor productivity.", "technical_reference", "supports", checkedAt),
			researchSource("Productivity Research and Program Development: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/dpr/faqs.htm", "", "Explains why measured capital enters total factor productivity but not simple output per hour.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-us-nonfarm-business-productivity-cover-the-entire-economy",
		title: "Does US nonfarm business productivity cover the entire economy?",
		bottomLine: "No. The headline nonfarm business measure covers a large part of U.S. production, but leaves out farming, general government and some other activities. Its output and hours are intended to cover the same group, rather than pairing all GDP with only business hours.",
		stableCore: [
			"Some activities are excluded because their output is hard to measure independently of inputs.",
			"The same agency publishes several series with different economic boundaries."
		],
		openQuestions: [
			"Which sector is named in the release?",
			"Do the output and hours measures cover the same group?"
		],
		whatWouldChangeMinds: ["Read the coverage before using the business-sector statistic as a statement about all production."],
		misconceptions: ["Nonfarm business and the entire economy are different statistical categories."],
		editorSummary: "Some activities are excluded because their output is hard to measure independently of inputs.",
		population: "U.S. quarterly nonfarm business labor productivity.",
		scope: "Explain the boundary of a frequently reported U.S. series.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "Sector definitions vary across statistical agencies and releases.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("How Is Productivity Measured? Output", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/k12/productivity-101/content/how-is-productivity-measured/output.htm", "", "Describes exclusions from business-sector output relative to GDP.", "technical_reference", "supports", checkedAt),
			researchSource("Productivity Questions and Answers", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/productivity/questions-and-answers.htm", "", "Lists excluded sectors and the coverage of quarterly productivity series.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-higher-productivity-index-mean-one-industry-produces-more-per-hour-than-another",
		title: "Does a higher productivity index mean one industry produces more per hour than another?",
		bottomLine: "Not by itself. If two series are each set to 100 in a base year, their later values tell you how much each changed from its own starting point. An industry at 120 has grown 20 percent from its base, but may still produce less per hour than an industry at 110.",
		stableCore: [
			"An index represents relative change from a reference period.",
			"Direct level comparisons need consistent units, scope and price adjustment."
		],
		openQuestions: [
			"Were the indices each normalized to their own base?",
			"Are comparable levels available separately?"
		],
		whatWouldChangeMinds: ["Compare standardized productivity levels if the question is who produces more per hour."],
		misconceptions: ["A higher index value need not mean a higher level of productivity."],
		editorSummary: "An index represents relative change from a reference period.",
		population: "Published productivity indices and cross-sector or international comparisons.",
		scope: "Distinguish index growth from level comparisons.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "Even level comparisons can depend on price conversion and how output is defined.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("Productivity Questions and Answers", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/productivity/questions-and-answers.htm", "", "Explains that U.S. industry productivity series are primarily presented as changes over time.", "technical_reference", "supports", checkedAt),
			researchSource("GDP per Hour Worked", "OECD", undefined, "https://www.oecd.org/en/data/indicators/gdp-per-hour-worked.html", "", "Provides a comparable level measure and describes price conversion across countries.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-same-industry-show-different-productivity-growth-when-output-is-defined-differently",
		title: "Can the same industry show different productivity growth when output is defined differently?",
		bottomLine: "Yes. One measure can count what an industry sells outside its own boundaries, while another counts only the value it adds after subtracting purchased inputs. Both can be divided by hours worked. They can grow differently when a business buys more inputs or changes what it makes itself.",
		stableCore: [
			"Value added removes intermediate inputs from output.",
			"An industry measure based on sectoral output can retain inputs purchased from other industries."
		],
		openQuestions: [
			"Does the series use gross output, sectoral output or value added?",
			"Did purchasing from outside the industry change over time?"
		],
		whatWouldChangeMinds: ["Compare productivity measures with the same output definition before interpreting a discrepancy."],
		misconceptions: ["An industry does not have a unique productivity growth rate regardless of the output concept used."],
		editorSummary: "Value added removes intermediate inputs from output.",
		population: "Industry labor productivity series with alternative output measures.",
		scope: "Explain why the numerator’s accounting boundary affects measured growth.",
		excludedEvidence: ["Exclude inferring the cause of an individual change from the productivity ratio alone."],
		uncertainty: "The difference depends on sourcing patterns, prices and the industry definition.",
		searchDatabases: ["U.S. Bureau of Labor Statistics methodology and OECD productivity statistics and analysis"],
		sources: [
			researchSource("The Importance of Output Choice: Implications for Productivity Measurement", "U.S. Bureau of Labor Statistics", 2023, "https://www.bls.gov/opub/mlr/2023/article/the-importance-of-output-choice.htm", "", "Compares the implications of gross, sectoral and value-added output for productivity.", "technical_reference", "supports", checkedAt),
			researchSource("Handbook of Methods: Industry Productivity, Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/inp/concepts.htm", "", "Defines sectoral output and the measurement boundary for BLS industries.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
