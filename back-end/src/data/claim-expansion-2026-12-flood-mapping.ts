import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:48:26.000Z";
const topicSlug = "weather-and-forecasting";

export const floodMappingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-a-place-outside-femas-mapped-high-risk-flood-zone-still-flood",
		title: "Can a place outside FEMA’s mapped high-risk flood zone still flood?",
		bottomLine: "Yes. The high-risk boundary marks a specified level of modeled flood hazard. Areas outside it can still flood in larger events or from flooding that the map does not capture well, such as water pooling when local drainage is overwhelmed.",
		stableCore: [
			"FEMA maps distinguish high-risk areas from other areas rather than marking all unmapped flooding impossible.",
			"Lower mapped risk is a category, not a claim that inundation is impossible."
		],
		openQuestions: [
			"Which flood sources were included in the study?",
			"How recent are the map and terrain data?"
		],
		whatWouldChangeMinds: ["Check what the map covers and compare with local flooding records for the area."],
		misconceptions: ["Outside the high-risk boundary does not mean zero flood risk."],
		editorSummary: "FEMA maps distinguish high-risk areas from other areas rather than marking all unmapped flooding impossible.",
		population: "U.S. FEMA flood hazard maps.",
		scope: "Explain the limit of the high-risk boundary without making property-specific determinations.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Mapped zones cannot describe every event or every local drainage feature.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("What Is My Flood Zone?", "National Flood Insurance Program", undefined, "https://www.floodsmart.gov/flood-zones-and-maps/what-is-my-flood-zone", "", "Describes distinct risk levels outside the mapped high-risk zones.", "technical_reference", "supports", checkedAt),
			researchSource("Floods and Recurrence Intervals", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/floods-and-recurrence-intervals", "", "Explains that flood probabilities and estimates vary with conditions and records.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-base-flood-elevation-the-depth-of-water-above-the-ground",
		title: "Is a base flood elevation the depth of water above the ground?",
		bottomLine: "Usually no. A base flood elevation states how high the modeled floodwater surface is relative to a named height reference. Depth at a spot is the difference between that water level and the ground there. Both elevations need to use the same reference before you subtract them.",
		stableCore: [
			"Two sites can have the same modeled water level but different depths because their ground elevations differ.",
			"The depth beneath the same flood surface changes with the ground height."
		],
		openQuestions: [
			"What height reference is listed on the map?",
			"Is the number explicitly labeled depth rather than elevation?"
		],
		whatWouldChangeMinds: ["Check the legend and use ground and flood elevations expressed in the same vertical reference."],
		misconceptions: ["A map elevation of 20 feet does not mean every covered spot has 20 feet of water."],
		editorSummary: "Two sites can have the same modeled water level but different depths because their ground elevations differ.",
		population: "U.S. flood maps with base flood elevations or depth labels.",
		scope: "Distinguish elevation from local flood depth.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Small errors in ground or water elevation matter most where modeled water is shallow.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Protecting Manufactured Homes from Floods and Other Hazards: Flood Elevation and Depth", "Federal Emergency Management Agency", undefined, "https://www.fema.gov/sites/default/files/2020-08/fema_p85.pdf", "", "Distinguishes the base flood water-surface elevation from depth at the site.", "technical_reference", "supports", checkedAt),
			researchSource("How to Use a Flood Insurance Study: Glossary", "Federal Emergency Management Agency", undefined, "https://emilms.fema.gov/is_0274/groups/118.html", "", "Explains why the vertical datum shown in the flood study determines how elevations are read.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-flood-map-for-a-12-foot-river-level-say-the-river-will-reach-12-feet",
		title: "Does a flood map for a 12-foot river level say the river will reach 12 feet?",
		bottomLine: "No. The map shows where water could spread if the gauge reaches that level. A gauge reading tells you what has been observed, and a separate forecast estimates which levels may occur. These three pieces of information answer different questions.",
		stableCore: [
			"Inundation libraries commonly provide multiple maps tied to particular gauge levels.",
			"A scenario can be selected even when no flood is occurring."
		],
		openQuestions: [
			"Was the level selected as a scenario or taken from a current forecast?",
			"How closely are the forecast gauge and mapped river reach tied together?"
		],
		whatWouldChangeMinds: ["Check the observed or forecast level and the map labeled for that gauge before interpreting the scenario."],
		misconceptions: ["A selectable map is not itself a forecast for that river level."],
		editorSummary: "Inundation libraries commonly provide multiple maps tied to particular gauge levels.",
		population: "U.S. river flood inundation libraries.",
		scope: "Distinguish a modeled inundation scenario from a forecast or observation.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "A forecast can change, and a map is only as accurate as its inputs.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Flood Inundation Mapping Science", "U.S. Geological Survey", undefined, "https://www.usgs.gov/mission-areas/water-resources/science/flood-inundation-mapping-science", "", "Describes libraries of maps for a range of stages paired with observations and forecasts.", "technical_reference", "supports", checkedAt),
			researchSource("National Water Prediction Service", "NOAA", undefined, "https://coast.noaa.gov/digitalcoast/tools/floodmaps.html", "", "Explains how forecast levels can be compared with maps of modeled impacts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-mapped-floodway-the-same-as-the-whole-floodplain",
		title: "Is a mapped floodway the same as the whole floodplain?",
		bottomLine: "No. A floodway is the part of a mapped river floodplain set aside to convey the base flood. Land outside the floodway can still be inside the floodplain and can still be covered by floodwater.",
		stableCore: [
			"The part of the mapped floodplain outside the floodway is often called the flood fringe.",
			"Both parts of the floodplain can be covered during the same event."
		],
		openQuestions: [
			"Does the map show both the floodplain and floodway layers?",
			"Was a floodway delineated for this river reach?"
		],
		whatWouldChangeMinds: ["Read the two mapped boundaries separately before interpreting what a location is inside."],
		misconceptions: ["Outside a floodway does not necessarily mean outside the mapped floodplain."],
		editorSummary: "The part of the mapped floodplain outside the floodway is often called the flood fringe.",
		population: "U.S. riverine floodway maps.",
		scope: "Distinguish the floodway from the larger mapped area of inundation.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Some maps show a floodplain without a separately mapped floodway.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Floodway Analysis and Mapping", "Federal Emergency Management Agency", undefined, "https://www.fema.gov/sites/default/files/documents/fema_rm-floodway-analysis-and-mapping-nov-2023.pdf", "", "Defines the regulatory floodway and distinguishes it from the floodplain fringe.", "technical_reference", "supports", checkedAt),
			researchSource("How to Use a Flood Insurance Study: Glossary", "Federal Emergency Management Agency", undefined, "https://emilms.fema.gov/is_0274/groups/118.html", "", "Defines floodway and floodplain as separate mapping concepts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-mapped-flood-zone-change-even-if-no-new-flood-occurred-there",
		title: "Can a mapped flood zone change even if no new flood occurred there?",
		bottomLine: "Yes. Mapmakers can receive better elevation data, update the model or account for new roads and development. An updated flood boundary can therefore change because scientists know more about the site, because the landscape has changed, or both.",
		stableCore: [
			"Flood boundaries can be calculated from models rather than copied from a single historical event.",
			"The mapped line is tied to the inputs and conditions in the study."
		],
		openQuestions: [
			"Did the update use better terrain information, new hydrology or new infrastructure?",
			"Was the result a preliminary or final map?"
		],
		whatWouldChangeMinds: ["Compare the old and new study notes before attributing the difference to an actual change in flood likelihood."],
		misconceptions: ["A revised boundary does not require a new flood to have taken place first."],
		editorSummary: "Flood boundaries can be calculated from models rather than copied from a single historical event.",
		population: "Flood hazard maps that have been revised or restudied.",
		scope: "Explain how new information and physical changes can change a map.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "The reason for a particular revision depends on the documented study.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Updating Flood Maps Using GIS", "U.S. Geological Survey", undefined, "https://wa.water.usgs.gov/pubs/ofr/floodgis/", "", "Shows how updated elevation data and analysis can revise modeled inundation boundaries.", "technical_reference", "supports", checkedAt),
			researchSource("A Framework for the Review and Update Cycle of Flood Hazard Maps", "Natural Resources Canada", undefined, "https://natural-resources.canada.ca/science-data/science-research/natural-hazards/flood-mapping/framework-review-update-cycle-flood-hazard-maps", "", "Documents revisions based on new inputs and changes in land use, terrain and hydrology.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-100-year-rainfall-necessarily-produce-a-100-year-river-flood",
		title: "Does a 100-year rainfall necessarily produce a 100-year river flood?",
		bottomLine: "No. A rainfall statistic describes how unusual a depth of rain is over a stated duration and area. A river flood statistic describes how unusual a flow is at a river location. How much rain becomes river flow depends on where it fell, how wet the ground was and how water moved through the watershed.",
		stableCore: [
			"The peak river flow can respond to many rain bursts spread over time and space.",
			"A rainfall duration does not describe the timing of the largest river flow."
		],
		openQuestions: [
			"How much of the upstream area received intense rain?",
			"Were soils already wet or was water stored upstream?"
		],
		whatWouldChangeMinds: ["Compare the relevant rainfall frequency with the river’s own measured or estimated flood frequency."],
		misconceptions: ["Matching return periods are not a conversion rule between rainfall and river flow."],
		editorSummary: "The peak river flow can respond to many rain bursts spread over time and space.",
		population: "Rainfall frequency and river flood frequency estimates.",
		scope: "Distinguish the statistical events represented by rainfall and discharge.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "These estimates depend on the records, assumptions and conditions used at the locations.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Floods and Recurrence Intervals", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/floods-and-recurrence-intervals", "", "Explains why a rare rainfall event can produce a flood with a different probability.", "technical_reference", "supports", checkedAt),
			researchSource("The 100-Year Flood", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/100-year-flood", "", "Distinguishes return-period language applied to rainfall and river flooding.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-river-reach-its-highest-level-before-or-after-its-peak-flow",
		title: "Can a river reach its highest level before or after its peak flow?",
		bottomLine: "Yes. The crest is the highest water level at a gauge. Peak discharge is the greatest volume of water passing per second. They often occur close together, but downstream water backing up can raise the level without producing the greatest flow at that time.",
		stableCore: [
			"Water level and volume per second are different quantities.",
			"Downstream water levels can affect local stage independently of local discharge."
		],
		openQuestions: [
			"Is the place affected by backwater from a downstream river, tide or obstruction?",
			"Are separate times listed for peak stage and peak flow?"
		],
		whatWouldChangeMinds: ["Check the two time series rather than assuming their peaks coincide."],
		misconceptions: ["The tallest crest is not automatically the moment of highest discharge."],
		editorSummary: "Water level and volume per second are different quantities.",
		population: "River gauges with time series for water level and discharge.",
		scope: "Explain how stage and discharge can peak at different times.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "The size and timing of any difference depend on local channel conditions.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Basic Hydrologic Concepts", "National Weather Service", undefined, "https://training.weather.gov/nwstc/Hydrology/HYDRO/BHModule/BH-unit1.HTML", "", "Defines a flood crest in terms of stage and distinguishes it from discharge.", "technical_reference", "supports", checkedAt),
			researchSource("Flood Studies for North Branch Kishwaukee River", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/ha/496/plate-1.pdf", "", "Documents how variable backwater can separate the timing of peak level and peak discharge.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-scientists-tell-how-high-a-flood-reached-after-the-water-recedes",
		title: "How can scientists tell how high a flood reached after the water recedes?",
		bottomLine: "Floodwater can leave lines of mud, seeds or debris on posts, trees and buildings. Surveying several of these high-water marks gives evidence of the water level near the peak. Researchers compare marks because waves, splashes and material movement can make one mark misleading.",
		stableCore: [
			"High-water marks show the height reached near specific locations.",
			"A mark may survive after instruments or direct observations are unavailable."
		],
		openQuestions: [
			"Are several nearby marks consistent with one another?",
			"Is there an observation or gauge record to check them against?"
		],
		whatWouldChangeMinds: ["Compare multiple surveyed marks and their uncertainty before estimating the local peak."],
		misconceptions: ["One debris line is not always a precise measurement of the peak water surface."],
		editorSummary: "High-water marks show the height reached near specific locations.",
		population: "Field surveys after river or coastal floods.",
		scope: "Explain how high-water marks are interpreted.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Marks can fade, be removed, or reflect local effects rather than the wider flood.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("High-Water Marks", "U.S. Geological Survey", undefined, "https://www.usgs.gov/mission-areas/water-resources/science/high-water-marks", "", "Describes common high-water marks and how their reliability differs.", "technical_reference", "supports", checkedAt),
			researchSource("Identifying and Preserving High-Water Mark Data", "U.S. Geological Survey", 2016, "https://pubs.usgs.gov/publication/tm3A24", "", "Explains how surveyors assess the reliability and uncertainty of different marks.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-river-gauge-reading-of-10-feet-mean-the-river-is-10-feet-deep",
		title: "Does a river gauge reading of 10 feet mean the river is 10 feet deep?",
		bottomLine: "No. Stage is the water surface height relative to a reference chosen for that gauge. Depth is the distance from the surface down to the bed at a particular point. A gauge’s zero does not have to be at the bottom of the river.",
		stableCore: [
			"The stage reference can differ from one gauge to the next.",
			"Stage can be positive without describing the depth in any particular part of the channel."
		],
		openQuestions: [
			"Is the number a stage, an elevation in a shared reference, or a measured depth?",
			"Where is the bed relative to the gauge’s reference point?"
		],
		whatWouldChangeMinds: ["Use a bed elevation at the chosen location to interpret depth rather than reading it directly from stage."],
		misconceptions: ["Equal stage numbers at two gauges do not establish equal channel depths."],
		editorSummary: "The stage reference can differ from one gauge to the next.",
		population: "River gauges reporting stage relative to local references.",
		scope: "Distinguish gauge stage from channel depth.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Channel depth can vary across the river and change as the bed erodes or fills.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Streamgaging Frequently Asked Questions", "U.S. Geological Survey", undefined, "https://mn.water.usgs.gov/infodata/FAQStreamgaging.htm", "", "Explains gauge reference points and why stage may not match channel depth.", "technical_reference", "supports", checkedAt),
			researchSource("National Weather Service Glossary: Stage", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=STAGE", "", "Defines gauge height and distinguishes it from other flood-related levels.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-flood-extent-map-also-a-map-of-how-deep-the-water-will-be",
		title: "Is a flood extent map also a map of how deep the water will be?",
		bottomLine: "No. An extent map shows where a modeled flood could spread. A depth map estimates how far the surface is above the ground at each point. Two places within the same shaded area can therefore have very different depths.",
		stableCore: [
			"A single-color flood footprint can contain both shallow and deeper water.",
			"Flood depth estimates are usually shown in a separate map layer or legend."
		],
		openQuestions: [
			"Does the legend describe a footprint, a depth range, or a water elevation?",
			"Is the map tied to one particular river stage?"
		],
		whatWouldChangeMinds: ["Look for a depth layer specific to the same scenario before comparing places within the footprint."],
		misconceptions: ["The flood outline alone does not say how deep the water is at a point."],
		editorSummary: "A single-color flood footprint can contain both shallow and deeper water.",
		population: "Model-derived river flood maps with extent or depth layers.",
		scope: "Distinguish the area covered from depth across that area.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Depth estimates depend on modeled water levels and the resolution of terrain elevations.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Flood Inundation Mapping Science", "U.S. Geological Survey", undefined, "https://www.usgs.gov/mission-areas/water-resources/science/flood-inundation-mapping-science", "", "Explains how modeled water levels and ground elevations produce inundation extents and depths.", "technical_reference", "supports", checkedAt),
			researchSource("Flood-Inundation Maps for the Cuyahoga River at Jaite, Ohio, 2024", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/sir20245115/full", "", "Documents separate flood-extent polygons and depth grids for a river reach.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-water-level-on-a-coastal-flood-map-always-just-the-storm-tide",
		title: "Is the water level on a coastal flood map always just the storm tide?",
		bottomLine: "No. A coastal stillwater elevation describes the water level without individual wave peaks. Where wave effects are mapped, the base flood elevation can also reflect wave height or runup. The map and its supporting study identify which quantities were modeled.",
		stableCore: [
			"The height of breaking waves and runup can vary across different coastal settings.",
			"Stillwater level and wave effects are distinct elements of a coastal study."
		],
		openQuestions: [
			"Does the study show a stillwater level, a base flood elevation, or both?",
			"Is there a mapped area of wave action?"
		],
		whatWouldChangeMinds: ["Read the flood study and its wave information before treating a mapped elevation as a tide measurement."],
		misconceptions: ["A modeled coastal flood elevation is not necessarily just the water level a tide gauge would record."],
		editorSummary: "The height of breaking waves and runup can vary across different coastal settings.",
		population: "Coastal flood maps that represent stillwater and wave effects.",
		scope: "Distinguish a coastal gauge-level concept from wave-inclusive modeled elevations.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Wave effects depend on coastal shape, exposure and the method used in the study.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Coastal Construction Manual", "Federal Emergency Management Agency", undefined, "https://www.fema.gov/sites/default/files/2020-08/fema55_voli_combined.pdf", "", "Distinguishes coastal stillwater elevations and map treatment of wave height and runup.", "technical_reference", "supports", checkedAt),
			researchSource("How to Use a Flood Insurance Study: Glossary", "Federal Emergency Management Agency", undefined, "https://emilms.fema.gov/is_0274/groups/118.html", "", "Defines flood study terms that distinguish coastal water levels and wave effects.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-reaching-a-rivers-action-stage-mean-it-has-already-reached-flood-stage",
		title: "Does reaching a river’s action stage mean it has already reached flood stage?",
		bottomLine: "No. Action stage is a threshold for getting ready for possible impacts. Flood stage is a separate local level at which water starts to cause flooding impacts. Their values depend on the gauge and the area it represents.",
		stableCore: [
			"The severity thresholds at a gauge are tied to impacts in the surrounding area.",
			"The national terminology does not imply a single numerical threshold across rivers."
		],
		openQuestions: [
			"Which gauge and threshold does the alert refer to?",
			"Does the gauge publish both action and flood stage?"
		],
		whatWouldChangeMinds: ["Use the local gauge’s reported categories before interpreting a threshold value."],
		misconceptions: ["An action stage notification is not the same as a report of flooding at flood stage."],
		editorSummary: "The severity thresholds at a gauge are tied to impacts in the surrounding area.",
		population: "U.S. National Weather Service stage thresholds at river gauges.",
		scope: "Distinguish the two labels without interpreting an active emergency.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "Thresholds are local and not all gauges use the same categories.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("NOAA River Gauges: Flood Categories", "NOAA", undefined, "https://mapservices.weather.noaa.gov/eventdriven/rest/services/water/riv_gauges/MapServer", "", "Defines the action threshold and flood categories separately.", "technical_reference", "supports", checkedAt),
			researchSource("National Weather Service Glossary: Stage", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=STAGE", "", "Defines flood-related stages and notes that their reference points differ.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-flood-map-boundary-exact-enough-to-locate-flooding-to-the-nearest-step",
		title: "Is a flood-map boundary exact enough to locate flooding to the nearest step?",
		bottomLine: "No. A line on a digital map can look precise even when the water and ground heights used to draw it are uncertain. A small elevation difference can shift a modeled flood boundary noticeably across very flat land.",
		stableCore: [
			"The precision of a drawn line is not the accuracy of the underlying terrain or water estimates.",
			"The same vertical uncertainty can affect flat terrain more than steep terrain."
		],
		openQuestions: [
			"What terrain resolution and water model were used?",
			"How steep is the ground near the boundary?"
		],
		whatWouldChangeMinds: ["Compare the line with the study’s uncertainty, terrain detail and other observations near the site."],
		misconceptions: ["Zooming in on a boundary does not make the underlying estimate more accurate."],
		editorSummary: "The precision of a drawn line is not the accuracy of the underlying terrain or water estimates.",
		population: "Locations close to modeled flood inundation boundaries.",
		scope: "Explain how elevation and model uncertainty affect a mapped edge.",
		excludedEvidence: ["Exclude determining a specific property’s flood risk or making decisions during a current flood from this general explanation."],
		uncertainty: "The potential shift depends on the terrain and on errors in the flood study inputs.",
		searchDatabases: ["Public FEMA flood map guidance, USGS flood studies and NOAA river forecasting documentation"],
		sources: [
			researchSource("Updating Flood Maps Using GIS", "U.S. Geological Survey", undefined, "https://wa.water.usgs.gov/pubs/ofr/floodgis/", "", "Shows how elevation uncertainty can translate into uncertainty around the edge of mapped inundation.", "technical_reference", "supports", checkedAt),
			researchSource("Flood-Inundation Maps for the Cuyahoga River at Jaite, Ohio, 2024", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/sir20245115/full", "", "Describes the combination of modeled flood surfaces and lidar terrain used to draw inundation maps.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
