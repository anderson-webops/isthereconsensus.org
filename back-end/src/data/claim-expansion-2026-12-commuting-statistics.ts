import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:19:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function commutingEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["Census Bureau American Community Survey and LODES guidance, FHWA travel surveys, and Bureau of Transportation Statistics reports"],
		excludedEvidence: ["Exclude inferences about individual trips or travel purposes that are not captured by the cited commuting measure."]
	}, checkedAt);
}

export const commutingStatisticsClaims = [
	commutingEntry({
		slug: "does-the-acs-count-every-mode-used-on-a-commute",
		title: "Does the American Community Survey count every mode used on a commute?",
		bottomLine: "No. If the usual commute combines several modes, the survey asks for the one used for the longest distance. Someone who drives to a station and then rides a train farther can therefore be represented by train rather than by both modes. The table is about the principal mode, not every stage of the trip.",
		stableCore: ["The commute mode question accepts one response.", "A shorter connection can still be part of an individual's commute."],
		openQuestions: ["Was the table compiled by main mode or by trip stage?", "What falls outside the longest-distance leg?"],
		whatWouldChangeMinds: ["Use trip-stage data to count access modes such as driving to a station."],
		misconceptions: ["A train commute in the table need not be car-free."],
		editorSummary: "The commute mode question accepts one response.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Was the table compiled by main mode or by trip stage?",
		uncertainty: "The survey definition does not capture all combinations of travel modes.",
		sources: [
			reference("Frequently Asked Questions About Commuting", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/about/faq.html", "Explains ACS commuting scope, mode choice, travel time and geographic treatment."),
			reference("Principal Means of Transportation to Work", "Bureau of Transportation Statistics", "https://www.bts.gov/content/principal-means-transportation-work", "Defines principal mode and the longest-distance rule for multimodal trips.")
		]
	}),
	commutingEntry({
		slug: "-does-the-acs-worked-from-home-share-count-everyone-who-worked-remotely-once",
		title: "Does the ACS work-from-home share count everyone who worked remotely at least once?",
		bottomLine: "No. The commuting question asks how the worker usually got to work in the reference week. Someone who worked from home on one day and went to a separate workplace most days can be grouped under their travel mode. A survey asking how many days people worked at home captures a different part of hybrid work.",
		stableCore: ["The ACS category represents a usual commuting arrangement.", "Any home-based work is a broader measure than usually working from home."],
		openQuestions: ["Does the estimate cover any remote work or the usual work arrangement?", "What time period does the survey ask about?"],
		whatWouldChangeMinds: ["Use a survey that measures days at home for hybrid work frequency."],
		misconceptions: ["The ACS share is not a count of all workers with any remote work."],
		editorSummary: "The ACS category represents a usual commuting arrangement.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Does the estimate cover any remote work or the usual work arrangement?",
		uncertainty: "Question wording and reference periods vary among Census surveys.",
		sources: [
			reference("Comparing Commute Modes and Home-Based Work Across Census Surveys", "U.S. Census Bureau", "https://www2.census.gov/library/working-papers/2026/demo/sehsd-wp2026-10.pdf", "Compares reference periods, main-job commuting and home-based work concepts in federal surveys."),
			reference("Transportation Statistics Annual Report 2023: Passenger Travel and Equity", "Bureau of Transportation Statistics", "https://www.bts.gov/sites/bts.dot.gov/files/2023-12/TSAR-2023_123023.pdf#page=90", "Explains the ACS usual home-work category and why additional measures are needed for occasional telework.")
		]
	}),
	commutingEntry({
		slug: "-does-acs-mean-commute-time-count-home-based-workers-as-zero",
		title: "Does ACS mean commute time count home-based workers as having a zero-minute trip?",
		bottomLine: "No. The published mean travel time to work is for workers who did not work from home. People reported as working from home are outside that denominator, rather than being entered as zero minutes. A larger home-working share can change the group measured without directly adding zeros to its mean.",
		stableCore: ["The mean is conditional on having a commute in the survey measure.", "A worker classified as working from home is excluded from this mean."],
		openQuestions: ["Which workers are in the denominator?", "Did the mix of people commuting change over time?"],
		whatWouldChangeMinds: ["Read the commute-time mean with the worked-from-home share."],
		misconceptions: ["The published commute mean is not minutes per worker after treating remote work as zero."],
		editorSummary: "The mean is conditional on having a commute in the survey measure.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Which workers are in the denominator?",
		uncertainty: "Changes in composition can affect the mean even without the same change for each person.",
		sources: [
			reference("ACS S0802: Mean Travel Time to Work", "U.S. Census Bureau", "https://api.census.gov/data/2024/acs/acs1/subject/variables/S0802_C05_090E.html", "Identifies the mean travel-time measure and its non-home-based worker universe."),
			reference("ACS S0801: Commuting Characteristics", "U.S. Census Bureau", "https://data.census.gov/table/ACSST1Y2024.S0801", "Distinguishes main mode, worked from home, and travel time among commuters.")
		]
	}),
	commutingEntry({
		slug: "-does-acs-commute-time-include-the-trip-home",
		title: "Does ACS commute time include the trip home from work?",
		bottomLine: "No. The American Community Survey asks how long it usually took to get from home to work in the prior week. The answer is one direction, not the sum of the morning and return trips. A 30-minute usual commute therefore does not establish a 60-minute round trip.",
		stableCore: ["The reported direction is home to workplace.", "Return trips can take a different amount of time."],
		openQuestions: ["Is the figure a one-way estimate or daily time traveling for work?", "Does a separate survey measure the return trip?"],
		whatWouldChangeMinds: ["Use travel diary data for an estimate of the total time away or both directions combined."],
		misconceptions: ["Doubling the reported mean assumes an equal return time that was not measured."],
		editorSummary: "The reported direction is home to workplace.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Is the figure a one-way estimate or daily time traveling for work?",
		uncertainty: "The one-way value describes what was usual in the reference week.",
		sources: [
			reference("Frequently Asked Questions About Commuting", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/about/faq.html", "Explains ACS commuting scope, mode choice, travel time and geographic treatment."),
			reference("Comparing Commute Modes and Home-Based Work Across Census Surveys", "U.S. Census Bureau", "https://www2.census.gov/library/working-papers/2026/demo/sehsd-wp2026-10.pdf", "Compares reference periods, main-job commuting and home-based work concepts in federal surveys.")
		]
	}),
	commutingEntry({
		slug: "-can-census-commute-mode-shares-tell-you-how-people-travel-for-errands",
		title: "Can Census commute mode shares tell you how people travel for errands?",
		bottomLine: "No. The American Community Survey travel questions focus on commuting and do not collect nonwork trips. A place where most workers drive to work can still have a different mode share for nearby shopping or recreation. A household travel survey that asks about more trip purposes is needed to study those journeys.",
		stableCore: ["ACS commuting measures focus on travel to work.", "Household travel surveys can include shopping and other purposes."],
		openQuestions: ["Does the study include errands or only travel to work?", "Are the same modes used for each purpose?"],
		whatWouldChangeMinds: ["Compare mode shares by trip purpose rather than carrying a commuting share over to all travel."],
		misconceptions: ["The usual commute mode is not a description of every trip a person takes."],
		editorSummary: "ACS commuting measures focus on travel to work.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Does the study include errands or only travel to work?",
		uncertainty: "Data on nonwork trips can have different reference periods and sample sizes.",
		sources: [
			reference("Frequently Asked Questions About Commuting", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/about/faq.html", "Explains ACS commuting scope, mode choice, travel time and geographic treatment."),
			reference("National Household Travel Survey", "Federal Highway Administration", "https://highways.fhwa.dot.gov/policy/policy-information/data-programs/national-household-travel-survey-nhts", "Lists travel diary purposes beyond trips to work.")
		]
	}),
	commutingEntry({
		slug: "-why-can-a-city-have-different-commute-statistics-for-residents-and-workers",
		title: "Why can a city have different commute statistics for residents and workers?",
		bottomLine: "A resident-based table describes people who live in the city, even if they work outside it. A workplace-based table describes people who work in the city, even if they live elsewhere. The groups overlap, but their commute times and modes can differ because they start and end in different places.",
		stableCore: ["Residence geography groups people by where they live.", "Workplace geography groups people by where they work."],
		openQuestions: ["Which geographic definition is used in the table?", "How much commuting crosses the city boundary?"],
		whatWouldChangeMinds: ["Compare the same geography or use commuting flows to link the two."],
		misconceptions: ["The resident workforce is not necessarily the set of people working in the city."],
		editorSummary: "Residence geography groups people by where they live.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Which geographic definition is used in the table?",
		uncertainty: "The data describe the primary workplace under the survey definition.",
		sources: [
			reference("Frequently Asked Questions About Commuting", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/about/faq.html", "Explains ACS commuting scope, mode choice, travel time and geographic treatment."),
			reference("Commuting Flows", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/guidance/flows.html", "Explains linking residence and workplace locations in commuting estimates.")
		]
	}),
	commutingEntry({
		slug: "-does-a-lodes-job-flow-prove-someone-travels-to-that-workplace",
		title: "Does a LODES job flow prove a worker travels to that workplace?",
		bottomLine: "No. The Census Bureau's LODES program links home and employment locations using administrative records. It cannot establish whether a worker physically travels to that location, works remotely, or goes there only occasionally. Treat it as a job-to-residence link rather than a count of observed commutes.",
		stableCore: ["LODES uses administrative job and location data.", "It does not measure commute frequency or whether a trip occurred."],
		openQuestions: ["Is the source an administrative job flow or a survey of physical travel?", "Could remote work or a workplace assignment affect the apparent flow?"],
		whatWouldChangeMinds: ["Use a travel survey or other appropriate observations to study trips actually made."],
		misconceptions: ["A residence-to-job link is not proof of a daily commute."],
		editorSummary: "LODES uses administrative job and location data.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Is the source an administrative job flow or a survey of physical travel?",
		uncertainty: "Workplace assignment for employers with multiple establishments can introduce uncertainty.",
		sources: [
			reference("OnTheMap Frequently Asked Questions", "U.S. Census Bureau", "https://lehd.ces.census.gov/applications/help/onthemap/faqs.html", "Describes differences between LODES job links and physical travel to work."),
			reference("Two Perspectives on Commuting", "U.S. Census Bureau", "https://lehd.ces.census.gov/applications/creat/paper-profile/883", "Explains differences in residence and workplace data and employer location assignment.")
		]
	}),
	commutingEntry({
		slug: "-is-commuter-adjusted-population-a-head-count-at-noon",
		title: "Is a commuter-adjusted population estimate a head count at noon?",
		bottomLine: "No. The Census Bureau starts with resident population, adds workers who work in the area and subtracts workers who live there. This approximates the effect of commuting on the population present during a typical workday. It does not count everyone physically there at a particular hour, such as shoppers or tourists.",
		stableCore: ["The estimate adjusts population for workplace and residence patterns.", "It is not an observation of the exact number present at one time."],
		openQuestions: ["When do local shifts bring workers into or out of the area?", "Would visitors outside the workforce change actual daytime presence?"],
		whatWouldChangeMinds: ["Use date- and time-specific observations for a question about a particular hour."],
		misconceptions: ["A commuter-adjusted total is not live occupancy data."],
		editorSummary: "The estimate adjusts population for workplace and residence patterns.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "When do local shifts bring workers into or out of the area?",
		uncertainty: "Remote work and nonwork visitors can affect actual presence differently from the estimate.",
		sources: [
			reference("ACS Tables Used to Calculate Commuter-Adjusted Population", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/guidance/calculations/acs-tables.html", "Specifies the calculation based on residents and workers."),
			reference("Commuting: Journey to Work", "U.S. Census Bureau", "https://www.census.gov/data/academy/resources/one-pagers/commuting.html", "Defines commuter-adjusted population and the role of work locations.")
		]
	}),
	commutingEntry({
		slug: "-do-the-acs-carpool-totals-count-cars-or-workers",
		title: "Do ACS carpool totals count cars or workers?",
		bottomLine: "The usual means-of-transportation table counts workers. Two workers riding together can both be reported as carpoolers while traveling in one vehicle. The survey also has a vehicle estimate that accounts for reported occupancy instead of treating each carpooler as a separate car.",
		stableCore: ["The commute-mode table counts people traveling to work.", "The vehicle estimate uses fractions based on occupancy."],
		openQuestions: ["Does the report show workers or estimated commuting vehicles?", "How many people share the vehicle in the reported categories?"],
		whatWouldChangeMinds: ["Use the estimated vehicle measure when comparing vehicles rather than people."],
		misconceptions: ["Two carpoolers do not automatically mean two cars were on the road."],
		editorSummary: "The commute-mode table counts people traveling to work.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Does the report show workers or estimated commuting vehicles?",
		uncertainty: "The estimate is based on reported occupancy rather than a direct count of traffic.",
		sources: [
			reference("American Community Survey 2023 Subject Definitions: Commuting Vehicles", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/acs/tech_docs/subject_definitions/2023_ACSSubjectDefinitions.pdf#page=105", "Explains occupancy, workers and the separate estimate for commuting vehicles."),
			reference("Frequently Asked Questions About Commuting", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/about/faq.html", "Explains ACS commuting scope, mode choice, travel time and geographic treatment.")
		]
	}),
	commutingEntry({
		slug: "-is-an-acs-five-year-commute-estimate-just-a-figure-for-the-last-year",
		title: "Is an ACS five-year commute estimate a figure for the last year listed?",
		bottomLine: "No. The estimate pools data collected across the entire five-year span. It is not a measure of commuting in the last year and it is not calculated by taking a simple average of five published one-year estimates. That matters if travel behavior changed during the period.",
		stableCore: ["The five-year product reflects a period of data collection.", "Overlapping periods contain much of the same information."],
		openQuestions: ["Does the table identify a one-year or five-year interval?", "How much overlap is there between the estimates?"],
		whatWouldChangeMinds: ["Compare non-overlapping periods of the same type when following Census guidance."],
		misconceptions: ["The final year in the label is not the sole year represented."],
		editorSummary: "The five-year product reflects a period of data collection.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Does the table identify a one-year or five-year interval?",
		uncertainty: "Broader time coverage can improve precision while making changes harder to time.",
		sources: [
			reference("Period Estimates in the American Community Survey", "U.S. Census Bureau", "https://www.census.gov/newsroom/blogs/random-samplings/2022/03/period-estimates-american-community-survey.html", "Explains pooling observations and why overlapping estimates are not independent."),
			reference("General Guidelines for Using the ACS", "U.S. Census Bureau", "https://www.census.gov/help/topics/faq.what-are-some-general-guidelines-for-using-the-acs.html", "Describes comparable time spans for interpreting or comparing ACS estimates.")
		]
	}),
	commutingEntry({
		slug: "-why-is-2020-missing-from-some-census-commuting-time-series",
		title: "Why is 2020 missing from some Census commuting time series?",
		bottomLine: "The Census Bureau did not release its standard 2020 ACS one-year product after the pandemic disrupted data collection. It issued experimental estimates instead, and its regular commuting figures omit that one-year result. The gap reflects a comparability decision, not a year without commuters or without any survey information.",
		stableCore: ["The 2020 one-year experimental release differs from standard ACS estimates.", "Census commuting trend charts omit it to avoid a misleading comparison."],
		openQuestions: ["Is the chart using standard one-year figures or experimental data?", "Is the statistic from a different ACS product that includes 2020?"],
		whatWouldChangeMinds: ["Check the release guidance before comparing an experimental value with standard figures."],
		misconceptions: ["A missing year does not imply commuting stopped."],
		editorSummary: "The 2020 one-year experimental release differs from standard ACS estimates.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Is the chart using standard one-year figures or experimental data?",
		uncertainty: "These limitations are specific to the affected data product and release.",
		sources: [
			reference("Comparing 2020 American Community Survey Data", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/acs/guidance/comparing-acs-data/2020.html", "Explains the experimental release and its comparison limitations."),
			reference("United States Commuting at a Glance", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/guidance/acs-1yr.html", "Shows regular commuting trends and explains why the standard series omits 2020.")
		]
	}),
	commutingEntry({
		slug: "-does-the-acs-commuting-table-include-separate-trips-for-every-job",
		title: "Does the ACS commuting table include a separate commute for every job a worker holds?",
		bottomLine: "No. The commuting measure describes the job worked for the most hours in the reference week. For a person with two jobs, the commute for the shorter job need not appear in the usual commute table. Surveys with multiple job reports can give a different picture of work travel.",
		stableCore: ["The ACS describes a main job for commuting questions.", "Multiple jobs do not necessarily produce multiple commute entries."],
		openQuestions: ["Which job is selected by each survey?", "Does the question ask about workers or trips to all jobs?"],
		whatWouldChangeMinds: ["Use a multi-job travel source when counting commutes associated with secondary jobs."],
		misconceptions: ["One reported commute does not establish that a worker makes only one work journey."],
		editorSummary: "The ACS describes a main job for commuting questions.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Which job is selected by each survey?",
		uncertainty: "The job chosen can differ between surveys using different reference rules.",
		sources: [
			reference("Comparing Commute Modes and Home-Based Work Across Census Surveys", "U.S. Census Bureau", "https://www2.census.gov/library/working-papers/2026/demo/sehsd-wp2026-10.pdf", "Compares reference periods, main-job commuting and home-based work concepts in federal surveys."),
			reference("American Community Survey Informational Questionnaire, 2026", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/acs/methodology/questionnaires/2026/quest26GQ.pdf#page=7", "Shows the questions about usual mode, place of work, departure and duration.")
		]
	}),
	commutingEntry({
		slug: "-does-a-census-time-leaving-for-work-tell-you-when-workers-arrived",
		title: "Does a Census “time leaving for work” estimate tell you when workers arrived?",
		bottomLine: "No. It describes when workers usually left home for the commute. The survey asks about usual travel duration separately. An estimate of typical departure times should not be read as arrival times, especially when trip lengths differ substantially across workers.",
		stableCore: ["Departure times describe the start of the commute.", "Arrival depends on both departure and duration."],
		openQuestions: ["Does the table report leaving home or reaching work?", "Are individual departure and duration data linked or only summarized separately?"],
		whatWouldChangeMinds: ["Use a compatible arrival measure or linked trip information to study when people reach work."],
		misconceptions: ["A peak in departures is not necessarily a peak in arrivals."],
		editorSummary: "Departure times describe the start of the commute.",
		population: "Workers and trips represented in the cited U.S. commuting surveys and employment records.",
		scope: "Does the table report leaving home or reaching work?",
		uncertainty: "Published time bands may limit the precision of comparisons.",
		sources: [
			reference("American Community Survey Informational Questionnaire, 2026", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/acs/methodology/questionnaires/2026/quest26GQ.pdf#page=7", "Shows the questions about usual mode, place of work, departure and duration."),
			reference("Frequently Asked Questions About Commuting", "U.S. Census Bureau", "https://www.census.gov/topics/employment/commuting/about/faq.html", "Explains ACS commuting scope, mode choice, travel time and geographic treatment.")
		]
	})
];
