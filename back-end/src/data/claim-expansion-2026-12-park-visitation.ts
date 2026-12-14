import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:55:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function parkEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["National Park Service Visitor Use Statistics program, annual statistical abstracts and Visitor Spending Effects methodology"],
		excludedEvidence: ["Exclude comparisons with mismatched visitor counts or geographic scope and claims about current access drawn from annual totals."]
	}, checkedAt);
}

export const parkVisitationClaims = [
	parkEntry({
		slug: "do-national-park-visits-count-distinct-people",
		title: "Do U.S. national park visit totals count distinct people?",
		bottomLine: "No. The National Park Service reports visits, so a person returning to the same park on another day can add another visit. A park with a million visits did not necessarily receive a million different people. Estimating distinct visitors requires information beyond the visit total.",
		stableCore: ["Repeat visitors can contribute more than one visit.", "Entrance statistics do not deduplicate people over an entire year."],
		openQuestions: ["How common are repeat visits for this park?", "Does the survey of unique people cover the same population and period?"],
		whatWouldChangeMinds: ["Use a survey designed to estimate people rather than visits."],
		misconceptions: ["One million visits does not establish one million different visitors."],
		editorSummary: "Repeat visitors can contribute more than one visit.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "How common are repeat visits for this park?",
		uncertainty: "Entrance-counting methods vary between parks.",
		sources: [
			reference("Visitor Use Statistics Frequently Asked Questions", "U.S. National Park Service", "https://home.nps.gov/subjects/socialscience/statistics-faq.htm", "Explains visits, overnight counts, activity participation and vehicle multipliers."),
			reference("Comprehensive Survey of the American Public: Broad Comparisons", "U.S. National Park Service", "https://irma.nps.gov/DataStore/FileSource/Get/2272028?filename=NPS_CSAP-3_Broad-Comparisons-Report_FINAL_508.pdf#page=16", "Distinguishes entrance counts and surveys that estimate people.")
		]
	}),
	parkEntry({
		slug: "do-two-national-parks-in-one-day-count-as-two-visits",
		title: "Do two national park units in one day count as two visits?",
		bottomLine: "Yes, when they are separately authorized units and both entries qualify. Same-day reentry into the same park, including another section of that park, is treated as one visit under the National Park Service definition. Two units next to each other can still be counted separately.",
		stableCore: ["The visit unit follows the authorized park boundary.", "Same-day reentry into one park is not another visit under the general rule."],
		openQuestions: ["Are these separate authorized units or parts of one unit?", "How does the local procedure account for repeat entries?"],
		whatWouldChangeMinds: ["Check the park identities before counting separate destinations."],
		misconceptions: ["Two separate entrances do not necessarily mean two park units."],
		editorSummary: "The visit unit follows the authorized park boundary.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Are these separate authorized units or parts of one unit?",
		uncertainty: "Same-day adjustments are made where practicable.",
		sources: [
			reference("National Park Service Visitor Use Statistics Definitions", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/nps-visitor-use-statistics-definitions.htm", "Defines visits, visitor hours, visitor days and overnight stays."),
			reference("National Park Service Statistical Abstract 2024", "U.S. National Park Service", "https://irma.nps.gov/DataStore/FileSource/Get/2310175?filename=Statistical+abstract+2024.pdf#page=14", "Explains official reporting, same-day visit counting and time units.")
		]
	}),
	parkEntry({
		slug: "does-driving-through-a-national-park-count-as-a-recreation-visit",
		title: "Does driving through a national park count as a recreation visit?",
		bottomLine: "It depends on the purpose and the counting procedure. The National Park Service can report commuting and other through traffic as non-recreation visits, and some brief transit does not qualify for reporting. Driving for pleasure or making a recreational visit is a different use from taking a shortcut to work.",
		stableCore: ["Recreation and non-recreation visits are reported separately.", "A road counter can observe traffic with several purposes."],
		openQuestions: ["Is the person visiting the park or using the route to reach another place?", "How does the park remove or classify routine traffic?"],
		whatWouldChangeMinds: ["Check the local count procedure before treating through traffic as recreation visitation."],
		misconceptions: ["Travel through a park is not automatically a recreation visit."],
		editorSummary: "Recreation and non-recreation visits are reported separately.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Is the person visiting the park or using the route to reach another place?",
		uncertainty: "Road access and ways of estimating trip purpose vary across units.",
		sources: [
			reference("National Park Service Visitor Use Statistics Definitions", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/nps-visitor-use-statistics-definitions.htm", "Defines visits, visitor hours, visitor days and overnight stays."),
			reference("Mount Rainier National Park Annual Visitation", "U.S. National Park Service", "https://www.nps.gov/mora/learn/management/annual-visitation.htm", "Shows recreation and non-recreation categories for a specific unit.")
		]
	}),
	parkEntry({
		slug: "do-national-park-overnight-stays-count-people-or-bookings",
		title: "Do national park overnight stays count people or bookings?",
		bottomLine: "They count person-nights. If a family of four stays inside a park for two nights, that adds eight overnight stays even if it made just one reservation. The number describes use of overnight facilities or areas rather than the number of trips, people or campsites booked.",
		stableCore: ["Each qualifying person-night contributes one stay.", "The measure can be reported separately by lodging or campground type."],
		openQuestions: ["Which lodging types does the number cover?", "Is another figure counting parties, bookings or person-nights?"],
		whatWouldChangeMinds: ["Use reservations for booking volume and person-nights for use over time."],
		misconceptions: ["Eight overnight stays do not have to represent eight different people."],
		editorSummary: "Each qualifying person-night contributes one stay.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Which lodging types does the number cover?",
		uncertainty: "Some overnight uses are excluded by the reporting definitions.",
		sources: [
			reference("National Park Service Visitor Use Statistics Definitions", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/nps-visitor-use-statistics-definitions.htm", "Defines visits, visitor hours, visitor days and overnight stays."),
			reference("Visitor Use Statistics Frequently Asked Questions", "U.S. National Park Service", "https://home.nps.gov/subjects/socialscience/statistics-faq.htm", "Explains visits, overnight counts, activity participation and vehicle multipliers.")
		]
	}),
	parkEntry({
		slug: "can-national-park-activity-totals-exceed-visits",
		title: "Can national park activity totals exceed the number of visits?",
		bottomLine: "Yes. The same visit can include hiking, sightseeing and camping. It contributes one recreation visit and can be represented under several separate activity categories. Adding all the categories therefore measures participation across activities, not the number of visits.",
		stableCore: ["A visit can include more than one activity type.", "The sum of categories need not equal the recreation visit total."],
		openQuestions: ["Which activities are included in the reported categories?", "Is the question about any activity or total participation across activities?"],
		whatWouldChangeMinds: ["Use the recreation visit count for visits or measure overlap before combining activity categories."],
		misconceptions: ["Activity categories are not mutually exclusive across a visit."],
		editorSummary: "A visit can include more than one activity type.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Which activities are included in the reported categories?",
		uncertainty: "Coverage depends on the activities included and how they are reported.",
		sources: [
			reference("Visitor Use Statistics Frequently Asked Questions", "U.S. National Park Service", "https://home.nps.gov/subjects/socialscience/statistics-faq.htm", "Explains visits, overnight counts, activity participation and vehicle multipliers."),
			reference("National Park Service Visitor Use Statistics Definitions", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/nps-visitor-use-statistics-definitions.htm", "Defines visits, visitor hours, visitor days and overnight stays.")
		]
	}),
	parkEntry({
		slug: "can-national-park-visits-fall-while-visitor-hours-rise",
		title: "Can national park visits fall while visitor hours rise?",
		bottomLine: "Yes. Visitor hours add up time spent by everyone, while visits count qualifying entries. If fewer people visit but stay much longer, their combined time can rise. A park's busiest season by number of visits therefore need not be its highest by visitor hours.",
		stableCore: ["Visitor hours combine time and number of people.", "The average duration can change independently of the number of visits."],
		openQuestions: ["Are the time and visit totals for identical categories?", "Did average duration change between the periods?"],
		whatWouldChangeMinds: ["Compare matching visitor hours and visits to interpret how stays changed."],
		misconceptions: ["More hours do not necessarily mean more visits."],
		editorSummary: "Visitor hours combine time and number of people.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Are the time and visit totals for identical categories?",
		uncertainty: "Parks may estimate visit duration rather than observe every departure.",
		sources: [
			reference("National Park Service Visitor Use Statistics Definitions", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/nps-visitor-use-statistics-definitions.htm", "Defines visits, visitor hours, visitor days and overnight stays."),
			reference("National Park Service Visitor Use Data", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/visitor-use-statistics-dashboard.htm", "Presents visit and duration measures and explains historical coverage and collection limits.")
		]
	}),
	parkEntry({
		slug: "is-an-nps-visitor-day-twenty-four-hours",
		title: "Is a National Park Service visitor day 24 hours?",
		bottomLine: "No. In National Park Service statistics, a visitor day equals 12 visitor-hours. For example, six people spending two hours each make one visitor day in that measure. It is a unit of combined time, not a count of visitors spending a full day or staying overnight.",
		stableCore: ["A visitor day is a conversion from person-hours.", "Several short stays can add up to the same reported amount of time."],
		openQuestions: ["What agency defines the visitor day in this table?", "Is the value a duration unit or an overnight count?"],
		whatWouldChangeMinds: ["Check the time conversion before comparing to another agency's figures."],
		misconceptions: ["One visitor day does not imply anyone remained at the site for 24 hours."],
		editorSummary: "A visitor day is a conversion from person-hours.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "What agency defines the visitor day in this table?",
		uncertainty: "Other organizations may define the unit differently.",
		sources: [
			reference("National Park Service Visitor Use Statistics Definitions", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/nps-visitor-use-statistics-definitions.htm", "Defines visits, visitor hours, visitor days and overnight stays."),
			reference("National Park Service Statistical Abstract 2024", "U.S. National Park Service", "https://irma.nps.gov/DataStore/FileSource/Get/2310175?filename=Statistical+abstract+2024.pdf#page=14", "Explains official reporting, same-day visit counting and time units.")
		]
	}),
	parkEntry({
		slug: "do-national-park-vehicle-counters-count-individual-visitors-directly",
		title: "Do national park vehicle counters count individual visitors directly?",
		bottomLine: "No. A vehicle counter registers vehicles, and a park can estimate people by applying a persons-per-vehicle factor. An entrance with more full cars or buses can have more people than one with a similar car count. Local procedures may also account for traffic that does not represent recreation visits.",
		stableCore: ["A vehicle count is not a direct count of occupants.", "The person-per-vehicle factor can vary by location, season or vehicle type."],
		openQuestions: ["What is the multiplier at this entrance?", "How are other transport modes included?"],
		whatWouldChangeMinds: ["Read the official counting procedure for the park and year."],
		misconceptions: ["Equal vehicle counts need not mean equal visitor counts."],
		editorSummary: "A vehicle count is not a direct count of occupants.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "What is the multiplier at this entrance?",
		uncertainty: "Usage patterns can change faster than conversion factors are updated.",
		sources: [
			reference("Visitor Use Statistics Frequently Asked Questions", "U.S. National Park Service", "https://home.nps.gov/subjects/socialscience/statistics-faq.htm", "Explains visits, overnight counts, activity participation and vehicle multipliers."),
			reference("Lessons Learned from Parkwide Visitor Use Modeling", "U.S. National Park Service", "https://www.nps.gov/articles/000/ips-visitor-use-modeling-lessons.htm", "Explains vehicle counters and other estimation inputs used at parks.")
		]
	}),
	parkEntry({
		slug: "do-us-national-park-system-visit-totals-include-sites-that-are-not-called-national-parks",
		title: "Do U.S. National Park System visit totals include places that are not called national parks?",
		bottomLine: "Yes. The systemwide figure can include reporting monuments, historical parks, recreation areas and other designations, not only places whose name ends in National Park. A ranking of designated national parks can therefore have a different pool of sites than a ranking of all reporting units.",
		stableCore: ["The system contains several different official designations.", "A national park ranking can filter the larger set of reporting units."],
		openQuestions: ["Which designations are included in the ranking?", "Does it use the whole system or one group?"],
		whatWouldChangeMinds: ["Check the list of eligible units before comparing ranks."],
		misconceptions: ["A systemwide total is not limited to the National Park designation."],
		editorSummary: "The system contains several different official designations.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Which designations are included in the ranking?",
		uncertainty: "Reports sometimes group less numerous designations into one category.",
		sources: [
			reference("National Park Service Visitor Use Data", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/visitor-use-statistics-dashboard.htm", "Presents visit and duration measures and explains historical coverage and collection limits."),
			reference("National Park Service Statistical Abstract 2025", "U.S. National Park Service", "https://irma.nps.gov/DataStore/Reference/Profile/2318258", "Describes the annual results and the units included in official reporting.")
		]
	}),
	parkEntry({
		slug: "does-a-missing-national-park-visitor-count-mean-no-one-visited",
		title: "Does a missing national park visitor count mean no one visited?",
		bottomLine: "No. Some National Park System units do not report official visitor use statistics. The 2025 abstract, for example, says 406 of 433 units reported. A site without a published figure can still receive visitors. Use the reported coverage when reading annual totals or comparing years.",
		stableCore: ["Reporting coverage is narrower than the list of authorized units.", "A missing row is different from a reported zero."],
		openQuestions: ["Did this park report for the year being compared?", "Did more or fewer units report between years?"],
		whatWouldChangeMinds: ["Check the report's unit coverage before interpreting a gap or comparing totals."],
		misconceptions: ["An absent count is not evidence that the park received zero visits."],
		editorSummary: "Reporting coverage is narrower than the list of authorized units.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Did this park report for the year being compared?",
		uncertainty: "Reporting coverage can change from year to year.",
		sources: [
			reference("National Park Service Statistical Abstract 2025", "U.S. National Park Service", "https://irma.nps.gov/DataStore/Reference/Profile/2318258", "Describes the annual results and the units included in official reporting."),
			reference("Visitor Use Statistics Frequently Asked Questions", "U.S. National Park Service", "https://home.nps.gov/subjects/socialscience/statistics-faq.htm", "Explains visits, overnight counts, activity participation and vehicle multipliers.")
		]
	}),
	parkEntry({
		slug: "can-a-national-parks-visit-count-change-after-a-method-update",
		title: "Can a national park’s visit count change after a measurement update?",
		bottomLine: "Yes. An updated counting procedure can change which entrances are counted or how vehicles are converted to visits. A year-to-year shift may therefore reflect changes in visitor activity, changes in measurement, or both. The National Park Service keeps official counting procedures for reporting parks.",
		stableCore: ["Each reporting park uses a documented counting procedure.", "A new input or conversion can affect comparability with earlier estimates."],
		openQuestions: ["Did the site revise the counting procedure?", "Did entrances, access or operations change in the same period?"],
		whatWouldChangeMinds: ["Check archived procedures and other demand measures before interpreting a break in the series."],
		misconceptions: ["A reported change is not always directly comparable across a method change."],
		editorSummary: "Each reporting park uses a documented counting procedure.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Did the site revise the counting procedure?",
		uncertainty: "The effect of a change may be difficult to isolate without overlapping data.",
		sources: [
			reference("National Park Service Visitor Use Statistics Program", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/visitor-use-statistics.htm", "Describes park-specific procedures and where to find their archived versions."),
			reference("National Park Service Visitor Use Data", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/visitor-use-statistics-dashboard.htm", "Presents visit and duration measures and explains historical coverage and collection limits.")
		]
	}),
	parkEntry({
		slug: "is-national-park-visitor-spending-the-same-as-total-economic-output",
		title: "Is national park visitor spending the same as total economic output?",
		bottomLine: "No. Visitors' trip spending is what they spend on items such as lodging, food and recreation. The National Park Service's economic analysis uses a model to estimate broader output supported by that spending, including activity through suppliers and worker spending. The larger number is not an additional receipt paid by visitors.",
		stableCore: ["Trip spending is an input to the economic model.", "Total modeled output includes direct and secondary activity."],
		openQuestions: ["Does the figure show spending, output or value added?", "What boundary was used for the economic model?"],
		whatWouldChangeMinds: ["Use the published metric names when comparing amounts and avoid adding spending to its modeled effect."],
		misconceptions: ["Modeled economic output is not park revenue."],
		editorSummary: "Trip spending is an input to the economic model.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "Does the figure show spending, output or value added?",
		uncertainty: "Estimates depend on the data and assumptions for the regional economy.",
		sources: [
			reference("Economic Contributions to Communities", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/economic-contributions.htm", "Distinguishes trip-related spending in gateway communities from economic contributions."),
			reference("2024 National Park Visitor Spending Effects", "U.S. National Park Service", "https://www.nps.gov/nature/customcf/NPS_Data_Visualization/docs/NPS_2024_Visitor_Spending_Effects.pdf", "Describes the spending estimates and the model used to estimate economic effects.")
		]
	}),
	parkEntry({
		slug: "do-national-park-visitor-spending-estimates-only-count-purchases-inside-the-park",
		title: "Do national park visitor spending estimates count only purchases inside the park?",
		bottomLine: "No. The National Park Service estimates trip spending in gateway communities near parks, so it can include purchases such as a meal or lodging outside the boundary. That is why visitor spending in an economic report can be much larger than money paid directly to the park.",
		stableCore: ["The geography of trip spending can extend beyond park property.", "Nearby businesses can receive spending related to the trip."],
		openQuestions: ["How does the analysis define its gateway area?", "Is the figure for visitor spending or a specific park's receipts?"],
		whatWouldChangeMinds: ["Use the study's geographic boundary and spending categories when interpreting its total."],
		misconceptions: ["A park can support spending that is not collected by the park."],
		editorSummary: "The geography of trip spending can extend beyond park property.",
		population: "Units covered by U.S. National Park Service visitor statistics and related spending studies.",
		scope: "How does the analysis define its gateway area?",
		uncertainty: "Results depend on the gateway definition and the visitor survey or model.",
		sources: [
			reference("Economic Contributions to Communities", "U.S. National Park Service", "https://www.nps.gov/subjects/socialscience/economic-contributions.htm", "Distinguishes trip-related spending in gateway communities from economic contributions."),
			reference("2024 National Park Visitor Spending Effects", "U.S. National Park Service", "https://www.nps.gov/nature/customcf/NPS_Data_Visualization/docs/NPS_2024_Visitor_Spending_Effects.pdf", "Describes the spending estimates and the model used to estimate economic effects.")
		]
	})
];
