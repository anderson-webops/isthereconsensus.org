import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:04:00.000Z";
const topicSlug = "energy-and-infrastructure";

export const windOperationsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-two-sites-with-the-same-average-wind-speed-generate-the-same-energy",
		title: "Do two sites with the same average wind speed generate the same energy?",
		bottomLine: "Not necessarily. A turbine does not respond to every wind speed in the same way. Two locations can have the same annual average but spend different amounts of time below startup, near rated power or above the shutdown limit.",
		stableCore: [
			"Energy estimates use a turbine's power curve with observations or estimates of how often each wind speed occurs.",
			"Available wind power rises roughly with the cube of wind speed when air density and swept area stay the same. Actual generator output is limited by the turbine and its controls."
		],
		openQuestions: [
			"Are the wind distributions measured at comparable heights?",
			"Is the same turbine power curve used for both sites?"
		],
		whatWouldChangeMinds: ["Apply the same power curve to the measured wind-speed distributions and account for operating losses."],
		misconceptions: ["A single mean speed is not a complete wind resource assessment."],
		editorSummary: "The range and frequency of wind speeds affect annual output even with identical means.",
		population: "Wind resource comparisons for electricity generation.",
		scope: "Distinguish annual mean wind speed from energy computed across operating speeds.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "Site measurements, losses and turbine behavior affect the estimate.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Small Wind Guidebook", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook", "", "Describes annual energy estimates using the frequency distribution and turbine power curve.", "technical_reference", "supports", checkedAt),
			researchSource("Enabling Wind Power Nationwide", "U.S. Department of Energy", 2015, "https://www.energy.gov/sites/prod/files/2015/05/f22/Enabling%20Wind%20Power%20Nationwide_18MAY2015_FINAL.pdf", "", "Explains cubic available power and actual turbine operation across wind speeds.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-wind-turbine-stop-generating-because-the-wind-is-too-strong",
		title: "Can a wind turbine stop generating because the wind is too strong?",
		bottomLine: "Yes. Many turbines reduce the amount of energy they extract once they reach rated power. In very high winds they may then shut down or reduce power further to limit mechanical loads. The thresholds depend on the turbine.",
		stableCore: [
			"The cut-in threshold is where useful generation begins; it is different from the high-wind cut-out threshold.",
			"Pitch controls change the angle of the blades. A controller may wait for conditions to settle before restarting."
		],
		openQuestions: [
			"What does the model's high-wind operating curve say?",
			"Does the event record show a protective shutdown or another cause?"
		],
		whatWouldChangeMinds: ["Compare measured wind, turbine controls data and outage classifications for the event."],
		misconceptions: ["Stronger winds do not mean higher electrical output at every speed."],
		editorSummary: "Protective controls limit or stop production in high winds.",
		population: "Utility wind turbines with high-wind operating controls.",
		scope: "Describe high-wind operation without specifying a universal threshold.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "Controls may shut down or gradually reduce output depending on the design and conditions.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("How Do Wind Turbines Survive Severe Weather and Storms?", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/wind/articles/how-do-wind-turbines-survive-severe-weather-and-storms", "", "Explains rated speed, blade feathering and model-specific cut-out.", "technical_reference", "supports", checkedAt),
			researchSource("Explore a Wind Turbine", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/explore-wind-turbine-text-version", "", "Describes blade pitch and the controller's role in turbine operation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-larger-rotor-increase-wind-energy-without-a-higher-power-rating",
		title: "Can a larger rotor increase wind energy without a higher power rating?",
		bottomLine: "Yes. A larger rotor sweeps a wider area, which can help a turbine reach higher power in lower winds. It can then generate more energy over the year even if the maximum generator rating stays the same.",
		stableCore: [
			"The swept area is proportional to the square of the rotor diameter.",
			"Once the turbine is producing at its rated maximum, a larger rotor does not automatically raise that maximum."
		],
		openQuestions: [
			"Are the generator ratings the same but the rotor sizes or curves different?",
			"How often does the site experience winds below the rated speed?"
		],
		whatWouldChangeMinds: ["Compare matched power curves and compute expected production across the site's wind distribution."],
		misconceptions: ["The turbine with the larger rotor does not necessarily have the higher rated generator power."],
		editorSummary: "Rotor size can change the time spent producing at different powers.",
		population: "Turbine designs with comparable generator ratings and different rotor area.",
		scope: "Distinguish power rating from annual energy production.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "The output difference depends on design, local winds and actual losses.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Wind Turbines: The Bigger, the Better", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/wind/articles/wind-turbines-bigger-better", "", "Explains why larger rotor diameters intercept more wind across a site.", "technical_reference", "supports", checkedAt),
			researchSource("System Advisor Model: Wind Turbine", "National Laboratory of the Rockies", undefined, "https://samrepo.nlr.gov/help/wind_turbine.html", "", "Defines the power curve and rated behavior used in production modeling.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-ground-level-wind-reading-tell-you-the-speed-at-a-turbine-hub",
		title: "Does a ground-level wind reading tell you the speed at a turbine hub?",
		bottomLine: "Not directly. Wind can change with height because of surface drag, atmospheric mixing and nearby terrain. Wind assessments use measurements near hub height or estimate how the wind changes between the measured height and the rotor.",
		stableCore: [
			"A change in wind speed with height is called wind shear. It can vary over the course of the day rather than following one fixed profile.",
			"Changing the tower height can change the winds the turbine encounters even when both towers stand in the same area."
		],
		openQuestions: [
			"At what height above ground was the observation made?",
			"Are measurements available at heights that surround the hub level?"
		],
		whatWouldChangeMinds: ["Compare simultaneous wind readings at several heights before relying on an extrapolated series."],
		misconceptions: ["A near-surface measurement and a hub-height estimate do not describe the same level of the atmosphere."],
		editorSummary: "Hub-level winds can differ from winds measured closer to the ground.",
		population: "Wind resource measurements at heights below, near or above turbine hubs.",
		scope: "Explain why measurement height matters for production estimates.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "The vertical profile depends on surface roughness, atmospheric conditions and terrain.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("System Advisor Model: Wind Turbine", "National Laboratory of the Rockies", undefined, "https://samrepo.nlr.gov/help/wind_turbine.html", "", "Documents how hub-height wind is estimated from wind data at other heights.", "technical_reference", "supports", checkedAt),
			researchSource("Small Wind Guidebook", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook", "", "Explains tower height, local obstructions and site wind measurements in energy assessments.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-turbine-reduce-the-energy-available-to-turbines-downwind",
		title: "Can a turbine reduce the energy available to turbines downwind?",
		bottomLine: "Yes. A rotor extracts energy from moving air and leaves a wake that is often slower and more turbulent. A turbine in that wake can produce less power than it would in undisturbed wind.",
		stableCore: [
			"Which turbine is downwind changes as wind direction changes.",
			"Spacing and atmospheric mixing affect how much the wake has recovered by the time it reaches another turbine."
		],
		openQuestions: [
			"Which turbines were aligned with the wind during the comparison?",
			"Were atmospheric conditions and upstream turbine operation comparable?"
		],
		whatWouldChangeMinds: ["Compare paired turbine output and airflow measurements across different wind directions and operating periods."],
		misconceptions: ["Turbine output cannot always be added as if every rotor experienced undisturbed wind."],
		editorSummary: "A turbine wake can reduce power production at other turbines.",
		population: "Wind plants and other turbine arrays with wake interactions.",
		scope: "Explain the physical source and conditional nature of wake losses.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "The size of the effect depends on layout, terrain, distance and atmospheric conditions.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Turbines in Harmony: Optimizing Wind Energy to Boost Electricity Output", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/articles/turbines-harmony-optimizing-wind-energy-boost-electricity-output", "", "Describes measured and modeled downstream changes in wind speed and energy production.", "technical_reference", "supports", checkedAt),
			researchSource("Atmospheric Conditions Drive Turbine Wake Behavior at Sandia National Laboratories", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/articles/atmospheric-conditions-drive-turbine-wake-behavior-sandia-national", "", "Shows how atmospheric stability and direction changes with height affect wakes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-might-a-wind-farm-generate-less-even-when-the-wind-is-strong",
		title: "Why might a wind farm generate less even when the wind is strong?",
		bottomLine: "One reason is curtailment: output is deliberately reduced while the turbines could generate more. The grid may lack enough transmission capacity to carry the available power, or operators may need less generation at that time. High winds or turbine problems are different possible explanations for low output.",
		stableCore: [
			"Curtailment is measured against estimated available production. A meter recording actual output alone cannot tell you how much was curtailed.",
			"A regional supply constraint can exist even when one part of the grid has more available generation than it can send elsewhere."
		],
		openQuestions: [
			"Is the reduction labeled curtailment, outage or protective shutdown?",
			"What available production and grid conditions were estimated during the interval?"
		],
		whatWouldChangeMinds: ["Compare dispatch instructions and availability data against the electrical meter and local wind record."],
		misconceptions: ["Low output on a windy day does not establish why production fell."],
		editorSummary: "A grid instruction can limit generation below what the wind plant could deliver.",
		population: "Wind plants operating on electricity networks with dispatch or transmission constraints.",
		scope: "Distinguish curtailment from weather or equipment unavailability.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "Available energy without curtailment usually has to be estimated.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Why Are Midwest Grid Operators Turning Away Wind Power?", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/TodayinEnergy/detail.php?id=62406", "", "Defines deliberate reductions and describes transmission congestion as a cause.", "technical_reference", "supports", checkedAt),
			researchSource("Solar and Wind Power Curtailments Are Rising in California", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/TODAYinEnergy/detail.php?id=60822", "", "Explains why grid conditions can require curtailment of wind or solar generation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-offshore-wind-turbines-all-stand-on-the-seabed",
		title: "Do offshore wind turbines all stand on the seabed?",
		bottomLine: "No. Some use a foundation fixed to the seabed. Others stand on a floating platform held in position by mooring lines and anchors. Floating designs make it possible to use sites where fixed structures are less practical.",
		stableCore: [
			"The turbine still needs an electrical connection to carry power away. Floating does not mean the platform is free to drift.",
			"Water depth matters, along with seabed conditions, waves, installation options and cost."
		],
		openQuestions: [
			"What support structure is planned for the site?",
			"What water and seabed conditions led to that choice?"
		],
		whatWouldChangeMinds: ["Check the project documentation for the platform, the seabed connection and site design conditions."],
		misconceptions: ["A floating foundation does not eliminate the need to secure the installation to the site."],
		editorSummary: "Offshore wind uses both fixed-bottom and floating structures.",
		population: "Offshore wind support structures in shallow and deep water.",
		scope: "Distinguish fixed-bottom supports from moored floating platforms.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "The practical depth range for each design varies with technology and site conditions.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Advancing Offshore Wind Energy in the United States", "U.S. Department of Energy", 2023, "https://www.energy.gov/sites/default/files/2023-03/advancing-offshore-wind-energy-full-report.pdf", "", "Explains fixed-bottom supports, buoyant platforms and seabed moorings.", "technical_reference", "supports", checkedAt),
			researchSource("Top Trends in Offshore Wind", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/articles/top-trends-offshore-wind", "", "Discusses why water depth and site engineering influence foundation choice.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-repowering-a-wind-farm-always-mean-replacing-every-tower",
		title: "Does repowering a wind farm always mean replacing every tower?",
		bottomLine: "No. Partial repowering can replace blades, generators or other components while retaining some existing structures. Full repowering replaces more or all of the turbine equipment and can change the layout or number of turbines.",
		stableCore: [
			"A full repower may increase rated capacity, or use fewer turbines for a comparable capacity.",
			"After partial repowering, the retained structures still need to suit the updated loads and operating conditions."
		],
		openQuestions: [
			"Which equipment and foundations are retained?",
			"Are turbine count, rated capacity and annual output expected to change differently?"
		],
		whatWouldChangeMinds: ["Check a before-and-after equipment inventory and the project specifications."],
		misconceptions: ["A repowering announcement does not by itself give the number of turbines or expected production."],
		editorSummary: "Repowering describes a set of possible equipment replacements, not one fixed scope.",
		population: "Existing onshore wind projects being upgraded.",
		scope: "Distinguish partial upgrades from full equipment replacement.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "Permits, equipment condition and engineering choices affect what a project can retain.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Wind Energy End-of-Service Guide", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/windexchange/wind-energy-end-service-guide", "", "Defines partial and full repowering and gives examples of changes to equipment, footprint and rating.", "technical_reference", "supports", checkedAt),
			researchSource("Wind Turbines: The Bigger, the Better", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/wind/articles/wind-turbines-bigger-better", "", "Explains that rated capacity and rotor size can change independently across turbine generations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-wind-turbine-use-a-gearbox-to-drive-its-generator",
		title: "Does every wind turbine use a gearbox to drive its generator?",
		bottomLine: "No. A geared turbine uses a gearbox to turn its generator faster than its blades rotate. A direct-drive turbine couples the rotor to a generator designed to run at lower speed.",
		stableCore: [
			"Removing a gearbox changes the generator design and the arrangement of equipment in the nacelle.",
			"Direct drive still has rotating parts and bearings. It does not mean the turbine has no maintenance needs."
		],
		openQuestions: [
			"Does the turbine documentation show a speed-increasing gearbox?",
			"What generator and drivetrain arrangement is specified for this model?"
		],
		whatWouldChangeMinds: ["Compare the manufacturers' drivetrain schematics rather than assuming they share the same internal design."],
		misconceptions: ["A gearbox is one way of coupling a rotor and generator, not a required part of every turbine."],
		editorSummary: "Both geared and direct-drive systems convert rotor motion into electricity.",
		population: "Electricity-generating wind turbine drivetrains.",
		scope: "Distinguish the two architectures without ranking reliability for all models.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "Mass, efficiency and maintenance tradeoffs differ by design and application.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Explore a Wind Turbine", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/systems/explore-wind-turbine-text-version", "", "Shows geared and direct-drive architectures and the generator's function.", "technical_reference", "supports", checkedAt),
			researchSource("Advanced Wind Turbine Drivetrain Trends and Opportunities", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/wind/articles/advanced-wind-turbine-drivetrain-trends-and-opportunities", "", "Describes drivetrain design choices and differences between geared and direct-drive systems.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-wind-farms-project-area-equal-the-land-physically-disturbed",
		title: "Does a wind farm’s project area equal the land physically disturbed?",
		bottomLine: "No. The project area generally includes the spaces between turbines. The direct footprint measures areas occupied or disturbed by pads, roads and other facilities. Those figures answer different questions about land use.",
		stableCore: [
			"Direct disturbance may be divided into temporary construction work and permanent occupied land.",
			"Fields and pastures can remain in use between turbines, although habitat or other effects can extend beyond the physical footprint."
		],
		openQuestions: [
			"Does the estimate describe the whole project boundary, permanent footprint or temporary disturbance?",
			"Are roads, substations and construction areas included on the same basis?"
		],
		whatWouldChangeMinds: ["Compare site maps and land-use estimates with definitions matched across projects."],
		misconceptions: ["A small footprint does not mean there are no effects outside the disturbed area."],
		editorSummary: "Project extent and physical disturbance must be reported as different land-use measures.",
		population: "Land-based wind power projects.",
		scope: "Distinguish project boundary from permanent and temporary direct disturbance.",
		excludedEvidence: ["Exclude predicting output, site suitability or operating limits without equipment and site data."],
		uncertainty: "Site layouts and methods for drawing boundaries vary.",
		searchDatabases: ["Public wind energy engineering guides, laboratory reports and electricity system statistics"],
		sources: [
			researchSource("Land-Use Requirements of Modern Wind Power Plants in the United States", "National Renewable Energy Laboratory", 2009, "https://tethys.pnnl.gov/sites/default/files/publications/Denholm_et_al_2009.pdf", "", "Defines direct impacts separately from total project area in a study of U.S. projects.", "technical_reference", "supports", checkedAt),
			researchSource("Land-Based Wind Energy Siting: A Foundational and Technical Resource", "U.S. Department of Energy", undefined, "https://www.energy.gov/sites/default/files/2025-10/land-based-wind-energy-siting-guide.pdf", "", "Discusses continuing land uses and the relationship between spacing, roads and the occupied footprint.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
