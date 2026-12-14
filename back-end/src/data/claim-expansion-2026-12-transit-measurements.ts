import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:29:45.000Z";
const topicSlug = "public-policy-and-safety";

export const transitMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-transit-transfer-count-as-another-boarding",
		title: "Does a transit transfer count as another boarding?",
		bottomLine: "Yes. In the U.S. National Transit Database, a trip that starts on a bus and continues on a train counts as two boardings. It can still be one journey from the rider’s starting point to the destination.",
		stableCore: [
			"The database calls a boarding an unlinked passenger trip.",
			"Boarding counts can change when a network introduces or removes transfers, even if the same number of people travel."
		],
		openQuestions: [
			"Does the report count boardings, whole journeys or distinct riders?",
			"Did a route redesign change how many times riders need to board?"
		],
		whatWouldChangeMinds: ["Compare boarding counts with data that link legs of the same journey."],
		misconceptions: ["Two boardings need not represent two people or two fares."],
		editorSummary: "National Transit Database boardings count each vehicle a rider boards.",
		population: "U.S. public transit boarding statistics.",
		scope: "Distinguish unlinked boardings from linked journeys and people.",
		excludedEvidence: ["Exclude assuming that all agency ridership reports use federal boarding definitions."],
		uncertainty: "Anonymous boarding counts alone cannot identify which boardings belong to one journey.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("National Transit Database Glossary", "Federal Transit Administration", undefined, "https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary", "", "Defines unlinked passenger trips as boardings regardless of transfers.", "technical_reference", "supports", checkedAt),
			researchSource("Status of the Nation’s Highways, Bridges, and Transit: Highlights", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/policy/23cpr/highlights.cfm", "", "Explains how boardings are treated in national transit indicators.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-is-the-difference-between-a-passenger-mile-and-a-vehicle-mile",
		title: "What is the difference between a passenger-mile and a vehicle-mile?",
		bottomLine: "A vehicle-mile measures how far the vehicle goes. A passenger-mile measures how far one rider goes on it. If a bus carries ten people for a full mile, that mile contributes ten passenger-miles and one vehicle-mile.",
		stableCore: [
			"Boardings give equal weight to a short and a long ride; passenger-miles reflect distance.",
			"If people board or get off along the way, the passenger-mile total changes with the number on board over each segment."
		],
		openQuestions: [
			"Which distance does the report measure: passenger travel, vehicle travel or route length?",
			"Does the vehicle-distance measure include travel outside passenger service?"
		],
		whatWouldChangeMinds: ["Use the same service boundary and time period before comparing passenger and vehicle totals."],
		misconceptions: ["A bus traveling farther does not necessarily mean each passenger traveled farther."],
		editorSummary: "One vehicle-mile can carry many passenger-miles, depending on the load.",
		population: "Passenger and vehicle distance statistics for public transit.",
		scope: "Explain the units using a constant-load example.",
		excludedEvidence: ["Exclude equating route miles, vehicle movement and the distance riders travel."],
		uncertainty: "Passenger distance may be estimated from samples rather than measured for every rider.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("National Transit Database Glossary", "Federal Transit Administration", undefined, "https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary", "", "Defines passenger miles traveled and distinguishes vehicle distance measures.", "technical_reference", "supports", checkedAt),
			researchSource("Status of the Nation’s Highways, Bridges, and Transit: Highlights", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/policy/23cpr/highlights.cfm", "", "Separates passenger miles, revenue miles and route miles in federal reporting.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-average-trip-length-mean-in-us-transit-statistics",
		title: "What does average trip length mean in U.S. transit statistics?",
		bottomLine: "In the standard U.S. transit measure, it is passenger-miles divided by boardings. It is the average distance ridden after one boarding. If a passenger transfers, the two legs do not combine into one observation for this measure.",
		stableCore: [
			"A single long rail leg and a short bus leg each count once in the denominator.",
			"A change in the mix of short and long rides can change the average without changing any route length."
		],
		openQuestions: [
			"Do the passenger-mile total and boarding count cover the same modes and dates?",
			"Does the report use an agency-specific definition based on linked journeys?"
		],
		whatWouldChangeMinds: ["Use linked trip records to estimate whole-journey distances instead."],
		misconceptions: ["Dividing passenger-miles by people or service miles answers a different question."],
		editorSummary: "The standard average is the distance per boarding, not door-to-door distance.",
		population: "U.S. transit reports using the standard unlinked-trip measure.",
		scope: "Identify the numerator, denominator and interpretation.",
		excludedEvidence: ["Exclude drawing conclusions about walking distances or transfers from the average alone."],
		uncertainty: "Differences in sampling and service mix can affect comparisons.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("Public Transportation Fact Book Glossary", "American Public Transportation Association", undefined, "https://www.apta.com/news-research/about-the-industry/public-transportation-fact-book/fact-book-glossary/", "", "Defines average trip length as passenger-miles divided by unlinked passenger trips.", "technical_reference", "supports", checkedAt),
			researchSource("National Transit Database Glossary", "Federal Transit Administration", undefined, "https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary", "", "Defines both inputs and their travel units.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-out-of-service-bus-miles-count-as-vehicle-revenue-miles",
		title: "Do out-of-service bus miles count as vehicle revenue miles?",
		bottomLine: "Usually no. A scheduled bus driving empty from its garage to the first stop, with no passengers allowed to board, is deadheading. Those miles count toward total vehicle miles under U.S. federal reporting, but not toward vehicle revenue miles.",
		stableCore: [
			"A passenger-service bus with no one on board can still accrue revenue miles if riders are allowed to board.",
			"Federal reporting treats other nonpassenger trips, such as training runs, separately from deadheading."
		],
		openQuestions: [
			"Was the bus available to carry passengers during the segment?",
			"Does the report show total miles or only revenue miles?"
		],
		whatWouldChangeMinds: ["Check whether the agency recorded the segment as service or as an out-of-service move."],
		misconceptions: ["An empty vehicle can still be in passenger service."],
		editorSummary: "Deadhead mileage measures vehicle movement outside public passenger service.",
		population: "Fixed-route bus mileage in the U.S. National Transit Database.",
		scope: "Distinguish a garage move from an open passenger trip.",
		excludedEvidence: ["Exclude special rules for on-demand service and training or maintenance runs."],
		uncertainty: "Classification depends on the status of the specific trip segment.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("2026 National Transit Database Full Reporting Policy Manual", "Federal Transit Administration", 2026, "https://www.transit.dot.gov/sites/fta.dot.gov/files/2026-06/2026-NTD-Full-Policy-Manual_0.pdf", "", "Explains deadhead and the difference between actual vehicle miles and actual revenue miles.", "technical_reference", "supports", checkedAt),
			researchSource("Public Transportation Fact Book Glossary", "American Public Transportation Association", undefined, "https://www.apta.com/news-research/about-the-industry/public-transportation-fact-book/fact-book-glossary/", "", "Describes including deadhead miles in total vehicle miles.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-free-bus-route-still-count-as-revenue-service",
		title: "Can a free bus route still count as revenue service?",
		bottomLine: "Yes. The U.S. federal transit definition counts a bus that is open to the public in fare-free service as being in revenue service. The classification describes service offered to riders, not how much they pay.",
		stableCore: [
			"A fare-free public trip can add vehicle revenue miles without collecting a fare from riders.",
			"Revenue service and fare revenue are reported using separate measures."
		],
		openQuestions: [
			"Is the vehicle available to the public under the reporting definition?",
			"Is the figure measuring service delivered or money collected?"
		],
		whatWouldChangeMinds: ["Check the agency’s service classification and fare ledger as separate records."],
		misconceptions: ["A fare-free service is not automatically out of service."],
		editorSummary: "Fare-free public trips can count toward the amount of passenger service offered.",
		population: "Fare-free public bus service reported to the U.S. National Transit Database.",
		scope: "Distinguish a service classification from a financial measure.",
		excludedEvidence: ["Exclude assuming a specific ridership or financial impact from fare-free service."],
		uncertainty: "Contract and on-demand services can have additional reporting distinctions.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("National Transit Database Glossary", "Federal Transit Administration", undefined, "https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary", "", "Explicitly includes vehicles operated in fare-free service.", "technical_reference", "supports", checkedAt),
			researchSource("2026 National Transit Database Full Reporting Policy Manual", "Federal Transit Administration", 2026, "https://www.transit.dot.gov/sites/fta.dot.gov/files/2026-06/2026-NTD-Full-Policy-Manual_0.pdf", "", "Explains that revenue service includes fare and fare-free service.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-farebox-recovery-ratio-include-the-cost-of-building-a-transit-line",
		title: "Does the farebox recovery ratio include the cost of building a transit line?",
		bottomLine: "Usually no. The standard ratio compares fares with operating expenses, such as the costs of running and maintaining the service. The cost of building the line belongs in a separate capital account. A 40% ratio does not mean fares paid for 40% of the project’s construction.",
		stableCore: [
			"Operating costs and capital spending measure different parts of a transit agency’s finances.",
			"Policies can differ on which fare receipts and expenses are included, so comparisons need the reporting definition."
		],
		openQuestions: [
			"Which expenses are in the denominator?",
			"Are passes, third-party fare payments or other operating revenues included under this definition?"
		],
		whatWouldChangeMinds: ["Use operating and capital statements together to assess overall funding."],
		misconceptions: ["A recovery ratio does not by itself measure profit or the value riders get from a system."],
		editorSummary: "Farebox recovery measures the share of operating spending covered by fares under a defined accounting method.",
		population: "U.S. transit financial reporting and the standard recovery ratio.",
		scope: "Interpret the operating-cost denominator, without judging investment returns.",
		excludedEvidence: ["Exclude comparing agencies that report incompatible fare or cost categories."],
		uncertainty: "An agency may publish a differently named or differently adjusted recovery measure.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("Fare per Passenger and Recovery Ratio", "Federal Transit Administration", 2013, "https://www.transit.dot.gov/ntd/data-product/2013-table-26-fare-passenger-and-recovery-ratio", "", "Shows the federal fare and recovery-ratio table tied to operating costs.", "technical_reference", "supports", checkedAt),
			researchSource("National Transit Database Glossary", "Federal Transit Administration", undefined, "https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary", "", "Defines separate operating, capital and passenger fare categories.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-transit-agencys-entire-fleet-run-at-the-busiest-hour",
		title: "Does a transit agency’s entire fleet run at the busiest hour?",
		bottomLine: "Not necessarily. Agencies distinguish vehicles available for maximum service from vehicles actually in use when service is at its highest. Some available vehicles can be on standby or rotating through maintenance.",
		stableCore: [
			"The reported maximum is a defined annual operating measure, not a count of vehicles running all day.",
			"The difference between available and operated vehicles does not say why each vehicle was off the road."
		],
		openQuestions: [
			"Is the number a fleet inventory, an available-vehicle count or an operated-vehicle count?",
			"Does it cover a particular service mode and operator, or the whole agency?"
		],
		whatWouldChangeMinds: ["Compare counts matched by mode, type of service and reporting year."],
		misconceptions: ["A fleet with 100 vehicles may offer fewer than 100 vehicles in peak service."],
		editorSummary: "Fleet availability and peak deployment are distinct operating measures.",
		population: "U.S. transit fleet measures by mode and service type.",
		scope: "Distinguish available vehicles from those operated at the defined annual maximum.",
		excludedEvidence: ["Exclude diagnosing idle vehicles or staffing from a fleet count alone."],
		uncertainty: "Daily dispatch can differ from the annual reporting benchmark.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("National Transit Database Glossary", "Federal Transit Administration", undefined, "https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary", "", "Defines vehicles available and vehicles operated in maximum service.", "technical_reference", "supports", checkedAt),
			researchSource("General NTD Reporting: Frequently Asked Questions", "Federal Transit Administration", undefined, "https://www.transit.dot.gov/ntd/general-ntd-reporting-frequently-asked-questions", "", "Explains how agencies report the maximum-service count.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-irregular-transit-spacing-increase-waiting-with-the-same-number-of-trips",
		title: "Why can irregular transit spacing increase waiting with the same number of trips?",
		bottomLine: "Riders who arrive at random are more likely to land in a long gap than a short one. With even ten-minute gaps, they wait five minutes on average. Alternating five- and fifteen-minute gaps gives the same number of trips over time, but the average wait rises to six and a quarter minutes.",
		stableCore: [
			"The example assumes random arrival, a repeating pattern and enough space for everyone to board the next vehicle.",
			"A long gap also tends to concentrate riders on the first vehicle after it."
		],
		openQuestions: [
			"Do riders arrive at random or coordinate with a timetable?",
			"Did any riders have to wait through extra vehicles because they were full?"
		],
		whatWouldChangeMinds: ["Compare actual departure gaps at the same stop, and account for scheduled arrivals or missed boardings when needed."],
		misconceptions: ["The number of departures does not describe the spacing people experience."],
		editorSummary: "With random arrivals, long gaps raise average waits even at the same frequency.",
		population: "Frequent transit at a stop with random passenger arrivals in a simple example.",
		scope: "Separate vehicle frequency from the effect of uneven spacing on waits.",
		excludedEvidence: ["Exclude applying the example unchanged to timetable-based trips or capacity-constrained stops."],
		uncertainty: "Actual waits depend on when riders arrive and whether they can board.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("Transit Capacity and Quality of Service Manual: Quality of Service Concepts", "Transportation Research Board", 2013, "https://onlinepubs.trb.org/onlinepubs/tcrp/tcrp_rpt_165ch-04.pdf", "", "Explains headway regularity and the effect of uneven spacing on waiting and loads.", "technical_reference", "supports", checkedAt),
			researchSource("London Bus Tendering and Contracting", "Transport for London", 2025, "https://tfl.gov.uk/cdn/static/cms/documents/uploads/forms/lbsl-tendering-and-contracting-2025.pdf", "", "Shows how a real operator measures excess waiting and tracks long gaps.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-more-trains-per-hour-always-mean-more-rail-passenger-capacity",
		title: "Do more trains per hour always mean more rail passenger capacity?",
		bottomLine: "No. Passenger capacity depends on how many trains pass a point and how many passengers each can carry at the chosen loading standard. Replacing every long train with more frequent but much shorter trains could leave the total capacity unchanged or lower.",
		stableCore: [
			"Capacity should specify a direction and time period on the route.",
			"Scheduled train frequency also depends on station stops, spacing between trains and room to recover from delays."
		],
		openQuestions: [
			"How many cars and usable spaces does each train provide?",
			"Is the reported figure a theoretical maximum, a practical operating limit or observed ridership?"
		],
		whatWouldChangeMinds: ["Compare trains per hour and usable passenger capacity per train across the same segment and direction."],
		misconceptions: ["The number of trains operated is not itself a count of seats or passenger spaces."],
		editorSummary: "Rail service capacity combines train throughput with capacity per train.",
		population: "Urban rail line capacity in a specified direction and period.",
		scope: "Interpret passenger throughput rather than forecasting specific infrastructure needs.",
		excludedEvidence: ["Exclude assuming crush loads can be sustained as normal service."],
		uncertainty: "Loading conventions, peak concentration and operating margins affect the practical estimate.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("Transit Capacity and Quality of Service Manual: Rail Transit Capacity", "Transportation Research Board", 2013, "https://onlinepubs.trb.org/onlinepubs/tcrp/tcrp_rpt_165ch-08.pdf", "", "Separates train throughput from person capacity and sets out adjustments for peak loading.", "technical_reference", "supports", checkedAt),
			researchSource("Transit Capacity and Quality of Service Manual: Rail Transit Capacity, Part C", "Transportation Research Board", undefined, "https://onlinepubs.trb.org/onlinepubs/tcrp/tcrp_webdoc_6-c.pdf", "", "Explains minimum spacing and the effect of a margin for delays in practical capacity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-transit-schedule-files-use-times-after-24-00",
		title: "Why do transit schedule files use times after 24:00?",
		bottomLine: "A GTFS schedule can keep trips that run after midnight on the previous service day. For example, 25:10 in an ordinary schedule means 1:10 a.m. on the following calendar day, associated with the service day on which the trip is listed.",
		stableCore: [
			"A service day groups planned trips and need not end at midnight.",
			"A Friday service pattern can therefore contain trips that riders board early Saturday."
		],
		openQuestions: [
			"Which service date is the trip associated with?",
			"Which agency time zone and time conversion apply to the date?"
		],
		whatWouldChangeMinds: ["Read the service date and schedule time together before converting to an ordinary clock time."],
		misconceptions: ["A value over 24:00 is not necessarily an error or a trip on the wrong day."],
		editorSummary: "The GTFS hours field can continue past midnight to preserve service-day membership.",
		population: "GTFS Schedule stop times and ordinary post-midnight service.",
		scope: "Explain extended timetable hours using a date without a clock change.",
		excludedEvidence: ["Exclude deriving real-time departure times or handling clock changes with the example alone."],
		uncertainty: "Time-zone changes and feed mistakes require the specification and actual feed records.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("GTFS Schedule Reference", "General Transit Feed Specification", undefined, "https://gtfs.org/documentation/schedule/reference/", "", "Defines extended hours and the relationship to service dates and agency time zones.", "technical_reference", "supports", checkedAt),
			researchSource("Query Schedules Using the Datastore API", "Transitland", undefined, "https://www.transit.land/documentation/datastore/schedules", "", "Shows the conversion of extended GTFS hours into the following calendar day.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-transit-schedule-use-a-different-service-pattern-on-a-weekday-holiday",
		title: "Can a transit schedule use a different service pattern on a weekday holiday?",
		bottomLine: "Yes. In a GTFS schedule, a recurring weekday calendar may be overridden on a particular date. A transit agency can remove its regular Monday service for a holiday and add a special timetable for that date.",
		stableCore: [
			"Date exceptions can add or remove a service identifier used by trips.",
			"A feed can also list operating dates directly rather than supplying a recurring calendar."
		],
		openQuestions: [
			"Does the feed contain an exception for the service date?",
			"Were normal trips removed and replacement trips added for that date?"
		],
		whatWouldChangeMinds: ["Check the active service identifiers for the exact date and match them to their trips."],
		misconceptions: ["The name of the weekday does not determine which schedule applies."],
		editorSummary: "Trip calendars combine recurring service patterns with specific date exceptions.",
		population: "GTFS Schedule service calendars for fixed-route public transport.",
		scope: "Describe planned date exceptions, not live disruptions.",
		excludedEvidence: ["Exclude assuming that a particular agency follows a Saturday timetable on every holiday."],
		uncertainty: "A stale or incomplete feed may omit a planned timetable change.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("GTFS Schedule Reference", "General Transit Feed Specification", undefined, "https://gtfs.org/documentation/schedule/reference/", "", "Defines weekly service patterns, date exceptions and feeds that rely on date records alone.", "technical_reference", "supports", checkedAt),
			researchSource("Create a GTFS Feed", "General Transit Feed Specification", undefined, "https://gtfs.org/getting-started/create/", "", "Explains why trip times need to be linked to the service calendar.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-missing-live-transit-update-mean-the-trip-is-on-time",
		title: "Does a missing live transit update mean the trip is on time?",
		bottomLine: "No. A scheduled trip without a GTFS Realtime update has no live timing information in that feed. An app may still display the planned time, but that is different from a live prediction that the vehicle will arrive on time.",
		stableCore: [
			"An explicit cancellation is different from the absence of a live update.",
			"A live prediction can become stale, so its age also matters when interpreting it."
		],
		openQuestions: [
			"Is the time marked as scheduled or predicted?",
			"Is there a cancellation, service alert or timestamp for an available prediction?"
		],
		whatWouldChangeMinds: ["Check the agency’s live and scheduled records separately for the same trip."],
		misconceptions: ["No timing update does not mean zero delay."],
		editorSummary: "A scheduled departure time can remain visible even when live status is unknown.",
		population: "Scheduled trips paired with GTFS Realtime trip updates.",
		scope: "Distinguish a missing timing record from a reported status.",
		excludedEvidence: ["Exclude assuming the cause of missing data or the exact behavior of any trip-planning app."],
		uncertainty: "Different services and trips can have different live-data coverage.",
		searchDatabases: ["Federal transit reporting manuals, transportation research manuals, agency performance documentation and GTFS specifications"],
		sources: [
			researchSource("Trip Updates", "General Transit Feed Specification", undefined, "https://gtfs.org/documentation/realtime/feed-entities/trip-updates/", "", "Explicitly says consumers should not assume trips without realtime updates are on time.", "technical_reference", "supports", checkedAt),
			researchSource("GTFS Realtime Reference", "General Transit Feed Specification", undefined, "https://gtfs.org/documentation/realtime/reference/", "", "Defines trip updates, cancellation and freshness information.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
