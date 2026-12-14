import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:21:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function electionStatisticsEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["Election Assistance Commission survey documentation, Census voting data, and university election turnout methods"],
		excludedEvidence: ["Exclude claims about specific voters, current local voting instructions or allegations inferred only from aggregate totals."]
	}, checkedAt);
}

export const electionStatisticsClaims = [
	electionStatisticsEntry({
		slug: "can-the-same-election-have-two-different-voter-turnout-percentages",
		title: "Can the same election have two different voter turnout percentages?",
		bottomLine: "Yes. A turnout rate divides a count of participation by a population, and sources can use different populations. For example, 60 counted ballots among 100 voting-age citizens is 60%. The same ballots among 80 registered voters is 75%. Both calculations describe one election, but they answer different questions.",
		stableCore: ["Turnout can be reported against several denominators.", "A percentage cannot be compared fairly without knowing its base."],
		openQuestions: ["What ballot or voter count is in the numerator?", "Is the denominator registered voters, voting-age citizens, or another estimate?"],
		whatWouldChangeMinds: ["Align the numerator and denominator before comparing turnout across places."],
		misconceptions: ["Different turnout percentages do not necessarily mean different numbers of ballots."],
		editorSummary: "Turnout can be reported against several denominators.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "What ballot or voter count is in the numerator?",
		uncertainty: "Registration counts and population estimates have their own coverage limitations.",
		sources: [
			reference("Voter Turnout", "MIT Election Lab", "https://electionlab.mit.edu/research/voter-turnout", "Discusses turnout numerators and denominators and use of top-office vote counts in some series."),
			reference("2022 Election Administration and Voting Survey: Measuring Turnout", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2024-11/2022_EAVS_Report_508c.pdf#page=18", "Explains alternatives for the denominator and the reported counted-ballot numerator.")
		]
	}),
	electionStatisticsEntry({
		slug: "-is-voting-age-citizen-population-the-same-as-voting-eligible-population",
		title: "Is the citizen voting-age population the same as the voting-eligible population?",
		bottomLine: "No. The citizen voting-age population estimates U.S. citizens aged 18 or older. A voting-eligible population estimate also tries to account for eligibility conditions and, in some national estimates, eligible citizens living abroad. Check which measure a source uses rather than treating the names as interchangeable.",
		stableCore: ["Citizen voting-age population is defined by citizenship and age.", "Voting-eligible estimates apply further adjustments."],
		openQuestions: ["Which adjustments are made in this series?", "Is the estimate a state or national measure?"],
		whatWouldChangeMinds: ["Use the same population definition for comparisons."],
		misconceptions: ["Being counted in the voting-age citizen population does not settle an individual's eligibility."],
		editorSummary: "Citizen voting-age population is defined by citizenship and age.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Which adjustments are made in this series?",
		uncertainty: "Eligibility adjustments and available inputs vary across estimates.",
		sources: [
			reference("Voter Turnout", "MIT Election Lab", "https://electionlab.mit.edu/research/voter-turnout", "Discusses turnout numerators and denominators and use of top-office vote counts in some series."),
			reference("2024 General Election Turnout", "University of Florida Election Lab", "https://election.lab.ufl.edu/2024-general-election-turnout/", "Documents voting-eligible population adjustments and turnout sources.")
		]
	}),
	electionStatisticsEntry({
		slug: "-do-votes-in-the-top-race-equal-the-total-number-of-ballots-counted",
		title: "Do votes in the top race equal the total number of ballots counted?",
		bottomLine: "Not necessarily. A voter can leave a contest blank and still cast a ballot with choices in other contests. Votes for the highest office are sometimes used as a substitute when total ballots are unavailable. That number can be lower than the number of counted ballots.",
		stableCore: ["Ballots and votes for one office have different units.", "Some turnout series use votes in a contest as a fallback."],
		openQuestions: ["Does the table report votes for an office or ballots for the election?", "Does the source disclose a substitute for missing ballot totals?"],
		whatWouldChangeMinds: ["Prefer an official total of counted ballots when estimating participation across contests."],
		misconceptions: ["A skipped race does not mean the whole ballot was uncounted."],
		editorSummary: "Ballots and votes for one office have different units.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Does the table report votes for an office or ballots for the election?",
		uncertainty: "Reporting of total ballots differs across jurisdictions and years.",
		sources: [
			reference("Voter Turnout", "MIT Election Lab", "https://electionlab.mit.edu/research/voter-turnout", "Discusses turnout numerators and denominators and use of top-office vote counts in some series."),
			reference("Frequently Asked Questions About Voting and Registration", "U.S. Census Bureau", "https://www.census.gov/topics/public-sector/voting/about/faqs.html", "Compares survey responses to official election returns and individual contest totals.")
		]
	}),
	electionStatisticsEntry({
		slug: "-is-census-reported-voting-the-same-as-an-official-ballot-count",
		title: "Is Census-reported voting the same as an official ballot count?",
		bottomLine: "No. The Census Bureau's voting supplement estimates participation from survey responses. Election officials report administrative counts of ballots and votes. These can differ because they measure different populations or events and because survey answers and nonresponse affect the estimates.",
		stableCore: ["Census turnout figures summarize responses to a survey.", "Official election results come from election administration records."],
		openQuestions: ["Does the numerator come from survey responses or election records?", "Are both measures about participation in the same election or contest?"],
		whatWouldChangeMinds: ["Use survey estimates for measured respondent characteristics and official results for contest totals."],
		misconceptions: ["Survey-based turnout is not a tabulation of the ballot boxes."],
		editorSummary: "Census turnout figures summarize responses to a survey.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Does the numerator come from survey responses or election records?",
		uncertainty: "Sampling error, question wording and response patterns affect survey estimates.",
		sources: [
			reference("About Voting and Registration", "U.S. Census Bureau", "https://www.census.gov/topics/public-sector/voting/about.html", "Defines reported voting in the Current Population Survey."),
			reference("Frequently Asked Questions About Voting and Registration", "U.S. Census Bureau", "https://www.census.gov/topics/public-sector/voting/about/faqs.html", "Compares survey responses to official election returns and individual contest totals.")
		]
	}),
	electionStatisticsEntry({
		slug: "-do-inactive-registration-records-count-as-ballots-cast",
		title: "Do inactive voter registration records count as ballots cast?",
		bottomLine: "No. Inactive is a voter registration status, not a record that someone participated in an election. Some jurisdictions include inactive records in registration totals, while others do not report the same categories. Compare actual ballot counts when examining turnout rather than reading participation from registration status.",
		stableCore: ["Registration status and ballot participation are separate fields.", "Jurisdictions differ in how status categories appear in published totals."],
		openQuestions: ["Does the registration total include inactive records?", "Which release reports counted ballots for the same area?"],
		whatWouldChangeMinds: ["Check the registration definition and the turnout measure separately."],
		misconceptions: ["An inactive record is not evidence that a ballot was cast."],
		editorSummary: "Registration status and ballot participation are separate fields.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Does the registration total include inactive records?",
		uncertainty: "State practices and reporting definitions vary.",
		sources: [
			reference("2024 Election Administration and Voting Survey: Voter Registration", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf#page=150", "Distinguishes registration categories, transactions and reporting limitations."),
			reference("2026 Election Administration and Voting Survey Instrument: Registration", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2026-09/2026_EAVS_Instrument_FINAL.pdf#page=7", "Lists registration reporting categories separately from ballots and votes.")
		]
	}),
	electionStatisticsEntry({
		slug: "-are-voter-registration-transactions-the-number-of-newly-registered-people",
		title: "Are voter registration transactions a count of people newly registered?",
		bottomLine: "No. A transaction can be an update to an existing registration as well as an application from a new voter. The Election Assistance Commission reports these separately when jurisdictions can provide the detail. A year with many transactions can therefore have fewer new registrations than the transaction total suggests.",
		stableCore: ["One record category describes activity, not necessarily new people.", "Updates are distinct from first-time registration in a jurisdiction."],
		openQuestions: ["Which transaction types are included?", "Are new registrations reported separately from changes to records?"],
		whatWouldChangeMinds: ["Use the new-registration category for counts of additions of that type."],
		misconceptions: ["A registration update does not necessarily add a new registered voter."],
		editorSummary: "One record category describes activity, not necessarily new people.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Which transaction types are included?",
		uncertainty: "Jurisdictions may differ in which transactions they can identify.",
		sources: [
			reference("2024 Election Administration and Voting Survey: Voter Registration", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf#page=150", "Distinguishes registration categories, transactions and reporting limitations."),
			reference("National Voter Registration Act Studies", "U.S. Election Assistance Commission", "https://www.eac.gov/voters/national-voter-registration-act-studies", "Distinguishes registration forms and updates from reports of newly registered voters.")
		]
	}),
	electionStatisticsEntry({
		slug: "-does-the-number-of-mail-ballots-sent-tell-you-how-many-were-counted",
		title: "Does the number of mail ballots sent tell you how many were counted?",
		bottomLine: "No. Sending, returning and counting a ballot are separate steps. Some voters who are sent a ballot may vote another way or not vote at all. Some returned ballots may not be counted. Use the published count of accepted or counted ballots for questions about votes included in results.",
		stableCore: ["Ballots sent and returned are distinct counts.", "Returned ballots can have different outcomes after review."],
		openQuestions: ["Is the source measuring ballots transmitted, returned or counted?", "How does the source handle replacement transmissions?"],
		whatWouldChangeMinds: ["Use matching steps in the process when calculating or comparing rates."],
		misconceptions: ["A mail ballot sent to a voter is not a ballot counted."],
		editorSummary: "Ballots sent and returned are distinct counts.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Is the source measuring ballots transmitted, returned or counted?",
		uncertainty: "Coverage and the handling of replacements vary among reports.",
		sources: [
			reference("2024 Election Administration and Voting Survey: Mail-Ballot Tables", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf#page=57", "Explains transmitted, returned and counted totals and missing data notation."),
			reference("2024 Election Administration and Voting Survey: Mail-Ballot Instrument", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2024-04/2024_EAVS_FINAL_508c.pdf#page=33", "Documents separate questions about mail ballots, their disposition and return channels.")
		]
	}),
	electionStatisticsEntry({
		slug: "-can-a-ballot-returned-at-a-drop-box-still-count-as-a-mail-ballot",
		title: "Can a ballot returned at a drop box still count as a mail ballot?",
		bottomLine: "Yes. In election administration reports, mail ballot can describe the type of ballot, even if the voter returns it by drop box or in person where allowed. The number of mail ballots and the number returned through the postal system are therefore different measures.",
		stableCore: ["Ballot type and return channel are separate attributes.", "A report can track drop-box returns within mail-ballot voting."],
		openQuestions: ["Does the report show the ballot type or how it was returned?", "Are drop-box and in-person return totals available separately?"],
		whatWouldChangeMinds: ["Use the return-channel breakdown when estimating postal use."],
		misconceptions: ["A mail ballot did not necessarily travel through the post on its return."],
		editorSummary: "Ballot type and return channel are separate attributes.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Does the report show the ballot type or how it was returned?",
		uncertainty: "Available return channels and reporting detail vary by jurisdiction.",
		sources: [
			reference("How Do I Vote by Mail?", "U.S. Election Assistance Commission", "https://www.eac.gov/how-do-i-vote-by-mail", "Describes mail-ballot return channels that can include in-person return or drop boxes."),
			reference("2024 Election Administration and Voting Survey: Mail-Ballot Instrument", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2024-04/2024_EAVS_FINAL_508c.pdf#page=33", "Documents separate questions about mail ballots, their disposition and return channels.")
		]
	}),
	electionStatisticsEntry({
		slug: "-does-a-mail-ballot-rejection-rate-usually-use-ballots-sent-as-its-denominator",
		title: "Does the EAC’s mail-ballot rejection rate use all ballots that were sent?",
		bottomLine: "No. The Election Assistance Commission's reporting compares rejected mail ballots with returned mail ballots. Ballots that were never returned are not rejected. Dividing the same rejections by every ballot issued would produce a different rate, answering a different question.",
		stableCore: ["Returned ballots are the relevant base for this rejection rate.", "An unreturned ballot and a rejected ballot are different outcomes."],
		openQuestions: ["Which returned ballots are in the denominator?", "Is this rate for a particular voting method or all ballots?"],
		whatWouldChangeMinds: ["Match the reported numerator and denominator when comparing rejection rates."],
		misconceptions: ["Mail ballots not received back are not automatically rejected ballots."],
		editorSummary: "Returned ballots are the relevant base for this rejection rate.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Which returned ballots are in the denominator?",
		uncertainty: "Coverage and the classification of outcomes vary by reporting jurisdiction.",
		sources: [
			reference("2024 Election Administration and Voting Survey: Mail-Ballot Tables", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf#page=57", "Explains transmitted, returned and counted totals and missing data notation."),
			reference("2024 Election Administration and Voting Survey: Mail-Ballot Instrument", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2024-04/2024_EAVS_FINAL_508c.pdf#page=33", "Documents separate questions about mail ballots, their disposition and return channels.")
		]
	}),
	electionStatisticsEntry({
		slug: "-are-all-provisional-ballots-counted-in-full",
		title: "Are all provisional ballots counted in full?",
		bottomLine: "No. A provisional ballot can be held for an eligibility review. Election administration reports distinguish provisional ballots counted in full, counted in part, and rejected. A tally of provisional ballots submitted therefore cannot tell you the final number of votes counted for a particular contest.",
		stableCore: ["A provisional submission still requires review.", "A counted-in-part ballot can contribute votes to some contests only."],
		openQuestions: ["Does the number refer to ballots submitted or their final outcome?", "Are full and partial counts shown separately?"],
		whatWouldChangeMinds: ["Check final outcomes and the relevant contest total instead of assuming every selection counted."],
		misconceptions: ["A provisional ballot is neither automatically rejected nor automatically fully counted."],
		editorSummary: "A provisional submission still requires review.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Does the number refer to ballots submitted or their final outcome?",
		uncertainty: "Procedures and contest eligibility depend on local rules.",
		sources: [
			reference("2024 Election Administration and Voting Survey: Provisional Ballot Outcomes", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf#page=38", "Reports full and partial counts and rejection of provisional ballots."),
			reference("2024 Election Administration and Voting Survey: Provisional Ballot Instrument", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2024-04/2024_EAVS_FINAL_508c.pdf#page=45", "Separates submission of provisional ballots from final outcomes.")
		]
	}),
	electionStatisticsEntry({
		slug: "-does-a-dash-in-election-administration-survey-data-mean-zero",
		title: "Does a dash in Election Administration and Voting Survey tables mean zero?",
		bottomLine: "Not necessarily. In the report's mail-ballot tables, a dash can reflect unavailable data, an inapplicable item, a valid skip or a blank response. A reported zero is different. Check that table's note rather than replacing all dashes with zeros when building totals.",
		stableCore: ["The table distinguishes missing or inapplicable responses from reported figures.", "The meaning of a display symbol comes from the table notes."],
		openQuestions: ["What does the particular table say a dash represents?", "Which jurisdictions had a reported value for that item?"],
		whatWouldChangeMinds: ["Keep unavailable figures separate or report incomplete coverage."],
		misconceptions: ["An unavailable return count does not show that no ballots came back."],
		editorSummary: "The table distinguishes missing or inapplicable responses from reported figures.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "What does the particular table say a dash represents?",
		uncertainty: "Coverage can vary by question even within the same report.",
		sources: [
			reference("2024 Election Administration and Voting Survey: Mail-Ballot Tables", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf#page=57", "Explains transmitted, returned and counted totals and missing data notation."),
			reference("2024 Election Administration and Voting Survey: Methods", "U.S. Election Assistance Commission", "https://www.eac.gov/sites/default/files/2025-06/2024_EAVS_Report_508c.pdf#page=257", "Describes treatment of unavailable data, inapplicable fields, and valid skips.")
		]
	}),
	electionStatisticsEntry({
		slug: "-are-election-night-results-final-election-results",
		title: "Are election-night results the final election results?",
		bottomLine: "No. Election-night totals are generally unofficial. Election officials can still count eligible ballots, verify tabulations and complete the canvass before certification. Read the status and date attached to a result before comparing it with other figures or treating it as final.",
		stableCore: ["Unofficial reporting can continue while eligible ballots are processed.", "Certification is separate from releasing an early total."],
		openQuestions: ["Has the relevant jurisdiction certified this contest?", "Are the two totals from different points in the reporting process?"],
		whatWouldChangeMinds: ["Use official certified results for a final comparison."],
		misconceptions: ["A later update does not by itself show that something went wrong."],
		editorSummary: "Unofficial reporting can continue while eligible ballots are processed.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Has the relevant jurisdiction certified this contest?",
		uncertainty: "Canvass and certification timelines differ by jurisdiction.",
		sources: [
			reference("Election Results, Canvass, and Certification", "U.S. Election Assistance Commission", "https://www.eac.gov/election-officials/election-results-canvass-and-certification", "Explains preliminary tabulations, final certification, audits and recounts."),
			reference("Voter Frequently Asked Questions", "U.S. Election Assistance Commission", "https://www.eac.gov/voters/voter-faqs", "Explains preliminary reporting, provisional ballot treatment and the scope of recounts.")
		]
	}),
	electionStatisticsEntry({
		slug: "-is-a-post-election-audit-always-a-recount-of-every-ballot",
		title: "Is a post-election audit always a recount of every ballot?",
		bottomLine: "No. An audit can check a sample of ballots or other evidence against the tabulation. A recount is a new count for the contest or set of ballots specified under the applicable procedure. These processes serve different purposes, and their scope depends on the jurisdiction and type of review.",
		stableCore: ["An audit can use a sample to verify part of the evidence.", "A recount revisits the tally under a defined set of rules."],
		openQuestions: ["Which type of audit or recount took place?", "Which ballots and contests did it cover?"],
		whatWouldChangeMinds: ["Read the official review description before describing how much was checked."],
		misconceptions: ["A completed audit does not imply that every ballot was recounted."],
		editorSummary: "An audit can use a sample to verify part of the evidence.",
		population: "U.S. election participation and administrative records covered by the cited reporting systems.",
		scope: "Which type of audit or recount took place?",
		uncertainty: "Jurisdictions use different audit designs and recount procedures.",
		sources: [
			reference("Election Results, Canvass, and Certification", "U.S. Election Assistance Commission", "https://www.eac.gov/election-officials/election-results-canvass-and-certification", "Explains preliminary tabulations, final certification, audits and recounts."),
			reference("Voter Frequently Asked Questions", "U.S. Election Assistance Commission", "https://www.eac.gov/voters/voter-faqs", "Explains preliminary reporting, provisional ballot treatment and the scope of recounts.")
		]
	})
];
