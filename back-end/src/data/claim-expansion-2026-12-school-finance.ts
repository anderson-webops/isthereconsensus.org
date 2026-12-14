import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:45:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function schoolFinanceEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "education-and-learning",
		searchDatabases: ["Census Bureau School System Finances survey and NCES district, school and state finance survey documentation"],
		excludedEvidence: ["Exclude higher education finance and claims about student outcomes inferred from spending totals alone."]
	}, checkedAt);
}

export const schoolFinanceClaims = [
	schoolFinanceEntry({
		slug: "does-every-school-spending-per-pupil-figure-use-enrollment",
		title: "Does every school spending per pupil figure use enrollment?",
		bottomLine: "No. Common U.S. public school spending tables use fall enrollment. An NCES measure used for some federal allocations instead divides defined net current expenditures by average daily attendance. Two figures described as spending per pupil can differ because their spending categories and denominators differ.",
		stableCore: ["Fall membership is a count at a point in the school year.", "Average daily attendance measures attendance over the school year."],
		openQuestions: ["Which spending categories does the numerator include?", "Does the denominator use enrollment or attendance?"],
		whatWouldChangeMinds: ["Compare both the spending definition and the student denominator."],
		misconceptions: ["The phrase per pupil does not guarantee a common calculation."],
		editorSummary: "Fall membership is a count at a point in the school year.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Which spending categories does the numerator include?",
		uncertainty: "Different series can use different exclusions as well as denominators.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("National Public Education Financial Survey Reporting Instructions", "National Center for Education Statistics", "https://surveys.nces.ed.gov/ccdnpefs/Content/NPEFSmanual.pdf#page=8", "Defines the net current expenditure and attendance inputs for the state per-pupil amount.")
		]
	}),
	schoolFinanceEntry({
		slug: "can-school-spending-per-pupil-rise-when-total-spending-is-flat",
		title: "Can school spending per pupil rise when total spending is flat?",
		bottomLine: "Yes. If a district spends $10 million on current operations for 1,000 students, that is $10,000 per pupil. If the same spending covers 900 students, it is about $11,111 per pupil. The increase in the ratio does not establish that the total budget grew or that every service improved.",
		stableCore: ["The spending total is divided by a student count.", "A smaller denominator can raise the ratio by itself."],
		openQuestions: ["Did total spending change?", "Did the student count change or did its definition change?"],
		whatWouldChangeMinds: ["Compare the spending numerator and student denominator separately."],
		misconceptions: ["A higher ratio does not show that the district spent more in total."],
		editorSummary: "The spending total is divided by a student count.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Did total spending change?",
		uncertainty: "These illustrative counts hold spending and accounting coverage fixed.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("Condition of Education: Public School Expenditures", "National Center for Education Statistics", "https://nces.ed.gov/programs/coe/pdf/2024/cmb_508c.pdf", "Documents public school expenditures per pupil and the covered functions.")
		]
	}),
	schoolFinanceEntry({
		slug: "does-state-spending-per-pupil-equal-the-average-of-district-figures",
		title: "Does statewide spending per pupil equal the simple average of district figures?",
		bottomLine: "Only in special cases. To compute a per-pupil figure from a common set of district data, divide the combined spending by the combined pupil count. An average that gives equal weight to every district answers a different question: what was the average district's rate? A large district affects the first result more than a small one.",
		stableCore: ["A pooled ratio weights district rates by pupil count.", "An unweighted average gives each district the same influence."],
		openQuestions: ["Is the question about students statewide or districts as units?", "Do the district rows cover the same costs as the aggregate?"],
		whatWouldChangeMinds: ["Pool matching expenditures and pupils or use the published aggregate with its documentation."],
		misconceptions: ["A simple average of district rates need not reproduce a statewide figure."],
		editorSummary: "A pooled ratio weights district rates by pupil count.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Is the question about students statewide or districts as units?",
		uncertainty: "Published state totals can also handle cross-district payments differently.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("FY 2024 Annual Survey of School System Finances Results", "U.S. Census Bureau", "https://www.census.gov/newsroom/press-releases/2026/school-system-finances.html", "Reports fiscal-year totals, spending rates and revenue categories.")
		]
	}),
	schoolFinanceEntry({
		slug: "does-federal-school-funding-become-state-funding-if-it-passes-through-a-state",
		title: "Does federal school funding become state funding if it passes through a state agency?",
		bottomLine: "No. In U.S. school finance statistics, federal revenue can include money passed on by a state agency as well as money paid directly by a federal agency. The source of the funds and the organization delivering them are separate facts. A transfer from the state does not by itself establish that the state provided the money.",
		stableCore: ["Federal revenue includes eligible funds received through intermediaries.", "The original source and the delivery channel can differ."],
		openQuestions: ["Which program originally supplied the funds?", "How does the table classify pass-through grants?"],
		whatWouldChangeMinds: ["Check the revenue code and the program before assigning a funding source."],
		misconceptions: ["Money received from a state agency is not always revenue from state sources."],
		editorSummary: "Federal revenue includes eligible funds received through intermediaries.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Which program originally supplied the funds?",
		uncertainty: "Check the agency's definitions for any special program categories.",
		sources: [
			reference("Revenues and Expenditures for Public Elementary and Secondary School Districts, FY 2022", "National Center for Education Statistics", "https://nces.ed.gov/pubs2024/2024309.pdf#page=48", "Defines local and federal revenue and the fall membership count."),
			reference("School District Finance Survey Reporting Instructions", "National Center for Education Statistics", "https://nces.ed.gov/ccd/pdf/2024310_FY22F33_Documentation.pdf#page=133", "Describes federal funds distributed through states and spending functions.")
		]
	}),
	schoolFinanceEntry({
		slug: "does-local-school-revenue-all-come-from-property-taxes",
		title: "Does all local school revenue come from property taxes?",
		bottomLine: "No. Property taxes are one local source in U.S. school finance tables. The local revenue category can also include other taxes, receipts from school activities and fees, depending on the system. The local share therefore does not tell you the property-tax share by itself.",
		stableCore: ["Property taxes are a distinct revenue component.", "Other local receipts can also be part of the total."],
		openQuestions: ["Which local tax and nontax categories are reported?", "Does the system receive money from a parent government?"],
		whatWouldChangeMinds: ["Use the property-tax line and the stated revenue denominator."],
		misconceptions: ["Local revenue is not an alias for property-tax receipts."],
		editorSummary: "Property taxes are a distinct revenue component.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Which local tax and nontax categories are reported?",
		uncertainty: "The mix of local revenue sources varies by system and reporting rules.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("Revenues and Expenditures for Public Elementary and Secondary School Districts, FY 2022", "National Center for Education Statistics", "https://nces.ed.gov/pubs2024/2024309.pdf#page=48", "Defines local and federal revenue and the fall membership count.")
		]
	}),
	schoolFinanceEntry({
		slug: "does-school-instruction-spending-mean-teacher-pay-only",
		title: "Does school instruction spending mean only teacher pay?",
		bottomLine: "No. U.S. district finance tables can report instruction spending separately from instructional salaries. The broader category can include employee benefits and instructional supplies, among other costs. A change in total instruction spending does not reveal how much teachers' pay changed.",
		stableCore: ["Instruction is a spending function rather than a single pay line.", "Salaries and benefits are distinguishable spending categories."],
		openQuestions: ["Is the table reporting the function total or just salaries?", "Which costs changed between the two years?"],
		whatWouldChangeMinds: ["Use the appropriate salaries line if the question concerns pay."],
		misconceptions: ["Instruction spending and teacher compensation are not interchangeable totals."],
		editorSummary: "Instruction is a spending function rather than a single pay line.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Is the table reporting the function total or just salaries?",
		uncertainty: "Accounting categories differ from individual payroll records.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("Information on School District Finance Survey Data", "National Center for Education Statistics", "https://nces.ed.gov/ccd/f33ageninfo.asp", "Distinguishes spending functions, salary amounts and employee benefits.")
		]
	}),
	schoolFinanceEntry({
		slug: "can-a-state-pay-school-costs-without-sending-cash-to-the-district",
		title: "Can a state pay school costs without sending cash to the district?",
		bottomLine: "Yes. A state can make payments on behalf of a district, such as certain employer contributions. Federal school finance reports can include these amounts even if no matching cash passed through the district's account. When comparing reports, check whether each includes costs paid on the district's behalf.",
		stableCore: ["Direct district payments and payments on its behalf are separate flows.", "Including on-behalf payments changes what the reported total captures."],
		openQuestions: ["Are on-behalf amounts available at district level?", "Does the dataset include or separately identify them?"],
		whatWouldChangeMinds: ["Match the treatment of on-behalf costs before comparing districts."],
		misconceptions: ["The district's cash outflow is not always the whole amount spent on its behalf."],
		editorSummary: "Direct district payments and payments on its behalf are separate flows.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Are on-behalf amounts available at district level?",
		uncertainty: "Coverage and classification can differ between state and district tables.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("School District Finance Survey Documentation, FY 2023", "National Center for Education Statistics", "https://nces.ed.gov/ccd/pdf/2025306.pdf#page=8", "Explains treatment of expenditures made by states for or on behalf of school systems.")
		]
	}),
	schoolFinanceEntry({
		slug: "is-school-district-debt-outstanding-annual-spending",
		title: "Is a school district’s outstanding debt part of its annual spending total?",
		bottomLine: "No. Outstanding debt is the unpaid amount at the end of the fiscal year. Expenditures are amounts recorded over the year, and interest on debt is a separate expenditure category. A district can have a large balance of debt without spending that whole amount in the current year.",
		stableCore: ["Outstanding debt is a balance at a date.", "Interest expenditure measures a cost during a period."],
		openQuestions: ["Does the number describe the debt balance or a payment?", "Which fiscal period does it cover?"],
		whatWouldChangeMinds: ["Compare balance with balance and annual amounts with annual amounts."],
		misconceptions: ["A debt balance is not a bill for the whole amount that year."],
		editorSummary: "Outstanding debt is a balance at a date.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Does the number describe the debt balance or a payment?",
		uncertainty: "Reported balances do not describe the repayment schedule by themselves.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("FY 2024 Annual Survey of School System Finances Results", "U.S. Census Bureau", "https://www.census.gov/newsroom/press-releases/2026/school-system-finances.html", "Reports fiscal-year totals, spending rates and revenue categories.")
		]
	}),
	schoolFinanceEntry({
		slug: "can-adding-district-school-payments-double-count-spending",
		title: "Can adding district school payments double-count spending?",
		bottomLine: "Yes. A district may pay another public district for tuition or a service, and the receiving district may also record spending to provide it. The Census school finance tables include payments to other school systems in individual system tables but exclude those payments from state aggregate tables. Adding raw district lines can therefore produce a different total.",
		stableCore: ["A payment between systems is shown in the paying system's data.", "State aggregate presentation treats these payments differently."],
		openQuestions: ["Is the analysis about one system or the whole state?", "Are payments to other public systems included in the rows being added?"],
		whatWouldChangeMinds: ["Use the aggregate or reconcile intersystem payments explicitly."],
		misconceptions: ["A sum of published district figures need not reproduce a published state total."],
		editorSummary: "A payment between systems is shown in the paying system's data.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Is the analysis about one system or the whole state?",
		uncertainty: "The exact adjustment depends on the table and the category being compared.",
		sources: [
			reference("Annual Survey of School System Finances Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "Defines enrollment, finance categories and the treatment of payments between systems."),
			reference("Annual Survey of School System Finances Methodology", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/school-finances/technical-documentation/methodology.html", "Explains finance collection and the construction of published data.")
		]
	}),
	schoolFinanceEntry({
		slug: "is-the-comparable-wage-index-a-measure-of-what-teachers-are-paid",
		title: "Is the Comparable Wage Index for Teachers a measure of what teachers are paid?",
		bottomLine: "No. The NCES index estimates regional wage differences using college graduates outside pre-K through grade 12 education. Researchers can use it to compare school spending in different labor markets. It is not a district's teacher salary figure, and it does not measure differences in every cost a district faces.",
		stableCore: ["The index uses wages outside the school sector as a benchmark.", "It helps compare labor costs across locations."],
		openQuestions: ["Which labor market does the index value represent?", "How much of the spending being compared is labor-related?"],
		whatWouldChangeMinds: ["Use actual salary data for pay questions and the wage index for a regional cost adjustment."],
		misconceptions: ["The index is not a price list for all school resources."],
		editorSummary: "The index uses wages outside the school sector as a benchmark.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Which labor market does the index value represent?",
		uncertainty: "The index is experimental and geographic labor markets can cross boundaries.",
		sources: [
			reference("Comparable Wage Index for Teachers", "National Center for Education Statistics", "https://nces.ed.gov/programs/edge/economic/teacherwage", "Describes the experimental index and its use for geographic comparisons."),
			reference("American Community Survey Comparable Wage Index for Teachers Documentation", "National Center for Education Statistics", "https://nces.ed.gov/programs/edge/docs/EDGE_ACS_CWIFT_FILEDOC.pdf#page=7", "Explains the method and its limitations for nonlabor costs.")
		]
	}),
	schoolFinanceEntry({
		slug: "does-the-district-spending-average-tell-you-what-each-school-spends",
		title: "Does district spending per pupil tell you what each school spends?",
		bottomLine: "No. District data combine spending across the district. Individual schools can have different staffing or program costs, and districts can pay for some services centrally. School-level data are better for comparing individual schools, provided the figures handle any districtwide costs in comparable ways.",
		stableCore: ["District and school finance surveys report different units.", "A district average can hide differences among schools."],
		openQuestions: ["Which shared costs does the school-level series include?", "Does it report missing or unallocated costs?"],
		whatWouldChangeMinds: ["Check school-level figures and how any central costs are handled."],
		misconceptions: ["A district's average is not the amount spent at each school."],
		editorSummary: "District and school finance surveys report different units.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Which shared costs does the school-level series include?",
		uncertainty: "The degree of school-level detail depends on the release and provider.",
		sources: [
			reference("Common Core of Data: School-Level Finance Survey", "National Center for Education Statistics", "https://nces.ed.gov/ccd/data_slfs.asp", "Documents finance survey data reported for individual schools."),
			reference("Common Core of Data: School District Finance Survey", "National Center for Education Statistics", "https://nces.ed.gov/ccd/f33agency.asp", "Describes national district reporting coverage and submission through state agencies.")
		]
	}),
	schoolFinanceEntry({
		slug: "are-first-look-school-finance-numbers-the-final-figures",
		title: "Are preliminary school finance numbers the final figures?",
		bottomLine: "No. The Census Bureau may publish a preliminary release before the completed annual tables. The preliminary release can cover a different set of reporting areas or reflect data available at the time. When comparing fiscal years, check whether each figure is marked preliminary or final.",
		stableCore: ["Early and final releases can describe the same fiscal year.", "Release timing and fiscal year are different dates."],
		openQuestions: ["Is this an early release or a complete annual table?", "Are the same areas covered in both releases?"],
		whatWouldChangeMinds: ["Use matching versions or reconcile any differences before comparing."],
		misconceptions: ["A newer publication date does not mean a newer fiscal year."],
		editorSummary: "Early and final releases can describe the same fiscal year.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Is this an early release or a complete annual table?",
		uncertainty: "Revisions do not necessarily mean the initial figures were calculated incorrectly.",
		sources: [
			reference("First Look at 2024 School System Finances", "U.S. Census Bureau", "https://www.census.gov/newsroom/press-releases/2025/annual-survey-of-school-finances.html", "Describes a preliminary release for the same fiscal year as the later complete figures."),
			reference("FY 2024 Annual Survey of School System Finances Results", "U.S. Census Bureau", "https://www.census.gov/newsroom/press-releases/2026/school-system-finances.html", "Reports fiscal-year totals, spending rates and revenue categories.")
		]
	}),
	schoolFinanceEntry({
		slug: "does-school-instruction-spending-include-every-kind-of-student-support",
		title: "Does school instruction spending include every kind of student support?",
		bottomLine: "No. U.S. school finance tables distinguish instruction from support services. Functions such as guidance or health services can be counted under pupil support instead of instruction. Comparing instruction alone can miss services that still help students attend, participate and learn.",
		stableCore: ["Instruction and support services are separate spending functions.", "Pupil support can include guidance and health services."],
		openQuestions: ["Is the question about direct instruction or all student-facing services?", "How did the report classify the services in question?"],
		whatWouldChangeMinds: ["Read instruction alongside relevant support categories when comparing student services."],
		misconceptions: ["Non-instruction spending does not mean spending unrelated to students."],
		editorSummary: "Instruction and support services are separate spending functions.",
		population: "U.S. public elementary and secondary education finance statistics.",
		scope: "Is the question about direct instruction or all student-facing services?",
		uncertainty: "Different subcategories are available in different tables.",
		sources: [
			reference("School District Finance Survey Reporting Instructions", "National Center for Education Statistics", "https://nces.ed.gov/ccd/pdf/2024310_FY22F33_Documentation.pdf#page=133", "Describes federal funds distributed through states and spending functions."),
			reference("Information on School District Finance Survey Data", "National Center for Education Statistics", "https://nces.ed.gov/ccd/f33ageninfo.asp", "Distinguishes spending functions, salary amounts and employee benefits.")
		]
	})
];
