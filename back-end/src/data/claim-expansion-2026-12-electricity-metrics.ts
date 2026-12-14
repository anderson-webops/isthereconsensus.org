import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:34:01.000Z";
const topicSlug = "energy-and-infrastructure";

export const electricityMetricsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "is-a-power-plants-capacity-factor-the-same-as-its-efficiency",
		title: "Is a power plant's capacity factor the same as its efficiency?",
		bottomLine: "No. Capacity factor compares how much electricity a plant generated with what it would have produced at its reference power rating for the entire period. Efficiency compares electricity output with the energy it took to produce it.",
		stableCore: [
			"A 100-megawatt plant that averages 50 megawatts across a month has a 50% capacity factor for that month, using that rating.",
			"Low output can result from planned downtime, demand, fuel limits or a variable energy source. That does not reveal how efficiently the plant converts energy when running."
		],
		openQuestions: [
			"What power rating and period were used?",
			"Is the efficiency comparison based on net electricity delivered or gross generator output?"
		],
		whatWouldChangeMinds: ["Compare actual generation with rated output over the same period, and separately compare useful output with energy input."],
		misconceptions: ["A 50% capacity factor does not mean half the plant's fuel energy was wasted."],
		editorSummary: "Capacity factor compares actual energy with a rated maximum; efficiency compares output with input.",
		population: "Electricity generators with a rated output and a measured production period.",
		scope: "Explain how two commonly reported percentages answer different questions.",
		excludedEvidence: ["Exclude comparing efficiencies across technologies that define their energy inputs differently."],
		uncertainty: "Capacity ratings can vary by season and measurement convention.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("What is the difference between electric generation capacity and electricity generation?", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/tools/faqs/faq.php?id=101", "", "Defines capacity factor using generation and a reference capacity over time.", "technical_reference", "supports", checkedAt),
			researchSource("What is the efficiency of different types of power plants?", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/tools/faqs/faq.php?id=107", "", "Explains heat rate and the energy conversion efficiency of fuel-based plants.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-capacity-credit-different-from-a-power-plants-rated-capacity",
		title: "Why is capacity credit different from a power plant's rated capacity?",
		bottomLine: "Rated capacity describes how much power a resource can supply under specified conditions. Capacity credit estimates how much that resource helps a particular grid meet demand when supply is at risk of falling short.",
		stableCore: [
			"A resource that produces often can still contribute less when its output is low during tight hours.",
			"A battery's contribution depends on its discharge duration and whether it can recharge between periods of need. The rest of the grid also affects the resource's value."
		],
		openQuestions: [
			"What reliability target and risk periods were used?",
			"What assumptions were made about weather, other resources and available transmission?"
		],
		whatWouldChangeMinds: ["Compare system reliability simulations with and without the resource under the same assumptions."],
		misconceptions: ["Average output does not directly give a resource's contribution during shortage-risk hours."],
		editorSummary: "Capacity credit depends on the timing of supply and the needs of the system, not just the equipment rating.",
		population: "Generators and storage assessed for electricity resource adequacy.",
		scope: "Distinguish capacity rating, output over time and contribution to avoiding shortfalls.",
		excludedEvidence: ["Exclude credit values for any named project or market."],
		uncertainty: "Capacity credit changes with the grid's resource mix, assumptions and calculation method.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("Probabilistic Resource Adequacy Suite (PRAS) v0.6 Model Documentation", "National Renewable Energy Laboratory", 2021, "https://www.nrel.gov/docs/fy21osti/79698.pdf", "", "Describes capacity-credit methods that measure changes in resource adequacy when resources are added or removed.", "technical_reference", "supports", checkedAt),
			researchSource("Comparing Capacity Credit Calculations for Wind: A Case Study in Texas", "National Renewable Energy Laboratory", 2021, "https://www.nrel.gov/docs/fy21osti/80486.pdf", "", "Shows why wind capacity credit depends on its relationship to when the grid needs supply.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-four-hours-of-grid-battery-storage-mean",
		title: "What does four hours of grid battery storage mean?",
		bottomLine: "It usually means that, when charged, the battery can discharge at its rated power for four hours under its rating conditions. A 10-megawatt battery with 40 megawatt-hours of usable energy has a four-hour rating.",
		stableCore: [
			"Megawatts measure how fast electricity can be delivered. Megawatt-hours measure how much can be delivered in total.",
			"The same usable energy could last longer at lower power. The four-hour rating does not tell you how long the battery takes to charge."
		],
		openQuestions: [
			"Does the quoted energy figure describe usable or gross storage?",
			"How much charge is available at the start of the event?"
		],
		whatWouldChangeMinds: ["Check the discharge power and usable energy on the same measurement basis and compare them with the expected demand over time."],
		misconceptions: ["Two batteries with the same megawatt rating can have very different durations."],
		editorSummary: "Storage duration links discharge power to usable energy.",
		population: "Grid-scale batteries rated for power and usable energy.",
		scope: "Explain the common duration rating with a numerical example.",
		excludedEvidence: ["Exclude instructions for operating a storage system or guarantees about backup during an outage."],
		uncertainty: "Degradation, operating constraints and initial charge can change available duration.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("Battery Storage in the United States: An Update on Market Trends", "U.S. Energy Information Administration", 2021, "https://www.eia.gov/analysis/studies/electricity/batterystorage/pdf/battery_storage_2021.pdf", "", "Defines power capacity, energy capacity and discharge duration separately.", "technical_reference", "supports", checkedAt),
			researchSource("Grid-Scale Battery Storage: Frequently Asked Questions", "National Renewable Energy Laboratory", 2019, "https://www.nrel.gov/docs/fy19osti/74426.pdf", "", "Gives a worked example using one megawatt and four megawatt-hours of usable energy.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-wholesale-electricity-prices-go-below-zero",
		title: "Why can wholesale electricity prices go below zero?",
		bottomLine: "Sometimes more electricity is available than local demand and transmission can absorb, and some generators would rather keep running than cut output. A negative wholesale price means the market pays buyers for that marginal electricity during that interval.",
		stableCore: [
			"Stopping or restarting some plants can be costly or slow. Other generators can have incentives that make continued production worthwhile despite a negative energy price.",
			"A negative wholesale price at one point and time does not mean a household is paid to use electricity. Retail bills follow their own rates and include other costs."
		],
		openQuestions: [
			"What market, place and interval does the quoted price describe?",
			"What supply, demand and transmission conditions were present in that interval?"
		],
		whatWouldChangeMinds: ["Compare the market price with the grid operator's dispatch and congestion data, and check the retail rate separately."],
		misconceptions: ["Negative wholesale prices do not make electricity delivery free or mean total production costs are negative."],
		editorSummary: "Negative prices can occur when short-run supply is hard to reduce and demand or export capacity is limited.",
		population: "Short-term wholesale electricity markets and their distinction from household retail rates.",
		scope: "Explain negative clearing prices without projecting their frequency or effects for a customer.",
		excludedEvidence: ["Exclude trading advice and specific retailer or generator contract terms."],
		uncertainty: "Market design, transmission conditions and resource incentives influence how and where prices turn negative.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("Negative Prices in Wholesale Electricity Markets Indicate Supply Inflexibilities", "U.S. Energy Information Administration", 2012, "https://www.eia.gov/todayinenergy/detail.php?id=5110", "", "Explains why generators sometimes keep producing during weak demand and why settlements can be negative.", "technical_reference", "supports", checkedAt),
			researchSource("Electricity Explained: Prices and Factors Affecting Prices", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/energyexplained/electricity/prices-and-factors-affecting-prices.php", "", "Explains why retail prices need not track short-term wholesale changes and include delivery costs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-lowest-levelized-electricity-cost-identify-the-cheapest-grid",
		title: "Does the lowest levelized electricity cost identify the cheapest grid?",
		bottomLine: "No. Levelized cost estimates a project's cost per unit of electricity over its life. The cheapest mix for a grid also depends on when and where that electricity is available and what other resources are needed to keep supply reliable.",
		stableCore: [
			"Levelized cost typically spreads construction, financing, operating and fuel costs over expected electricity production, with costs and output discounted consistently.",
			"Two projects with similar average costs can provide different value if one produces when electricity is abundant and the other when supply is tight."
		],
		openQuestions: [
			"Are the estimates using the same financing assumptions, lifetimes and scope of project costs?",
			"What would each resource replace, and what support would it need in the proposed grid?"
		],
		whatWouldChangeMinds: ["Compare portfolios under the same demand, transmission and reliability assumptions in addition to checking project costs."],
		misconceptions: ["A low average cost per kilowatt-hour does not alone establish what it costs to meet demand every hour."],
		editorSummary: "Levelized cost compares project economics; a grid-wide comparison must also account for the services the projects provide.",
		population: "Levelized costs for new electricity generation projects.",
		scope: "Explain why project average cost alone does not rank reliable grid portfolios.",
		excludedEvidence: ["Exclude purchase, investment and retail rate recommendations."],
		uncertainty: "Results depend on location, financing, operating patterns and grid-model assumptions.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("Power Plants' Costs and Value to the Grid Are Not Easily Reflected Using Simple Metrics", "U.S. Energy Information Administration", 2017, "https://www.eia.gov/todayinenergy/detail.php?id=31052", "", "Explains the limits of comparing average cost when technologies produce at different times or supply different services.", "technical_reference", "supports", checkedAt),
			researchSource("Levelized Costs of New Generation Resources in the Annual Energy Outlook 2026", "U.S. Energy Information Administration", 2026, "https://www.eia.gov/outlooks/aeo/electricity_generation/", "", "Defines levelized cost and levelized avoided cost separately in EIA comparisons.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-wholesale-electricity-cost-more-in-one-part-of-a-grid",
		title: "Why can wholesale electricity cost more in one part of a grid?",
		bottomLine: "Power lines can carry only so much. If a line is already at its limit, serving extra demand on one side may require using a more expensive generator there. Market prices can then differ by location even within one grid.",
		stableCore: [
			"In markets that use locational marginal prices, the price reflects the cost of serving an additional unit of demand at that location under current constraints.",
			"Prices can reflect energy losses as well as congestion. Both the location and time interval matter."
		],
		openQuestions: [
			"What locations and time intervals do the two prices represent?",
			"Did the market identify congestion or losses as the main source of the difference?"
		],
		whatWouldChangeMinds: ["Compare the operator's energy, congestion and loss price components for the two locations and interval."],
		misconceptions: ["An interconnected region need not have one wholesale price everywhere."],
		editorSummary: "Transmission constraints and losses can make an additional unit of electricity cost different amounts at different locations.",
		population: "Organized wholesale electricity markets that use locational marginal pricing.",
		scope: "Explain the basic reason for differences across locations.",
		excludedEvidence: ["Exclude trading strategies and claims about retail bills or specific transmission assets."],
		uncertainty: "Price formation and the treatment of constraints vary across markets.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("Energy Markets", "Federal Energy Regulatory Commission", undefined, "https://www.ferc.gov/understanding-energy-markets", "", "Defines the energy, congestion and loss elements of locational marginal prices.", "technical_reference", "supports", checkedAt),
			researchSource("Energy Primer: A Handbook of Energy Market Basics", "Federal Energy Regulatory Commission", 2024, "https://www.ferc.gov/sites/default/files/2024-01/24_Energy-Markets-Primer_0117_DIGITAL_0.pdf", "", "Illustrates why dispatching different generators across a transmission constraint can cause prices to diverge.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-is-an-electricity-demand-charge-different-from-an-energy-charge",
		title: "How is an electricity demand charge different from an energy charge?",
		bottomLine: "An energy charge depends on how much electricity you use, in kilowatt-hours. A demand charge depends on how fast you use it during a measured period, in kilowatts. Two sites can use the same monthly energy and have different demand charges.",
		stableCore: [
			"Many commercial tariffs base a demand charge on the highest average power over a specified interval during the billing period.",
			"An energy price can also vary by time of day. That still differs from a demand charge because it is applied to kilowatt-hours."
		],
		openQuestions: [
			"Does the tariff use the site's own peak or demand during a system peak?",
			"What interval length or hours count toward billing demand?"
		],
		whatWouldChangeMinds: ["Read the tariff's definitions and compare interval power data with total metered energy on the bill."],
		misconceptions: ["A peak-use energy rate and a demand charge are not the same charge."],
		editorSummary: "Energy charges price the amount used; demand charges price a measured rate of use.",
		population: "Electricity bills with separately defined energy and demand charges.",
		scope: "Explain the units and the difference between time-of-use energy pricing and a demand charge.",
		excludedEvidence: ["Exclude tariff advice for an individual account."],
		uncertainty: "Exact demand calculations vary by tariff and customer class.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("Evaluating Your Utility Rate Options", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/femp/evaluating-your-utility-rate-options", "", "Distinguishes fixed, kilowatt-hour and kilowatt charges and gives examples of different peak rules.", "technical_reference", "supports", checkedAt),
			researchSource("Electricity Rates", "System Advisor Model", undefined, "https://samrepo.nlr.gov/help/electricity_rates.html", "", "Documents energy and demand rates as separate inputs to its electricity bill model.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-are-planning-reserve-margins-different-from-operating-reserves",
		title: "How are planning reserve margins different from operating reserves?",
		bottomLine: "A planning reserve margin compares expected power resources with forecast peak demand months or years ahead. Operating reserves are backup capability available on short notice if supply or demand suddenly changes. They address different time scales.",
		stableCore: [
			"Planning margins account for uncertainty about peak demand and available generation. They are usually expressed relative to expected peak demand.",
			"Operating reserves have response-time and availability requirements that depend on regional rules and on what the operator needs them to do."
		],
		openQuestions: [
			"Does the figure describe an expected future season or resources available right now?",
			"What demand forecast and resource assumptions were used?"
		],
		whatWouldChangeMinds: ["Use the planning report to assess the margin and separate operating data to assess short-notice capabilities."],
		misconceptions: ["An adequate planning margin does not by itself show how much reserve is immediately available at a particular moment."],
		editorSummary: "Planning margins quantify future adequacy buffers; operating reserves provide a short-term response.",
		population: "Electricity system resource adequacy and grid operations.",
		scope: "Explain the time-scale difference without using a particular region's thresholds.",
		excludedEvidence: ["Exclude assessment of a live grid event or site-specific operations."],
		uncertainty: "Terminology, accounting and reserve requirements vary across regions.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("M-1 Reserve Margin", "North American Electric Reliability Corporation", undefined, "https://www.nerc.com/programs/reliability-assessment--performance-analysis/reliability-indicators/m-1-reserve-margin", "", "Defines the planning reserve margin as a forward-looking resource adequacy indicator.", "technical_reference", "supports", checkedAt),
			researchSource("Ancillary Services", "Federal Energy Regulatory Commission", undefined, "https://ferc.gov/ancillary-services", "", "Explains operating reserves as backup response to unexpected changes and distinguishes types of reserve service.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-outages-become-less-frequent-but-total-time-without-power-rise",
		title: "How can outages become less frequent but total time without power rise?",
		bottomLine: "If the remaining outages last longer, customers can spend more time without electricity even when interruptions are fewer. Two three-hour outages mean more total time without power than three one-hour outages.",
		stableCore: [
			"The U.S. distribution reliability index SAIFI counts interruptions per customer on average. SAIDI measures total interruption time per customer on average.",
			"Statistics can be published with and without major events. Comparing a storm-inclusive figure with a figure that excludes those days can misstate the change."
		],
		openQuestions: [
			"Which reporting method and outage durations were included?",
			"Are both figures from comparable utilities and do they both include major events?"
		],
		whatWouldChangeMinds: ["Compare frequency and duration using the same customers, reporting period and exclusions."],
		misconceptions: ["One average does not show whether the same group of households experienced all the interruptions."],
		editorSummary: "Frequency and total duration are separate dimensions of electricity service reliability.",
		population: "Customer interruption statistics for electricity distribution.",
		scope: "Explain how count and duration can move in opposite directions.",
		excludedEvidence: ["Exclude assessing the reliability of a specific utility without matching data."],
		uncertainty: "Reporting methods and customer coverage can differ, and averages can hide uneven experiences.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("Does EIA have information on unplanned outages of U.S. infrastructures?", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/tools/FAQS/faq.php?id=1194", "", "Defines interruption frequency, total duration and duration per interruption.", "technical_reference", "supports", checkedAt),
			researchSource("Electric Power Annual: Reliability Metrics of U.S. Distribution System", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/electricity/Annual/table.php?t=epa_11_01.html", "", "Reports separate frequency and duration measures with different major-event treatments.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-electricity-delivery-losses-the-same-as-power-plant-conversion-losses",
		title: "Are electricity delivery losses the same as power-plant conversion losses?",
		bottomLine: "No. Conversion losses happen when a source of energy is turned into electricity. Delivery losses happen after generation, as some electrical energy is lost while it travels through lines and transformers.",
		stableCore: [
			"A thermal plant can release heat that never becomes electrical output. That difference belongs in the conversion calculation.",
			"Transmission and distribution loss rates are based on the electricity sent through the grid, rather than the primary energy originally used to generate it."
		],
		openQuestions: [
			"Does the reported percentage use primary energy or electricity sent through the grid as its denominator?",
			"How does the source treat on-site electricity use and generation for self-consumption?"
		],
		whatWouldChangeMinds: ["Compare measured inputs and outputs at the two boundaries before combining or comparing the percentages."],
		misconceptions: ["A large conversion loss does not mean that most generated electricity disappeared on power lines."],
		editorSummary: "Conversion and delivery losses occur at different stages and their percentages can use different denominators.",
		population: "Energy accounting for electricity generation and delivery.",
		scope: "Explain the boundaries of electricity loss figures.",
		excludedEvidence: ["Exclude estimating losses for individual pieces of equipment."],
		uncertainty: "Primary-energy conventions and grid-accounting choices can change published comparisons.",
		searchDatabases: ["Energy statistics, market documentation and electricity reliability research"],
		sources: [
			researchSource("How much electricity is lost in electricity transmission and distribution in the United States?", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/tools/faqs/faq.php?id=105", "", "Defines how EIA estimates U.S. transmission and distribution losses and excludes electricity that never enters the grid.", "technical_reference", "supports", checkedAt),
			researchSource("Almost 60% of Primary Energy Used for Electricity Is Lost to Conversion and Transmission", "U.S. Energy Information Administration", 2026, "https://www.eia.gov/todayinenergy/detail.php?id=68524", "", "Distinguishes primary-energy conversion losses from transmission and distribution losses.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
