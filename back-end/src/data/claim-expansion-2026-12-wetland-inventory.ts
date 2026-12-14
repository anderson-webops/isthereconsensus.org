import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:21:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function wetlandEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "ecology-and-conservation",
		searchDatabases: ["Wetland ecology classification, hydrology and inventory guidance from U.S. science agencies"],
		excludedEvidence: ["Exclude legal determinations or conclusions about a particular parcel without local evidence."]
	}, checkedAt);
}

export const wetlandInventoryClaims = [
	wetlandEntry({
		slug: "can-a-wetland-look-dry-when-you-visit",
		title: "Can a wetland look dry when you visit?",
		bottomLine: "Yes. Some wetlands flood only in certain seasons, and others have saturated soil without water standing above it. A visit in dry weather may miss those conditions. The kinds of plants and features in the soil can help show what happens across a longer period.",
		stableCore: ["Wetland water can be near the surface without covering the ground.", "Vegetation and soil can reflect recurring wet conditions."],
		openQuestions: ["Was the site seen during a normal wet season?", "Is there evidence of recurring saturation in the upper soil?"],
		whatWouldChangeMinds: ["Compare observations across seasons with the soil and plant evidence."],
		misconceptions: ["A dry-looking surface on one day does not rule out a wetland."],
		editorSummary: "Wetland water can be near the surface without covering the ground.",
		population: "Ecological identification of wetlands with variable water conditions.",
		scope: "Seasonal and below-surface wetness rather than a parcel-level regulatory determination.",
		uncertainty: "Weather, land modification and local soil conditions can change which evidence is visible.",
		sources: [
			reference("What Is a Wetland?", "U.S. Environmental Protection Agency", "https://www.epa.gov/wetlands/what-wetland", "Explains seasonal water, saturation, wetland soils and tidal freshwater wetlands."),
			reference("Methods for Evaluating Wetland Condition: Wetland Hydrology", "U.S. Environmental Protection Agency", "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1002SUH.txt", "Describes water regimes and how flooding and saturation differ in frequency and duration.")
		]
	}),
	wetlandEntry({
		slug: "how-can-soil-show-that-a-wetland-was-waterlogged-in-the-past",
		title: "How can soil show that it was repeatedly waterlogged?",
		bottomLine: "When soil stays wet long enough to run low on oxygen, iron can change form and move through it. Later, iron can collect in rusty spots while areas that lost it look gray. Some of these patterns persist when the soil dries. They can be useful clues, but a gray or rusty patch alone is not enough to identify a wetland.",
		stableCore: ["Repeated low-oxygen conditions can leave persistent changes in soil color patterns.", "Hydric-soil indicators are interpreted by depth, composition and local setting."],
		openQuestions: ["Could the colors come from the original sediment rather than recurring saturation?", "Do the patterns match supported indicators for that soil and region?"],
		whatWouldChangeMinds: ["Compare the soil profile with hydrology records and applicable field indicators."],
		misconceptions: ["A single discolored spot does not establish the site's present water regime."],
		editorSummary: "Repeated low-oxygen conditions can leave persistent changes in soil color patterns.",
		population: "Wetland and adjacent soils in U.S. field descriptions.",
		scope: "How saturation leaves enduring soil evidence.",
		uncertainty: "Some hydric soils lack common visual indicators, and old features can remain after drainage.",
		sources: [
			reference("Field Indicators of Hydric Soils in the United States", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2025-09/Field-Indicators-of-Hydric-Soils-v9-2.pdf", "Documents saturation-related soil features and their limits as field indicators."),
			reference("National Technical Committee for Hydric Soils", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/conservation-basics/soil/national-technical-committee-for-hydric-soils-ntchs", "Explains the technical standard and why visual indicators do not cover all hydric soils.")
		]
	}),
	wetlandEntry({
		slug: "can-wetlands-with-the-same-average-water-depth-have-different-hydroperiods",
		title: "Can wetlands with the same average water depth have different hydroperiods?",
		bottomLine: "Yes. One site can hold shallow water almost continually while another floods deeper for part of the year and dries between floods. They can have the same average depth but different timing, duration and frequency of flooding. Plants and animals respond to those differences.",
		stableCore: ["An average water depth does not describe the sequence of wet and dry conditions.", "Water timing and fluctuation affect wetland habitat."],
		openQuestions: ["How often was depth measured?", "Do missing observations cover the wettest or driest season?"],
		whatWouldChangeMinds: ["Compare the water-level time series and duration above the ground surface."],
		misconceptions: ["Similar mean depths do not guarantee similar growing conditions."],
		editorSummary: "An average water depth does not describe the sequence of wet and dry conditions.",
		population: "Wetlands tracked over seasons with differing water-level regimes.",
		scope: "Hydroperiod versus a summary of water depth.",
		uncertainty: "Definitions of hydroperiod can reflect different parts of the water-level record.",
		sources: [
			reference("Methods for Evaluating Wetland Condition: Wetland Hydrology", "U.S. Environmental Protection Agency", "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1002SUH.txt", "Describes water regimes and how flooding and saturation differ in frequency and duration."),
			reference("Natural Processes of Ground-Water and Surface-Water Interaction", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/circ1139/htdocs/natural_processes_of_ground.htm", "Explains groundwater exchanges with wetlands and why hydroperiods matter.")
		]
	}),
	wetlandEntry({
		slug: "why-can-vernal-pools-support-amphibians-without-supporting-fish-year-round",
		title: "Why can vernal pools support amphibians without supporting fish year-round?",
		bottomLine: "Many vernal pools hold water long enough for some frogs and salamanders to breed and for their young to develop, then dry up. Fish generally cannot persist in a pool that dries completely. The absence of resident fish can leave fewer predators on some amphibian eggs and larvae, though the pool must stay wet long enough for development.",
		stableCore: ["Seasonal drying can prevent a permanent fish population.", "Some amphibians use a temporary aquatic stage and then leave the pool."],
		openQuestions: ["Does the pool hold water long enough for the local species to develop?", "Can fish enter during occasional floods?"],
		whatWouldChangeMinds: ["Track the time to drying and the presence of fish and amphibians over multiple seasons."],
		misconceptions: ["Keeping water year-round does not necessarily make a pool better for every species."],
		editorSummary: "Seasonal drying can prevent a permanent fish population.",
		population: "Seasonal freshwater pools used by amphibians.",
		scope: "Explain the ecological trade-off associated with a temporary water body.",
		uncertainty: "Hydroperiod and species requirements differ among pools.",
		sources: [
			reference("Vernal Pools", "U.S. Environmental Protection Agency", "https://www.epa.gov/wetlands/vernal-pools", "Describes the seasonal wet and dry pattern of vernal pools."),
			reference("Spring: Vernal Pools", "U.S. National Park Service", "https://www.nps.gov/blri/learn/nature/vernal-pools.htm", "Explains amphibian breeding habitat and why fish usually do not persist through drying.")
		]
	}),
	wetlandEntry({
		slug: "can-a-wetland-exchange-water-with-a-stream-without-a-visible-channel",
		title: "Can a wetland exchange water with a stream without a visible channel?",
		bottomLine: "Yes. Shallow groundwater can carry water between a wetland and a stream. In other cases, surface water crosses the landscape only during storms or high water. Not seeing an outlet on one visit does not settle whether the sites exchange water.",
		stableCore: ["Hydrologic connections can be underground, intermittent or both.", "Connection strength and direction depend on local geology and water levels."],
		openQuestions: ["Is there a gradient in groundwater levels between the two sites?", "Does water move across the surface during high-water events?"],
		whatWouldChangeMinds: ["Compare water levels and look for evidence of flow during different seasons or events."],
		misconceptions: ["No visible permanent channel is not proof of hydrologic isolation."],
		editorSummary: "Hydrologic connections can be underground, intermittent or both.",
		population: "Wetlands and nearby streams in a shared landscape.",
		scope: "Physical pathways of water movement rather than jurisdiction.",
		uncertainty: "Some apparently similar basins have very different connections.",
		sources: [
			reference("Natural Processes of Ground-Water and Surface-Water Interaction", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/circ1139/htdocs/natural_processes_of_ground.htm", "Explains groundwater exchanges with wetlands and why hydroperiods matter."),
			reference("Connectivity of Streams and Wetlands to Downstream Waters", "U.S. Environmental Protection Agency", "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100I9L5.TXT", "Reviews intermittent surface and groundwater flow pathways.")
		]
	}),
	wetlandEntry({
		slug: "what-distinguishes-a-bog-from-a-fen",
		title: "What distinguishes a bog from a fen?",
		bottomLine: "Both are peat-forming wetlands, but their water usually comes from different places. Bogs are fed mainly by precipitation, while fens also get water that has moved through the ground or surrounding land. That extra source can bring dissolved minerals and help explain why many fens are less acidic than bogs.",
		stableCore: ["The source of water helps distinguish the two peatland types.", "Water chemistry and plant communities often differ along the gradient."],
		openQuestions: ["Where does water enter the peatland during wet and dry seasons?", "How do mineral content and plant communities vary across the site?"],
		whatWouldChangeMinds: ["Check water sources, water chemistry and vegetation together."],
		misconceptions: ["Peat alone does not identify a wetland as a bog."],
		editorSummary: "The source of water helps distinguish the two peatland types.",
		population: "Peat-forming wetlands described as bogs or fens.",
		scope: "Water supply and chemistry rather than appearance alone.",
		uncertainty: "Poor fens and transition zones can share features with bogs.",
		sources: [
			reference("Classification and Types of Wetlands", "U.S. Environmental Protection Agency", "https://www.epa.gov/wetlands/classification-and-types-wetlands", "Distinguishes marshes, swamps, bogs and fens by vegetation and water conditions."),
			reference("Natural Processes of Ground-Water and Surface-Water Interaction", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/circ1139/htdocs/natural_processes_of_ground.htm", "Explains groundwater exchanges with wetlands and why hydroperiods matter.")
		]
	}),
	wetlandEntry({
		slug: "what-is-the-difference-between-a-marsh-and-a-swamp",
		title: "What is the difference between a marsh and a swamp?",
		bottomLine: "The usual distinction is what grows there. Marshes are dominated by soft-stemmed plants such as reeds and sedges. Swamps are dominated by woody plants, including shrubs or trees. Both can flood or have saturated soils; water depth on one day does not tell you which you are looking at.",
		stableCore: ["The dominant plant growth form helps distinguish marshes from swamps.", "Both types have water regimes that can change seasonally."],
		openQuestions: ["What vegetation dominates the area over the growing season?", "Is the site on a transition between wetland types?"],
		whatWouldChangeMinds: ["Survey the dominant vegetation across a representative area."],
		misconceptions: ["A swamp need not stay under standing water all year."],
		editorSummary: "The dominant plant growth form helps distinguish marshes from swamps.",
		population: "Common ecological categories of marshes and swamps.",
		scope: "Distinguish a vegetation classification from an instant water-depth observation.",
		uncertainty: "Local names and formal inventory categories need not align exactly.",
		sources: [
			reference("Classification and Types of Wetlands", "U.S. Environmental Protection Agency", "https://www.epa.gov/wetlands/classification-and-types-wetlands", "Distinguishes marshes, swamps, bogs and fens by vegetation and water conditions."),
			reference("Classification of Wetlands and Deepwater Habitats of the United States", "U.S. Fish and Wildlife Service", "https://www.fws.gov/sites/default/files/documents/2024-04/1654.pdf", "Defines ecological mapping classes using dominant vegetation, substrate and water characteristics.")
		]
	}),
	wetlandEntry({
		slug: "can-a-wetland-be-tidal-but-freshwater",
		title: "Can a wetland be tidal but freshwater?",
		bottomLine: "Yes. The tide can raise and lower water in parts of a river where freshwater dominates. Water level can therefore follow the tide while the wetland remains fresh much of the time. Salt concentration may change when river flow or the reach of tidal saltwater changes.",
		stableCore: ["Tidal describes a water-level pattern rather than its salt content.", "Tidal freshwater wetlands can lie upstream of brackish or salt marshes."],
		openQuestions: ["Does the water level follow tidal changes?", "How does salinity vary between wet and dry seasons?"],
		whatWouldChangeMinds: ["Measure water level and salinity separately over several tides and flows."],
		misconceptions: ["A tidal wetland does not have to be salty."],
		editorSummary: "Tidal describes a water-level pattern rather than its salt content.",
		population: "Tidal wetlands along rivers and estuaries.",
		scope: "Separate tidal influence from salinity.",
		uncertainty: "Boundaries between fresh and brackish water can move.",
		sources: [
			reference("What Is a Wetland?", "U.S. Environmental Protection Agency", "https://www.epa.gov/wetlands/what-wetland", "Explains seasonal water, saturation, wetland soils and tidal freshwater wetlands."),
			reference("Classification and Types of Wetlands", "U.S. Environmental Protection Agency", "https://www.epa.gov/wetlands/classification-and-types-wetlands", "Distinguishes marshes, swamps, bogs and fens by vegetation and water conditions.")
		]
	}),
	wetlandEntry({
		slug: "does-a-blank-spot-on-a-us-wetlands-map-prove-no-wetland-is-there",
		title: "Does a blank spot on a U.S. wetlands map prove there is no wetland there?",
		bottomLine: "No. The National Wetlands Inventory maps habitat mainly from aerial imagery. Small, wooded, or briefly wet sites can be hard to detect, and some types are excluded by design. An unmapped spot can still have wetland conditions that an on-the-ground assessment would find.",
		stableCore: ["The inventory is a broad mapping resource rather than a complete field survey of every site.", "Image date, visibility and mapping scope affect omissions."],
		openQuestions: ["How old and detailed is the source imagery?", "Could tree cover, a dry season or an excluded habitat type mask the site?"],
		whatWouldChangeMinds: ["Check the data limitations and compare the map with current field evidence."],
		misconceptions: ["A blank map cell is not proof of absence."],
		editorSummary: "The inventory is a broad mapping resource rather than a complete field survey of every site.",
		population: "U.S. National Wetlands Inventory maps.",
		scope: "Limits of using a map to infer absence at a particular location.",
		uncertainty: "Map scale and survey purpose constrain any site-level interpretation.",
		sources: [
			reference("Wetlands Data Limitations, Exclusions and Precautions", "U.S. Fish and Wildlife Service", "https://www.fws.gov/page/wetlands-data-limitations-exclusions-and-precautions", "Explains the mapping scope, imagery limitations and importance of site-level verification."),
			reference("Classification of Wetlands and Deepwater Habitats of the United States", "U.S. Fish and Wildlife Service", "https://www.fws.gov/sites/default/files/documents/2024-04/1654.pdf", "Defines ecological mapping classes using dominant vegetation, substrate and water characteristics.")
		]
	}),
	wetlandEntry({
		slug: "can-a-wetland-map-change-even-if-the-land-didnt-change",
		title: "Can a wetland map change even if the land didn’t change?",
		bottomLine: "Yes. Better imagery can reveal small or hidden areas, and a revised mapping method can move boundaries. A new polygon may therefore reflect new information about a place that was already wet. Measuring actual gain or loss calls for comparable maps or a study designed to distinguish real change from mapping differences.",
		stableCore: ["The method and imagery affect where boundaries are drawn.", "A change in map labels is not always a change in physical habitat."],
		openQuestions: ["Were the two maps made with similar image resolution, dates and classification rules?", "Does the updated map report field verification or corrected boundaries?"],
		whatWouldChangeMinds: ["Review source imagery and change-study methods before counting a new polygon as restored habitat."],
		misconceptions: ["A difference between independently updated maps does not establish the date of wetland gain."],
		editorSummary: "The method and imagery affect where boundaries are drawn.",
		population: "Wetland inventories prepared from imagery at different dates.",
		scope: "Documented landscape change versus changed mapping evidence.",
		uncertainty: "Both real land changes and changes in detection can occur between editions.",
		sources: [
			reference("Wetlands Data Limitations, Exclusions and Precautions", "U.S. Fish and Wildlife Service", "https://www.fws.gov/page/wetlands-data-limitations-exclusions-and-precautions", "Explains the mapping scope, imagery limitations and importance of site-level verification."),
			reference("Status and Trends of Wetlands: 2009 to 2019", "U.S. Fish and Wildlife Service", "https://www.fws.gov/story/2024-04/status-and-trends-wetlands-2009-2019", "Reports wetland gains and losses by habitat type and notes that functions can change with type.")
		]
	}),
	wetlandEntry({
		slug: "can-wetland-acreage-stay-steady-while-vegetated-wetlands-shrink",
		title: "Can wetland acreage stay steady while vegetated wetlands shrink?",
		bottomLine: "Yes. A total can include both vegetated wetlands and some shallow open-water categories. Adding pond acreage can offset the loss of marsh or swamp acreage in that total without replacing the same vegetation or habitat. Look at changes by wetland class as well as the total.",
		stableCore: ["A total can hide conversion among wetland categories.", "Area gained in one class does not establish equivalent habitat in another."],
		openQuestions: ["Which open-water and vegetated classes are included in the total?", "How much changed from one class to another rather than into or out of the total?"],
		whatWouldChangeMinds: ["Compare gross changes and transitions by wetland type."],
		misconceptions: ["A stable wetland total is not proof that vegetated habitat stayed stable."],
		editorSummary: "A total can hide conversion among wetland categories.",
		population: "Aggregate wetland area in U.S. status and trends inventories.",
		scope: "Separate category change from net change in total area.",
		uncertainty: "Gross changes and classification can be uncertain even when net change is small.",
		sources: [
			reference("Status and Trends of Wetlands: 2009 to 2019", "U.S. Fish and Wildlife Service", "https://www.fws.gov/story/2024-04/status-and-trends-wetlands-2009-2019", "Reports wetland gains and losses by habitat type and notes that functions can change with type."),
			reference("Status and Trends of Wetlands in the Conterminous United States 2009 to 2019", "U.S. Fish and Wildlife Service", "https://www.fws.gov/sites/default/files/documents/2024-04/national-wetlands-status-and-trends-report-2009-to-2019.pdf", "Quantifies transitions between vegetated, open-water and other wetland categories.")
		]
	}),
	wetlandEntry({
		slug: "does-more-wetland-area-mean-wetlands-are-in-better-condition",
		title: "Does more wetland area mean wetlands are in better condition?",
		bottomLine: "Not by itself. Area says how much land meets the map definition. Condition describes qualities such as whether the plant community is intact or whether soil and water show signs of disturbance. An area's wetlands can cover more ground while the condition of some of them worsens.",
		stableCore: ["Extent and condition answer different monitoring questions.", "Condition assessment uses indicators appropriate to the wetland type."],
		openQuestions: ["Which warning signs and reference conditions were measured?", "Were the same wetland types and sites compared across years?"],
		whatWouldChangeMinds: ["Read condition indicators alongside acreage estimates instead of using one in place of the other."],
		misconceptions: ["Area alone does not measure restoration quality."],
		editorSummary: "Extent and condition answer different monitoring questions.",
		population: "U.S. wetland extent inventories and ecological condition assessments.",
		scope: "Difference between land area and ecological condition.",
		uncertainty: "No single indicator captures all wetland functions or all forms of disturbance.",
		sources: [
			reference("National Wetland Condition Assessment Report", "U.S. Environmental Protection Agency", "https://wetlandassessment.epa.gov/webreport/", "Reports wetland condition using vegetation, physical and chemical indicators."),
			reference("Status and Trends of Wetlands: 2009 to 2019", "U.S. Fish and Wildlife Service", "https://www.fws.gov/story/2024-04/status-and-trends-wetlands-2009-2019", "Reports wetland gains and losses by habitat type and notes that functions can change with type.")
		]
	}),
	wetlandEntry({
		slug: "does-a-whole-lake-count-as-wetland-because-its-edge-is-marsh",
		title: "Does a whole lake count as wetland because its edge is marsh?",
		bottomLine: "Not in an inventory that maps wetlands and deepwater habitats separately. The shallow edge can be a wetland while the deeper open water is mapped as deepwater habitat. The classification depends on habitat features such as depth and vegetation, not just whether everything sits inside the same shoreline.",
		stableCore: ["The U.S. inventory can map deepwater and wetland classes in the same lake system.", "Shallow margins can differ ecologically from the deeper center."],
		openQuestions: ["Does the table include deepwater habitats alongside wetlands?", "How was the transition from shallow to deep water drawn?"],
		whatWouldChangeMinds: ["Check the class codes and depth or vegetation evidence for both parts of the lake."],
		misconceptions: ["A shared lake name does not make all mapped polygons the same habitat class."],
		editorSummary: "The U.S. inventory can map deepwater and wetland classes in the same lake system.",
		population: "Lakes and their margins in U.S. wetland and deepwater mapping.",
		scope: "Distinguish the ecological mapping classes within one water body.",
		uncertainty: "Exact boundaries depend on local conditions, data quality and the mapping definition.",
		sources: [
			reference("Classification of Wetlands and Deepwater Habitats of the United States", "U.S. Fish and Wildlife Service", "https://www.fws.gov/sites/default/files/documents/2024-04/1654.pdf", "Defines ecological mapping classes using dominant vegetation, substrate and water characteristics."),
			reference("Wetlands Data Limitations, Exclusions and Precautions", "U.S. Fish and Wildlife Service", "https://www.fws.gov/page/wetlands-data-limitations-exclusions-and-precautions", "Explains the mapping scope, imagery limitations and importance of site-level verification.")
		]
	})
];
