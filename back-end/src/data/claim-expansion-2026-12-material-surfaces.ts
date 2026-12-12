import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:57:00.000Z";
const topicSlug = "physics-and-chemistry";
const materialsReferences = ["Materials science textbooks and technical references"];
const corrosionReference = researchSource("Corrosion", "OpenStax Chemistry 2e", 2019, "https://openstax.org/books/chemistry-2e/pages/17-6-corrosion", "", "The textbook compares protective surface films, copper patina and the preferential oxidation of zinc.", "technical_reference", "supports", checkedAt);

export const materialSurfaceClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-does-stainless-steel-resist-rust",
		title: "Why does stainless steel resist rust?",
		bottomLine: "Chromium in the steel forms a thin, protective oxide film on its surface. That film slows corrosion of the metal underneath. It can form again after minor damage in favorable conditions, but stainless steel can still corrode.",
		stableCore: [
			"The chromium-rich film forms naturally where the steel is exposed to oxygen. It is part of the surface, rather than a coat of paint.",
			"Different grades have different resistance. Salty conditions or other harsh exposures can locally disrupt the film and allow corrosion."
		],
		openQuestions: [
			"How stable is the protective film for a given grade in a particular setting?",
			"How quickly can the film form again after the surface is disturbed?"
		],
		whatWouldChangeMinds: ["Compare the surface chemistry and corrosion of different grades exposed to the same conditions."],
		misconceptions: ["Stainless means corrosion-resistant, not corrosion-proof."],
		editorSummary: "A thin chromium-rich surface film slows corrosion of stainless steel.",
		population: "Chromium-containing stainless steels exposed to ordinary or corrosive environments.",
		scope: "Explain the passive film and distinguish corrosion resistance from immunity.",
		excludedEvidence: ["Exclude grade selection and cleaning or repair advice for particular products."],
		uncertainty: "The film's stability depends on the steel grade and the environment, including salt exposure.",
		searchDatabases: materialsReferences,
		sources: [
			researchSource("When is stainless steel passive or active: formation of the passive layer", "British Stainless Steel Association", undefined, "https://bssa.org.uk/bssa_articles/when-is-stainless-steel-passive-or-active-formation-of-the-passive-layer/", "", "The technical reference describes the naturally forming chromium-rich oxide and explains when the steel becomes active.", "technical_reference", "supports", checkedAt),
			researchSource("General Corrosion Resistance: The Normal State for Stainless", "Australian Stainless Steel Development Association", undefined, "https://assda.asn.au/publications/technical-faqs/faq-8-general-corrosion-resistance", "", "The reference explains the self-repairing film and why resistance varies with the environment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-does-zinc-protect-galvanized-steel",
		title: "How does zinc protect galvanized steel?",
		bottomLine: "The zinc coating keeps much of the water and oxygen away from the steel. It can also protect nearby bare steel at a small scratch, because zinc is more readily corroded and is consumed first. That protection lasts only while enough zinc remains.",
		stableCore: [
			"An intact galvanized layer separates steel from its surroundings, much as other coatings do.",
			"If a small area of steel is exposed and moisture allows current to flow, electrically connected zinc can slow corrosion of the bare steel while the zinc itself corrodes."
		],
		openQuestions: [
			"How much protection remains after a particular amount of coating has worn away?",
			"How does a wetter or saltier environment change the rate at which zinc is consumed?"
		],
		whatWouldChangeMinds: ["Compare corrosion of coated and bare steel under matched exposure and inspect how it varies around small gaps."],
		misconceptions: ["Zinc can help protect some exposed steel without physically filling in a scratch."],
		editorSummary: "Zinc protects galvanized steel both as a barrier and by corroding in preference to nearby exposed steel.",
		population: "Steel with a zinc coating exposed to moisture.",
		scope: "Explain barrier protection and limited sacrificial protection from nearby zinc.",
		excludedEvidence: ["Exclude a universal maximum scratch size and estimates of coating life for a particular structure."],
		uncertainty: "Protection varies with the condition of the coating, the size of the exposed area and the surroundings.",
		searchDatabases: materialsReferences,
		sources: [
			corrosionReference,
			researchSource("What is Cathodic Protection?", "American Galvanizers Association", undefined, "https://galvanizeit.org/knowledgebase/article/what-is-cathodic-protection", "", "The technical note explains how the coating barrier and nearby zinc work together where steel is exposed.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-did-the-statue-of-libertys-copper-turn-green",
		title: "Why did the Statue of Liberty’s copper turn green?",
		bottomLine: "The Statue of Liberty has a copper skin. Over time, the exposed copper reacted with the air and moisture, forming a layer of new compounds called a patina. Samples from the statue showed that much of its green layer was a basic copper sulfate called brochantite.",
		stableCore: [
			"The green layer developed on the copper surface with exposure to the weather. It is a chemical change, not the original color of the metal.",
			"Samples from different areas did not all contain the same compounds. The local environment and exposure can change which compounds form."
		],
		openQuestions: [
			"How does the mix of compounds vary between sheltered and exposed parts of the statue?",
			"How have changes in air pollution affected the growth or composition of the patina?"
		],
		whatWouldChangeMinds: ["Analyze dated samples from multiple parts of the surface and compare the compounds present."],
		misconceptions: ["A green copper surface is not necessarily made of the same compounds as every other green copper surface."],
		editorSummary: "Weathering formed a green patina on the statue's copper, with basic copper sulfate prominent in studied samples.",
		population: "Weathered copper on the exterior of the Statue of Liberty.",
		scope: "Explain the origin of its green surface and identify the dominant compound in the cited samples.",
		excludedEvidence: ["Exclude claims about the exact chemical composition of every area or green coating on other copper objects."],
		uncertainty: "The sample composition varies by location, and color alone does not identify every compound present.",
		searchDatabases: ["Consensus.app targeted paper search", ...materialsReferences, "Crossref publication and update records"],
		sources: [
			corrosionReference,
			researchSource("An X-Ray Diffraction Analysis of the Patina of the Statue of Liberty", "Powder Diffraction", 1986, "https://doi.org/10.1017/S0885715600011970", "10.1017/S0885715600011970", "The researchers identified brochantite as the main compound in studied samples, with other minerals also present.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-anodizing-do-to-aluminum",
		title: "What does anodizing do to aluminum?",
		bottomLine: "Aluminum naturally forms a very thin oxide layer. Anodizing uses an electric current to grow a thicker oxide layer from the aluminum itself. The finish can help resist wear and corrosion, and some finishes can also be colored.",
		stableCore: [
			"The oxide grows at the surface of the metal. It is not a separate sheet or a layer of paint laid on top.",
			"Some anodized finishes are porous before sealing. The pores can take up color, while sealing can help protect the finished surface."
		],
		openQuestions: [
			"How much does the oxide layer improve wear resistance for a given aluminum alloy?",
			"How do the layer and its seal hold up during long exposure to different environments?"
		],
		whatWouldChangeMinds: ["Compare the oxide thickness, surface wear and corrosion of matched samples with and without the finish."],
		misconceptions: ["Anodized aluminum does not need to be dyed; anodizing is a surface treatment, not a color."],
		editorSummary: "Anodizing grows a thicker oxide layer directly from the aluminum surface.",
		population: "Aluminum products finished by industrial anodizing.",
		scope: "Explain oxide growth and its distinction from a separate applied coating.",
		excludedEvidence: ["Exclude operating instructions and claims that every finish gives the same level of protection."],
		uncertainty: "The resulting properties depend on the alloy, the thickness and structure of the oxide and how the surface was finished.",
		searchDatabases: materialsReferences,
		sources: [
			researchSource("What Is Anodizing?", "Aluminum Anodizers Council", undefined, "https://www.anodizing.org/what-is-anodizing/", "", "The technical guide explains how the anodized layer originates in the aluminum and describes coloring and sealing.", "technical_reference", "supports", checkedAt),
			researchSource("Aluminium and Durability", "University College London Discovery", undefined, "https://discovery.ucl.ac.uk/id/eprint/10119256/1/Aluminium_and_Durability_TSC_Book_1_M_Stacey_100dpi.pdf", "", "The technical book distinguishes the naturally forming film and the thicker protective layer produced by anodizing.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-tempered-glass-break-into-small-pieces",
		title: "Why does tempered glass break into small pieces?",
		bottomLine: "Tempering leaves the glass squeezed at the surfaces and stretched inside. The outer squeeze helps resist cracks. If the glass does fracture, stored energy inside it can drive cracks to branch quickly, leaving many small pieces rather than a few large shards.",
		stableCore: [
			"The outer and inner stresses balance while the pane is intact. They are a lasting result of the treatment rather than a force produced only when the pane breaks.",
			"The pattern of fragments reflects how much the glass was tempered. Ordinary untreated glass lacks that same stress pattern and can break into much larger pieces."
		],
		openQuestions: [
			"How does fragment size vary across glass prepared with different levels of temper?",
			"How much can fragment shape tell an investigator about the glass after a break?"
		],
		whatWouldChangeMinds: ["Compare measured internal stresses and fragmentation patterns from laboratory samples of known glass type."],
		misconceptions: ["The small pieces are a result of the internal stress pattern, not of the glass being made from small pieces joined together."],
		editorSummary: "The stresses built into tempered glass make cracks branch rapidly when it fractures.",
		population: "Fully tempered glass panes compared with ordinary annealed glass panes.",
		scope: "Explain the relationship between tempering and the size and number of fragments.",
		excludedEvidence: ["Exclude methods for breaking glass and judgments about whether a product meets a safety standard."],
		uncertainty: "Not all glass is tempered to the same degree, and break patterns can vary even within one pane.",
		searchDatabases: [...materialsReferences, "Crossref publication and update records"],
		sources: [
			researchSource("NIST Recommended Practice Guide: Fractography of Ceramics and Glasses", "National Institute of Standards and Technology", 2016, "https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.960-16e2.pdf", "10.6028/NIST.SP.960-16e2", "The guide links small fragments to the release of internal stress and branching cracks in tempered panes.", "technical_reference", "supports", checkedAt),
			researchSource("Automotive glass presents unique challenges for manufacturing and recycling", "Chemical & Engineering News", 2022, "https://cen.acs.org/materials/inorganic-chemistry/Automotive-glass-manufacturing-and-recycling-presents-unique-challenges/100/i14", "", "The account distinguishes the stress pattern and fragmentation of tempered glass from other automotive glazing.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-cracked-windshield-stay-in-one-piece",
		title: "Why can a cracked windshield stay in one piece?",
		bottomLine: "A laminated windshield has a transparent plastic layer bonded between sheets of glass. When the glass cracks, many fragments stay attached to that middle layer, so the pane can hold together even though the glass is broken.",
		stableCore: [
			"The cracks form in the glass, while the plastic layer can remain continuous and keep fragments attached.",
			"Lamination describes how layers are bonded. Tempering describes a treatment that changes stresses in the glass. They explain different aspects of what happens when a pane breaks."
		],
		openQuestions: [
			"How much broken glass will a particular interlayer retain after a given laboratory test?",
			"How do aging and temperature change how strongly the fragments stay attached?"
		],
		whatWouldChangeMinds: ["Examine the layer structure and retention of broken fragments in controlled glazing tests."],
		misconceptions: ["Staying together does not mean the glass failed to crack or that the damaged windshield is safe to use."],
		editorSummary: "The bonded plastic layer in a laminated windshield can hold cracked glass fragments together.",
		population: "Vehicle windshields made of laminated glass.",
		scope: "Explain fragment retention by the interlayer.",
		excludedEvidence: ["Exclude repair advice, breakage methods and judgments about the safety of any damaged vehicle."],
		uncertainty: "How much stays in place depends on the laminate, the damage and how the pane is held.",
		searchDatabases: materialsReferences,
		sources: [
			researchSource("Automotive Glass Shaping and Strengthening", "Pilkington", undefined, "https://www.pilkington.com/en/gbl/knowledge-hub-selection/architectural-and-technical-glass-knowledge-hub/learn-about-glass-technology/glass-processing/automotive-glass-shaping-and-strengthening", "", "The technical overview identifies the layer that holds broken glass in a laminated windshield.", "technical_reference", "supports", checkedAt),
			researchSource("Glass for Personal Protective Barriers", "National Glass Association", 2020, "https://www.glass.org/sites/default/files/2020-06/FB65-20_Glass_for_Personal_Protective_Barriers.pdf", "", "The technical paper describes fragment retention by an interlayer in laminated glazing in another application.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
