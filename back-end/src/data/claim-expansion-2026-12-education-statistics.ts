import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:45:20.000Z";
const topicSlug = "education-and-learning";

export const educationStatisticsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-a-school-have-high-daily-attendance-and-many-chronically-absent-students",
		title: "Can a school have high daily attendance and many chronically absent students?",
		bottomLine: "Yes. Average daily attendance tells you how many students are usually present on a given day. Chronic absenteeism counts how many students each miss a substantial share of their own school days. Attendance can average 95 percent if half the students miss 10 percent of their days and the other half attend every day.",
		stableCore: [
			"The two statistics summarize absence in different ways.",
			"A high school-wide average can hide absences concentrated among a group of students."
		],
		openQuestions: [
			"Are both results based on the same school year and student group?",
			"How many students, rather than student-days, crossed the threshold?"
		],
		whatWouldChangeMinds: ["Compare daily attendance with the distribution of individual absence rates."],
		misconceptions: ["A 95 percent attendance average does not mean only 5 percent of students are chronically absent."],
		editorSummary: "The two statistics summarize absence in different ways.",
		population: "U.S. elementary and secondary school attendance measures.",
		scope: "Distinguish student-day averages from student-level counts.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Reporting rules for partial days or enrollment periods can differ.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Chronic Absenteeism", "U.S. Department of Education", undefined, "https://www.ed.gov/teaching-and-administration/supporting-students/chronic-absenteeism", "", "Defines chronic absenteeism using the share of days an individual student misses.", "technical_reference", "supports", checkedAt),
			researchSource("National Forum on Education Statistics: Chronic Absenteeism Panel Discussion", "Institute of Education Sciences", undefined, "https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/chronic-absenteeism-panel-discussion", "", "Distinguishes average daily attendance from chronic absenteeism.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-excused-absences-count-toward-chronic-absenteeism",
		title: "Do excused absences count toward chronic absenteeism?",
		bottomLine: "Typically yes in U.S. reporting. Chronic absenteeism is commonly defined as missing at least 10 percent of school days for any reason. This is different from truancy, which usually focuses on unexcused absences.",
		stableCore: [
			"A student can accumulate excused absences without being truant.",
			"Ten percent of days does not always correspond to the same number of days for every student."
		],
		openQuestions: [
			"Which definition is used in the report?",
			"Does the denominator use days enrolled or the full calendar?"
		],
		whatWouldChangeMinds: ["Check the reporting agency’s rules for excused, unexcused and partial days."],
		misconceptions: ["Excused absences are not automatically excluded from a chronic absence count."],
		editorSummary: "A student can accumulate excused absences without being truant.",
		population: "U.S. chronic absence and truancy reports.",
		scope: "Explain the common inclusion of excused absences.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Local attendance rules and partial-day handling can differ.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Chronic Absenteeism", "U.S. Department of Education", undefined, "https://www.ed.gov/teaching-and-administration/supporting-students/chronic-absenteeism", "", "Defines chronic absenteeism as missing days for excused or unexcused reasons.", "technical_reference", "supports", checkedAt),
			researchSource("In School Every Day: Addressing Chronic Absenteeism", "National Center for Homeless Education", 2026, "https://nche.ed.gov/wp-content/uploads/2026/03/In_School_Every_Day_Addressing_Chronic_Absenteeism_Among_CYEH_Feb_2026.pdf", "", "States that all reasons count in the common definition and distinguishes related measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-90-percent-four-year-graduation-rate-mean-10-percent-dropped-out",
		title: "Does a 90 percent four-year graduation rate mean 10 percent dropped out?",
		bottomLine: "No. The difference is the share of the adjusted group who did not earn a regular diploma within four years. It can include students still enrolled or students who finish later. A dropout rate applies a separate definition and sometimes a different group or time window.",
		stableCore: [
			"The four-year rate measures on-time diploma completion.",
			"A later diploma can count in an extended-year graduation rate."
		],
		openQuestions: [
			"What reasons for noncompletion are separately reported?",
			"Does the dropout measure use the same group and time window?"
		],
		whatWouldChangeMinds: ["Compare the four-year rate with enrollment, extended-year completion and dropout measures."],
		misconceptions: ["Not graduating within four years is not the same as dropping out."],
		editorSummary: "The four-year rate measures on-time diploma completion.",
		population: "U.S. public high school graduation and dropout reports.",
		scope: "Explain why the two rates are not complements.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "The mix of outcomes after four years varies by group and school.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Trends in High School Dropout and Completion Rates: Technical Notes", "National Center for Education Statistics", undefined, "https://nces.ed.gov/programs/dropout/technotes.asp", "", "Defines adjusted cohort graduation and separate dropout measures.", "technical_reference", "supports", checkedAt),
			researchSource("Public High School Four-Year On-Time Graduation Rates and Event Dropout Rates", "National Center for Education Statistics", 2014, "https://nces.ed.gov/pubs2014/2014391.pdf", "", "Distinguishes four-year and extended-year graduation rates from event dropout.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-students-who-transfer-change-a-high-schools-graduation-rate-denominator",
		title: "Can students who transfer change a high school’s graduation rate denominator?",
		bottomLine: "Yes. In the U.S. adjusted cohort graduation rate, the group starts with first-time ninth graders, or students in the first grade of high school. Documented transfers in are added, and qualifying transfers out are removed. Merely leaving without a documented eligible transfer does not count as a transfer out.",
		stableCore: [
			"The group changes after the first enrollment count.",
			"Transfer documentation matters for deciding where a student belongs."
		],
		openQuestions: [
			"Was the transfer documented to an eligible school or program?",
			"Is the figure for a school, district, or the state?"
		],
		whatWouldChangeMinds: ["Read the cohort adjustment rules before comparing counts across schools."],
		misconceptions: ["The starting ninth-grade enrollment is not necessarily the final denominator."],
		editorSummary: "The group changes after the first enrollment count.",
		population: "U.S. adjusted graduation cohorts reported by public schools.",
		scope: "Explain adjustments for documented student transfers.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Reporting levels and destination documentation matter when interpreting transfers.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Trends in High School Dropout and Completion Rates: Technical Notes", "National Center for Education Statistics", undefined, "https://nces.ed.gov/programs/dropout/technotes.asp", "", "Describes additions and removals used to form an adjusted cohort.", "technical_reference", "supports", checkedAt),
			researchSource("Public High School Four-Year On-Time Graduation Rates and Event Dropout Rates", "National Center for Education Statistics", 2014, "https://nces.ed.gov/pubs2014/2014391.pdf", "", "Shows how transfer documentation affects the denominator over the four years.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-student-teacher-ratio-of-15-to-1-mean-classes-average-15-students",
		title: "Does a student-teacher ratio of 15 to 1 mean classes average 15 students?",
		bottomLine: "No. The ratio divides all counted students by the number of full-time-equivalent teachers. Class size counts the students assigned to particular classes. A school can have a ratio of 15 to 1 and larger classes if teachers have duties or schedules that do not correspond to one class per teacher.",
		stableCore: [
			"A ratio can include fractions of teachers based on how much they work.",
			"A schedule can give different class sizes at different grade levels."
		],
		openQuestions: [
			"How were part-time teachers counted?",
			"Are class sizes reported separately by grade or subject?"
		],
		whatWouldChangeMinds: ["Use direct class-roster measures when the question is how many students share a classroom."],
		misconceptions: ["Student-teacher ratios do not directly describe group size in a class."],
		editorSummary: "A ratio can include fractions of teachers based on how much they work.",
		population: "U.S. school staffing and class size reports.",
		scope: "Distinguish staffing ratios from classroom rosters.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Teacher duties and reporting coverage differ among schools.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Characteristics of the 100 Largest School Districts: Glossary", "National Center for Education Statistics", undefined, "https://nces.ed.gov/pubs2008/100_largest/glossary.asp", "", "Defines district pupil-teacher ratios using full-time-equivalent teachers and distinguishes them from class size.", "technical_reference", "supports", checkedAt),
			researchSource("Public School District Data: Definitions and Notes", "National Center for Education Statistics", undefined, "https://nces.ed.gov/pubs2010/2010347.pdf", "", "Documents the same distinction in public district statistics.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-current-school-spending-per-student-include-building-a-new-school",
		title: "Does current school spending per student include building a new school?",
		bottomLine: "Generally no. In U.S. school finance reports, current spending covers day-to-day operations such as instruction and support. Building construction is usually reported separately as capital outlay. The label on a report matters because total expenditures can include categories excluded from current spending.",
		stableCore: [
			"Current expenditures and capital outlay describe different spending categories.",
			"Dividing total expenditures by enrollment may produce a different amount per student."
		],
		openQuestions: [
			"Is the figure labeled current spending or total expenditures?",
			"Are facilities and debt listed separately?"
		],
		whatWouldChangeMinds: ["Check the spending definition before comparing districts or attributing a rise to a building project."],
		misconceptions: ["Current spending per student is not the total budget divided by enrollment."],
		editorSummary: "Current expenditures and capital outlay describe different spending categories.",
		population: "U.S. public school finance reports.",
		scope: "Separate operating spending from capital expenditures.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "The programs included and choice of enrollment denominator vary across series.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Annual Survey of School System Finances: Glossary", "U.S. Census Bureau", undefined, "https://www.census.gov/programs-surveys/school-finances/about/glossary.html", "", "Defines separate current spending and capital outlay categories.", "technical_reference", "supports", checkedAt),
			researchSource("Annual Survey of School System Finances: Fiscal Year 2024", "U.S. Census Bureau", 2026, "https://www.census.gov/newsroom/press-releases/2026/school-system-finances.html", "", "Reports current expenditure and capital outlay as distinct amounts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-rise-in-school-spending-per-student-always-mean-more-purchasing-power",
		title: "Does a rise in school spending per student always mean more purchasing power?",
		bottomLine: "No. A figure reported in the dollars of each year can rise while prices rise by as much or more. Inflation-adjusted spending better shows how overall purchasing power changed, though schools’ costs do not always move like the price index used for that adjustment.",
		stableCore: [
			"Current dollars describe amounts paid at the time.",
			"Constant dollars put amounts from different years on a common price basis."
		],
		openQuestions: [
			"Were the two years reported in the same base year’s dollars?",
			"Which prices were used to adjust spending?"
		],
		whatWouldChangeMinds: ["Use the same spending definition, enrollment measure and price basis before comparing years."],
		misconceptions: ["Higher nominal spending per pupil is not automatically higher real spending per pupil."],
		editorSummary: "Current dollars describe amounts paid at the time.",
		population: "Comparisons of U.S. public school expenditure across years.",
		scope: "Distinguish dollar increases from inflation-adjusted increases.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "A general price index may not follow the local prices of staffing and other school inputs.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Report on the Condition of Education 2024", "National Center for Education Statistics", 2024, "https://nces.ed.gov/pubs2024/2024144.pdf", "", "Explains the use of a price index to express school expenditure in constant dollars.", "technical_reference", "supports", checkedAt),
			researchSource("Digest of Education Statistics: Public School Expenditures", "National Center for Education Statistics", undefined, "https://nces.ed.gov/programs/digest/d16/tables/dt16_236.15.asp", "", "Provides school expenditure statistics in current and constant dollar terms.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-blank-school-report-card-cell-mean-no-students-were-in-that-group",
		title: "Does a blank school report card cell mean no students were in that group?",
		bottomLine: "No. A figure may be withheld to protect students’ privacy, especially when the group is small. Other cells may be missing or not applicable. Check the data key before treating a blank or a symbol as zero.",
		stableCore: [
			"Suppression means a value is intentionally not published.",
			"Reports may use different codes for suppression and absent data."
		],
		openQuestions: [
			"What does the report say the symbol means?",
			"Does the report distinguish missing, suppressed and not applicable results?"
		],
		whatWouldChangeMinds: ["Consult the table notes or dataset documentation before interpreting the cell."],
		misconceptions: ["A value not reported publicly is not necessarily zero."],
		editorSummary: "Suppression means a value is intentionally not published.",
		population: "U.S. public school data tables with missing or suppressed entries.",
		scope: "Separate unavailable or withheld values from measured zero.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Publication rules and symbols vary across agencies and years.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Ed Data Express: FAQs About Missing and Suppressed Data", "U.S. Department of Education", undefined, "https://eddataexpress.ed.gov/resources/ede-guides/faqs", "", "Explains separate codes for missing and suppressed U.S. education data.", "technical_reference", "supports", checkedAt),
			researchSource("Statistical Methods for Protecting Identifiable Information in Aggregate Reporting", "Institute of Education Sciences", undefined, "https://ies.ed.gov/use-work/resource-library/report/technicalmethodological-report/statistical-methods-protecting-personally-identifiable-information-aggregate-reporting", "", "Explains why releasing figures for small groups can compromise privacy.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-colleges-standard-federal-graduation-rate-include-every-student",
		title: "Does a college’s standard federal graduation rate include every student?",
		bottomLine: "No. The standard U.S. IPEDS graduation-rate series starts with first-time, full-time students seeking a degree or certificate. It does not include all part-time students or transfer entrants. A separate federal reporting series tracks outcomes for broader groups.",
		stableCore: [
			"The rate applies to defined groups who start in a particular period.",
			"The outcome measures series includes part-time and non-first-time entrants."
		],
		openQuestions: [
			"Which students were eligible for the starting group?",
			"What completion window was used in the chart?"
		],
		whatWouldChangeMinds: ["Read the series definition or compare the broader outcome measures before generalizing to all students."],
		misconceptions: ["A headline college graduation rate should not be treated as a census of all students."],
		editorSummary: "The rate applies to defined groups who start in a particular period.",
		population: "Federal U.S. college completion reports.",
		scope: "Explain who is included in the traditional IPEDS rate.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "The proportions of students outside the main cohort can differ greatly across institutions.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Measuring Student Success in IPEDS", "National Center for Education Statistics", undefined, "https://nces.ed.gov/ipeds/use-the-data/measuring-student-success-in-ipeds", "", "Contrasts the traditional full-time first-time cohort with the broader Outcome Measures series.", "technical_reference", "supports", checkedAt),
			researchSource("IPEDS Graduation Rates Survey Materials", "National Center for Education Statistics", undefined, "https://nces.ed.gov/ipeds/use-the-data/download-survey-material/2024/graduation%20rates/package_4_15.pdf", "", "Documents eligibility and timing for the traditional graduation-rate collection.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "if-a-student-switches-colleges-does-that-count-as-staying-in-college",
		title: "If a student switches colleges, does that count as staying in college?",
		bottomLine: "It can count as persistence but not as retention at the original college. The distinction depends on whether a report follows students at any institution or checks only whether they returned to the same one. Some measures also count a credential completed before the next check.",
		stableCore: [
			"Institution retention and continued enrollment somewhere else can move differently.",
			"A transfer can qualify for one measure without qualifying for the other."
		],
		openQuestions: [
			"Does the report follow students across institutions?",
			"Does it count completion along with re-enrollment?"
		],
		whatWouldChangeMinds: ["Check the measure’s institution boundary and time window before interpreting a transfer."],
		misconceptions: ["A student who did not return to the original college did not necessarily stop studying."],
		editorSummary: "Institution retention and continued enrollment somewhere else can move differently.",
		population: "Beginning college students tracked after initial enrollment.",
		scope: "Distinguish same-institution retention from cross-institution persistence.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Time frames and eligibility differ across reports.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Persistence and Retention Report", "National Student Clearinghouse Research Center", 2026, "https://nscresearchcenter.org/persistence-retention/", "", "Defines retention at the starting institution separately from persistence at any institution.", "technical_reference", "supports", checkedAt),
			researchSource("IPEDS Data Feedback Report: Retention and Graduation Definitions", "National Center for Education Statistics", undefined, "https://nces.ed.gov/ipeds/dfr/2024/ReportHTML.aspx?unitId=202222", "", "Defines institutional retention for the federal data reports.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-college-have-more-students-over-the-year-than-in-its-fall-enrollment-count",
		title: "Can a college have more students over the year than in its fall enrollment count?",
		bottomLine: "Yes. Fall enrollment measures students at a set time or in the fall term. An annual unduplicated count includes each student once across the full reporting year. People who enroll only in another term can be counted for the year but not in fall.",
		stableCore: [
			"A yearly headcount is not the sum of separate term counts.",
			"Full-time equivalent enrollment is an instructional activity measure, not the same as headcount."
		],
		openQuestions: [
			"Does the number refer to a census date, a fall term or a full year?",
			"Is it a headcount or full-time equivalent figure?"
		],
		whatWouldChangeMinds: ["Compare the same reporting window and counting rule when checking for growth."],
		misconceptions: ["Adding headcounts across terms can count the same student more than once."],
		editorSummary: "A yearly headcount is not the sum of separate term counts.",
		population: "Federal enrollment counts for U.S. postsecondary institutions.",
		scope: "Distinguish fall snapshots from yearly counts and full-time equivalents.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Collection windows and eligibility can differ by institution and dataset.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("IPEDS Data Collection Coverage and Timing", "National Center for Education Statistics", undefined, "https://nces.ed.gov/ipeds/use-the-data/timing-of-ipeds-data-collection", "", "Describes the reporting periods and enrollment statuses used in IPEDS.", "technical_reference", "supports", checkedAt),
			researchSource("Condition of Education: Guide to Sources", "National Center for Education Statistics", undefined, "https://nces.ed.gov/programs/coe/sources", "", "Distinguishes unduplicated enrollment headcounts from activity-based full-time equivalents.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-immediate-college-enrollment-rate-tell-how-many-people-ever-go-to-college",
		title: "Does the immediate college enrollment rate tell how many people ever go to college?",
		bottomLine: "No. The U.S. immediate enrollment rate asks whether recent high school completers were in a two-year or four-year college that October. People who start later can attend college without being counted in that year’s immediate rate.",
		stableCore: [
			"The measure uses a specific observation month after high school completion.",
			"The denominator includes eligible recent completers who did not enroll in college."
		],
		openQuestions: [
			"Which month and completion group does the measure cover?",
			"Does a separate report follow enrollment over several years?"
		],
		whatWouldChangeMinds: ["Look for a longitudinal enrollment measure to answer whether students enroll later."],
		misconceptions: ["An October non-enrollee is not necessarily someone who never goes to college."],
		editorSummary: "The measure uses a specific observation month after high school completion.",
		population: "U.S. immediate enrollment statistics for recent high school completers.",
		scope: "Separate immediate enrollment from eventual participation.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "The estimate comes from a sample and depends on the defined coverage.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("Immediate College Enrollment Rate", "National Center for Education Statistics", undefined, "https://nces.ed.gov/programs/coe/indicator/cpa/immediate-college-enrollment-rate", "", "Defines the population and the immediate October enrollment window.", "technical_reference", "supports", checkedAt),
			researchSource("Report on the Condition of Education 2024", "National Center for Education Statistics", 2024, "https://nces.ed.gov/pubs2024/2024144.pdf", "", "Reports the measure using Current Population Survey data and explains its population.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-naep-results-tell-you-how-an-individual-student-scored",
		title: "Can NAEP results tell you how an individual student scored?",
		bottomLine: "No. NAEP samples students and distributes different sets of questions among them. It estimates achievement for groups such as a state’s fourth graders and does not report individual student scores. That differs from tests designed to return a score for each student.",
		stableCore: [
			"The assessment uses a sample to produce representative group results.",
			"Sampling means published group results have statistical uncertainty."
		],
		openQuestions: [
			"Which student population does the published result represent?",
			"Is the number from NAEP or from a test with individual reports?"
		],
		whatWouldChangeMinds: ["Read the assessment’s reporting level before applying the result to a student or school."],
		misconceptions: ["A state NAEP score is not a report card for each sampled student."],
		editorSummary: "The assessment uses a sample to produce representative group results.",
		population: "National Assessment of Educational Progress results in the United States.",
		scope: "Explain why NAEP reports group results rather than individual scores.",
		excludedEvidence: ["Exclude assigning an individual student’s outcome or cause from an aggregate statistic."],
		uncertainty: "Small groups may lack a reportable estimate.",
		searchDatabases: ["National Center for Education Statistics, U.S. Census Bureau, Department of Education and National Student Clearinghouse Research Center public methodology"],
		sources: [
			researchSource("National Assessment of Educational Progress: Frequently Asked Questions", "National Center for Education Statistics", undefined, "https://nces.ed.gov/nationsreportcard/about/faqs.aspx", "", "Explains the sampling design and why NAEP differs from tests that return student scores.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding NAEP Results", "National Center for Education Statistics", undefined, "https://nces.ed.gov/nationsreportcard/guides/", "", "States that NAEP does not provide individual student or school reports.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
