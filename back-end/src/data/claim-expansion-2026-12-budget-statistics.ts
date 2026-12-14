import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:21:00.000Z";
const topicSlug = "economics-and-social-policy";

export const budgetStatisticsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-smaller-federal-deficit-mean-the-national-debt-fell",
		title: "Does a smaller federal deficit mean the national debt fell?",
		bottomLine: "No. A deficit is the amount by which federal spending exceeds receipts over a period. Debt is the amount outstanding at a point in time. A smaller deficit can still add to debt, just as borrowing less this year can still leave more outstanding than last year.",
		stableCore: [
			"A deficit falling from 100 to 50 remains a deficit, rather than turning into a surplus.",
			"The change in federal debt need not match the deficit exactly because Treasury cash balances and other financing transactions can change."
		],
		openQuestions: [
			"Is the comparison an annual budget balance or a debt balance as of a date?",
			"Which definition of federal debt is being reported?"
		],
		whatWouldChangeMinds: ["Compare the fiscal-year deficit with the debt series and its financing reconciliation."],
		misconceptions: ["A falling deficit does not by itself mean that outstanding borrowing is being paid down."],
		editorSummary: "The federal deficit is a flow while outstanding debt is a stock.",
		population: "U.S. federal deficit and debt reporting.",
		scope: "Distinguish a decline in the annual shortfall from a decline in debt.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Financing adjustments matter when reconciling specific time periods.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("National Deficit", "U.S. Department of the Treasury", undefined, "https://fiscaldata.treasury.gov/americas-finance-guide/national-deficit/", "", "Distinguishes the amount of an annual deficit from outstanding federal debt.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding the National Debt", "U.S. Department of the Treasury", undefined, "https://fiscaldata.treasury.gov/americas-finance-guide/national-debt/", "", "Describes accumulated outstanding borrowing and different categories of debt.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-debt-held-by-the-public-the-same-as-gross-federal-debt",
		title: "Is debt held by the public the same as gross federal debt?",
		bottomLine: "No. Gross federal debt includes both debt held by the public and Treasury debt held by federal government accounts. The two measures describe different boundaries of the same federal borrowing system.",
		stableCore: [
			"Debt held by the public includes securities held by domestic and foreign investors as well as the Federal Reserve under the federal reporting definition.",
			"Intragovernmental debt includes holdings of federal accounts such as trust funds. Treasury reports it separately."
		],
		openQuestions: [
			"Does the table show gross debt, debt held by the public or debt subject to limit?",
			"Is the comparison using the same date for every figure?"
		],
		whatWouldChangeMinds: ["Reconcile the components using the corresponding Treasury table before comparing totals."],
		misconceptions: ["Public debt in some dataset titles can refer to a broader total than the specific category called debt held by the public."],
		editorSummary: "Gross debt includes intragovernmental holdings as well as debt held by the public.",
		population: "U.S. Treasury debt statistics.",
		scope: "Separate two headline debt measures and avoid treating debt subject to limit as automatically identical.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Published totals differ by accounting boundary and reporting date.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Debt to the Penny", "U.S. Department of the Treasury", undefined, "https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/debt-to-the-penny", "", "Reports the separate components of total outstanding federal debt.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding the National Debt", "U.S. Department of the Treasury", undefined, "https://fiscaldata.treasury.gov/americas-finance-guide/national-debt/", "", "Explains debt holders and the distinction between public and intragovernmental holdings.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-debt-to-gdp-ratio-fall-while-government-debt-rises",
		title: "Can the debt-to-GDP ratio fall while government debt rises?",
		bottomLine: "Yes. The ratio divides outstanding debt by the size of the economy in current dollars. If the denominator rises faster than debt, the ratio falls. For example, debt can rise from 80 to 84 while GDP rises from 100 to 120, taking the ratio from 80% to 70%.",
		stableCore: [
			"Both amounts should be measured in the same currency and on compatible nominal bases.",
			"A lower ratio does not, by itself, tell you whether dollar interest payments fell or future borrowing became cheaper."
		],
		openQuestions: [
			"Which debt measure and GDP period were used?",
			"Did nominal GDP grow faster than outstanding debt?"
		],
		whatWouldChangeMinds: ["Compute and compare both the dollar debt level and the ratio using consistent dates and definitions."],
		misconceptions: ["A falling debt ratio does not necessarily imply a fall in dollar debt."],
		editorSummary: "Debt-to-GDP can decline when nominal output grows faster than debt.",
		population: "Government debt reported in dollars and as a share of nominal GDP.",
		scope: "Explain numerator and denominator effects without predicting debt sustainability.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Measures differ in coverage, and nominal GDP can grow because of prices, output or both.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Q-CRAFT User Guide", "International Monetary Fund", undefined, "https://www.imf.org/-/media/files/topics/fiscal/fiscal-risks/tool/qcraft-user-guidev10.pdf", "", "Describes how GDP growth affects the ratio alongside borrowing and interest.", "technical_reference", "supports", checkedAt),
			researchSource("The Budget and Economic Outlook: 2026 to 2036", "Congressional Budget Office", 2026, "https://www.cbo.gov/system/files/2026-02/61882-Outlook-2026.pdf", "", "Reports federal debt as a share of GDP and distinguishes debt from annual budget flows.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-federal-government-have-a-primary-surplus-and-an-overall-deficit",
		title: "Can the federal government have a primary surplus and an overall deficit?",
		bottomLine: "Yes. The primary balance leaves net interest out. If revenues exceed noninterest spending by 20, the primary surplus is 20. If net interest is 30, the overall balance is a deficit of 10.",
		stableCore: [
			"Net interest is the budget's interest measure after relevant offsets, rather than simply all gross interest payments.",
			"The primary balance helps show the gap between revenue and spending on items other than net interest."
		],
		openQuestions: [
			"Does the figure exclude net interest?",
			"Are interest and the budget balance measured over the same period?"
		],
		whatWouldChangeMinds: ["Reconcile the published balances and net interest figures under one accounting convention."],
		misconceptions: ["A primary surplus need not mean the entire budget took in more than it spent."],
		editorSummary: "Net interest can turn a primary surplus into an overall deficit.",
		population: "U.S. federal budget balances with and without net interest.",
		scope: "Explain the primary balance and its relation to the overall deficit.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Sign conventions and interest accounting should be checked before comparing sources.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Congressional Budget Office Glossary", "Congressional Budget Office", 2012, "https://www.cbo.gov/sites/default/files/cbofiles/attachments/glossary.pdf", "", "Defines the primary deficit or surplus as the balance excluding net interest.", "technical_reference", "supports", checkedAt),
			researchSource("The Budget and Economic Outlook: 2026 to 2036", "Congressional Budget Office", 2026, "https://www.cbo.gov/system/files/2026-02/61882-Outlook-2026.pdf", "", "Shows the primary balance and net interest separately in a federal budget outlook.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-federal-funding-obligation-mean-the-money-was-already-paid",
		title: "Does a federal funding obligation mean the money was already paid?",
		bottomLine: "No. An obligation records a commitment, such as signing a contract that requires payment. An outlay records payment. An agency can obligate funding in one fiscal year and pay it later as the work is performed.",
		stableCore: [
			"Budget authority is the legal authority to incur obligations. It is another step apart from the obligation and the later payment.",
			"A change to an earlier commitment can reduce reported obligations without necessarily reversing an equal payment that has already taken place."
		],
		openQuestions: [
			"Does the source show budget authority, obligations or outlays?",
			"Is the payment being compared with commitments from the same period or earlier years?"
		],
		whatWouldChangeMinds: ["Read the distinct committed and paid figures before equating an award announcement with cash out the door."],
		misconceptions: ["Announced or obligated funding is not a measure of cash already paid."],
		editorSummary: "Authority, commitments and payments can be recorded at different times.",
		population: "U.S. federal accounts and spending awards.",
		scope: "Separate announced, committed and paid amounts.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Timing varies by account, program and type of transaction.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Analyst’s Guide to Federal Spending Data", "U.S. Department of the Treasury", undefined, "https://www.usaspending.gov/federal-spending-guide", "", "Defines obligations, outlays and reductions to prior commitments in federal spending data.", "technical_reference", "supports", checkedAt),
			researchSource("Common Budgetary Terms Explained", "Congressional Budget Office", undefined, "https://www.cbo.gov/publication/57660", "", "Explains budget authority, agency obligations and resulting outlays.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-mandatory-spending-mean-lawmakers-can-never-change-it",
		title: "Does mandatory spending mean lawmakers can never change it?",
		bottomLine: "No. In the U.S. budget, mandatory spending is generally controlled by laws that set eligibility, benefits or other payment rules rather than by the annual amount approved for a discretionary program. Congress can change those underlying laws.",
		stableCore: [
			"Payments under an unchanged law may rise or fall as the number of eligible recipients or payment amounts change.",
			"The annual budget often shows mandatory spending, discretionary spending and net interest separately."
		],
		openQuestions: [
			"Which law or funding process controls the program?",
			"Is the proposed change to eligibility or payment rules, or to an annual appropriation?"
		],
		whatWouldChangeMinds: ["Check the governing funding mechanism instead of inferring that a category is fixed forever."],
		misconceptions: ["Mandatory describes the method of controlling spending, not whether future legislation can change it."],
		editorSummary: "Mandatory and discretionary describe different ways that lawmakers control federal spending.",
		population: "U.S. federal budget spending categories.",
		scope: "Explain the institutional classification rather than evaluate a specific program change.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Some programs have funding components governed by different mechanisms.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Common Budgetary Terms Explained", "Congressional Budget Office", undefined, "https://www.cbo.gov/publication/57660", "", "Defines mandatory and discretionary spending under U.S. budgeting conventions.", "technical_reference", "supports", checkedAt),
			researchSource("How CBO Develops the Budget Baseline", "Congressional Budget Office", undefined, "https://www.cbo.gov/publication/59085", "", "Explains how spending under statutory criteria enters the baseline separately from discretionary appropriations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-raising-the-us-debt-limit-authorize-new-government-spending",
		title: "Does raising the U.S. debt limit authorize new government spending?",
		bottomLine: "No. It changes Treasury's authority to borrow, not the laws that authorize programs or levy taxes. Borrowing lets Treasury finance obligations that result from spending and revenue decisions already in place.",
		stableCore: [
			"The limit applies to debt outstanding that is subject to the limit. It is not a cap on annual outlays.",
			"A law can change the debt limit and separately contain spending provisions, but those are different legal actions."
		],
		openQuestions: [
			"Does the provision change borrowing authority, budget authority or both through separate clauses?",
			"Which obligations are already in place?"
		],
		whatWouldChangeMinds: ["Read the budget and borrowing provisions separately rather than treating one as authority for the other."],
		misconceptions: ["Raising the borrowing cap does not alone create a new program or appropriation."],
		editorSummary: "The U.S. debt limit constrains financing, not the initial authorization of spending.",
		population: "U.S. federal borrowing under a statutory debt limit.",
		scope: "Separate debt-limit changes from decisions on spending and revenue.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Future legislative packages can combine distinct provisions, so the statutory text matters.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Debt Limit: Statutory Changes Could Avert the Risk of a Government Default and Potentially Widespread Consequences", "U.S. Government Accountability Office", 2024, "https://files.gao.gov/reports/GAO-25-107089/index.html", "", "Explains how the debt limit constrains financing previously made spending and revenue decisions.", "technical_reference", "supports", checkedAt),
			researchSource("Debt Limit: Prolonged Negotiations Increase Taxpayer Costs and Disrupt Financial Markets", "U.S. Government Accountability Office", 2026, "https://www.gao.gov/assets/890/885150.pdf", "", "Distinguishes additional borrowing authority from authorization to spend.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-us-federal-fiscal-year-start-in-january",
		title: "Does a U.S. federal fiscal year start in January?",
		bottomLine: "No. The federal fiscal year starts October 1 and ends September 30. It is named for the calendar year in which it ends, so October 2025 was in federal fiscal year 2026.",
		stableCore: [
			"A calendar-year summary and a federal fiscal-year summary cover different months, even when their labels use the same year number.",
			"Other governments or organizations may use different fiscal calendars."
		],
		openQuestions: [
			"Is the table labeled federal fiscal year or calendar year?",
			"Does the comparison use obligation dates, payment dates or another event date?"
		],
		whatWouldChangeMinds: ["Align the exact dates and the relevant transaction type before comparing yearly totals."],
		misconceptions: ["October falls in the next numbered federal fiscal year even though its calendar year has not changed."],
		editorSummary: "The U.S. federal budget uses an October-to-September reporting year.",
		population: "U.S. federal fiscal-year spending and revenue data.",
		scope: "Distinguish federal fiscal-year labels from calendar years and other fiscal calendars.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Different datasets can assign a transaction to a fiscal year based on different events.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Optimizing Transparency: USAspending Definitions", "U.S. Department of the Treasury", undefined, "https://fiscal.treasury.gov/system/files/files/gfmc/session-03-2024-gfmc-optimizing-transparency.pdf", "", "Defines the federal fiscal-year dates and uses transaction examples.", "technical_reference", "supports", checkedAt),
			researchSource("A Glossary of Terms Used in the Federal Budget Process", "U.S. Government Accountability Office", 2005, "https://www.gao.gov/assets/a76916.html", "", "Defines the federal fiscal year in budget reporting.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-congressional-budget-office-baseline-a-prediction-of-what-congress-will-pass",
		title: "Is a Congressional Budget Office baseline a prediction of what Congress will pass?",
		bottomLine: "No. The baseline projects spending and revenue using specified assumptions about current law. It gives lawmakers a benchmark against which to compare proposed legislation. It does not predict which bills will pass.",
		stableCore: [
			"The baseline follows statutory rules and budget conventions, so some assumptions are more specific than simply extending every policy unchanged.",
			"A reported saving relative to a baseline can coexist with an increase in actual spending if spending was projected to rise even more without the change."
		],
		openQuestions: [
			"Which baseline date and assumptions does the comparison use?",
			"Is the quoted amount a change from the baseline or from last year's actual spending?"
		],
		whatWouldChangeMinds: ["Compare the reference projection with the alternative policy and report both starting assumptions."],
		misconceptions: ["A baseline projection is not a direct statement of future enacted policy or of actual future spending."],
		editorSummary: "A budget baseline is a comparison benchmark driven by specified assumptions.",
		population: "Congressional Budget Office federal budget projections.",
		scope: "Distinguish baseline projections from legislative outcomes and historical totals.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Later policy and economic changes can alter both the baseline and realized outcomes.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("How CBO Develops the Budget Baseline", "Congressional Budget Office", undefined, "https://www.cbo.gov/publication/59085", "", "Explains statutory and methodological rules for CBO's baseline projections.", "technical_reference", "supports", checkedAt),
			researchSource("Budgetary Outcomes Under Alternative Assumptions About Spending and Revenues", "Congressional Budget Office", undefined, "https://www.cbo.gov/publication/60114", "", "Explains why baseline projections serve as a comparison benchmark and demonstrates alternatives.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-moving-into-a-higher-us-tax-bracket-tax-all-income-at-the-higher-rate",
		title: "Does moving into a higher U.S. tax bracket tax all income at the higher rate?",
		bottomLine: "No. Under the ordinary federal income tax schedule, the higher rate applies only to taxable income in the higher bracket. Taxable income in lower brackets remains subject to the lower rates.",
		stableCore: [
			"In a hypothetical system with a 10% bracket for the first 10,000 and 20% above that, taxable income of 11,000 would incur 1,200 before other adjustments, rather than 2,200.",
			"A bracket describes the schedule for taxable income. Credits, deductions and other taxes can affect the overall amount a household pays."
		],
		openQuestions: [
			"Is the figure a marginal bracket rate or an average tax rate?",
			"What income definition, year and filing category does the comparison use?"
		],
		whatWouldChangeMinds: ["Use the applicable bracket schedule rather than multiplying all income by the highest bracket rate."],
		misconceptions: ["Crossing an ordinary bracket threshold does not retroactively tax the previous layer at the new rate."],
		editorSummary: "Ordinary U.S. federal income tax applies rates in layers of taxable income.",
		population: "Ordinary U.S. individual federal income tax brackets.",
		scope: "Explain the bracket mechanism without estimating anyone's tax liability or benefit eligibility.",
		excludedEvidence: ["Exclude individual tax advice, current budget forecasts and policy evaluations based only on these definitions."],
		uncertainty: "Other provisions, credits or taxes can create different effective marginal rates.",
		searchDatabases: ["Public federal budget, spending, fiscal data and tax methodology references"],
		sources: [
			researchSource("Federal Income Tax Rates and Brackets", "Internal Revenue Service", undefined, "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets", "", "States that only taxable income in the new bracket faces the higher rate.", "technical_reference", "supports", checkedAt),
			researchSource("26 U.S.C. Section 1: Tax Imposed", "Office of the Law Revision Counsel", undefined, "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title26-section1", "", "Provides federal income tax schedules that apply rates to defined taxable-income ranges.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
