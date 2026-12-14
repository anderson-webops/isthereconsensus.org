import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:34:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function portEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["U.S. port performance and commerce statistics, maritime terminology and UN freight measurement guidance"],
		excludedEvidence: ["Exclude vessel navigation and loading recommendations and throughput comparisons with mismatched coverage."]
	}, checkedAt);
}

export const portFreightClaims = [
	portEntry({
		slug: "does-one-teu-mean-one-shipping-container",
		title: "Does one TEU mean one shipping container?",
		bottomLine: "Only if the box is a standard 20-footer. A twenty-foot equivalent unit, or TEU, expresses container size in 20-foot units. One 40-foot container counts as two TEU. A report of 100 TEU therefore cannot tell you the exact number of physical containers without the size mix.",
		stableCore: ["TEU measures standardized container size rather than box count.", "A forty-foot equivalent unit equals two TEU."],
		openQuestions: ["Is the report counting physical containers, lifts or TEU?", "What share of the boxes is 20 feet, 40 feet or another size?"],
		whatWouldChangeMinds: ["Reconstruct container counts from sizes rather than reading the TEU total as a box count."],
		misconceptions: ["Two TEU can refer to just one physical box."],
		editorSummary: "TEU measures standardized container size rather than box count.",
		population: "Container vessel and port statistics stated in TEU.",
		scope: "Distinguish equivalent units from physical boxes.",
		uncertainty: "Unusual sizes can use conventions that depend on the reporting series.",
		sources: [
			reference("Port Performance Freight Statistics Program Annual Report", "Bureau of Transportation Statistics", "https://www.bts.gov/sites/bts.dot.gov/files/2024-01/2024%20Port%20Performance%20Annual%20Report.pdf", "Defines common container and cargo measures and compares rankings across cargo types."),
			reference("Port Performance Freight Statistics Program Technical Documentation", "Bureau of Transportation Statistics", "https://www.bts.gov/PPFS-Tech-Docs", "Documents container totals, vessel call definitions and methods for berth dwell.")
		]
	}),
	portEntry({
		slug: "are-empty-shipping-containers-counted-in-port-throughput",
		title: "Are empty shipping containers counted in port throughput?",
		bottomLine: "They can be. An empty 40-foot box takes the same two TEU of space as a loaded one and still has to be handled. Port reports often publish both, while some rankings or tables use loaded containers only. Total TEU can rise because more empty boxes are being repositioned.",
		stableCore: ["TEU does not encode whether a box has cargo inside.", "A loaded-only series answers a different question from all container moves."],
		openQuestions: ["Does the table include loaded and empty moves?", "Does the series separate inbound and outbound boxes?"],
		whatWouldChangeMinds: ["Compare both statuses before attributing throughput growth to more cargo shipments."],
		misconceptions: ["More TEU does not necessarily mean more tons of goods."],
		editorSummary: "TEU does not encode whether a box has cargo inside.",
		population: "U.S. container-port throughput series by load status.",
		scope: "Explain when empty boxes appear in the reported counts.",
		uncertainty: "Reporting conventions can differ between rankings and individual port profiles.",
		sources: [
			reference("Port Performance Freight Statistics Program Technical Documentation", "Bureau of Transportation Statistics", "https://www.bts.gov/PPFS-Tech-Docs", "Documents container totals, vessel call definitions and methods for berth dwell."),
			reference("Port Performance Freight Statistics Program", "Bureau of Transportation Statistics", "https://www.bts.gov/ports", "Provides rankings, full and empty TEU breakdowns and vessel call indicators.")
		]
	}),
	portEntry({
		slug: "can-a-transshipment-container-be-counted-twice-at-one-port",
		title: "Can a transshipment container be counted twice at one port?",
		bottomLine: "Yes, in counts of berth handling that count an unloading and a later loading as separate moves. A container transferred from one ship to another can generate both moves at a single port without going to a local consignee. Some traffic series count the transit cargo differently, so the definition matters.",
		stableCore: ["Transshipment is a transfer between vessels during the journey.", "Handling activity is different from a count of distinct containers or local shipments."],
		openQuestions: ["Does the series count berth movements or traffic once per shipment?", "Does the port separate transshipment from local import and export activity?"],
		whatWouldChangeMinds: ["Check how the report treats the incoming and outgoing legs of the same transfer."],
		misconceptions: ["Two handling records need not mean two boxes were shipped."],
		editorSummary: "Transshipment is a transfer between vessels during the journey.",
		population: "Ports with vessel-to-vessel transshipment.",
		scope: "Distinguish throughput by handling event from uniquely moved cargo.",
		uncertainty: "Direct transfers and exchanges through a terminal may be treated differently.",
		sources: [
			reference("Manual on a Uniform System of Port Statistics and Performance Indicators", "United Nations Conference on Trade and Development", "https://unctad.org/system/files/official-document/shipd185rev2_en.pdf#page=85", "Shows how berth throughput and port traffic can count transshipment differently."),
			reference("Measures of Throughput and Capacity", "Bureau of Transportation Statistics", "https://www.bts.gov/archive/publications/port_performance_freight_statistics_annual_report/2016/ch3", "Distinguishes cargo handled and maximum throughput and discusses loaded and empty equipment.")
		]
	}),
	portEntry({
		slug: "can-the-largest-container-port-be-smaller-by-cargo-weight",
		title: "Can the largest container port rank lower by cargo weight?",
		bottomLine: "Yes. A container ranking counts standardized container space. A tonnage ranking counts cargo weight and includes products such as oil or grain moved outside containers. A port that handles large volumes of liquid or dry bulk can rank high by weight even if it handles relatively few containers.",
		stableCore: ["Container, total tonnage and dry-bulk rankings use different measures.", "The commodity mix influences the ranking by weight."],
		openQuestions: ["Is the comparison for containerized cargo or all cargo?", "Do the rankings use the same port boundaries and period?"],
		whatWouldChangeMinds: ["Compare rankings using consistent geography while retaining the original units."],
		misconceptions: ["The top port by TEU does not have to move the most cargo by weight."],
		editorSummary: "Container, total tonnage and dry-bulk rankings use different measures.",
		population: "BTS port performance and waterborne cargo tables.",
		scope: "Compare different definitions of a large port.",
		uncertainty: "Changes in cargo composition can shift rankings without any change in the number of facilities.",
		sources: [
			reference("Port Performance Freight Statistics Program", "Bureau of Transportation Statistics", "https://www.bts.gov/ports", "Provides rankings, full and empty TEU breakdowns and vessel call indicators."),
			reference("Port Performance Freight Statistics Program Annual Report", "Bureau of Transportation Statistics", "https://www.bts.gov/sites/bts.dot.gov/files/2024-01/2024%20Port%20Performance%20Annual%20Report.pdf", "Defines common container and cargo measures and compares rankings across cargo types.")
		]
	}),
	portEntry({
		slug: "does-a-ships-gross-tonnage-tell-you-what-it-weighs",
		title: "Does a ship’s gross tonnage tell you what it weighs?",
		bottomLine: "No. Gross tonnage is a calculated measure based on the enclosed volume of the ship. A ship's displacement instead reflects the weight of the ship in its current condition. Two vessels can have similar gross tonnage without weighing the same or carrying the same cargo.",
		stableCore: ["Gross tonnage is a volume-based index rather than a mass measure.", "Displacement depends on the ship and everything aboard at the time measured."],
		openQuestions: ["Is the specification labeled GT, displacement or deadweight?", "Does the comparison use the same tonnage convention?"],
		whatWouldChangeMinds: ["Check the vessel's tonnage and displacement fields separately."],
		misconceptions: ["A gross-tonnage number does not mean the ship weighs that many tons."],
		editorSummary: "Gross tonnage is a volume-based index rather than a mass measure.",
		population: "Vessels described under the IMO tonnage convention.",
		scope: "Distinguish gross tonnage from displacement and carrying capacity.",
		uncertainty: "Historical gross register tonnage and current gross tonnage are different measures.",
		sources: [
			reference("International Convention on Tonnage Measurement of Ships", "International Maritime Organization", "https://www.imo.org/en/about/conventions/page/international-convention-on-tonnage-measurement-of-ships.aspx", "Defines gross tonnage as a function of enclosed vessel volume."),
			reference("Port Performance Freight Statistics Glossary", "Bureau of Transportation Statistics", "https://www.bts.gov/sites/bts.dot.gov/files/docs/browse-statistical-products-and-data/port-performance/217681/ppfsp-glossary.pdf", "Defines deadweight, draft, dry bulk, breakbulk and other port statistics terms.")
		]
	}),
	portEntry({
		slug: "does-deadweight-tonnage-show-how-much-cargo-is-on-a-ship",
		title: "Does deadweight tonnage show how much cargo is on a ship?",
		bottomLine: "No. A ship's rated deadweight measures how much weight it can carry above the weight of the ship itself at a specified load condition. That allowance includes items such as fuel and water as well as cargo. The actual cargo on a trip can therefore be less than the rated deadweight.",
		stableCore: ["Rated deadweight is based on a reference load condition.", "Cargo is one part of the weight carried above the empty ship's own weight."],
		openQuestions: ["Is the given number rated deadweight or a quantity from the current voyage?", "How much of the carrying allowance is used for noncargo loads?"],
		whatWouldChangeMinds: ["Compare voyage cargo records with the vessel's deadweight basis."],
		misconceptions: ["A ship with 50,000 tonnes of deadweight is not necessarily carrying 50,000 tonnes of goods."],
		editorSummary: "Rated deadweight is based on a reference load condition.",
		population: "Commercial vessel capacity and loading statistics.",
		scope: "Rated carrying allowance versus actual cargo payload.",
		uncertainty: "Cargo type, vessel configuration and operating conditions can limit payload for a trip.",
		sources: [
			reference("Port Performance Freight Statistics Glossary", "Bureau of Transportation Statistics", "https://www.bts.gov/sites/bts.dot.gov/files/docs/browse-statistical-products-and-data/port-performance/217681/ppfsp-glossary.pdf", "Defines deadweight, draft, dry bulk, breakbulk and other port statistics terms."),
			reference("Guidelines on Ship Energy Efficiency: Definitions", "International Maritime Organization", "https://gmn.imo.org/wp-content/uploads/2019/02/PP1-Guidelines-printed-version.pdf#page=72", "Defines deadweight using displacement, lightweight, a reference draft and water density.")
		]
	}),
	portEntry({
		slug: "why-can-the-same-ship-have-a-different-draft-on-two-visits",
		title: "Why can the same ship have a different draft on two visits?",
		bottomLine: "Draft is how far the vessel reaches down below the water surface. Loading cargo, ballast or fuel can make the ship sit lower. Water density also matters: the same weight generally makes a ship sit a little deeper in fresh water than in salt water. A ship's listed design draft is not always its arrival draft.",
		stableCore: ["Draft depends on how the vessel is loaded and on the surrounding water.", "Vessel draft is different from the depth of a berth or waterway."],
		openQuestions: ["Is the record for loaded draft, light draft or actual observed draft?", "Were loading and water density comparable on the two visits?"],
		whatWouldChangeMinds: ["Compare recorded draft with the loading state and water conditions for each visit."],
		misconceptions: ["The manufacturer's draft specification does not establish the actual position of the hull on every trip."],
		editorSummary: "Draft depends on how the vessel is loaded and on the surrounding water.",
		population: "Vessel draft measurements for commercial ships.",
		scope: "Explain why draft varies between visits.",
		uncertainty: "Fore and aft depth can differ, and reported draft conventions can vary.",
		sources: [
			reference("Port Performance Freight Statistics Glossary", "Bureau of Transportation Statistics", "https://www.bts.gov/sites/bts.dot.gov/files/docs/browse-statistical-products-and-data/port-performance/217681/ppfsp-glossary.pdf", "Defines deadweight, draft, dry bulk, breakbulk and other port statistics terms."),
			reference("Guidelines on Ship Energy Efficiency: Definitions", "International Maritime Organization", "https://gmn.imo.org/wp-content/uploads/2019/02/PP1-Guidelines-printed-version.pdf#page=72", "Defines deadweight using displacement, lightweight, a reference draft and water density.")
		]
	}),
	portEntry({
		slug: "do-port-calls-count-distinct-ships",
		title: "Do port calls count distinct ships?",
		bottomLine: "No. Port calls are recorded visits or qualifying berth events. A ship that regularly returns to the same port can generate several calls during a year. A call dataset can also include only certain vessel types or traffic categories, so it is not necessarily a count of every arrival.",
		stableCore: ["A call count counts events rather than unique vessel identities.", "Some series observe calls only within specified berth or terminal boundaries."],
		openQuestions: ["Which events, vessel types and terminals are eligible?", "Can repeated calls be linked to the same vessel?"],
		whatWouldChangeMinds: ["Deduplicate qualifying events by vessel identifier if the comparison requires distinct ships."],
		misconceptions: ["A large number of calls does not mean the same number of ships served the port."],
		editorSummary: "A call count counts events rather than unique vessel identities.",
		population: "Published port call counts for commercial vessels.",
		scope: "Distinguish calls from distinct vessels.",
		uncertainty: "Stationary stops, terminal moves and route restrictions can affect the chosen definition.",
		sources: [
			reference("Port Performance Freight Statistics Program Technical Documentation", "Bureau of Transportation Statistics", "https://www.bts.gov/PPFS-Tech-Docs", "Documents container totals, vessel call definitions and methods for berth dwell."),
			reference("Port Performance Freight Statistics Program", "Bureau of Transportation Statistics", "https://www.bts.gov/ports", "Provides rankings, full and empty TEU breakdowns and vessel call indicators.")
		]
	}),
	portEntry({
		slug: "does-vessel-dwell-time-show-how-long-a-container-waits-at-the-port",
		title: "Does vessel dwell time show how long a container waits at the port?",
		bottomLine: "No. Vessel dwell describes the time the ship spends in a defined port area, often at berth. A container can remain in the terminal after that ship leaves, or wait there before an outbound vessel arrives. Container dwell uses the box's own time in the terminal rather than the ship's stay.",
		stableCore: ["Ship time and container time begin and end at different events.", "Vessel dwell can omit time at anchor outside the specified berth area."],
		openQuestions: ["Does the figure include anchorage, only berth time, or a different period?", "Are container times measured from discharge to pickup or from arrival in the yard to loading?"],
		whatWouldChangeMinds: ["Compare matched ship and container records rather than using one dwell series for both."],
		misconceptions: ["A ship departing quickly does not mean every container was picked up quickly."],
		editorSummary: "Ship time and container time begin and end at different events.",
		population: "Vessel berth and container terminal dwell measurements.",
		scope: "Separate vehicle dwell from cargo dwell.",
		uncertainty: "Public reports may cover vessel movement more consistently than time for each cargo box.",
		sources: [
			reference("Port Performance Freight Statistics Program Technical Documentation", "Bureau of Transportation Statistics", "https://www.bts.gov/PPFS-Tech-Docs", "Documents container totals, vessel call definitions and methods for berth dwell."),
			reference("Port Performance Metrics: Industry Working Group Letter", "Bureau of Transportation Statistics", "https://www.bts.gov/content/multi-association-letter-port-performance-metrics-department-transportation", "Explains container yard dwell as a measurement distinct from ship activity.")
		]
	}),
	portEntry({
		slug: "does-last-years-port-throughput-show-the-ports-maximum-capacity",
		title: "Does last year’s port throughput show the port’s maximum capacity?",
		bottomLine: "No. Throughput records what the port actually handled. Capacity estimates how much it could handle within a stated period and set of conditions. A port can move less cargo because demand was low, or because equipment, staffing, yard space or inland connections limited handling.",
		stableCore: ["Observed activity is affected by demand as well as operating constraints.", "Capacity is conditional on assumptions about the port and its supporting network."],
		openQuestions: ["Do the throughput and capacity totals use the same terminal boundaries and units?", "Is capacity a design estimate, an operating estimate or a peak observed rate?"],
		whatWouldChangeMinds: ["Compare the throughput series with a capacity estimate that states its assumptions."],
		misconceptions: ["A record throughput level is not necessarily the maximum a port could handle."],
		editorSummary: "Observed activity is affected by demand as well as operating constraints.",
		population: "Port throughput and capacity measures for freight terminals.",
		scope: "Distinguish realized volume from a potential operating limit.",
		uncertainty: "Bottlenecks and operating hours can shift a capacity estimate during the year.",
		sources: [
			reference("Measures of Throughput and Capacity", "Bureau of Transportation Statistics", "https://www.bts.gov/archive/publications/port_performance_freight_statistics_annual_report/2016/ch3", "Distinguishes cargo handled and maximum throughput and discusses loaded and empty equipment."),
			reference("Maritime Port Capacity", "United Nations Conference on Trade and Development", "https://sft-framework.unctad.org/key-performance-indicator/maritime-port-capacity-teuyear", "Defines capacity as maximum throughput over a given period.")
		]
	}),
	portEntry({
		slug: "what-is-the-difference-between-waterborne-tons-and-ton-miles",
		title: "What is the difference between waterborne tons and ton-miles?",
		bottomLine: "Tons measure the weight moved. Ton-miles multiply that weight by the distance it travels. Moving 100 short tons 50 miles produces 5,000 short-ton miles; moving the same cargo 100 miles produces twice that many. The cargo weight stays the same.",
		stableCore: ["Ton-miles combine weight and distance for each movement.", "Equal cargo weights can generate different amounts of transport activity."],
		openQuestions: ["Does the table use short tons, metric tonnes or long tons?", "Is the distance measured along the route traveled?"],
		whatWouldChangeMinds: ["Multiply each matched cargo weight by its reported distance and add the results."],
		misconceptions: ["More ton-miles does not necessarily mean more weight was shipped."],
		editorSummary: "Ton-miles combine weight and distance for each movement.",
		population: "U.S. domestic waterborne commerce measures.",
		scope: "Weight moved versus weight multiplied by miles moved.",
		uncertainty: "Different distance conventions can affect comparisons across modes or agencies.",
		sources: [
			reference("Waterborne Commerce Data and Ton-Mile Conventions", "U.S. Army Corps of Engineers", "https://www.publications.usace.army.mil/Portals/76/Publications/EngineerPamphlets/EP_1130-2-520.pdf#page=83", "Explains computing domestic ton-miles from tons and miles moved on water."),
			reference("Geographic Distribution of U.S. Waterborne Activities in 2023", "U.S. Army Corps of Engineers", "https://publibrary.sec.usace.army.mil/api/download?filename=FactCard2023.pdf&id=0aab3c03-f568-4c93-a08c-1e681954fa84&preview=true&token=#page=3", "Reports domestic tonnage and ton-miles as separate transport measures.")
		]
	}),
	portEntry({
		slug: "why-can-a-harbor-and-its-port-authority-report-different-cargo-totals",
		title: "Why can a harbor and its port authority report different cargo totals?",
		bottomLine: "They may be counting different terminals. A geographic harbor can contain public and private facilities, more than one administrative port, or both. A port authority's total may cover only the facilities it reports for, while a harbor or statistical area can cover a wider or differently drawn boundary.",
		stableCore: ["Harbor, port authority and port statistical area are not interchangeable boundaries.", "Cargo totals depend on the facilities included in the series."],
		openQuestions: ["Which terminals and years does each number include?", "Are the cargo definitions and units also the same?"],
		whatWouldChangeMinds: ["Map both boundaries and compare tonnage for the same set of terminals."],
		misconceptions: ["Different totals do not automatically mean one agency miscounted."],
		editorSummary: "Harbor, port authority and port statistical area are not interchangeable boundaries.",
		population: "Port authorities and geographic port reporting areas in U.S. cargo statistics.",
		scope: "Explain boundary differences among seemingly similar port totals.",
		uncertainty: "Reporting boundaries may include multiple nearby ports or omit some terminals.",
		sources: [
			reference("Definition of Ports and Methods Used to Identify the Top 25 Ports", "Bureau of Transportation Statistics", "https://www.bts.gov/archive/publications/port_performance_freight_statistics_annual_report/2016/ch2", "Explains how port, harbor and project area boundaries differ."),
			reference("Waterborne Commerce Navigation Infrastructure", "U.S. Army Corps of Engineers", "https://www.iwr.usace.army.mil/About/Technical-Centers/WCSC-Waterborne-Commerce-Statistics-Center/WCSC-Navigation-Infrastructure/", "Documents GIS boundaries and port statistical areas used in commodity reporting.")
		]
	}),
	portEntry({
		slug: "is-breakbulk-cargo-the-same-as-dry-bulk",
		title: "Is breakbulk cargo the same as dry bulk?",
		bottomLine: "No. Dry bulk is loose material such as grain loaded without individual packages. Breakbulk is non-containerized freight handled as separate units, such as crated equipment or bundles of steel. Both can be carried without standard containers, but the handling and statistical categories differ.",
		stableCore: ["Dry bulk is measured as loose commodity flow.", "Breakbulk cargo is handled as separate pieces, bundles or packages."],
		openQuestions: ["Was the cargo loose, in a container or handled as discrete packages?", "Does the source classify cargo by the movement or by vessel type?"],
		whatWouldChangeMinds: ["Check the commodity and handling categories before comparing tonnage by cargo class."],
		misconceptions: ["Non-containerized cargo is not all one category."],
		editorSummary: "Dry bulk is measured as loose commodity flow.",
		population: "Waterborne freight classified by cargo handling type.",
		scope: "Distinguish two forms of non-containerized cargo.",
		uncertainty: "Some tables combine breakbulk with other general cargo categories.",
		sources: [
			reference("Port Performance Freight Statistics Glossary", "Bureau of Transportation Statistics", "https://www.bts.gov/sites/bts.dot.gov/files/docs/browse-statistical-products-and-data/port-performance/217681/ppfsp-glossary.pdf", "Defines deadweight, draft, dry bulk, breakbulk and other port statistics terms."),
			reference("Maritime Security Program: Vessel Type Glossary", "U.S. Maritime Administration", "https://www.maritime.dot.gov/sites/marad.dot.gov/files/docs/resources/3776/msprevisedfinalreporttransmitted07-24-09.pdf#page=12", "Distinguishes breakbulk from other vessel types and gives examples of separately handled cargo.")
		]
	})
];
