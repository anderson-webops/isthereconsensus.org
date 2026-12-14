import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:33:45.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const sizing = (note: string) => reference("Strategy Guideline: HVAC Equipment Sizing", "U.S. Department of Energy", "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/strategy_guide_hvac_sizing.pdf", note);
const variableOutput = (note: string) => reference("Room Air Conditioners with Efficient Variable Output", "ENERGY STAR", "https://www.energystar.gov/partner-resources/products_partner_resources/brand-owner/eta-consumers/rac-efficient-variable", note);
const energySavers = (note: string) => reference("Energy Savers: Tips on Saving Money and Energy at Home", "U.S. Department of Energy", "https://www.energy.gov/sites/prod/files/2013/06/f2/energy_savers.pdf", note);
const central = (note: string) => reference("Air Conditioning Your Home", "Natural Resources Canada", "https://prod-natural-resources.azure.cloud.nrcan-rncan.gc.ca/energy-efficiency/energy-star/air-conditioning-your-home", note);

function coolingEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["Building science handbooks, government efficiency publications, and HVAC performance studies"],
		excludedEvidence: ["Exclude equipment selection for individual buildings, electrical and refrigerant work, and indoor air safety determinations."]
	}, checkedAt);
}

export const coolingSystemsClaims = [
	coolingEntry({
		slug: "why-does-an-air-conditioners-outdoor-unit-blow-warm-air",
		title: "Why does an air conditioner's outdoor unit blow warm air?",
		bottomLine: "In cooling mode, the system picks up heat inside and carries it outdoors in the refrigerant. The outdoor coil releases that heat, plus heat associated with the work of the compressor, into the air passing over it. The warm outdoor air is a result of moving heat out of the building.",
		stableCore: ["An air conditioner transfers heat rather than making heat disappear.", "In a split system, indoor and outdoor air pass over different coils."],
		openQuestions: ["Is the unit in cooling or heating mode?", "Where is the air temperature being measured relative to the outdoor coil?"],
		whatWouldChangeMinds: ["Compare indoor heat removal, power use and outdoor heat rejection under measured operating conditions."],
		misconceptions: ["Warm air leaving the outdoor fan does not imply that the indoor unit is heating the room."],
		editorSummary: "The outdoor coil releases heat taken from indoors and energy added by compression.",
		population: "Air-cooled split air conditioners in cooling mode.",
		scope: "Explain the direction of heat transfer without using exhaust temperature as a diagnostic.",
		uncertainty: "The temperature rise outdoors depends on load, airflow and weather.",
		sources: [
			central("Explains the cooling cycle and the heat transfer between indoor and outdoor coils."),
			energySavers("Describes the function of the evaporator and condenser in air conditioning.")
		]
	}),
	coolingEntry({
		slug: "what-does-a-ton-of-air-conditioning-measure",
		title: "What does a ton of air conditioning measure?",
		bottomLine: "It measures the rate of heat removal, not how much the equipment weighs. One ton of cooling is 12,000 British thermal units per hour, or about 3.5 kilowatts of heat removal. The electrical power needed to provide that cooling depends on the unit's efficiency.",
		stableCore: ["Cooling capacity and electricity input measure different flows of energy.", "A ton is a rate, so a total amount of heat removed also depends on time."],
		openQuestions: ["Is the stated tonnage a nominal size or performance under specified conditions?", "Are the quoted kilowatts thermal output or electrical input?"],
		whatWouldChangeMinds: ["Check the equipment's published capacity and input power at the same test conditions."],
		misconceptions: ["A one-ton air conditioner does not necessarily draw 3.5 kilowatts from the outlet."],
		editorSummary: "A cooling ton is a rate of heat removal rather than electrical input.",
		population: "Air conditioners using North American cooling capacity terminology.",
		scope: "Define the unit and distinguish nominal size from electrical demand.",
		uncertainty: "Actual cooling capacity can differ from nominal capacity under different indoor and outdoor conditions.",
		sources: [
			reference("HVAC Energy Efficiency Maintenance Study", "California Measurement Advisory Council", "https://www.calmac.org/publications/hvac_ee_maintenance_final.pdf", "Defines tonnage from cooling capacity at 12,000 Btu per hour per ton."),
			sizing("Distinguishes total rated heat removal from equipment performance under the design conditions.")
		]
	}),
	coolingEntry({
		slug: "how-is-seer2-different-from-eer2-on-an-air-conditioner",
		title: "How is SEER2 different from EER2 on an air conditioner?",
		bottomLine: "SEER2 describes efficiency across a standard mix of cooling conditions intended to represent a season. EER2 describes efficiency at a specified hot test condition. Both relate cooling to electricity use, but they answer different questions and are not direct predictions of a home's bill.",
		stableCore: ["The seasonal rating combines performance across test conditions.", "EER2 focuses on a specific condition rather than a season of operation."],
		openQuestions: ["Are you comparing the same rating and test procedure on both units?", "How closely do the test conditions resemble the building's use?"],
		whatWouldChangeMinds: ["Compare listed ratings based on the same procedure and use separate climate and usage information for expected energy use."],
		misconceptions: ["Two units with the same SEER2 can still have different EER2 ratings."],
		editorSummary: "SEER2 describes seasonal test performance; EER2 describes one hot test point.",
		population: "Central air conditioning equipment rated under the U.S. SEER2 and EER2 procedures.",
		scope: "Interpret efficiency label terms without assuming a current legal threshold or quoting individual costs.",
		uncertainty: "Field performance also depends on temperature, humidity, settings and the installed system.",
		sources: [
			reference("2023 Central Air Conditioner and Heat Pump Efficiency Standards FAQ", "U.S. Department of Energy", "https://www1.eere.energy.gov/buildings/appliance_standards/pdfs/2023_CAC_Standards_FAQ_10-5-2022_Final.pdf", "Defines seasonal and specified-condition efficiency ratios and distinguishes the newer test procedures."),
			reference("Purchasing Energy-Efficient Residential Central Air Conditioners", "U.S. Department of Energy", "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-residential-central-air-conditioners", "Describes the use of seasonal labels when comparing products.")
		]
	}),
	coolingEntry({
		slug: "why-can-a-heat-pump-briefly-reverse-in-the-middle-of-heating",
		title: "Why can a heat pump briefly reverse in the middle of heating?",
		bottomLine: "Many air-source heat pumps reverse the cycle briefly to melt frost on the outdoor coil. During that time the outdoor coil receives heat instead of drawing it from outside air. Once the coil is clear, the system can resume normal heating.",
		stableCore: ["The outdoor coil can cool enough to collect frost during heating.", "Frost can restrict airflow and reduce heat transfer if it accumulates."],
		openQuestions: ["Were outdoor conditions favorable for frost?", "Did the control log show a defrost cycle rather than a change of operating mode for another reason?"],
		whatWouldChangeMinds: ["Use the equipment description and operation data to distinguish temporary defrost from other causes of interrupted heating."],
		misconceptions: ["A brief change in heat flow does not by itself indicate that a heating system has failed."],
		editorSummary: "A reverse cycle can warm the outdoor coil enough to melt frost.",
		population: "Air-source heat pumps with reverse-cycle defrost.",
		scope: "Explain a normal reason for temporary reversal during heating.",
		uncertainty: "Defrost strategy, duration and indoor effects vary with the unit and weather.",
		sources: [
			reference("Field Validation of Air-Source Heat Pumps for Cold Climates", "National Renewable Energy Laboratory", "https://heatpumpdata.energy.gov/system/files/files/cchp-2024-09/Winkler%20Ramaraj%20-%202023%20-%20Field%20Validation%20of%20Air-Source%20Heat%20Pumps%20for%20Cold%20Climates.pdf", "Documents frost formation and observations of reverse-cycle defrost during field operation."),
			reference("Measured Performance of a Low Temperature Air Source Heat Pump", "U.S. Department of Energy", "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/low_temp_air_source_heat_pump.pdf", "Explains why the outdoor coil is temporarily heated and how normal operation resumes.")
		]
	}),
	coolingEntry({
		slug: "where-does-water-from-an-air-conditioners-drain-come-from",
		title: "Where does water from an air conditioner's drain come from?",
		bottomLine: "It usually comes from water vapor in the air. When humid air passes over a coil colder than the air's dew point, some vapor forms droplets. The droplets can collect in a pan and leave through the condensate drain, so cooling can also lower the amount of water vapor in the air.",
		stableCore: ["Condensation turns vapor already in the air into liquid water.", "The amount collected depends on humidity, coil temperature and runtime."],
		openQuestions: ["Is the liquid coming from the designated condensate drain?", "Was the unit running with humid air flowing over the coil?"],
		whatWouldChangeMinds: ["Compare air moisture on each side of the coil and the water collected during cooling."],
		misconceptions: ["Normal water in a condensate drain is not the refrigerant being used up."],
		editorSummary: "Water vapor becomes liquid when humid air meets a cold coil.",
		population: "Mechanical cooling equipment with condensation and drainage.",
		scope: "Explain the origin of normal condensate rather than diagnose a leak.",
		uncertainty: "Visible drainage varies because some equipment evaporates or handles part of its condensate internally.",
		sources: [
			reference("Best Management Practice #14: Alternative Water Sources", "U.S. Department of Energy", "https://www.energy.gov/cmei/femp/best-management-practice-14-alternative-water-sources", "Explains condensate formation and collection on mechanical cooling coils."),
			central("Describes how a cooling coil can remove moisture as well as lower air temperature.")
		]
	}),
	coolingEntry({
		slug: "why-can-a-one-hose-portable-air-conditioner-draw-warm-air-back-into-a-room",
		title: "Why can a one-hose portable air conditioner draw warm air back into a room?",
		bottomLine: "A typical one-hose unit takes some air from the room and sends it outdoors to carry away heat. Replacement air then enters through gaps or from adjoining spaces. If that air is warm or humid, it can offset part of the net cooling. A separate outdoor intake can reduce this effect, though actual units differ.",
		stableCore: ["Air exhausted outdoors must be replaced from somewhere.", "A hose serving the hot side changes the room's air balance as well as removing heat."],
		openQuestions: ["Does the unit take its hot-side intake air from inside or outside?", "Where does the replacement air actually come from?"],
		whatWouldChangeMinds: ["Compare measured net cooling and the intake and exhaust air flows under the same conditions."],
		misconceptions: ["The temperature of the cold outlet alone misses heat that may enter the room with replacement air."],
		editorSummary: "A single exhaust hose can cause replacement air to enter the cooled space.",
		population: "Single-duct and dual-duct portable room air conditioners.",
		scope: "Explain the air balance behind infiltration-related cooling losses.",
		uncertainty: "The effect depends on equipment flow, room leakage and the temperature and humidity of replacement air.",
		sources: [
			reference("Energy Conservation Program: Test Procedure for Portable Air Conditioners", "U.S. Department of Energy", "https://www.energy.gov/sites/prod/files/2014/05/f15/pac_tp_noda.pdf", "Documents negative pressure and infiltration associated with portable air-conditioner exhaust."),
			reference("Energy Conservation Program: Test Procedures for Portable Air Conditioners; Correction", "U.S. Department of Energy", "https://www.energy.gov/cmei/buildings/articles/portable-air-conditioners-correction", "Distinguishes infiltration measurements for single-duct and dual-duct products.")
		]
	}),
	coolingEntry({
		slug: "why-can-a-portable-dehumidifier-make-a-room-warmer",
		title: "Why can a portable dehumidifier make a room warmer?",
		bottomLine: "A typical portable refrigerant dehumidifier cools air enough to condense moisture, then warms that air on its way back into the room. Both coils are indoors. The unit returns the heat it moved within the air and adds heat from the electricity it uses, so the discharged air is usually warmer and drier.",
		stableCore: ["Removing water vapor does not require exporting heat from the room.", "A refrigerant dehumidifier with both coils indoors differs from an air conditioner that sends heat outdoors."],
		openQuestions: ["Does the device discharge heat into the same space?", "Is the measured change at its outlet or across the whole room?"],
		whatWouldChangeMinds: ["Compare outlet temperature and humidity, water collected and whether any heat is rejected outdoors."],
		misconceptions: ["A cold coil inside the appliance does not make it a room air conditioner."],
		editorSummary: "A portable unit removes water but releases its heat indoors.",
		population: "Stand-alone compressor-based dehumidifiers with both coils in the conditioned space.",
		scope: "Explain warmer discharge air without estimating a particular room's temperature change.",
		uncertainty: "Room temperature also depends on ventilation, other cooling and heat exchanged with surrounding areas.",
		sources: [
			reference("Dehumidifiers", "ENERGY STAR", "https://www.energystar.gov/products/dehumidifiers", "Notes that a dehumidifier slightly warms the space while removing moisture."),
			central("Describes heat rejection outdoors in an air-conditioning system, in contrast with a stand-alone device.")
		]
	}),
	coolingEntry({
		slug: "can-an-air-conditioner-fan-return-moisture-to-the-room-after-cooling-stops",
		title: "Can an air conditioner fan return moisture to the room after cooling stops?",
		bottomLine: "Yes. Some water can remain on a cooling coil after the compressor stops. If air keeps flowing over the wet coil as it warms, some of that water can evaporate back into the room rather than going down the drain. The amount depends on the system and its cycle.",
		stableCore: ["Water condensed on a coil is not all removed from the room until it drains or is otherwise taken away.", "Off-cycle airflow can carry vapor from a wet coil back into the room."],
		openQuestions: ["Does the fan keep running after the compressor stops?", "How wet is the coil at the end of typical operating cycles?"],
		whatWouldChangeMinds: ["Compare net moisture removal over complete cycles under otherwise similar operating conditions."],
		misconceptions: ["Longer fan operation does not always increase moisture removal."],
		editorSummary: "Off-cycle airflow can re-evaporate water that remained on a wet coil.",
		population: "Cooling equipment with wet coils and separately controlled indoor fans.",
		scope: "Explain potential moisture return without prescribing a fan setting for all systems.",
		uncertainty: "Drainage, fan controls and cycle lengths can materially change the effect.",
		sources: [
			reference("Another Aspect of Duty Cycling: Effects on Indoor Humidity", "Florida Solar Energy Center", "https://fsec.ucf.edu/en/publications/html/FSEC-PF-118-87/index.htm", "Reports direct comparisons of fan controls and off-cycle moisture evaporation."),
			reference("Expert Meeting: Recommended Approaches to Humidity Control in High Performance Homes", "U.S. Department of Energy", "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/expt_mtg_humidity_control.pdf", "Explains how water can return to the conditioned space after the compressor stops.")
		]
	}),
	coolingEntry({
		slug: "does-setting-a-single-stage-air-conditioner-colder-make-the-room-cool-faster",
		title: "Does setting a single-stage air conditioner colder make the room cool faster?",
		bottomLine: "In typical single-stage operation, no. Once the thermostat has called for cooling, the compressor is already operating at its usual fixed capacity for those conditions. A lower target mainly tells it to keep cooling longer. Some staged or variable-speed systems can respond differently.",
		stableCore: ["A basic single-stage thermostat tells the system when cooling is needed.", "The setpoint and the rate at which a fixed-stage device removes heat are different controls."],
		openQuestions: ["Is the equipment single-stage, multi-stage or variable-speed?", "Did another mode such as a boost setting change at the same time?"],
		whatWouldChangeMinds: ["Compare compressor operation and the initial temperature decline under equivalent loads with two different targets."],
		misconceptions: ["The temperature on the thermostat does not directly specify the temperature of the air at the vent."],
		editorSummary: "A lower target extends a normal single-stage cooling call.",
		population: "Conventional on-off, fixed-stage air conditioners.",
		scope: "Distinguish cooling demand and target temperature from changes in equipment capacity.",
		uncertainty: "Actual room cooling rate depends on outdoor conditions, internal heat gains and air distribution.",
		sources: [
			variableOutput("Contrasts conventional on-off compressor operation with equipment that can change output."),
			energySavers("Explains why a colder setting does not normally speed up cooling when the system is on.")
		]
	}),
	coolingEntry({
		slug: "does-colder-air-from-an-ac-vent-always-mean-more-cooling",
		title: "Does colder air from an AC vent always mean more cooling?",
		bottomLine: "No. Heat removal depends on how cold the supply air is compared with the room and how much of that air moves through it. A small stream of very cold air can remove less heat than a larger stream of moderately cool air. Moisture removal also contributes to total cooling capacity.",
		stableCore: ["Temperature difference and airflow together determine the rate of sensible heat removal.", "Cooling capacity can include energy removed through condensation as well as reduced air temperature."],
		openQuestions: ["What is the airflow, not just the vent temperature?", "Are return conditions and moisture removal comparable?"],
		whatWouldChangeMinds: ["Compare supply and return conditions and airflow before judging the cooling delivered to a room."],
		misconceptions: ["The coldest supply measurement does not identify the system that moves the most heat."],
		editorSummary: "Airflow and temperature differences both matter to delivered cooling.",
		population: "Ducted air systems that deliver cooling to occupied rooms.",
		scope: "Separate a vent temperature reading from the rate of heat removal.",
		uncertainty: "Duct losses, moisture and room mixing can make one vent unrepresentative of the whole system.",
		sources: [
			reference("Air Handling and Distribution", "ASHRAE Handbook", "https://handbook.ashrae.org/handbooks/S24/SI/s24_ch04/S24_Ch04_si.aspx", "Explains the tradeoff between supply temperature and airflow for the same cooling effect."),
			sizing("Separates sensible and latent capacity and discusses how coil airflow affects them.")
		]
	}),
	coolingEntry({
		slug: "can-a-variable-speed-air-conditioner-run-longer-without-using-more-energy",
		title: "Can a variable-speed air conditioner run longer without using more energy?",
		bottomLine: "Yes. A variable-speed compressor can run for longer at a lower electrical power instead of cycling between full power and off. Because electricity use depends on both power and time, a longer run can still use less energy. Runtime alone cannot establish which system used more.",
		stableCore: ["A variable-speed system can reduce capacity when the room needs less cooling.", "Energy is the accumulated power draw over the measurement period."],
		openQuestions: ["What was the average power while the unit ran?", "Were the rooms or test periods comparable in cooling load and settings?"],
		whatWouldChangeMinds: ["Compare metered energy for the same cooling service rather than simply comparing hours of operation."],
		misconceptions: ["A longer time with the compressor on does not prove greater energy consumption."],
		editorSummary: "A longer run at low power can use less electricity than a short full-power run.",
		population: "Variable-speed and fixed-stage room or residential air conditioning under part load.",
		scope: "Distinguish runtime from metered electricity use.",
		uncertainty: "The comparison depends on actual equipment performance, controls, climate and load.",
		sources: [
			variableOutput("Describes changing compressor output to meet the room's cooling demand."),
			reference("Evaluating Moisture Control of Variable-Capacity Heat Pumps", "U.S. Department of Energy", "https://www.energy.gov/cmei/buildings/evaluating-moisture-control-variable-capacity-heat-pumps-mechanically-ventilated-low", "Discusses low-capacity operation with longer runtimes in homes with small cooling loads.")
		]
	}),
	coolingEntry({
		slug: "does-running-central-air-conditioning-automatically-bring-in-fresh-outdoor-air",
		title: "Does running central air conditioning automatically bring in outdoor air?",
		bottomLine: "No. A typical home system returns indoor air to the equipment, cools it, and sends it back to the rooms. The outdoor unit exchanges heat with outdoor air without sending that air through the indoor vents. Some systems have a separate outdoor-air intake or ventilation system.",
		stableCore: ["Recirculating air and bringing in outdoor air are different functions.", "A central system can distribute outdoor air only when an appropriate intake or other ventilation path is operating."],
		openQuestions: ["Does the system have a dedicated outdoor-air connection?", "When is the ventilation equipment scheduled to operate?"],
		whatWouldChangeMinds: ["Check the building's equipment and duct layout and use airflow measurements rather than assuming ventilation from fan operation."],
		misconceptions: ["Air moving at a supply vent is not, by itself, evidence that outdoor air is entering the home."],
		editorSummary: "Cooling and bringing in outdoor air are separate functions.",
		population: "Residential central air conditioning with recirculating ductwork.",
		scope: "Distinguish existing return-air circulation from designed outdoor-air intake.",
		uncertainty: "Some homes integrate ventilation with the same air handler, so configuration matters.",
		sources: [
			reference("HVAC Ducted Returns", "U.S. Department of Energy Building Science Education", "https://bsesc.energy.gov/energy-basics/hvac-ducted-returns", "Explains the return loop that recirculates conditioned indoor air."),
			reference("Supply Integrated with HVAC", "Pacific Northwest National Laboratory Building America Solution Center", "https://basc.pnnl.gov/home-improvement-expert/checklists/supply-integrated-hvac", "Describes outdoor air supplied through a separate connection to a central system.")
		]
	}),
	coolingEntry({
		slug: "why-can-a-room-with-a-hot-window-feel-warm-at-the-same-air-temperature",
		title: "Why can a room with a hot window feel warmer at the same air temperature?",
		bottomLine: "People exchange heat with nearby surfaces as well as with the air. A warm window or wall can increase radiant heat in its direction or reduce how much heat your body loses to that surface. Someone near it can feel warmer than someone farther away even if both air temperatures are the same.",
		stableCore: ["Air temperature is one part of thermal comfort.", "The temperatures and positions of nearby surfaces affect radiant heat exchange."],
		openQuestions: ["Was the person in direct sun or only exposed to a warmer surface?", "Were air movement and humidity comparable at the two points?"],
		whatWouldChangeMinds: ["Measure air and radiant conditions at the occupied positions rather than relying only on a thermostat reading."],
		misconceptions: ["Identical air temperatures do not guarantee identical thermal comfort everywhere in a room."],
		editorSummary: "Nearby hot surfaces can change comfort without changing the air temperature.",
		population: "Indoor occupants near sun-heated windows or other warm surfaces.",
		scope: "Explain radiant exchange as one reason people can feel different temperatures.",
		uncertainty: "Airflow, direct sunlight, humidity, clothing and activity can also change how warm a person feels.",
		sources: [
			reference("Thermal Comfort", "ASHRAE Handbook", "https://handbook.ashrae.org/Handbooks/F21/SI/F21_Ch09/F21_Ch09_si.aspx", "Describes the combined effects of mean radiant temperature, air temperature and air movement."),
			reference("Radiant Heating and Cooling", "ASHRAE Handbook", "https://handbook.ashrae.org/Handbooks/S24/IP/s24_ch06/s24_ch06_ip.aspx", "Explains why operative temperature includes the radiant environment rather than relying on air temperature alone.")
		]
	})
];
