import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:01:19.000Z";
const topicSlug = "physics-and-chemistry";

export const cookingMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-water-get-much-hotter-when-a-gentle-boil-becomes-a-rolling-boil",
		title: "Does water get much hotter when a gentle boil becomes a rolling boil?",
		bottomLine: "Not at the same pressure and composition. Once the water is boiling, turning up the burner mostly makes more of it turn to steam rather than raising the liquid temperature much. The stronger bubbling can change mixing without making the water much hotter.",
		stableCore: [
			"Boiling temperature is tied to pressure and composition.",
			"Changing liquid into vapor takes energy even at constant temperature."
		],
		openQuestions: [
			"Was the water boiling steadily or just starting to bubble?",
			"Did pressure or dissolved ingredients change?"
		],
		whatWouldChangeMinds: ["Compare thermometer readings and evaporation at the same pressure and composition."],
		misconceptions: ["More vigorous bubbling is not evidence of substantially hotter liquid water."],
		editorSummary: "Boiling temperature is tied to pressure and composition.",
		population: "An open pot with water already boiling.",
		scope: "Explain what extra heating changes after boiling starts.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Local temperatures near the pan bottom can differ from the bulk water temperature.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Phase Transitions", "OpenStax", undefined, "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions", "", "Shows that continued heating at the boiling point goes into changing phase.", "technical_reference", "supports", checkedAt),
			researchSource("Melting Point, Freezing Point and Boiling Point", "Purdue University", undefined, "https://chemed.chem.purdue.edu/genchem/topicreview/bp/ch14%20orig/melting.html", "", "Explains the relationship between boiling temperature and surrounding pressure.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-adding-salt-to-pasta-water-raise-its-boiling-point-by-a-lot",
		title: "Does adding salt to pasta water raise its boiling point by a lot?",
		bottomLine: "No. Dissolved salt does raise the boiling point, but the amount used to season cooking water usually produces only a small change. The water can taste noticeably saltier without becoming much hotter while it boils.",
		stableCore: [
			"The increase depends on how much solute is dissolved per amount of water.",
			"Salt affects the vapor pressure of the liquid."
		],
		openQuestions: [
			"How much salt and water were in the pot?",
			"Were the comparison pots at the same pressure?"
		],
		whatWouldChangeMinds: ["Compare concentrations rather than assuming that any amount of added salt causes a large change."],
		misconceptions: ["Salt does not make ordinary cooking water boil at a dramatically higher temperature."],
		editorSummary: "The increase depends on how much solute is dissolved per amount of water.",
		population: "Dilute salt solutions used for cooking.",
		scope: "Explain why a real boiling-point effect is small at normal culinary concentrations.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "The result depends on concentration and becomes different in much stronger solutions.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Boiling Point Elevation in Solutions", "Georgia State University", undefined, "https://www.hyperphysics.phy-astr.gsu.edu/hbase/Chemical/boilpt.html", "", "Details boiling-point elevation and its dependence on dissolved concentration.", "technical_reference", "supports", checkedAt),
			researchSource("Bad Chemistry: Boiling Point and Salt", "University of Virginia", undefined, "https://lehmannlab.faculty.virginia.edu/bad-chemistry", "", "Discusses the small effect of seasoning-level salt on the temperature of boiling water.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-lid-make-water-come-to-a-boil-sooner",
		title: "Why can a lid make water come to a boil sooner?",
		bottomLine: "An ordinary lid reduces how much heat and water vapor escape from the top of the pot. With the same burner, more of the heat stays with the pot and water. This can shorten the time it takes to reach the boiling point.",
		stableCore: [
			"A loose lid does not work like a sealed pressure cooker.",
			"Water vapor can condense on the lid and fall back into the pot."
		],
		openQuestions: [
			"Were the same pot, burner and amount of water used?",
			"Did the lid allow steam to escape?"
		],
		whatWouldChangeMinds: ["Compare covered and uncovered heating at the same burner setting and initial temperature."],
		misconceptions: ["An ordinary pot lid does not make the water boil mainly by increasing pressure."],
		editorSummary: "A loose lid does not work like a sealed pressure cooker.",
		population: "Stovetop water in ordinary covered and uncovered pots.",
		scope: "Explain how reducing heat loss affects boiling time.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "The size of the effect varies with the lid, pot and surrounding air.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Professional Cooking: How Cooking Works", "Professional Cooking", undefined, "https://resources.escoffier.edu/textbooks/gisslen/professional_cooking_06.pdf", "", "Explains why removing a pot cover lets more heat escape.", "technical_reference", "supports", checkedAt),
			researchSource("Phase Transitions", "OpenStax", undefined, "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions", "", "Describes the energy required to warm water and turn it into vapor.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-boiling-sugar-syrup-get-hotter-as-it-thickens",
		title: "Why does boiling sugar syrup get hotter as it thickens?",
		bottomLine: "As water boils away, the dissolved sugar becomes more concentrated. The more concentrated syrup boils at a higher temperature. Candy makers can use the temperature of the boiling syrup as a clue to how much water is left.",
		stableCore: [
			"The syrup composition changes during boiling as water leaves.",
			"A temperature-to-concentration comparison assumes the pressure is known."
		],
		openQuestions: [
			"Is the syrup a simple sugar-water mixture or a different recipe?",
			"Has the local boiling temperature of plain water been checked?"
		],
		whatWouldChangeMinds: ["Compare temperature readings only after accounting for pressure and syrup composition."],
		misconceptions: ["A boiling solution whose concentration is changing need not stay at one temperature."],
		editorSummary: "The syrup composition changes during boiling as water leaves.",
		population: "Sugar syrups concentrated by boiling.",
		scope: "Explain why syrup temperature reflects water loss and concentration.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Other dissolved ingredients and atmospheric pressure can affect the relationship.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Candy-Making Stages", "Exploratorium", undefined, "https://www.exploratorium.edu/explore/cooking/candy-making-stages", "", "Describes the rise in syrup temperature as water is lost.", "technical_reference", "supports", checkedAt),
			researchSource("Candy Making at High Elevation", "Colorado State University Extension", undefined, "https://extension.colostate.edu/resource/candy-making-at-high-elevation/", "", "Explains the relation between endpoint temperature, sugar concentration and elevation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-searing-meat-seal-in-its-juices",
		title: "Does searing meat seal in its juices?",
		bottomLine: "No. Searing browns the outside and changes its flavor, but it does not form a waterproof coating. Moisture can still escape while the meat cooks. Differences in juiciness depend on the whole cooking process and the meat, not just whether it was seared.",
		stableCore: [
			"A browned surface and retention of water are separate outcomes.",
			"Heat can evaporate surface water even as the exterior browns."
		],
		openQuestions: [
			"Were the pieces cooked to the same internal temperature?",
			"Were the size, cut and cooking duration comparable?"
		],
		whatWouldChangeMinds: ["Use comparable samples and measurements of moisture loss rather than judging from crust color."],
		misconceptions: ["A brown crust is not a moisture-tight seal."],
		editorSummary: "A browned surface and retention of water are separate outcomes.",
		population: "Searing and subsequent cooking of meat.",
		scope: "Distinguish surface browning from moisture retention.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "A particular result depends on the cut and the full time-temperature history.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Searing Steak", "Exploratorium", undefined, "https://www.exploratorium.edu/food/searing-steak", "", "Explains why the browned crust does not seal in moisture.", "technical_reference", "supports", checkedAt),
			researchSource("Professional Cooking: Meat Cookery", "Professional Cooking", undefined, "https://resources.escoffier.edu/textbooks/gisslen/professional_cooking_16.pdf", "", "Discusses the longstanding searing claim and why a crust is not a barrier to moisture loss.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-caramelization-the-same-as-the-maillard-reaction",
		title: "Is caramelization the same as the Maillard reaction?",
		bottomLine: "No. Caramelization happens when sugars are heated and break down into new compounds. Maillard browning starts when certain sugars react with compounds such as amino acids. Both can make food brown and flavorful, and both can occur in the same food.",
		stableCore: [
			"Sugar can caramelize without a protein ingredient.",
			"Maillard browning depends on the substances present, temperature, time and other conditions."
		],
		openQuestions: [
			"Which ingredients are present where the food is browning?",
			"Could more than one reaction be contributing to the color?"
		],
		whatWouldChangeMinds: ["Compare the ingredients and heating conditions before identifying the main browning mechanism."],
		misconceptions: ["A brown surface does not show that caramelization alone occurred."],
		editorSummary: "Sugar can caramelize without a protein ingredient.",
		population: "Ordinary culinary browning caused by heat.",
		scope: "Distinguish two different nonenzymatic browning processes.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Color and aroma alone seldom identify every reaction in a mixture.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Cooking Chemistry: Caramelization and Maillard Browning", "Yale National Initiative", undefined, "https://teachers.yale.edu/curriculum/units/2017/4/8/2", "", "Describes caramelization and Maillard reactions as distinct routes to color and flavor.", "technical_reference", "supports", checkedAt),
			researchSource("How Does Maillard Browning Work?", "University of Richmond", undefined, "https://blog.richmond.edu/chemistryofcooking/files/2021/04/20S-18.1-Browning-Reactions_Part2.pdf", "", "Compares the starting materials of the two chemical processes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-microwave-oven-heat-food-from-the-center-outward",
		title: "Does a microwave oven heat food from the center outward?",
		bottomLine: "No. Microwave energy can be absorbed below the surface, but it does not concentrate at the center. In a thick piece of food, outer portions can absorb more microwave energy and then conduct heat inward. The heating pattern also depends on food shape and composition.",
		stableCore: [
			"Microwave energy and heat conduction can both contribute to cooking.",
			"Some heating comes directly from absorption and some comes from heat moving within the food."
		],
		openQuestions: [
			"How thick is the food compared with the depth the microwaves penetrate?",
			"Did the hotter regions occur near an edge or elsewhere?"
		],
		whatWouldChangeMinds: ["Compare temperature readings at several depths instead of inferring the pattern from one warm spot."],
		misconceptions: ["Heating inside part of a food does not mean the center heats first."],
		editorSummary: "Microwave energy and heat conduction can both contribute to cooking.",
		population: "Food heated in a household microwave oven.",
		scope: "Separate direct absorption of microwave energy from later heat transfer.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Different foods and oven fields produce different patterns of uneven heating.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Microwave Ovens", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens", "", "Explains why thick foods do not cook from the inside out.", "technical_reference", "supports", checkedAt),
			researchSource("Conduction", "OpenStax", undefined, "https://openstax.org/books/college-physics-ap-courses/pages/14-5-conduction", "", "Describes how heat conducts from warmer regions to cooler ones.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-food-brown-differently-in-a-fan-oven-at-the-same-temperature-setting",
		title: "Why can food brown differently in a fan oven at the same temperature setting?",
		bottomLine: "The fan moves air around the food. Moving air can deliver heat to the surface and carry away moisture faster, which can change when and where browning happens. The same setting does not guarantee that the food receives heat at the same rate.",
		stableCore: [
			"The oven setting describes air temperature, not heat transfer at the surface.",
			"Air circulation can change surface drying as well as heating."
		],
		openQuestions: [
			"Were the temperature and air circulation comparable at the food’s position?",
			"Did pan placement or crowding change the airflow?"
		],
		whatWouldChangeMinds: ["Compare browning at the same temperature and pan placement with and without the fan."],
		misconceptions: ["An equal temperature setting does not make two oven modes equivalent."],
		editorSummary: "The oven setting describes air temperature, not heat transfer at the surface.",
		population: "Ovens using natural circulation or a convection fan.",
		scope: "Explain how airflow changes heating and drying at food surfaces.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "The outcome depends on the oven, load and food surface.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Dry Heat: Baking, Roasting and Broiling", "University of Florida IFAS Extension", undefined, "https://ask.ifas.ufl.edu/publication/FY1501", "", "Explains the role of a fan in convection cooking.", "technical_reference", "supports", checkedAt),
			researchSource("14.6 Convection", "OpenStax", undefined, "https://openstax.org/books/college-physics/pages/14-6-convection", "", "Distinguishes forced convection from natural air circulation and describes its effect on heat transfer.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-baking-soda-and-baking-powder-interchangeable-in-equal-amounts",
		title: "Are baking soda and baking powder interchangeable in equal amounts?",
		bottomLine: "No. Baking soda is sodium bicarbonate and often relies on an acidic ingredient in the recipe to release carbon dioxide. Baking powder already contains an acid as well as bicarbonate. Switching between them changes how much gas is produced and when it appears.",
		stableCore: [
			"Many baking powders release gas in stages, after wetting and then during heating.",
			"The amount and timing of gas help determine how the batter rises."
		],
		openQuestions: [
			"Does the mixture already include an acidic ingredient?",
			"Is the powder single-acting or double-acting?"
		],
		whatWouldChangeMinds: ["Read the recipe and leavener type before inferring whether they will behave the same way."],
		misconceptions: ["The names sound similar, but the two powders are not equal measures of the same ingredient."],
		editorSummary: "Many baking powders release gas in stages, after wetting and then during heating.",
		population: "Chemical leavening in batters and doughs.",
		scope: "Distinguish two baking ingredients without prescribing substitute quantities.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Powders can differ in formulation and timing.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Baking Soda vs. Baking Powder", "University of Illinois Extension", 2024, "https://extension.illinois.edu/blogs/simply-nutritious-quick-and-delicious/2024-12-06-baking-soda-vs-baking-powder", "", "Explains the acid requirement for baking soda and why baking powder behaves differently.", "technical_reference", "supports", checkedAt),
			researchSource("The Difference Between Baking Soda and Baking Powder", "NC State University", 2014, "https://news.ncsu.edu/2014/05/baking-soda-powder/", "", "Describes the composition and staged gas production of double-acting baking powder.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-level-cups-of-flour-weigh-different-amounts",
		title: "Can two level cups of flour weigh different amounts?",
		bottomLine: "Yes. A cup measures volume, including the air between flour particles. Scooping or pressing flour can pack more into the same space than spooning loose flour into the cup. Both cups can be level but contain different masses.",
		stableCore: [
			"Flour type and how it was stored can affect how tightly it packs.",
			"A scale measures mass without depending on how many air gaps are in the cup."
		],
		openQuestions: [
			"Was the cup filled by scooping or by spooning the flour in?",
			"Did the recipe specify a mass as well as a volume?"
		],
		whatWouldChangeMinds: ["Use a scale to compare the mass of flour from the two level cups."],
		misconceptions: ["A level top does not guarantee that flour is packed the same way underneath."],
		editorSummary: "Flour type and how it was stored can affect how tightly it packs.",
		population: "Dry ingredient measurement in home baking.",
		scope: "Distinguish a volume of flour from its mass.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "The size of the effect varies by flour and how the cup is filled.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Measuring Ingredients", "Mississippi State University Extension", undefined, "https://happyhealthy.extension.msstate.edu/cooking/measuring", "", "Describes how dry cup measurements are affected by the filling method.", "technical_reference", "supports", checkedAt),
			researchSource("How to Measure Flour", "King Arthur Baking", 2023, "https://www.kingarthurbaking.com/blog/2023/10/13/how-to-measure-flour", "", "Explains how packed flour can weigh more and why weighing avoids the difference.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-fluid-ounces-and-ounces-on-a-kitchen-scale-the-same",
		title: "Are fluid ounces and ounces on a kitchen scale the same?",
		bottomLine: "No. A fluid ounce measures volume. The ordinary ounce on a kitchen scale measures mass. To convert between them you need the density of the ingredient, so the same fluid volume of oil and water need not weigh the same.",
		stableCore: [
			"Volume describes how much space an ingredient occupies.",
			"Mass describes how much matter the amount contains."
		],
		openQuestions: [
			"Does the recipe say ounces or fluid ounces?",
			"Does the scale’s liquid setting assume a particular density?"
		],
		whatWouldChangeMinds: ["Check the units and the ingredient before substituting a scale reading for a volume."],
		misconceptions: ["Eight fluid ounces of any ingredient do not automatically weigh eight ounces."],
		editorSummary: "Volume describes how much space an ingredient occupies.",
		population: "U.S. kitchen measures labeled oz or fl oz.",
		scope: "Distinguish mass from volume in a recipe.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Some countries also use a different fluid-ounce volume.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Metric Household", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/owm/metric-household", "", "Lists fluid ounces alongside other kitchen capacity units.", "technical_reference", "supports", checkedAt),
			researchSource("Guide to the SI: Conversion Factors", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8", "", "Lists distinct conversion factors for mass ounces and fluid ounces.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-two-pans-spread-heat-differently-over-the-same-burner",
		title: "Why can two pans spread heat differently over the same burner?",
		bottomLine: "Some materials carry heat sideways faster than others. A conductive layer such as aluminum can help spread heat away from a burner’s hot region. Thickness, layer structure and the shape of the burner also matter, so the metal named on the surface is only part of the story.",
		stableCore: [
			"The thermal conductivity of a material describes how readily heat travels through it.",
			"Material conductivity and base geometry can both change the pattern on the cooking surface."
		],
		openQuestions: [
			"Which materials and thicknesses are in the pan’s base?",
			"Is the heat source concentrated under part of the base?"
		],
		whatWouldChangeMinds: ["Compare temperatures across the cooking surface rather than assuming the label predicts evenness."],
		misconceptions: ["A stainless outer surface does not reveal all the layers that carry heat."],
		editorSummary: "The thermal conductivity of a material describes how readily heat travels through it.",
		population: "Cookware bases heated from below.",
		scope: "Explain the role of material and geometry in heat spreading.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Contact, construction and burner pattern can dominate a specific comparison.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Conduction", "OpenStax", undefined, "https://openstax.org/books/college-physics-ap-courses/pages/14-5-conduction", "", "Describes how heat flow depends on conductivity and geometry, with an aluminum pan example.", "technical_reference", "supports", checkedAt),
			researchSource("University Physics Volume 2: Heat Transfer and Thermal Conductivity", "OpenStax", undefined, "https://assets.openstax.org/oscms-prodcms/media/documents/University_Physics_Volume_2_-_WEB.pdf", "", "Lists material differences in thermal conductivity and explains the effects on heat flow.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-center-of-food-get-hotter-after-it-comes-out-of-the-oven",
		title: "Can the center of food get hotter after it comes out of the oven?",
		bottomLine: "Yes. The outside can be hotter than the center when the food leaves the oven. Heat can continue moving inward while the outside is already cooling. The center can warm for a while even though the food as a whole is losing heat.",
		stableCore: [
			"This redistribution of stored heat is often called carryover cooking.",
			"The outer surface can cool while it transfers heat toward the core."
		],
		openQuestions: [
			"How different were the core and surface temperatures at removal?",
			"How large and thick was the item?"
		],
		whatWouldChangeMinds: ["Follow the internal temperature over time instead of assuming a fixed amount of carryover."],
		misconceptions: ["The whole food does not need to gain energy for its center to get warmer."],
		editorSummary: "This redistribution of stored heat is often called carryover cooking.",
		population: "Food with a warmer exterior and cooler core after external heating.",
		scope: "Explain heat redistribution after cooking without specifying safe temperatures or doneness.",
		excludedEvidence: ["Exclude assessing the safety or doneness of a particular food from this general explanation."],
		uncertainty: "Carryover varies with size, temperature gradients and cooling conditions.",
		searchDatabases: ["University extension cooking references, introductory physics and chemistry texts, and public measurement guidance"],
		sources: [
			researchSource("Principles of Cooking: Carryover Cooking", "Illinois State Board of Education", undefined, "https://www.isbe.net/CTEDocuments/FCS-L650149.pdf", "", "Describes cooking that continues after removal from an external heat source.", "technical_reference", "supports", checkedAt),
			researchSource("Professional Cooking: Meat Cookery", "Professional Cooking", undefined, "https://resources.escoffier.edu/textbooks/gisslen/professional_cooking_16.pdf", "", "Explains how hotter outside layers can continue heating the center.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
