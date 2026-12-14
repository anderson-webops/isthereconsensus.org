import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:38:35.000Z";
const topicSlug = "energy-and-infrastructure";

export const vehicleEfficiencyClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-gaining-10-miles-per-gallon-save-the-same-fuel-for-every-car",
		title: "Does gaining 10 miles per gallon save the same fuel for every car?",
		bottomLine: "No. Over 100 miles, going from 20 to 30 MPG saves about 1.67 gallons. Going from 30 to 40 MPG saves about 0.83 gallon over the same distance. Gallons per 100 miles makes this difference easier to see.",
		stableCore: [
			"MPG expresses the distance a unit of fuel can cover.",
			"Gallons per 100 miles expresses the fuel needed for a fixed distance."
		],
		openQuestions: [
			"Are the distances the same in the comparison?",
			"Are the values in miles per gallon or gallons per distance?"
		],
		whatWouldChangeMinds: ["Convert each rating to gallons per equal distance before comparing fuel savings."],
		misconceptions: ["Identical changes in MPG do not translate to identical gallons saved."],
		editorSummary: "MPG expresses the distance a unit of fuel can cover.",
		population: "Gasoline vehicle ratings expressed as miles per gallon.",
		scope: "Explain why fuel savings are nonlinear in miles per gallon.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Real savings also depend on the miles driven and the fuel economy actually achieved.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Fuel Economy and Environment Label", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/feg/Find.do?action=bt1", "", "Separately defines MPG and gallons consumed per 100 miles on vehicle labels.", "technical_reference", "supports", checkedAt),
			researchSource("Calculating Your MPG", "FuelEconomy.gov", undefined, "https://www.fueleconomy.gov/mpg/MPG.do?action=calcMPG", "", "Defines the distance-to-fuel ratio used to calculate MPG.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-you-average-two-trip-mpg-readings-to-get-the-combined-mpg",
		title: "Can you average two trip MPG readings to get the combined MPG?",
		bottomLine: "Only in special cases. For the combined fuel economy, add the miles and divide by the total gallons used. Two 100-mile trips at 20 and 40 MPG use 5 and 2.5 gallons, so together they get about 26.7 MPG, not 30.",
		stableCore: [
			"Each trip may consume a different share of the total fuel.",
			"The arithmetic mean of separate MPG figures works for trips that used equal amounts of fuel."
		],
		openQuestions: [
			"How far was each trip?",
			"How much fuel did each trip actually use?"
		],
		whatWouldChangeMinds: ["Calculate the result from the combined distance and fuel rather than from the displayed MPG values alone."],
		misconceptions: ["An equal trip distance does not make a simple average of MPG valid."],
		editorSummary: "Each trip may consume a different share of the total fuel.",
		population: "Multiple gasoline trips with known distance and fuel use.",
		scope: "Explain how to combine fuel economy across trips.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Rounded dashboard readings can affect the precision of a combined estimate.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Calculating Your MPG", "FuelEconomy.gov", undefined, "https://www.fueleconomy.gov/mpg/MPG.do?action=calcMPG", "", "Defines fuel economy as total miles divided by gallons used.", "technical_reference", "supports", checkedAt),
			researchSource("Fuel Economy and Environment Label", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/feg/Find.do?action=bt1", "", "Explains fuel consumption rates that can be converted back to total gallons.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-city-or-highway-fuel-economy-rating-a-promise-for-every-trip",
		title: "Is a city or highway fuel economy rating a promise for every trip?",
		bottomLine: "No. U.S. ratings use set driving tests so vehicles can be compared under consistent conditions. Two trips both called highway driving can use different amounts of fuel because of speed, traffic, terrain, weather and the vehicle’s load.",
		stableCore: [
			"Test cycles prescribe speed changes and other conditions.",
			"A vehicle’s highway rating summarizes a particular testing and adjustment procedure."
		],
		openQuestions: [
			"Is the trip similar to the conditions in the test?",
			"Were cargo, weather and traffic comparable with previous trips?"
		],
		whatWouldChangeMinds: ["Use the rating to compare vehicles and measured trip fuel use to assess a particular journey."],
		misconceptions: ["The word highway on the label does not mean every highway trip yields that number."],
		editorSummary: "Test cycles prescribe speed changes and other conditions.",
		population: "U.S. city and highway fuel economy ratings.",
		scope: "Distinguish a standardized rating from trip-specific performance.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "The size and direction of the difference vary with operating conditions.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Fuel Economy and EV Range Testing", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing", "", "Explains the standardized testing and adjustment process for consumer labels.", "technical_reference", "supports", checkedAt),
			researchSource("Detailed Test Information", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/FEG/fe_test_schedules.shtml", "", "Shows how test schedules differ and what conditions they represent.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-miles-per-gallon-equivalent-mean-an-electric-car-uses-gasoline",
		title: "Does miles per gallon equivalent mean an electric car uses gasoline?",
		bottomLine: "No. Miles per gallon equivalent, or MPGe, expresses electricity use in terms of the energy in a gallon of gasoline. The unit lets you compare energy use across fuels. It does not tell you the price you paid for electricity or whether the vehicle has a gasoline tank.",
		stableCore: [
			"An electric vehicle can also report electricity use in kilowatt-hours per 100 miles.",
			"Equal energy equivalents do not imply equal prices, since the fuels are bought in different units and markets."
		],
		openQuestions: [
			"Was the vehicle tested on electricity, gasoline or a combination?",
			"Which energy unit does the label use?"
		],
		whatWouldChangeMinds: ["Check the energy and fuel types alongside the rating."],
		misconceptions: ["An MPGe number does not imply that the car burned any gallons of gasoline during the electric test."],
		editorSummary: "An electric vehicle can also report electricity use in kilowatt-hours per 100 miles.",
		population: "U.S. efficiency ratings for vehicles using electricity or more than one fuel.",
		scope: "Explain gasoline-equivalent efficiency without equating costs or emissions.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "The measurement boundary and test mode matter for comparing ratings.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Fuel Economy and Environment Label", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/feg/Find.do?action=bt1", "", "Explains MPGe as an energy-based comparison and distinguishes electric consumption units.", "technical_reference", "supports", checkedAt),
			researchSource("Fuel Economy and EV Range Testing", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing", "", "Explains the conversion and measurement assumptions used in EV testing.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-electric-car-label-count-energy-lost-while-charging",
		title: "Does an electric-car label count energy lost while charging?",
		bottomLine: "Yes, for the U.S. EPA electricity efficiency rating. EPA includes the electricity used from the outlet under its Level 2 AC charging test, so the value includes losses between the outlet and the battery. A trip display may use a different boundary.",
		stableCore: [
			"The battery can store less energy than the outlet supplies.",
			"A number measured at the wall cannot automatically be compared with energy measured only from the battery."
		],
		openQuestions: [
			"Where was energy measured for each number?",
			"Was the same charging method used?"
		],
		whatWouldChangeMinds: ["Check whether the compared figures include charging losses before interpreting a difference."],
		misconceptions: ["The electricity shown by the vehicle during a trip need not equal the electricity bought at the wall."],
		editorSummary: "The battery can store less energy than the outlet supplies.",
		population: "U.S. EPA electric vehicle efficiency labels and battery energy displays.",
		scope: "Distinguish electricity from the wall from electricity used by the vehicle.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Actual charging losses vary by equipment, charging conditions and vehicle.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Fuel Economy and EV Range Testing", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing", "", "Defines the wall-to-vehicle measurement and its Level 2 AC charging assumption.", "technical_reference", "supports", checkedAt),
			researchSource("Where the Energy Goes: Electric Cars", "FuelEconomy.gov", undefined, "https://www.fueleconomy.gov/Feg/atv-ev.shtml", "", "Identifies charging losses separately from other vehicle energy uses.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-electric-vehicles-have-the-same-rated-range-and-different-efficiency",
		title: "Can two electric vehicles have the same rated range and different efficiency?",
		bottomLine: "Yes. Range is the distance a vehicle can go on one charge. Efficiency is how much electricity it needs for a given distance. A vehicle that uses more electricity per mile can still match another’s range if it has a larger usable battery.",
		stableCore: [
			"Range and electricity use per 100 miles are separate label values.",
			"The same battery energy can cover different distances depending on energy use per mile."
		],
		openQuestions: [
			"Do the figures use comparable driving tests?",
			"How much of the battery’s capacity can be used for driving?"
		],
		whatWouldChangeMinds: ["Check the rate of electricity use as well as the range when comparing models."],
		misconceptions: ["A longer range does not necessarily mean less electricity used per mile."],
		editorSummary: "Range and electricity use per 100 miles are separate label values.",
		population: "Battery electric vehicles with published U.S. consumption and range ratings.",
		scope: "Separate stored energy and efficiency from distance per charge.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "A label’s wall-based energy figure includes losses and should not be treated as battery-only draw.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Fuel Economy and EV Range Testing", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing", "", "Describes separate procedures for range and electricity efficiency.", "technical_reference", "supports", checkedAt),
			researchSource("EV Label Testing Procedures Overview", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2024-02/nvfel-ev-label-testing.pdf", "", "Shows the distinct outputs for miles of range and energy consumed per mile.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-heating-the-cabin-reduce-an-electric-cars-range-in-cold-weather",
		title: "Can heating the cabin reduce an electric car’s range in cold weather?",
		bottomLine: "Yes. Heating can use part of the energy stored in the battery, leaving less for driving. Cold can also affect battery and drivetrain performance. The size of the range change depends on the vehicle, trip and temperature.",
		stableCore: [
			"Cabin heating and propulsion draw on the same battery in all-electric driving.",
			"Different heating systems can require different amounts of electricity."
		],
		openQuestions: [
			"Was the heater in use during both measurements?",
			"Were the journeys similar in duration, speed and starting temperature?"
		],
		whatWouldChangeMinds: ["Compare matched trips with the same cabin settings and note how much energy went to heating."],
		misconceptions: ["A shorter cold-weather trip range does not by itself show permanent battery damage."],
		editorSummary: "Cabin heating and propulsion draw on the same battery in all-electric driving.",
		population: "Battery electric cars driven in cold conditions.",
		scope: "Explain why comfort heating and cold conditions affect energy per trip.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "The size of the effect differs across routes, temperatures and heater designs.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Fuel Economy in Cold Weather", "FuelEconomy.gov", undefined, "https://www.fueleconomy.gov/feg/coldweather.shtml", "", "Reports larger cold-weather EV energy use when cabin heat is operating.", "technical_reference", "supports", checkedAt),
			researchSource("Electric Vehicle and Charging Performance in Cold Weather", "National Renewable Energy Laboratory", undefined, "https://www.nrel.gov/docs/fy25osti/92113.pdf", "", "Reviews how EV cabin heating affects efficiency and range.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-short-trip-in-cold-weather-use-more-gasoline-per-mile-than-a-long-one",
		title: "Why can a short trip in cold weather use more gasoline per mile than a long one?",
		bottomLine: "A cold engine and drivetrain take time to reach normal operating temperatures. On a short trip, a larger share of the miles can occur during that less efficient warm-up period. On a longer trip the same initial warm-up is spread over more miles.",
		stableCore: [
			"Two equal distances driven as several cold-start trips can use more fuel than one continuous trip.",
			"Cold weather can affect tires, fluids and accessory loads in addition to the engine."
		],
		openQuestions: [
			"Were both trips started from the same temperature?",
			"How much of each trip happened before the vehicle warmed up?"
		],
		whatWouldChangeMinds: ["Compare cold starts with warmed-up trips over otherwise similar routes."],
		misconceptions: ["Short-trip MPG does not always represent fuel use later in a longer drive."],
		editorSummary: "Two equal distances driven as several cold-start trips can use more fuel than one continuous trip.",
		population: "Gasoline vehicles on cold-start trips.",
		scope: "Explain how warm-up affects distance-normalized fuel consumption.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Vehicle design, trip speed and temperature can change the size of the effect.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Fuel Economy in Cold Weather", "FuelEconomy.gov", undefined, "https://www.fueleconomy.gov/feg/coldweather.shtml", "", "Explains why the cold-weather penalty tends to be larger on short gasoline trips.", "technical_reference", "supports", checkedAt),
			researchSource("Detailed Test Information", "FuelEconomy.gov", undefined, "https://fueleconomy.gov/FEG/fe_test_schedules.shtml", "", "Identifies cold-start operating conditions included in a U.S. economy test cycle.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-empty-roof-cargo-box-still-reduce-fuel-economy",
		title: "Can an empty roof cargo box still reduce fuel economy?",
		bottomLine: "Yes. The box changes the shape of the vehicle and how air flows around it even when it holds nothing. The added air resistance can use more fuel or battery energy, especially at highway speed.",
		stableCore: [
			"Weight and aerodynamic drag are different sources of energy use.",
			"The effect of a roof box depends on the shape, position and speed of the vehicle."
		],
		openQuestions: [
			"Were the two trips driven at similar speeds and in similar wind?",
			"Was the external box fitted in both comparisons?"
		],
		whatWouldChangeMinds: ["Compare like-for-like trips with and without the box rather than weighing the cargo alone."],
		misconceptions: ["An empty roof box does not have zero drag."],
		editorSummary: "Weight and aerodynamic drag are different sources of energy use.",
		population: "Passenger vehicles with external roof-mounted cargo boxes.",
		scope: "Separate aerodynamic penalties from added mass.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "The penalty is not a fixed percentage across vehicles and driving conditions.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Driving More Efficiently", "FuelEconomy.gov", undefined, "https://www.fueleconomy.gov/feg/driveHabits.jsp", "", "Discusses how rooftop cargo boxes increase drag and affect economy at different speeds.", "technical_reference", "supports", checkedAt),
			researchSource("Drag Equation", "NASA Glenn Research Center", undefined, "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/", "", "Explains why drag depends on shape, area and relative airspeed.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-headwind-increase-energy-use-even-when-your-road-speed-stays-the-same",
		title: "Can a headwind increase energy use even when your road speed stays the same?",
		bottomLine: "Yes. Drag depends on how quickly the vehicle moves relative to the air around it. A headwind increases that relative speed at a given speed over the road, so the vehicle must do more work against the air.",
		stableCore: [
			"The speedometer measures speed over the road rather than airspeed.",
			"There are other energy uses, including tire losses and changes in elevation."
		],
		openQuestions: [
			"Was the wind mainly ahead, behind or across the route?",
			"Were elevation, speed and traffic similar on the compared trips?"
		],
		whatWouldChangeMinds: ["Compare similar route segments in different wind conditions."],
		misconceptions: ["Identical speedometer readings do not guarantee identical aerodynamic drag."],
		editorSummary: "The speedometer measures speed over the road rather than airspeed.",
		population: "Vehicles moving at a fixed road speed in different winds.",
		scope: "Explain the role of relative airspeed in drag.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Changes in wind angle and local shielding complicate the actual energy change.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Relative Velocity", "NASA Glenn Research Center", undefined, "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/relative-velocity/", "", "Defines airspeed from ground speed and wind and shows the effect of a headwind.", "technical_reference", "supports", checkedAt),
			researchSource("Drag Equation", "NASA Glenn Research Center", undefined, "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/", "", "Relates aerodynamic drag to the square of airspeed when other factors are held fixed.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-idling-lower-average-mpg-if-the-car-is-not-moving",
		title: "How can idling lower average MPG if the car is not moving?",
		bottomLine: "While a gasoline engine idles, it burns fuel but adds no miles. That fuel still counts when you divide the trip’s distance by total fuel used, so the combined MPG can fall even if the moving segments are unchanged.",
		stableCore: [
			"Idling fuel use can be measured per hour.",
			"Fuel used while stopped adds to the trip’s total without adding distance."
		],
		openQuestions: [
			"Was the engine running or did a stop-start system shut it off?",
			"Did the displayed fuel economy include all fuel used during the stop?"
		],
		whatWouldChangeMinds: ["Use total trip distance and all fuel consumed when checking the effect of a stop."],
		misconceptions: ["Zero miles traveled during a stop does not mean zero fuel use."],
		editorSummary: "Idling fuel use can be measured per hour.",
		population: "Gasoline vehicles with engines running while stationary.",
		scope: "Explain why fuel burned at a standstill affects trip efficiency.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Idle fuel use depends on engine and accessory operation.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Which Is Greener: Idle or Stop and Restart?", "Argonne National Laboratory", undefined, "https://afdc.energy.gov/files/u/publication/which_is_greener", "", "Measures passenger-vehicle fuel use during idling.", "technical_reference", "supports", checkedAt),
			researchSource("Calculating Your MPG", "FuelEconomy.gov", undefined, "https://www.fueleconomy.gov/mpg/MPG.do?action=calcMPG", "", "Defines trip fuel economy as miles divided by total fuel consumed.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-fast-charger-deliver-its-advertised-maximum-power-for-the-whole-session",
		title: "Does a fast charger deliver its advertised maximum power for the whole session?",
		bottomLine: "Usually no. The charger’s advertised power is a ceiling. The vehicle may accept less, and it often reduces power as the battery fills. How much energy you receive depends on the power delivered throughout the session, not just the peak.",
		stableCore: [
			"Kilowatts report the rate of energy transfer; kilowatt-hours report the total energy transferred.",
			"Peak power can differ from average power over the charging session."
		],
		openQuestions: [
			"Where in the battery’s charge range did the session begin and end?",
			"Did the vehicle or the station limit the rate?"
		],
		whatWouldChangeMinds: ["Compare energy added and total charging time or look at the power curve."],
		misconceptions: ["A 150-kilowatt charging station does not automatically add 150 kilowatt-hours in one hour."],
		editorSummary: "Kilowatts report the rate of energy transfer; kilowatt-hours report the total energy transferred.",
		population: "Public fast charging of battery electric vehicles.",
		scope: "Distinguish charger power ratings from session-average power.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Vehicle, battery conditions and equipment can all affect charging speed.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Selecting and Connecting EV Chargers", "U.S. Department of Energy", undefined, "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/slides/Selecting%20and%20Connecting%20EV%20Chargers%20-%20Slides.pdf", "", "Shows a typical charging curve with reduced power as the battery fills.", "technical_reference", "supports", checkedAt),
			researchSource("Electric Vehicle and Charging Performance in Cold Weather", "National Renewable Energy Laboratory", undefined, "https://www.nrel.gov/docs/fy25osti/92113.pdf", "", "Describes the influence of temperature and vehicle conditions on charging performance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-a-plug-in-hybrid-label-show-both-mpge-and-mpg",
		title: "Why does a plug-in hybrid label show both MPGe and MPG?",
		bottomLine: "A plug-in hybrid can use stored electricity and also burn gasoline. The U.S. label reports the energy-equivalent rating for the mode using the charged battery and a separate gasoline MPG rating for operation after the initial charge is used. Some models also burn gasoline during the first mode.",
		stableCore: [
			"The fuel used depends on how often the vehicle is plugged in and how it is operated.",
			"The gasoline MPG number describes the mode that maintains battery charge."
		],
		openQuestions: [
			"Does the model run only on electricity during its first mode or blend gasoline and electricity?",
			"How many trips begin with the battery charged?"
		],
		whatWouldChangeMinds: ["Check the mode and fuel units before interpreting either label number as the result of a typical trip."],
		misconceptions: ["A high MPGe figure does not imply the same numerical gasoline MPG after the initial charge is used."],
		editorSummary: "The fuel used depends on how often the vehicle is plugged in and how it is operated.",
		population: "U.S. plug-in hybrid vehicle fuel economy labels.",
		scope: "Explain why different operating modes get different efficiency values.",
		excludedEvidence: ["Exclude inferring a particular vehicle’s real-world fuel use from a rating alone."],
		uncertainty: "Real-world fuel use depends on the split between miles driven on electricity and on gasoline.",
		searchDatabases: ["U.S. EPA and Department of Energy fuel economy methodology, national laboratory publications and NASA engineering references"],
		sources: [
			researchSource("Plug-in Hybrid Electric Vehicle Fuel Economy Label", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/fueleconomy/plug-hybrid-electric-vehicle-learn-more-about-new-label", "", "Describes separate efficiency ratings for the two operating modes and identifies blended operation.", "technical_reference", "supports", checkedAt),
			researchSource("Plug-In Hybrid Electric Vehicles", "Alternative Fuels Data Center", undefined, "https://afdc.energy.gov/vehicles/electric-basics-phev", "", "Explains how plug-in hybrids use electricity and fuel under different driving conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
