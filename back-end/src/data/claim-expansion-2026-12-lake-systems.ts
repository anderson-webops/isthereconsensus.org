import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:09:00.000Z";
const topicSlug = "climate-and-environment";

export const lakeSystemsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "what-does-it-mean-when-a-lake-turns-over",
		title: "What does it mean when a lake turns over?",
		bottomLine: "It means water from different depths mixes after the layers become easier for wind and currents to stir together. In many temperate lakes, summer heating builds a warm surface layer over cooler water. As the surface cools later in the year, the density difference weakens and mixing can reach deeper.",
		stableCore: [
			"A thermocline is a region where temperature changes rapidly with depth. A strong density difference across this region limits vertical mixing.",
			"Some lakes mix frequently; others mix only partly or at different seasons because of depth, climate and local conditions."
		],
		openQuestions: [
			"Do temperature profiles show that the density contrast weakened?",
			"Did mixing extend to the bottom or only part of the water column?"
		],
		whatWouldChangeMinds: ["Compare temperature and dissolved oxygen profiles from before and after the suspected mixing event."],
		misconceptions: ["Turnover does not mean the entire lake flips abruptly like a solid object."],
		editorSummary: "Turnover is deepening or renewed vertical mixing after stratification weakens.",
		population: "Freshwater lakes where temperature can create stratification.",
		scope: "Explain temperate lake turnover without assigning one schedule to all lakes.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "Timing and mixing depth depend on weather, basin shape and density differences.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("Water-Quality and Lake-Stage Data for Wisconsin Lakes, Water Years 2012–2013", "U.S. Geological Survey", 2016, "https://pubs.usgs.gov/of/2016/1050/ofr20161050.pdf", "", "Describes seasonal temperature layers and fall turnover in Wisconsin lakes.", "technical_reference", "supports", checkedAt),
			researchSource("The Lake and Reservoir Restoration Guidance Manual", "U.S. Environmental Protection Agency", 1990, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=00001K2S.txt", "", "Discusses vertical mixing, lake stratification and wind effects.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-water-near-the-bottom-of-an-ice-covered-lake-be-warmer-than-water-at-the-top",
		title: "Can water near the bottom of an ice-covered lake be warmer than water at the top?",
		bottomLine: "Yes. Fresh water is densest at about 4 °C. Water just below floating ice can be close to freezing while denser, somewhat warmer water sits deeper in the lake.",
		stableCore: [
			"Below about 4 °C, cooling fresh water further makes it less dense rather than more dense.",
			"The depth pattern is often called inverse stratification because colder water lies above warmer water."
		],
		openQuestions: [
			"Was the lake under stable ice and were temperatures measured at several depths?",
			"Is it a freshwater lake without a strong salinity gradient?"
		],
		whatWouldChangeMinds: ["Measure a vertical temperature profile to see whether the winter layering actually developed."],
		misconceptions: ["A frozen surface does not imply colder liquid water at the bottom."],
		editorSummary: "Freshwater density can support cold surface water over warmer deep water in winter.",
		population: "Ice-covered freshwater lakes with enough depth to develop layers.",
		scope: "Explain the temperature-density mechanism without predicting ice thickness or safety.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "Inflow, basin depth and the duration of ice cover can affect winter temperatures.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("Water-Quality and Lake-Stage Data for Wisconsin Lakes, Water Years 2012–2013", "U.S. Geological Survey", 2016, "https://pubs.usgs.gov/of/2016/1050/ofr20161050.pdf", "", "Explains the freshwater density maximum and seasonal winter stratification.", "technical_reference", "supports", checkedAt),
			researchSource("The Lake and Reservoir Restoration Guidance Manual", "U.S. Environmental Protection Agency", 1990, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=00001K2S.txt", "", "Describes lake thermal layers during winter ice cover.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-lake-have-plenty-of-oxygen-near-the-surface-but-very-little-at-the-bottom",
		title: "Can a lake have plenty of oxygen near the surface but very little at the bottom?",
		bottomLine: "Yes. When a lake is strongly layered, surface water can exchange oxygen with the air while deeper water mixes very little with the surface. Decomposition and respiration can use up oxygen in the deep layer faster than it is replaced.",
		stableCore: [
			"Cool water can hold more dissolved oxygen at equilibrium than warm water, but deep water is not necessarily in contact with fresh oxygen from the air.",
			"A single surface reading does not show how much oxygen is available in deeper habitat."
		],
		openQuestions: [
			"Was oxygen measured through the full depth of the lake?",
			"How long had the layers been isolated when sampling occurred?"
		],
		whatWouldChangeMinds: ["Compare temperature and dissolved oxygen at multiple depths through the stratified season."],
		misconceptions: ["Colder deep water is not automatically better oxygenated."],
		editorSummary: "Vertical isolation can lead to deep oxygen depletion despite oxygenated surface water.",
		population: "Freshwater lakes that stratify and develop oxygen gradients.",
		scope: "Distinguish oxygen solubility from actual oxygen supply and consumption.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "The pattern depends on mixing, organic matter and demands at the sediment and in the water.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("Dissolved Oxygen and Water", "U.S. Geological Survey", undefined, "https://www.usgs.gov/water-science-school/science/dissolved-oxygen-and-water", "", "Explains oxygen solubility and gives examples of contrasting surface and deep oxygen conditions.", "technical_reference", "supports", checkedAt),
			researchSource("Why Study Lakes? An Overview of USGS Lake Studies in Wisconsin", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/fs/fs06303/", "", "Describes oxygen depletion below the mixed layer when deep water is cut off from atmospheric exchange.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-shallower-secchi-depth-prove-a-lake-has-more-algae",
		title: "Does a shallower Secchi depth prove a lake has more algae?",
		bottomLine: "No. Secchi depth shows how far down a disk remains visible. Algae can make it disappear sooner, but suspended sediment and dissolved color can also reduce visibility.",
		stableCore: [
			"Secchi depth is a measure of water transparency. A chlorophyll measurement can help check whether algae explain the change.",
			"Lighting, waves and the observation protocol can affect comparisons between visits."
		],
		openQuestions: [
			"Were sediments or colored runoff present before sampling?",
			"Were clarity and chlorophyll measured together at comparable locations?"
		],
		whatWouldChangeMinds: ["Compare the disk readings with chlorophyll, suspended material and conditions at the time of measurement."],
		misconceptions: ["A transparency change does not identify its cause on its own."],
		editorSummary: "Several processes besides algal growth can reduce Secchi depth.",
		population: "Field measurements of lake transparency.",
		scope: "Distinguish clarity indicators from specific causes of light loss.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "The relative effects of particles, algae and dissolved color vary among lakes.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("National Lakes Assessment: Field Operations Manual, Version 1.2", "U.S. Environmental Protection Agency", 2022, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1015CVC.txt", "", "Describes the Secchi field method and separate chlorophyll sampling.", "technical_reference", "supports", checkedAt),
			researchSource("Water-Quality Characteristics of Michigan’s Inland Lakes, 2001–10", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/sir/2011/5233/pdf/sir2011-5233_web.pdf", "", "Explains that algae, suspended sediment and dissolved material can all reduce lake clarity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-chlorophyll-a-directly-count-the-algal-cells-in-a-lake",
		title: "Does chlorophyll a directly count the algal cells in a lake?",
		bottomLine: "No. The test measures a photosynthetic pigment. It is useful as an indicator of algal abundance, but individual cells and species can contain different amounts of pigment. The same measured concentration need not represent the same number of cells.",
		stableCore: [
			"A chlorophyll sample represents the water and depth that were sampled, not automatically the entire lake.",
			"Counts or identifications require additional observations, such as microscopy, rather than reading them from the pigment concentration."
		],
		openQuestions: [
			"Were samples collected at similar depths and stages of the growing season?",
			"Were cell counts or algal composition measured alongside the pigment?"
		],
		whatWouldChangeMinds: ["Compare pigment concentrations with independent counts or biomass measurements from the same samples."],
		misconceptions: ["A concentration of chlorophyll a is not a species identification or a test for toxins."],
		editorSummary: "Chlorophyll a measures pigment and serves as a proxy for algal abundance.",
		population: "Lake water samples used to measure chlorophyll a.",
		scope: "Distinguish a pigment index from counts, composition and other sample properties.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "Pigment content varies with species, growing conditions and the spatial pattern of algae.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("National Lakes Assessment: Field Operations Manual, Version 1.2", "U.S. Environmental Protection Agency", 2022, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1015CVC.txt", "", "Defines chlorophyll a sampling and the assessment's use of separate biological samples.", "technical_reference", "supports", checkedAt),
			researchSource("National Lakes Assessment Report", "U.S. Environmental Protection Agency", undefined, "https://nationallakesassessment.epa.gov/webreport/", "", "Explains use of chlorophyll a as one indicator alongside separately measured conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-lakes-residence-time-tell-you-exactly-when-water-entering-today-will-leave",
		title: "Does a lake’s residence time tell you exactly when water entering today will leave?",
		bottomLine: "No. A common estimate divides the lake's volume by its outflow under roughly steady conditions. The result is a useful average scale. Some water can take a short route to the outlet while other water circulates or remains in the lake longer.",
		stableCore: [
			"If a lake holds 500 units of water and 10 flow out each day, the nominal residence time is 50 days.",
			"Inflow location, the depth of the outlet and layering can change the routes and travel times within a lake."
		],
		openQuestions: [
			"Was the calculation based on a stable volume and representative flows?",
			"Is the inlet likely to mix throughout the basin or reach the outlet more directly?"
		],
		whatWouldChangeMinds: ["Use time-varying flow and depth data or tracer observations if the distribution of actual travel times matters."],
		misconceptions: ["A 50-day mean does not mean all the original water is gone at the end of day 50."],
		editorSummary: "Hydraulic residence time summarizes renewal at the scale of the basin.",
		population: "Lakes and reservoirs with measured or estimated inflow, outflow and water volume.",
		scope: "Separate nominal residence time from the trajectory of a particular parcel.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "The estimate is sensitive to altered flows, storage and incomplete mixing.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("The Lake and Reservoir Restoration Guidance Manual", "U.S. Environmental Protection Agency", 1990, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=00001K2S.txt", "", "Gives the volume-to-flow method and states the equal-inflow-and-outflow assumption.", "technical_reference", "supports", checkedAt),
			researchSource("Characteristics of Lakes in the Western United States, Volume 1", "U.S. Environmental Protection Agency", undefined, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=2000IATI.TXT", "", "Discusses exchange of lake water and cases in which inflow can bypass much of the basin.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-one-foot-drop-in-reservoir-level-always-mean-the-same-volume-was-lost",
		title: "Does a one-foot drop in reservoir level always mean the same volume was lost?",
		bottomLine: "No. The amount lost depends on how much surface area the reservoir has across that range of elevations. The same drop can represent more water when the reservoir spreads over a wide area than when the remaining water occupies a narrow basin.",
		stableCore: [
			"A level gauge measures elevation rather than volume.",
			"A stage-capacity table converts levels into volumes using the shape of the basin, usually determined from a survey."
		],
		openQuestions: [
			"Which two levels are being compared?",
			"Does the storage table reflect the current reservoir shape and the same elevation reference?"
		],
		whatWouldChangeMinds: ["Subtract storage values at the two elevations using a current, compatible stage-capacity table."],
		misconceptions: ["A change measured in feet is not itself a volume change."],
		editorSummary: "Reservoir shape determines the volume associated with a change in level.",
		population: "Reservoirs with known elevation and capacity relationships.",
		scope: "Distinguish a one-dimensional stage measurement from stored water volume.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "The relationship varies by site, and old surveys can overstate capacity after sediment accumulation.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("Explanation of the Records", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/wdr/2005/wdr-il-05/misc/cdextion.htm", "", "Explains the need for tables or curves relating water stage to contents.", "technical_reference", "supports", checkedAt),
			researchSource("Bathymetric Contour Maps, Surface Area and Capacity Tables, and Bathymetric Change Maps for Selected Water-Supply Lakes in North-Central and West-Central Missouri, 2020", "U.S. Geological Survey", 2023, "https://pubs.usgs.gov/publication/sir20235046/full", "10.3133/sir20235046", "Provides surveyed depth, area and storage relationships for several water-supply lakes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-reservoir-lose-capacity-even-if-its-maximum-water-level-has-not-changed",
		title: "Can a reservoir lose capacity even if its maximum water level has not changed?",
		bottomLine: "Yes. Sediment can settle in the basin and occupy space once available for water. The surface can rise to the old maximum elevation even though less water fits below it.",
		stableCore: [
			"Capacity is the volume available at a given level. Storage is how much water is present at a particular time.",
			"Updated surveys of the underwater terrain help distinguish a loss of capacity from a temporary fall in stored water."
		],
		openQuestions: [
			"Are the capacity estimates based on comparable surveys and elevation references?",
			"Where in the reservoir has deposited sediment changed the bottom?"
		],
		whatWouldChangeMinds: ["Compare repeated bathymetric surveys across the same footprint and elevations."],
		misconceptions: ["A full water level does not mean the reservoir still holds its original design volume."],
		editorSummary: "Sediment can reduce capacity without changing the maximum pool elevation.",
		population: "Reservoirs receiving sediment from their watersheds.",
		scope: "Distinguish long-term physical capacity changes from short-term water-level fluctuations.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "Deposition and survey methods vary with location and time.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("Bathymetric Contour Maps, Surface Area and Capacity Tables, and Bathymetric Change Maps for Selected Water-Supply Lakes in North-Central and West-Central Missouri, 2020", "U.S. Geological Survey", 2023, "https://pubs.usgs.gov/publication/sir20235046/full", "10.3133/sir20235046", "Documents how old capacity tables can overestimate storage after sediment accumulates.", "technical_reference", "supports", checkedAt),
			researchSource("Reservoir Sedimentation Technical Guide", "U.S. Bureau of Reclamation", 1982, "https://www.usbr.gov/tsc/techreferences/reservoir/ReservoirSedimentationTechGuide10_1982.pdf", "", "Explains using repeat surveys and elevation-capacity curves to assess sediment accumulation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-lakes-level-fall-even-without-an-outflowing-river",
		title: "Can a lake’s level fall even without an outflowing river?",
		bottomLine: "Yes. Water can leave through evaporation or underground flow. If losses are greater than precipitation and inflows, the lake loses storage without needing a surface outlet.",
		stableCore: [
			"Some lakes receive groundwater, some lose water to it, and some do both in different places.",
			"Upstream withdrawals can reduce inflow to a lake. A falling surface level alone cannot identify which input or loss changed."
		],
		openQuestions: [
			"Does the watershed record show changes in river inflow or upstream water use?",
			"What evidence is available on evaporation and groundwater exchange?"
		],
		whatWouldChangeMinds: ["Use a water budget with measured or estimated flows and check whether it explains the observed storage change."],
		misconceptions: ["A closed surface basin can still lose water to the atmosphere or groundwater."],
		editorSummary: "A lake can shrink when atmospheric or underground losses exceed water inputs.",
		population: "Lakes with no surface outlet or limited surface outflow.",
		scope: "Explain storage changes using a water budget rather than infer the cause from level alone.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "The dominant flow terms vary among lake systems and across seasons.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("Hydrologic Cycle and Interactions", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/circ/1995/circ1139/htdocs/natural_processes_of_ground.htm", "", "Describes evaporation and two-way groundwater exchange as terms in lake water budgets.", "technical_reference", "supports", checkedAt),
			researchSource("Integrated Science Strategy for Water Availability and Migratory Birds at Great Basin Terminal Lakes", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/cir1516/full", "", "Identifies inflow, evaporation and upstream water use as important controls on terminal lakes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-lake-sediment-keep-supplying-phosphorus-after-runoff-is-reduced",
		title: "Can lake sediment keep supplying phosphorus after runoff is reduced?",
		bottomLine: "Yes, in some lakes. Phosphorus accumulated in earlier years can be released from bottom sediments. Low-oxygen conditions can favor release from some sediments, so external inputs can fall before phosphorus in the water declines.",
		stableCore: [
			"Phosphorus added from outside the lake is called external loading. Release back into the water from within the lake is called internal loading.",
			"Mixing can move phosphorus from deep water into upper layers. The amount released varies with sediment chemistry, mixing and the seasonal oxygen pattern."
		],
		openQuestions: [
			"Are current external loads being measured as well as concentrations in the water?",
			"Do depth profiles and sediment evidence support release from the bottom?"
		],
		whatWouldChangeMinds: ["Compare changes in external input with sediment release estimates and seasonal depth profiles."],
		misconceptions: ["A delayed response to reduced runoff does not establish that the runoff measures failed."],
		editorSummary: "Stored phosphorus can continue to affect lake water after external inputs fall.",
		population: "Lakes with a history of phosphorus enrichment and possible release from sediments.",
		scope: "Distinguish external input, internal release and the observed rate of lake response.",
		excludedEvidence: ["Exclude lake-specific conditions or management conclusions without local observations."],
		uncertainty: "Sediment release differs substantially among basins and does not explain every slow recovery.",
		searchDatabases: ["Public lake monitoring manuals, water resources investigations and reservoir survey references"],
		sources: [
			researchSource("Volunteer Lake Monitoring: A Methods Manual", "U.S. Environmental Protection Agency", 1991, "https://www.epa.gov/system/files/documents/2025-07/volunteer-lake-monitoring-a-methods-manual-1991.pdf", "", "Explains oxygen-related sediment phosphorus release and the concept of internal loading.", "technical_reference", "supports", checkedAt),
			researchSource("The Lake and Reservoir Restoration Guidance Manual", "U.S. Environmental Protection Agency", 1990, "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=00001K2S.txt", "", "Discusses interactions among sediment supply, mixing and nutrient management.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
