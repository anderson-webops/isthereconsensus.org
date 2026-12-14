import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:44:09.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const bts = "Bureau of Transportation Statistics";
const dot = "U.S. Department of Transportation";
const timing = (note: string) => reference("Airline On-Time Tables", bts, "https://www.bts.gov/topics/airline-time-tables", note);
const directive = (note: string) => reference("Technical Directive No. 40: Airline On-Time Reporting", bts, "https://www.bts.gov/explore-topics-and-geography/modes/aviation/number-40-technical-directive-reporting-time", note);
const fields = (note: string) => reference("Airline On-Time Performance Data", bts, "https://transtats.bts.gov/ONTIME/", note);
const causes = (note: string) => reference("Understanding the Reporting of Causes of Flight Delays and Cancellations", bts, "https://www.bts.gov/topics/airlines-and-airports/understanding-reporting-causes-flight-delays-and-cancellations", note);
const report = (note: string) => reference("Air Travel Consumer Report, November 2026", dot, "https://www.transportation.gov/sites/dot.gov/files/2026-11/November%202026%20ATCR%2011-19-2026.pdf", note);
const glossary = (note: string) => reference("National Transportation Statistics Glossary", bts, "https://www.bts.gov/archive/publications/national_transportation_statistics/appendix_b", note);
const traffic = (note: string) => reference("Air Carrier Traffic Statistics", bts, "https://www.transtats.bts.gov/traffic/", note);

function airlineEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "public-policy-and-safety",
		searchDatabases: ["U.S. airline reporting instructions, statistical definitions and published consumer tables"],
		excludedEvidence: ["Exclude individual complaints and case-specific explanations not supported by the reporting data."]
	}, checkedAt);
}

export const airlineStatisticsClaims = [
	airlineEntry({
		slug: "when-do-us-airline-statistics-count-a-flight-as-on-time",
		title: "When do U.S. airline statistics count a flight as on time?",
		bottomLine: "A flight is counted as arriving on time if it reaches the gate less than 15 minutes after its scheduled gate arrival. A flight that pulls in exactly 15 minutes late is late in these statistics, even if it landed several minutes earlier.",
		stableCore: ["The measure compares actual and scheduled gate arrival.", "Early arrivals and arrivals up to 14 reported minutes late count as on time."],
		openQuestions: ["Does the statistic describe arrivals or departures?", "Do the published data include the gate timestamps needed to reproduce classification?"],
		whatWouldChangeMinds: ["Check the definition for the dataset and reporting year being compared."],
		misconceptions: ["Touchdown is a different timestamp from gate arrival."],
		editorSummary: "U.S. on-time arrival statistics use the gate and a cutoff of less than 15 minutes late.",
		population: "Flights covered by U.S. airline on-time reporting.",
		scope: "Define the on-time arrival threshold.",
		uncertainty: "Other countries or airlines may publish figures using different definitions.",
		sources: [
			timing("Defines on-time performance by the 15-minute cutoff."),
			directive("Specifies scheduled and actual gate-arrival fields.")
		]
	}),
	airlineEntry({
		slug: "do-canceled-flights-count-as-late-arrivals",
		title: "Do canceled flights count as late arrivals?",
		bottomLine: "A canceled flight has no arrival delay in minutes. U.S. airline reports track cancellations separately. This still matters for on-time percentages: if you keep cancellations in the total, fewer flights count as on time than if you calculate the rate only among flights that arrived.",
		stableCore: ["A cancellation and a measured late arrival are different outcomes.", "The denominator determines how cancellations affect an on-time rate."],
		openQuestions: ["Does the table use all scheduled flights or only completed arrivals?", "Are diverted flights included in the same denominator?"],
		whatWouldChangeMinds: ["Recalculate the rate using the table's stated population and compare it with a completed-only rate."],
		misconceptions: ["A missing arrival delay does not establish an on-time arrival."],
		editorSummary: "Cancellations have no measured arrival delay, but their inclusion in the total changes the rate.",
		population: "Scheduled flights in U.S. flight-performance reports.",
		scope: "Distinguish cancellation counts from delay minutes and on-time denominators.",
		uncertainty: "Some analyses filter cancellations or diversions before calculating their percentages.",
		sources: [
			directive("Specifies when to report a flight as canceled."),
			report("Shows cancellation and on-time performance results with separate classifications.")
		]
	}),
	airlineEntry({
		slug: "can-a-flight-depart-late-and-still-arrive-on-time",
		title: "Can a flight depart late and still arrive on time?",
		bottomLine: "Yes. Suppose a flight leaves the gate 20 minutes late but takes 10 minutes less than scheduled from gate to gate. It arrives 10 minutes late, which counts as on time under the U.S. reporting cutoff. The times alone do not show why the flight made up those minutes.",
		stableCore: ["Departure and arrival delays are calculated separately.", "A shorter-than-scheduled gate-to-gate time can reduce the arrival delay."],
		openQuestions: ["How much of the time difference came from on-ground versus airborne travel?", "Do the two delay figures use the same cutoff?"],
		whatWouldChangeMinds: ["Compare scheduled and actual elapsed time using records for the same flight."],
		misconceptions: ["Making up time does not establish that the aircraft flew faster."],
		editorSummary: "A flight can make up enough time between gates to meet the arrival cutoff.",
		population: "Completed U.S. flights with scheduled and actual gate times.",
		scope: "Explain the relationship between departure delay, elapsed time and arrival delay.",
		uncertainty: "Aggregate times do not isolate the effect of weather, routing or taxiing.",
		sources: [
			fields("Exposes departure delay, arrival delay and actual and scheduled elapsed time."),
			timing("Provides the U.S. on-time cutoff used in the example.")
		]
	}),
	airlineEntry({
		slug: "does-a-diverted-flight-have-to-end-at-a-different-airport",
		title: "Does a diverted flight have to end at a different airport?",
		bottomLine: "No. A flight can land at another airport and later continue to its scheduled destination. The U.S. reporting instructions distinguish diversions that eventually reach the scheduled airport from ones that do not.",
		stableCore: ["A diversion records a change in where a flight lands.", "A diverted flight can still reach the destination originally scheduled."],
		openQuestions: ["Does a record track the diverted flight's final outcome or only its first unscheduled landing?", "Does the record distinguish the continuing flight from a separately operated replacement?"],
		whatWouldChangeMinds: ["Check whether the reported diverted flight reached its planned destination."],
		misconceptions: ["The diversion flag alone does not tell you where the flight ended."],
		editorSummary: "U.S. reporting distinguishes diversions that do and do not reach the scheduled destination.",
		population: "U.S. airline flights covered by on-time diversion reporting.",
		scope: "Distinguish an intermediate diversion from the final endpoint.",
		uncertainty: "Some data summaries omit the detailed outcome, and individual travelers may continue on a different flight.",
		sources: [
			directive("Defines reporting for diverted flights that reach or do not reach the original destination."),
			fields("Provides on-time performance data for analyzing diversion outcomes.")
		]
	}),
	airlineEntry({
		slug: "does-a-scheduled-flight-duration-include-taxi-time",
		title: "Does a scheduled flight duration include taxi time?",
		bottomLine: "Yes. A flight's scheduled duration runs from planned gate departure to planned gate arrival. It makes room for time on the ground before takeoff and after landing. Actual time in the air runs only from wheels-off to wheels-on.",
		stableCore: ["Gate-to-gate time includes time before takeoff and after landing.", "U.S. reporting separates airborne time from total elapsed time."],
		openQuestions: ["Is the duration being quoted from a timetable or a flight record of time in the air?", "Is the recorded duration scheduled or observed?"],
		whatWouldChangeMinds: ["Compare gate, takeoff and landing times for the same flight."],
		misconceptions: ["A three-hour scheduled flight is not necessarily airborne for three hours."],
		editorSummary: "Scheduled gate-to-gate time includes more than time in the air.",
		population: "Scheduled airline flights with published departure and arrival times.",
		scope: "Compare scheduled elapsed time and actual airborne time.",
		uncertainty: "Individual taxi and airborne times vary with conditions and routing.",
		sources: [
			directive("Defines gate and wheels-off and wheels-on times."),
			fields("Separately lists elapsed time, air time and taxi times.")
		]
	}),
	airlineEntry({
		slug: "does-late-arriving-aircraft-tell-you-why-a-flight-delay-started",
		title: "Does “late-arriving aircraft” tell you why a flight delay started?",
		bottomLine: "No. The label says the plane for your flight arrived late from an earlier leg. That can explain why the next leg was late without telling you whether the earlier delay began with weather, maintenance or something else.",
		stableCore: ["A delay can carry forward when one plane flies several legs.", "The late-aircraft category does not name the original cause."],
		openQuestions: ["Can the specific aircraft be matched to earlier legs with usable delay records?", "Were multiple causes reported on the preceding flight?"],
		whatWouldChangeMinds: ["Follow the aircraft's preceding legs and check any recorded delay causes."],
		misconceptions: ["Late aircraft is not a classification of what first went wrong."],
		editorSummary: "A late-aircraft label identifies a carryover delay rather than its root cause.",
		population: "Flights classified under U.S. airline delay-cause reporting.",
		scope: "Explain the meaning and limits of the late-arriving aircraft category.",
		uncertainty: "More than one delay cause can affect a flight, and some earlier legs may be outside the dataset.",
		sources: [
			causes("Explains the late-arriving aircraft category and limits on tracing the original cause."),
			report("Reports late-arriving aircraft as a distinct category of delay.")
		]
	}),
	airlineEntry({
		slug: "do-us-airline-weather-delay-statistics-count-all-weather-delays",
		title: "Do U.S. airline weather-delay statistics count all weather delays?",
		bottomLine: "The extreme-weather category captures only part of weather's effect. Some weather-related traffic slowdowns are recorded under National Aviation System delays. Weather can also delay one flight and then show up on the next flight as a late-arriving aircraft.",
		stableCore: ["Extreme weather is a specific reporting category.", "Some weather-related delays appear under other categories."],
		openQuestions: ["Does the statistic count only extreme weather or estimate weather contributions across categories?", "Does the dataset separate weather-related system delays from other system delays?"],
		whatWouldChangeMinds: ["Check which weather and downstream categories were included before comparing published rates."],
		misconceptions: ["The extreme-weather total is not the total effect of weather on the network."],
		editorSummary: "Weather can affect flights recorded under several delay categories.",
		population: "Delays reported by U.S. airlines in federal on-time statistics.",
		scope: "Distinguish the named extreme-weather category from broader effects.",
		uncertainty: "Attributing downstream delay to the original trigger takes additional data or assumptions.",
		sources: [
			causes("Explains weather across extreme weather, system delays and late aircraft."),
			directive("Documents the distinct delay fields reported by carriers.")
		]
	}),
	airlineEntry({
		slug: "why-can-one-flight-have-multiple-airline-flight-numbers",
		title: "Why can one flight have multiple airline flight numbers?",
		bottomLine: "Airlines can sell seats on the same flight under different names and numbers. In a codeshare, one airline operates the flight while a partner markets seats under its own flight number. The different numbers can refer to the same plane and departure.",
		stableCore: ["The marketing airline sells seats under its own flight code.", "The operating airline flies the segment."],
		openQuestions: ["Which airline operates each segment of a trip?", "Is the dataset grouped by marketing or operating carrier?"],
		whatWouldChangeMinds: ["Match records using the operating flight and segment rather than only marketing numbers."],
		misconceptions: ["Two flight numbers do not necessarily mean two departures."],
		editorSummary: "A codeshare gives one operated flight several possible marketing identities.",
		population: "Airline segments sold under a codeshare arrangement.",
		scope: "Explain why marketing and operating flight numbers can differ.",
		uncertainty: "The marketing and operating companies may differ from one segment to the next.",
		sources: [
			reference("Code Sharing", dot, "https://www.transportation.gov/policy/aviation-policy/licensing/code-sharing", "Defines marketing a flight operated by another airline."),
			report("Provides separate marketing- and operating-airline tables.")
		]
	}),
	airlineEntry({
		slug: "does-passenger-load-factor-weight-long-flights-more",
		title: "Does airline passenger load factor weight long flights more?",
		bottomLine: "Yes. Passenger load factor divides paid passenger miles by available seat miles. With the same number of seats on two flights, a full 900-mile flight and a half-full 100-mile flight give a combined load factor of 95%, rather than the 75% you would get by averaging their percentages.",
		stableCore: ["The denominator combines the number of available seats and the distance flown.", "A flight with more seat miles contributes more to the combined measure."],
		openQuestions: ["Are the figures for the same markets, carriers and time periods?", "How much of the network's available capacity is on longer routes?"],
		whatWouldChangeMinds: ["Recalculate using the reported revenue passenger miles and available seat miles."],
		misconceptions: ["Load factor is not generally obtained by giving every flight the same weight."],
		editorSummary: "Airline load factor measures the share of available seat miles sold and flown by paying passengers.",
		population: "Airline traffic measured in revenue passenger miles and available seat miles.",
		scope: "Show how distance and capacity affect a combined passenger load factor.",
		uncertainty: "Carrier or route comparisons can differ depending on which operations are included.",
		sources: [
			glossary("Defines passenger load factor, revenue passenger miles and available seat miles."),
			traffic("Reports these measures alongside passenger totals.")
		]
	}),
	airlineEntry({
		slug: "do-airport-passenger-boardings-count-only-trips-that-start-there",
		title: "Do airport passenger boardings count only trips that start there?",
		bottomLine: "No. Boarding totals can include passengers who arrived on another flight and switched planes there. A large number of boardings at a hub therefore includes some connecting travelers and does not by itself show how many trips began in that city.",
		stableCore: ["Enplanements count boardings within the definition of the table.", "Connecting passengers can board at an airport other than where their trip began."],
		openQuestions: ["How many boardings are from local trip origins versus connections?", "Does the dataset count segments or complete trips?"],
		whatWouldChangeMinds: ["Compare airport boarding counts with data that follow the passenger's full itinerary."],
		misconceptions: ["Even within one trip, a traveler can contribute to boarding totals at more than one airport."],
		editorSummary: "Airport boardings measure use of departing flights, including connections.",
		population: "Originating and connecting passengers in U.S. airline traffic statistics.",
		scope: "Distinguish airport boardings from local travel demand.",
		uncertainty: "Different tables can use different rules for revenue passengers and passengers staying aboard.",
		sources: [
			glossary("Includes originating and connecting passengers in revenue enplanements."),
			traffic("Publishes passenger traffic at several levels of aggregation.")
		]
	}),
	airlineEntry({
		slug: "why-can-subtracting-flight-arrival-and-departure-times-give-the-wrong-duration",
		title: "Why can subtracting flight clock times give the wrong duration?",
		bottomLine: "Departure and arrival are usually listed in each airport's local time. If they are in different time zones, put both times on a common clock and include the dates before subtracting. For example, 9 a.m. Pacific to 5 p.m. Eastern on the same day is five hours when the clocks are three hours apart.",
		stableCore: ["Two local clock readings can use different offsets.", "An overnight trip can arrive on a different calendar date."],
		openQuestions: ["Which local dates and time-zone offsets apply to the listed times?", "Do the dates account for overnight or international date-line crossings?"],
		whatWouldChangeMinds: ["Convert both dated timestamps to UTC and compare the result with the reported elapsed time."],
		misconceptions: ["Eight hours between displayed clock readings need not mean eight hours of travel."],
		editorSummary: "Elapsed time requires timestamps on a common time scale.",
		population: "Flight schedules with local arrival and departure times.",
		scope: "Explain how time-zone offsets and dates affect the duration calculation.",
		uncertainty: "Daylight saving time and ambiguous times around clock changes can require an explicit offset.",
		sources: [
			directive("Specifies local report times and separate elapsed-time data."),
			fields("Offers reported elapsed time in addition to local clock fields.")
		]
	}),
	airlineEntry({
		slug: "does-the-involuntary-denied-boarding-rate-include-volunteers",
		title: "Does the involuntary denied boarding rate include volunteers?",
		bottomLine: "No. The U.S. Air Travel Consumer Report lists passengers who volunteered and passengers denied boarding involuntarily in separate columns. The involuntary rate is the second count divided by enplaned passengers, scaled to 10,000.",
		stableCore: ["Volunteer and involuntary counts are recorded separately.", "The reported rate uses enplaned passengers as its denominator."],
		openQuestions: ["Do the carrier group and reporting period match across the rates being compared?", "Do the tables attribute a codeshare to the marketing or operating carrier?"],
		whatWouldChangeMinds: ["Reproduce the rate from the reported involuntary count and enplaned passenger total."],
		misconceptions: ["The involuntary rate does not measure everyone who agreed to take another flight."],
		editorSummary: "The official involuntary boarding-denial rate excludes people who volunteered.",
		population: "Passengers covered by the U.S. consumer report's oversales tables.",
		scope: "Explain a published statistic rather than individual passenger rights.",
		uncertainty: "Quarterly rates for rare outcomes can swing noticeably with a few events.",
		sources: [
			report("Shows the voluntary count, involuntary count and involuntary rate in separate columns."),
			reference("Bumping and Oversales", dot, "https://www.transportation.gov/individuals/aviation-consumer-protection/bumping-oversales", "Distinguishes giving up a seat voluntarily from being denied boarding involuntarily.")
		]
	}),
	airlineEntry({
		slug: "is-the-mishandled-baggage-rate-the-share-of-passengers-who-lost-a-bag",
		title: "Is the mishandled baggage rate the share of passengers who lost a bag?",
		bottomLine: "No. Recent U.S. consumer tables count mishandled checked bags per 100 checked bags put on covered flights. A bag reported late or damaged can count as mishandled. The rate does not tell you how many passengers lost a bag permanently.",
		stableCore: ["The denominator is enplaned bags rather than passengers.", "Mishandling includes more than bags that are never returned."],
		openQuestions: ["Which flights, checked bags and mishandling categories does the table cover?", "Does the report separately track mobility devices?"],
		whatWouldChangeMinds: ["Use the denominator and case definitions documented for the specific report."],
		misconceptions: ["A mishandled bag report does not by itself establish permanent loss."],
		editorSummary: "The U.S. baggage rate measures reported cases per checked bag, not permanent losses per person.",
		population: "Baggage covered by the U.S. Air Travel Consumer Report.",
		scope: "Distinguish bag-based mishandling statistics from passenger-based loss statistics.",
		uncertainty: "Reporting coverage and definitions should be checked before comparing current data with older tables.",
		sources: [
			report("Documents the enplaned-bag denominator and reported mishandling categories."),
			reference("Lost, Delayed, or Damaged Baggage", dot, "https://www.transportation.gov/lost-delayed-or-damaged-baggage", "Distinguishes baggage damage, delay and loss as different outcomes.")
		]
	})
];
