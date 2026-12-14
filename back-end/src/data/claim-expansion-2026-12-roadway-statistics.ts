import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:02:00.000Z";
const topicSlug = "energy-and-infrastructure";

export const roadwayStatisticsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-roads-annual-average-traffic-count-come-from-one-typical-day",
		title: "Does a road’s annual average traffic count come from one typical day?",
		bottomLine: "It describes a whole year. Annual average daily traffic is the average number of vehicles per day over that year. When a site is monitored for only a short time, agencies can estimate the annual average by adjusting the brief count for regular changes across days or seasons.",
		stableCore: [
			"A weekend, holiday or busy season can be quite different from the yearly average.",
			"Continuous monitors can help estimate the adjustments applied to similar nearby sites that have only short counts."
		],
		openQuestions: [
			"Was the figure based on continuous monitoring or adjusted short counts?",
			"Do the reference sites have similar traffic patterns?"
		],
		whatWouldChangeMinds: ["Compare the adjusted estimate with a longer count or a comparable permanent station."],
		misconceptions: ["An annual average does not say that many vehicles pass every day."],
		editorSummary: "An annual traffic estimate can be based on adjusted short-duration measurements.",
		population: "Public road traffic volume reports using annual average daily traffic.",
		scope: "Distinguish a short count from an estimate of a year's daily average.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "The estimate depends on the suitability of adjustment factors and the conditions during the count.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Traffic Monitoring Guide: Traffic Data Methodologies", "Federal Highway Administration", 2022, "https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/traffic-data-methodologies.cfm", "", "Describes adjustments for time of day, days of week and season.", "technical_reference", "supports", checkedAt),
			researchSource("Traffic Monitoring Guide: Traffic Monitoring Program", "Federal Highway Administration", 2022, "https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/traffic-monitoring-program.cfm", "", "Explains the complementary roles of continuous and short-duration counters.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-vehicle-miles-traveled-rise-without-an-increase-in-the-number-of-trips",
		title: "Can vehicle miles traveled rise without an increase in the number of trips?",
		bottomLine: "Yes. Vehicle miles traveled adds up distance across vehicles. If the same number of trips become longer, mileage increases even though trip counts do not.",
		stableCore: [
			"One vehicle traveling ten miles contributes ten vehicle-miles. Two vehicles traveling five miles each contribute the same mileage.",
			"A count at one point shows how many vehicles passed there, not how far each traveled before or after the count."
		],
		openQuestions: [
			"Does the source report total distance, completed trips or vehicle passages?",
			"Did the average distance traveled per trip change?"
		],
		whatWouldChangeMinds: ["Compare a consistent vehicle-mile series with trip counts and trip lengths from the same region and period."],
		misconceptions: ["Vehicle miles traveled is not a count of distinct vehicles or drivers."],
		editorSummary: "Distance traveled can increase even with no increase in trips.",
		population: "Vehicle mileage and vehicle trip counts in surface transport data.",
		scope: "Distinguish travel volume in miles from counts of trips or vehicles.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Mileage estimates depend on network coverage and traffic counts or survey methods.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Our Nation’s Highways: Travel", "Federal Highway Administration", 2026, "https://www.fhwa.dot.gov/policyinformation/pubs/our_nations_highways_2026/travel.cfm", "", "Shows how vehicle mileage is calculated from vehicle volume and segment length.", "technical_reference", "supports", checkedAt),
			researchSource("Highway Statistics: Glossary", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/policyinformation/statistics/2024/14_glossary.cfm", "", "Defines vehicle mileage separately from annual daily traffic volume.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-roads-with-the-same-hourly-traffic-have-different-peak-crowding",
		title: "Can two roads with the same hourly traffic have different peak crowding?",
		bottomLine: "Yes. One road's traffic might arrive steadily; on another, most vehicles might arrive during one short burst. The hourly totals can match while the busiest 15 minutes differ.",
		stableCore: [
			"Traffic engineers use the peak hour factor to compare the full hourly count with four times the busiest 15-minute count in that hour.",
			"Short bursts can produce queues when arrivals temporarily exceed what the road or intersection can serve."
		],
		openQuestions: [
			"What was the busiest subinterval within the reported hour?",
			"Were queues observed, or is the report describing counts only?"
		],
		whatWouldChangeMinds: ["Compare 15-minute count profiles and observed queues instead of hourly totals alone."],
		misconceptions: ["Equal hourly traffic counts do not imply that traffic arrived at the same rate throughout each hour."],
		editorSummary: "Within-hour variation can matter independently of average volume.",
		population: "Road and intersection observations summarized into hourly and subhourly counts.",
		scope: "Distinguish within-hour concentration from measured queueing.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Actual delay depends on available capacity, signal timing and other site conditions.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Traffic Data Pocket Guide", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/policyinformation/pubs/pl18027_traffic_data_pocket_guide.pdf", "", "Defines the peak hour factor based on the highest 15-minute flow.", "technical_reference", "supports", checkedAt),
			researchSource("Guide on the Consistent Application of Traffic Analysis Tools and Methods: Chapter 4", "Federal Highway Administration", 2011, "https://www.fhwa.dot.gov/publications/research/operations/11064/004.cfm", "", "Separates utilization counts and delay or queue measures in traffic analysis.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-street-move-more-people-even-if-fewer-vehicles-pass",
		title: "Can a street move more people even if fewer vehicles pass?",
		bottomLine: "Yes. The street can carry more people if the vehicles have more occupants. For example, 500 cars with one person each carry fewer people than 450 one-person cars plus two buses with 40 occupants each.",
		stableCore: [
			"Vehicle throughput counts vehicles passing in a stated time. Person throughput counts people passing in that time.",
			"An agency can estimate person throughput by combining counts of vehicles by mode with representative occupancy measurements."
		],
		openQuestions: [
			"Were vehicle occupancy and transit riders counted or assumed?",
			"Does the comparison cover the same direction, time and modes?"
		],
		whatWouldChangeMinds: ["Compare measured occupancy and vehicle counts by mode for the same period and screen line."],
		misconceptions: ["A decline in vehicle counts does not by itself show that fewer people traveled."],
		editorSummary: "Higher occupancy can increase person throughput even if vehicle counts fall.",
		population: "Road corridors carrying vehicles with different numbers of occupants.",
		scope: "Compare people and vehicles at a consistent location and time.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Occupancy varies by mode, direction and time and can be difficult to sample.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Active Traffic Management Implementation and Operations Guide: Planning and Organizational Considerations", "Federal Highway Administration", undefined, "https://ops.fhwa.dot.gov/publications/fhwahop17056/chap2.htm", "", "Describes person-based throughput using occupancy observations and counts by mode.", "technical_reference", "supports", checkedAt),
			researchSource("Guide on the Consistent Application of Traffic Analysis Tools and Methods: Chapter 4", "Federal Highway Administration", 2011, "https://www.fhwa.dot.gov/publications/research/operations/11064/004.cfm", "", "Distinguishes vehicle-based and person-based measures of road performance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-routes-have-the-same-average-travel-time-but-different-reliability",
		title: "Can two routes have the same average travel time but different reliability?",
		bottomLine: "Yes. One route might take close to 25 minutes nearly every day. The other could alternate between fast trips and long delays and still average 25 minutes. A measure of the slower end of the distribution helps describe that difference.",
		stableCore: [
			"The 95th percentile is a time at or below which about 95% of observed trips finished under the stated conditions.",
			"Average travel time measures the center of the observations. A high percentile helps describe unusually long trips."
		],
		openQuestions: [
			"Were travel times collected during the same periods and conditions?",
			"Are the high-percentile estimates based on enough observations?"
		],
		whatWouldChangeMinds: ["Compare the travel-time distributions and their upper percentiles using matching time windows."],
		misconceptions: ["An identical mean does not imply an identical chance of arriving late."],
		editorSummary: "Reliability reflects variability that can be hidden by mean travel time.",
		population: "Repeated travel observations for comparable routes or periods.",
		scope: "Separate average trip time from upper-percentile trip time.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Historical percentiles can shift when conditions change and may be imprecise for small samples.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Does Travel Time Reliability Matter?", "Federal Highway Administration", undefined, "https://ops.fhwa.dot.gov/publications/fhwahop19062/whatis.htm", "", "Defines travel time reliability and discusses measures used alongside averages.", "technical_reference", "supports", checkedAt),
			researchSource("Traffic Congestion and Reliability: Trends and Advanced Strategies for Congestion Mitigation", "Federal Highway Administration", undefined, "https://ops.fhwa.dot.gov/congestion_report/chapter2.htm", "", "Explains upper-percentile travel-time statistics and how they differ from means.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-reported-congestion-delay-change-when-the-reference-trip-time-changes",
		title: "Can reported congestion delay change when the reference trip time changes?",
		bottomLine: "Yes. Delay is usually calculated relative to a reference travel time. The same 30-minute trip shows 10 minutes of delay against a 20-minute baseline, but only five minutes against a 25-minute baseline.",
		stableCore: [
			"Reports often use a free-flow reference, but they may estimate it differently or use another benchmark for the study.",
			"Delay per trip is different from total delay, which also depends on how many vehicles or people made the trip."
		],
		openQuestions: [
			"How was the reference time chosen?",
			"Is the published result per vehicle, per person or a network total?"
		],
		whatWouldChangeMinds: ["Recalculate both observations with the same reference and reporting unit before comparing them."],
		misconceptions: ["A change in reported delay can arise without any change in observed travel time."],
		editorSummary: "Delay is a comparison to a defined reference, not a standalone stopwatch reading.",
		population: "Road congestion indicators that report time lost relative to a benchmark.",
		scope: "Separate observed travel time, delay reference and aggregation.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Differences in baseline and coverage can limit comparisons between agencies.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Traffic Congestion and Reliability: Trends and Advanced Strategies for Congestion Mitigation", "Federal Highway Administration", undefined, "https://ops.fhwa.dot.gov/congestion_report/chapter2.htm", "", "Defines delay and travel time indexes against assumed free-flow or ideal conditions.", "technical_reference", "supports", checkedAt),
			researchSource("Guide on the Consistent Application of Traffic Analysis Tools and Methods: Chapter 4", "Federal Highway Administration", 2011, "https://www.fhwa.dot.gov/publications/research/operations/11064/004.cfm", "", "Describes alternative delay measures and aggregation in vehicle- and person-based units.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-85th-percentile-traffic-speed-mean-most-drivers-go-that-fast",
		title: "Does 85th-percentile traffic speed mean most drivers go that fast?",
		bottomLine: "No. It is the speed at or below which about 85% of the observed vehicles traveled. Those drivers can be spread over many speeds. The percentile does not give the most common speed.",
		stableCore: [
			"A speed study typically describes a defined place, time and set of conditions, often free-flowing traffic.",
			"An observed percentile is distinct from the posted limit. It can be one input to an engineering study."
		],
		openQuestions: [
			"Which vehicles and conditions were included in the sample?",
			"Is the number an observed speed or a posted or advisory value?"
		],
		whatWouldChangeMinds: ["Review the measured speed distribution rather than interpreting a single percentile as a mode or applied limit."],
		misconceptions: ["The 85th percentile is not a statement that 85% of drivers all travel at that speed."],
		editorSummary: "An upper-percentile speed describes a point in a distribution.",
		population: "Roadside surveys of operating speeds.",
		scope: "Explain the percentile without recommending a speed or a limit-setting policy.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Conditions at the site, time of measurement and sampling affect the result.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Self-Enforcing Roadways: Relationship Between Speed and Geometric Design", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/publications/research/safety/17098/004.cfm", "", "Defines the 85th-percentile operating speed in free-flow observations.", "technical_reference", "supports", checkedAt),
			researchSource("Speed Limit Basics", "Federal Highway Administration", undefined, "https://highways.fhwa.dot.gov/safety/speed-management/speed-limit-basics", "", "Describes the measure as one part of an engineering assessment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-fatal-crashes-and-traffic-deaths-have-different-counts",
		title: "Can fatal crashes and traffic deaths have different counts?",
		bottomLine: "Yes. A fatal crash is counted once even if more than one person dies. A single event with two people killed contributes one fatal crash and two deaths.",
		stableCore: [
			"U.S. FARS covers qualifying crashes on trafficways open to the public when someone dies within 30 days.",
			"A table can count crashes, people or vehicles involved. Those columns do not describe interchangeable events."
		],
		openQuestions: [
			"Does the heading refer to crash records or persons killed?",
			"What rules define an included death and the road network?"
		],
		whatWouldChangeMinds: ["Compare crash-level and person-level records or read each table's unit explicitly."],
		misconceptions: ["One fatal crash does not always mean one traffic death."],
		editorSummary: "Fatal crashes and traffic deaths count different units.",
		population: "U.S. motor-vehicle traffic fatality reporting.",
		scope: "Distinguish people, vehicles and crash events.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Definitions and inclusion windows can differ across datasets.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Fatality Analysis Reporting System", "National Highway Traffic Safety Administration", undefined, "https://www.nhtsa.gov/crash-data-systems/fatality-analysis-reporting-system", "", "States the fatal-crash reporting unit, scope and 30-day inclusion rule.", "technical_reference", "supports", checkedAt),
			researchSource("Road Safety Fundamentals: Measuring Safety", "Federal Highway Administration", undefined, "https://highways.fhwa.dot.gov/safety/learn-safety/road-safety-fundamentals-html-version/unit-3-measuring-safety", "", "Explains the use of crash data and outcome severity in roadway assessment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-road-deaths-rise-while-the-fatality-rate-per-mile-falls",
		title: "Can road deaths rise while the fatality rate per mile falls?",
		bottomLine: "Yes. If traffic mileage increases faster than the death count, the rate per mile can fall. More people may still have died. The total describes the number of deaths, while the rate relates it to distance traveled.",
		stableCore: [
			"If deaths rise from 100 to 110 while vehicle mileage rises from one billion to 1.2 billion, deaths per 100 million vehicle-miles fall from 10 to about 9.2.",
			"A population-based rate uses a different denominator and can show a different trend."
		],
		openQuestions: [
			"What exposure denominator is used?",
			"Are the mileage and death counts from the same region, period and relevant road network?"
		],
		whatWouldChangeMinds: ["Recompute both totals and rates using aligned exposure and event definitions."],
		misconceptions: ["A lower rate per mile does not mathematically guarantee fewer deaths."],
		editorSummary: "A change in exposure can make crash or fatality rates move differently from counts.",
		population: "Road fatality counts compared with vehicle-mile exposure.",
		scope: "Distinguish absolute deaths from travel-normalized rates.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Exposure estimates and changes in travel mix affect interpretation.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Road Safety Fundamentals: Measuring Safety", "Federal Highway Administration", undefined, "https://highways.fhwa.dot.gov/safety/learn-safety/road-safety-fundamentals-html-version/unit-3-measuring-safety", "", "Explains using exposure measures such as vehicle miles in roadway safety comparisons.", "technical_reference", "supports", checkedAt),
			researchSource("Our Nation’s Highways: Travel", "Federal Highway Administration", 2026, "https://www.fhwa.dot.gov/policyinformation/pubs/our_nations_highways_2026/travel.cfm", "", "Defines vehicle-mile exposure and shows how it is calculated.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-us-crash-sample-count-every-crash-including-unreported-ones",
		title: "Does the U.S. crash sample count every crash, including unreported ones?",
		bottomLine: "No. The Crash Report Sampling System uses a probability sample of eligible police reports to estimate police-reported crashes nationally. A crash with no police report is outside that sampling frame.",
		stableCore: [
			"The sample includes reported events of differing severity, including many with property damage only.",
			"The Fatality Analysis Reporting System is separate: it seeks a census of qualifying fatal crashes rather than estimating the same set of events from a sample."
		],
		openQuestions: [
			"Is the figure based on a weighted sample or an enumeration of qualifying events?",
			"Does it include only crashes that were reported to police?"
		],
		whatWouldChangeMinds: ["Match the statistic to the published coverage and use other evidence if unreported events are the question."],
		misconceptions: ["A national estimate can represent its target population without counting every event directly."],
		editorSummary: "The sample estimates police-reported crashes, not all crashes that occurred.",
		population: "U.S. road crash statistics from CRSS and FARS.",
		scope: "Distinguish the sample population and a separate fatal-crash census.",
		excludedEvidence: ["Exclude inferring route-specific travel or safety outcomes from a general statistical definition."],
		uncertainty: "Reporting behavior and inclusion criteria affect the set of crashes that can be estimated.",
		searchDatabases: ["Federal highway traffic measurement guidance and crash reporting system documentation"],
		sources: [
			researchSource("Crash Report Sampling System", "National Highway Traffic Safety Administration", undefined, "https://www.nhtsa.gov/crash-data-systems/crash-report-sampling-system-crss", "", "Defines the police-reported sampling frame and scope of the probability sample.", "technical_reference", "supports", checkedAt),
			researchSource("Fatality Analysis Reporting System", "National Highway Traffic Safety Administration", undefined, "https://www.nhtsa.gov/crash-data-systems/fatality-analysis-reporting-system", "", "Describes the separate census of qualifying fatal motor vehicle traffic crashes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
