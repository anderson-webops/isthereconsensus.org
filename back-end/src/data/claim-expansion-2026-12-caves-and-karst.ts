import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:29:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function karstEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "earth-and-geoscience",
		searchDatabases: ["USGS hydrogeology publications, National Park Service geology and monitoring reports, and NOAA paleoclimate references"],
		excludedEvidence: ["Exclude site access and parcel-specific hazard judgments without a current professional assessment."]
	}, checkedAt);
}

export const caveKarstClaims = [
	karstEntry({
		slug: "does-water-cut-limestone-caves-by-scraping-away-rock",
		title: "Does water form limestone caves mainly by scraping away rock?",
		bottomLine: "Usually the main process is dissolution. Water carrying dissolved carbon dioxide can react with limestone and carry some of the rock away in solution. As cracks widen, more water can flow through them. In some passages, flowing sediment also wears the rock mechanically.",
		stableCore: ["Water can enlarge openings chemically without carrying abrasive particles.", "Mechanical erosion can contribute in passages with flowing water and sediment."],
		openQuestions: ["Does the rock dissolve in the water moving through it?", "Are there signs of abrasion as well as dissolution?"],
		whatWouldChangeMinds: ["Compare cave-wall features, rock chemistry and traces of transported sediment."],
		misconceptions: ["Visible underground water does not establish that it acted mostly as a physical cutting tool."],
		editorSummary: "Water can enlarge openings chemically without carrying abrasive particles.",
		population: "Solution caves in limestone and other carbonate rock.",
		scope: "Chemical enlargement of fractures versus mechanical wear.",
		uncertainty: "The share due to each process varies with passage history, geology and flow.",
		sources: [
			reference("Solution Caves", "U.S. National Park Service", "https://home.nps.gov/subjects/caves/solution-caves.htm", "Explains chemical dissolution, physical erosion and karst drainage."),
			reference("Cave Geology in Depth", "U.S. National Park Service", "https://www.nps.gov/grba/planyourvisit/cave-geology-in-depth.htm", "Contrasts solution cave formation with other ways of forming passages.")
		]
	}),
	karstEntry({
		slug: "how-does-a-lava-tube-form-without-water-dissolving-rock",
		title: "How does a lava tube form without water dissolving rock?",
		bottomLine: "The outside of a lava flow can cool into a solid roof while hot lava keeps moving underneath. If the molten lava drains away, it can leave an empty tunnel inside the solid rock. The passage forms as the flow cools rather than being dissolved out of old limestone.",
		stableCore: ["The solid crust can form while the interior remains mobile.", "Drainage leaves a void once the lava supply drops or shifts elsewhere."],
		openQuestions: ["Does the passage run within a solidified lava flow?", "Are there wall or roof features indicating former lava flow?"],
		whatWouldChangeMinds: ["Compare the passage's wall rock and shapes with the surrounding flow features."],
		misconceptions: ["A tunnel in volcanic rock does not have to be an old limestone-style solution cave."],
		editorSummary: "The solid crust can form while the interior remains mobile.",
		population: "Primary lava tubes within solidified flows.",
		scope: "How cooling and drainage can create a cave passage.",
		uncertainty: "Not all volcanic cavities are tubes, and collapse can reshape a tube.",
		sources: [
			reference("Lava Caves and Tubes", "U.S. National Park Service", "https://www.nps.gov/subjects/caves/lava-caves-or-tubes.htm", "Explains how a cooled roof and a draining flow leave a lava tube."),
			reference("Basaltic Lava Flows", "U.S. National Park Service", "https://www.nps.gov/subjects/volcanoes/basaltic-lava-flows.htm", "Describes crusting channels or flow insulation as ways to create lava tubes.")
		]
	}),
	karstEntry({
		slug: "do-all-limestone-caves-form-from-water-seeping-down-from-the-surface",
		title: "Do all limestone caves form from water seeping down from the surface?",
		bottomLine: "No. Some cave systems develop partly from water rising from depth. At Carlsbad Cavern, evidence indicates that sulfur-bearing water met oxygen-rich water and produced acid that dissolved limestone. The resulting gypsum deposits help distinguish this history from ordinary dissolution by carbon dioxide in descending rainwater.",
		stableCore: ["Dissolving water does not always arrive from above.", "Mineral deposits and passage form can provide clues about the source of acidity."],
		openQuestions: ["Are there mineral remnants consistent with the proposed chemistry?", "Does the geometry suggest upward flow, downward flow, or multiple episodes?"],
		whatWouldChangeMinds: ["Compare passage patterns and mineral evidence with the local groundwater and geologic history."],
		misconceptions: ["Limestone bedrock alone does not identify which cave-forming process dominated."],
		editorSummary: "Dissolving water does not always arrive from above.",
		population: "Carbonate caves formed by descending recharge or rising groundwater.",
		scope: "Explain different origins of the dissolving water.",
		uncertainty: "Later alteration can obscure early minerals and make a cave's origin difficult to reconstruct.",
		sources: [
			reference("Cave and Karst Systems: Carlsbad Caverns", "U.S. National Park Service", "https://home.nps.gov/cave/learn/nature/cave.htm", "Describes ascending waters and gypsum evidence of sulfuric acid dissolution."),
			reference("Geologic Fundamentals of Great Basin National Park Caves", "U.S. National Park Service", "https://www.nps.gov/articles/000/grba-geologic-fundamentals.htm", "Distinguishes cave formation driven by descending and ascending water.")
		]
	}),
	karstEntry({
		slug: "do-all-karst-sinkholes-form-suddenly",
		title: "Do all karst sinkholes form suddenly?",
		bottomLine: "No. Some depressions deepen gradually as soluble rock or overlying soil is removed from below. Others appear abruptly when a space under a layer of soil becomes too large for that layer to bridge. Slow underground change can therefore precede both gradual surface settling and a sudden collapse.",
		stableCore: ["A sinkhole can form by gradual subsidence or sudden collapse.", "The type and behavior of material above cavities help determine the surface expression."],
		openQuestions: ["What material covers the soluble rock?", "Does the surface record show gradual settlement or an abrupt opening?"],
		whatWouldChangeMinds: ["Compare the geologic profile with dated surface observations."],
		misconceptions: ["A sudden opening does not mean the underlying cavity formed at the same moment."],
		editorSummary: "A sinkhole can form by gradual subsidence or sudden collapse.",
		population: "Natural karst depressions in soluble-rock terrain.",
		scope: "Distinguish formation of a cavity from when it becomes visible at the surface.",
		uncertainty: "One description of a depression cannot diagnose the risk at a particular site.",
		sources: [
			reference("Sinkholes", "U.S. Geological Survey", "https://www.usgs.gov/water-science-school/science/sinkholes", "Describes dissolution, gradual cover subsidence and sudden cover collapse."),
			reference("Characteristics of Karst Aquifers in Tennessee", "U.S. Geological Survey", "https://pubs.usgs.gov/wri/wri974097/text/karst.html", "Describes sinking streams, underground recharge and karst depressions.")
		]
	}),
	karstEntry({
		slug: "where-does-a-stream-go-when-it-disappears-into-limestone",
		title: "Where does a stream go when it disappears into limestone?",
		bottomLine: "It can enter cracks, openings or a cave passage and continue as groundwater. Some of that water may surface at a spring and rejoin a stream. The connection is not always obvious from the landscape because underground channels can branch or cross beneath a surface ridge.",
		stableCore: ["A sinking stream can supply water to an underground drainage network.", "Water can return to the surface at a spring rather than in the dry part of the original channel."],
		openQuestions: ["Is the stream losing water to a visible swallow point or to smaller openings?", "Which springs respond to the stream at similar conditions?"],
		whatWouldChangeMinds: ["Compare discharge and tracer evidence at candidate outlets."],
		misconceptions: ["A dry channel downstream does not mean the upstream water ceased to exist."],
		editorSummary: "A sinking stream can supply water to an underground drainage network.",
		population: "Sinking streams and springs in karst landscapes.",
		scope: "Describe surface water passing underground and sometimes reemerging.",
		uncertainty: "Several underground routes and water sources may contribute to one spring.",
		sources: [
			reference("Characteristics of Karst Aquifers in Tennessee", "U.S. Geological Survey", "https://pubs.usgs.gov/wri/wri974097/text/karst.html", "Describes sinking streams, underground recharge and karst depressions."),
			reference("Natural Processes of Ground-Water and Surface-Water Interaction", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/circ1139/htdocs/natural_processes_of_ground.htm", "Explains flow through karst and why drainage divides at the surface and underground may differ.")
		]
	}),
	karstEntry({
		slug: "can-karst-groundwater-cross-a-surface-watershed-divide",
		title: "Can karst groundwater cross a surface watershed divide?",
		bottomLine: "Yes. A ridge separates the directions water runs on the surface. In karst, water underground follows connected openings and differences in hydraulic head. Those paths can cross under the ridge and feed a spring in a different surface basin.",
		stableCore: ["A surface watershed boundary describes overland drainage.", "A groundwater basin is controlled by subsurface pathways and hydraulic conditions."],
		openQuestions: ["Has the basin boundary been measured below ground?", "Do the pathways shift between wet and dry conditions?"],
		whatWouldChangeMinds: ["Compare hydraulic-head measurements and tracer connections with the surface drainage map."],
		misconceptions: ["A topographic boundary does not automatically separate groundwater."],
		editorSummary: "A surface watershed boundary describes overland drainage.",
		population: "Karst aquifers beneath mapped surface watersheds.",
		scope: "Why a surface divide and groundwater divide need not coincide.",
		uncertainty: "Some underground divides shift with groundwater levels.",
		sources: [
			reference("Natural Processes of Ground-Water and Surface-Water Interaction", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/circ1139/htdocs/natural_processes_of_ground.htm", "Explains flow through karst and why drainage divides at the surface and underground may differ."),
			reference("Mapping Karst Groundwater Flow Paths and Recharge Areas for Fern Cave", "U.S. Geological Survey", "https://pubs.usgs.gov/sim/3506/sim3506_sheet_1.pdf", "Shows how traces reveal connections and documents hydrologic limits of mapped basin boundaries.")
		]
	}),
	karstEntry({
		slug: "what-does-dye-at-a-spring-prove-about-a-cave-water-connection",
		title: "What does dye at a spring show about a cave water connection?",
		bottomLine: "When an identifiable tracer introduced at one site is later detected at a spring, it shows that water traveled between those points under the conditions tested. Arrival timing can show how soon some of the tracer got there. The result does not map every underground branch or prove the same route is used in every season.",
		stableCore: ["A successful trace supports a hydraulic connection during the test.", "Detection timing describes tracer movement, not the complete shape of the channels."],
		openQuestions: ["Were background signals and other tracer tests distinguished?", "What flow conditions prevailed when the connection was observed?"],
		whatWouldChangeMinds: ["Compare multiple documented traces under different hydrologic conditions."],
		misconceptions: ["A tracer appearing at one outlet does not show that no other outlet receives water."],
		editorSummary: "A successful trace supports a hydraulic connection during the test.",
		population: "Professional karst groundwater tracing studies.",
		scope: "Interpret the evidence of a successful trace without describing a field procedure.",
		uncertainty: "Nondetection can reflect dilution, sampling or changed routes as well as lack of connection.",
		sources: [
			reference("Ground-Water Quality Protection: Why It’s Important to You", "U.S. Geological Survey", "https://pubs.usgs.gov/of/1995/ofr95376/", "Explains dye tracing as evidence of flow direction in karst aquifers."),
			reference("Mapping Karst Groundwater Flow Paths and Recharge Areas for Fern Cave", "U.S. Geological Survey", "https://pubs.usgs.gov/sim/3506/sim3506_sheet_1.pdf", "Shows how traces reveal connections and documents hydrologic limits of mapped basin boundaries.")
		]
	}),
	karstEntry({
		slug: "why-can-dry-cave-passages-sit-high-above-an-active-underground-river",
		title: "Why can dry cave passages sit high above an active underground river?",
		bottomLine: "A high passage can be a route water used when the groundwater level was higher. As a nearby river cuts deeper into its valley, the outlet and water level can fall. Underground flow then finds lower paths, leaving an older passage mostly dry. Mammoth Cave preserves several levels of this kind.",
		stableCore: ["A cave's present water level can differ from the level at which a passage formed.", "The elevation of a river outlet can influence where large cave streams develop."],
		openQuestions: ["Are the passages linked to former river levels or some other control?", "Does passage sediment help establish when it carried water?"],
		whatWouldChangeMinds: ["Compare passage elevations, shapes and dates with the river's history."],
		misconceptions: ["A dry passage need not have formed dry."],
		editorSummary: "A cave's present water level can differ from the level at which a passage formed.",
		population: "Multi-level solution caves such as Mammoth Cave.",
		scope: "Explain why older flow paths can remain above modern groundwater.",
		uncertainty: "Rock layers, changing recharge and local rerouting can complicate the sequence.",
		sources: [
			reference("How Mammoth Cave Formed", "U.S. National Park Service", "https://www.nps.gov/maca/learn/nature/how-mammoth-cave-formed.htm", "Explains passage development at different water levels through time."),
			reference("Mammoth Cave National Park Geologic Resources Inventory Report", "U.S. National Park Service", "https://irma.nps.gov/DataStore/FileSource/Get/2176242?filename=maca_gri_rpt_view.pdf", "Relates dry high passages and present streams to the development of the regional river system.")
		]
	}),
	karstEntry({
		slug: "can-you-tell-a-stalagmites-age-from-its-height",
		title: "Can you tell a stalagmite’s age from its height?",
		bottomLine: "Not by height alone. The amount added in a year depends on when water drips, how much mineral it carries, and the air and water conditions in the cave. Growth can slow or stop and then resume. Scientists can date some layers independently to estimate when they grew.",
		stableCore: ["Stalagmite growth rates differ across sites and can change through time.", "A pause in growth can leave elapsed time with no added height."],
		openQuestions: ["Are there dated layers or signs of a growth break?", "Is there evidence that visible bands are annual at this site?"],
		whatWouldChangeMinds: ["Compare independent dates at multiple heights to estimate the rate and identify gaps."],
		misconceptions: ["A taller deposit does not necessarily span more time than a shorter one."],
		editorSummary: "Stalagmite growth rates differ across sites and can change through time.",
		population: "Cave mineral deposits formed by dripping water.",
		scope: "How mineral deposition differs from a uniform clock.",
		uncertainty: "Dating precision and the quality of datable material vary across deposits.",
		sources: [
			reference("Speleothem Paleoclimate Records: White Paper", "NOAA National Centers for Environmental Information", "https://www.ncei.noaa.gov/pub/data/paleo/speleothem/speleothems.pdf", "Describes uranium-series dating and limitations of speleothem timelines."),
			reference("Geological Monitoring of Caves and Associated Landscapes", "U.S. National Park Service", "https://www.nps.gov/articles/caves-and-karst-geological-monitoring.htm", "Discusses cave microclimate, dripwater, mineral deposition, seasonal airflow and ice monitoring.")
		]
	}),
	karstEntry({
		slug: "why-is-temperature-often-more-stable-deep-inside-a-cave",
		title: "Why is temperature often more stable deep inside a cave?",
		bottomLine: "Rock around the passage slows the spread of daily and seasonal heat changes, and deep chambers often exchange less air with the outdoors. Their temperature can stay close to the local long-term average. Entrances and well-ventilated passages can vary much more.",
		stableCore: ["Rock and restricted ventilation buffer many deep cave environments.", "Cave temperature stability depends on passage shape and access to outside air."],
		openQuestions: ["How far is the measurement from entrances, shafts or flowing water?", "Was temperature tracked through a whole seasonal cycle?"],
		whatWouldChangeMinds: ["Compare simultaneous temperature records from outside, at the entrance and deep inside."],
		misconceptions: ["There is no single temperature shared by all caves."],
		editorSummary: "Rock and restricted ventilation buffer many deep cave environments.",
		population: "Air temperature in cave entrances and interiors.",
		scope: "Why outside temperature swings often weaken inside a cave.",
		uncertainty: "Groundwater, airflow, elevation and cave geometry can shift local temperatures.",
		sources: [
			reference("Geological Monitoring of Caves and Associated Landscapes", "U.S. National Park Service", "https://www.nps.gov/articles/caves-and-karst-geological-monitoring.htm", "Discusses cave microclimate, dripwater, mineral deposition, seasonal airflow and ice monitoring."),
			reference("Weather: Carlsbad Caverns National Park", "U.S. National Park Service", "https://home.nps.gov/cave/learn/nature/weather.htm", "Describes cave temperatures and variation in areas affected by outside air.")
		]
	}),
	karstEntry({
		slug: "why-can-a-cave-blow-air-out-one-day-and-draw-it-in-the-next",
		title: "Why can a cave blow air out one day and draw it in the next?",
		bottomLine: "The direction can reverse when outdoor air pressure changes faster than pressure inside a cave. Air can flow in when outside pressure is higher and out when cave pressure is higher. Temperature differences and multiple entrances can also drive circulation, so not every cave wind has the same cause.",
		stableCore: ["Pressure differences can drive cave airflow in either direction.", "Entrance size and connections influence how quickly pressures equalize."],
		openQuestions: ["Did changes in outside pressure precede the reversal?", "Could temperature differences between high and low entrances be driving the flow?"],
		whatWouldChangeMinds: ["Compare airflow direction with simultaneous pressures and temperatures."],
		misconceptions: ["A reversing breeze need not mean the cave has a large exit at the far end."],
		editorSummary: "Pressure differences can drive cave airflow in either direction.",
		population: "Cave ventilation, particularly in caves such as Wind Cave.",
		scope: "Explain pressure-driven cave breathing and alternatives.",
		uncertainty: "Pressure and temperature effects can interact, and airflow can differ by passage.",
		sources: [
			reference("What Causes the Wind of Wind Cave?", "U.S. National Park Service", "https://www.nps.gov/wica/learn/education/what-causes-the-wind-of-wind-cave.htm", "Explains barometric cave breathing and reversing airflow."),
			reference("Geological Monitoring of Caves and Associated Landscapes", "U.S. National Park Service", "https://www.nps.gov/articles/caves-and-karst-geological-monitoring.htm", "Discusses cave microclimate, dripwater, mineral deposition, seasonal airflow and ice monitoring.")
		]
	}),
	karstEntry({
		slug: "how-can-a-rock-cave-keep-ice-through-the-summer",
		title: "How can a rock cave keep ice through the summer?",
		bottomLine: "Some passages slope down into a chamber that collects cold, dense winter air. With little warm air reaching the chamber in summer, ice formed there can survive the warmer months. This is ice inside a cave made of rock, different from a passage melted through a glacier.",
		stableCore: ["The cave passage can trap cold air after winter.", "Water and a cold enough chamber are both needed for ice to build and persist."],
		openQuestions: ["Does the entrance and chamber shape help retain winter air?", "How does ice volume change through summer and over several years?"],
		whatWouldChangeMinds: ["Track chamber temperature and ice volume through both winter and summer."],
		misconceptions: ["An ice-filled rock cave is not necessarily a glacial cave."],
		editorSummary: "The cave passage can trap cold air after winter.",
		population: "Rock caves that retain ice across seasons.",
		scope: "Explain how cave geometry can preserve ice through summer.",
		uncertainty: "Some caves rely on different ventilation patterns, and retained ice can still shrink.",
		sources: [
			reference("Ice Caves", "U.S. National Park Service", "https://www.nps.gov/subjects/caves/ice-caves.htm", "Distinguishes glacier passages and ice in rock caves and explains cold-air trapping."),
			reference("Geological Monitoring of Caves and Associated Landscapes", "U.S. National Park Service", "https://www.nps.gov/articles/caves-and-karst-geological-monitoring.htm", "Discusses cave microclimate, dripwater, mineral deposition, seasonal airflow and ice monitoring.")
		]
	}),
	karstEntry({
		slug: "does-oxygen-in-a-cave-deposit-directly-record-past-rainfall",
		title: "Does the oxygen isotope ratio in a cave deposit directly record past rainfall?",
		bottomLine: "It can be a clue, but it is not a direct measurement of rain. The oxygen isotope ratio can respond to where the moisture came from, when it fell, and conditions in the soil and cave. To infer rainfall from a deposit, researchers need local evidence about which processes shaped its record and independent dates for the layers.",
		stableCore: ["Speleothem chemistry can preserve information about past water and climate.", "Several effects can produce similar changes in a measured isotope ratio."],
		openQuestions: ["Has the site's dripwater and rainfall chemistry been monitored?", "Do other dated climate records support the proposed interpretation?"],
		whatWouldChangeMinds: ["Compare a dated cave record with local monitoring and independent regional climate evidence."],
		misconceptions: ["A change in an isotope ratio does not translate into one universal change in rainfall amount."],
		editorSummary: "Speleothem chemistry can preserve information about past water and climate.",
		population: "Speleothem oxygen isotope records used in paleoclimate studies.",
		scope: "Distinguish a climate proxy from a direct rain gauge.",
		uncertainty: "Water mixing, recharge season and mineral deposition can complicate an interpretation.",
		sources: [
			reference("How Can Caves Teach Us About Climate?", "NOAA National Centers for Environmental Information", "https://www.ncei.noaa.gov/news/how-can-caves-teach-us-about-climate", "Introduces dated cave deposits and oxygen isotope measurements as climate evidence."),
			reference("U.S. Geological Survey Karst Interest Group Proceedings, 2024", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/ofr20241067/full", "Discusses processes that influence isotopes in cave deposits and biases in growth and deposition.")
		]
	})
];
