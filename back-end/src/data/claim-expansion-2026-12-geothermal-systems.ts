import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:23:00.000Z";
const topicSlug = "energy-and-infrastructure";

export const geothermalSystemsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-home-geothermal-heat-pump-generate-electricity",
		title: "Does a home geothermal heat pump generate electricity?",
		bottomLine: "No. A typical ground-source heat pump uses electricity to move heat between the ground and a building. Geothermal power plants are a different technology: they use sufficiently hot underground resources to drive equipment that generates electricity.",
		stableCore: [
			"A ground-source heat pump can use relatively moderate ground temperatures because it moves heat using a refrigeration cycle.",
			"A geothermal generator needs enough usable heat and flow to make useful electrical output after covering its own operating needs."
		],
		openQuestions: [
			"Is the equipment rated for heat delivered or for electricity generated?",
			"Is it using shallow ground temperatures or a deeper hot resource?"
		],
		whatWouldChangeMinds: ["Check the equipment and energy-flow diagram before comparing the two systems."],
		misconceptions: ["Geothermal can refer to heating and cooling as well as to producing electricity."],
		editorSummary: "Ground-source heat pumps consume electricity; geothermal power plants produce it.",
		population: "Residential ground-source heat pumps and utility-scale geothermal generation.",
		scope: "Distinguish end use and energy flows, without estimating a specific site's performance.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "The equipment, heat source and delivered energy differ across project types.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Geothermal Heat Pumps", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps", "", "Describes the ground collector, heat pump and delivery system for building heating and cooling.", "technical_reference", "supports", checkedAt),
			researchSource("Geothermal Electricity Generation", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-electricity-generation", "", "Describes generation using heat from underground fluids and separate power conversion equipment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-a-ground-source-heat-pump-cool-a-building-in-summer",
		title: "How can a ground-source heat pump cool a building in summer?",
		bottomLine: "It moves heat out of the building and into the ground. In summer, the ground can be a place to discharge heat; in winter, the system can run the other way and draw heat from it.",
		stableCore: [
			"Ground temperatures below the immediate surface typically vary less over the year than outdoor air temperatures.",
			"The unit still uses electricity to move heat. The ground's temperature is not the same as the temperature of the air delivered indoors."
		],
		openQuestions: [
			"Which way is heat moving between the building and the ground?",
			"What electrical consumption and delivered cooling were recorded for the period?"
		],
		whatWouldChangeMinds: ["Check energy flow in the operating mode and measure both cooling delivered and electrical input."],
		misconceptions: ["Using ground heat as a source in winter does not prevent the ground from taking heat in summer."],
		editorSummary: "The same type of ground connection can be a heat source or a heat sink.",
		population: "Reversible ground-source heat pumps and their underground collectors.",
		scope: "Explain seasonal direction of heat transfer without specifying a design.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "Performance depends on local ground conditions, equipment and heating and cooling demand.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Geothermal Heat Pumps", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps", "", "Explains the ground as both a source and sink and identifies the components that transfer heat.", "technical_reference", "supports", checkedAt),
			researchSource("Geothermal Heating and Cooling", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-heating-cooling", "", "Describes shallow ground storing excess heat in summer and providing a source in winter.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-geothermal-water-become-steam-without-being-heated-further",
		title: "Can geothermal water become steam without being heated further?",
		bottomLine: "Yes. Hot water held at high pressure can remain liquid. If its pressure drops enough, some of it can quickly turn into steam. A flash-steam plant uses that change to produce vapor for a turbine.",
		stableCore: [
			"At lower pressure, water can boil at a lower temperature.",
			"A flash process usually separates a steam fraction from liquid that remains. It does not mean the entire flow becomes steam."
		],
		openQuestions: [
			"Is the plant taking steam directly from a reservoir or separating it from hot liquid?",
			"What happens to the liquid fraction after separation?"
		],
		whatWouldChangeMinds: ["Check the power plant's process description and distinguish the pressure change from external heating."],
		misconceptions: ["Steam production does not always require adding heat at the moment it forms."],
		editorSummary: "A pressure decrease can flash part of hot geothermal water to steam.",
		population: "Flash-steam electricity production from hot pressurized geothermal liquid.",
		scope: "Explain the physical transition without giving project operating instructions.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "The vapor fraction depends on fluid temperature, pressure and composition.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Geothermal Electricity Generation", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-electricity-generation", "", "Describes how hot fluid partially flashes to vapor in a lower-pressure vessel.", "technical_reference", "supports", checkedAt),
			researchSource("Water Use in the Development and Operations of Geothermal Power Plants", "U.S. Department of Energy", undefined, "https://www1.eere.energy.gov/geothermal/pdfs/geothermal_water_use.pdf", "", "Compares the flow of geothermal fluid through dry-steam, flash and binary power plants.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-geothermal-water-enter-the-turbine-in-a-binary-cycle-plant",
		title: "Does geothermal water enter the turbine in a binary-cycle plant?",
		bottomLine: "No. The geothermal fluid transfers heat through a heat exchanger to a separate working fluid. That second fluid vaporizes and drives the turbine. The geothermal fluid can then return underground.",
		stableCore: [
			"A working fluid with a lower boiling point can make electricity generation possible from some resources that are too cool for practical flash-steam operation.",
			"Fluid separation is a feature of the power cycle; it does not tell you whether the underground reservoir itself is a closed pipe system."
		],
		openQuestions: [
			"Which fluid enters the turbine?",
			"On which side of the heat exchanger is the geothermal fluid?"
		],
		whatWouldChangeMinds: ["Follow both fluid paths in a diagram of the specific power plant."],
		misconceptions: ["A binary plant does not use the geothermal water itself as turbine steam."],
		editorSummary: "Two fluids serve distinct roles in a binary geothermal conversion cycle.",
		population: "Binary-cycle power plants using geothermal liquid as their heat source.",
		scope: "Distinguish turbine fluid, geothermal fluid and underground system design.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "Temperature, flow and the heat rejection conditions determine practical output.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Geothermal Electricity Generation", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-electricity-generation", "", "Explains that geothermal fluids do not enter the turbine in a binary-cycle plant.", "technical_reference", "supports", checkedAt),
			researchSource("Low Temperature and Coproduced Resources", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/low-temperature-coproduced-resources", "", "Describes use of a secondary fluid to make generation possible with suitable lower-temperature geothermal resources.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-enhanced-geothermal-the-same-as-a-sealed-underground-loop",
		title: "Is enhanced geothermal the same as a sealed underground loop?",
		bottomLine: "No. In a typical enhanced geothermal system, fluid moves through connected openings in hot rock to pick up heat. A closed-loop geothermal design keeps a working fluid in pipes and takes heat through the pipe walls without requiring fluid to circulate through the rock.",
		stableCore: [
			"A power plant may recycle fluid to an enhanced reservoir, but that does not mean it stays in sealed pipes underground.",
			"Both designs draw on rock heat, but they depend on different pathways for transferring it."
		],
		openQuestions: [
			"Does the working fluid travel through the formation or stay inside pipework?",
			"Which part of the system is meant by the term closed loop?"
		],
		whatWouldChangeMinds: ["Check an underground flow schematic before drawing conclusions about the heat-transfer mechanism."],
		misconceptions: ["Recirculation back to a reservoir is not the same as containment in tubing."],
		editorSummary: "Enhanced-reservoir and closed-loop designs have different underground flow paths.",
		population: "Geothermal projects using engineered reservoirs or closed piping.",
		scope: "Distinguish reservoir circulation from heat transfer at the pipe wall.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "Practical performance and resource needs depend on the design and site.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Enhanced Geothermal Systems", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/enhanced-geothermal-systems", "", "Explicitly contrasts fracture-based geothermal circulation with sealed subsurface pipes.", "technical_reference", "supports", checkedAt),
			researchSource("Subsurface Enhancement and Sustainability", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/subsurface-enhancement-and-sustainability", "", "Describes managing fluid flow and permeability in enhanced reservoirs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-reinjecting-geothermal-water-replace-all-the-heat-taken-out",
		title: "Does reinjecting geothermal water replace all the heat taken out?",
		bottomLine: "No. Reinjection returns fluid underground. That can help sustain pressure, but the returned water is cooler after heat extraction. The reservoir's heat supply depends on how quickly the surrounding rock and flowing water can replenish what the plant takes out.",
		stableCore: [
			"Managing fluid levels or pressure and maintaining production temperature are separate tasks.",
			"Flow paths affect the result: returned water can warm again in the rock, while a short path back toward production can bring cooler water back sooner."
		],
		openQuestions: [
			"What changes do monitoring wells show in pressure and temperature?",
			"How does the observed flow through the reservoir compare with the assumed flow paths?"
		],
		whatWouldChangeMinds: ["Review long-term production temperature, reservoir pressure and evidence from flow monitoring."],
		misconceptions: ["Returning the same fluid volume does not return the same amount of heat."],
		editorSummary: "Fluid replenishment and thermal renewal are different reservoir processes.",
		population: "Geothermal systems that reinject fluid after heat extraction.",
		scope: "Explain reservoir energy and fluid accounting without predicting an individual site's lifetime.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "Thermal performance varies with reservoir volume, recharge, flow patterns and extraction rate.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Reinjection in Geothermal Fields: An Updated Worldwide Review 2020", "Geothermics", 2021, "https://www.sciencedirect.com/science/article/pii/S0375650520302625", "10.1016/j.geothermics.2020.101970", "Reviews worldwide experience with pressure support and production cooling as separate reinjection outcomes.", "technical_reference", "supports", checkedAt),
			researchSource("Subsurface Enhancement and Sustainability", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/subsurface-enhancement-and-sustainability", "", "Explains the importance of monitoring permeability and fluid flow for sustainable reservoir operation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-steeper-geothermal-gradient-always-mean-more-heat-flows-through-the-ground",
		title: "Does a steeper geothermal gradient always mean more heat flows through the ground?",
		bottomLine: "No. A temperature gradient describes how quickly temperature changes with depth. In rock where heat moves mainly by conduction, the heat flow also depends on thermal conductivity. A steep gradient through poorly conducting rock can correspond to modest heat flow.",
		stableCore: [
			"Temperature gradient and heat flow are different quantities with different units.",
			"Circulating water can carry heat as well, so not all sites follow a simple conductive model."
		],
		openQuestions: [
			"Were thermal conductivity and temperature measured together?",
			"Could groundwater circulation affect the temperature profile?"
		],
		whatWouldChangeMinds: ["Evaluate the gradient alongside conductivity and local groundwater evidence before comparing heat flow."],
		misconceptions: ["A high temperature gradient does not alone establish a high heat flux or a viable project."],
		editorSummary: "Conductive geothermal heat flow depends on both gradient and conductivity.",
		population: "Underground temperature profiles used in geothermal characterization.",
		scope: "Distinguish a temperature increase per depth from heat transfer per area.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "Rock layering, groundwater and measurement depth can limit a simple comparison.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Handbook of Best Practices for Geothermal Drilling", "Sandia National Laboratories", undefined, "https://www1.eere.energy.gov/geothermal/pdfs/drillinghandbook.pdf", "", "Relates conductive heat flow to rock conductivity and the geothermal gradient.", "technical_reference", "supports", checkedAt),
			researchSource("Exploration and Characterization", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/exploration-and-characterization", "", "Treats gradient, heat flow and thermal conductivity as separate exploration measurements.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-geothermal-generators-gross-output-equal-the-power-it-sends-to-the-grid",
		title: "Does a geothermal generator’s gross output equal the power it sends to the grid?",
		bottomLine: "Not necessarily. Gross output is what the generator produces. The plant uses some electricity itself for pumps, cooling or other equipment. Net output subtracts those operating loads.",
		stableCore: [
			"A plant can have the same generator rating while delivering different net power under different operating conditions.",
			"Air-cooled plants can also produce less power in warmer conditions because rejecting heat becomes harder."
		],
		openQuestions: [
			"Is the published capacity or production figure gross or net?",
			"Which station loads and weather conditions does the figure include?"
		],
		whatWouldChangeMinds: ["Compare generator output with measured plant use and the net meter at the defined boundary."],
		misconceptions: ["A larger gross output does not always mean the same increase in electricity delivered."],
		editorSummary: "Plant use separates generator output from net electricity delivered.",
		population: "Geothermal power plants reporting production or capacity.",
		scope: "Distinguish gross generation and net output at a stated boundary.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "Pumping needs, conversion design and ambient conditions affect the gap.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Geothermal Power Technology Assessment", "U.S. Department of Energy", 2015, "https://www.energy.gov/sites/prod/files/2015/12/f27/QTR2015-4I-Geothermal-Power.pdf", "", "Describes internal pumping loads and their effect on net geothermal generation.", "technical_reference", "supports", checkedAt),
			researchSource("GeoVision: Geothermal Technology and Resources", "U.S. Department of Energy", 2019, "https://www.energy.gov/sites/prod/files/2019/05/f63/2-GeoVision-Chap2.pdf", "", "Reports net capacity separately from installed geothermal capacity and explains plant configurations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-geothermal-heat-warm-buildings-without-generating-electricity-first",
		title: "Can geothermal heat warm buildings without generating electricity first?",
		bottomLine: "Yes. A direct-use system can transfer heat from underground water to a building or district heating network. It does not need to turn that heat into electricity before delivering it to the places that need warmth.",
		stableCore: [
			"If the geothermal source is hot enough for the intended use, a heat exchanger can transfer its energy to a separate circuit.",
			"Some networks use heat pumps to raise the temperature delivered to buildings; other networks can use heat directly."
		],
		openQuestions: [
			"Is the source temperature suitable for the heating equipment it serves?",
			"Is there a direct-use connection, a heat pump or some of both?"
		],
		whatWouldChangeMinds: ["Inspect the heat delivery system and measure useful heat rather than looking only for generator output."],
		misconceptions: ["The absence of electricity generation does not mean there is no useful geothermal energy."],
		editorSummary: "Heat supplied to a district or building can be the final energy product.",
		population: "Direct-use geothermal heating projects and building networks.",
		scope: "Distinguish heat delivery from electricity production and heat-pump assistance.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "Usefulness depends on source temperature, demand, distance and network design.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Geothermal Heating and Cooling", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-heating-cooling", "", "Describes direct use and geothermal thermal networks for buildings and communities.", "technical_reference", "supports", checkedAt),
			researchSource("Geothermal Basics", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-basics", "", "Identifies electricity generation and heating and cooling as distinct geothermal uses.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-underground-thermal-storage-use-heat-that-did-not-come-from-deep-in-earth",
		title: "Can underground thermal storage use heat that didn’t come from deep in Earth?",
		bottomLine: "Yes. Underground thermal storage can put heat collected at another time or from another source into the ground, then recover some of it later. The underground formation acts as a store even when it did not supply the original heat.",
		stableCore: [
			"An aquifer system uses moving groundwater, whereas a borehole store can exchange heat through sealed pipes.",
			"This is different from drawing on the natural heat of a deep geothermal reservoir. Some systems combine storage with use of ambient ground heat."
		],
		openQuestions: [
			"What heat is added to the store and when?",
			"Does the system exchange heat through pipes or move groundwater directly?"
		],
		whatWouldChangeMinds: ["Compare metered heat entering the store with later heat recovered across the same boundary."],
		misconceptions: ["Heat recovered from underground was not necessarily created or supplied there."],
		editorSummary: "Underground heat storage can shift externally supplied heat to a later time.",
		population: "Aquifer and borehole thermal energy storage systems.",
		scope: "Distinguish storage from primary geothermal energy production.",
		excludedEvidence: ["Exclude guessing site performance, operating limits or installation requirements from general technology descriptions."],
		uncertainty: "The amount recovered depends on the formation, network, losses and storage duration.",
		searchDatabases: ["Public geothermal technology guides, national laboratory technical reports and resource characterization methods"],
		sources: [
			researchSource("Geothermal Energy Storage", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-energy-storage", "", "Describes subsurface storage of thermal energy and distinguishes aquifer and borehole systems.", "technical_reference", "supports", checkedAt),
			researchSource("Geothermal FAQs", "U.S. Department of Energy", undefined, "https://www.energy.gov/hgeo/geothermal/geothermal-faqs", "", "Distinguishes energy storage as an application from power generation and ground-source heating.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
