import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:13:00.000Z";
const topicSlug = "earth-and-geoscience";
const searchDatabases = ["USGS landslide research and technical publications, state geological surveys, and National Park Service monitoring guidance"];
const excludedEvidence = ["Exclude property-specific safety conclusions and forecasts for particular slopes."];

const types = (note: string) => researchSource("Landslide Types and Processes", "U.S. Geological Survey", 2004, "https://pubs.usgs.gov/fs/2004/3072/fs-2004-3072.html", "", note, "technical_reference", "supports", checkedAt);
const effects = (note: string) => researchSource("What are landslides & how can they affect me?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/landslide-hazards/what-are-landslides-how-can-they-affect-me", "", note, "technical_reference", "supports", checkedAt);
const slopeMonitoring = (note: string) => researchSource("Monitoring Slope Movements", "National Park Service", undefined, "https://www.nps.gov/articles/monitoring-slope-movements.htm", "", note, "technical_reference", "supports", checkedAt);
const nationalMapping = (note: string) => researchSource("U.S. Landslide Inventory and Susceptibility Map", "U.S. Geological Survey", undefined, "https://www.usgs.gov/tools/us-landslide-inventory-and-susceptibility-map", "", note, "technical_reference", "supports", checkedAt);
const northCarolina = (note: string) => researchSource("Geologic Hazards and Landslides", "North Carolina Geological Survey", undefined, "https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/nc-geological-survey/geologic-hazards-and-landslides", "", note, "technical_reference", "supports", checkedAt);
function landslideEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug,
		searchDatabases,
		excludedEvidence
	}, checkedAt);
}

export const landslidesClaims = [
	landslideEntry({
		slug: "is-a-rockfall-a-type-of-landslide",
		title: "Is a rockfall a type of landslide?",
		bottomLine: "Yes. Geologists use landslide as an umbrella term for several ways rock or soil moves downhill. In a rockfall, pieces break loose and fall, bounce or roll. In a slide in the narrower sense, a mass moves along a surface that separates it from the ground underneath.",
		stableCore: ["Falls and slides describe different types of motion.", "A single event can involve more than one type of movement."],
		openQuestions: ["Did the rock move along a surface before it fell?", "How did its movement change after it struck the slope?"],
		whatWouldChangeMinds: ["Use footage or mapped deposits and fracture surfaces to classify the movement in a particular event."],
		misconceptions: ["Rain-soaked soil is only one type of material that can move in a landslide."],
		editorSummary: "Rockfalls belong to the wider family of landslides.",
		population: "Rockfalls and slides on natural or altered slopes.",
		scope: "Distinguish the general landslide category from a sliding mechanism.",
		uncertainty: "Without a direct observation, more than one movement type may fit the deposits.",
		sources: [
			types("Classifies falls, topples, slides, spreads and flows by how material moves."),
			slopeMonitoring("Describes field observations of rockfalls and other slope movements in parks.")
		]
	}),
	landslideEntry({
		slug: "can-a-landslide-start-without-a-rainstorm",
		title: "Can a landslide start without a rainstorm?",
		bottomLine: "Yes. Earthquake shaking, erosion that removes support at the base of a slope, and excavation can all contribute to landslides. A slope may already be weak before one of these events sets it in motion.",
		stableCore: ["The condition of the slope sets the stage for failure.", "The last event before movement is only one part of the explanation."],
		openQuestions: ["What changed at the slope before it moved?", "Which signs of past movement or damage appeared earlier?"],
		whatWouldChangeMinds: ["Use documented timing, site history and slope measurements to distinguish candidate triggers."],
		misconceptions: ["The absence of a recent rainstorm does not rule out slope failure."],
		editorSummary: "Several forces besides rainfall can set a slope in motion.",
		population: "Landslides on natural and excavated slopes.",
		scope: "Separate a trigger from the conditions that made a slope prone to movement.",
		uncertainty: "A slide can have multiple contributing causes, and identifying the trigger can be difficult.",
		sources: [
			slopeMonitoring("Distinguishes gradual weakening from triggers such as earthquakes and stream erosion."),
			types("Lists excavation, river erosion and earthquake shaking among causes and triggers.")
		]
	}),
	landslideEntry({
		slug: "can-a-slope-fail-after-the-rain-has-stopped",
		title: "Can a slope fail after the rain has stopped?",
		bottomLine: "Yes. Rain can keep working its way through a hillside after it stops falling. Water pressure in buried gaps and pores can rise or stay high and reduce resistance to sliding. How long this takes depends on how water moves through the slope.",
		stableCore: ["Rainfall at the surface and water pressure underground can peak at different times.", "Drainage and the depth of the slide influence how long wet conditions persist."],
		openQuestions: ["How wet was the slope before the storm?", "Where can water reach or drain from the potential sliding surface?"],
		whatWouldChangeMinds: ["Compare rainfall, water pressure at several depths and ground movement during and after storms."],
		misconceptions: ["The end of surface rain does not imply an immediate return to earlier underground water conditions."],
		editorSummary: "Water pressure inside a slope can outlast the rain.",
		population: "Rain-affected slopes with water infiltration and subsurface drainage.",
		scope: "Explain delayed slope response rather than assign a waiting time after a storm.",
		uncertainty: "Some slopes respond quickly and others slowly; rain records alone do not reveal the delay.",
		sources: [
			researchSource("Debris-Flow Hazards in the United States", "U.S. Geological Survey", undefined, "https://store.usgs.gov/assets/yimages/PDF/205675.pdf", "", "Distinguishes rapid debris flows from slides that can occur after rainfall because of subsurface wetting.", "technical_reference", "supports", checkedAt),
			researchSource("Real-Time Monitoring for Potential Landslides", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/landslide-hazards/science/real-time-monitoring-potential-landslides", "", "Explains why field sensors track changes below ground as well as rainfall.", "technical_reference", "supports", checkedAt)
		]
	}),
	landslideEntry({
		slug: "can-a-landslide-move-too-slowly-to-see",
		title: "Can a landslide move too slowly to see?",
		bottomLine: "Yes. A hillside can shift so slowly that it looks still during a visit. Small changes can add up over months or years, bending roads, cracking structures or moving buried pipes. Repeated measurements can reveal motion that a single visit misses.",
		stableCore: ["Slope movement spans a wide range of speeds.", "Small changes can damage structures when they accumulate or differ across a foundation."],
		openQuestions: ["Over what period was movement measured?", "Are different parts of the slope moving at different rates?"],
		whatWouldChangeMinds: ["Use repeat surveys or sensors referenced to stable ground to measure displacement over time."],
		misconceptions: ["A lack of visible motion during one visit is not a measurement of long-term stability."],
		editorSummary: "Slow movement can accumulate enough to damage roads and pipes.",
		population: "Slow-moving landslides and infrastructure on or near them.",
		scope: "Distinguish a rate of movement from its cumulative effects.",
		uncertainty: "Movement can vary with conditions, so an earlier rate may not describe future behavior.",
		sources: [
			effects("Describes slow-moving landslides and cumulative damage to utilities and roads."),
			slopeMonitoring("Explains methods for measuring changes in slope position and movement.")
		]
	}),
	landslideEntry({
		slug: "is-a-debris-flow-just-a-muddy-flood",
		title: "Is a debris flow just a muddy flood?",
		bottomLine: "No. Water in a flood can look muddy even when it carries relatively little solid material. In a debris flow, rock, soil and water move together as a dense mixture. That mixture can carry large boulders and leave thick, poorly sorted deposits.",
		stableCore: ["A debris flow carries enough solid material to change how the mixture moves.", "The appearance of brown water alone does not identify the type of flow."],
		openQuestions: ["Were large rocks transported in the moving mixture?", "What did the deposits and margins look like after the event?"],
		whatWouldChangeMinds: ["Use observations of movement and the distribution of material in the deposits to classify the event."],
		misconceptions: ["Color alone cannot distinguish a debris flow from a sediment-bearing flood."],
		editorSummary: "The concentration of solid material changes how a debris flow moves.",
		population: "Sediment-rich floods and debris flows on slopes and in channels.",
		scope: "Compare the behavior of a debris mixture with that of flowing water carrying sediment.",
		uncertainty: "Flows can change along a channel, and some lie between the two categories.",
		sources: [
			types("Defines debris flow as rapid movement of a slurry of water and loose material."),
			northCarolina("Compares the behavior of slides and debris flows and describes deposits down slope.")
		]
	}),
	landslideEntry({
		slug: "can-a-short-storm-trigger-debris-flows-after-a-wildfire",
		title: "Can a short storm trigger debris flows after a wildfire?",
		bottomLine: "Yes. Intense rain can run off a burn scar and sweep loose material into channels, where it may build into a debris flow. A long spell of earlier rain is not required for this runoff-driven process.",
		stableCore: ["Rainfall intensity over short intervals can matter more than the storm total alone.", "Runoff can pick up sediment even when there has been little earlier rain."],
		openQuestions: ["How intense was the rain over the burned area?", "How much loose material was available along slopes and channels?"],
		whatWouldChangeMinds: ["Compare short-interval rainfall and recorded flows across watersheds with different burn severity and terrain."],
		misconceptions: ["A dry period before an intense storm does not prevent all postfire debris flows."],
		editorSummary: "Runoff can mobilize debris before a burned slope becomes saturated.",
		population: "Recently burned drainage basins exposed to intense rainfall.",
		scope: "Explain runoff-driven postfire debris flows without setting a universal trigger threshold.",
		uncertainty: "The rainfall needed varies with terrain, burn severity, material and recovery since the fire.",
		sources: [
			researchSource("Post-wildfire debris flows", "U.S. Geological Survey", undefined, "https://www.usgs.gov/publications/post-wildfire-debris-flows", "", "Summarizes observed flows from short storms with little or no antecedent rain.", "technical_reference", "supports", checkedAt),
			researchSource("Wildfire Debris Flow", "U.S. Geological Survey California Water Science Center", undefined, "https://ca.water.usgs.gov/wildfires/wildfires-debris-flow.html", "", "Describes surface erosion and runoff as common postfire debris flow mechanisms.", "technical_reference", "supports", checkedAt)
		]
	}),
	landslideEntry({
		slug: "does-an-empty-spot-on-a-landslide-inventory-mean-none-have-occurred-there",
		title: "Does an empty spot on a landslide inventory mean none have occurred there?",
		bottomLine: "No. An inventory records events or deposits someone found and mapped. A blank spot can mean there were no recorded landslides, or that the area was not surveyed well enough to detect them. Older deposits can also be buried or eroded.",
		stableCore: ["Inventories combine observations collected by different methods and at different times.", "A blank inventory cannot by itself establish that a place has never had landslides."],
		openQuestions: ["When and how was this area last mapped?", "Which sizes and types of landslide could that survey detect?"],
		whatWouldChangeMinds: ["Use coverage metadata, newer terrain data and field mapping to assess a blank area."],
		misconceptions: ["An inventory is a record of observations rather than a complete census of past slides."],
		editorSummary: "Blank inventory areas can reflect missing observations.",
		population: "Regional and national landslide inventories assembled from multiple surveys.",
		scope: "Interpret gaps in inventories of observed landslides.",
		uncertainty: "Mapping completeness can differ even between neighboring areas.",
		sources: [
			researchSource("Landslides across the United States: Occurrence, susceptibility, and data limitations", "U.S. Geological Survey", 2020, "https://www.usgs.gov/publications/landslides-across-united-states-occurrence-susceptibility-and-data-limitations", "", "Documents gaps and uneven coverage in United States landslide occurrence data.", "technical_reference", "supports", checkedAt),
			nationalMapping("Keeps mapped landslide places separate from the modeled susceptibility layer.")
		]
	}),
	landslideEntry({
		slug: "does-a-landslide-susceptibility-map-predict-when-a-slope-will-fail",
		title: "Does a landslide susceptibility map predict when a slope will fail?",
		bottomLine: "No. A susceptibility map shows where conditions make landslides more or less likely relative to other places. It does not show when a particular slope will move. Timing depends on triggers and changing conditions that a static map may not include.",
		stableCore: ["A susceptibility map estimates a spatial pattern.", "Forecasting a particular period requires information about triggers such as rainfall or shaking."],
		openQuestions: ["Which inputs and types of landslide does the map represent?", "Does it show where slides start, where they travel, or both?"],
		whatWouldChangeMinds: ["Check the map legend and model documentation for the time period, inputs and event types it actually represents."],
		misconceptions: ["A higher susceptibility color by itself is not a countdown or a probability for next week."],
		editorSummary: "Susceptibility maps describe where conditions favor landslides.",
		population: "Static regional landslide susceptibility products.",
		scope: "Separate relative geographic susceptibility from a time-specific forecast.",
		uncertainty: "Products differ in resolution, coverage and whether they account for material traveling downslope.",
		sources: [
			nationalMapping("Describes the national relative susceptibility layer and its relationship to mapped landslides."),
			researchSource("Statewide Landslide Information Database for Oregon: Background", "Oregon Department of Geology and Mineral Industries", undefined, "https://www.oregon.gov/dogami/slido/Pages/background.aspx", "", "Defines susceptibility as the modeled potential of an area to have landslides.", "technical_reference", "supports", checkedAt)
		]
	}),
	landslideEntry({
		slug: "can-lidar-reveal-old-landslides-under-trees",
		title: "Can lidar reveal old landslides under trees?",
		bottomLine: "Yes. Some laser pulses reach the ground through gaps in the leaves and branches. A terrain model built from ground returns can show the scar at the top of an old slide and uneven deposits below it, even where trees obscure those features in ordinary photographs.",
		stableCore: ["A bare-earth model filters out many returns from vegetation.", "The shape of the ground provides clues to old movement."],
		openQuestions: ["How many reliable ground returns reached the forest floor?", "Could a feature have formed through another process?"],
		whatWouldChangeMinds: ["Compare terrain forms with field observations, older imagery and mapped geologic units."],
		misconceptions: ["A feature visible in lidar does not by itself establish its age or show that it is active."],
		editorSummary: "Ground returns can expose landforms hidden in photographs.",
		population: "Bare-earth terrain models used to map landslides in forests.",
		scope: "Explain how lidar terrain supports identification of old landslide features.",
		uncertainty: "Dense cover, sparse returns, erosion and ambiguous landforms limit detection.",
		sources: [
			researchSource("Protocol for Inventory Mapping of Landslide Deposits from Light Detection and Ranging (Lidar) Imagery", "Oregon Department of Geology and Mineral Industries", 2009, "https://d3itl75cn7661p.cloudfront.net/dogami/dds/slido/sp-42_onscreen.pdf", "", "Describes how to recognize landslide deposits on lidar-derived terrain and account for ambiguous features.", "technical_reference", "supports", checkedAt),
			researchSource("Statewide Landslide Information Database for Oregon: Help", "Oregon Department of Geology and Mineral Industries", undefined, "https://www.oregon.gov/dogami/slido/Pages/help.aspx", "", "Documents the mapping methods and provenance included in Oregon's inventory.", "technical_reference", "supports", checkedAt)
		]
	}),
	landslideEntry({
		slug: "can-a-landslide-cause-flooding-by-blocking-a-river",
		title: "Can a landslide cause flooding by blocking a river?",
		bottomLine: "Yes. Debris can form a natural dam that backs water up and floods land upstream. If the water later cuts through the dam, stored water can rush downstream. Some dams remain in place, so downstream flooding depends on whether and how they fail.",
		stableCore: ["The obstruction and its later failure create different flood mechanisms.", "Dam material, channel geometry and the amount of stored water matter."],
		openQuestions: ["How much water can collect behind the blockage?", "Can water drain safely through, around or over it?"],
		whatWouldChangeMinds: ["Use channel surveys, measurements of the impoundment and observations of dam erosion to compare possible outcomes."],
		misconceptions: ["The initial drop in flow downstream does not prove that a blocked river poses no downstream flood hazard."],
		editorSummary: "A blockage can flood land upstream before any downstream release.",
		population: "Landslide debris that partially or completely blocks stream valleys.",
		scope: "Distinguish ponding upstream from flooding after a natural dam breaches.",
		uncertainty: "Failure timing and flood magnitude vary, and some blockages do not fail rapidly.",
		sources: [
			researchSource("The formation and failure of natural dams", "U.S. Geological Survey", 1988, "https://pubs.usgs.gov/publication/70013832", "", "Describes upstream inundation and downstream floods caused by the failure of natural dams.", "technical_reference", "supports", checkedAt),
			types("Identifies channel blockages and diversions as effects of material entering streams.")
		]
	}),
	landslideEntry({
		slug: "can-a-landslide-hit-flat-ground-below-a-steep-slope",
		title: "Can a landslide hit flat ground below a steep slope?",
		bottomLine: "Yes. A slide can start high on a slope and travel well beyond the steep ground. Debris flows can follow streams and spread across flatter areas as they slow down. The place where material starts moving and the area it can reach are different parts of the hazard.",
		stableCore: ["A runout zone is the area material travels through or reaches.", "Channels can carry debris beyond the foot of the slope."],
		openQuestions: ["Where could moving material enter a channel?", "What evidence shows how far earlier deposits reached?"],
		whatWouldChangeMinds: ["Compare field-mapped deposits and terrain with a runout model tested for the local material and volume."],
		misconceptions: ["A low slope angle at the point of impact does not show that debris cannot reach it."],
		editorSummary: "Material can travel well beyond the steep slope where it started.",
		population: "Areas below landslide sources, including valleys and flatter channel outlets.",
		scope: "Distinguish where slope movement begins from where debris can travel.",
		uncertainty: "Travel distance varies with terrain, flow volume, water and the material involved.",
		sources: [
			northCarolina("Describes long runout from steep source areas toward flatter lower slopes."),
			effects("Describes landslides with different flow behavior and impacts to areas near and below slopes.")
		]
	}),
	landslideEntry({
		slug: "does-slope-steepness-alone-tell-you-which-hillside-will-slide",
		title: "Does slope steepness alone tell you which hillside will slide?",
		bottomLine: "No. A steep slope increases the force pulling material downhill, but the strength and layout of the material also matter. A gentler slope with a weak, wet layer can give way while a steeper slope with stronger material stays in place.",
		stableCore: ["Slope failure depends on the balance between driving forces and resistance.", "Weak layers, groundwater and erosion can change that balance."],
		openQuestions: ["Are rock fractures or weak layers aligned with the slope?", "Can water build up along a potential sliding surface?"],
		whatWouldChangeMinds: ["Compare slope geometry, material strength and groundwater observations rather than rank hillsides by angle alone."],
		misconceptions: ["Hillsides with the same angle need not have the same stability."],
		editorSummary: "Slope angle is one part of a hillside's stability.",
		population: "Natural and modified hillsides with different geology and drainage.",
		scope: "Separate slope angle from material strength and subsurface conditions.",
		uncertainty: "Local weak layers or groundwater can be hard to detect in a broad terrain survey.",
		sources: [
			types("Lists the geologic, topographic and human factors that contribute to slope failure."),
			slopeMonitoring("Discusses how geologic features and changes in conditions contribute to slope movement.")
		]
	}),
	landslideEntry({
		slug: "do-new-ground-cracks-tell-you-when-a-landslide-will-happen",
		title: "Do new ground cracks tell you when a landslide will happen?",
		bottomLine: "No. New cracks can be evidence that ground is already deforming, but a crack alone cannot tell you when or whether it will move rapidly. Cracks can have other causes, and some landslides happen with no warning visible at the surface.",
		stableCore: ["Fresh cracks can be one clue to ground movement.", "The changing pattern and rate of deformation tell more than the appearance of a single crack."],
		openQuestions: ["Are the cracks widening or spreading?", "Do other observations point to the same area of movement?"],
		whatWouldChangeMinds: ["Use repeated deformation measurements and site context to test whether the cracks are related to slope movement."],
		misconceptions: ["Neither one crack nor the absence of visible cracks establishes the timing of failure."],
		editorSummary: "A crack can reveal deformation without forecasting failure.",
		population: "Visible cracks in and around potentially moving slopes.",
		scope: "Separate visible indicators of deformation from prediction of a rapid failure.",
		uncertainty: "Cracks have multiple causes, and some unstable slopes lack obvious surface indicators.",
		sources: [
			researchSource("Landslide Basics", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/landslide-hazards/science/landslide-basics", "", "Lists ground cracks as possible clues and notes that some slides occur without warning signs.", "technical_reference", "supports", checkedAt),
			slopeMonitoring("Describes observations and repeat measurements for monitoring actual slope movement.")
		]
	})
];
