import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:53:08.000Z";
const topicSlug = "economics-and-social-policy";

export const laborMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-you-have-to-collect-benefits-to-be-counted-as-unemployed",
		title: "Do you have to collect benefits to be counted as unemployed?",
		bottomLine: "No. The U.S. unemployment rate comes from a household survey. The survey uses work status, availability and usually recent job search. It does not require anyone to have filed for or received unemployment benefits.",
		stableCore: [
			"Benefit claims are administrative records, not the source of the headline household unemployment count.",
			"Someone looking for a first job can meet the survey definition without receiving benefits."
		],
		openQuestions: [
			"Is the report about benefit claimants or survey-defined unemployment?",
			"Are the periods and populations comparable?"
		],
		whatWouldChangeMinds: ["Use the household survey for the unemployment rate and claims records for benefits activity."],
		misconceptions: ["People who exhaust benefits are not automatically removed from the unemployment count."],
		editorSummary: "Survey unemployment and unemployment insurance receipt are different measures.",
		population: "U.S. headline unemployment and unemployment insurance statistics.",
		scope: "Distinguish survey classification from benefit program participation.",
		excludedEvidence: ["Exclude evaluating any individual’s entitlement to benefits."],
		uncertainty: "Administrative conditions and reporting periods can differ from the survey.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Unemployment Insurance Applicants and Benefit Recipients: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/ui-applicants-and-benefit-recipients-faqs.htm", "", "States that receiving or applying for benefits is not part of the standard survey classification.", "technical_reference", "supports", checkedAt),
			researchSource("State Unemployment Insurance Benefits", "U.S. Department of Labor", undefined, "https://oui.doleta.gov/unemploy/uifactsheet.asp", "", "Describes a separate program with application and continued eligibility requirements.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-someone-on-temporary-layoff-count-as-unemployed-without-job-hunting",
		title: "Can someone on temporary layoff count as unemployed without job hunting?",
		bottomLine: "Yes. The U.S. household survey has an exception to its usual job-search requirement. Someone without work during the reference week who is available and expects recall from a temporary layoff can count as unemployed even without a recent job search.",
		stableCore: [
			"The exception applies to expected recall from the job, not simply to anyone planning to return to work someday.",
			"A person temporarily absent from an ongoing job for vacation or illness can instead count as employed."
		],
		openQuestions: [
			"Is the person on temporary layoff and expecting recall?",
			"Was the person available for work under the survey definition?"
		],
		whatWouldChangeMinds: ["Check the survey’s layoff and job-absence classifications rather than inferring status from the lack of a job search."],
		misconceptions: ["No recent search does not rule out unemployment when the recall exception applies."],
		editorSummary: "Expected recall is an exception to the usual active-search requirement.",
		population: "U.S. household survey respondents on temporary layoff.",
		scope: "Describe the recall exception and distinguish it from ordinary absence.",
		excludedEvidence: ["Exclude benefit eligibility and private employment agreements."],
		uncertainty: "Survey classification depends on the specific answers and reference week.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("How the Government Measures Unemployment", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/cps_htgm.htm", "", "Explains the exception for workers expecting recall from temporary layoff.", "technical_reference", "supports", checkedAt),
			researchSource("Current Population Survey Handbook of Methods", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/cps/pdf/cps.pdf", "", "Documents the availability and job-search rules and the temporary-layoff exception.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-average-unemployment-duration-tell-you-how-long-people-take-to-find-jobs",
		title: "Does average unemployment duration tell you how long people take to find jobs?",
		bottomLine: "Not directly. The headline duration measure describes how long people who are unemployed now have been looking for work or waiting for recall. Those spells are still in progress. It does not measure the total time it ultimately took a group of people to find jobs.",
		stableCore: [
			"People who already found work are no longer included among the currently unemployed.",
			"A spell can end because someone stops searching, not only because someone is hired."
		],
		openQuestions: [
			"Is the statistic based on ongoing spells or spells that have ended?",
			"Does the outcome distinguish a new job from leaving the labor force?"
		],
		whatWouldChangeMinds: ["Use follow-up data on individual spells to measure how long they last and what ends them."],
		misconceptions: ["A mean for people unemployed today is not a forecast of how long each will remain unemployed."],
		editorSummary: "Published duration is time elapsed in ongoing spells, not time to reemployment.",
		population: "U.S. household survey duration of unemployment.",
		scope: "Distinguish the elapsed duration of current spells from completed durations.",
		excludedEvidence: ["Exclude applying a current average to predict an individual outcome."],
		uncertainty: "The mix of newly unemployed people and those with longer spells can shift quickly.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Current Population Survey: Concepts and Definitions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/definitions.htm", "", "Defines duration for active job seekers and people waiting for recall.", "technical_reference", "supports", checkedAt),
			researchSource("Current Population Survey Handbook of Methods", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/cps/pdf/cps.pdf", "", "Explicitly distinguishes still-in-progress spells from completed spells.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-online-job-ad-count-as-a-us-job-opening",
		title: "Does every online job ad count as a U.S. job opening?",
		bottomLine: "No. The Job Openings and Labor Turnover Survey asks employers about positions that are open at month’s end. A specific job must exist, it must be able to start within 30 days, and the establishment must be actively recruiting from outside that location. An ad by itself does not establish those conditions.",
		stableCore: [
			"Employers can recruit without an online advertisement.",
			"Multiple ads can describe one position, and one ad can be used to recruit for several positions."
		],
		openQuestions: [
			"Is the number derived from an employer survey or from postings?",
			"Were there specific openings that could start within the survey’s time limit?"
		],
		whatWouldChangeMinds: ["Compare the employer survey definition with how the postings were collected and counted."],
		misconceptions: ["An online posting is not automatically a distinct official vacancy."],
		editorSummary: "Official vacancies are positions meeting survey criteria, not a tally of internet ads.",
		population: "U.S. Job Openings and Labor Turnover Survey and online advertisements.",
		scope: "Explain the official vacancy criteria.",
		excludedEvidence: ["Exclude judging whether a particular posting reflects a genuine opening."],
		uncertainty: "Recruiting practices and reporting methods differ among employers.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Job Openings and Labor Turnover Survey: Series Definitions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/help/one_screen/jt.htm", "", "Sets out the three conditions for a position to count as a job opening.", "technical_reference", "supports", checkedAt),
			researchSource("Job Openings and Labor Turnover Survey: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/jlt/jltfaq.htm", "", "Explains active recruiting and the reference date for job openings.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-monthly-hires-outnumber-the-job-openings-reported-for-the-same-month",
		title: "Can monthly hires outnumber the job openings reported for the same month?",
		bottomLine: "Yes. Hires count additions to payroll over the entire month. Openings count positions still vacant on the last business day. A job opened and filled early in the month can contribute to hires without appearing in the month-end vacancy count.",
		stableCore: [
			"The two numbers use different reference periods: a monthly flow and a point-in-time total.",
			"Positions filled before the reference date are not vacancies on that date."
		],
		openQuestions: [
			"Were the figures measured for the same industry and month?",
			"Is the vacancy count a snapshot or cumulative postings?"
		],
		whatWouldChangeMinds: ["Compare the reporting periods and, for vacancy turnover, follow jobs from opening to hire."],
		misconceptions: ["There is no rule that the monthly hire total must be below the vacancy snapshot."],
		editorSummary: "Monthly hires and end-of-month vacancies measure different things.",
		population: "U.S. employer reports of job openings and hires.",
		scope: "Distinguish flows over time from a snapshot at a specific date.",
		excludedEvidence: ["Exclude inferring time-to-hire by dividing one published figure by the other alone."],
		uncertainty: "Seasonal patterns and survey errors can also affect the comparison.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Job Openings and Labor Turnover Survey: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/jlt/jltfaq.htm", "", "Specifies the different reference periods for openings and hires.", "technical_reference", "supports", checkedAt),
			researchSource("Job Openings and Labor Turnover Survey: Reporting Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/jlt/jltprovq.htm", "", "Clarifies how an establishment reports when a person has accepted an offer but not started.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-us-quits-statistics-count-retirement-as-quitting",
		title: "Do U.S. quits statistics count retirement as quitting?",
		bottomLine: "No. In the Job Openings and Labor Turnover Survey, quits are voluntary departures but exclude retirements and transfers to another location of the same employer. Those can appear in other separations. A quit also does not tell you whether the worker became unemployed or moved straight to another job.",
		stableCore: [
			"The employer survey reports types of separations, not the worker’s next labor-force status.",
			"Layoffs and discharges are a separate category from quits."
		],
		openQuestions: [
			"Is the series for quits only or all separations?",
			"Is there a worker survey that tracks what happened after departure?"
		],
		whatWouldChangeMinds: ["Check the classification and use linked worker data for outcomes after the departure."],
		misconceptions: ["A rise in quits is not a count of people becoming unemployed."],
		editorSummary: "The quits category excludes retirement and does not show where workers went next.",
		population: "U.S. employer-reported quits and other separations.",
		scope: "Distinguish voluntary quits, other separations and worker destinations.",
		excludedEvidence: ["Exclude diagnosing the causes of changing quits from counts alone."],
		uncertainty: "Reported categories depend on the establishment and the kind of separation.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Job Openings and Labor Turnover Survey: Frequently Asked Questions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/jlt/jltfaq.htm", "", "Defines quits, layoffs and other separations as distinct employer reports.", "technical_reference", "supports", checkedAt),
			researchSource("Job Openings and Labor Turnover: Technical Note", "U.S. Bureau of Labor Statistics", 2021, "https://www.bls.gov/news.release/archives/jolts_03112021.pdf", "", "Explicitly excludes retirement and transfers to other locations from quits.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-average-hourly-earnings-rise-without-workers-getting-raises",
		title: "Can average hourly earnings rise without workers getting raises?",
		bottomLine: "Yes. If lower-paid jobs account for fewer of the hours, higher-paid jobs make up a larger share of what remains. The published average can rise even if nobody’s pay rate changes. Overtime premiums can also move average earnings without changing base rates.",
		stableCore: [
			"The U.S. payroll average is based on aggregate earnings and hours rather than following the same individual workers.",
			"Changing the mix of industries can shift the aggregate even when their typical rates stay the same."
		],
		openQuestions: [
			"Did the share of hours in low- and high-paying jobs change?",
			"Do fixed-weight indexes or matched-worker series show a similar increase?"
		],
		whatWouldChangeMinds: ["Compare a measure designed to limit shifts in industry and occupational weights with the headline average."],
		misconceptions: ["Rising average earnings do not prove that a typical individual received a raise."],
		editorSummary: "Pay averages can change when the jobs or hours included in the calculation change.",
		population: "Average hourly earnings in U.S. establishment data.",
		scope: "Explain how the mix of jobs can affect a payroll average.",
		excludedEvidence: ["Exclude inferring individual raises or earnings distributions from the mean."],
		uncertainty: "The relative contribution of pay rates, hours and job mix varies by period.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Current Employment Statistics: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/ces/concepts.htm", "", "Explains that the composition of employment and premium pay both affect average hourly earnings.", "technical_reference", "supports", checkedAt),
			researchSource("Index Numbers and Percent Changes: Understanding the Employment Cost Index", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/eci/factsheets/understanding-index-numbers-and-percent-changes-factsheet.htm", "", "Describes an index designed to track costs without the effect of shifts across industries and occupations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-average-hourly-pay-measure-everything-an-employer-spends-on-compensation",
		title: "Does average hourly pay measure everything an employer spends on compensation?",
		bottomLine: "No. The U.S. payroll average for hourly earnings does not include employer-paid benefits such as health insurance and retirement contributions. Employer compensation statistics include both pay and benefit costs, so those totals can move differently.",
		stableCore: [
			"Employer cost and take-home pay answer different questions.",
			"A benefit’s cost to an employer is not necessarily the same as its value to a worker."
		],
		openQuestions: [
			"Does the figure include wages only or total compensation?",
			"Are the two figures measured for the same workers and hours?"
		],
		whatWouldChangeMinds: ["Compare the definitions and benefit categories before using pay figures to estimate employer costs."],
		misconceptions: ["An hourly earnings figure does not fully represent the cost of employing a worker."],
		editorSummary: "Employer compensation measures include costs that payroll earnings omit.",
		population: "U.S. payroll earnings and employer costs for employee compensation.",
		scope: "Distinguish cash earnings from the cost of the compensation package.",
		excludedEvidence: ["Exclude inferring an individual’s benefit value or take-home pay from aggregate costs."],
		uncertainty: "Series coverage and the hours used as denominators can differ.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Current Employment Statistics: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/ces/concepts.htm", "", "Lists employer benefits and some other costs excluded from average hourly earnings.", "technical_reference", "supports", checkedAt),
			researchSource("Employer Costs for Employee Compensation", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/ecec/", "", "Separates wages and salaries from employer-paid benefits within total compensation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-the-hours-in-us-payroll-statistics-mean-only-hours-actually-worked",
		title: "Do the hours in U.S. payroll statistics mean only hours actually worked?",
		bottomLine: "No. The payroll survey counts hours paid, which can include paid vacation, holidays and sick leave. Productivity statistics aim to measure hours worked, so they exclude paid time off. Both figures can be useful, but they are not interchangeable.",
		stableCore: [
			"Work can also differ from usual scheduled hours because of unpaid absence or extra time.",
			"The choice of measure matters when interpreting earnings per paid hour versus output per worked hour."
		],
		openQuestions: [
			"Does the report use hours paid, worked or scheduled?",
			"How is paid leave handled in the figures being compared?"
		],
		whatWouldChangeMinds: ["Check the hours definition before using the data as an input to a productivity estimate."],
		misconceptions: ["Paid hours are not a direct count of time spent producing goods or services."],
		editorSummary: "Payroll hours can include paid leave; labor productivity uses time worked.",
		population: "U.S. establishment survey hours and productivity measures.",
		scope: "Distinguish compensated time from work time.",
		excludedEvidence: ["Exclude classifying individual employment rights or payroll rules."],
		uncertainty: "Adjustments and data sources vary across sectors.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Current Employment Statistics: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/ces/concepts.htm", "", "Defines the covered paid hours, including holiday, vacation and sick leave.", "technical_reference", "supports", checkedAt),
			researchSource("Major Sector Productivity and Costs: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/msp/concepts.htm", "", "Explains why hours paid for leave are excluded from productive hours.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-overall-labor-force-participation-fall-while-prime-age-participation-holds-steady",
		title: "Can overall labor force participation fall while prime-age participation holds steady?",
		bottomLine: "Yes. The overall rate depends on both each age group’s participation and how large each group is. If more of the population moves into older age groups with lower participation, the overall rate can fall even while participation among people aged 25 to 54 stays steady.",
		stableCore: [
			"Prime-age statistics focus on people aged 25 to 54.",
			"Different age groups can experience different changes at the same time."
		],
		openQuestions: [
			"Did the age mix change over the period?",
			"Do changes within age groups account for part of the overall difference?"
		],
		whatWouldChangeMinds: ["Compare age-specific rates and population weights to separate their contributions."],
		misconceptions: ["A lower overall rate does not imply that participation fell in every age group."],
		editorSummary: "Population aging can change the overall participation rate even with steady prime-age behavior.",
		population: "U.S. labor force participation by age group.",
		scope: "Explain composition effects without assigning a cause to any current change.",
		excludedEvidence: ["Exclude treating age structure as the only possible driver of participation."],
		uncertainty: "Other age-specific and demographic changes may affect the total.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Why Did Labor Force Nonparticipation Increase from 1999 to 2022?", "U.S. Bureau of Labor Statistics", 2024, "https://www.bls.gov/opub/mlr/2024/article/why-did-labor-force-nonparticipation-increase-from-1999-to-2022.htm", "", "Discusses how population aging contributed to overall nonparticipation in a historical period.", "technical_reference", "supports", checkedAt),
			researchSource("Employment Status by Age, Sex, and Race", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/cpsaat03.htm", "", "Shows comparable employment and participation measures by age group.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-striking-workers-count-as-employed-in-one-us-survey-but-not-on-payrolls",
		title: "Can striking workers count as employed in one U.S. survey but not on payrolls?",
		bottomLine: "Yes. The household survey usually counts workers away from their jobs because of their own labor dispute as employed. The establishment survey can exclude a worker who receives no pay for the entire reference pay period. The same strike can show up differently in the two reports.",
		stableCore: [
			"The household reference week and the employer’s pay period are not necessarily the same length.",
			"Workers laid off indirectly because of a dispute can be classified differently from those directly taking part."
		],
		openQuestions: [
			"Was the worker directly involved in the strike or laid off because of it?",
			"Did the worker receive pay for any part of the reference pay period?"
		],
		whatWouldChangeMinds: ["Compare pay status and survey timing before attributing a difference to strike activity."],
		misconceptions: ["Leaving the payroll count during a strike does not show that the worker’s job ended."],
		editorSummary: "Strike absences can be employment in household data but absent from an unpaid employer payroll period.",
		population: "Workers directly affected by labor disputes in U.S. employment surveys.",
		scope: "Compare the classification rules without analyzing a specific dispute.",
		excludedEvidence: ["Exclude treating all indirectly affected workers as directly striking."],
		uncertainty: "The measured impact depends on reference timing, pay and reason for absence.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Strikes and Lockouts in Current Population Survey Data", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/labor-force/strikes.htm", "", "Explains household classification of workers directly or indirectly affected by a labor dispute.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding the Employment Measures from the CPS and CES Survey", "U.S. Bureau of Labor Statistics", 2006, "https://www.bls.gov/opub/mlr/2006/02/art2full.pdf", "", "Describes the different payroll treatment of unpaid work stoppages spanning the pay period.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-someone-go-from-outside-the-labor-force-straight-into-employment",
		title: "Can someone go from outside the labor force straight into employment?",
		bottomLine: "Yes. Between two monthly household survey interviews, someone can go from neither working nor looking for work to being employed. They do not need to be recorded as unemployed along the way. The monthly data track the observed states, not every day in between.",
		stableCore: [
			"The official research series distinguishes employment gains from unemployment and from outside the labor force.",
			"A change observed between two interviews does not show every possible intermediate event."
		],
		openQuestions: [
			"Does the figure come from linked respondents or from changes in aggregate totals?",
			"Was the transition observed between monthly snapshots?"
		],
		whatWouldChangeMinds: ["Use linked survey observations to distinguish which labor-force states people moved from."],
		misconceptions: ["A rise in employment need not come entirely from people previously counted as unemployed."],
		editorSummary: "Labor force flow data show people entering employment from more than one starting state.",
		population: "U.S. monthly household survey labor-force transitions.",
		scope: "Distinguish an observed transition from a complete personal history.",
		excludedEvidence: ["Exclude inferring the reason a particular person changed status."],
		uncertainty: "Monthly matching and sampling limit what the research estimates can show.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Research Series on Labor Force Status Flows", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/cps_flows.htm", "", "Defines the separate movements from unemployment and from outside the labor force into employment.", "technical_reference", "supports", checkedAt),
			researchSource("Analyzing CPS Data Using Gross Flows", "U.S. Bureau of Labor Statistics", 2005, "https://www.bls.gov/opub/mlr/2005/09/art2full.pdf", "", "Explains how monthly matched respondents are used to estimate labor-force transitions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-someone-count-as-a-full-time-worker-during-a-short-workweek",
		title: "Can someone count as a full-time worker during a short workweek?",
		bottomLine: "Yes. The U.S. household survey distinguishes usual hours from actual hours that week. A worker usually putting in at least 35 hours can still be classified as usually full time during a week shortened by a holiday or other absence. Tables based on actual hours can classify the same week differently.",
		stableCore: [
			"Usual and actual hours are separate questions in the household survey.",
			"An earnings table can use usual hours at the main job even when a person works several jobs."
		],
		openQuestions: [
			"Does the table use usual or actual hours?",
			"Does the definition apply to the main job or hours across jobs?"
		],
		whatWouldChangeMinds: ["Check the hours concept and the table’s coverage before comparing full-time statistics."],
		misconceptions: ["Working less than 35 hours in one week does not automatically change a person’s usual schedule category."],
		editorSummary: "A short reference week can coexist with a normally full-time schedule.",
		population: "U.S. household survey work-hour and earnings statistics.",
		scope: "Distinguish usual full-time status from hours actually worked in one week.",
		excludedEvidence: ["Exclude applying the survey’s threshold to employment law or employer benefits."],
		uncertainty: "Classifications vary by published series and job coverage.",
		searchDatabases: ["U.S. Bureau of Labor Statistics survey handbooks, research series and U.S. Department of Labor documentation"],
		sources: [
			researchSource("Current Population Survey: Concepts and Definitions", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/definitions.htm", "", "Defines usual and actual hours and describes full-time and part-time classifications.", "technical_reference", "supports", checkedAt),
			researchSource("Frequently Asked Questions About Earnings Data from the Current Population Survey", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/cps/earnings-faqs.htm", "", "Explains how usual full-time hours at the main job define the group for usual weekly earnings.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
