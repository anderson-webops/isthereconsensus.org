import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:38:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function libraryEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["Institute of Museum and Library Services Public Libraries Survey definitions, methodology and state reporting guidance"],
		excludedEvidence: ["Exclude metrics from academic and school libraries and conclusions about patrons drawn from transaction counts alone."]
	}, checkedAt);
}

export const libraryStatisticsClaims = [
	libraryEntry({
		slug: "do-public-library-visits-count-unique-people",
		title: "Do public library visits count unique people?",
		bottomLine: "No. The U.S. Public Libraries Survey counts in-person entries over the reporting year. One person who goes to the library every week adds a visit each time. A library reporting 50,000 visits has recorded activity, not established that 50,000 different people came in.",
		stableCore: ["An entry counts regardless of why the visitor came.", "Annual visit counts can be based on an estimate from typical weeks."],
		openQuestions: ["Did the library report an annual count or an estimate?", "Does the comparison account for closures or changes in opening hours?"],
		whatWouldChangeMinds: ["Use a representative resident survey or other data designed to estimate distinct visitors."],
		misconceptions: ["Dividing visits by service population does not give the percentage of people who visited."],
		editorSummary: "An entry counts regardless of why the visitor came.",
		population: "Public library in-person visits in the U.S. survey.",
		scope: "Separate entry counts from audience reach.",
		uncertainty: "Counting methods and how well typical weeks represent the year can vary.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Public Library Trends Between FY 2018 and FY 2023", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-05/FY2023-Research-Brief-508_05132026.pdf", "Reports visits, programs and attendance as separate measures.")
		]
	}),
	libraryEntry({
		slug: "does-a-library-card-count-show-who-used-the-library-this-year",
		title: "Does a library card count show who used the library this year?",
		bottomLine: "No. The U.S. survey counts registered users with a library-issued card or ID. A person can still be on the register without using the library that year, and a person can use many library services without registering. The survey asks libraries to have purged their files within the past three years.",
		stableCore: ["Registration reflects the library's enrollment records.", "The requested file cleanup does not make this an annual activity measure."],
		openQuestions: ["When did the library last clean up its registration file?", "What activity and time window would define an active user?"],
		whatWouldChangeMinds: ["Compare registrations with a separately defined count of active users for the same period."],
		misconceptions: ["A card on file does not prove that its holder borrowed anything during the year."],
		editorSummary: "Registration reflects the library's enrollment records.",
		population: "Public library registration records used for REGBOR.",
		scope: "Distinguish registrations from recent library use.",
		uncertainty: "Local rules for retaining and removing registrations affect comparability.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Library Surveys & Statistics", "South Carolina State Library", "https://www.statelibrary.sc.gov/node/3940", "Provides reporting instructions for registered borrowers, circulation components and interlibrary loans.")
		]
	}),
	libraryEntry({
		slug: "do-library-loan-counts-include-renewals",
		title: "Do library loan counts include renewals?",
		bottomLine: "Yes. In the U.S. Public Libraries Survey, physical circulation includes renewals. If you check out one book and renew it once, the transactions can add two to circulation even though you borrowed only one copy. Physical circulation also includes items other than books.",
		stableCore: ["Physical circulation counts loans of materials taken out of the library.", "Renewals add transactions without adding a different borrower or physical item."],
		openQuestions: ["Does the published series cover all physical items or just print?", "Can the local system separate initial checkouts and renewals?"],
		whatWouldChangeMinds: ["Use a transaction breakdown when the question is how many initial loans there were."],
		misconceptions: ["Physical circulation is not the number of books people finished reading."],
		editorSummary: "Physical circulation counts loans of materials taken out of the library.",
		population: "Physical item circulation in the U.S. survey.",
		scope: "Explain the transaction count for physical materials.",
		uncertainty: "Digital lending reports have separate definitions.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Library Surveys & Statistics", "South Carolina State Library", "https://www.statelibrary.sc.gov/node/3940", "Provides reporting instructions for registered borrowers, circulation components and interlibrary loans.")
		]
	}),
	libraryEntry({
		slug: "does-total-library-circulation-include-ebook-loans",
		title: "Does total library circulation include e-book loans?",
		bottomLine: "Yes. In the FY 2024 U.S. survey, total circulation adds physical item circulation to electronic loans, including e-books. The electronic measure covers items requiring authentication and available for a limited period. An open web page or an untimed reference lookup is not an e-book loan.",
		stableCore: ["A circulation total can rise even when physical borrowing falls.", "Electronic lending is a separate component of total circulation."],
		openQuestions: ["Are both years using the same electronic lending categories?", "How much of the total comes from each format?"],
		whatWouldChangeMinds: ["Use physical and electronic subtotals when comparing changes in borrowing."],
		misconceptions: ["Total circulation is not a count of print books taken from shelves."],
		editorSummary: "A circulation total can rise even when physical borrowing falls.",
		population: "U.S. FY 2024 Public Libraries Survey circulation data.",
		scope: "Distinguish electronic borrowing from physical lending and general online access.",
		uncertainty: "Earlier reporting categories and vendor coverage can differ.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Library Surveys & Statistics", "South Carolina State Library", "https://www.statelibrary.sc.gov/node/3940", "Provides reporting instructions for registered borrowers, circulation components and interlibrary loans.")
		]
	}),
	libraryEntry({
		slug: "did-public-library-website-visit-counts-measure-pageviews",
		title: "Did public library website visit counts measure pageviews?",
		bottomLine: "No. In the FY 2023 U.S. Public Libraries Survey, website visits were sessions on the library's website. Opening several pages during one session did not create another website visit per page, and library social media activity was excluded. The national survey removed this field in FY 2024.",
		stableCore: ["A session can contain several pageviews.", "The removal of the national field does not imply zero website visits."],
		openQuestions: ["Does a newer local report use the same session definition?", "Which domains and vendor platforms does the local measure cover?"],
		whatWouldChangeMinds: ["Check the year and the metric definition before joining older federal data to local site reports."],
		misconceptions: ["A missing national series is not evidence that libraries stopped tracking website use."],
		editorSummary: "A session can contain several pageviews.",
		population: "Former WEBVISIT measure in the U.S. Public Libraries Survey.",
		scope: "Separate sessions from pageviews and explain the series break.",
		uncertainty: "Local analytics definitions and coverage can still vary.",
		sources: [
			reference("FY 2023 Public Libraries Survey: Website Visits Definition", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2025-08/PLS-FY-2023-Data-Documentation-508.pdf#page=102", "Defines website visits as sessions and explains the exclusions."),
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units.")
		]
	}),
	libraryEntry({
		slug: "is-a-public-library-system-the-same-as-a-library-outlet",
		title: "Is a public library system the same as a library outlet?",
		bottomLine: "No. In the U.S. survey a library system is an administrative entity. An outlet is a point that gives people direct library service. One system can operate a central library, several branches and a bookmobile. Counting those outlets answers a different question from counting systems.",
		stableCore: ["The system describes who administers the service.", "Outlets describe where or how people can use it."],
		openQuestions: ["Does the map mark service locations or administrative offices?", "Does the outlet total include bookmobiles or separate books-by-mail services?"],
		whatWouldChangeMinds: ["Identify the survey record type before comparing reported library counts."],
		misconceptions: ["An outlet count is not necessarily a count of library buildings."],
		editorSummary: "The system describes who administers the service.",
		population: "Public library administrative entities and outlets in U.S. files.",
		scope: "Distinguish service points from governing organizations.",
		uncertainty: "Some administrative entities have only one outlet, so the counts can coincide locally.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("FY 2023 Public Libraries Survey: Outlet Type", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2025-08/PLS-FY-2023-Data-Documentation-508.pdf#page=104", "Defines direct service outlets and identifies outlet types.")
		]
	}),
	libraryEntry({
		slug: "does-each-bookmobile-stop-count-as-a-library-outlet",
		title: "Does each bookmobile stop count as a library outlet?",
		bottomLine: "No. The U.S. Public Libraries Survey counts bookmobiles by vehicles in use, not stops. One staffed bookmobile making ten stops can therefore add one bookmobile to a system's count. A stop schedule shows geographic access that the vehicle count alone misses.",
		stableCore: ["The vehicle has an organized collection, staff and scheduled public service.", "Stop locations indicate reach rather than the number of mobile units."],
		openQuestions: ["How many places does each vehicle visit?", "How frequently can people use the service at each stop?"],
		whatWouldChangeMinds: ["Use schedules, stop locations and service hours to compare access."],
		misconceptions: ["One bookmobile does not mean just one neighborhood receives service."],
		editorSummary: "The vehicle has an organized collection, staff and scheduled public service.",
		population: "Bookmobile reporting in the U.S. Public Libraries Survey.",
		scope: "Distinguish the number of vehicles from the number of places served.",
		uncertainty: "The survey's vehicle total does not describe route frequency.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("FY 2023 Public Libraries Survey: Number of Bookmobiles", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2025-08/PLS-FY-2023-Data-Documentation-508.pdf#page=80", "Counts bookmobile vehicles rather than stops.")
		]
	}),
	libraryEntry({
		slug: "do-public-library-print-collections-count-titles-or-copies",
		title: "Do public library print collections count titles or copies?",
		bottomLine: "Usually copies. The U.S. survey asks libraries to report physical print units, including duplicates. Three copies of the same qualifying printed book normally add three to the collection count. Smaller libraries can count titles if volume data are unavailable.",
		stableCore: ["A larger print count can reflect extra copies rather than a wider range of books.", "The measure excludes serial publications under the print materials definition."],
		openQuestions: ["Did the library report physical volumes or use the small-library title exception?", "How much of the collection is held in duplicate?"],
		whatWouldChangeMinds: ["Use distinct title data when comparing the variety of two collections."],
		misconceptions: ["A count of 20,000 print materials does not necessarily mean 20,000 titles."],
		editorSummary: "A larger print count can reflect extra copies rather than a wider range of books.",
		population: "Print materials reported in the U.S. Public Libraries Survey.",
		scope: "Explain the collection unit and the titles exception.",
		uncertainty: "Published totals may not identify which small libraries used the exception.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("FY 2023 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2025-08/PLS-FY-2023-Data-Documentation-508.pdf", "Documents collection reporting, including physical print units and duplicates.")
		]
	}),
	libraryEntry({
		slug: "are-library-program-sessions-the-same-as-attendance",
		title: "Are library program sessions the same as attendance?",
		bottomLine: "No. The U.S. survey counts each live session separately, so a weekly story time held six times adds six sessions. Attendance counts the audience across those sessions. The same person attending all six can appear six times in attendance, once per session.",
		stableCore: ["A live session can take place at the library, elsewhere or online.", "A hybrid session is still one session."],
		openQuestions: ["Do the attendance figures include live virtual participation?", "Does the question call for attendance or the count of distinct people reached?"],
		whatWouldChangeMinds: ["Compare session count with attendance, and use separate data for distinct reach."],
		misconceptions: ["Larger attendance does not necessarily mean more unique participants."],
		editorSummary: "A live session can take place at the library, elsewhere or online.",
		population: "Live program sessions and attendance in the U.S. survey.",
		scope: "Distinguish events from attendance and repeat participation.",
		uncertainty: "Virtual reporting can count connected devices rather than individuals.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Public Library Trends Between FY 2018 and FY 2023", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-05/FY2023-Research-Brief-508_05132026.pdf", "Reports visits, programs and attendance as separate measures.")
		]
	}),
	libraryEntry({
		slug: "is-a-missing-public-library-survey-value-zero",
		title: "Is a missing public library survey value zero?",
		bottomLine: "No. A missing value means the survey lacks a reported figure. The published U.S. Public Libraries Survey may leave it coded as missing or use an estimate, called an imputation, where eligible. Look at the year-specific code and imputation flag before interpreting a total as a measured count.",
		stableCore: ["Imputation fills some missing values with estimates.", "Nonresponse and not applicable can have different codes."],
		openQuestions: ["Which records were reported, estimated, or still missing?", "How much of the geographic total depends on estimates?"],
		whatWouldChangeMinds: ["Use the imputation flags to compare totals with and without estimated records where appropriate."],
		misconceptions: ["A missing service count does not imply the library provided none of that service."],
		editorSummary: "Imputation fills some missing values with estimates.",
		population: "U.S. Public Libraries Survey public-use files.",
		scope: "Distinguish missing values, estimates and observed zeros.",
		uncertainty: "Rules vary by field, year and geography.",
		sources: [
			reference("FY 2024 Public Libraries Survey: Using Imputation Flags", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf#page=32", "Shows how to distinguish estimated values when analyzing the public-use file."),
			reference("FY 2023 Public Libraries Survey: Imputation Methodology", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2025-08/PLS-FY-2023-Data-Documentation-508.pdf#page=14", "Explains why eligible missing responses are estimated and how survey values are processed.")
		]
	}),
	libraryEntry({
		slug: "do-library-operating-expenses-include-new-building-costs",
		title: "Do library operating expenses include new building costs?",
		bottomLine: "No. The U.S. survey treats a new building or a major addition as a capital expenditure, separate from operating expenses such as staff pay, benefits and spending on collections. A building project can therefore raise capital spending without the same increase in the operating total.",
		stableCore: ["The operating total measures a different category of costs from major capital outlays.", "Capital spending can be uneven from one year to the next."],
		openQuestions: ["Does the reported budget combine operating and capital spending?", "Are two figures using the same fiscal year and accounting scope?"],
		whatWouldChangeMinds: ["Compare the two spending categories separately when a building project affects the budget."],
		misconceptions: ["An operating total is not the full cost of a major construction year."],
		editorSummary: "The operating total measures a different category of costs from major capital outlays.",
		population: "Operating and capital expenditures in the U.S. public library survey.",
		scope: "Separate ordinary operations from major fixed-asset spending.",
		uncertainty: "Local accounting presentations may group or label spending differently.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Library Search & Compare Definitions", "Institute of Museum and Library Services", "https://www.imls.gov/search-compare-definitions", "Defines operating and capital expenditure fields and service area population.")
		]
	}),
	libraryEntry({
		slug: "does-library-service-area-population-count-registered-users",
		title: "Does library service-area population count registered users?",
		bottomLine: "No. It counts people in the geographic area the library was established to serve, including qualifying areas served under contract. It can include people who never had a library card. When service areas overlap, adding their populations can count some residents twice.",
		stableCore: ["Service-area boundaries can differ from city boundaries.", "Registration counts are separate from population data."],
		openQuestions: ["Which jurisdictions or contracts define the service area?", "Is the table using raw or adjusted service-area populations?"],
		whatWouldChangeMinds: ["Use the state's unduplicated figure for a statewide count when individual service areas overlap."],
		misconceptions: ["Per-resident library statistics use a population denominator, not just cardholders."],
		editorSummary: "Service-area boundaries can differ from city boundaries.",
		population: "Population of legal service area and the adjusted population in U.S. survey files.",
		scope: "Explain geographic coverage and overlap without measuring library use.",
		uncertainty: "States determine the service areas and can use different population estimation methods.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Library Search & Compare Definitions", "Institute of Museum and Library Services", "https://www.imls.gov/search-compare-definitions", "Defines operating and capital expenditure fields and service area population.")
		]
	}),
	libraryEntry({
		slug: "is-a-loan-between-two-branches-an-interlibrary-loan",
		title: "Is a loan between two branches an interlibrary loan?",
		bottomLine: "Not if both branches are under the same library administration. The U.S. survey counts items or copies supplied on request between separately administered libraries. A book sent from one branch to another in the same system may fill a patron's request without being counted as an interlibrary loan.",
		stableCore: ["A common library administration excludes a transfer from the federal interlibrary loan measure.", "A shared catalog alone does not establish that two libraries have the same administration."],
		openQuestions: ["Which administrative entity runs each location?", "Does the table count loans received or loans provided?"],
		whatWouldChangeMinds: ["Check the organizational boundary and the direction of the loan before combining counts."],
		misconceptions: ["A book physically moving between buildings is not enough for it to count as an interlibrary loan."],
		editorSummary: "A common library administration excludes a transfer from the federal interlibrary loan measure.",
		population: "Interlibrary loans provided and received in the U.S. survey.",
		scope: "Distinguish transfers within a system from loans between administrations.",
		uncertainty: "Local systems can use different labels for internal holds and consortial requests.",
		sources: [
			reference("FY 2024 Public Libraries Survey Data Documentation and User’s Guide", "Institute of Museum and Library Services", "https://www.imls.gov/sites/default/files/2026-06/PublicLibrariesSurvey_FiscalYear2024_DataDocumentationandUsersGuide.pdf", "Defines the federal survey measures and distinguishes changes in coverage or units."),
			reference("Library Surveys & Statistics", "South Carolina State Library", "https://www.statelibrary.sc.gov/node/3940", "Provides reporting instructions for registered borrowers, circulation components and interlibrary loans.")
		]
	})
];
