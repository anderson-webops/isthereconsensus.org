import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T21:45:55.000Z";
const referencesCheckedAt = "2026-12-12T21:58:18.000Z";
const topicSlug = "public-policy-and-safety";

export const busServiceClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-dedicated-bus-lanes-make-bus-trips-more-reliable",
		title: "Do dedicated bus lanes make bus trips more reliable?",
		bottomLine: "They can. A bus lane lets buses bypass some traffic queues, making the same trip take a more predictable amount of time. A bus may still lose time at red lights, blocked lanes or crowded stops.",
		stableCore: [
			"A study of rush-hour bus routes in Santiago, Chile, linked dedicated infrastructure to faster trips and less variation in trip time. Dispatch spacing still mattered: gaps between buses at the start helped explain gaps at the end.",
			"A stop-to-stop study that included lanes shared with taxis or carpools found less variation in delay on those sections. Its estimates compared delay with the timetable, which can already allow more or less time on different segments."
		],
		openQuestions: [
			"How much would buses gain on routes where the main delay is at intersections rather than along the street?",
			"How do the gains change when buses share the lane with taxis or turning vehicles?"
		],
		whatWouldChangeMinds: ["Before-and-after tracking on comparable corridors that separates bus lane changes from new schedules and dispatch practices."],
		misconceptions: ["A steadier trip time does not necessarily mean buses arrive at evenly spaced intervals."],
		editorSummary: "Bus lanes can make the time spent traveling more predictable; regular arrivals also depend on when buses leave.",
		population: "Urban bus services with reserved lanes or lanes shared with specified other vehicles.",
		scope: "Compare bus running time and its variability, separating both from gaps between consecutive arrivals.",
		excludedEvidence: ["Exclude ridership or road-capacity changes alone as measures of bus reliability."],
		uncertainty: "Different lane designs and timetables make it hard to transfer a numerical estimate from one route to another.",
		searchDatabases: ["Consensus.app targeted paper search", "Transportation Research International Documentation", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Effects of Strategies to Enforce Bus Lanes",
				"National Academies of Sciences, Engineering, and Medicine",
				2026,
				"https://www.nationalacademies.org/read/29526/chapter/2",
				"10.17226/29526",
				"This digest compares speed and reliability under different ways of keeping lanes clear and notes the limited before-and-after data on red pavement alone.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"Impact of the dedicated infrastructure on bus service quality: an empirical analysis",
				"Applied Economics",
				2019,
				"https://doi.org/10.1080/00036846.2019.1644441",
				"10.1080/00036846.2019.1644441",
				"Regression models for Santiago peak-hour routes associated dedicated infrastructure with better speed, trip-time variability and arrival-spacing measures. The comparison was observational.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"High resolution bus lane performance evaluation from real time update data",
				"Transportation Research Interdisciplinary Perspectives",
				2025,
				"https://doi.org/10.1016/j.trip.2025.101473",
				"10.1016/j.trip.2025.101473",
				"Records of successive bus arrivals showed smaller variability in schedule-relative delay on certain priority lanes, even where average delay relative to the schedule changed little.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-traffic-lights-that-give-buses-priority-reduce-delays",
		title: "Can traffic lights that give buses priority reduce delays?",
		bottomLine: "Yes, especially where buses often wait at red lights. When a bus approaches, a signal can extend a green light briefly or start the next green earlier. Benefits differ by intersection and by route.",
		stableCore: [
			"A Portland field trial turned bus priority off and on. With a controller that predicted bus arrivals, major intersections averaged 29 seconds less delay per bus than with priority turned off. The saving averaged 9 seconds across the treated intersections.",
			"An earlier Portland evaluation found that results varied by route and time of day. A change in running time also did not necessarily translate into a comparable change in on-time arrivals or passenger waits."
		],
		openQuestions: [
			"How well do the gains hold up on streets where buses arrive very frequently or queues often extend across intersections?",
			"When should a bus that is already on time receive priority?"
		],
		whatWouldChangeMinds: ["Longer trials in multiple cities measuring passenger delay and effects on crossing traffic alongside delays to buses."],
		misconceptions: ["Bus priority adjusts the timing; it does not guarantee a green light for every approaching bus."],
		editorSummary: "Giving buses an earlier or longer green saves the most where buses routinely lose time at signals.",
		population: "Urban bus routes with traffic signals capable of responding to approaching buses.",
		scope: "Compare field measurements with and without bus signal priority. Distinguish delay at intersections from end-to-end trip or passenger waiting time.",
		excludedEvidence: ["Exclude simulation-only savings and emergency-vehicle signal preemption."],
		uncertainty: "The two evaluations both took place in the Portland region. The more recent trial was short and a few intersections contributed most of the savings.",
		searchDatabases: ["Publisher and university article records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Signal Priority",
				"Federal Transit Administration",
				undefined,
				"https://www.transit.dot.gov/research-innovation/signal-priority",
				"",
				"The agency explains how signal timing changes such as green extensions can favor buses.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"Next-Generation Transit Signal Priority with Advanced Arrival Time Prediction and Custom Traffic Signal Control Logic",
				"Transportation Research Record",
				2025,
				"https://doi.org/10.1177/03611981251337467",
				"10.1177/03611981251337467",
				"The field deployment compared no priority, built-in priority and custom priority logic. The largest reductions came at major intersections.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Analysis of Transit Signal Priority Using Archived TriMet Bus Dispatch System Data",
				"Transportation Research Record",
				2005,
				"https://doi.org/10.1177/0361198105192500116",
				"10.1177/0361198105192500116",
				"Archived dispatch records showed that changes after signal priority differed across corridors, time periods and outcome measures.",
				"context",
				"context",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-boarding-through-every-door-cut-time-at-bus-stops",
		title: "Does boarding through every door cut time at bus stops?",
		bottomLine: "It can, especially where a lot of riders line up at the front door. Letting people enter through several doors can shorten the time the bus spends at a stop. The effect on the whole trip depends on how much of it the bus spends picking up passengers.",
		stableCore: [
			"San Francisco let riders with valid fare media enter through any door while keeping cash payment on board. The evaluation found buses spent less time at stops, while average bus speeds across the system rose only slightly.",
			"A separate analysis of Los Angeles Metro records estimated shorter stops on routes that allowed boarding at all doors, after adjusting for passenger volume, wheelchair boardings and longer buses. The records came from existing routes rather than a randomized comparison."
		],
		openQuestions: [
			"How much less does a second boarding door help where almost everyone already pays quickly at the front?",
			"What changes at stops where many riders need to exit before others can board?"
		],
		whatWouldChangeMinds: ["Rollouts with matched routes and measurements of boarding time, total trip time and access for passengers using mobility devices."],
		misconceptions: ["All-door boarding changes where people get on; fares can still apply."],
		editorSummary: "Shorter queues at stops can add up on busy routes, but do not shorten delays in traffic.",
		population: "City bus services switching from front-door boarding to boarding through more than one door.",
		scope: "Compare time spent at stops and overall running time. Record whether fare collection changed alongside boarding rules.",
		excludedEvidence: ["Do not use a faster fare reader alone as evidence for the effect of opening more doors."],
		uncertainty: "The size of the effect depends on passenger volumes, vehicle layout and how riders validate fares.",
		searchDatabases: ["Publisher article records", "University of California eScholarship", "Crossref and DataCite records"],
		sources: [
			researchSource(
				"Recent Research on Bus Dwell Time Factors",
				"National Academies of Sciences, Engineering, and Medicine",
				2026,
				"https://www.nationalacademies.org/read/29448",
				"10.17226/29448",
				"This digest summarizes how doors, passenger demand and fare payment contribute to time at stops. It includes the same San Francisco evaluation cited here.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"All-Door Boarding in San Francisco, California",
				"Transportation Research Record",
				2015,
				"https://doi.org/10.3141/2538-08",
				"10.3141/2538-08",
				"The agency's two-year evaluation found improvements in time at stops after systemwide adoption, with a smaller change in overall bus speeds.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Evaluation of All-Door Boarding: Analysis of Dwell Time Performance",
				"UCLA Institute of Transportation Studies",
				2021,
				"https://escholarship.org/uc/item/4jq618k5",
				"10.17610/t6nc8s",
				"A graduate capstone analyzed operational data from Los Angeles Metro. Its adjusted comparison associated the policy with about six and a half seconds less time per stop.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt)
];
