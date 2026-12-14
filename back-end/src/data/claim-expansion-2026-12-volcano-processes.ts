import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:01:30.000Z";
const topicSlug = "earth-and-geoscience";

export const volcanoProcessesClaims = [
	reviewedEntry({
		topicSlug,
		slug: "what-is-the-difference-between-magma-and-lava",
		title: "What is the difference between magma and lava?",
		bottomLine: "Magma is molten or partly molten rock below Earth’s surface. Lava is the molten rock that has erupted onto the surface, including the seafloor. It does not need to change into a different kind of rock for the name to change.",
		stableCore: [
			"Magma can contain crystals and dissolved gases as well as melt.",
			"Geologists also use lava for the rock that a flow leaves as it cools and solidifies."
		],
		openQuestions: [
			"Is the material still underground or has it erupted?",
			"Is the source describing molten material or its solidified flow?"
		],
		whatWouldChangeMinds: ["Check where in the volcanic system the material is being described."],
		misconceptions: ["Magma and lava are not classified solely by temperature."],
		editorSummary: "The change from magma to lava describes eruption at the surface, not a required change of composition.",
		population: "Molten rock in terrestrial volcanic systems.",
		scope: "Clarify common geological terminology.",
		excludedEvidence: ["Exclude inferring composition, temperature or eruption style from the word alone."],
		uncertainty: "Published usage can include both active and solidified lava flows.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("About Volcanoes", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/vhp/about-volcanoes", "", "Defines magma below the surface and lava once it erupts.", "technical_reference", "supports", checkedAt),
			researchSource("Lava Flows", "U.S. National Park Service", undefined, "https://www.nps.gov/subjects/volcanoes/lava-flows.htm", "", "Describes erupted lava and the solid rock flows left after cooling.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-volcanic-ash-the-same-as-smoke-from-burning-material",
		title: "Is volcanic ash the same as smoke from burning material?",
		bottomLine: "No. Volcanic ash is made of small pieces of rock, minerals or volcanic glass thrown out during an eruption. The cloud may contain gases too, but the ash particles are not the residue left by material burning.",
		stableCore: [
			"Ash is a size category for fine volcanic fragments, not a single substance.",
			"Some fragments come from magma that cooled quickly; others come from rocks already present in the volcano."
		],
		openQuestions: [
			"Are observations describing solid particles or gases and droplets in a plume?",
			"What does examination of the deposited particles show?"
		],
		whatWouldChangeMinds: ["Use sample descriptions or monitoring data rather than identifying particles from color alone."],
		misconceptions: ["A plume that looks like smoke can contain very different material."],
		editorSummary: "Volcanic ash is fragmented mineral and rock material, not ordinary combustion ash.",
		population: "Ash particles and mixtures found in volcanic plumes.",
		scope: "Describe their composition rather than give exposure advice.",
		excludedEvidence: ["Exclude assessing the danger of an ongoing event from the visible plume."],
		uncertainty: "The fractions of glass, minerals and older rock vary by eruption.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Components of Ash", "U.S. Geological Survey", undefined, "https://volcanoes.usgs.gov/volcanic_ash/components_ash.html", "", "Describes the mix of glass shards, crystals and older rock fragments.", "technical_reference", "supports", checkedAt),
			researchSource("Volcanic Ash, Tephra Fall, and Fallout Deposits", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/000/volcanic-ash-tephra-fall-and-fallout-deposits.htm", "", "Defines volcanic ash within the size classes of erupted material.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-some-volcanoes-erupt-lava-quietly-while-others-erupt-explosively",
		title: "Why can some volcanoes erupt lava quietly while others erupt explosively?",
		bottomLine: "One reason is how easily gas escapes from rising magma. Bubbles can escape more readily from runny magma. In thicker magma, gas can build pressure and help fragment the magma. Gas content, ascent and contact with water matter too, so no single property determines the outcome.",
		stableCore: [
			"As pressure drops, dissolved gases can form expanding bubbles.",
			"The same volcano can produce different eruption styles over time or during a single episode."
		],
		openQuestions: [
			"How readily could bubbles escape through the magma?",
			"Was there a role for external water or a change in how material reached the vent?"
		],
		whatWouldChangeMinds: ["Compare erupted products and observations of the episode before assigning the mechanism."],
		misconceptions: ["An explosive eruption is not determined by magma composition alone."],
		editorSummary: "Gas escape and magma flow properties help distinguish explosive and effusive eruptions.",
		population: "General terrestrial magmatic eruption styles.",
		scope: "Explain physical causes without predicting a specific eruption.",
		excludedEvidence: ["Exclude using a simple viscosity ranking to forecast hazards."],
		uncertainty: "Natural eruptions can mix several mechanisms or change style.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("How Do Volcanoes Erupt?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/how-do-volcanoes-erupt", "", "Explains how magma viscosity and ease of gas escape affect eruption behavior.", "technical_reference", "supports", checkedAt),
			researchSource("Eruption Classifications", "U.S. National Park Service", undefined, "https://www.nps.gov/subjects/volcanoes/eruption-classifications.htm", "", "Distinguishes magmatic, steam-driven and water–magma interaction eruptions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-lava-keep-flowing-under-a-solid-roof",
		title: "How can lava keep flowing under a solid roof?",
		bottomLine: "The surface of a lava stream can cool into solid rock while hot lava keeps moving underneath. The crust slows heat loss from the flow. After the lava supply stops or changes course, the channel can drain and leave a hollow lava tube.",
		stableCore: [
			"A lava tube is a passage formed within a flow, rather than a preexisting tunnel that every flow uses.",
			"A roof can form while lava is still being supplied upstream."
		],
		openQuestions: [
			"Is there geological evidence of a cooled crust around a former flow channel?",
			"Did the channel drain, or did lava solidify inside it?"
		],
		whatWouldChangeMinds: ["Check the structure of the flow and its connection to the vent area before interpreting a cavity."],
		misconceptions: ["A solid surface does not establish that all the material underneath has cooled."],
		editorSummary: "A lava flow can make its own insulated channel and drain to leave a tube.",
		population: "Lava flows capable of developing a solid crust over a moving interior.",
		scope: "Explain formation and drainage of lava tubes.",
		excludedEvidence: ["Exclude interpreting surface appearance as an access or safety assessment."],
		uncertainty: "Whether a tube remains open depends on flow history and later collapse or filling.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Volcano Hazards Program Glossary: Lava Tube", "U.S. Geological Survey", undefined, "https://volcanoes.usgs.gov/vsc/glossary/lava_tube.html", "", "Describes tubes forming as channels crust over and drain.", "technical_reference", "supports", checkedAt),
			researchSource("Lava Flows", "U.S. National Park Service", undefined, "https://www.nps.gov/subjects/volcanoes/lava-flows.htm", "", "Describes structures formed by lava flows during cooling and emplacement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-one-basalt-eruption-make-both-smooth-and-rough-lava",
		title: "Can one basalt eruption make both smooth and rough lava?",
		bottomLine: "Yes. Flowing basalt can make smooth, ropy pāhoehoe or jagged, rubbly ʻaʻā. A flow may begin with a smoother surface and become rougher downstream as it cools, changes viscosity and is strained. The two textures do not require different rock compositions.",
		stableCore: [
			"A surface can stretch or break depending on its condition and the motion of lava beneath it.",
			"Temperature and deformation can vary along one flow."
		],
		openQuestions: [
			"Are the smooth and rough surfaces connected in the same flow?",
			"Do the rock composition and field relationships support a common source?"
		],
		whatWouldChangeMinds: ["Trace the contact and compare rock samples before identifying separate eruptions from texture alone."],
		misconceptions: ["A different surface texture does not automatically signal a different kind of magma."],
		editorSummary: "A single basalt eruption can leave both ropy and blocky flow surfaces.",
		population: "Basaltic flows showing pāhoehoe and ʻaʻā textures.",
		scope: "Distinguish changing flow behavior from a change in composition.",
		excludedEvidence: ["Exclude inferring exact flow speed from texture alone."],
		uncertainty: "Different eruption and terrain conditions can produce transitional textures.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Lava Flow Forms", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/000/lava-flow-forms.htm", "", "Explains why the two forms can share composition and how one can transition into the other.", "technical_reference", "supports", checkedAt),
			researchSource("Lava at El Malpais National Monument", "U.S. National Park Service", undefined, "https://www.nps.gov/elma/learn/nature/lava.htm", "", "Describes both forms appearing during the same volcanic eruption.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-volcanic-caldera-always-form-by-blasting-a-hole-out-of-the-ground",
		title: "Does a volcanic caldera always form by blasting a hole out of the ground?",
		bottomLine: "No. A caldera is a large volcanic depression that typically forms when the ground drops as magma moves out of storage below it. The magma can leave during an explosive eruption or flow elsewhere. The collapse is part of the explanation for the depression.",
		stableCore: [
			"Magma can move laterally, so the place where ground sinks need not be the only vent.",
			"A small crater and a large collapse depression are not automatically the same type of feature."
		],
		openQuestions: [
			"Do mapped faults and deposits support a collapse origin?",
			"Where did magma leave or move during the event?"
		],
		whatWouldChangeMinds: ["Compare the depression’s structure with the deposits and known vents before describing how it formed."],
		misconceptions: ["A caldera is not simply a large hole excavated by ejecting every bit of missing surface material."],
		editorSummary: "Withdrawal of magma can cause collapse that creates a caldera.",
		population: "Collapse depressions in volcanic systems.",
		scope: "Describe formation by collapse without assuming all calderas have identical histories.",
		excludedEvidence: ["Exclude inferring eruption size or current activity from the depression alone."],
		uncertainty: "Each system can combine collapse, eruptive deposits and later modification.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("What Happens When All That Lava Flows to the Surface?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/news/volcano-watch-what-happens-when-all-lava-flows-surface", "", "Explains collapse from rapid withdrawal of magma below a volcano.", "technical_reference", "supports", checkedAt),
			researchSource("Oceanic Hotspots", "U.S. National Park Service", undefined, "https://www.nps.gov/subjects/geology/plate-tectonics-oceanic-hotspots.htm", "", "Describes collapse features at oceanic hotspot volcanoes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-steam-driven-volcanic-eruption-occur-without-fresh-magma-reaching-the-surface",
		title: "Can a steam-driven volcanic eruption occur without fresh magma reaching the surface?",
		bottomLine: "Yes. Water can be heated by hot rock or magma below it and expand rapidly into steam. The explosion can eject steam and fragments of older rock without bringing up newly erupted magma. This is called a phreatic eruption.",
		stableCore: [
			"Heat can come from magma below the surface even if no fresh magma is found in the debris.",
			"Some other eruptions involve newly erupted magma interacting directly with water, a different classification."
		],
		openQuestions: [
			"Does the debris contain fresh magmatic material or mainly older rock?",
			"What evidence is available on the water and source of heat?"
		],
		whatWouldChangeMinds: ["Use observations and sample descriptions before distinguishing steam-driven from magma-producing activity."],
		misconceptions: ["A burst of ash does not by itself prove that fresh magma reached the surface."],
		editorSummary: "Expanding steam can eject older rock without fresh lava erupting.",
		population: "Steam-driven eruptions in volcanic or hydrothermal settings.",
		scope: "Explain the general phreatic mechanism and its products.",
		excludedEvidence: ["Exclude diagnosing an ongoing event from appearance alone."],
		uncertainty: "Mixed and poorly sampled events can be hard to classify.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Volcano Hazards Program Glossary: Phreatic Eruption", "U.S. Geological Survey", undefined, "https://volcanoes.usgs.gov/volcanic_ash/glossary/phreatic_eruption.html", "", "Defines phreatic explosions produced when water is heated by existing hot material.", "technical_reference", "supports", checkedAt),
			researchSource("Eruption Classifications", "U.S. National Park Service", undefined, "https://www.nps.gov/subjects/volcanoes/eruption-classifications.htm", "", "Distinguishes steam-driven activity without fresh magma from eruptions involving newly erupted magma.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-lahar-happen-long-after-a-volcanic-eruption",
		title: "Can a lahar happen long after a volcanic eruption?",
		bottomLine: "Yes. A lahar is a flow of water mixed with volcanic debris. Heavy rain can remobilize loose ash and rock long after the erupting volcano has gone quiet. Volcanic debris flows do not require fresh lava or a new eruption.",
		stableCore: [
			"Lahars can also form during eruptions when snow or ice melts quickly.",
			"Existing loose deposits and an available source of water matter even between eruptions."
		],
		openQuestions: [
			"Is there loose volcanic sediment available to move?",
			"Was the flow associated with rainfall, snowmelt or another water release?"
		],
		whatWouldChangeMinds: ["Look at sediment and water conditions as well as volcanic activity records when interpreting an event."],
		misconceptions: ["A lahar is not necessarily a stream of molten lava."],
		editorSummary: "Rain or other water releases can remobilize volcanic debris after an eruption.",
		population: "Volcanic debris flows during and after eruptive activity.",
		scope: "Explain secondary flows without issuing event-specific safety instructions.",
		excludedEvidence: ["Exclude estimating timing, runout or local risk from this general mechanism."],
		uncertainty: "Local topography and sediment availability affect the likelihood and path.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Lahars Move Rapidly Down Valleys Like Rivers of Concrete", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/VHP/lahars-move-rapidly-down-valleys-rivers-concrete", "", "Defines volcanic debris flows and describes formation after rainfall.", "technical_reference", "supports", checkedAt),
			researchSource("Lahar: River of Volcanic Mud and Debris", "U.S. Geological Survey", 2018, "https://pubs.usgs.gov/fs/2018/3024/fs20183024.pdf", "", "Explains how secondary lahars can happen well after an eruption.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-dormant-volcano-mean-it-can-never-erupt-again",
		title: "Does a dormant volcano mean it can never erupt again?",
		bottomLine: "No. Dormant describes a volcano that is quiet now but may still be capable of erupting. Extinct generally implies that scientists do not expect another eruption. There is no single time-since-last-eruption rule that resolves every case.",
		stableCore: [
			"A volcano can be geologically active even while no eruption is occurring.",
			"Eruption history, signs of heat or magma below ground and the wider volcanic system matter."
		],
		openQuestions: [
			"What does the source mean by active, dormant or extinct?",
			"What evidence exists for the system’s history and its present state?"
		],
		whatWouldChangeMinds: ["Check the geological and monitoring descriptions rather than relying on the label alone."],
		misconceptions: ["Dormant does not mean the same as extinct."],
		editorSummary: "A quiet period is compatible with future volcanic activity.",
		population: "Volcanoes and volcanic fields classified by activity state.",
		scope: "Clarify terminology without assigning a status to a specific volcano.",
		excludedEvidence: ["Exclude forecasting timing based on an activity label alone."],
		uncertainty: "The terminology and available records are not uniform across systems.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Active, Dormant, and Extinct: Clarifying Confusing Classifications", "U.S. Geological Survey", undefined, "https://www.usgs.gov/observatories/yvo/news/active-dormant-and-extinct-clarifying-confusing-classifications", "", "Explains distinctions among active, dormant and extinct, and qualifies age thresholds.", "technical_reference", "supports", checkedAt),
			researchSource("Distributed Volcanic Fields: Patterns, Products, Processes, and Plumbing", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/pp1890A/full", "", "Discusses why long intervals without eruption do not by themselves establish extinction.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-us-volcano-alert-levels-and-aviation-color-codes-interchangeable",
		title: "Are U.S. volcano alert levels and aviation color codes interchangeable?",
		bottomLine: "No. The U.S. Geological Survey uses words for conditions and hazards on the ground, and colors for the potential ash hazard to aviation. The two may change together, but they can differ when an eruption mainly affects one audience.",
		stableCore: [
			"A lava flow can be important to people on the ground without producing a large airborne ash cloud.",
			"An alert is linked to an observatory notice that provides more detail than the level alone."
		],
		openQuestions: [
			"Is the alert for ground conditions or aviation?",
			"What hazard and change in activity does the accompanying notice report?"
		],
		whatWouldChangeMinds: ["Read the latest official notice for the relevant area and intended audience."],
		misconceptions: ["A ground alert and aviation code need not have matching severity ranks."],
		editorSummary: "The U.S. volcano alert system has separate scales for ground conditions and airborne ash.",
		population: "U.S. Geological Survey volcano notification categories.",
		scope: "Explain the two systems rather than give operational advice.",
		excludedEvidence: ["Exclude applying U.S. labels to other countries or inferring a local response from one word."],
		uncertainty: "Hazards and monitoring information can change during an event.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Alert Level System", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/VHP/alert-level-system", "", "Defines the two parts of the USGS volcano alert system.", "technical_reference", "supports", checkedAt),
			researchSource("What Are the Volcano Alert Level and Aviation Color Code?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/observatories/hvo/news/volcano-watch-what-are-volcano-alert-level-and-aviation-color-code", "", "Explains why the levels are chosen from monitoring and communicated in separate notices.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-low-explosivity-index-eruption-produce-a-large-lava-flow",
		title: "Can a low-explosivity-index eruption produce a large lava flow?",
		bottomLine: "Yes. The Volcanic Explosivity Index focuses on explosive activity, including the volume of ejected particles and the height of the eruption column. A steady outpouring of lava can cover a large area while producing little ash and receiving a low index value.",
		stableCore: [
			"The scale does not count the volume of flowing lava as explosive ejecta.",
			"A low index does not imply that lava cannot damage property or infrastructure."
		],
		openQuestions: [
			"Does the source give tephra volume, lava volume or both?",
			"Is the question about eruption explosivity or the footprint of a particular flow?"
		],
		whatWouldChangeMinds: ["Compare the measured lava extent and ash deposits separately before using the index to describe impacts."],
		misconceptions: ["The explosivity index is not a general ranking of every kind of volcanic hazard."],
		editorSummary: "Explosive ejecta and lava flows are measured separately.",
		population: "Volcanic Explosivity Index comparisons across explosive and effusive events.",
		scope: "Explain why small explosivity and substantial lava output can coexist.",
		excludedEvidence: ["Exclude turning an index value into a quantitative hazard forecast."],
		uncertainty: "Evidence can be incomplete for old eruptions and the index does not describe all products.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("The Volcanic Explosivity Index: A Tool for Comparing the Sizes of Explosive Volcanic Eruptions", "U.S. Geological Survey", undefined, "https://www.usgs.gov/observatories/yvo/news/volcanic-explosivity-index-a-tool-comparing-sizes-explosive-volcanic", "", "Explains why lava volume is not counted in determining the explosivity index.", "technical_reference", "supports", checkedAt),
			researchSource("Volcanic Explosivity Index", "U.S. National Park Service", 2022, "https://www.nps.gov/subjects/volcanoes/volcanic-explosivity-index.htm", "", "Describes the criteria and notes why the scale is less useful for effusive flows.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-some-underwater-lava-flows-form-rounded-pillows",
		title: "Why do some underwater lava flows form rounded pillows?",
		bottomLine: "When lava meets water, its outside can chill quickly into a skin. Hot lava keeps feeding and inflating the lobe until it bulges or breaks through and forms another lobe. Cooling leaves a set of rounded shapes called pillow lava.",
		stableCore: [
			"Pillow lava can form in lakes as well as in the ocean.",
			"Not all underwater eruptions produce pillows; flow and cooling conditions influence the shape."
		],
		openQuestions: [
			"Do the lobes show chilled margins and shapes consistent with underwater growth?",
			"Does other evidence indicate an ocean, lake or different water setting?"
		],
		whatWouldChangeMinds: ["Check source rocks, chilled edges and the surrounding deposits before identifying the formation setting."],
		misconceptions: ["Finding pillow lava does not by itself prove the water was seawater."],
		editorSummary: "Rapidly chilled edges and continued lava supply can create rounded underwater lobes.",
		population: "Basaltic lava erupting into water.",
		scope: "Explain pillow formation without assigning a unique water depth or environment.",
		excludedEvidence: ["Exclude using lobe shape alone to infer the age or water depth."],
		uncertainty: "Formation depends on eruption rate, water and local flow conditions.",
		searchDatabases: ["U.S. Geological Survey volcano program and observatory references, and National Park Service geology resources"],
		sources: [
			researchSource("Pillow Basalts", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/000/pillow-basalts.htm", "", "Explains quenching and inflation and describes both ocean and lake examples.", "technical_reference", "supports", checkedAt),
			researchSource("Pillow Basalt FAQ", "U.S. National Park Service", undefined, "https://www.nps.gov/goga/learn/education/pillow-basalt-faq.htm", "", "Describes pillow basalt forming when basaltic lava erupts underwater.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
