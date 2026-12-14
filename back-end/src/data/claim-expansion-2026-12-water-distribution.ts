import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:58:27.000Z";
const topicSlug = "energy-and-infrastructure";

export const waterDistributionClaims = [
	reviewedEntry({
		topicSlug,
		slug: "how-does-a-water-tower-help-keep-water-under-pressure",
		title: "How does a water tower help keep water under pressure?",
		bottomLine: "A water tower stores water above nearby pipes. Gravity makes water push down through the connected system, creating pressure below the tank’s water surface. Pumps can refill the tank while gravity supplies water to lower points.",
		stableCore: [
			"The difference in height between the water surface and the outlet contributes to pressure.",
			"The water surface can change as the tank fills and empties."
		],
		openQuestions: [
			"How high is the water surface relative to the service area?",
			"Are pumps or other tanks also contributing pressure?"
		],
		whatWouldChangeMinds: ["Check relative heights and the type of system before attributing the pressure to a particular tank."],
		misconceptions: ["The tower does not need a pump running every moment to provide pressure below it."],
		editorSummary: "The difference in height between the water surface and the outlet contributes to pressure.",
		population: "Public water systems with elevated storage.",
		scope: "Explain why elevation can create water pressure.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Actual pressure during water use also depends on flow losses and other equipment.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Drinking Water and Wastewater Handbook for Local Officials", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=94007ZR8.TXT", "", "Explains how elevated storage uses gravity to supply drinking water pressure.", "technical_reference", "supports", checkedAt),
			researchSource("Fluids, Density, and Pressure", "OpenStax", undefined, "https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure", "", "Derives how the weight of water produces pressure with depth.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-wider-water-tower-produce-more-pressure-at-the-same-water-height",
		title: "Does a wider water tower produce more pressure at the same water height?",
		bottomLine: "No. In still water, pressure at an outlet depends on the vertical difference between the outlet and the water surface, not on the width of the tank. A wider tank can store more water at that height, so it can supply water for longer before the surface falls by the same amount.",
		stableCore: [
			"Storage capacity and pressure are different quantities.",
			"A larger tank can hold more usable water without raising its initial pressure."
		],
		openQuestions: [
			"Are the water surfaces at the same elevation?",
			"Does the comparison describe still water or flowing water?"
		],
		whatWouldChangeMinds: ["Compare water-surface heights and outlet heights separately from tank capacity."],
		misconceptions: ["A larger volume does not by itself produce more static pressure."],
		editorSummary: "Storage capacity and pressure are different quantities.",
		population: "Elevated, vented water storage connected to a pressurized system.",
		scope: "Distinguish stored volume from static pressure.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Flow, pumps and losses can affect pressure when the network is in use.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Fluids, Density, and Pressure", "OpenStax", undefined, "https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure", "", "Shows that hydrostatic pressure at a point depends on depth rather than tank area.", "technical_reference", "supports", checkedAt),
			researchSource("Drinking Water and Wastewater Handbook for Local Officials", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=94007ZR8.TXT", "", "Distinguishes the pressure and storage functions of elevated tanks.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-two-neighborhoods-in-the-same-city-have-different-water-pressure",
		title: "Why can two neighborhoods in the same city have different water pressure?",
		bottomLine: "Pressure can differ when neighborhoods are at different elevations or belong to different pressure zones. A network can supply higher areas differently so they still get suitable pressure, while avoiding excessive pressure in lower areas.",
		stableCore: [
			"A city can operate several pressure zones even when it uses the same water supply.",
			"The lowest and highest served sites do not see the same pressure from a single water surface."
		],
		openQuestions: [
			"Are the two places in the same pressure zone?",
			"Were the measurements made under similar demand?"
		],
		whatWouldChangeMinds: ["Compare elevations, zone information and the conditions of the measurements."],
		misconceptions: ["Having the same utility does not mean all customers have the same pressure."],
		editorSummary: "A city can operate several pressure zones even when it uses the same water supply.",
		population: "Municipal distribution networks with varied terrain.",
		scope: "Explain why elevation and pressure zones create different pressures.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Local equipment and building plumbing can add to the differences between neighborhoods.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("How to Conduct a Sanitary Survey of Drinking Water Systems", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XHB2.TXT", "", "Describes pressure zones and how differences in ground levels affect pressure.", "technical_reference", "supports", checkedAt),
			researchSource("Drinking Water and Wastewater Handbook for Local Officials", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=94007ZR8.TXT", "", "Explains how utilities manage pressure across distribution systems.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-water-pressure-be-normal-with-the-tap-closed-but-drop-when-water-flows",
		title: "Can water pressure be normal with the tap closed but drop when water flows?",
		bottomLine: "Yes. A closed tap can show the resting pressure in the line. When water starts moving, resistance through pipes and fittings can reduce the pressure available at the outlet. A resting reading therefore does not establish how much pressure remains during use.",
		stableCore: [
			"Static pressure and pressure while water is flowing answer different questions.",
			"A measurement without flow cannot characterize every flowing condition."
		],
		openQuestions: [
			"Was pressure measured with an outlet open or closed?",
			"What flow rate accompanied the pressure reading?"
		],
		whatWouldChangeMinds: ["Compare both measurements at the same location before deciding whether pressure is stable under flow."],
		misconceptions: ["Normal resting pressure does not guarantee the same pressure during use."],
		editorSummary: "Static pressure and pressure while water is flowing answer different questions.",
		population: "Public distribution and building plumbing pressure readings.",
		scope: "Distinguish static pressure from pressure measured during flow.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Pipe conditions, flow rate and demand elsewhere affect flowing pressure.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Pressure and Flow in Water Supply Systems", "U.S. Fire Administration", undefined, "https://www.usfa.dhs.gov/downloads/pdf/publications/Water_Supply_Systems_Volume_II.pdf", "", "Defines static and residual pressure and explains pressure loss during flow.", "technical_reference", "supports", checkedAt),
			researchSource("Fire Hydrant Flow Test", "City of Lawrence, Kansas", undefined, "https://www.lawrenceks.gov/City/MSO/Water/Fire-Hydrant-Flow-Test", "", "Shows why a utility report can record static pressure, residual pressure and flow separately.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-pipe-make-a-bang-when-a-fast-closing-tap-shuts",
		title: "Why can a pipe make a bang when a fast-closing tap shuts?",
		bottomLine: "Moving water has momentum. If it slows suddenly, the change can send a pressure wave through the pipe. The pipe or nearby fittings can vibrate, making a bang often called water hammer.",
		stableCore: [
			"Water hammer is a short pressure change rather than a new steady pressure.",
			"An abrupt change in water movement can send pressure variations along the pipe."
		],
		openQuestions: [
			"Did the noise occur just as water stopped moving?",
			"Are there other sounds suggesting a different source?"
		],
		whatWouldChangeMinds: ["Compare when the sound occurs with when water starts or stops before attributing it to a pressure wave."],
		misconceptions: ["A bang does not establish that ordinary operating pressure is always high."],
		editorSummary: "Water hammer is a short pressure change rather than a new steady pressure.",
		population: "Pressurized pipes with abrupt changes in water flow.",
		scope: "Explain hydraulic transients without giving repair or operating instructions.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Not every plumbing noise is due to water hammer.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Distribution System Pressure, Transients, and Storage", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100NUZO.TXT", "", "Explains how abrupt changes in water velocity produce pressure transients called water hammer.", "technical_reference", "supports", checkedAt),
			researchSource("Pressure and Flow in Water Supply Systems", "U.S. Fire Administration", undefined, "https://www.usfa.dhs.gov/downloads/pdf/publications/Water_Supply_Systems_Volume_II.pdf", "", "Describes pressure changes and the distinction between flowing and static conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-utility-meters-gallon-reading-tell-how-fast-water-is-flowing-right-now",
		title: "Does a utility meter’s gallon reading tell how fast water is flowing right now?",
		bottomLine: "Not by itself. Many displays show the total volume that has passed through since the meter began counting. A flow rate is an amount per unit time. The total can remain high even while no water is moving, and some meters show the current flow separately.",
		stableCore: [
			"Two total readings taken at different times can show average use over the interval.",
			"The units tell you whether the display is a volume or a rate."
		],
		openQuestions: [
			"Does the display use gallons or gallons per minute?",
			"Is the value a register total or a current rate?"
		],
		whatWouldChangeMinds: ["Check the displayed units before comparing the numbers."],
		misconceptions: ["A large cumulative reading does not mean water is currently flowing fast."],
		editorSummary: "Two total readings taken at different times can show average use over the interval.",
		population: "Public water meters with total-volume or current-flow readings.",
		scope: "Distinguish total measured volume from instantaneous flow.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Meter display modes and reading intervals vary.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Reading Your Water Meter", "San Bernardino County Public Works", undefined, "https://specialdistricts.sbcounty.gov/water-sanitation/customer-service/reading-water-meter/", "", "Describes water consumption registers and meter indicators.", "technical_reference", "supports", checkedAt),
			researchSource("Household Leak Detection", "City of Cocoa, Florida", undefined, "https://cocoafl.gov/1129/Household-Leak-Detection", "", "Uses the difference between two register readings to identify water volume passing during an interval.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-continuous-use-alert-from-a-water-meter-prove-there-is-a-leak",
		title: "Does a continuous-use alert from a water meter prove there is a leak?",
		bottomLine: "No. It means the meter recorded flow over a period without detecting enough time with zero use. A leak is one explanation, but an appliance or other planned use can also keep water flowing. The alert does not identify where water went.",
		stableCore: [
			"A meter can show the pattern of water passing through it without identifying the outlet.",
			"Continuous use can occur for reasons other than a leak."
		],
		openQuestions: [
			"What time window and minimum flow does the alert use?",
			"Was any equipment scheduled to run in that period?"
		],
		whatWouldChangeMinds: ["Compare the alert with water-use records before deciding how to investigate it."],
		misconceptions: ["A suspected-leak flag is not a diagnosis of a broken pipe."],
		editorSummary: "A meter can show the pattern of water passing through it without identifying the outlet.",
		population: "Water utilities and households using continuous-flow alerts.",
		scope: "Explain what a meter alert measures.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Very small or intermittent leaks may not trigger the same alert.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Reading Your Water Meter", "San Bernardino County Public Works", undefined, "https://specialdistricts.sbcounty.gov/water-sanitation/customer-service/reading-water-meter/", "", "Defines a suspected-leak alert based on intervals without a zero-flow reading.", "technical_reference", "supports", checkedAt),
			researchSource("Household Leak Detection", "City of Cocoa, Florida", undefined, "https://cocoafl.gov/1129/Household-Leak-Detection", "", "Explains why a meter result must be interpreted in light of equipment and expected use.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-water-utility-hear-some-leaks-in-buried-pipes",
		title: "Can a water utility hear some leaks in buried pipes?",
		bottomLine: "Yes. Escaping water can create vibrations that travel through the pipe or nearby ground. Instruments can pick up some of those sounds without exposing the pipe. A weak or absent sound does not rule out leakage.",
		stableCore: [
			"Pipe material and background noise affect how easily sounds are heard.",
			"A leak is easier to interpret when its sound is distinguishable from background noise."
		],
		openQuestions: [
			"Was the sound checked against other possible noise sources?",
			"Do other observations agree with the suspected leak location?"
		],
		whatWouldChangeMinds: ["Compare acoustic evidence with independent evidence before concluding that a sound identifies a leak."],
		misconceptions: ["Not all leaks are loud enough to detect with acoustic equipment."],
		editorSummary: "Pipe material and background noise affect how easily sounds are heard.",
		population: "Utility leak surveys using acoustic equipment.",
		scope: "Explain why some buried leaks produce a detectable sound.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "The equipment and the pipe environment affect detection limits.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Control and Mitigation of Drinking Water Losses in Distribution Systems", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1009VCZ.TXT", "", "Describes acoustic technologies used to hear leaks in water pipes.", "technical_reference", "supports", checkedAt),
			researchSource("Condition Assessment Technologies for Water Transmission and Distribution Systems", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100E3Y5.TXT", "", "Discusses propagation limits and monitoring technologies for underground pipe assessment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-all-water-that-a-utility-cannot-bill-for-leak-out-of-pipes",
		title: "Does all water that a utility cannot bill for leak out of pipes?",
		bottomLine: "No. Utilities can use water without billing for it, for example for authorized public operations. Under-registration and billing errors can also leave delivered water unaccounted for. Leaking pipes and tanks are physical losses, but they are only one part of non-revenue water.",
		stableCore: [
			"A water audit separates physical loss, apparent loss, and authorized but unbilled use.",
			"Some water is delivered and used even when it is not billed."
		],
		openQuestions: [
			"Which categories make up the reported non-revenue total?",
			"Do the input and customer meter records refer to the same period?"
		],
		whatWouldChangeMinds: ["Compare the separate audit categories instead of treating the headline total as leakage."],
		misconceptions: ["Non-revenue water and physical leakage are not interchangeable."],
		editorSummary: "A water audit separates physical loss, apparent loss, and authorized but unbilled use.",
		population: "Water utility audits that compare system input, consumption and losses.",
		scope: "Explain a common accounting boundary in water reports.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "The quality of the estimates depends on meter accuracy and data completeness.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Water Audits and Water Loss Control for Public Water Systems", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100MEUZ.TXT", "", "Defines non-revenue water and separates physical and apparent losses.", "technical_reference", "supports", checkedAt),
			researchSource("Best Practices to Consider When Evaluating Water Conservation and Efficiency", "U.S. Environmental Protection Agency", undefined, "https://19january2021snapshot.epa.gov/sites/static/files/2016-12/documents/wc_best_practices_to_avoid_supply_expansion_2016_508.pdf", "", "Lists authorized but unbilled use, meter errors and leakage as different components.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-store-treated-water-in-tanks-if-the-system-already-has-pumps",
		title: "Why store treated water in tanks if the system already has pumps?",
		bottomLine: "Demand can rise faster than pumping or treatment output at busy times. Stored water can supply some of the extra flow, and the system can refill tanks when demand is lower. Elevated tanks can also help maintain pressure.",
		stableCore: [
			"A tank can temporarily supply water faster than the rate at which it is being filled.",
			"Storage allows supply and demand to balance over time instead of matching continuously."
		],
		openQuestions: [
			"How large are the normal peaks in demand?",
			"Is the storage on the ground or elevated?"
		],
		whatWouldChangeMinds: ["Compare the demand over time with the system’s production and refill rates."],
		misconceptions: ["The system’s average daily demand does not describe the flow needed at every hour."],
		editorSummary: "A tank can temporarily supply water faster than the rate at which it is being filled.",
		population: "Public distribution systems with pumping and storage.",
		scope: "Explain balancing water supply over periods of changing demand.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "How much a tank can contribute depends on water level and the network design.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Distribution System Pressure, Transients, and Storage", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100NUZO.TXT", "", "Describes elevated storage as a way to support demand peaks and equalize pressures.", "technical_reference", "supports", checkedAt),
			researchSource("Drinking Water and Wastewater Handbook for Local Officials", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=94007ZR8.TXT", "", "Explains why systems store treated water in addition to using pumps.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-water-reach-every-address-in-a-city-after-the-same-amount-of-time",
		title: "Does water reach every address in a city after the same amount of time?",
		bottomLine: "No. Some water travels quickly through busy pipes, while some spends longer in tanks or parts of the network with little flow. Utilities call the elapsed time in the system water age. It can differ between addresses and can change at one address through the day.",
		stableCore: [
			"The route through the system and the rate of turnover both affect travel time.",
			"Changing demand changes how quickly water moves through pipes and tanks."
		],
		openQuestions: [
			"Were the compared estimates made under similar demand?",
			"Did the modeled paths include time spent in storage?"
		],
		whatWouldChangeMinds: ["Compare measurements or modeled travel times for the same period rather than assuming uniform travel."],
		misconceptions: ["Water age is not the age of the pipes that carry it."],
		editorSummary: "The route through the system and the rate of turnover both affect travel time.",
		population: "Public distribution networks with varied water age.",
		scope: "Distinguish time in the system from distance and infrastructure age.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "Real delivery paths can mix water of different ages.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Distribution System Water Age Management", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2022-04/ds-toolbox-fact-sheets_water-age-mgt_final-508_revised.pdf", "", "Explains water age and the role of storage, flow and demand.", "technical_reference", "supports", checkedAt),
			researchSource("EPANET User’s Manual", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=3000349Y.TXT", "", "Describes estimating how water age changes throughout a network.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-flushing-a-water-main-always-clear-out-sediment-from-the-pipe",
		title: "Does flushing a water main always clear out sediment from the pipe?",
		bottomLine: "No. Some forms of flushing mainly replace the water in a pipe. Mobilizing settled material requires enough moving water to dislodge it. Disturbed sediment can temporarily change the water’s appearance, but its appearance alone does not say what is in it.",
		stableCore: [
			"Exchanging the water and removing deposits are distinct objectives.",
			"Not all methods that exchange water will remove material from the pipe wall."
		],
		openQuestions: [
			"Was the work intended to exchange water or remove deposits?",
			"Did the utility identify the cause of any discoloration?"
		],
		whatWouldChangeMinds: ["Use utility reports to distinguish the purpose and result of a flush rather than inferring it from color alone."],
		misconceptions: ["Water moving out of a main does not prove that all deposits were removed."],
		editorSummary: "Exchanging the water and removing deposits are distinct objectives.",
		population: "Routine public water-main flushing.",
		scope: "Explain why flushing can have different physical effects without giving an operating procedure.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "The result depends on the type of deposits and the way flow moved through the pipes.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Protecting Water Quality Through Distribution System Flushing", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2022-04/ds-toolbox-fact-sheets_flushing_final-508.pdf", "", "Distinguishes bulk water exchange from removing sediment or scale.", "technical_reference", "supports", checkedAt),
			researchSource("Residential Flushing Procedure Handout", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2023-05/epa-handout-residential-flushing-procedure-ohmp-thermal-ca-english.pdf", "", "Describes how disturbing sediment can change the visible appearance of water.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-water-service-line-the-same-thing-as-a-water-main",
		title: "Is a water service line the same thing as a water main?",
		bottomLine: "No. A distribution main supplies multiple connections. A service line connects the main to an individual property or customer. Local utilities may use different names for portions of that connection, especially on either side of the meter.",
		stableCore: [
			"A main is shared infrastructure, while a service connection is a branch of the system.",
			"A service line connects individual premises to the shared distribution network."
		],
		openQuestions: [
			"Is the document describing the shared pipe or the branch to a customer?",
			"Does the utility define the part before and after the meter differently?"
		],
		whatWouldChangeMinds: ["Use the utility’s diagram and definitions to identify which pipe a report refers to."],
		misconceptions: ["Calling a pipe a service line does not by itself say who owns or maintains it."],
		editorSummary: "A main is shared infrastructure, while a service connection is a branch of the system.",
		population: "Public water systems with mains and individual service connections.",
		scope: "Distinguish pipe function from local ownership or obligations.",
		excludedEvidence: ["Exclude diagnosing an individual property or prescribing operation of a water system."],
		uncertainty: "The exact boundary and terminology can differ by utility.",
		searchDatabases: ["Public U.S. EPA distribution system references, utility reporting guidance and introductory physics materials"],
		sources: [
			researchSource("Water Infrastructure Program Implementation Manual: Drinking Water Terms", "North Carolina Department of Environmental Quality", 2025, "https://www.deq.nc.gov/water-infrastructure/2025-cdbg-i-program-manual/open", "", "Distinguishes transmission, distribution and individual connection terms.", "technical_reference", "supports", checkedAt),
			researchSource("Utilities Rules and Standards of Service: Definitions", "City of Bloomington Utilities", 2025, "https://bloomington.in.gov/sites/default/files/2025-05/20250505%20CBU%20Rules%20Regulations%20and%20Standards%20of%20Service%20%28approved%2005-05-2025%29%20%282%29.pdf", "", "Defines service lines relative to the main and distinguishes their customer and utility portions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
