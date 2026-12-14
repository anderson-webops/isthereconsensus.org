import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:26:46.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const sewerBasics = (note: string) => reference("Combined Sewer Overflow Basics", "U.S. Environmental Protection Agency", "https://www.epa.gov/npdes/combined-sewer-overflow-basics", note);
const hydrology = (note: string) => reference("Storm Water Management Model Reference Manual Volume I: Hydrology", "U.S. Environmental Protection Agency", "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100NYRA.TXT", note);
const roadDrainage = (note: string) => reference("Urban Drainage Design (HEC-22), 4th edition", "Federal Highway Administration", "https://www.fhwa.dot.gov/engineering/hydraulics/pubs/hif24006.pdf", note);
const ponds = (note: string) => reference("Overview for stormwater ponds", "Minnesota Pollution Control Agency", "https://stormwater.pca.state.mn.us/overview_for_stormwater_ponds", note);

function stormwaterEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["Federal and state drainage and stormwater publications, municipal references, and urban hydrology literature"],
		excludedEvidence: ["Exclude site-specific flood forecasts, infrastructure design instructions and conclusions about whether a particular discharge is safe."]
	}, checkedAt);
}

export const stormwaterSystemsClaims = [
	stormwaterEntry({
		slug: "does-water-from-every-street-drain-go-to-a-sewage-treatment-plant",
		title: "Does water from every street drain go to a sewage treatment plant?",
		bottomLine: "No. In a separate storm sewer system, street runoff often goes to a local stream or other waterway. It may pass through stormwater controls along the way. In a combined system, street runoff and household wastewater share pipes and normally head toward a treatment plant.",
		stableCore: ["Storm sewers and sanitary sewers serve different purposes where the networks are separate.", "A street grate alone does not identify the system it drains into."],
		openQuestions: ["Is the local sewer system combined or separate?", "Do stormwater controls intercept this drainage route?"],
		whatWouldChangeMinds: ["Use utility maps and system descriptions to verify the destination of a particular inlet."],
		misconceptions: ["Water entering a storm drain is not necessarily treated like household wastewater."],
		editorSummary: "A street drain's destination depends on the network it connects to.",
		population: "Municipal drainage and sewer systems with street inlets.",
		scope: "Distinguish separate storm drainage from combined sewer routing.",
		uncertainty: "Some cities use both systems in different service areas, and treatment varies.",
		sources: [
			sewerBasics("Distinguishes separate storm drainage and combined systems and describes their usual discharge routes."),
			reference("Runoff: Surface and Overland Water Runoff", "U.S. Geological Survey", "https://www.usgs.gov/water-science-school/science/runoff-surface-and-overland-water-runoff", "Illustrates how street runoff can travel through storm pipes to streams.")
		]
	}),
	stormwaterEntry({
		slug: "why-can-a-combined-sewer-overflow-during-heavy-rain",
		title: "Why can a combined sewer overflow during heavy rain?",
		bottomLine: "A combined sewer shares capacity between storm runoff and wastewater. During a wet event, the incoming flow can exceed what the pipes, storage or treatment plant can handle. Where a combined sewer overflow occurs, some of the mixture leaves the system before completing normal treatment.",
		stableCore: ["Combined sewer flow can increase quickly during storms.", "Capacity limits can occur at different points in the system."],
		openQuestions: ["How much runoff entered and when did it arrive?", "What storage and treatment capacity was available during the event?"],
		whatWouldChangeMinds: ["Compare verified rainfall, collection-system flows and overflow records for the event."],
		misconceptions: ["A combined sewer overflow is not simply an ordinary discharge of treated water."],
		editorSummary: "Storm runoff and wastewater compete for capacity in a combined sewer.",
		population: "Combined sewer systems subject to wet-weather flows.",
		scope: "Explain why combined systems can overflow without setting an event threshold.",
		uncertainty: "The point at which any individual system overflows depends on previous conditions and system capacity.",
		sources: [
			sewerBasics("Describes wet-weather capacity limits and untreated or partially treated overflows."),
			reference("Municipal Wastewater", "U.S. Environmental Protection Agency", "https://www.epa.gov/npdes/municipal-wastewater", "Places combined sewer overflow in the context of different municipal sewer designs.")
		]
	}),
	stormwaterEntry({
		slug: "can-rain-increase-flow-in-a-separate-sanitary-sewer",
		title: "Can rain increase flow in a separate sanitary sewer?",
		bottomLine: "Yes. A sanitary sewer is intended to carry wastewater, but rain can still enter through unwanted connections or openings. Groundwater can also seep through leaks after soils become wet. Direct inflow can respond quickly to a storm; infiltration can persist after the rain ends.",
		stableCore: ["Inflow and infiltration are two routes for extra water to reach a sewer.", "The flow in a separate sanitary sewer can change without an equivalent change in household wastewater production."],
		openQuestions: ["Did flow increase immediately or remain high after the storm?", "Are there other reasons sewage flow would change at the same time?"],
		whatWouldChangeMinds: ["Compare monitoring records from wet and dry periods and use inspections to separate possible sources."],
		misconceptions: ["A separate network's intended use does not prove that rain-related water never enters it."],
		editorSummary: "Unwanted water can raise sanitary sewer flows during or after a storm.",
		population: "Separate sanitary sewer networks during wet weather.",
		scope: "Distinguish planned connections from unintended water entry.",
		uncertainty: "The timing and amount of flow depend on local groundwater, network condition and connections.",
		sources: [
			reference("Municipal Wastewater", "U.S. Environmental Protection Agency", "https://www.epa.gov/npdes/municipal-wastewater", "Explains why separately designed sanitary sewers can still receive wet-weather flows."),
			hydrology("Distinguishes direct inflow from subsurface infiltration and accounts for their timing.")
		]
	}),
	stormwaterEntry({
		slug: "why-are-some-stormwater-ponds-dry-between-storms",
		title: "Why are some stormwater ponds dry between storms?",
		bottomLine: "Some basins are meant to store runoff temporarily and release it slowly, then return to a mostly dry condition. A wet pond is intended to keep a pool between storms, often with extra space above it for incoming runoff. Both can provide temporary storage, so the label alone is less informative than how the basin operates.",
		stableCore: ["A dry detention basin normally drains down after the event.", "A wet pond keeps a permanent pool under normal design conditions."],
		openQuestions: ["Does the basin have a normal permanent pool?", "How much extra storage is available when the next storm starts?"],
		whatWouldChangeMinds: ["Use the facility description and water-level history to distinguish intended operation from an unusual condition."],
		misconceptions: ["A basin that is dry between storms is not necessarily broken."],
		editorSummary: "Some basins are designed to empty; wet ponds normally keep a pool.",
		population: "Dry detention basins and wet stormwater ponds.",
		scope: "Compare intended between-storm water levels without assuming uniform terminology.",
		uncertainty: "Soil, groundwater, drought and facility condition can influence what is visible on a single visit.",
		sources: [
			ponds("Distinguishes dry ponds from wet pond designs with a permanent pool and additional storage."),
			reference("Stormwater glossary", "King County, Washington", "https://cdn.kingcounty.gov/so-so/dept/dnrp/nature-recreation/environment-ecology-conservation/stormwater-surface-water-management/stormwater-glossary", "Defines temporary detention storage and delayed release.")
		]
	}),
	stormwaterEntry({
		slug: "can-a-detention-basin-lower-peak-flow-without-much-reduction-in-total-runoff",
		title: "Can a detention basin lower peak flow without much reduction in total runoff?",
		bottomLine: "Yes. Holding water and letting it out more slowly spreads the discharge over a longer time. If little water seeps into the ground or otherwise leaves the measured flow, nearly the same total volume can still pass the outlet at a lower maximum rate.",
		stableCore: ["Peak flow is the highest rate; volume sums the flow over time.", "Delayed release changes timing even if it does not remove much water."],
		openQuestions: ["Does the facility primarily store and release water or also absorb it into the soil?", "Is the full discharge period included in the volume measurement?"],
		whatWouldChangeMinds: ["Compare complete inflow and outflow records to see changes in peak, timing and volume separately."],
		misconceptions: ["A lower peak does not automatically mean fewer total gallons pass downstream."],
		editorSummary: "A facility can delay runoff without removing much of its volume.",
		population: "Stormwater detention facilities that release stored water.",
		scope: "Distinguish a change in peak discharge from a change in event volume.",
		uncertainty: "Actual volume changes depend on infiltration, evaporation, water reuse and other losses.",
		sources: [
			ponds("Explains why dry ponds can provide peak control without receiving runoff volume reduction credit."),
			hydrology("Distinguishes peak flow calculations from runoff volume and other stormwater quantities.")
		]
	}),
	stormwaterEntry({
		slug: "can-two-neighborhoods-with-the-same-amount-of-pavement-send-different-runoff-to-storm-drains",
		title: "Can neighborhoods with the same amount of pavement send different runoff to storm drains?",
		bottomLine: "Yes. A paved area that drains straight into a gutter or pipe can send water to the outlet quickly. Another equally large area might drain across soil, where some water can spread out, soak in or wait in small depressions. The connections can matter as much as which surfaces are paved.",
		stableCore: ["Total impervious area does not identify what is directly connected to a drain.", "Runoff from an indirectly connected surface can still reach the network."],
		openQuestions: ["Where does water go after leaving each paved surface?", "Does the intervening ground absorb water under this storm's conditions?"],
		whatWouldChangeMinds: ["Compare mapped drainage connections and measured responses to similar rainfall."],
		misconceptions: ["Equal percentages of impervious surface do not guarantee the same amount or timing of runoff at the outlet."],
		editorSummary: "Drainage connections influence how quickly paved-area runoff reaches the network.",
		population: "Urban catchments with paved surfaces and different drainage connections.",
		scope: "Separate total paved area from runoff-producing connections to the drainage system.",
		uncertainty: "Wet soil, large storms and limited infiltration can reduce the effect of disconnected areas.",
		sources: [
			reference("Hydrologic study of green infrastructure in poorly drained urbanized soils at RecoveryPark, Detroit, Michigan, 2014–21", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/sir20245018/full", "Documents the distinction between total and directly connected impervious area."),
			reference("Quantifying the success of stormwater control measure networks using effective imperviousness", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/70268726", "Explains why physical connection alone can differ from measured watershed response.")
		]
	}),
	stormwaterEntry({
		slug: "can-water-flow-past-a-street-drain-that-is-not-clogged",
		title: "Can water flow past a street drain that is not clogged?",
		bottomLine: "Yes. A drain on a sloping street may catch only part of the water moving along the gutter. Some water can pass the opening and keep going even while the grate is clear. How much bypasses depends on the flow, the street slope and the shape and position of the inlet.",
		stableCore: ["Inlet capture and pipe capacity are different limits.", "Water on a slope can continue to another inlet farther downhill."],
		openQuestions: ["Is the drain on a slope or at the bottom of a dip?", "How wide and fast is the flow along the curb?"],
		whatWouldChangeMinds: ["Compare observations of water flowing past the inlet with verified information on its condition and geometry."],
		misconceptions: ["Flow passing a grate is not proof that the grate or pipe is blocked."],
		editorSummary: "On a sloping street, an open drain may capture only part of the gutter flow.",
		population: "Street drainage inlets on grades.",
		scope: "Explain bypass at a working inlet rather than diagnose a flooded street.",
		uncertainty: "Clogging can also reduce capture, and multiple factors can occur simultaneously.",
		sources: [
			roadDrainage("Describes partial interception and downstream bypass at on-grade roadway inlets."),
			reference("Introduction to Highway Hydraulics", "Federal Highway Administration", "https://www.fhwa.dot.gov/engineering/hydraulics/pubs/hds4intr.pdf", "Separates total from partial interception and compares different inlet settings.")
		]
	}),
	stormwaterEntry({
		slug: "why-can-high-tide-slow-street-drainage-even-with-open-storm-pipes",
		title: "Why can high tide slow street drainage even with open storm pipes?",
		bottomLine: "A gravity-fed pipe drains because water upstream has enough height to move toward a lower water level at the outlet. When the receiving water rises at high tide, that difference shrinks. The system can drain more slowly even with a clear pipe; in some systems water can also back up.",
		stableCore: ["The water level beyond the outlet affects the drainage network.", "A long high tide can keep drainage slow after the heaviest rain has passed."],
		openQuestions: ["Where does the pipe discharge relative to the tidal water level?", "Is discharge assisted by pumps or protected from reverse flow?"],
		whatWouldChangeMinds: ["Compare tidal levels, street ponding and outflow timing for storms in the relevant drainage area."],
		misconceptions: ["Standing water after a coastal rain does not by itself establish a pipe blockage."],
		editorSummary: "Higher water at the outlet reduces the drop that drives gravity drainage.",
		population: "Coastal gravity drainage networks with outlets to tidal waters.",
		scope: "Describe how elevated receiving-water levels can limit drainage.",
		uncertainty: "Local elevations, controls, rainfall and timing determine whether slower drainage causes flooding.",
		sources: [
			reference("Understanding Stormwater Inundation", "NOAA Office for Coastal Management", "https://coast.noaa.gov/stormwater-floods/understand", "Explains how coastal water levels at outfalls can impede drainage or drive backflow."),
			reference("High Tides Affect Drainage Systems", "City of Charleston, South Carolina", "https://charleston-sc.gov/1999/High-Tides-Affect-Drainage-Systems", "Illustrates the reduced water-level difference at a local tidal discharge.")
		]
	}),
	stormwaterEntry({
		slug: "is-the-slowest-route-to-a-storm-drain-outlet-always-the-longest",
		title: "Is the slowest route to a drainage outlet always the longest?",
		bottomLine: "No. A short route over flat grass can take longer than a longer route down a steep gutter or through a channel. Engineers use the path with the longest estimated travel time when they estimate a drainage area's time of concentration at an outlet.",
		stableCore: ["Travel time depends on velocity as well as distance.", "A route can include segments with very different flow conditions."],
		openQuestions: ["What surfaces and slopes does the water cross?", "Where does the flow change from spreading across the ground to moving in a channel?"],
		whatWouldChangeMinds: ["Compare travel-time estimates for alternative paths under the same hydrologic assumptions."],
		misconceptions: ["The point farthest away on a map is not necessarily the last to contribute runoff."],
		editorSummary: "The slowest drainage path is determined by time rather than distance alone.",
		population: "Drainage basins with mixed paved, vegetated and channelized flow paths.",
		scope: "Explain the time-based meaning of the hydraulically remote point.",
		uncertainty: "Estimated travel times depend on runoff conditions, roughness and how the drainage network is represented.",
		sources: [
			roadDrainage("Discusses time of concentration and changes in flow behavior along drainage paths."),
			reference("Stormwater Collection Systems", "City of Stillwater, Oklahoma", "https://stillwaterok.gov/DocumentCenter/View/1567/City-of-Stillwater-Design-and-Construction-Standards---Adopted-2018-PDF", "Breaks travel time into segments and describes effects of surface, slope and type of channel.")
		]
	}),
	stormwaterEntry({
		slug: "does-the-first-runoff-always-carry-most-of-a-storms-pollution",
		title: "Does the first runoff always carry most of a storm's pollution?",
		bottomLine: "No. Early runoff can carry high concentrations as it washes material off surfaces. But total pollutant mass depends on how much water flows as well as on its concentration. A small early flow can have the highest concentration while a bigger later flow carries more of the total mass.",
		stableCore: ["An early concentration spike and an early share of total mass are different measures.", "Timing can differ by storm, pollutant and drainage area."],
		openQuestions: ["Was the result measured as concentration or cumulative mass?", "Did monitoring capture the complete storm, including high flows after the first sample?"],
		whatWouldChangeMinds: ["Compare concentration and flow over complete events to assess the fraction carried by the early runoff."],
		misconceptions: ["The dirtiest-looking or most concentrated sample does not establish which part of a storm transported the most material."],
		editorSummary: "High early concentration does not always mean most mass left early.",
		population: "Stormwater runoff sampled over complete events in urban catchments.",
		scope: "Separate concentration-based from mass-based first flush.",
		uncertainty: "Published definitions of first flush vary, as does its occurrence across events and pollutants.",
		sources: [
			reference("Review on uncertainty of the first-flush phenomenon in diffuse pollution control", "Applied Water Science", "https://link.springer.com/article/10.1007/s13201-019-1127-1", "Distinguishes concentration and mass-based definitions and discusses variability."),
			reference("First Flush Stormwater Runoff in Urban Catchments: A Bibliometric and Comprehensive Review", "Hydrology", "https://www.mdpi.com/2306-5338/9/4/63", "Explains why mass-based first flush depends on both concentrations and flow.")
		]
	}),
	stormwaterEntry({
		slug: "does-all-water-entering-a-bioretention-bed-soak-into-the-ground",
		title: "Does all water entering a planted stormwater bed soak into the ground?",
		bottomLine: "No. In a bioretention bed, water can pass through the planted soil mix and then leave through a pipe beneath it. Some beds allow water to seep into the surrounding soil, while others have a liner that prevents it. A large storm can also send water out by an overflow.",
		stableCore: ["Passing through filter material is different from infiltrating native soil.", "An underdrain can carry water out after it has passed through the bed."],
		openQuestions: ["Does the bed have a liner or an underdrain?", "Did runoff reach the overflow during the event?"],
		whatWouldChangeMinds: ["Compare the facility's design with measured inflow, piped discharge and other water pathways."],
		misconceptions: ["A planted surface alone does not show where all incoming water goes."],
		editorSummary: "Filtered stormwater can leave through a drain rather than enter native soil.",
		population: "Stormwater bioretention facilities with various outlet and infiltration arrangements.",
		scope: "Distinguish passage through filter media from infiltration below the built facility.",
		uncertainty: "The share going each way depends on construction, water levels, soil and event size.",
		sources: [
			reference("Bioretention Design Handbook: Designing Holistic Bioretention for Performance and Longevity", "U.S. Environmental Protection Agency", "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1018SVQ.TXT", "Describes overflow, underdrain and native-soil infiltration as different pathways."),
			reference("Massachusetts Stormwater Management Handbook", "Massachusetts Department of Environmental Protection", "https://www.mass.gov/doc/massachusetts-stormwater-management-handbook/download", "Distinguishes lined filtering facilities with underdrains from designs intended for infiltration.")
		]
	}),
	stormwaterEntry({
		slug: "can-a-citys-storm-drains-send-water-across-a-natural-watershed-boundary",
		title: "Can a city's storm drains send water across a natural watershed boundary?",
		bottomLine: "Yes. A natural watershed boundary describes which way surface water flows over the land. A storm drain can intercept that water and carry it underground to a different outlet. In a city, a map of ground elevation alone may therefore miss some of the places that supply runoff to an outlet.",
		stableCore: ["Topography establishes a surface drainage divide.", "Built pipes can route collected water across the surface divide."],
		openQuestions: ["Where does the pipe actually discharge?", "Do the same routes apply when the network has more flow than it can carry?"],
		whatWouldChangeMinds: ["Compare the surface drainage area with confirmed pipe connections and the location of the receiving outlet."],
		misconceptions: ["Being on one side of a surface divide does not prove that piped runoff goes to the same stream."],
		editorSummary: "Underground pipes can route runoff differently from the ground surface.",
		population: "Urban basins with storm sewers and surface runoff pathways.",
		scope: "Distinguish pipe-network drainage areas from topographic drainage areas.",
		uncertainty: "Connections and overflow routes can affect the contributing area differently during large and small storms.",
		sources: [
			hydrology("Notes that drainage boundaries defined solely by topography can be wrong in urban settings."),
			reference("Drainage Area", "U.S. Geological Survey", "https://water.usgs.gov/themes/hydrofabric/drainage-area/", "Defines a surface drainage divide for comparison with engineered drainage.")
		]
	}),
	stormwaterEntry({
		slug: "does-a-storm-drain-catch-basin-remove-dissolved-pollutants",
		title: "Does a storm drain catch basin remove dissolved pollutants?",
		bottomLine: "An ordinary settling basin mainly catches grit and other material heavy enough to sink. Dissolved pollutants usually stay with the flowing water. Specialized inserts can change what gets captured, but sediment in the bottom does not show that the water leaving the basin has been cleaned of dissolved substances.",
		stableCore: ["Settling is more effective for larger particles than for dissolved material.", "Pollutants attached to settling particles behave differently from pollutants dissolved in water."],
		openQuestions: ["Is there a separate filter or only a settling space?", "Did tests distinguish dissolved pollutants from total pollutants?"],
		whatWouldChangeMinds: ["Compare incoming and outgoing samples using measurements that separate dissolved from particle-bound fractions."],
		misconceptions: ["Visible grit in a basin is not evidence that all forms of pollution were removed."],
		editorSummary: "A settling sump can capture grit while leaving dissolved material in the flow.",
		population: "Conventional stormwater catch basins and simple inlet controls.",
		scope: "Explain what sediment settling can remove, separately from specialized treatment.",
		uncertainty: "Performance depends on flow, design, maintenance and how pollutants are distributed between water and particles.",
		sources: [
			reference("NPDES Stormwater Best Management Practices: Stormwater Inlet Controls", "U.S. Environmental Protection Agency", "https://www.epa.gov/system/files/documents/2021-11/bmp-stormwater-inlet-bmps.pdf", "Discusses preferential capture of coarse materials and weaker removal of more soluble constituents."),
			reference("Water Quality Inlets and Deep Sump Catch Basins", "Massachusetts Stormwater Handbook", "https://www.epa.gov/sites/default/files/2014-12/documents/mawqs-stormwater-handbook-vol2.pdf", "Explains why deep sumps that rely on settling afford little removal of soluble pollutants.")
		]
	})
];
