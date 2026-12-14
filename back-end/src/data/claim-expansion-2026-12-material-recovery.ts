import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:13:23.000Z";

export const materialRecoveryClaims = [
	reviewedEntry({
		topicSlug: "consumer-choices",
		slug: "does-the-number-on-plastic-tell-you-whether-it-can-go-in-the-recycling-bin",
		title: "Does the number on plastic tell you whether it can go in the recycling bin?",
		bottomLine: "The number identifies the type of plastic. It does not tell you whether your local program accepts that item. A bottle and a tray made from the same plastic can be handled differently.",
		stableCore: [
			"For example, code 1 identifies PET and code 2 identifies HDPE.",
			"Program acceptance depends on more than the material. The item's shape, how it sorts and whether a processor takes it can all matter."
		],
		openQuestions: [
			"Which product shapes does the local program accept?",
			"Is a separate return or drop-off service available?"
		],
		whatWouldChangeMinds: ["Compare the item type and resin code with the collection provider's current list of accepted materials."],
		misconceptions: ["The triangle around a resin code is not proof that an item belongs in a household recycling bin."],
		editorSummary: "A resin code identifies the plastic; the local program decides whether an item can be collected.",
		population: "Plastic packaging with resin identification codes.",
		scope: "Explain the material label and how it differs from local collection acceptance.",
		excludedEvidence: ["Exclude jurisdiction-specific legal claims and rules for individual providers."],
		uncertainty: "Collection guidance can differ across places and change when facilities or markets change.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("How Do I Recycle Common Recyclables", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables", "", "Distinguishes resin identification from local collection acceptance.", "technical_reference", "supports", checkedAt),
			researchSource("Overview of California Labeling Laws", "CalRecycle", undefined, "https://www2.calrecycle.ca.gov/PublicNotices/Documents/12326", "", "Lists common resin identification numbers and the plastics they identify.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consumer-choices",
		slug: "why-do-plastic-bags-cause-problems-in-mixed-recycling-bins",
		title: "Why do plastic bags cause problems in mixed recycling bins?",
		bottomLine: "Thin bags and film can wrap around moving parts in equipment designed to sort mixed recyclables. A separate collection program can send some films to a processor equipped to handle them.",
		stableCore: [
			"Film behaves differently from rigid bottles on the same sorting line, even when both items are made from a similar type of plastic.",
			"A film drop-off program can have narrower rules about which flexible items it accepts than a household recycling program."
		],
		openQuestions: [
			"Does the mixed recycling facility have a dedicated way to handle film?",
			"Which clean films does the separate collection program accept?"
		],
		whatWouldChangeMinds: ["Check local collection rules against the equipment and processing route used for each stream."],
		misconceptions: ["A bag that can be recycled through a specialized stream does not necessarily belong in a mixed bin."],
		editorSummary: "Thin plastic film can jam mixed-material sorting equipment even when the material has a separate recycling outlet.",
		population: "Household mixed recycling and separate plastic film collection.",
		scope: "Explain how material form changes the sorting problem.",
		excludedEvidence: ["Exclude specific claims about whether a named drop-off operator recycled a given load."],
		uncertainty: "Film acceptance varies by material, condition and local collection system.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("How Do I Recycle Common Recyclables", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables", "", "Distinguishes ordinary mixed collection from separate retail collection for eligible film.", "technical_reference", "supports", checkedAt),
			researchSource("Recycled Plastics", "RecyclingWorks in Massachusetts", undefined, "https://recyclingworksma.com/how-to/materials-guidance/recycled-plastics/", "", "Explains why flexible film tangles with rotating sorting equipment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consumer-choices",
		slug: "why-can-glass-jars-and-glass-cookware-need-different-recycling",
		title: "Why can glass jars and glass cookware need different recycling?",
		bottomLine: "Glass cookware can have a different composition from jars and bottles. It may not soften or melt the same way in the furnace. Mixing it with container glass can leave defects in the next batch.",
		stableCore: [
			"Container glass made into new bottles or jars must meet the manufacturer's limits for incompatible glass and other contaminants.",
			"Color sorting is a separate issue. Even cookware the same color as the bottles can have a different composition."
		],
		openQuestions: [
			"Does the provider collect only container glass or offer other glass streams?",
			"What specifications must the recovered glass meet for its intended use?"
		],
		whatWouldChangeMinds: ["Check the collection rules and the receiving plant's feedstock standards for each kind of glass."],
		misconceptions: ["A clear glass object is not necessarily suitable for recycling with clear bottles."],
		editorSummary: "Glass products can look alike but require different processing because their composition and melting behavior differ.",
		population: "Glass bottles, jars and heat-resistant cookware.",
		scope: "Explain why mixed glass types can cause manufacturing defects.",
		excludedEvidence: ["Exclude disposal instructions for bulbs, mirrors and broken or hazardous glass."],
		uncertainty: "Collection rules depend on local facilities and on how the recycled material will be used.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("Rules for Recycling Glass", "Michigan Department of Environment, Great Lakes, and Energy", undefined, "https://www.michigan.gov/egle/about/organization/materials-management/recycling/residents/glass-rules", "", "Separates food-container glass from other household glass for recycling guidance.", "technical_reference", "supports", checkedAt),
			researchSource("Bandwidth Study on Energy Use and Potential Energy Saving Opportunities in U.S. Glass Manufacturing", "U.S. Department of Energy", 2015, "https://www.energy.gov/sites/prod/files/2015/06/f23/EXEC-2014-005846_5%20Study__0.pdf", "", "Describes different melting behavior and the need to meet recycled cullet specifications.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "climate-and-environment",
		slug: "why-cant-the-same-paper-fibers-be-recycled-forever",
		title: "Why can't the same paper fibers be recycled forever?",
		bottomLine: "Papermaking and repulping change the fibers. Over repeated cycles, some become shorter or stiffer and do not bind as well. Mills can still use many recovered fibers, but they need to match the mix to the new product.",
		stableCore: [
			"Fiber length, flexibility and bonding all affect paper strength; length alone does not explain all the changes.",
			"Mills can sort fibers, treat the pulp or blend recycled and new fibers to meet different strength requirements."
		],
		openQuestions: [
			"How was the previous paper made and repulped?",
			"What strength and surface quality does the new product need?"
		],
		whatWouldChangeMinds: ["Measure fiber properties and sheet strength through repeated cycles with the same process and pulp type."],
		misconceptions: ["There is no single number of times that every paper fiber can be recycled."],
		editorSummary: "Repeated fiber processing can reduce bonding and limit which new paper grades the recovered fibers can make.",
		population: "Recovered paper fibers used in mechanical repulping and papermaking.",
		scope: "Explain physical changes that limit repeated recycling.",
		excludedEvidence: ["Exclude a fixed cycle count across materials and mills."],
		uncertainty: "The rate of change depends on pulp type, treatment and the new product's quality requirements.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("Fiber fractionation as a method of improving handsheet properties after repeated recycling", "TAPPI Journal", 1995, "https://www.fpl.fs.usda.gov/documnts/pdf1995/abuba95b.pdf", "", "Reports fiber and sheet-strength changes across repeated recovery cycles and examines sorting methods.", "technical_reference", "supports", checkedAt),
			researchSource("Strength Loss in Recycled Fibers and Methods of Restoration", "USDA Forest Products Laboratory", 1992, "https://www.fpl.fs.usda.gov/documnts/pdf1992/minor92a.pdf", "", "Explains how changes in stiffness, bonding and length affect recovered fibers and how mills can address strength loss.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "climate-and-environment",
		slug: "why-does-recycling-aluminum-use-less-energy-than-making-it-from-ore",
		title: "Why does recycling aluminum use less energy than making it from ore?",
		bottomLine: "Scrap is already aluminum metal. A recycler can sort, prepare and remelt it instead of mining and refining ore and using electricity to separate aluminum from its oxide.",
		stableCore: [
			"Producing new aluminum from ore uses electricity-intensive electrolysis after refining.",
			"Recycling also needs energy for steps such as sorting, transport and melting. Its savings vary with the scrap and what the recovered metal replaces."
		],
		openQuestions: [
			"How much scrap is recovered as useful metal?",
			"Which primary production process and electricity mix are used for the comparison?"
		],
		whatWouldChangeMinds: ["Compare energy use per unit of metal meeting the same alloy and quality requirements, with the process boundaries stated."],
		misconceptions: ["Recycling uses less energy in this comparison, but it does not use zero energy."],
		editorSummary: "The main saving comes from reusing existing metal without extracting it from its oxide again.",
		population: "Manufacturing aluminum from ore versus usable scrap.",
		scope: "Explain the process-level energy difference without assigning a universal savings percentage.",
		excludedEvidence: ["Exclude comparisons of specific cans, alloys or regional electricity emissions without matched data."],
		uncertainty: "The size of the energy saving changes with collection, scrap preparation and product boundaries.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("Waste Reduction Model: Containers, Packaging, and Non-Durable Goods", "U.S. Environmental Protection Agency", 2019, "https://www.epa.gov/sites/default/files/2019-06/documents/warm_v15_containers_packaging_non-durable_goods.pdf", "", "Describes refining and electrolysis for primary aluminum and remelting scrap for secondary production.", "technical_reference", "supports", checkedAt),
			researchSource("Aluminium Recycling Saves 95% of the Energy Needed for Primary Aluminium Production", "International Aluminium Institute", undefined, "https://international-aluminium.org/landing/aluminium-recycling-saves-95-of-the-energy-needed-for-primary-aluminium-production/", "", "Compares the energy needed by primary production and modeled scrap-based routes, with data limitations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "how-do-recycling-plants-separate-aluminum-if-it-does-not-stick-to-magnets",
		title: "How do recyclers separate aluminum if it doesn't stick to magnets?",
		bottomLine: "They can use a changing magnetic field. It produces small electric currents inside conductive aluminum. Those currents create their own magnetic field, and the interaction pushes the aluminum onto a different path.",
		stableCore: [
			"Ordinary magnets can pull steel cans out of a moving stream. Aluminum can be separated downstream with a device called an eddy-current separator.",
			"The same principle works for other conductive nonferrous metals. The resulting stream may still need sorting for a particular grade of scrap."
		],
		openQuestions: [
			"Which metals and item sizes is the separator set up to recover?",
			"What other sorting steps are needed before the material can be sold?"
		],
		whatWouldChangeMinds: ["Track how the same scrap mix separates with the eddy-current stage operating and bypassed."],
		misconceptions: ["Aluminum does not need to stick to a stationary magnet for a changing magnetic field to push it."],
		editorSummary: "A changing magnetic field can sort conductive nonferrous material by inducing currents inside it.",
		population: "Sorting metal items in mixed materials recovery.",
		scope: "Explain magnetic separation for steel versus eddy-current separation for aluminum.",
		excludedEvidence: ["Exclude construction or operating guidance for industrial equipment."],
		uncertainty: "Recovery depends on object size, material and the design and setup of the sorting line.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("Material Recovery Facility", "Wasatch Integrated Waste Management District", undefined, "https://www.wasatchintegrated.gov/material-recovery-facility/", "", "Documents distinct magnet and eddy-current stages and how the rotating field separates aluminum.", "technical_reference", "supports", checkedAt),
			researchSource("Materials Recovery Facility: Density Sorting", "Western Placer Waste Management Authority", undefined, "https://wpwma.ca.gov/de/virtual-tour/materials-recovery-facility-density-sorting/", "", "Describes using eddy-current equipment to eject conductive nonferrous metals from the stream.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "climate-and-environment",
		slug: "why-can-food-scraps-produce-methane-in-a-landfill",
		title: "Why can food scraps produce methane in a landfill?",
		bottomLine: "Buried food can break down where there is little oxygen. That allows decomposition that produces methane. Food can decay quickly enough for some of that gas to escape before a landfill's collection system captures it.",
		stableCore: [
			"A gas collection system can capture part of what a landfill produces; the timing of decay and gas collection matters.",
			"Managed composting supplies oxygen and usually reduces methane compared with placing the same scraps in a landfill. Poorly aerated compost can still emit methane."
		],
		openQuestions: [
			"How soon is gas collection active where the food is buried?",
			"How are oxygen and moisture managed in the alternative treatment?"
		],
		whatWouldChangeMinds: ["Compare methane generation and capture over time for the same types of waste under matched treatment conditions."],
		misconceptions: ["A landfill with gas collection does not necessarily capture every unit of methane produced by food waste."],
		editorSummary: "Quick decay in low-oxygen landfill conditions can produce methane that escapes collection.",
		population: "Food scraps sent to municipal landfills or aerobic composting.",
		scope: "Explain how oxygen and collection timing affect methane emissions.",
		excludedEvidence: ["Exclude a default methane capture rate or a full climate comparison for every facility."],
		uncertainty: "Emissions depend on moisture, temperature, gas capture and management of alternative treatment.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("Quantifying Methane Emissions from Landfilled Food Waste", "U.S. Environmental Protection Agency", 2023, "https://www.epa.gov/system/files/documents/2023-10/food-waste-landfill-methane-10-8-23-final_508-compliant.pdf", "", "Models U.S. landfill food decay and explains why some methane is produced before collection is effective.", "technical_reference", "supports", checkedAt),
			researchSource("Composting", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/sustainable-management-food/composting", "", "Distinguishes oxygen-based composting from low-oxygen decomposition of food in landfills.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "agriculture-and-food-systems",
		slug: "how-does-anaerobic-digestion-differ-from-composting-food-scraps",
		title: "How does anaerobic digestion differ from composting food scraps?",
		bottomLine: "Composting uses oxygen and produces a soil amendment. Anaerobic digestion breaks down the scraps without oxygen in a controlled vessel. It produces a gas that can be used for energy and leftover material called digestate.",
		stableCore: [
			"Biogas from digestion contains methane that can be captured and used. Digestate can need further treatment before it is used.",
			"Compost and digestate can play different roles. Some solid digestate can be composted after digestion."
		],
		openQuestions: [
			"What happens to the biogas and digestate from a particular facility?",
			"How much gas escapes, and what energy or materials do the outputs replace?"
		],
		whatWouldChangeMinds: ["Compare measured facility inputs, emissions and uses of outputs for the same quantity and type of scraps."],
		misconceptions: ["Digestate is not automatically finished compost."],
		editorSummary: "Digestion makes biogas and digestate without oxygen; composting makes compost in an oxygenated process.",
		population: "Organics treatment facilities accepting food scraps.",
		scope: "Compare operating principles and outputs.",
		excludedEvidence: ["Exclude design instructions and blanket environmental rankings between the two pathways."],
		uncertainty: "Climate and material benefits depend on the facility, leak control and whether its outputs displace other products.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("How Does Anaerobic Digestion Work?", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/agstar/how-does-anaerobic-digestion-work", "", "Defines controlled digestion and describes the composition and uses of its outputs.", "technical_reference", "supports", checkedAt),
			researchSource("From Field to Bin: The Environmental Impacts of U.S. Food Waste Management Pathways", "U.S. Environmental Protection Agency", 2023, "https://www.epa.gov/system/files/documents/2023-10/part2_wf-pathways_report_formatted_no-appendices_508-compliant.pdf", "", "Reviews food waste pathways, including key assumptions affecting digestion and composting comparisons.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consumer-choices",
		slug: "when-can-refillable-glass-bottles-have-a-smaller-footprint",
		title: "When can refillable glass bottles have a smaller footprint?",
		bottomLine: "Refilling can cut the environmental cost per drink when bottles come back and get used many times. The result also depends on how far the bottles travel and how much energy and water washing takes.",
		stableCore: [
			"Each refill spreads the cost of making the bottle across more drinks. Lost or broken bottles reduce the number of refills actually achieved.",
			"Return trips and washing add impacts. Compare the same volume of beverage delivered and include these steps along with bottle manufacture and disposal."
		],
		openQuestions: [
			"How many fills does a typical bottle actually complete?",
			"How far are bottles returned, and do returns use trips that would happen anyway?"
		],
		whatWouldChangeMinds: ["Use measured return rates and washing and transport data to compare single-use and refill options per liter delivered."],
		misconceptions: ["The number of times a bottle could be refilled is not the number it will in practice."],
		editorSummary: "Return rates, refill count, transport and washing determine the footprint of a refillable bottle system.",
		population: "Commercial systems that refill glass beverage bottles.",
		scope: "Explain when reuse can reduce impacts relative to one-way bottles.",
		excludedEvidence: ["Exclude a universal break-even number and advice about refilling containers not designed for it."],
		uncertainty: "A system can perform better on greenhouse gases and worse on another metric, such as water use.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("Reusing glass bottles in Italy: A life cycle assessment evaluation", "Procedia CIRP", 2020, "https://www.sciencedirect.com/science/article/pii/S2212827120302596", "10.1016/j.procir.2020.01.094", "Models Italian mineral-water bottles across reuse counts and transport distances, including reconditioning.", "landmark_study", "supports", checkedAt),
			researchSource("Analyzing the environmental sustainability of glass bottles reuse in an Italian wine consortium", "Procedia CIRP", 2019, "https://www.sciencedirect.com/science/article/pii/S2212827119300563", "10.1016/j.procir.2019.01.054", "Compares washing and reuse in a local wine consortium with recycling single-use bottles.", "landmark_study", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "consumer-choices",
		slug: "does-a-reusable-shopping-bag-have-to-be-used-many-times-to-help",
		title: "Does a reusable shopping bag have to be used many times to help?",
		bottomLine: "A reusable bag can take more material and energy to make. Using it repeatedly spreads that cost across shopping trips. The number of uses needed for a lower footprint depends on what the bags are made of, how much they hold and which impact you compare.",
		stableCore: [
			"A fair comparison looks at the same amount of shopping carried, rather than one bag against one bag.",
			"Reusing a disposable bag for a second job can change the comparison, as can local disposal. Climate impacts and litter are separate outcomes."
		],
		openQuestions: [
			"Will the new bag replace bags that would otherwise be used?",
			"How often do shoppers actually reuse each bag before replacing it?"
		],
		whatWouldChangeMinds: ["Compare life-cycle estimates per load of shopping using observed reuse, capacity and local waste handling."],
		misconceptions: ["The word reusable describes what a bag can do, not how often it will actually be used."],
		editorSummary: "Repeated use can lower impacts per shopping trip, but break-even points differ by bag and outcome.",
		population: "Carrier bags used for grocery shopping.",
		scope: "Explain reuse thresholds without generalizing a specific study's number.",
		excludedEvidence: ["Exclude a universal bag-material ranking and impacts not evaluated in the cited comparisons."],
		uncertainty: "Results vary with production, load size, replacement habits and the environmental outcome.",
		searchDatabases: ["Waste agency guidance, industrial references and life-cycle assessments"],
		sources: [
			researchSource("Single-use Plastic Bags and their Alternatives: Recommendations from Life Cycle Assessments", "United Nations Environment Programme", 2020, "https://wedocs.unep.org/items/91b87abe-e0b7-4ef8-bd4a-79de18caa605", "", "Synthesizes life-cycle assessments across bag materials and shows why designs can rank differently across outcomes.", "technical_reference", "supports", checkedAt),
			researchSource("Life Cycle Assessment of Supermarket Carrier Bags", "Environment Agency", 2011, "https://www.gov.uk/government/publications/life-cycle-assessment-of-supermarket-carrierbags-a-review-of-the-bags-available-in-2006", "", "Models the number of grocery trips and secondary uses for alternative carrier bags under UK conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
