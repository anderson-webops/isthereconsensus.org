import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:37:16.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const barriers = (note: string) => reference("Impacts of Sediment Removal from and Placement in Coastal Barrier Island Systems", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2021/1062/ofr20211062.pdf", note);
const landforms = (note: string) => reference("Sandy Coast Landforms", "National Park Service", "https://www.nps.gov/articles/sandy-coast-landforms.htm", note);
const hatteras = (note: string) => reference("Geology of Cape Hatteras National Seashore", "U.S. Geological Survey", "https://www.usgs.gov/geology-and-ecology-of-national-parks/geology-cape-hatteras-national-seashore", note);
const structures = (note: string) => reference("Stabilization Structures", "U.S. Army Corps of Engineers", "https://www.iwr.usace.army.mil/Missions/Coasts/Tales-of-the-Coast/Corps-and-the-Coast/Shore-Protection/Stabilization-Structures/", note);
const construction = (note: string) => reference("Coastal Construction: An Overview of Coastal Land Loss", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2003/of03-337/construction.html", note);

function coastalEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "oceans-and-marine-science",
		searchDatabases: ["U.S. geological surveys, coastal engineering references, and national park geoscience publications"],
		excludedEvidence: ["Exclude site-specific structure design, storm safety or navigation advice, and conclusions about legal shoreline boundaries."]
	}, checkedAt);
}

export const coastalSedimentClaims = [
	coastalEntry({
		slug: "why-can-waves-move-sand-along-a-beach-rather-than-just-in-and-out",
		title: "Why can waves move sand along a beach rather than just in and out?",
		bottomLine: "When waves break at an angle, they can push water along the shoreline as well as up the beach. The moving water carries some of the sand stirred up by the waves. Repeated bursts can shift sand down the coast even though individual waves approach from offshore.",
		stableCore: ["The direction of a wave's approach can drive a current parallel to shore.", "Sand can move alongshore while also being exchanged between the beach and nearshore bars."],
		openQuestions: ["At what angle did waves break relative to the beach?", "Did the direction stay consistent or reverse over the period considered?"],
		whatWouldChangeMinds: ["Compare breaking-wave direction, currents and observed sediment movement over enough time to determine the net direction."],
		misconceptions: ["A strong current on one day does not establish the transport direction for a whole year."],
		editorSummary: "Waves breaking at an angle can drive sand transport parallel to shore.",
		population: "Sandy shorelines exposed to waves approaching at an angle.",
		scope: "Explain the alongshore component of sand movement.",
		uncertainty: "Net movement depends on changes in wave direction and height, local shape and sediment supply.",
		sources: [
			reference("Longshore Currents", "NOAA National Ocean Service", "https://oceanservice.noaa.gov/education/tutorial_currents/03coastal2.html", "Explains why oblique waves breaking onshore drive currents parallel to the beach."),
			barriers("Distinguishes longshore and cross-shore transport, and identifies the role of breaking waves.")
		]
	}),
	coastalEntry({
		slug: "can-sand-come-back-to-a-beach-after-a-storm-washes-it-offshore",
		title: "Can sand come back to a beach after a storm washes it offshore?",
		bottomLine: "Yes. Storm waves can move sand from the beach into a bar just offshore. Under gentler conditions some of that sand can move back, rebuilding the beach. Recovery is not guaranteed if the sand left the nearshore system, moved inland, or another storm arrives before it returns.",
		stableCore: ["A narrower dry beach can reflect temporary storage of sand just offshore.", "A beach profile can recover without the return of every grain that moved."],
		openQuestions: ["Was the missing sand found in a nearshore bar?", "How did the beach and bar shape change after subsequent waves?"],
		whatWouldChangeMinds: ["Compare repeated measurements of both the beach and the nearshore seafloor before and after the storm."],
		misconceptions: ["A shoreline retreat in a single post-storm image is not necessarily a permanent loss of beach sand."],
		editorSummary: "Storm-eroded beach sand can be stored nearby and return under gentler waves.",
		population: "Sandy beaches with offshore bars and less energetic conditions after storms.",
		scope: "Distinguish temporary cross-shore redistribution from longer-lasting sediment loss.",
		uncertainty: "Recovery times and completeness vary with storm sequence, coastline and where the sediment went.",
		sources: [
			reference("Swash Regime", "U.S. Geological Survey", "https://www.usgs.gov/centers/spcmsc/science/swash-regime", "Describes sand redeposited in a nearshore bar and its possible return to the beach."),
			reference("Geologic Activity: Cape Lookout National Seashore", "National Park Service", "https://home.nps.gov/calo/learn/nature/geologicactivity.htm", "Explains how beach width there varies between stronger winter and gentler summer waves.")
		]
	}),
	coastalEntry({
		slug: "how-can-beach-grass-help-a-sand-dune-grow",
		title: "How can beach grass help a sand dune grow?",
		bottomLine: "Wind can carry dry sand off the beach. Stems and leaves slow the air close to the ground, and some of the moving sand settles among them. Roots can help hold what accumulates. The plants trap sand delivered by wind rather than creating the sand themselves.",
		stableCore: ["Dunes need a supply of movable sand.", "Vegetation can both trap windblown grains and stabilize an existing deposit."],
		openQuestions: ["Is dry sand available upwind of the vegetation?", "Has wind, weather or disturbance changed the vegetation cover?"],
		whatWouldChangeMinds: ["Compare sand deposition and wind conditions around vegetated and exposed areas over time."],
		misconceptions: ["Planting alone cannot build a dune where there is little sand available to trap."],
		editorSummary: "Dune vegetation can slow the wind and hold sand that settles.",
		population: "Coastal foredunes supplied with dry, windblown beach sand.",
		scope: "Explain the physical role of vegetation in dune growth and stability.",
		uncertainty: "Storm erosion, species, available sand and wind direction all affect how much a dune grows.",
		sources: [
			landforms("Describes how above-ground vegetation and roots support dune formation and stability."),
			reference("Dune Communities: Gulf Islands National Seashore", "National Park Service", "https://www.nps.gov/guis/learn/nature/dune-communities.htm", "Explains how sand blown from the beach forms foredunes with sand-trapping vegetation.")
		]
	}),
	coastalEntry({
		slug: "how-can-a-barrier-island-move-landward-without-sliding-as-one-piece",
		title: "How can a barrier island move landward without sliding as one piece?",
		bottomLine: "Sand can erode from the ocean side while waves carry some sand across low parts of the island and deposit it on the landward side. Repeated erosion and deposition can shift the island's position over time. Geologists call this process rollover.",
		stableCore: ["Overwash can deposit sand behind dunes or across a low barrier.", "Landward migration changes where the island is built rather than moving an intact block."],
		openQuestions: ["Did the landward side gain sediment as the seaward edge retreated?", "Did storm overwash or movement through inlets account for the deposition?"],
		whatWouldChangeMinds: ["Track elevations and deposits on both sides of the barrier across storms and over longer periods."],
		misconceptions: ["A retreating ocean-side beach does not alone tell whether the whole island has narrowed or migrated."],
		editorSummary: "Barrier islands can shift through erosion on one side and deposition on the other.",
		population: "Mobile sedimentary barrier islands with overwash and inlet processes.",
		scope: "Explain one mechanism of landward barrier migration.",
		uncertainty: "Some barriers narrow or break up instead of keeping pace; conditions and sand supply vary.",
		sources: [
			reference("Potential for Shoreline Changes Due to Sea-Level Rise Along the U.S. Mid-Atlantic Region: Landforms", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2007/1278/html/landforms.html", "Describes rollover produced by deposition from overwash and inlet processes."),
			hatteras("Documents long-term migration of Outer Banks barriers and multiple processes that contribute to it.")
		]
	}),
	coastalEntry({
		slug: "can-the-opening-between-barrier-islands-change-location",
		title: "Can the opening between barrier islands change location?",
		bottomLine: "Yes. In a sandy tidal inlet, one edge can erode while the opposite edge gains sand, shifting the channel along the coast. Storms can also carve a new opening or help close an old one. That changes the inlet location without requiring the adjoining islands to move the same distance.",
		stableCore: ["Tidal currents and waves both move sand near inlets.", "Some inlets migrate gradually; others open, close or remain relatively fixed."],
		openQuestions: ["Did the channel shift continuously or switch to a separate opening?", "Are its edges held by structures or controlled by natural features?"],
		whatWouldChangeMinds: ["Compare mapped shorelines and channel positions between survey dates and after major storms."],
		misconceptions: ["An opening shown on an old map need not be in the same place on a later map."],
		editorSummary: "Erosion and deposition can shift the position of a tidal channel.",
		population: "Sandy inlets in barrier-island systems.",
		scope: "Explain channel migration and distinguish it from formation of a new inlet.",
		uncertainty: "Wave climate, tidal flow, sediment supply and structures can keep an inlet relatively fixed or encourage movement.",
		sources: [
			hatteras("Describes the ways inlet behavior and sediment transport reshape barrier islands."),
			reference("Quaternary Geophysical Framework of the Northeastern North Carolina Coastal System: Discussion", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2011/1015/discussion.html", "Distinguishes sediment records of migrating and relatively fixed inlets.")
		]
	}),
	coastalEntry({
		slug: "does-adding-sand-to-a-beach-stop-erosion-permanently",
		title: "Does adding sand to a beach stop erosion permanently?",
		bottomLine: "No. Adding sand, called beach nourishment, increases the amount of sand available for the beach. Waves and currents still move it, so the new beach changes and can narrow again. Depending on local conditions, maintaining more beach width may require renewed placement.",
		stableCore: ["Nourishment adds material rather than stopping waves and currents.", "Some added sand can move to nearby shorelines or underwater without disappearing from the whole coastal system."],
		openQuestions: ["What happened to the total sand volume as well as the visible width?", "How do wave exposure and the size of the added grains compare with the original beach?"],
		whatWouldChangeMinds: ["Use repeated beach and seafloor surveys to track how long the new sediment stays in the intended area."],
		misconceptions: ["Nourishment is not a one-time guarantee of the original shoreline position."],
		editorSummary: "Nourishment adds sand to a system that continues to move it.",
		population: "Sandy coasts where sediment is placed to widen or restore a beach.",
		scope: "Distinguish temporary increase in sand from permanent prevention of erosion.",
		uncertainty: "Lifespan varies with wave exposure, sediment properties, beach shape and storms.",
		sources: [
			reference("Rhode Island Coastline Study, Planning Appendix", "U.S. Army Corps of Engineers", "https://www.nae.usace.army.mil/Portals/74/NAE_05f_RI%20Coastline_Final%20Report_App%20F_Planning_V3.pdf", "Describes nourishment as a measure that typically requires sand replacement over time."),
			barriers("Describes how placed sediment interacts with natural transport in barrier island environments.")
		]
	}),
	coastalEntry({
		slug: "why-can-a-groin-widen-the-beach-on-one-side-and-narrow-it-on-the-other",
		title: "Why can a groin widen the beach on one side and narrow it on the other?",
		bottomLine: "A groin projects from the beach into the water and can interrupt sand moving alongshore. Sand can pile up on the side it reaches first. If less sand gets through, the beach farther along can lose more than it receives. The pattern depends on the direction of transport and whether sand can pass the structure.",
		stableCore: ["A groin can redistribute sand without adding new sediment.", "The downstream side here means downstream along the net sand transport direction."],
		openQuestions: ["Is the transport mostly in one direction or does it reverse seasonally?", "Does sand already bypass the groin or enter the adjacent shore from another source?"],
		whatWouldChangeMinds: ["Compare repeated shoreline and sediment measurements with changes upstream and downstream along the coast."],
		misconceptions: ["A wider beach on one side does not demonstrate a gain for the whole shoreline."],
		editorSummary: "Intercepting sand moving alongshore can favor one side at the expense of the other.",
		population: "Sandy coasts with shore-perpendicular erosion-control groins.",
		scope: "Explain unequal changes on either side through the alongshore sediment balance.",
		uncertainty: "Bypassing, nourishment, structure shape and seasonal reversals can alter or limit the contrast.",
		sources: [
			structures("Explains how groins intercept littoral transport and why sediment bypass affects adjoining beaches."),
			construction("Describes redistribution of erosion and deposition near coastal structures.")
		]
	}),
	coastalEntry({
		slug: "can-a-beach-keep-narrowing-in-front-of-a-seawall",
		title: "Can a beach keep narrowing in front of a seawall?",
		bottomLine: "Yes. A seawall can hold the land behind it in place while the beach face on the water side keeps retreating. The space between the waterline and the wall can then shrink. Protecting the upland and preserving a wide sandy beach are different outcomes.",
		stableCore: ["A wall does not necessarily address the cause of long-term shoreline retreat.", "A fixed landward edge leaves little room for a retreating beach to move inland."],
		openQuestions: ["Was the shoreline already retreating before the wall was built?", "Do volume and width show the same trend after allowing for tides and seasonal changes?"],
		whatWouldChangeMinds: ["Compare surveys before and after construction with similar nearby shores and account for other changes in sand supply."],
		misconceptions: ["Stable land behind a wall does not prove the beach in front is stable."],
		editorSummary: "Fixed upland protection can coexist with a shrinking beach in front.",
		population: "Eroding sandy shorelines backed by a seawall or bulkhead.",
		scope: "Distinguish stabilizing the land behind a wall from preserving the beach profile.",
		uncertainty: "Narrowing and additional local effects depend on coastal setting, structure and sediment conditions.",
		sources: [
			construction("Explains that shore-parallel structures can leave beaches narrowing as the shoreline continues to retreat."),
			reference("Impacts of Armoring", "U.S. Geological Survey", "https://pubs.usgs.gov/sir/2010/5254/pdf/sir20105254.pdf", "Distinguishes protection of the upland from continued retreat of the beach itself.")
		]
	}),
	coastalEntry({
		slug: "why-can-sand-build-up-behind-an-offshore-breakwater",
		title: "Why can sand build up behind an offshore breakwater?",
		bottomLine: "An offshore breakwater can reduce wave energy on its shoreward side. Water in that sheltered area may carry less sand away, so incoming sand can accumulate and form a bulge in the beach. It can only build if a supply of sediment reaches the sheltered area.",
		stableCore: ["Detached breakwaters can change wave energy and transport without directly covering the beach.", "If enough sand builds up, an accumulation can extend toward or connect with the structure."],
		openQuestions: ["How much wave energy reaches the protected area?", "Is material available to deposit behind the structure?"],
		whatWouldChangeMinds: ["Compare wave and shoreline observations around the structure, including changes beyond the sheltered area."],
		misconceptions: ["A breakwater cannot create new grains simply by blocking some waves."],
		editorSummary: "Reduced wave energy can let moving sand settle in the sheltered area.",
		population: "Sandy coasts with detached nearshore breakwaters.",
		scope: "Explain sheltered deposition without predicting the outcome of a particular project.",
		uncertainty: "Wave direction, gaps, structure location and sediment supply control whether and how the beach builds.",
		sources: [
			structures("Describes sediment deposition and shoreline bulges in the lee of detached breakwaters."),
			landforms("Explains a similar deposition process in sheltered water behind natural offshore features.")
		]
	}),
	coastalEntry({
		slug: "do-two-beach-photos-with-different-waterlines-prove-erosion",
		title: "Do two beach photos with different waterlines prove erosion?",
		bottomLine: "No. The visible water's edge moves when the tide, waves or surge change, even if the sand profile stays the same. To judge erosion, researchers compare the same shoreline indicator under comparable conditions or measure how beach elevation and sand volume changed.",
		stableCore: ["A waterline in a photograph is not necessarily a fixed-elevation shoreline.", "A sloping beach can show a horizontal waterline shift from a vertical change in water level."],
		openQuestions: ["What were the tides and wave conditions in the two images?", "Did both surveys use the same type of shoreline indicator?"],
		whatWouldChangeMinds: ["Compare repeat profiles or shorelines referenced to a common elevation and take measurement uncertainty into account."],
		misconceptions: ["Less visible dry sand in one photo is not enough to measure sediment loss."],
		editorSummary: "A waterline can shift even when the sand surface does not.",
		population: "Photographic and surveyed shoreline comparisons on sandy coasts.",
		scope: "Distinguish water-level variation from lasting changes to beach shape.",
		uncertainty: "Image timing, wave runup, beach slope and method all affect the derived position.",
		sources: [
			reference("Digital Shoreline Analysis System Version 5.1 User Guide", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2021/1091/ofr20211091.pdf", "Explains how high-water line proxies can differ from fixed-elevation shorelines."),
			reference("Comparing mean high water and high water line shorelines", "U.S. Geological Survey publication record", "https://pubs.usgs.gov/publication/70028064", "Compares image and elevation-based shoreline indicators from simultaneous surveys.")
		]
	}),
	coastalEntry({
		slug: "can-a-dam-inland-reduce-the-sand-reaching-a-coast",
		title: "Can a dam inland reduce the sand reaching a coast?",
		bottomLine: "Yes. A reservoir can trap sediment that a river would otherwise carry downstream. If that river used to supply sand to a beach or sediment to a delta, less can reach the coast. The importance depends on how much sediment the river supplied compared with other sources.",
		stableCore: ["Coastal sediment can come from rivers, eroding shores or movement from nearby seafloor deposits.", "A reduction in river delivery can change a coast's sediment balance even far from the dam."],
		openQuestions: ["What sizes and quantities of sediment did the river historically deliver?", "Have other inputs, dredging or currents changed as well?"],
		whatWouldChangeMinds: ["Compare downstream sediment measurements and coastal change before and after changes to river sediment delivery."],
		misconceptions: ["Water continuing to pass a dam does not mean the former sand load passes with it."],
		editorSummary: "Trapping river sediment can reduce the supply to beaches or deltas.",
		population: "River-fed beaches and deltas downstream from impoundments.",
		scope: "Explain how inland sediment retention can influence a coastal sediment budget.",
		uncertainty: "Coastline response can lag and may be masked by other sources and losses.",
		sources: [
			reference("Changes in Sediment Supply", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2003/of03-337/supply.html", "Identifies river dams as one cause of reduced supply to some beaches, barriers and deltas."),
			reference("Coasts in Crisis: Coastal Change", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/c1075/change.html", "Describes reduced sediment delivery to the Mississippi delta and other coastal examples.")
		]
	}),
	coastalEntry({
		slug: "why-can-a-tidal-inlet-have-sand-shoals-on-both-sides",
		title: "Why can a tidal inlet have sand shoals on both sides?",
		bottomLine: "Tidal flow switches direction through the inlet. On an outgoing tide, some sand can settle where the current spreads on the ocean side. Incoming water can carry sand toward a bay or lagoon and deposit it there. The two deposits are called ebb-tidal and flood-tidal deltas.",
		stableCore: ["The inlet channel links sediment transport in the ocean and the sheltered waters behind the barrier.", "A tidal delta is a sand deposit made by tidal currents, even without a river mouth nearby."],
		openQuestions: ["What is the balance of incoming and outgoing flow?", "How do waves rearrange the deposit on the ocean side?"],
		whatWouldChangeMinds: ["Compare repeat bathymetric surveys with tidal flow and sediment movement through the inlet."],
		misconceptions: ["Not every deposit called a delta was formed by a river flowing into the sea."],
		editorSummary: "Reversing tidal currents can deposit sand on both sides of an inlet.",
		population: "Sandy tidal inlets connecting open water with a bay or lagoon.",
		scope: "Explain the distinct deposits associated with incoming and outgoing flow.",
		uncertainty: "The size and direction of deposition vary with inlet geometry, tides, waves and sediment supply.",
		sources: [
			barriers("Identifies ebb and flood deposits on either side and describes differences in their sizes among inlet types."),
			hatteras("Describes the standing exchange of water and sediment through barrier-island inlets.")
		]
	}),
	coastalEntry({
		slug: "how-can-a-sand-spit-grow-out-from-a-shoreline",
		title: "How can a sand spit grow out from a shoreline?",
		bottomLine: "Waves and currents can carry sand along a coast. Where the shoreline turns or opens into a bay, part of the moving sand can settle beyond the original shoreline. Continued deposition can build a narrow ridge that extends into the water while staying attached to land at one end.",
		stableCore: ["A spit grows by gaining sand transported from elsewhere in the coastal system.", "A spit stays attached at one end, unlike an island separated from the mainland."],
		openQuestions: ["Which direction carries sand toward the end of the spit most of the time?", "What would let waves and tidal currents remove sand as quickly as it arrives?"],
		whatWouldChangeMinds: ["Use repeat maps to track tip growth or erosion alongside changes in waves, tidal flow and sediment supply."],
		misconceptions: ["The outline of a spit can change without requiring a change in the underlying rock."],
		editorSummary: "Sediment moving along a shore can accumulate into an attached ridge.",
		population: "Sandy coasts with sediment transport past a bend or opening.",
		scope: "Explain how deposition builds a spit rather than describe every possible spit shape.",
		uncertainty: "Growth can pause or reverse as the supply of sand and the pattern of currents change.",
		sources: [
			reference("Low Relief Depositional Shorelines", "National Park Service", "https://home.nps.gov/articles/low-relief-depostional-shoreline.htm", "Describes spits and bars forming from sand transported alongshore and deposited in calmer water."),
			landforms("Places barrier spits among mobile landforms built by deposition on sandy coasts.")
		]
	})
];
