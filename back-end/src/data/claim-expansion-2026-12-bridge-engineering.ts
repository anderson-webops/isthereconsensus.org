import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:44:00.000Z";
const topicSlug = "energy-and-infrastructure";
const engineeringReferences = ["Civil engineering manuals and agency publications"];
const prestressingManual = researchSource("Post-Tensioning Tendon Installation and Grouting Manual", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/bridge/construction/pubs/hif13026.pdf", "", "The manual introduces how reinforcing steel carries tension and how prestressing puts concrete into compression before service loads act.", "technical_reference", "supports", checkedAt);

export const bridgeEngineeringClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-do-bridges-have-expansion-joints",
		title: "Why do bridges have expansion joints?",
		bottomLine: "A bridge becomes slightly longer as it warms and shorter as it cools. An expansion joint lets sections move while keeping a crossing surface for traffic. Some bridges are designed to accommodate that movement without a joint in the roadway.",
		stableCore: [
			"Steel and concrete both change dimensions with temperature. The total change in length can be greater over a long span than over a short one made of the same material.",
			"Joints accommodate movement between sections, while bearings can support the deck and allow it to shift or rotate relative to its supports. Jointless designs accommodate movement elsewhere in the structure."
		],
		openQuestions: [
			"How much does a particular joint move over a full year of temperature changes?",
			"How much of a measured change comes from temperature versus shrinkage or other slow changes in the bridge?"
		],
		whatWouldChangeMinds: ["Measure bridge temperature and the movement of the roadway sections over repeated warm and cold periods."],
		misconceptions: ["An intentional expansion gap is a design feature, not a crack that developed in an unbroken road surface."],
		editorSummary: "Expansion joints let a bridge move as its temperature changes without interrupting the crossing surface.",
		population: "Road bridges that use expansion joints or accommodate deck movement elsewhere.",
		scope: "Explain expansion and contraction and the distinct roles of joints and bearings.",
		excludedEvidence: ["Exclude inspection judgments or recommended dimensions for a particular bridge."],
		uncertainty: "The amount of movement depends on temperature, deck length, materials and how the bridge is supported.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Bridge Design Manual, Chapter 9: Bearings and Expansion Joints", "Washington State Department of Transportation", undefined, "https://www.wsdot.wa.gov/publications/manuals/fulltext/m23-50/chapter9.pdf", "", "The manual describes thermal and other movements, the role of joints and alternatives without deck joints.", "technical_reference", "supports", checkedAt),
			researchSource("Bridge Design Manual, Section 14: Joints and Bearings", "Colorado Department of Transportation", 2025, "https://www.codot.gov/programs/bridge/bridge-manuals/design_manual/bdm_section-14_2025.pdf", "", "The manual explains that changes in bridge temperature cause expansion and contraction that joint and bearing systems must accommodate.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-suspension-bridge-cables-hold-up-the-road",
		title: "How do suspension bridge cables hold up the road?",
		bottomLine: "Short hangers carry the weight of the roadway up to the main cables. The main cables pull in tension over the towers. The towers carry much of the downward force to the foundations, while anchorages resist the pull at the cable ends.",
		stableCore: [
			"The curved main cables do not need to act like rigid beams. At each hanger, the forces along the two sides of the cable combine to support the downward load.",
			"A typical ground-anchored suspension bridge carries the cable forces into towers and anchorages. In a cable-stayed bridge, the deck instead connects to the towers through individual sloping cables."
		],
		openQuestions: [
			"How do the forces change as weight moves from the middle of the span toward a tower?",
			"How much does deck stiffness affect how widely a moving load is shared?"
		],
		whatWouldChangeMinds: ["Compare the forces and movements in a physical model under different load positions with the expected paths of the loads."],
		misconceptions: ["The cables carry load mainly by being pulled, while the towers carry much of the load by being pushed down."],
		editorSummary: "Hangers transfer deck weight to the main cables, whose forces are carried by towers and anchorages.",
		population: "Conventional ground-anchored suspension bridges.",
		scope: "Trace the path of gravity loads through the deck, hangers, cables and supporting structures.",
		excludedEvidence: ["Exclude self-anchored variants and design or evaluation of individual bridges."],
		uncertainty: "The share of load borne by individual components varies with bridge geometry and the position of the load.",
		searchDatabases: [...engineeringReferences, "Public engineering education references"],
		sources: [
			researchSource("Steel Bridge Design Handbook, Chapter 4: Strength Behavior and Design of Steel", "National Steel Bridge Alliance", 2022, "https://www.aisc.org/globalassets/nsba/design-resources/steel-bridge-design-handbook/b904_sbdh_chapter4.pdf", "", "The handbook describes how suspension bridge towers transfer compressive force from the main cables to the foundation.", "technical_reference", "supports", checkedAt),
			researchSource("Suspension Bridge: Forces", "PBS Building Big", undefined, "https://www.pbs.org/wgbh/buildingbig/for_siemens/basics/susp_forces.html", "", "The diagram traces the forces between the roadway, suspended cables, towers and anchorages.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-is-bridge-scour",
		title: "What is bridge scour?",
		bottomLine: "Scour is the removal of riverbed material by flowing water. Near a bridge, water can carry sediment away from around a support. The change happens below the water surface, so the road above may look unchanged.",
		stableCore: [
			"Scour can happen as flow moves around an individual support or through a section of river that has been narrowed. Longer-term changes in riverbed elevation can matter too.",
			"Riverbed sediment can partly refill a hole after a flood. A later observation can therefore show a shallower hole than existed at high water."
		],
		openQuestions: [
			"How much does a given riverbed change during a flood compared with its previous level?",
			"How much sediment returns once water levels fall?"
		],
		whatWouldChangeMinds: ["Repeated riverbed observations before, during and after floods, compared with measurements farther from the crossing."],
		misconceptions: ["Scour primarily removes the material around a foundation; it does not mean that river water is dissolving the bridge."],
		editorSummary: "Flow can remove supporting riverbed material even when the roadway looks unchanged.",
		population: "Bridge crossings in rivers and streams with beds that flowing water can erode.",
		scope: "Define bridge scour and distinguish it from visible damage to the bridge deck.",
		excludedEvidence: ["Exclude site-specific vulnerability assessments, failure thresholds and advice for deciding whether a bridge is safe."],
		uncertainty: "Riverbed change depends on flow, the sediment and foundation conditions. The definition alone does not predict damage at a particular site.",
		searchDatabases: engineeringReferences,
		sources: [
			researchSource("Evaluating Scour at Bridges", "Federal Highway Administration", 2012, "https://www.fhwa.dot.gov/engineering/hydraulics/pubs/hec/hec18SI.pdf", "", "The manual defines scour as erosion by flowing water and explains why refilling can hide the deepest bed changes.", "technical_reference", "supports", checkedAt),
			researchSource("Assessing Stream Channel Stability at Bridges in Physiographic Regions: Field Observations", "Federal Highway Administration", 2006, "https://www.fhwa.dot.gov/publications/research/infrastructure/hydraulics/05072/03.cfm", "", "This field reference distinguishes changes around a support from channel narrowing and longer-term bed degradation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-are-steel-bars-put-inside-concrete",
		title: "Why are steel bars put inside concrete?",
		bottomLine: "Concrete is good at resisting squeezing but cracks more easily when pulled. Steel bars placed inside it can carry much of the pulling force. This lets steel and concrete work together when a beam or slab bends.",
		stableCore: [
			"When a simple beam sags under a load, the top is squeezed and the bottom is stretched near the middle. At other locations or in other beam layouts, the region being stretched can change.",
			"Steel reinforcement can keep carrying tension across a crack in the surrounding concrete. Reinforcement does not guarantee the concrete will stay crack-free."
		],
		openQuestions: [
			"Where does the stretched region of a concrete member move as its support or loading changes?",
			"How do cracks affect the way the steel and concrete share force over repeated loading?"
		],
		whatWouldChangeMinds: ["Compare strain and cracking in otherwise similar reinforced and unreinforced beams under controlled bending."],
		misconceptions: ["Concrete can resist some tension, but it is much weaker in tension than in compression."],
		editorSummary: "Steel reinforcement carries tensile forces that plain concrete handles poorly.",
		population: "Ordinary steel-reinforced concrete beams and slabs.",
		scope: "Explain how steel and concrete share load in bending without sizing reinforcement.",
		excludedEvidence: ["Exclude construction specifications, field crack diagnosis and other reinforcement materials."],
		uncertainty: "The division of forces depends on where the load acts and how the member is supported and reinforced.",
		searchDatabases: [...engineeringReferences, "University civil engineering teaching materials"],
		sources: [
			prestressingManual,
			researchSource("Concrete and Steel", "University of Massachusetts Amherst Civil and Environmental Engineering", undefined, "https://people.umass.edu/cee433/course_topics/matprops.html", "", "The teaching reference compares concrete's compressive and tensile behavior with the properties of reinforcing steel.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-concrete-sometimes-prestressed",
		title: "Why is concrete sometimes squeezed before it carries a load?",
		bottomLine: "Engineers can put concrete under compression before it carries traffic or other loads. When those loads later pull on the concrete, they first reduce the existing squeeze. This can delay cracking compared with the same concrete starting without that compression.",
		stableCore: [
			"Prestressing uses tensioned steel to apply compression to concrete. It changes the concrete's starting state before the main service loads act.",
			"Post-tensioning applies the tension to the steel after the concrete has hardened. The timing differs from pretensioning, but both methods use stretched steel to put concrete into compression."
		],
		openQuestions: [
			"How much of the initial compression remains over the life of a particular member?",
			"How is cracking affected under loads that bend the member in different directions?"
		],
		whatWouldChangeMinds: ["Compare the onset of cracking in matched concrete members starting with different levels of compression."],
		misconceptions: ["Prestressing changes the forces already present in the member. It does not change the basic fact that concrete is weaker in tension."],
		editorSummary: "Starting with concrete under compression delays the point at which bending puts it into tension.",
		population: "Prestressed concrete members with steel tendons.",
		scope: "Explain why an initial compressive force can improve the behavior of concrete in bending.",
		excludedEvidence: ["Exclude installation steps, equipment requirements and member-specific design prescriptions."],
		uncertainty: "Benefits depend on the location and amount of compression that remains and on the loads the member experiences.",
		searchDatabases: engineeringReferences,
		sources: [
			prestressingManual,
			researchSource("Post-Tensioning for Bridges: FHWA Manual Presents New State-of-the-Practice", "Federal Highway Administration", 2013, "https://www.fhwa.dot.gov/publications/focus/13dec/13dec01.cfm", "", "The overview explains that prestressing compresses parts of the bridge that traffic loads would otherwise stretch.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-did-the-original-tacoma-narrows-bridge-start-twisting",
		title: "Why did the original Tacoma Narrows Bridge start twisting?",
		bottomLine: "Wind and the moving bridge deck affected each other. As the deck twisted, it changed the airflow, and the airflow fed energy back into the twist. This growing motion, called aeroelastic flutter, was involved in the 1940 collapse.",
		stableCore: [
			"Records show an earlier up-and-down motion and a later twisting motion. A modern simulation reproduced them through different mechanisms.",
			"The later motion was not simply the effect of wind gusts repeating at the right frequency. The motion of the deck itself changed the aerodynamic forces in a way that reinforced the twist."
		],
		openQuestions: [
			"How much can the surviving film tell us about the transition from vertical motion to twisting?",
			"How sensitive are reconstructions of the event to how they represent the historical wind and bridge motion?"
		],
		whatWouldChangeMinds: ["Independent historical and model-based reconstructions that explain both the early vertical motion and the later twisting."],
		misconceptions: ["The existence of a natural vibration frequency does not by itself establish a case of forced resonance."],
		editorSummary: "Airflow fed energy back into the twisting deck of the 1940 bridge, causing the motion to grow.",
		population: "The original Tacoma Narrows Bridge and reconstructions of its 1940 motion.",
		scope: "Distinguish self-amplifying flutter from a simple account of repeated gusts pushing the deck.",
		excludedEvidence: ["Exclude thresholds and assessments for other bridges and precise reconstruction of unmeasured historical wind."],
		uncertainty: "The general role of flutter is well supported. The exact sequence and airflow on that day must be inferred from surviving records and models.",
		searchDatabases: ["Consensus.app targeted paper search", ...engineeringReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Tacoma Narrows Bridge history: Lessons from failure", "Washington State Department of Transportation", undefined, "https://www.wsdot.wa.gov/tnbhistory/bridges-failure.htm", "", "The official history discusses the transition to twisting flutter and summarizes the investigations.", "technical_reference", "supports", checkedAt),
			researchSource("Vertical and torsional vibrations before the collapse of the Tacoma Narrows Bridge in 1940", "Journal of Fluid Mechanics", 2022, "https://doi.org/10.1017/jfm.2022.748", "10.1017/jfm.2022.748", "The historical simulation distinguishes the earlier vertical motion from the later growing twist associated with aeroelastic flutter.", "context", "supports", checkedAt)
		]
	}, checkedAt)
];
