import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:30:09.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const efficiency = (note: string) => reference("Solar Photovoltaic Performance and Efficiency Basics", "U.S. Department of Energy", "https://www.energy.gov/cmei/systems/solar-photovoltaic-performance-and-efficiency-basics", note);
const irradiation = (note: string) => reference("Solar Radiation Basics", "U.S. Department of Energy", "https://www.energy.gov/cmei/systems/solar-radiation-basics", note);
const panelLight = (note: string) => reference("Plane of Array (POA) Irradiance", "Sandia National Laboratories PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/plane-of-array-poa-irradiance/", note);
const orientation = (note: string) => reference("Solar photovoltaic output depends on orientation, tilt, and tracking", "U.S. Energy Information Administration", "https://www.eia.gov/todayinenergy/detail.php?id=18871", note);
const systemDesign = (note: string) => reference("System Advisor Model Help: PVWatts System Design", "National Renewable Energy Laboratory", "https://sam.nrel.gov/images/web_page_files/sam-help-2024-12-12.pdf", note);

function solarEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["Department of Energy, national laboratory photovoltaic modeling references, and engineering reports"],
		excludedEvidence: ["Exclude electrical installation instructions, warranty interpretations and production guarantees for individual systems."]
	}, checkedAt);
}

export const photovoltaicPerformanceClaims = [
	solarEntry({
		slug: "can-heat-reduce-a-solar-panels-output-in-the-same-sunlight",
		title: "Can heat reduce a solar panel's output in the same sunlight?",
		bottomLine: "Yes. In a typical silicon panel, hotter cells produce less voltage at a given light level. Their current may rise a little, but the voltage loss usually outweighs it, so maximum power drops. A hot sunny day can still produce more electricity than a cool cloudy one because the sunlight is different.",
		stableCore: ["Cell temperature is not necessarily the same as outdoor air temperature.", "At the same light level, the usual temperature effect on silicon module power is negative."],
		openQuestions: ["Were the panels receiving the same light?", "Did airflow or the way the panels were mounted change their temperature?"],
		whatWouldChangeMinds: ["Compare maximum power at similar irradiance and different measured cell temperatures."],
		misconceptions: ["Solar panels use light, so hotter weather does not automatically mean higher electrical output."],
		editorSummary: "Heat can lower panel voltage enough to reduce power at the same light level.",
		population: "Conventional crystalline silicon photovoltaic modules.",
		scope: "Hold irradiance constant to separate the effect of cell temperature.",
		uncertainty: "The decrease per degree varies between module types and field conditions.",
		sources: [
			efficiency("Explains why the decline in voltage at higher cell temperatures usually outweighs the small increase in current."),
			reference("PVWatts", "Sandia National Laboratories PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/point-value-models/pvwatts/", "Describes how a temperature coefficient changes modeled maximum power at a given irradiance.")
		]
	}),
	solarEntry({
		slug: "can-a-solar-panel-produce-more-power-than-its-nameplate-rating",
		title: "Can a solar panel produce more power than its nameplate rating?",
		bottomLine: "Yes. The label usually gives DC power under standard light and cell-temperature conditions. Those conditions make comparisons between panels possible; they do not set a physical ceiling. Cold cells or unusually strong light can give higher DC power, while the inverter can still limit the AC output.",
		stableCore: ["Nameplate power is measured under defined reference conditions.", "A panel's actual DC power and the system's delivered AC power are not the same quantity."],
		openQuestions: ["Is the reading from the DC side or the AC side?", "What were the light level and cell temperature when it was recorded?"],
		whatWouldChangeMinds: ["Check the instrument, reference rating and weather observations together before interpreting a power spike."],
		misconceptions: ["The nameplate rating is not a maximum that the module can never exceed in the field."],
		editorSummary: "The nameplate describes a standard test rather than a hard upper limit.",
		population: "Conventional PV modules rated under standard test conditions.",
		scope: "Distinguish standardized nameplate power from variable field output.",
		uncertainty: "Module characteristics, measurement timing and inverter limits affect whether higher production appears in data.",
		sources: [
			reference("Optimizing Solar Photovoltaic Performance for Longevity", "U.S. Department of Energy", "https://www.energy.gov/cmei/femp/optimizing-solar-photovoltaic-performance-longevity", "Defines the reference irradiance and cell temperature and contrasts these with actual conditions."),
			reference("Evaluation of PV performance models and their impact on project risk", "Sandia National Laboratories", "https://www.sandia.gov/research/publications/details/evaluation-of-pv-performance-models-and-their-impact-on-project-risk-2010-12-01/", "Separates DC nameplate power from weather-dependent annual and field performance.")
		]
	}),
	solarEntry({
		slug: "can-a-solar-panel-generate-electricity-without-direct-sunlight",
		title: "Can a solar panel generate electricity without direct sunlight?",
		bottomLine: "Yes. A conventional solar panel can convert scattered daylight into electricity even when clouds hide the direct sun. Less light usually reaches the panel under thick cloud, so power is often lower. The reduction varies with the cloud and the light reaching the panel.",
		stableCore: ["Sunlight scattered by clouds and the atmosphere can still reach the panel.", "The relevant light includes direct, diffuse and reflected components."],
		openQuestions: ["How thick and uniform is the cloud cover?", "How much diffuse and reflected light reaches the panel's surface?"],
		whatWouldChangeMinds: ["Compare panel output with measured light on the panel before and during overcast conditions."],
		misconceptions: ["The loss of a sharp shadow does not mean that a photovoltaic panel receives no sunlight."],
		editorSummary: "Scattered daylight can still generate electricity in ordinary solar panels.",
		population: "Conventional nonconcentrating PV modules during daylight.",
		scope: "Separate absence of a direct beam from absence of solar radiation.",
		uncertainty: "Cloud properties, system minimum operating thresholds and surroundings all influence measured output.",
		sources: [
			irradiation("Distinguishes diffuse radiation from the direct beam and explains how clouds alter their balance."),
			reference("How Do Clouds Affect Solar Energy?", "NOAA National Environmental Satellite, Data, and Information Service", "https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/how-do-clouds-affect-solar-energy", "Explains how cloud type and coverage change the sunlight available for solar generation.")
		]
	}),
	solarEntry({
		slug: "do-peak-sun-hours-count-how-many-hours-the-sun-was-shining",
		title: "Do peak sun hours count how many hours the sun was shining?",
		bottomLine: "No. Peak sun hours express the day's total solar energy as an equivalent time at a standard brightness. For example, four kilowatt-hours of sunlight per square meter equals four peak sun hours at one kilowatt per square meter. That energy can accumulate across a much longer day.",
		stableCore: ["Peak sun hours refer to incident solar energy per area.", "Daylight duration and the equivalent duration at a standard intensity are different."],
		openQuestions: ["Is the solar energy reported for a horizontal surface or the panel's orientation?", "Is it a single day or an average over many days?"],
		whatWouldChangeMinds: ["Compare the time series of irradiance and its total over the day to the stated peak-sun-hours value."],
		misconceptions: ["Four peak sun hours does not predict four clock hours of full rated panel output."],
		editorSummary: "Peak sun hours describe daily light energy as an equivalent duration.",
		population: "Solar resource estimates expressed as equivalent peak sun hours.",
		scope: "Distinguish accumulated solar irradiation from clock time and electrical output.",
		uncertainty: "Electrical yield also depends on system losses, temperature and the surface receiving the light.",
		sources: [
			reference("Working on Solar Design and System Sizing", "University of Maryland Extension", "https://extension.umd.edu/sites/extension.umd.edu/files/publications/Working-on-Solar-Design-and-System-Sizing_FS-2023-0655_ada.pdf", "Defines the equivalent hours using a reference intensity of one kilowatt per square meter."),
			irradiation("Distinguishes measurements in watts per area from total solar energy per area.")
		]
	}),
	solarEntry({
		slug: "does-sunlight-measured-on-flat-ground-match-what-a-tilted-panel-receives",
		title: "Does sunlight measured on a flat surface match what a tilted panel receives?",
		bottomLine: "Not necessarily. How much direct light strikes a surface depends on the angle between the sun and that surface. A tilted panel also sees a different portion of the sky and surrounding ground. Its light can differ from the light a nearby horizontal instrument measures.",
		stableCore: ["Global horizontal irradiance is measured on a horizontal surface.", "Plane-of-array irradiance describes the light on the actual plane of the panels."],
		openQuestions: ["Which direction and angle does the array face?", "How much of the light is direct, scattered or reflected?"],
		whatWouldChangeMinds: ["Compare co-located radiometers in the horizontal and panel planes across different sun positions."],
		misconceptions: ["A regional sunlight number is not automatically the sunlight available to a particular roof plane."],
		editorSummary: "A tilted panel receives light on a different plane from a horizontal sensor.",
		population: "PV arrays with fixed or tracking panels and horizontal reference measurements.",
		scope: "Differentiate measurements of the solar resource from light incident on the panel.",
		uncertainty: "The size and direction of the difference depend on orientation, sky conditions and ground reflectance.",
		sources: [
			panelLight("Explains how beam, sky-diffuse and ground-reflected radiation enter an array-plane estimate."),
			orientation("Connects array orientation and tilt with the amount of solar energy the surface captures.")
		]
	}),
	solarEntry({
		slug: "why-can-a-solar-output-graph-have-a-flat-top-on-a-sunny-day",
		title: "Why can a solar output graph have a flat top on a sunny day?",
		bottomLine: "One reason is inverter clipping. When the panels could supply more power than the inverter can convert to AC, the inverter limits the output. For a while the graph can sit near that limit even as sunlight changes.",
		stableCore: ["The inverter's AC limit can be lower than the DC power available from the array.", "A steady plateau can be consistent with clipping rather than a panel problem."],
		openQuestions: ["Is the plateau near an equipment or export limit?", "What do simultaneous sunlight and DC-side readings show?"],
		whatWouldChangeMinds: ["Compare the plateau with verified inverter ratings, the irradiance record and any separate export limits."],
		misconceptions: ["An inverter cap is not evidence that the panels received exactly constant sunlight."],
		editorSummary: "An AC conversion limit can flatten the top of a generation curve.",
		population: "PV systems connected through inverters with a defined AC output limit.",
		scope: "Explain a common interpretation of a plateau without diagnosing every flat graph.",
		uncertainty: "Export limits, meter reporting and other controls can also create plateaus.",
		sources: [
			systemDesign("Describes DC-to-AC rating ratios and the model's treatment of clipping."),
			reference("Masking of photovoltaic system performance problems by inverter clipping and other design and operational practices", "Sandia National Laboratories", "https://www.sandia.gov/research/publications/details/masking-of-photovoltaic-system-performance-problems-by-inverter-clipping-an-2021-07-01/", "Explains how a clipped AC trace can conceal changes in array performance.")
		]
	}),
	solarEntry({
		slug: "can-shading-a-small-part-of-a-solar-panel-reduce-power-by-more-than-that-area-share",
		title: "Can a small patch of shade cut solar panel power by more than the area it covers?",
		bottomLine: "Yes. Cells are connected in groups, and a shaded cell can limit the current through other cells wired in series with it. Some panels can bypass an affected group; that keeps other groups producing, but the bypassed group contributes little or no power while it is bypassed.",
		stableCore: ["The position of shade within the electrical layout matters.", "Bypass paths can trade the output of one group for better output from the rest of the module."],
		openQuestions: ["Which cells or groups did the shadow cover?", "How are the affected groups connected and bypassed?"],
		whatWouldChangeMinds: ["Compare output under shadows of the same area in different positions, with irradiance measured on the unshaded area."],
		misconceptions: ["Shading 10 percent of the surface does not guarantee an output reduction of 10 percent."],
		editorSummary: "A shadow's position can matter as much as its total area.",
		population: "Conventional photovoltaic modules made from groups of series-connected cells.",
		scope: "Explain why loss from partial shading is not proportional to area alone.",
		uncertainty: "The effect varies with module wiring, bypass behavior, shadow location and inverter response.",
		sources: [
			reference("Performance of Partially Shaded PV Generators Operated by Optimized Power Electronics", "IEA Photovoltaic Power Systems Programme", "https://www.sandia.gov/app/uploads/sites/243/dlm_uploads/2024/12/IEA-PVPS-T13-27-2024.pdf", "Documents how a shadow can affect a group of cells and change bypass behavior."),
			reference("Mismatch Losses", "Sandia National Laboratories PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/modeling-guide/3-dc-array-iv/mismatch-losses/", "Explains shared current in series connections and the resulting limitations on combined output.")
		]
	}),
	solarEntry({
		slug: "does-a-solar-panel-produce-its-maximum-power-at-its-highest-voltage",
		title: "Does a solar panel produce its maximum power at its highest voltage?",
		bottomLine: "No. The highest voltage occurs with the circuit open and no current flowing, so power is zero. Useful power needs both voltage and current. A controller that tracks the maximum power point seeks a balance between them as light and cell temperature change.",
		stableCore: ["Power is voltage multiplied by current.", "The point of maximum power lies between open circuit and short circuit on a normal panel's current-voltage curve."],
		openQuestions: ["Which kind of voltage does the instrument display?", "How did irradiance and temperature change between readings?"],
		whatWouldChangeMinds: ["Compare voltage, current and their product along the measured current-voltage curve under the same conditions."],
		misconceptions: ["The largest voltage reading by itself does not show the best power output."],
		editorSummary: "An open-circuit voltage reading is high even though no current flows.",
		population: "Illuminated conventional photovoltaic modules and their power controllers.",
		scope: "Distinguish maximum voltage from maximum electrical power.",
		uncertainty: "Partial shade and other nonuniform conditions can make the curve more complicated.",
		sources: [
			efficiency("Explains measuring power as the product of voltage and current across loads."),
			reference("Mismatch Losses", "Sandia National Laboratories PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/modeling-guide/3-dc-array-iv/mismatch-losses/", "Defines the maximum-power current and voltage and how operating conditions affect them.")
		]
	}),
	solarEntry({
		slug: "do-two-sided-solar-panels-produce-twice-as-much-electricity",
		title: "Do two-sided solar panels produce twice as much electricity?",
		bottomLine: "Usually no. A bifacial panel can generate electricity from light reaching its back as well as its front. The back usually receives less light, and the gain can be small if the panel is close to an opaque roof or shaded by other rows. Bright surroundings and more exposed space behind the panel can increase the gain.",
		stableCore: ["Rear electrical contribution depends on light reaching the rear surface.", "Ground reflectance, mounting and shading affect the extra output."],
		openQuestions: ["How much light is reflected toward the back?", "Are nearby surfaces or hardware blocking that view?"],
		whatWouldChangeMinds: ["Compare a matched system's front and rear light measurements and electricity production across seasons."],
		misconceptions: ["Having two active surfaces is not the same as getting full front-side light on both."],
		editorSummary: "The gain from a second active surface depends on how much light reaches it.",
		population: "Bifacial photovoltaic modules used in fixed or tracked arrays.",
		scope: "Explain why rear-side generation is a variable gain rather than an automatic doubling.",
		uncertainty: "Array geometry, panel response, inverter clipping and season affect the energy gain.",
		sources: [
			reference("Bifacial PV Performance Models", "Sandia National Laboratories PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/pv-research/bifacial-pv-project/bifacial-pv-performance-models/", "Describes how rear irradiance varies with ground reflectance, layout and nearby objects."),
			reference("Bifacial Photovoltaic Modules and Systems", "IEA Photovoltaic Power Systems Programme", "https://pvpmc.sandia.gov/app/uploads/sites/243/2022/11/Final-Report-IEA-PVPS-T13-14_2021-Bifacial-Photovoltaic-Modules-and-Systems.pdf", "Documents measured relationships between rear light and the reflectance of the underlying surface.")
		]
	}),
	solarEntry({
		slug: "why-might-a-solar-tracker-point-a-little-away-from-the-sun",
		title: "Why might a solar tracker point a little away from the sun?",
		bottomLine: "When the sun is low, pointing each row straight toward it can make that row cast a long shadow onto the next one. Some trackers turn back toward a flatter angle to reduce those shadows. A row then sees the sun less directly, but more of the array stays in the light.",
		stableCore: ["Backtracking trades some direct alignment for reduced shading between rows.", "Row spacing and the angle of the sun affect when shades overlap."],
		openQuestions: ["Do neighboring rows shade each other at the low sun angles?", "Is the angle difference intentional backtracking or another control mode?"],
		whatWouldChangeMinds: ["Compare the recorded positions and row shadows with the stated tracking strategy."],
		misconceptions: ["A tracker that is not exactly facing the sun is not necessarily malfunctioning."],
		editorSummary: "Backtracking changes alignment to reduce shadows between rows.",
		population: "Row-based solar arrays with single-axis trackers.",
		scope: "Explain the purpose of backtracking without prescribing hardware settings.",
		uncertainty: "Terrain and row spacing affect whether and how much backtracking improves energy yield.",
		sources: [
			reference("Single Axis Tracking", "Sandia National Laboratories PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/array-orientation/single-axis-tracking/", "Describes why trackers flatten out near morning and evening to reduce row-to-row shade."),
			reference("Slope-Aware Backtracking for Single-Axis Trackers", "National Renewable Energy Laboratory", "https://research-hub.nlr.gov/en/publications/slope-aware-backtracking-for-single-axis-trackers/", "Explains how terrain can change the backtracking needed to avoid shade.")
		]
	}),
	solarEntry({
		slug: "does-the-best-fixed-solar-panel-tilt-always-equal-the-local-latitude",
		title: "Does the best fixed solar panel tilt always equal the local latitude?",
		bottomLine: "No. Tilting near the local latitude is a rough starting point for annual energy in many settings. The best fixed angle depends on when light is available, nearby shade and which season matters most. A steeper angle can favor lower winter sun even if a flatter angle gives more energy over the year.",
		stableCore: ["Sun elevation varies with season as well as latitude.", "Maximizing annual energy and favoring production in a chosen season are different goals."],
		openQuestions: ["Is the goal yearly output, winter output or another time window?", "How do local weather and shade vary through the year?"],
		whatWouldChangeMinds: ["Compare energy across plausible orientations using local evidence and the same performance goal."],
		misconceptions: ["Latitude is an input to orientation decisions rather than an exact universal tilt."],
		editorSummary: "The most useful tilt depends on when the system needs to produce energy.",
		population: "Fixed-tilt photovoltaic arrays.",
		scope: "Explain the latitude heuristic and the role of local conditions and objectives.",
		uncertainty: "Several nearby angles can yield almost the same annual production at some locations.",
		sources: [
			reference("Solar Orientation for Solar Arrays and Panels", "Pacific Northwest National Laboratory", "https://basc.pnnl.gov/resource-guides/solar-orientation-solar-arrays-and-panels", "Shows wide near-optimal bands, with results that vary by climate, tilt and direction."),
			reference("Working on Solar Design and System Sizing", "University of Maryland Extension", "https://dev.extension.umd.edu/resource/working-solar-design-and-system-sizing-fs-2023-0655", "Discusses how annual and seasonal objectives can favor different angles.")
		]
	}),
	solarEntry({
		slug: "does-rain-always-remove-the-dirt-that-reduces-solar-panel-output",
		title: "Does rain always remove the dirt that reduces solar panel output?",
		bottomLine: "No. Rain can wash away some dust or other deposits, but the result depends on the deposit, the rainfall and the panel angle. Some deposits stick, and light rain can leave part of the layer in place. There is no single rainfall amount that guarantees a clean panel everywhere.",
		stableCore: ["Deposits can absorb or scatter light before it enters a panel.", "Rain can remove some deposits without restoring transmission completely."],
		openQuestions: ["What material accumulated on the panel?", "How much did panel transmission or weather-adjusted output recover after rain?"],
		whatWouldChangeMinds: ["Compare light transmission or normalized production before and after rain against a clean reference."],
		misconceptions: ["A rainfall record alone does not establish a reset to clean conditions."],
		editorSummary: "Rain can improve light transmission without removing all deposits.",
		population: "Outdoor photovoltaic modules subject to deposition and rain.",
		scope: "Explain partial natural cleaning without recommending a cleaning schedule.",
		uncertainty: "Site conditions, deposit type, rain and panel geometry make cleaning effects highly variable.",
		sources: [
			reference("Soiling Losses", "Sandia National Laboratories PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/shading-soiling-and-reflection-losses/soiling-losses/", "Explains why precipitation removes some types of soiling more readily than others."),
			reference("Soiling Inputs for the Kimber dust soiling model", "PV Performance Modeling Collaborative", "https://pvpmc.sandia.gov/download/9117/", "Describes field evidence for incomplete recovery after some rainfall events.")
		]
	}),
	solarEntry({
		slug: "does-higher-panel-efficiency-mean-more-annual-energy-from-two-arrays-with-the-same-rated-power",
		title: "Does higher panel efficiency guarantee more annual energy at the same rated power?",
		bottomLine: "No. Higher efficiency generally lets an array fit the same rated power into less panel area. Once both arrays have the same rated power, yearly production also depends on how they respond to actual light and temperature, how they are mounted and how much energy is lost in the rest of the system.",
		stableCore: ["Efficiency measures output relative to incident light on the module.", "Annual energy per rated kilowatt depends on production under a range of field conditions."],
		openQuestions: ["Are the systems being compared per square meter or per rated kilowatt?", "Were the light, temperature, equipment and operation comparable?"],
		whatWouldChangeMinds: ["Compare measured annual energy per rated kilowatt in matched conditions, separately from rated watts per panel area."],
		misconceptions: ["More watts per square meter does not guarantee more yearly energy per rated watt."],
		editorSummary: "Efficiency can save panel area without guaranteeing more annual energy per rated watt.",
		population: "PV arrays with equal DC nameplate power and potentially different module efficiency.",
		scope: "Separate rated power per panel area from annual measured energy per rated power.",
		uncertainty: "Technology, location, system configuration and year can alter the comparison.",
		sources: [
			efficiency("Defines conversion efficiency under specified light and temperature conditions."),
			reference("Evaluation of PV performance models and their impact on project risk", "Sandia National Laboratories", "https://www.sandia.gov/research/publications/details/evaluation-of-pv-performance-models-and-their-impact-on-project-risk-2010-12-01/", "Explains why annual yield per rated kilowatt varies with response to temperature and low light.")
		]
	})
];
