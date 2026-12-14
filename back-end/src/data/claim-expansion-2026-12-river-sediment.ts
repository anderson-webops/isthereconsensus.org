import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:14:32.000Z";
const topicSlug = "earth-and-geoscience";

export const riverSedimentClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-a-clear-looking-river-move-gravel-along-its-bed",
		title: "Can a clear-looking river move gravel along its bed?",
		bottomLine: "Yes. Gravel can roll, slide or bounce along the bottom while the water above it still looks clear. This movement is called bedload. Water clarity tells you more about particles in suspension than about grains moving along the bed.",
		stableCore: [
			"The same river can move suspended sediment and bedload at the same time.",
			"Which grains move depends partly on the strength of the flow and the sizes of grains on the bed."
		],
		openQuestions: [
			"Is there direct evidence that gravel moved?",
			"Did the flow change since the observation?"
		],
		whatWouldChangeMinds: ["Look for movement in bed measurements or samples rather than judging water clarity."],
		misconceptions: ["Clear water does not establish that the riverbed is stationary."],
		editorSummary: "The same river can move suspended sediment and bedload at the same time.",
		population: "Rivers and streams with movable sediment beds.",
		scope: "Distinguish bedload from sediment carried in the water.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Water clarity alone cannot tell you when gravel starts moving.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Total Sediment Load", "U.S. Geological Survey", undefined, "https://www.usgs.gov/media/images/total-sediment-load", "", "Distinguishes bedload from sediment in suspension.", "technical_reference", "supports", checkedAt),
			researchSource("Monitoring River Systems and Fluvial Landforms", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/fluvial-geomorphology-monitoring-stream-systems-in-response-to-a-changing-environment.htm", "", "Describes rivers whose sediment transport is dominated by bedload.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-turbidity-and-suspended-sediment-concentration-the-same-measurement",
		title: "Are turbidity and suspended sediment concentration the same measurement?",
		bottomLine: "No. Turbidity is an optical reading, often based on light scattered by particles. Suspended sediment concentration is the amount of sediment in a sample. A turbidity sensor can help estimate concentration once its readings are compared with samples from that site.",
		stableCore: [
			"Particle size and other optical properties can affect the reading.",
			"A relation fitted to one site may not hold at a different site."
		],
		openQuestions: [
			"Were the sensor readings paired with physical samples?",
			"Has the sediment mixture changed over time?"
		],
		whatWouldChangeMinds: ["Compare recent sample measurements with the readings used to estimate concentration."],
		misconceptions: ["There is no universal conversion from turbidity to milligrams of sediment per liter."],
		editorSummary: "Particle size and other optical properties can affect the reading.",
		population: "River monitoring sites that use turbidity sensors.",
		scope: "Distinguish an optical surrogate from measured concentration.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Calibration uncertainty can increase outside the conditions covered by samples.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Sediment Surrogate Techniques", "U.S. Geological Survey", undefined, "https://www.usgs.gov/mission-areas/water-resources/science/sediment-surrogate-techniques", "", "Describes turbidity as a surrogate for suspended sediment.", "technical_reference", "supports", checkedAt),
			researchSource("Computing Time-Series Suspended-Sediment Concentrations and Loads", "U.S. Geological Survey", 2010, "https://pubs.usgs.gov/publication/70120689", "", "Explains how paired samples are used to estimate concentration from sensor data.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-rivers-with-equally-muddy-water-carry-different-amounts-of-sediment",
		title: "Can two rivers with equally muddy water carry different amounts of sediment?",
		bottomLine: "Yes. Even when two rivers have the same measured sediment concentration, the river carrying more water per second also carries more suspended sediment per second. The total moved over a storm depends on how both concentration and water flow change over time.",
		stableCore: [
			"Concentration is an amount per volume; transport rate is an amount per time.",
			"Total suspended load over a period adds up transport across that period."
		],
		openQuestions: [
			"Are the reported values concentrations or transport rates?",
			"Do the measurements represent comparable times?"
		],
		whatWouldChangeMinds: ["Combine representative concentrations with discharge measured at the same times."],
		misconceptions: ["The highest concentration need not coincide with the highest transport rate."],
		editorSummary: "Concentration is an amount per volume; transport rate is an amount per time.",
		population: "Rivers with suspended sediment and measured discharge.",
		scope: "Distinguish suspended concentration, transport rate and total load.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Brief high-flow periods can carry a large share of the sediment.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Computing Time-Series Suspended-Sediment Concentrations and Loads", "U.S. Geological Survey", 2010, "https://pubs.usgs.gov/publication/70120689", "", "Uses concentration and water discharge to estimate suspended-sediment loads.", "technical_reference", "supports", checkedAt),
			researchSource("Sediment Transport in the Yankee Fork of the Salmon River", "U.S. Geological Survey", 2021, "https://pubs.usgs.gov/publication/sir20215111/full", "", "Analyzes concentration and load across changing streamflow conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-river-carry-different-sediment-concentrations-at-the-same-flow-during-a-flood",
		title: "Can a river carry different sediment concentrations at the same flow during a flood?",
		bottomLine: "Yes. At the same flow rate, a river can be muddier on the way up than on the way down, or the reverse. What matters is when sediment from banks, hillsides or tributaries reaches the sampling site and how much remains available.",
		stableCore: [
			"Comparing the rising and falling stages can reveal that concentration depends on the history of the event.",
			"A single curve relating flow to concentration can miss this difference."
		],
		openQuestions: [
			"Were both sides of the flood sampled?",
			"Did sediment arrive from a tributary after the main river began rising?"
		],
		whatWouldChangeMinds: ["Compare sediment and discharge records through the same event."],
		misconceptions: ["Matching water discharge does not guarantee matching sediment concentration."],
		editorSummary: "Comparing the rising and falling stages can reveal that concentration depends on the history of the event.",
		population: "Rivers monitored through changing runoff conditions.",
		scope: "Explain why concentration can differ at the same discharge.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "The direction and size of the difference vary by river and event.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Sediment Transport in the Yankee Fork of the Salmon River", "U.S. Geological Survey", 2021, "https://pubs.usgs.gov/publication/sir20215111/full", "", "Documents sampling on the rising and falling portions of runoff to account for hysteresis.", "technical_reference", "supports", checkedAt),
			researchSource("Computing Time-Series Suspended-Sediment Concentrations and Loads", "U.S. Geological Survey", 2010, "https://pubs.usgs.gov/publication/70120689", "", "Describes the use of continuous sensor records to estimate changes in suspended sediment over time.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-scoop-from-the-riverbank-represent-sediment-across-the-whole-river",
		title: "Can a scoop from the riverbank represent sediment across the whole river?",
		bottomLine: "Sometimes, but it should not be assumed. A bank-side sample can miss deeper or faster parts of the river, where sediment concentrations or particle sizes may differ. Monitoring programs can combine samples from several locations and depths to represent the flow across the channel.",
		stableCore: [
			"A sample can represent local water without representing the whole river.",
			"The more uneven the cross section, the more the choice of sampling location can matter."
		],
		openQuestions: [
			"How well mixed was the river at this site?",
			"Were sampling locations checked across different flow conditions?"
		],
		whatWouldChangeMinds: ["Compare the bank sample with representative samples taken across the channel."],
		misconceptions: ["One convenient sampling location is not always representative."],
		editorSummary: "A sample can represent local water without representing the whole river.",
		population: "Suspended-sediment samples from stream cross sections.",
		scope: "Distinguish a local sample from a cross-sectional estimate.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "A fixed sampling location may perform well after validation at some sites.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Field Manual: Collection of Water and Suspended Sediment", "U.S. Geological Survey", 2000, "https://pubs.usgs.gov/of/2000/ofr00-213/manual_eng/collect.html", "", "Describes cross-section sampling and why spatial mixing matters.", "technical_reference", "supports", checkedAt),
			researchSource("Sediment Transport in the Yankee Fork of the Salmon River", "U.S. Geological Survey", 2021, "https://pubs.usgs.gov/publication/sir20215111/full", "", "Reports methods used to characterize suspended sediment across stream sections.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-a-river-bend-move-sideways-without-getting-wider",
		title: "How can a river bend move sideways without getting wider?",
		bottomLine: "A bend can erode its outer bank while sand or gravel builds up on the inside. If the two banks shift sideways by similar amounts, the bend moves without much change in channel width.",
		stableCore: [
			"The eroding outer side is called a cut bank.",
			"The growing deposit on the inner side is called a point bar."
		],
		openQuestions: [
			"Did both banks move over the period being compared?",
			"Did the size of the channel change at the same time?"
		],
		whatWouldChangeMinds: ["Compare mapped bank positions at similar water levels on multiple dates."],
		misconceptions: ["A moving river channel is not necessarily a widening river channel."],
		editorSummary: "The eroding outer side is called a cut bank.",
		population: "Meandering rivers with banks and bars that can move.",
		scope: "Explain how erosion and deposition can move a bend together.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Some bends widen or narrow as they migrate, depending on local conditions.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Fluvial Features: Meandering Stream", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/meandering-stream.htm", "", "Explains migration by erosion on the outside and deposition on the inside of a bend.", "technical_reference", "supports", checkedAt),
			researchSource("Surficial Aquifer System: Mississippi River Valley", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/ha/ha730/ch_f/F-text2.html", "", "Describes outer-bank erosion and point-bar deposition in the Mississippi River valley.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-does-a-river-bend-become-an-oxbow-lake",
		title: "How does a river bend become an oxbow lake?",
		bottomLine: "A river can cut across the narrow strip separating the two sides of a bend. If sediment plugs both ends of the old loop, water can remain in a crescent-shaped lake next to the new, shorter channel.",
		stableCore: [
			"A cutoff shortens the route followed by the main river.",
			"The abandoned loop can gradually fill with fine sediment."
		],
		openQuestions: [
			"Do either of the loop’s ends still connect to the river?",
			"Does the old channel reconnect during high water?"
		],
		whatWouldChangeMinds: ["Check older and newer maps for the change from connected bend to cut-off loop."],
		misconceptions: ["A cutoff does not isolate the old bend immediately in every case."],
		editorSummary: "A cutoff shortens the route followed by the main river.",
		population: "Meandering rivers and lakes formed in abandoned bends.",
		scope: "Explain the formation and later isolation of a bend cutoff.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "The timing of isolation and filling varies with the river and flood history.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Fluvial Features: Meandering Stream", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/meandering-stream.htm", "", "Describes how a meander can be bypassed and leave an oxbow.", "technical_reference", "supports", checkedAt),
			researchSource("Surficial Aquifer System: Mississippi River Valley", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/ha/ha730/ch_f/F-text2.html", "", "Explains how abandoned bends become lakes and gradually fill.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-a-braided-river-split-into-several-channels",
		title: "Why does a braided river split into several channels?",
		bottomLine: "A braided river flows around bars of sand or gravel that divide the water into channels. The channels rejoin downstream, and their paths can change when the river moves sediment and rebuilds the bars.",
		stableCore: [
			"The branches belong to the same river system.",
			"The visible number of branches can change with water level."
		],
		openQuestions: [
			"Are the dividing features sediment bars or long-lived islands?",
			"Were the channel maps made at similar flows?"
		],
		whatWouldChangeMinds: ["Compare maps from several dates and water levels for shifting, connected channels."],
		misconceptions: ["Several channels on a map do not by themselves show that a river is braided."],
		editorSummary: "The branches belong to the same river system.",
		population: "Braided rivers with mobile bars.",
		scope: "Explain how bars divide flow into multiple channels.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "The balance of flow, sediment supply and bank stability varies among rivers.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Fluvial Features: Braided Stream", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/braided-stream.htm", "", "Describes braided river channels separated by sediment bars.", "technical_reference", "supports", checkedAt),
			researchSource("Monitoring River Systems and Fluvial Landforms", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/fluvial-geomorphology-monitoring-stream-systems-in-response-to-a-changing-environment.htm", "", "Links broad patterns of river channels to sediment transport and bar formation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-floods-build-natural-levees-beside-a-river",
		title: "Can floods build natural levees beside a river?",
		bottomLine: "Yes. When the river spreads over its banks, some of the sediment settles near the channel. Repeated floods can build low ridges along the river called natural levees.",
		stableCore: [
			"Much of the coarser overbank sediment can settle close to the channel.",
			"Finer particles can travel farther onto the floodplain before settling."
		],
		openQuestions: [
			"Does the ridge follow an active or former river channel?",
			"Do sediment layers show repeated deposition?"
		],
		whatWouldChangeMinds: ["Compare ridge shape and sediment layers with maps of active and former channels."],
		misconceptions: ["A natural levee does not provide a guarantee against flooding."],
		editorSummary: "Much of the coarser overbank sediment can settle close to the channel.",
		population: "Sediment-built ridges beside rivers with overbank flow.",
		scope: "Explain how overbank deposition can build banks up over time.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Some floods also erode levees or cut through them.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Surficial Aquifer System: Mississippi River Valley", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/ha/ha730/ch_f/F-text2.html", "", "Describes natural levees growing as sediment settles during overbank floods.", "technical_reference", "supports", checkedAt),
			researchSource("River Systems and Fluvial Landforms", "U.S. National Park Service", undefined, "https://www.nps.gov/subjects/geology/fluvial-landforms.htm", "", "Identifies natural levees as sediment buildups next to a river.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-are-some-old-river-floodplains-now-benches-above-the-river",
		title: "Why are some old river floodplains now benches above the river?",
		bottomLine: "A river can cut a lower channel and form a new floodplain below its old one. Parts of the old surface can survive as flat benches along the valley sides. These remnants are called river terraces.",
		stableCore: [
			"A terrace can preserve sediment deposited when the river occupied a higher level.",
			"Its height above the present floodplain is not a direct measure of its age."
		],
		openQuestions: [
			"Does the bench contain river deposits or have a surface cut into bedrock?",
			"Is there independent evidence of the age of the surface?"
		],
		whatWouldChangeMinds: ["Combine elevation, sediment and dating evidence to identify a terrace’s history."],
		misconceptions: ["A flat surface beside a river does not necessarily belong to the floodplain active today."],
		editorSummary: "A terrace can preserve sediment deposited when the river occupied a higher level.",
		population: "River valleys with raised floodplain remnants.",
		scope: "Explain how channel incision can leave a terrace.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Large floods can sometimes reach terraces; classification is not a flood forecast.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Our Dynamic Desert: Stream Terraces", "U.S. Geological Survey", 2004, "https://pubs.usgs.gov/of/2004/1007/terraces.html", "", "Shows how downcutting leaves step-like remnants of old floodplains.", "technical_reference", "supports", checkedAt),
			researchSource("Historical and Paleoflood Analyses for Probabilistic Flood-Hazard Assessments", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/tm/04/b06/tm4b6.pdf", "", "Distinguishes higher terraces from active floodplains and notes that extreme floods can reach older surfaces.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-gravel-tend-to-settle-before-clay-where-a-river-enters-a-reservoir",
		title: "Why does gravel tend to settle before clay where a river enters a reservoir?",
		bottomLine: "Water usually slows as it enters a reservoir. Larger grains such as gravel tend to settle near the inflow. Fine clay particles can remain in suspension longer and travel farther before settling or passing through.",
		stableCore: [
			"A coarse sediment deposit can grow as a delta near a reservoir inlet.",
			"Finer material can accumulate on the reservoir bottom farther from the inlet."
		],
		openQuestions: [
			"Which grain sizes enter during high flows?",
			"How do water levels and currents vary near the inflow?"
		],
		whatWouldChangeMinds: ["Compare the material in deposits near the inflow with sediment collected farther downstream."],
		misconceptions: ["A reservoir does not trap every grain in the same place."],
		editorSummary: "A coarse sediment deposit can grow as a delta near a reservoir inlet.",
		population: "Reservoirs receiving sediment from rivers.",
		scope: "Explain the general sorting of sediment after inflow slows.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Reservoir currents and operating conditions shift where particles settle.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Dam Removal Analysis Guidelines for Sediment", "U.S. Bureau of Reclamation", 2017, "https://www.usbr.gov/tsc/techreferences/mands/mands-pdfs/DamRemovalAnalysisGuidelinesForSediment12-2017_508.pdf", "", "Describes contrasting upstream coarse deposits and downstream fine deposits.", "technical_reference", "supports", checkedAt),
			researchSource("River Systems and Fluvial Landforms", "U.S. National Park Service", undefined, "https://www.nps.gov/subjects/geology/fluvial-landforms.htm", "", "Explains how changes in river flow and energy produce fluvial deposits.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-dam-reduce-the-sediment-reaching-a-downstream-river-without-stopping-the-water",
		title: "Can a dam reduce the sediment reaching a downstream river without stopping the water?",
		bottomLine: "Yes. Sediment can settle in the reservoir while water continues downstream. That can leave less sand and gravel to rebuild bars below the dam, although tributaries and eroding banks may still supply sediment.",
		stableCore: [
			"A dam can change water flow and sediment supply by different amounts.",
			"Downstream sediment availability can change after a tributary joins the river."
		],
		openQuestions: [
			"How much sediment is retained in the reservoir?",
			"Where do tributaries add sediment downstream?"
		],
		whatWouldChangeMinds: ["Compare sediment movement above and below the dam and at downstream tributaries."],
		misconceptions: ["Continued water releases do not imply that the pre-dam supply of sediment continues."],
		editorSummary: "A dam can change water flow and sediment supply by different amounts.",
		population: "Dams and downstream channels with movable sediment.",
		scope: "Separate downstream water delivery from sediment delivery.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Downstream conditions depend on reservoir operation and other sediment sources.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Dam Removal Analysis Guidelines for Sediment", "U.S. Bureau of Reclamation", 2017, "https://www.usbr.gov/tsc/techreferences/mands/mands-pdfs/DamRemovalAnalysisGuidelinesForSediment12-2017_508.pdf", "", "Describes sediment deposition in reservoirs.", "technical_reference", "supports", checkedAt),
			researchSource("Resurvey of the Marble Canyon and Bridge Canyon Dam Sites", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/pp1909/full", "", "Documents how reduced upstream supply and tributary inputs affect sediment below Glen Canyon Dam.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-same-high-flow-build-one-sandbar-and-erode-another",
		title: "Can the same high flow build one sandbar and erode another?",
		bottomLine: "Yes. Fast water can pick up sand in one part of a river while slower water deposits it nearby. A high flow can therefore build some bars and erode others. The outcome depends on where the sand already is and how water moves around each bar.",
		stableCore: [
			"Redistribution can happen without an increase in the amount of sand entering the reach.",
			"Repeated measurements are needed to tell whether a new deposit lasts."
		],
		openQuestions: [
			"Was additional sand available before the high flow?",
			"Where are the slower currents that can hold deposits?"
		],
		whatWouldChangeMinds: ["Compare surveys before and after high flow at multiple bars and check the sediment supply."],
		misconceptions: ["A larger bar at one site does not prove a net increase in sediment throughout the reach."],
		editorSummary: "Redistribution can happen without an increase in the amount of sand entering the reach.",
		population: "Sandbars in rivers during and after high flow.",
		scope: "Explain why erosion and deposition can happen in the same event.",
		excludedEvidence: ["Exclude site-specific estimates without observations from the reach and period in question."],
		uncertainty: "Results vary by reach, sediment supply and timing of the survey.",
		searchDatabases: ["Public U.S. Geological Survey, National Park Service and Bureau of Reclamation publications"],
		sources: [
			researchSource("Sandbar Response in Marble and Grand Canyons Following the 2008 High-Flow Experiment", "U.S. Geological Survey", 2010, "https://pubs.usgs.gov/sir/2010/5015/sir2010-5015.pdf", "", "Reports that some sites lost sand during the experiment even as sand accumulated elsewhere.", "technical_reference", "supports", checkedAt),
			researchSource("Monitoring River Systems and Fluvial Landforms", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/fluvial-geomorphology-monitoring-stream-systems-in-response-to-a-changing-environment.htm", "", "Describes how flow and sediment transport produce different responses within river channels.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
