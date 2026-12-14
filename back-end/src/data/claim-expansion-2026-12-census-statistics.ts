import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:22:59.000Z";

function censusSource(title: string, url: string, note: string) {
	return researchSource(title, "U.S. Census Bureau", undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const acsComparison = (note: string) => censusSource("Comparing ACS Data", "https://www.census.gov/programs-surveys/acs/guidance/comparing-acs-data.html", note);
const estimateUpdates = (note: string) => censusSource("Annual Updates to the Data and Methodology Used to Produce Population Estimates", "https://www.census.gov/newsroom/blogs/random-samplings/2026/01/updates-data-methodology-population-estimates.html", note);
const residenceCriteria = (note: string) => censusSource("Residence Criteria and Residence Situations for the 2020 Census of the United States", "https://www.census.gov/content/dam/Census/programs-surveys/decennial/2020-census/2020-Census-Residence-Criteria.pdf", note);

function censusEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["U.S. Census Bureau survey documentation, methodology reports, and geographic definitions"],
		excludedEvidence: ["Exclude interpretations of other countries' censuses and determinations about a specific person's eligibility or legal status."]
	}, checkedAt);
}

export const censusStatisticsClaims = [
	censusEntry({
		slug: "where-did-the-2020-us-census-count-college-students-living-away-from-home",
		title: "Where did the 2020 U.S. census count college students living away from home?",
		bottomLine: "Generally where they lived while attending college, whether that was a dorm or an off-campus home. A temporary visit to their parents did not usually move the count. For the 2020 census, the Bureau also told students sent home by pandemic-related school closures to be counted at their college residence.",
		stableCore: ["The census used a usual-residence rule, with specific instructions for different situations.", "An address used for mail does not by itself determine where a student is counted."],
		openQuestions: ["Was the student living away while attending a college in the United States?", "Was a temporary absence involved?"],
		whatWouldChangeMinds: ["Read the residence instructions for the census year and the student's living arrangement."],
		misconceptions: ["Being a dependent or using a parent's mailing address did not automatically move the census count to that home."],
		editorSummary: "The 2020 rules generally counted college students at their college residence.",
		population: "Students attending college in the United States during the 2020 decennial census.",
		scope: "Explain usual residence for the 2020 census, including the contemporary school-closure guidance.",
		uncertainty: "Students living with parents or studying abroad have different circumstances and are not covered by the away-at-college example.",
		sources: [
			residenceCriteria("Specifies the usual residence for students living on or off campus away from parents."),
			censusSource("Ensuring an Accurate Count of College Students and Towns in the 2020 Census", "https://www.census.gov/newsroom/press-releases/2020/2020-college-students.html", "Explains how the Bureau applied the rules during pandemic-related closures.")
		]
	}),
	censusEntry({
		slug: "does-the-household-population-include-people-in-dorms-and-nursing-homes",
		title: "Does the U.S. household population include people in dorms and nursing homes?",
		bottomLine: "Generally no. Census tables distinguish people living in housing units from people living in group quarters, such as college dorms and nursing homes. A total resident population can include both, while a table limited to the household population leaves group quarters out.",
		stableCore: ["Group quarters include institutional and noninstitutional settings.", "The population covered by a particular table can be narrower than the survey's overall sample."],
		openQuestions: ["Does the table cover households, group quarters or all residents?", "How does the data product classify the type of housing in question?"],
		whatWouldChangeMinds: ["Check the table's population definition and cross-check totals with a group quarters breakdown."],
		misconceptions: ["Being outside the household population does not necessarily mean being absent from the population count."],
		editorSummary: "Group quarters and households are reported as distinct living arrangements.",
		population: "United States statistics about people in housing units and group quarters.",
		scope: "Explain why household-only tables can differ from total-population tables.",
		uncertainty: "Surveys and tables can include or exclude different types of group quarters.",
		sources: [
			censusSource("Group Quarters and Residence Rules for Income", "https://www.census.gov/topics/income-poverty/income/guidance/group-quarters.html", "Lists categories and explains differences in coverage across products."),
			censusSource("Group quarters in the American Community Survey", "https://www.census.gov/help/topics/faq.can-you-tell-me-about-group-quarters-or-group-housing-in-acs.html", "Defines group quarters and describes their inclusion in the ACS sample.")
		]
	}),
	censusEntry({
		slug: "are-a-household-and-a-family-the-same-in-us-census-statistics",
		title: "Are a household and a family the same in U.S. census statistics?",
		bottomLine: "No. A household is everyone occupying a housing unit, even if only one person lives there. A family is two or more people who live together and are related by birth, marriage or adoption. Unrelated roommates can form a household without forming a family.",
		stableCore: ["A person living alone forms a household.", "A household can include people who are not part of the householder's family."],
		openQuestions: ["Does the table count households, families or family groups?", "Is the statistic about everyone in the housing unit or just related members?"],
		whatWouldChangeMinds: ["Use the published table's definitions and denominator before comparing it with another table."],
		misconceptions: ["Household counts and family counts are not interchangeable denominators."],
		editorSummary: "Households describe who shares a housing unit; families also require a specified relationship.",
		population: "United States Census Bureau household and family statistics.",
		scope: "Distinguish official statistical units from everyday uses of household and family.",
		uncertainty: "Rules for family groups and subfamilies can vary by product and require separate table definitions.",
		sources: [
			censusSource("How does the U.S. Census Bureau define a household and a family?", "https://www.census.gov/help/topics/faq.how-does-the-us-census-bureau-define-a-household-and-a-family.html", "Gives the Census Bureau definitions of each unit."),
			censusSource("Families and Households Glossary", "https://www.census.gov/topics/families/families-and-households/about/glossary.html", "Explains additional table distinctions, including family groups.")
		]
	}),
	censusEntry({
		slug: "why-can-two-us-census-products-report-different-population-totals",
		title: "Why can two U.S. Census Bureau products report different population totals?",
		bottomLine: "They can use different dates, samples and methods. The decennial census counts residents for a reference date. Annual population estimates update a census-based starting point using demographic changes. The American Community Survey samples households and group quarters to estimate characteristics over a period, and is generally not the preferred source for the total head count.",
		stableCore: ["A release date is not necessarily the date or period the number describes.", "The Bureau recommends decennial counts or its Population Estimates Program for total population where available."],
		openQuestions: ["Are both numbers for the same boundary, population and date?", "Does the task require a total count or a survey characteristic?"],
		whatWouldChangeMinds: ["Identify the source product, reference period and method before treating the difference as population change."],
		misconceptions: ["Two different numbers from the same agency do not automatically indicate an inconsistency."],
		editorSummary: "The census, survey and annual estimate serve different measurement purposes.",
		population: "United States decennial census, Population Estimates Program, and American Community Survey products.",
		scope: "Explain differences in totals across products rather than choose a single source for every statistic.",
		uncertainty: "The best product depends on the required geography, time period and population detail.",
		sources: [
			acsComparison("Explains why the ACS is used for characteristics and recommends other products for population totals."),
			estimateUpdates("Describes how annual estimates incorporate population changes since the census base.")
		]
	}),
	censusEntry({
		slug: "can-you-read-a-one-year-change-from-two-overlapping-acs-five-year-estimates",
		title: "Can you read a one-year change from two overlapping ACS five-year estimates?",
		bottomLine: "Not directly. Two consecutive five-year releases have four collection years in common. Their difference compares two partly shared periods, rather than measuring change from one last year to the next. The Census Bureau recommends comparing nonoverlapping periods of the same length.",
		stableCore: ["Each five-year estimate draws on data collected throughout its window.", "A new annual release replaces part of the window rather than providing five wholly new years."],
		openQuestions: ["How many collection years do the estimates share?", "Are comparable one-year estimates or separate five-year periods available?"],
		whatWouldChangeMinds: ["Compare nonoverlapping estimates with matched definitions and check uncertainty for the difference."],
		misconceptions: ["The final year in the label is not a stand-alone measurement year for that value."],
		editorSummary: "Successive five-year releases overlap and cannot isolate an annual change.",
		population: "Public American Community Survey five-year estimates.",
		scope: "Explain comparisons between overlapping releases rather than the definition of a single estimate.",
		uncertainty: "Nonoverlapping comparisons still need to account for margins of error and changes in definitions or boundaries.",
		sources: [
			acsComparison("Recommends comparisons between nonoverlapping five-year periods."),
			censusSource("What are some general guidelines for using the American Community Survey?", "https://www.census.gov/help/topics/faq.what-are-some-general-guidelines-for-using-the-acs.html", "Works through how many collection years consecutive five-year releases share.")
		]
	}),
	censusEntry({
		slug: "why-can-a-new-population-estimate-change-the-number-for-an-earlier-year",
		title: "Why can a new U.S. population estimate change the number for an earlier year?",
		bottomLine: "Each release of annual estimates can update the whole series back to the last census. Better source records or revised methods can change earlier estimates. To measure growth, compare the years within one release rather than taking one year from an older release and another from a newer one.",
		stableCore: ["A vintage is a release of the full series, not just the number for the newest year.", "Differences between vintages can reflect revisions rather than movement of people."],
		openQuestions: ["Which release vintage supplied each value?", "Did the estimates use revised migration data or a different method?"],
		whatWouldChangeMinds: ["Compare both years from the same vintage, then separately compare the same year across releases if the revision is of interest."],
		misconceptions: ["A revision to the same reference year is not a year of demographic growth or decline."],
		editorSummary: "A new annual release can revise the estimates for earlier years.",
		population: "U.S. Census Bureau annual Population Estimates Program releases.",
		scope: "Separate changes in the measurement vintage from changes across population reference years.",
		uncertainty: "Revision size varies by year, geography and component of population change.",
		sources: [
			estimateUpdates("Explains why a new vintage supersedes previous time series."),
			censusSource("Vintage 2025 Population Estimates final release", "https://www.census.gov/newsroom/press-releases/2026/vintage-2025-pop-estimates.html", "Explicitly recommends comparing years within the same vintage.")
		]
	}),
	censusEntry({
		slug: "can-a-citys-count-rise-after-a-boundary-change-without-people-moving",
		title: "Can a city's population count rise after a boundary change without people moving?",
		bottomLine: "Yes. If a city adds already inhabited land, the people there become part of the city's population even if they stay in the same homes. Before treating a reported increase as evidence of new residents moving in, check that both numbers cover the same territory.",
		stableCore: ["A count follows the boundary used by its publication.", "Comparing the same name across years does not ensure that the area stayed fixed."],
		openQuestions: ["Did the city's boundary change between the two reference dates?", "Does the series restate older estimates on a common boundary?"],
		whatWouldChangeMinds: ["Compare boundary vintages and, where data allow, recompute both dates on the same geography."],
		misconceptions: ["An increase in an incorporated city's total is not automatically evidence of migration."],
		editorSummary: "An expanded city boundary can include residents who never moved.",
		population: "United States incorporated places compared across different boundary vintages.",
		scope: "Separate change in geographic coverage from change in population within fixed boundaries.",
		uncertainty: "Boundary changes and demographic changes can occur together.",
		sources: [
			censusSource("Geographic Changes", "https://www.census.gov/programs-surveys/popest/guidance-geographies/geographic-changes.html", "Explains how geographic updates are reflected in annual population estimates."),
			censusSource("How can I compare Decennial Census Redistricting Data tables from 2020 to 2010?", "https://www.census.gov/data/what-is-data-census-gov/guidance-for-data-users/frequently-asked-questions/how-can-i-compare-census-data-from-2020-to-2010-on-data-census-gov.html", "Recommends comparing boundaries so that changes in geography are not mistaken for changes in counts.")
		]
	}),
	censusEntry({
		slug: "does-a-near-zero-census-net-undercount-mean-nobody-was-missed",
		title: "Does a near-zero census net undercount mean nobody was missed?",
		bottomLine: "No. A net figure compares the count with an estimate of the population it should have covered. Missed people and people counted in error can offset one another in the total. A near-zero national result can also coexist with larger errors for particular groups or places.",
		stableCore: ["A net measure is not the sum of all counting errors.", "National net coverage can conceal differences in coverage by group or area."],
		openQuestions: ["What parts of the population did the coverage study include?", "Are omissions and erroneous enumerations reported separately?"],
		whatWouldChangeMinds: ["Check the separate coverage components and the uncertainty around the net estimate."],
		misconceptions: ["A small national net difference does not show that every person was counted once in the right place."],
		editorSummary: "Missed and erroneous counts can offset each other in a national estimate.",
		population: "United States decennial census post-enumeration coverage studies.",
		scope: "Distinguish net coverage error from separate counting errors.",
		uncertainty: "Coverage estimates themselves have uncertainty and may not represent all groups at very small geographic scales.",
		sources: [
			censusSource("The Post-Enumeration Survey: Measuring Coverage Error", "https://www.census.gov/newsroom/blogs/random-samplings/2021/12/post-enumeration-measuring-coverage-error.html", "Defines net coverage and differential undercount, and explains the estimated counts behind them."),
			censusSource("Coverage measurement definitions", "https://www2.census.gov/programs-surveys/decennial/coverage-measurement/stage-coverage_measurement/definitions/index.html", "Distinguishes gross coverage error from the net figure.")
		]
	}),
	censusEntry({
		slug: "what-does-count-imputation-mean-in-the-2020-us-census",
		title: "What does count imputation mean in the 2020 U.S. census?",
		bottomLine: "It means using a statistical procedure to fill in missing information needed for the count after collection efforts. For example, an address might be known to contain an occupied housing unit even though nobody reported how many people lived there. The procedure supplied a count for that unit rather than treating it as empty.",
		stableCore: ["A population count and a housing unit's occupancy status are separate pieces of information.", "Count imputation addresses unresolved records rather than measuring the whole population from a sample."],
		openQuestions: ["Was the unit's status unknown, or only the number of residents?", "Is the report about households or group quarters?"],
		whatWouldChangeMinds: ["Read the documentation for the specific collection and missing-data operation before interpreting a reported imputation rate."],
		misconceptions: ["A count imputed for an unresolved record is not a directly reported head count for that record."],
		editorSummary: "Count imputation supplies missing information after data collection.",
		population: "Housing and population records in the 2020 United States decennial census.",
		scope: "Explain count imputation without treating it as a measure of the overall undercount.",
		uncertainty: "Different procedures applied to different unresolved records and living arrangements.",
		sources: [
			censusSource("2020 Census Count Imputation: High-Level Overview", "https://www2.census.gov/programs-surveys/decennial/2020/program-management/memo-series/2020-memo-2021_18-overview.pdf", "Distinguishes unresolved occupancy status from an unknown count in an occupied housing unit."),
			censusSource("Results from the 2020 Census Group Quarters Count Imputation", "https://www.census.gov/library/publications/2023/decennial/2020-census-group-quarters-imputation.html", "Documents a separate process for group quarters with missing population size.")
		]
	}),
	censusEntry({
		slug: "can-a-us-metropolitan-area-include-rural-land",
		title: "Can a U.S. metropolitan area include rural land?",
		bottomLine: "Yes. A metropolitan statistical area is built from counties or equivalents around an urban core, with commuting ties used to include qualifying surrounding counties. Census urban areas are drawn using a different approach. A single metro county can include both a densely settled area and land classified as rural.",
		stableCore: ["Metro area boundaries and urban area boundaries are defined for different purposes.", "A county's inclusion in a metro area does not classify every resident or acre as urban."],
		openQuestions: ["Does the figure describe a metro area, a Census urban area or a city government boundary?", "Which boundary vintage was used?"],
		whatWouldChangeMinds: ["Overlay the relevant metro counties and Census urban-area boundaries for the same period."],
		misconceptions: ["Outside an urban area does not necessarily mean outside a metropolitan area."],
		editorSummary: "Metro areas use counties; urban and rural areas use a different classification.",
		population: "Federal metropolitan statistical areas and Census urban-rural classifications.",
		scope: "Distinguish a county-based commuting area from an urban settlement boundary.",
		uncertainty: "Delineations change with standards, updated data and geography vintages.",
		sources: [
			censusSource("Metropolitan and Micropolitan Statistical Area Glossary", "https://www.census.gov/programs-surveys/metro-micro/about/glossary.html", "Defines metropolitan statistical areas using counties and commuting ties."),
			censusSource("Urban and Rural", "https://www.census.gov/programs-surveys/geography/guidance/geo-areas/urban-rural.html", "Defines rural territory as outside the urban areas of that separate classification.")
		]
	}),
	censusEntry({
		slug: "how-is-a-population-projection-different-from-a-population-estimate",
		title: "How is a population projection different from a population estimate?",
		bottomLine: "A population estimate uses available evidence to describe how many people lived in a place on a reference date. A projection starts with a measured or estimated population and shows what could happen under assumptions about future births, deaths and migration. A later estimate can differ from an earlier projection for the same date.",
		stableCore: ["A projection is conditional on assumptions about future changes.", "An estimate can incorporate information that was not available when a projection was made."],
		openQuestions: ["Which assumptions define the projection scenario?", "When were the inputs and the baseline prepared?"],
		whatWouldChangeMinds: ["Compare scenarios and later estimates, and identify whether differences came from the starting population or subsequent demographic changes."],
		misconceptions: ["A long-range projected count is not a known future total."],
		editorSummary: "A projection describes a possible future under stated assumptions.",
		population: "U.S. Census Bureau population estimates and projections.",
		scope: "Explain the difference between an estimate for a reference date and a future scenario.",
		uncertainty: "Both products have uncertainty, and projection assumptions can matter greatly over longer horizons.",
		sources: [
			censusSource("About Population Projections", "https://www.census.gov/programs-surveys/popproj/about.html", "Contrasts estimates and projections and explains the demographic assumptions underlying projections."),
			estimateUpdates("Explains the inputs and retrospective revisions used in the annual estimates series.")
		]
	}),
	censusEntry({
		slug: "does-foreign-born-mean-noncitizen-in-us-census-statistics",
		title: "Does foreign-born mean noncitizen in U.S. census statistics?",
		bottomLine: "No. The Census Bureau uses foreign-born for people who were not U.S. citizens at birth, including people who later became citizens through naturalization. It is a different question from whether someone is a citizen now.",
		stableCore: ["The nativity category uses citizenship at birth.", "Naturalized citizens are included in the foreign-born category in these statistics."],
		openQuestions: ["Is the table reporting nativity or current citizenship?", "Are categories separated by citizenship at the time of the survey?"],
		whatWouldChangeMinds: ["Read the definitions and use the separate citizenship breakdown when that is the statistic of interest."],
		misconceptions: ["A foreign-born count cannot be read as the number of people who are currently noncitizens."],
		editorSummary: "The foreign-born category includes people who later became U.S. citizens.",
		population: "United States Census Bureau nativity and citizenship statistics.",
		scope: "Distinguish statistical nativity from current citizenship.",
		uncertainty: "The definition here is specific to these U.S. statistical products.",
		sources: [
			censusSource("Frequently Asked Questions About Foreign-Born", "https://www.census.gov/topics/population/foreign-born/about/faq.html", "Defines foreign-born and native-born categories in Census Bureau statistics."),
			censusSource("American Community Survey and Puerto Rico Community Survey 2023 Subject Definitions", "https://www2.census.gov/programs-surveys/acs/tech_docs/subject_definitions/2023_ACSSubjectDefinitions.pdf", "Shows which citizenship responses are included in the reported foreign-born population.")
		]
	}),
	censusEntry({
		slug: "why-can-a-citys-daytime-population-be-larger-than-its-resident-population",
		title: "Why can a city's daytime population be larger than its resident population?",
		bottomLine: "More people can commute into a city for work than leave it for work. A commuter-adjusted estimate starts with residents, adds workers who work there, and subtracts workers who live there. It approximates the effect of commuting rather than counting everyone present at a particular hour.",
		stableCore: ["Resident population describes where people live.", "Adding jobs and subtracting resident workers gives a net adjustment for commuting."],
		openQuestions: ["Which period and geography do the commuting data cover?", "Are tourism, shopping or school trips important to the question?"],
		whatWouldChangeMinds: ["Compare workplace and residence estimates, and use other observations if total presence at a particular time is needed."],
		misconceptions: ["A commuter-adjusted figure is not a direct count of all visitors and residents in the city during the day."],
		editorSummary: "Commuter-adjusted population adds the net flow of workers.",
		population: "United States Census Bureau commuter-adjusted population statistics.",
		scope: "Distinguish a commuting-based estimate from resident counts and direct measurements of presence.",
		uncertainty: "Remote work, schedules and nonwork trips can affect actual presence beyond what the estimate captures.",
		sources: [
			censusSource("ACS Tables Used to Calculate Commuter-Adjusted Population", "https://www.census.gov/topics/employment/commuting/guidance/calculations/acs-tables.html", "Gives the calculation using resident population, workplace workers and resident workers."),
			censusSource("Commuting (Journey to Work)", "https://www.census.gov/data/academy/resources/one-pagers/commuting.html", "Explains how commuting data are used to estimate the daytime population.")
		]
	})
];
