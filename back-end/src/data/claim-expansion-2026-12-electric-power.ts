import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:35:00.000Z";
const topicSlug = "energy-and-infrastructure";
const engineeringReferences = ["Engineering textbooks and public technical references"];

export const electricPowerClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-is-electricity-sent-long-distances-at-high-voltage",
		title: "Why is electricity sent long distances at high voltage?",
		bottomLine: "A higher voltage can carry the same power with less current. Lower current makes the wires heat up less, so less energy is lost on the way. The grid then lowers the voltage before delivering power to most customers.",
		stableCore: [
			"For the same wire resistance, the heating loss rises with the square of the current. Cutting the current in half cuts that part of the loss to one quarter.",
			"Transformers raise voltage for much of the long-distance AC grid and lower it for local delivery. The increase in voltage does not create extra power."
		],
		openQuestions: [
			"Which voltage balances wire losses against equipment and construction costs for a particular route?",
			"How much of a real system's loss occurs in its lines rather than its transformers and other equipment?"
		],
		whatWouldChangeMinds: ["Compare transmission losses at different voltages for equal delivered power, accounting for line resistance and differences in equipment."],
		misconceptions: ["More voltage does not mean the line must carry more current. If the same power is delivered, the required current can fall."],
		editorSummary: "Higher voltage reduces the current needed for the same power and cuts heating losses in the wires.",
		population: "Long-distance electricity transmission lines.",
		scope: "Explain how voltage changes resistive loss for the same power, holding line resistance and AC power factor fixed in the simple comparison.",
		excludedEvidence: ["Exclude design recommendations for a particular line and claims that all losses fall according to the same rule."],
		uncertainty: "The net benefit depends on the line and the equipment. Higher voltages also require more insulation and clearance.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Transformers", "OpenStax University Physics Volume 2", 2016, "https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers", "", "The textbook relates heating losses to current squared and explains the role of step-up and step-down transformers.", "technical_reference", "supports", checkedAt),
			researchSource("Delivery to consumers", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php", "", "The overview distinguishes long-distance high-voltage transmission from lower-voltage local delivery.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-some-long-undersea-power-cables-use-direct-current",
		title: "Why do some long undersea power cables use direct current?",
		bottomLine: "An undersea AC cable draws current as its electric field changes, even when that current delivers no useful power to the far end. This leaves less room for current that carries power. Direct current avoids that repeated charging, which can make it a better choice for long cables even after paying for converters.",
		stableCore: [
			"A long insulated cable behaves partly like a capacitor. With alternating voltage, the cable charges and discharges each cycle. That charging current occupies part of the cable's current capacity.",
			"With steady direct voltage, there is no continuing AC charging current. An HVDC link connecting AC grids normally needs converter stations, which add cost and energy losses."
		],
		openQuestions: [
			"At what distance and capacity do converter costs pay off for a particular route?",
			"How do cable installation and equipment losses change the comparison between candidate routes?"
		],
		whatWouldChangeMinds: ["Compare full project designs at equal delivered power, including cable current limits, terminal costs and energy losses."],
		misconceptions: ["A DC cable can still have losses. Its advantage here is avoiding repeated charging, not eliminating resistance."],
		editorSummary: "Direct current avoids the charging current that can limit useful power in long undersea AC cables.",
		population: "Long insulated undersea cables linking AC power systems or generators and shore.",
		scope: "Explain cable charging current and the trade-off between cable and converter costs.",
		excludedEvidence: ["Exclude universal break-even distances and assumptions that apply to all overhead power lines."],
		uncertainty: "The trade-off depends on cable length, power rating, local facilities and converter costs.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Northern California and Southern Oregon Offshore Wind Transmission Study Volume 2: Appendices (Revised)", "California Energy Commission docket", 2024, "https://efiling.energy.ca.gov/GetDocument.aspx?DocumentContentId=89137&tn=253872", "", "The subsea cable appendix explains how cable capacitance uses part of the current capacity of an AC cable.", "technical_reference", "supports", checkedAt),
			researchSource("Connecting the Country with HVDC", "U.S. Department of Energy", undefined, "https://www.energy.gov/oe/articles/connecting-country-hvdc", "", "DOE describes converter stations and why cable and converter costs lead to different crossovers for undersea and overhead routes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-grid-frequency-drop-when-generation-falls-short",
		title: "Why does grid frequency drop when generation falls short?",
		bottomLine: "When electricity use briefly exceeds generation, spinning machines on a conventional AC grid release stored energy and slow down. The rate of the grid's AC cycles falls with them. Changes in supply or demand can then bring frequency back toward its normal value.",
		stableCore: [
			"Connected synchronous generators turn in step with the AC grid. Their speed is linked to how often the voltage cycles.",
			"After a sudden loss of generation, stored energy helps cover the shortfall for a short time. The size and speed of the frequency change depend on the shortfall and the responses available. Batteries and other controlled resources can also help restore the balance."
		],
		openQuestions: [
			"How much does frequency fall for a particular shortfall with the resources online at the time?",
			"How do fast battery controls change the response of grids with fewer spinning generators?"
		],
		whatWouldChangeMinds: ["Compare measured frequency, generation and demand during documented disturbances, with records of how individual resources responded."],
		misconceptions: ["Grid frequency measures the rate of AC cycles; it is not the same quantity as voltage."],
		editorSummary: "On a conventional AC grid, generators slow as they release some of the energy in their rotation to help cover a power shortfall.",
		population: "Synchronous AC power systems responding to a temporary mismatch between generation and demand.",
		scope: "Explain the direction of a frequency change and distinguish the initial response from later recovery.",
		excludedEvidence: ["Exclude operating thresholds, control settings and predictions for a named live grid."],
		uncertainty: "The rate and depth of the change depend on the mix of connected devices, stored energy and controls.",
		searchDatabases: [...engineeringReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Inertia and the Power Grid: A Guide Without the Spin", "National Renewable Energy Laboratory", 2020, "https://doi.org/10.2172/1659820", "10.2172/1659820", "The engineering report explains how rotating equipment slows and releases energy after a supply loss, along with the role of fast responses.", "technical_reference", "supports", checkedAt),
			researchSource("Balancing and Frequency Control", "North American Electric Reliability Corporation", 2021, "https://www.nerc.com/globalassets/who-we-are/standing-committees/rstc/rs/reference_document_nerc_balancing_and_frequency_control.pdf", "", "The reference explains how short-term imbalances affect frequency and distinguishes the stages of recovery.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-solar-panels-need-an-inverter",
		title: "Why do most rooftop solar systems use an inverter?",
		bottomLine: "Solar panels produce direct current. The grid and most home circuits use alternating current, so an inverter converts the panels' output into a form those circuits can use. The inverter may be separate or built into a panel assembly.",
		stableCore: [
			"Current from a solar panel has one direction under normal operation. In an AC circuit, current can reverse direction as the voltage cycles.",
			"A grid-connected inverter uses electronic switching to create AC and coordinates the output with the grid. Systems may use one inverter for many panels or smaller inverters attached to individual panels."
		],
		openQuestions: [
			"How much energy does a particular inverter lose during conversion at different output levels?",
			"How do panel layout and shading affect the choice between a shared inverter and individual units?"
		],
		whatWouldChangeMinds: ["Compare measured DC input and AC output for real systems over the same weather, shading and operating conditions."],
		misconceptions: ["The panel and inverter do different jobs: the panel generates electricity, while the inverter changes its form."],
		editorSummary: "An inverter converts a solar panel's DC output to the AC used by most home circuits and the power grid.",
		population: "Rooftop photovoltaic systems supplying AC circuits or exports to an AC grid.",
		scope: "Explain the inverter's conversion role and common places it can sit in a system.",
		excludedEvidence: ["Exclude backup power during outages, stand-alone DC systems and recommendations for installing or servicing equipment."],
		uncertainty: "The conversion role is established. System design affects how much power is lost and whether a separate inverter is visible.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Solar Integration: Inverters and Grid Services Basics", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/solar-integration-inverters-and-grid-services-basics", "", "DOE explains DC-to-AC conversion and what an inverter does in a grid-connected photovoltaic system.", "technical_reference", "supports", checkedAt),
			researchSource("Inverters", "Australian Government", undefined, "https://www.energy.gov.au/solar/get-know-solar-technology/inverters", "", "The national solar guide describes AC output and compares shared inverters with microinverters.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "why-do-electrical-transformers-hum",
		title: "Why do electrical transformers hum?",
		bottomLine: "The changing magnetic field makes the transformer’s metal core change shape very slightly. These tiny repeated movements make it vibrate and produce sound. The core often vibrates twice per electrical cycle, so a transformer on a 60 Hz supply can have a 120 Hz tone.",
		stableCore: [
			"The change in a material's size as it becomes magnetized is called magnetostriction. The core can deform in both halves of the alternating cycle, creating a tone at twice the supply frequency.",
			"The windings and case can vibrate too. How the transformer is built and mounted affects which tones are loudest."
		],
		openQuestions: [
			"How much of the sound from a given transformer comes from its core rather than its windings or case?",
			"Which tones become louder when its load changes?"
		],
		whatWouldChangeMinds: ["Compare vibration and sound measurements under different loads and identify where each prominent tone originates."],
		misconceptions: ["The pitch is not necessarily the same as the AC supply frequency."],
		editorSummary: "Tiny changes in the shape of the magnetic core help explain the hum and its characteristic pitch.",
		population: "Conventional iron-core transformers on alternating current.",
		scope: "Explain ordinary transformer hum and why a tone can occur at twice the supply frequency.",
		excludedEvidence: ["Exclude diagnosis of electrical faults and sounds made by unrelated electronics or fans."],
		uncertainty: "A transformer can produce several tones; the strongest one depends on its design, load and mechanical surroundings.",
		searchDatabases: ["Consensus.app targeted paper search", ...engineeringReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Power Transformer Fundamentals: Design and Manufacturing", "IEEE Houston Section", undefined, "https://r5.ieee.org/houston-dev/wp-content/uploads/sites/54/2016/02/HV-Power-Transformer-Design-and-Mfg-Oct-8-9.pdf", "", "The engineering training material gives 120 Hz and 100 Hz examples of core vibration on 60 Hz and 50 Hz supplies.", "technical_reference", "supports", checkedAt),
			researchSource("Electromagnetic vibration noise analysis of transformer windings and core", "IET Electric Power Applications", 2016, "https://doi.org/10.1049/iet-epa.2015.0309", "10.1049/iet-epa.2015.0309", "The paper models and measures sound from transformer components and distinguishes core magnetostriction from other vibration sources.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-does-regenerative-braking-put-energy-back-into-a-battery",
		title: "How does regenerative braking put energy back into a battery?",
		bottomLine: "As an electric vehicle slows, its motor can act as a generator. The moving wheels turn it, and some of the vehicle's motion is converted into electricity that can recharge the battery. The process recovers only part of the energy.",
		stableCore: [
			"Friction brakes turn motion into heat. Regenerative braking instead uses some of that motion to generate electricity while helping to slow the vehicle.",
			"How much reaches the battery depends on the motor, charging limits and how much of the braking the regenerative system handles. Frequent slowing gives more opportunities for recovery."
		],
		openQuestions: [
			"How much energy is recovered on a particular route with frequent stops or long descents?",
			"How do battery charge and temperature affect the amount that can be recovered?"
		],
		whatWouldChangeMinds: ["Measure energy at the wheels and battery during matched stops across different battery conditions and drive cycles."],
		misconceptions: ["Recovering energy during braking cannot return all the energy used to accelerate and drive the vehicle."],
		editorSummary: "A vehicle can use its motor as a generator while slowing, returning some energy to the battery.",
		population: "Electric and hybrid vehicles that use electric regeneration when slowing.",
		scope: "Explain the energy path from the wheels to the battery without estimating a universal recovery rate.",
		excludedEvidence: ["Exclude driving instructions and claims about total vehicle efficiency based only on energy recovered while braking."],
		uncertainty: "Recovery varies by vehicle, driving pattern, battery limits and the share of braking provided by friction.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Electricity Basics", "U.S. Department of Energy Alternative Fuels Data Center", undefined, "https://afdc.energy.gov/fuels/electricity-basics", "", "The vehicle reference explains that batteries can receive energy recaptured during braking as well as from an external charger.", "technical_reference", "supports", checkedAt),
			researchSource("Electric Vehicle Technology Overview: Federal Fleet Training", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/femp/articles/electric-vehicle-technology-overview-federal-fleet-training", "", "The technical training describes recovering motion through the motor and the continued use of conventional brakes when needed.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
