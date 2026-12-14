import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:04:48.000Z";

function reference(title: string, url: string, note: string) {
	return researchSource(title, "U.S. Bureau of Labor Statistics", undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function timeUseEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["American Time Use Survey methods, activity definitions, technical notes and releases"],
		excludedEvidence: ["Exclude causal effects, estimates outside the survey's population, and comparisons with mismatched time definitions."]
	}, checkedAt);
}

export const timeUseStatisticsClaims = [
	timeUseEntry({
		slug: "why-is-average-time-for-everyone-lower-than-for-people-who-did-the-activity",
		title: "Why is average time for everyone lower than for people who did the activity?",
		bottomLine: "The all-person average includes zeros for people who skipped the activity that day. The participant average uses only people who did it. If half of a group spent two hours cooking and half spent none, the group averaged one hour while the people who cooked averaged two.",
		stableCore: ["Participation and minutes among participants jointly determine the group mean.", "The participant average applies to people who reported the activity on their diary day."],
		openQuestions: ["Does the column include everyone or only participants?", "Does the participation rate use the same population and period?"],
		whatWouldChangeMinds: ["Multiply participation by the participant mean and compare with the all-person mean within rounding."],
		misconceptions: ["A one-hour group mean does not imply that anyone cooked for exactly one hour."],
		editorSummary: "Participation and minutes among participants jointly determine the group mean.",
		population: "American Time Use Survey estimates for a defined group and day type.",
		scope: "Explain the two denominators reported in activity tables.",
		uncertainty: "Rounded numbers may not reproduce the displayed mean exactly.",
		sources: [
			reference("American Time Use Survey: Calculation", "https://www.bls.gov/opub/hom/atus/calculation.htm", "Explains how daily estimates use survey weights and how averages for participants are calculated."),
			reference("American Time Use Survey: 2025 Results", "https://www.bls.gov/news.release/archives/atus_06252026.htm", "Provides tables, technical activity definitions and the publication criteria for estimates.")
		]
	}),
	timeUseEntry({
		slug: "can-one-time-diary-show-someones-usual-week",
		title: "Can one American Time Use Survey diary show someone’s usual week?",
		bottomLine: "No. Each respondent describes one assigned diary day, not all days in their own week. The survey combines many single-day accounts to estimate group averages. Those averages can describe time across days of the week without tracking whether one individual follows the same routine.",
		stableCore: ["Single days are pooled across people for population estimates.", "Many observations across a week are not the same as a week of observations from each person."],
		openQuestions: ["Does the question concern the group's average or variation within an individual?", "Were different days of the week included in the estimate?"],
		whatWouldChangeMinds: ["Use repeated diaries from the same people to study how their individual schedules vary."],
		misconceptions: ["A weekly group average does not provide a person's weekly calendar."],
		editorSummary: "Single days are pooled across people for population estimates.",
		population: "Respondents to the American Time Use Survey.",
		scope: "Separate population-level time patterns from individual routines.",
		uncertainty: "A diary day can be unusual for the person who reports it.",
		sources: [
			reference("American Time Use Survey: Frequently Asked Questions", "https://www.bls.gov/tus/questions-and-answers.htm", "Describes the assigned diary day, multitasking, interview frequency and sleep categories."),
			reference("American Time Use Survey User’s Guide", "https://www.bls.gov/tus/atususersguide.pdf", "Documents sample assignment by day, reporting intervals, classification and estimation.")
		]
	}),
	timeUseEntry({
		slug: "why-does-the-time-use-survey-weight-weekends-and-weekdays-differently",
		title: "Why does the U.S. time-use survey weight weekends and weekdays differently?",
		bottomLine: "The sample assigns about half of its diary days to weekends, even though Saturday and Sunday are only two days out of seven. That supplies more observations for weekend estimates. The survey weights keep that larger share of weekend interviews from counting as half of a typical week.",
		stableCore: ["The share of diary assignments differs from the share of days on the calendar.", "Weights account for day of week as well as other aspects of sampling."],
		openQuestions: ["Is the calculation intended to cover the whole week?", "Were the survey's weights applied to the individual records?"],
		whatWouldChangeMinds: ["Compare weighted and unweighted results for an activity usually done on weekends."],
		misconceptions: ["An equal split of sample assignments does not mean weekends are half of the published all-days estimate."],
		editorSummary: "The share of diary assignments differs from the share of days on the calendar.",
		population: "Day-of-week sample assignments and estimates in the American Time Use Survey.",
		scope: "Why weighting matters when combining diary days.",
		uncertainty: "Published weekday and weekend tables may group holidays separately from an ordinary weekday.",
		sources: [
			reference("American Time Use Survey User’s Guide", "https://www.bls.gov/tus/atususersguide.pdf", "Documents sample assignment by day, reporting intervals, classification and estimation."),
			reference("American Time Use Survey: Calculation", "https://www.bls.gov/opub/hom/atus/calculation.htm", "Explains how daily estimates use survey weights and how averages for participants are calculated.")
		]
	}),
	timeUseEntry({
		slug: "how-does-the-us-time-use-survey-count-multitasking",
		title: "How does the U.S. time-use survey count multitasking?",
		bottomLine: "In the main diary, an interval normally gets one primary activity. If someone cooks dinner while listening to music, the diary does not add the same minutes to both primary totals. Some secondary activities, notably childcare, are collected separately, and travel has its own coding rule when done alongside another activity.",
		stableCore: ["Primary-activity minutes are assigned once in the day.", "Separate follow-up measures can capture selected overlapping activities."],
		openQuestions: ["Is the table about primary activity or a supplementary measure?", "Does a special coding rule apply to what was reported?"],
		whatWouldChangeMinds: ["Check an example in the activity coding and technical notes before adding time totals."],
		misconceptions: ["An activity missing from a primary total did not necessarily go undone."],
		editorSummary: "Primary-activity minutes are assigned once in the day.",
		population: "Primary activity diaries in the American Time Use Survey.",
		scope: "How overlapping activities are represented without double-counting the main diary.",
		uncertainty: "The survey cannot recover every background activity from the primary diary.",
		sources: [
			reference("American Time Use Survey: Frequently Asked Questions", "https://www.bls.gov/tus/questions-and-answers.htm", "Describes the assigned diary day, multitasking, interview frequency and sleep categories."),
			reference("American Time Use Survey: 2025 Results", "https://www.bls.gov/news.release/archives/atus_06252026.htm", "Provides tables, technical activity definitions and the publication criteria for estimates.")
		]
	}),
	timeUseEntry({
		slug: "can-cooking-time-also-count-as-childcare-time-in-the-time-use-survey",
		title: "Can cooking time also count as childcare time in the U.S. time-use survey?",
		bottomLine: "Yes. If cooking is the main activity and a child under 13 is in the respondent's care at the same time, the survey can also record secondary childcare. The childcare time overlaps cooking. Adding the two as separate blocks would overstate the time that passed.",
		stableCore: ["Secondary childcare tracks responsibility during another primary activity.", "Primary cooking and secondary childcare can refer to the same minutes."],
		openQuestions: ["Does the child meet the age and household criteria of the table?", "Was childcare reported as primary or secondary?"],
		whatWouldChangeMinds: ["Compare the childcare column to the primary activities shown in the same table."],
		misconceptions: ["Secondary childcare is not an extra block of free time or an extra hour in the day."],
		editorSummary: "Secondary childcare tracks responsibility during another primary activity.",
		population: "American Time Use Survey measures of childcare during another primary activity.",
		scope: "Why some care hours overlap other reported activities.",
		uncertainty: "The measure uses specific eligibility and reporting rules rather than every form of parental responsibility.",
		sources: [
			reference("Time Adults Spent in Primary Activities While Providing Childcare as a Secondary Activity", "https://www.bls.gov/news.release/atus.t10.htm", "Displays secondary care for household children alongside the primary activity it overlaps."),
			reference("American Time Use Survey: Concepts", "https://www.bls.gov/opub/hom/atus/concepts.htm", "Defines reference populations, activity categories and time-use measures.")
		]
	}),
	timeUseEntry({
		slug: "does-being-an-eldercare-provider-mean-you-gave-care-on-the-diary-day",
		title: "Does being an eldercare provider mean you gave care on the diary day?",
		bottomLine: "No. The survey identifies people providing unpaid care to someone aged 65 or older who needs help because of aging, with questions that cover more than the diary day. Its daily table separately asks how many providers gave care on the sampled day and how long those providers spent.",
		stableCore: ["Provider status is broader than participation on one day.", "Time among active caregivers excludes providers who did not give care on that day."],
		openQuestions: ["Is the estimate about provider status, daily participation or time among active providers?", "What reference period was used to identify providers?"],
		whatWouldChangeMinds: ["Compare the pool of providers with the share reporting care on the diary day."],
		misconceptions: ["An eligible provider can report zero minutes of eldercare on the sampled day."],
		editorSummary: "Provider status is broader than participation on one day.",
		population: "Unpaid eldercare measures in the American Time Use Survey.",
		scope: "Identify daily eldercare participation without equating it with provider status.",
		uncertainty: "The survey definition limits which recipients and reasons for care are included.",
		sources: [
			reference("Unpaid Eldercare in the United States, 2023–2024", "https://www.bls.gov/news.release/elcare.nr0.htm", "Defines providers and distinguishes provider counts from care on an average day."),
			reference("Percent of Eldercare Providers Who Provided Care on an Average Day", "https://www.bls.gov/news.release/elcare.t04.htm", "Reports activity participation and time among all providers and among participants.")
		]
	}),
	timeUseEntry({
		slug: "does-work-at-home-in-the-time-use-survey-mean-a-fully-remote-job",
		title: "Does working at home in the U.S. time-use survey mean a fully remote job?",
		bottomLine: "No. The measure counts people doing some or all of their work at home on a day when they worked. Someone who works at a workplace in the morning and at home in the afternoon can count in both places. The measure does not establish a permanent remote-work arrangement.",
		stableCore: ["The statistic is based on the location of work on the diary day.", "Home and workplace percentages can overlap."],
		openQuestions: ["Is the denominator people who worked that day or all employed people?", "Does the statistic describe a location that day or a formal work arrangement?"],
		whatWouldChangeMinds: ["Compare the diary location measure with a survey question about regular remote-work arrangements."],
		misconceptions: ["The home and workplace percentages need not add to 100%."],
		editorSummary: "The statistic is based on the location of work on the diary day.",
		population: "Employed American Time Use Survey respondents who worked on their diary day.",
		scope: "Daily work locations rather than employment arrangements.",
		uncertainty: "A single day does not show how often hybrid workers are at home.",
		sources: [
			reference("Percent of Employed People Who Worked at Home and at Their Workplace on Days Worked", "https://www.bls.gov/charts/american-time-use/work-by-ftpt-job-edu-p.htm", "Documents the workday denominator and that work at home can be scheduled or unscheduled."),
			reference("American Time Use Survey Footnotes", "https://www.bls.gov/tus/footnote.htm", "Explains overlapping work locations and reasons figures may not be shown.")
		]
	}),
	timeUseEntry({
		slug: "does-commuting-ever-count-under-working-in-a-us-time-use-table",
		title: "Does commuting ever count under working in a U.S. time-use table?",
		bottomLine: "Yes, in a broad total that includes work-related travel. The diary can identify a trip to or from work as travel rather than time on the job. In published tables that add related travel to the work category, the distinction matters if you want to estimate hours spent working at a job.",
		stableCore: ["The diary distinguishes work travel from the activity at its destination.", "Some tables include related travel in broad activity groups."],
		openQuestions: ["Does the table include related travel in the work total?", "Can work-related travel be separated in the underlying categories?"],
		whatWouldChangeMinds: ["Check the footnote and compare the broad total with the narrower work-at-a-job row."],
		misconceptions: ["A broad work-related time total should not automatically be read as hours paid."],
		editorSummary: "The diary distinguishes work travel from the activity at its destination.",
		population: "Published American Time Use Survey work and travel categories.",
		scope: "When commuting is included in a broader measure.",
		uncertainty: "The classification of individual travel legs depends on the coding rules and the table used.",
		sources: [
			reference("American Time Use Survey: 2025 Results", "https://www.bls.gov/news.release/archives/atus_06252026.htm", "Provides tables, technical activity definitions and the publication criteria for estimates."),
			reference("Time Spent in Primary Activities on Weekdays and Weekends", "https://www.bls.gov/news.release/atus.t02.htm", "Shows footnotes on travel included in broad categories and what counts as sleep.")
		]
	}),
	timeUseEntry({
		slug: "does-sleep-in-a-us-time-use-diary-mean-only-time-spent-asleep-at-night",
		title: "Does sleep in a U.S. time-use diary mean only time spent asleep at night?",
		bottomLine: "No. The survey's published sleep category includes naps and reported spells of sleeplessness as well as nighttime sleep. A self-reported time diary therefore measures a different thing from a device or clinical study that tries to separate minutes asleep from minutes awake.",
		stableCore: ["The category includes more than overnight time spent asleep.", "Diary durations are reported by respondents rather than measured with a sleep monitor."],
		openQuestions: ["Does the figure refer to the diary category or a physiological measure?", "Were naps included in the comparison source?"],
		whatWouldChangeMinds: ["Compare coding rules before treating two headline sleep durations as equivalent."],
		misconceptions: ["An ATUS sleep figure is not a measurement of uninterrupted sleep."],
		editorSummary: "The category includes more than overnight time spent asleep.",
		population: "Sleep as classified by the American Time Use Survey.",
		scope: "Interpret a diary measure rather than a health recommendation.",
		uncertainty: "Recall, rounding and differing definitions affect comparisons with other instruments.",
		sources: [
			reference("American Time Use Survey: Frequently Asked Questions", "https://www.bls.gov/tus/questions-and-answers.htm", "Describes the assigned diary day, multitasking, interview frequency and sleep categories."),
			reference("Time Spent in Primary Activities on Weekdays and Weekends", "https://www.bls.gov/news.release/atus.t02.htm", "Shows footnotes on travel included in broad categories and what counts as sleep.")
		]
	}),
	timeUseEntry({
		slug: "does-helping-a-neighbor-count-as-volunteering-in-the-us-time-use-survey",
		title: "Does helping a neighbor count as volunteering in the U.S. time-use survey?",
		bottomLine: "It depends on how the help was arranged. Helping a neighbor directly can be classified as care or assistance to someone outside the household. Doing similar work for or through an organization can be classified as volunteering. A volunteering total by itself therefore misses some unpaid help.",
		stableCore: ["The survey distinguishes informal help from help organized through institutions.", "The same task can be coded differently depending on whom it serves and how it was arranged."],
		openQuestions: ["Was the activity performed for or through an organization?", "Does the total include help for people outside the respondent's household?"],
		whatWouldChangeMinds: ["Read the care and volunteering categories together when measuring unpaid assistance."],
		misconceptions: ["A low count of formal volunteering does not establish little informal helping."],
		editorSummary: "The survey distinguishes informal help from help organized through institutions.",
		population: "Unpaid help in the American Time Use Survey.",
		scope: "Distinguish organized volunteering from informal assistance.",
		uncertainty: "Some activities require follow-up detail to classify correctly.",
		sources: [
			reference("American Time Use Survey: 2025 Results", "https://www.bls.gov/news.release/archives/atus_06252026.htm", "Provides tables, technical activity definitions and the publication criteria for estimates."),
			reference("American Time Use Survey: Concepts", "https://www.bls.gov/opub/hom/atus/concepts.htm", "Defines reference populations, activity categories and time-use measures.")
		]
	}),
	timeUseEntry({
		slug: "why-is-2020-missing-from-some-us-time-use-trend-charts",
		title: "Why is 2020 missing from some U.S. time-use trend charts?",
		bottomLine: "Survey collection paused for part of spring 2020, so the Bureau of Labor Statistics did not publish its usual full-year estimate for that year. It did publish a comparison covering May 10 through December 31 in both 2019 and 2020. That comparison uses matching months, not full calendar years.",
		stableCore: ["The gap in collection prevents a like-for-like full-year figure.", "A separately published partial-year comparison uses the same calendar window on both sides."],
		openQuestions: ["Does the reported 2020 value refer to the partial-year release?", "Were the other years restricted to the same dates?"],
		whatWouldChangeMinds: ["Check the release's coverage dates before charting a continuous annual series."],
		misconceptions: ["A missing 2020 annual value does not mean nobody kept a diary that year."],
		editorSummary: "The gap in collection prevents a like-for-like full-year figure.",
		population: "American Time Use Survey data collected in and around 2020.",
		scope: "Explain a gap in the published annual series.",
		uncertainty: "The matched window excludes the earliest part of the interruption and cannot measure that period directly.",
		sources: [
			reference("Impact of the Coronavirus Pandemic on the American Time Use Survey for 2020", "https://www.bls.gov/tus/notices/2021/covid19.htm", "Explains the collection gap and lack of standard annual estimates."),
			reference("American Time Use Survey: May to December 2019 and 2020 Results", "https://www.bls.gov/news.release/archives/atus_07222021.htm", "Publishes the same-month comparison and documents the missing full-year series.")
		]
	}),
	timeUseEntry({
		slug: "when-does-a-day-start-in-the-american-time-use-survey",
		title: "When does a day start in the American Time Use Survey?",
		bottomLine: "The diary begins at 4 a.m. on the day before the interview and ends at 4 a.m. on the interview day. An activity at 2 a.m. can therefore belong to the end of a diary labeled for the preceding date. This fixed window differs from a midnight-to-midnight calendar day.",
		stableCore: ["The reference interval lasts 24 hours and uses a 4 a.m. boundary.", "Hours after midnight can be assigned to the preceding diary date."],
		openQuestions: ["Is the date label a diary-day label or a calendar date?", "Does the comparison use the same definition of an overnight interval?"],
		whatWouldChangeMinds: ["Align both time windows before comparing overnight activities or shifts."],
		misconceptions: ["A diary does not start when the respondent wakes up."],
		editorSummary: "The reference interval lasts 24 hours and uses a 4 a.m. boundary.",
		population: "The standard American Time Use Survey diary day.",
		scope: "Reference-day boundary for interpreting overnight activity.",
		uncertainty: "Published group totals may not show the underlying activity start times.",
		sources: [
			reference("American Time Use Survey: Frequently Asked Questions", "https://www.bls.gov/tus/questions-and-answers.htm", "Describes the assigned diary day, multitasking, interview frequency and sleep categories."),
			reference("American Time Use Survey User’s Guide", "https://www.bls.gov/tus/atususersguide.pdf", "Documents sample assignment by day, reporting intervals, classification and estimation.")
		]
	}),
	timeUseEntry({
		slug: "does-a-dash-in-a-us-time-use-table-mean-nobody-did-the-activity",
		title: "Does a dash in a U.S. time-use table mean nobody did the activity?",
		bottomLine: "No. A dash can mark an estimate that was withheld because it did not meet publication standards. This can happen when too few respondents represent a group or report the activity, or when the result is too imprecise. A small published estimate can have a different marker, so check the footnote.",
		stableCore: ["Suppression and a near-zero estimate are different publication outcomes.", "Reliability rules can especially affect details for small groups or rare activities."],
		openQuestions: ["What does the symbol mean in the table's footnotes?", "Is a broader group, longer period or related category available?"],
		whatWouldChangeMinds: ["Read the publication note before turning any suppressed value into a zero."],
		misconceptions: ["A suppressed cell is not a verified estimate of zero minutes."],
		editorSummary: "Suppression and a near-zero estimate are different publication outcomes.",
		population: "American Time Use Survey publications with suppression markers.",
		scope: "How to interpret dashes and near-zero symbols.",
		uncertainty: "The table may not reveal which specific criterion caused the suppression.",
		sources: [
			reference("American Time Use Survey: 2025 Results", "https://www.bls.gov/news.release/archives/atus_06252026.htm", "Provides tables, technical activity definitions and the publication criteria for estimates."),
			reference("American Time Use Survey Footnotes", "https://www.bls.gov/tus/footnote.htm", "Explains overlapping work locations and reasons figures may not be shown.")
		]
	})
];
