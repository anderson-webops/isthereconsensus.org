import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:59:00.000Z";
const topicSlug = "energy-and-infrastructure";

export const batteryMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-a-battery-show-100-percent-charge-after-it-has-lost-capacity",
		title: "Can a battery show 100% charge after it has lost capacity?",
		bottomLine: "Yes. The charge display tells you roughly how full the battery's current usable window is. An older battery can reach the top of that window while storing less energy than it did when new.",
		stableCore: [
			"State of charge describes the present charge level. A capacity-based health measure compares usable capacity with a reference capacity.",
			"If usable capacity fell from 60 to 48 kilowatt-hours, a full charge would still read 100%, but the battery would store less usable energy."
		],
		openQuestions: [
			"Does the percentage describe the present charge or capacity compared with new?",
			"What usable capacity and reference conditions were used?"
		],
		whatWouldChangeMinds: ["Compare usable-energy measurements under a consistent test rather than the displayed charge percentages alone."],
		misconceptions: ["A full charge is not proof that the battery has retained its original capacity."],
		editorSummary: "State of charge and capacity-based battery health answer different questions.",
		population: "Battery packs with state-of-charge indicators and usable-capacity tests.",
		scope: "Distinguish charge level from capacity retention.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "Displayed percentages and health estimates vary with manufacturer definitions and test conditions.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Light-Duty Vehicle Greenhouse Gas Standards Midterm Evaluation: Technical Support Document", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100Q3L4.TXT", "", "Distinguishes state of charge from capacity and describes usable battery operating windows.", "technical_reference", "supports", checkedAt),
			researchSource("In-Vehicle Battery Durability for Electrified Vehicles", "United Nations Economic Commission for Europe", 2022, "https://unece.org/transport/documents/2022/04/standards/un-gtr-no22-vehicle-battery-durability-electrified-vehicles", "", "Defines durability reporting in terms of retained usable battery energy or certified range.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-gross-ev-battery-capacity-the-same-as-usable-capacity",
		title: "Is gross EV battery capacity the same as usable capacity?",
		bottomLine: "Not necessarily. Gross capacity describes the pack's rated total energy capacity. Usable capacity is the part the vehicle allows the driver to draw from during normal operation. The vehicle can reserve some capacity at the top, the bottom or both.",
		stableCore: [
			"Onboard controls define an operating window. A displayed 0% or 100% refers to the interface's charging limits, not necessarily the physical limits of the cells.",
			"A specification can report either gross or usable energy in kilowatt-hours, so units alone do not tell you which number you are comparing."
		],
		openQuestions: [
			"Does the manufacturer specify gross or usable energy?",
			"Was the capacity measured using an equivalent test procedure?"
		],
		whatWouldChangeMinds: ["Compare packs using usable energy reported at a consistent measurement boundary."],
		misconceptions: ["Two identical gross-capacity ratings do not guarantee equal amounts of energy available for driving."],
		editorSummary: "A battery pack's usable energy can be smaller than its gross rating.",
		population: "Battery packs in electric vehicles with managed charge windows.",
		scope: "Distinguish manufacturer capacity ratings without estimating an individual vehicle's reserve.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "The operating window and delivered energy can vary with design, conditions and age.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Light-Duty Vehicle Greenhouse Gas Standards Midterm Evaluation: Technical Support Document", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100Q3L4.TXT", "", "Explains gross and usable capacity and why a vehicle can limit the state-of-charge window.", "technical_reference", "supports", checkedAt),
			researchSource("In-Vehicle Battery Durability for Electrified Vehicles", "United Nations Economic Commission for Europe", 2022, "https://unece.org/transport/documents/2022/04/standards/un-gtr-no22-vehicle-battery-durability-electrified-vehicles", "", "Uses usable battery energy as a basis for assessing durability.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-fastest-charging-number-tell-you-how-long-an-ev-takes-to-charge",
		title: "Does the fastest charging number tell you how long an EV takes to charge?",
		bottomLine: "No. Peak power is the highest rate reached under particular conditions. Charging time depends on how much energy the vehicle needs and the power it accepts throughout the session. Many vehicles slow charging as the pack fills.",
		stableCore: [
			"A charging curve shows the rate at different states of charge rather than a single maximum.",
			"Battery temperature, starting charge and the station's output can change the curve."
		],
		openQuestions: [
			"What starting and ending percentages were used?",
			"What vehicle and battery conditions were recorded during the test?"
		],
		whatWouldChangeMinds: ["Compare elapsed time and average power over the same charge interval for each vehicle."],
		misconceptions: ["A brief high peak can coexist with a slower full session."],
		editorSummary: "Charging time depends on the full power curve and the energy needed.",
		population: "DC fast charging sessions for plug-in vehicles.",
		scope: "Distinguish peak instantaneous power from average power and elapsed time.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "The point at which charging tapers is vehicle- and condition-dependent.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("EVs at Scale Next-Gen Profiles: EV Profile Capture 2023", "Argonne National Laboratory", 2023, "https://www.osti.gov/biblio/2293478", "", "Compares full charging profiles rather than relying only on peak power and documents temperature effects.", "technical_reference", "supports", checkedAt),
			researchSource("Plug-in Electric Vehicle Charging: The Basics", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/greenvehicles/plug-electric-vehicle-charging-basics", "", "Describes common reductions in fast-charge speed at higher charge levels.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "will-a-higher-powered-ac-charge-point-always-charge-an-ev-faster",
		title: "Will a higher-powered AC charge point always charge an EV faster?",
		bottomLine: "No. With AC charging, the vehicle's onboard charger converts the power for the battery. If the vehicle already accepts its maximum AC power, a higher-rated charge point cannot raise that limit.",
		stableCore: [
			"The effective rate depends on both the vehicle and the equipment. Other limits, including site power sharing, can also apply.",
			"DC fast charging uses an offboard power converter, so the vehicle's AC charger rating does not describe its DC fast-charge limit."
		],
		openQuestions: [
			"What is the vehicle's maximum supported AC charge rate?",
			"What power was actually available at the point during the session?"
		],
		whatWouldChangeMinds: ["Compare metered charging power on the two points using the same vehicle and comparable starting conditions."],
		misconceptions: ["The number on the charging point is not a guaranteed rate for every car."],
		editorSummary: "AC charging is limited by both supply equipment and vehicle capability.",
		population: "Plug-in road vehicles charging from AC supply equipment.",
		scope: "Explain upper power limits without advising electrical installation.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "Actual rates vary with equipment settings, shared load and vehicle conditions.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Electric Vehicle Charging Stations", "Alternative Fuels Data Center", undefined, "https://afdc.energy.gov/fuels/electricity-stations?lv=true", "", "Describes types of charging equipment and factors that affect charging speed.", "technical_reference", "supports", checkedAt),
			researchSource("Electric School Bus U.S. Market Study and Buyer’s Guide", "Alternative Fuels Data Center", undefined, "https://afdc.energy.gov/files/u/publication/electric-school-bus-us-market-study-buyers-guide", "", "Explains onboard power conversion for AC and offboard conversion for DC charging.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-epa-range-label-give-the-distance-for-every-ev-trip",
		title: "Does the EPA range label give the distance for every EV trip?",
		bottomLine: "No. It is an estimate derived from standardized tests. It helps compare vehicles on a common basis. Your actual distance on a charge can differ with speed, temperature, terrain and energy used for cabin heating or cooling.",
		stableCore: [
			"The U.S. label's combined range reflects both city and highway driving tests with adjustments.",
			"A steady-speed highway trip and a short urban trip can draw different amounts of energy per mile from the same battery."
		],
		openQuestions: [
			"How do the trip conditions compare with those assumed by the test?",
			"Is the comparison using combined range or a separate city or highway estimate?"
		],
		whatWouldChangeMinds: ["Compare recorded energy use under the trip's conditions against the usable energy available."],
		misconceptions: ["A label range is a standardized comparison estimate, not a route guarantee."],
		editorSummary: "A standard test provides comparable range estimates that vary in real driving.",
		population: "U.S. fuel economy labels for battery electric vehicles.",
		scope: "Explain label range without predicting a particular trip.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "Weather, route and operation can change energy use materially.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Fuel Economy and EV Range Testing", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing", "", "Explains laboratory cycles and how city and highway results are combined.", "technical_reference", "supports", checkedAt),
			researchSource("Learn More About the Fuel Economy Label for Electric Vehicles", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/feg/label/learn-more-electric-label.shtml", "", "Defines the driving range field on the U.S. electric vehicle label.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-electricity-measured-at-the-wall-the-same-as-energy-added-to-an-ev-battery",
		title: "Is electricity measured at the wall the same as energy added to an EV battery?",
		bottomLine: "Usually no. Some of the electricity drawn from the wall is used in conversion and other charging processes. A wall meter shows what the session drew from the supply, which can be more than the increase in stored battery energy.",
		stableCore: [
			"A charger meter and the vehicle's battery-energy estimate can have different measurement boundaries.",
			"Electricity brought into the vehicle, energy stored by the battery and energy delivered at the wheels describe different stages."
		],
		openQuestions: [
			"Where was energy metered?",
			"Were both measurements made over the same session and charge interval?"
		],
		whatWouldChangeMinds: ["Compare the supply meter reading with a matched vehicle-side measurement and document what each includes."],
		misconceptions: ["A difference between two energy readings is not necessarily a billing or meter error."],
		editorSummary: "Charging losses can explain part of the difference between outlet energy and stored energy.",
		population: "Plug-in vehicle charge sessions with measurements at different boundaries.",
		scope: "Distinguish energy purchased from the increase in stored energy.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "Losses depend on charging equipment, vehicle conditions and the energy consumed by supporting systems.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Where the Energy Goes: Electric Cars", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/feg/atv-ev.shtml", "", "Separates charging energy loss from drive-system and other vehicle losses.", "technical_reference", "supports", checkedAt),
			researchSource("Electric Vehicle Chargers", "ENERGY STAR", undefined, "https://www.energystar.gov/products/ev_chargers", "", "Describes how charging equipment efficiency affects electricity consumption.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-two-half-discharges-the-same-as-two-full-battery-cycles",
		title: "Are two half discharges the same as two full battery cycles?",
		bottomLine: "No. In an equivalent full-cycle count, two discharges that each move half the reference capacity add up to about one full cycle. That is an accounting convention. It does not mean the two patterns cause exactly the same amount of wear.",
		stableCore: [
			"A count of charging sessions can be much higher than the equivalent full-cycle count if most sessions are short top-ups.",
			"Depth of discharge, temperature and elapsed time can affect degradation even when total energy moved is similar."
		],
		openQuestions: [
			"Is the reported count based on sessions, discharge throughput or another convention?",
			"Which reference capacity was used for comparison?"
		],
		whatWouldChangeMinds: ["Compare throughput on a shared reference basis and check actual durability results for the two duty cycles."],
		misconceptions: ["Equal cycle totals do not ensure equal wear when the operating patterns differ."],
		editorSummary: "Equivalent full cycles summarize throughput rather than the number of plug-ins or exact aging.",
		population: "Rechargeable batteries with partial charging and discharging.",
		scope: "Explain equivalent cycle counting and its limits as a wear measure.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "Methods can use charge or energy throughput and different capacity references.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Performance and Durability Requirements in the Batteries Regulation", "European Commission Joint Research Centre", 2024, "https://publications.jrc.ec.europa.eu/repository/handle/JRC136381", "10.2760/289331", "Defines equivalent full cycles and explains how usage profiles and reference choices affect interpretation.", "technical_reference", "supports", checkedAt),
			researchSource("System Advisor Model: Battery Life", "National Laboratory of the Rockies", undefined, "https://samrepo.nlr.gov/help/battery_life.html", "", "Distinguishes cycle aging across depths of discharge from aging over elapsed time.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-rechargeable-battery-lose-capacity-while-it-is-not-being-used",
		title: "Can a rechargeable battery lose capacity while it is not being used?",
		bottomLine: "Yes. Capacity can decline with time even without charge and discharge cycling. This is called calendar aging. It is different from a temporary loss of charge, which can be restored by recharging.",
		stableCore: [
			"Calendar age and cycle count are separate ways of describing a battery's history.",
			"Storage conditions and battery chemistry influence how quickly capacity changes, so an idle battery does not lose capacity at one universal rate."
		],
		openQuestions: [
			"Was capacity retested after recharging and under comparable conditions?",
			"What temperature and charge state did the battery experience while idle?"
		],
		whatWouldChangeMinds: ["Measure usable capacity before and after storage using a consistent reference procedure."],
		misconceptions: ["A low cycle count does not establish that a battery retains new capacity."],
		editorSummary: "Rechargeable batteries can lose capacity over time without active cycling.",
		population: "Rechargeable cells or packs stored for an interval.",
		scope: "Distinguish permanent capacity loss over time from low current charge.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "The rate and apparent reversibility of individual changes vary with test and storage conditions.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("System Advisor Model: Battery Life", "National Laboratory of the Rockies", undefined, "https://samrepo.nlr.gov/help/battery_life.html", "", "Defines calendar degradation as a capacity decline over time regardless of cycle count.", "technical_reference", "supports", checkedAt),
			researchSource("Performance and Durability Requirements in the Batteries Regulation", "European Commission Joint Research Centre", 2024, "https://publications.jrc.ec.europa.eu/repository/handle/JRC136381", "10.2760/289331", "Separates calendar and cycling conditions in battery durability measurement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-90-percent-round-trip-efficiency-mean-a-battery-lost-10-percent-of-its-capacity",
		title: "Does 90% round-trip efficiency mean a battery lost 10% of its capacity?",
		bottomLine: "No. It means about 90 units of energy were recovered for every 100 put in, under the stated test boundary and conditions. Capacity retention asks a different question: how much energy the battery can still hold compared with a reference.",
		stableCore: [
			"Round-trip efficiency covers charging and discharging. It can include power-conversion and auxiliary losses when measured for the entire system.",
			"The same battery can show different efficiency numbers if one method meters on the AC side and the other meters only the DC battery terminals."
		],
		openQuestions: [
			"Where were the input and output meters placed?",
			"Were charge level, power and auxiliary loads comparable?"
		],
		whatWouldChangeMinds: ["Compare matched input and output energy over a complete cycle and use a separate capacity test to assess degradation."],
		misconceptions: ["A loss of energy during an operating cycle is not a one-for-one reduction in storage capacity."],
		editorSummary: "Round-trip efficiency measures energy recovery, not permanent capacity loss.",
		population: "Grid-connected and other electrical battery storage systems.",
		scope: "Separate efficiency, battery capacity and measurement boundary.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "Results depend on charge rate, temperature, design and inclusion of auxiliary loads.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Utility-Scale Batteries and Pumped Storage Return About 80% of the Electricity They Store", "U.S. Energy Information Administration", 2021, "https://www.eia.gov/todayinenergy/detail.php?id=46756", "", "Defines round-trip efficiency and describes its calculation from electricity input and output.", "technical_reference", "supports", checkedAt),
			researchSource("Protocol for Uniformly Measuring and Expressing the Performance of Energy Storage Systems", "Sandia National Laboratories and Pacific Northwest National Laboratory", 2016, "https://sandia.gov/ess-ssl/publications/SAND2016-3078R.pdf", "", "Specifies a whole-system AC efficiency procedure including auxiliary losses within the boundary.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-same-charging-power-add-the-same-miles-of-range-to-every-ev",
		title: "Does the same charging power add the same miles of range to every EV?",
		bottomLine: "No. A kilowatt measures the rate of energy transfer, not miles. If two cars store the same energy during a charging stop, the one that uses less energy per mile can usually travel farther on it.",
		stableCore: [
			"An estimate of miles added per hour depends on vehicle efficiency as well as charge power.",
			"The distance estimated by the car can also change with driving conditions even when the stored energy has not changed."
		],
		openQuestions: [
			"Are the two comparisons using the same definition of driving efficiency?",
			"Is the power the station rating or the power actually reaching the vehicle?"
		],
		whatWouldChangeMinds: ["Compare energy added over the same interval and estimate distance with each vehicle's energy use under similar conditions."],
		misconceptions: ["Miles of range added per hour is not an electrical power rating."],
		editorSummary: "The same energy transfer can yield different estimated travel distances for different vehicles.",
		population: "Vehicle charging sessions described as energy or miles of range added.",
		scope: "Distinguish power and energy from estimated distance.",
		excludedEvidence: ["Exclude inferring a vehicle-specific guarantee or electrical installation requirements from generic measurements."],
		uncertainty: "Miles added vary with charging losses and actual driving efficiency.",
		searchDatabases: ["Public energy laboratory reports, vehicle test standards and charging program documentation"],
		sources: [
			researchSource("Electric Vehicle Chargers", "ENERGY STAR", undefined, "https://www.energystar.gov/products/ev_chargers", "", "Presents charge power and miles added as related estimates affected by conditions.", "technical_reference", "supports", checkedAt),
			researchSource("Learn More About the Fuel Economy Label for Electric Vehicles", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/feg/label/learn-more-electric-label.shtml", "", "Expresses vehicle energy consumption per unit of distance, allowing energy and distance to be related.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
