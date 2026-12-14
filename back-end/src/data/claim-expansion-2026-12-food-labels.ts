import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:28:09.000Z";
const topicSlug = "consumer-choices";

export const foodLabelClaims = [
	reviewedEntry({
		topicSlug,
		slug: "is-serving-size-on-the-us-nutrition-label-a-recommended-portion",
		title: "Is serving size on a U.S. nutrition label a recommended portion?",
		bottomLine: "No. It is the amount used to calculate the label's calories and nutrients. For most products it is based on the amount people typically consume at one time, rather than how much any individual should eat.",
		stableCore: [
			"One package can contain several labeled servings. Some packages show both per-serving and per-package values.",
			"If you eat twice the labeled serving, the listed nutrient amounts give an approximate estimate when doubled, subject to rounding."
		],
		openQuestions: [
			"How many labeled servings are in the package?",
			"Does the panel list the food as packaged, as prepared or both?"
		],
		whatWouldChangeMinds: ["Check the serving size in grams or milliliters against the quantity used and compare with any per-package column."],
		misconceptions: ["A label that says one cup does not tell every reader to eat one cup."],
		editorSummary: "Serving size is the unit behind the nutrition numbers, not a personal portion recommendation.",
		population: "Packaged foods covered by the U.S. FDA Nutrition Facts label.",
		scope: "Explain label serving size and its relationship to package totals.",
		excludedEvidence: ["Exclude personal diet planning and labels governed by other countries."],
		uncertainty: "Serving and package reporting can depend on the product and package format.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Serving Size on the Nutrition Facts Label", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/food/nutrition-facts-label/serving-size-nutrition-facts-label", "", "Explicitly distinguishes common amounts consumed from a recommended portion.", "technical_reference", "supports", checkedAt),
			researchSource("21 CFR 101.9: Nutrition labeling of food", "Electronic Code of Federal Regulations", undefined, "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-A/section-101.9", "", "Specifies serving-size and per-serving or per-package nutrient declarations for U.S. foods.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-percent-daily-value-on-a-food-label-mean",
		title: "What does percent Daily Value on a food label mean?",
		bottomLine: "It tells you how much of a standard daily reference amount is in one serving. For example, 10% Daily Value for calcium means the serving contains one tenth of the label's daily reference for calcium.",
		stableCore: [
			"Each nutrient has its own reference amount. The percentages in the column do not add to 100%.",
			"Compare the same quantity of food when using the percentages to compare products. Different serving sizes can otherwise make the comparison misleading."
		],
		openQuestions: [
			"Which nutrient is the percentage for?",
			"Are both labels based on the same intended group and amount of food?"
		],
		whatWouldChangeMinds: ["Check the serving and the nutrient amount against the relevant Daily Value before comparing two products."],
		misconceptions: ["Percent Daily Value is not the percentage of the food's weight made up by that nutrient."],
		editorSummary: "Each percentage compares the nutrient in one serving with that nutrient's daily reference amount.",
		population: "U.S. Nutrition Facts panels on packaged foods.",
		scope: "Explain the denominator and how to make comparable readings.",
		excludedEvidence: ["Exclude individualized nutrient advice and interpretation of supplement doses."],
		uncertainty: "Reference values are standardized for label use and may not match a particular person's needs.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Daily Value and Percent Daily Value on the Nutrition and Supplement Facts Labels", "U.S. Food and Drug Administration", 2023, "https://www.fda.gov/media/135301/download", "", "Defines Daily Values as reference amounts and explains the percent Daily Value on one serving.", "technical_reference", "supports", checkedAt),
			researchSource("How to Understand and Use the Nutrition Facts Label", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label", "", "Explains that percentages are nutrient-specific and how to compare two labels on matching amounts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "should-you-add-added-sugars-to-total-sugars-on-the-label",
		title: "Should you add added sugars to total sugars on the label?",
		bottomLine: "No. The added sugars are already part of the total. If the label lists 12 grams of total sugars and says it includes 5 grams of added sugars, the total is still 12 grams.",
		stableCore: [
			"Total sugars include sugars naturally present in the food and sugars counted as added under the labeling definition.",
			"The added-sugars line reports the portion of that total attributable to added sugars. Its Daily Value percentage applies to added sugars, not to total sugars."
		],
		openQuestions: [
			"Does the panel use a per-serving or per-package amount?",
			"Is the product a single-ingredient sugar or syrup with an alternative labeling format?"
		],
		whatWouldChangeMinds: ["Read the two lines on the same column and confirm what quantity of food the numbers describe."],
		misconceptions: ["A food can contain sugars naturally even when its label lists no added sugars."],
		editorSummary: "Added sugars are a subset of total sugars, so adding the two numbers counts part of the sugar twice.",
		population: "U.S. Nutrition Facts labels with total and added sugars.",
		scope: "Explain the relationship between the two lines.",
		excludedEvidence: ["Exclude advice on individual sugar intake or the effects of different sweeteners."],
		uncertainty: "Special labeling formats and rounding can affect how the relationship appears on an individual package.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Added Sugars on the Nutrition Facts Label", "U.S. Food and Drug Administration", 2023, "https://www.fda.gov/media/135299/download", "", "Shows how additive information is presented within total sugars and describes the single-ingredient exception.", "technical_reference", "supports", checkedAt),
			researchSource("How to Understand and Use the Nutrition Facts Label", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label", "", "Explains the meaning of the word includes in the added-sugars line.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-sodium-number-on-a-food-label-the-weight-of-salt",
		title: "Is the sodium number on a food label the weight of salt?",
		bottomLine: "No. The number counts the weight of sodium. Table salt contains both sodium and chloride, so 400 milligrams of sodium corresponds to about 1 gram of table salt. Sodium can also come from ingredients other than salt.",
		stableCore: [
			"Sodium on the U.S. Nutrition Facts label includes sodium from all sources in the serving.",
			"A salt-equivalent conversion expresses the same amount of sodium as a reference quantity of sodium chloride. It does not tell you how much table salt was added."
		],
		openQuestions: [
			"Does the label report sodium or salt equivalent?",
			"How much food is included in the serving being compared?"
		],
		whatWouldChangeMinds: ["Put both labels on the same serving basis and convert their units before comparing amounts."],
		misconceptions: ["Milligrams of sodium and milligrams of table salt are not interchangeable."],
		editorSummary: "Sodium is only part of the mass of table salt, and a food's sodium comes from all ingredients that supply it.",
		population: "Packaged food sodium declarations and comparisons with table salt.",
		scope: "Explain the mass conversion and why it does not reveal recipe quantities.",
		excludedEvidence: ["Exclude personal sodium targets or advice about using salt substitutes."],
		uncertainty: "The exact recipe source of the sodium cannot generally be inferred from the Nutrition Facts panel.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Sodium in Your Diet", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/food/nutrition-education-resources-materials/sodium-your-diet", "", "Distinguishes sodium from table salt and describes other ingredients that can contribute sodium.", "technical_reference", "supports", checkedAt),
			researchSource("Sodium Reduction", "World Health Organization", undefined, "https://www.who.int/news-room/fact-sheets/detail/sodium-reduction", "", "Provides the approximate conversion of one gram of salt to 400 milligrams of sodium.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-reduced-sodium-mean-the-same-as-low-sodium",
		title: "Does reduced sodium mean the same as low sodium?",
		bottomLine: "No. On U.S. labels, reduced sodium is a comparison with a reference food. Low sodium depends on the amount in the food itself. A product can have less sodium than its regular version and still contain much more than a low-sodium product.",
		stableCore: [
			"For many packaged foods, reduced sodium means at least 25% less sodium than an appropriate reference food under the rule.",
			"A reduction from 600 to 450 milligrams is 25%. That still exceeds the ordinary 140-milligram benchmark for a low-sodium claim on a comparable, non-small reference amount."
		],
		openQuestions: [
			"What reference product does the package identify?",
			"Are you comparing equal quantities and the same category of food?"
		],
		whatWouldChangeMinds: ["Compare the milligrams of sodium on the two labels using the same quantity of food and read the stated reference comparison."],
		misconceptions: ["A large relative reduction can leave a high absolute amount."],
		editorSummary: "Reduced sodium compares two foods; low sodium describes the sodium amount against a fixed criterion.",
		population: "Ordinary FDA-regulated packaged foods in the United States.",
		scope: "Distinguish relative and absolute labeling claims.",
		excludedEvidence: ["Exclude determining compliance for a particular product or advising on personal intake."],
		uncertainty: "FDA rules specify different bases for some small reference amounts, meals and main dishes.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("21 CFR 101.61: Nutrient content claims for the sodium content of foods", "Electronic Code of Federal Regulations", undefined, "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-D/section-101.61", "", "Specifies criteria for reduced and low sodium claims, including the reference-amount and category exceptions.", "technical_reference", "supports", checkedAt),
			researchSource("Sodium in Your Diet", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/food/nutrition-education-resources-materials/sodium-your-diet", "", "Summarizes the distinction between common package claims and the numeric sodium amount.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-ingredient-list-show-the-exact-proportions-in-a-food",
		title: "Does an ingredient list show the exact proportions in a food?",
		bottomLine: "Usually no. Ingredients are generally listed from heaviest to lightest. The first ingredient is among the largest by weight, but the list does not say what fraction of the food it makes up.",
		stableCore: [
			"Several ingredients listed after the first can together weigh more than it does.",
			"Certain ingredients at or below a stated threshold of 2% can be grouped at the end without being listed in exact weight order."
		],
		openQuestions: [
			"Is the list giving a weight order, a specific percentage claim or a small-ingredient group?",
			"Do parenthesized subingredients belong to a single item listed by its overall weight?"
		],
		whatWouldChangeMinds: ["Check an explicit quantity statement or a verified formulation if the exact percentage matters."],
		misconceptions: ["The first ingredient need not make up more than half the product."],
		editorSummary: "Ingredient order mainly gives a weight ranking, not a set of percentages.",
		population: "Ingredient lists on U.S. FDA-regulated packaged foods.",
		scope: "Explain what can and cannot be inferred from the order of ingredients.",
		excludedEvidence: ["Exclude allergen interpretation and determination of product compliance."],
		uncertainty: "Special naming, grouping and declaration rules can change how individual ingredients are shown.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Types of Food Ingredients", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/food/food-additives-and-gras-ingredients-information-consumers/types-food-ingredients", "", "Describes listing ingredients in decreasing order of predominance by weight.", "technical_reference", "supports", checkedAt),
			researchSource("21 CFR 101.4: Food; designation of ingredients", "Electronic Code of Federal Regulations", undefined, "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-A/section-101.4", "", "Sets out ordinary weight ordering and exceptions for small amounts and components of compound ingredients.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-multigrain-mean-a-food-is-made-with-whole-grains",
		title: "Does multigrain mean a food is made with whole grains?",
		bottomLine: "No. Multigrain refers to multiple kinds of grain. Those grains may be whole, refined or a mixture. A whole grain retains the bran, germ and endosperm in their original proportions.",
		stableCore: [
			"Specific ingredient names such as whole wheat or brown rice identify sources of whole grain more clearly than the word multigrain.",
			"The ingredient list can help identify which grains are used. Without a percentage or listed grams, it may not show exactly how much is whole grain."
		],
		openQuestions: [
			"Which grain ingredients are whole and which are refined?",
			"Does the package make a specific statement about all the grain or the amount per serving?"
		],
		whatWouldChangeMinds: ["Compare the exact ingredient names and any quantitative whole-grain statement rather than using color or the number of grains."],
		misconceptions: ["Bread can be dark or contain several grains without being entirely whole grain."],
		editorSummary: "Multigrain describes variety; whole grain describes which parts of the kernel are included.",
		population: "Packaged grain products, including breads and cereals.",
		scope: "Explain label terms rather than compare individual health benefits.",
		excludedEvidence: ["Exclude enforcement advice for voluntary whole-grain statements and recommendations for special diets."],
		uncertainty: "Ingredient ordering alone cannot always establish the combined amount of whole grain.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Draft Guidance for Industry and FDA Staff: Whole Grain Label Statements", "U.S. Food and Drug Administration", 2006, "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/draft-guidance-industry-and-fda-staff-whole-grain-label-statements", "", "Defines whole grain by kernel components and discusses factual whole-grain statements in draft FDA guidance.", "technical_reference", "supports", checkedAt),
			researchSource("Simple, heart-smart substitutions", "MedlinePlus", undefined, "https://medlineplus.gov/ency/patientinstructions/000746.htm", "", "Explains that products described as multigrain may or may not contain whole grains.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-made-with-organic-ingredients-mean-the-same-as-usda-organic",
		title: "Does made with organic ingredients mean the same as USDA Organic?",
		bottomLine: "No. In the U.S., the 'made with organic' category generally requires at least 70% organic ingredients, excluding salt and water. A packaged product labeled 'organic' must generally reach at least 95% to use that category and may show the USDA organic seal.",
		stableCore: [
			"A compliant 'made with organic' claim names specified ingredients or food groups and does not use the USDA organic seal.",
			"Organic categories describe production, handling and composition under organic rules. They do not tell you the product's sugar, sodium or calorie content."
		],
		openQuestions: [
			"Does the package claim an organic category for the whole product or identify individual organic ingredients?",
			"Which certification is named on the label?"
		],
		whatWouldChangeMinds: ["Compare the wording of the label with the USDA category definitions and look separately at the Nutrition Facts panel."],
		misconceptions: ["Two products can have different organic categories while listing similar nutrient amounts."],
		editorSummary: "U.S. organic labeling categories make different claims about ingredients and certification.",
		population: "Packaged foods using USDA organic labeling categories.",
		scope: "Explain the 70% and 95% categories and the difference between certification and nutrition labeling.",
		excludedEvidence: ["Exclude product compliance determinations and comparisons of health outcomes."],
		uncertainty: "Special product categories and rules can affect allowed claims; nutrient composition must be read separately.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Labeling Organic Products", "USDA Agricultural Marketing Service", undefined, "https://www.ams.usda.gov/rules-regulations/organic/labeling", "", "Explains the composition thresholds, excluded salt and water, and seal permissions for each category.", "technical_reference", "supports", checkedAt),
			researchSource("7 CFR 205.301: Product composition", "Electronic Code of Federal Regulations", undefined, "https://www.ecfr.gov/current/title-7/subtitle-B/chapter-I/subchapter-M/part-205/subpart-D/section-205.301", "", "Specifies composition requirements for U.S. organic product categories.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-zero-grams-of-fat-on-a-us-label-mean-a-small-amount-is-present",
		title: "Can zero grams of fat on a U.S. label mean a small amount is present?",
		bottomLine: "Yes. On a U.S. Nutrition Facts panel, total fat below half a gram per serving is shown as zero. The figure alone cannot distinguish none from a small amount, and several servings can add up.",
		stableCore: [
			"The U.S. label rounds total fat according to rules for that nutrient, rather than showing unlimited decimal places.",
			"The zero on the per-serving panel is distinct from a front-of-pack claim. Other nutrients have their own units and rounding rules."
		],
		openQuestions: [
			"Is the figure per serving or per package?",
			"Is the number rounded under a rule for that particular nutrient?"
		],
		whatWouldChangeMinds: ["Use the serving size, a per-package column if available, and the nutrient-specific rounding rule to interpret the displayed value."],
		misconceptions: ["Multiplying a rounded zero by several servings does not give an exact measured total."],
		editorSummary: "A displayed zero can mean a trace amount below the applicable per-serving reporting threshold.",
		population: "Total fat values on U.S. FDA Nutrition Facts panels.",
		scope: "Explain rounding and distinguish it from absolute absence.",
		excludedEvidence: ["Exclude a claim about an individual product's exact trace amount."],
		uncertainty: "The panel does not reveal the unrounded number, so any extra fat across servings cannot be calculated exactly from the zero.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("21 CFR 101.9: Nutrition labeling of food", "Electronic Code of Federal Regulations", undefined, "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-A/section-101.9", "", "Specifies that total fat below 0.5 g per serving is declared as zero.", "technical_reference", "supports", checkedAt),
			researchSource("Guide for Developing and Using Data Bases for Nutrition Labeling", "U.S. Food and Drug Administration", undefined, "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-guide-developing-and-using-data-bases-nutrition-labeling", "", "Explains nutrient-specific rounding and use of rounded and unrounded values.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-bigger-package-always-cheaper-per-ounce",
		title: "Is the bigger package always cheaper per ounce?",
		bottomLine: "No. Divide the price by the amount in the package, or compare the shelf labels if they use the same unit. A 12-ounce package at $3 costs 25 cents per ounce; a 20-ounce package at $6 costs 30 cents per ounce.",
		stableCore: [
			"Unit prices let you compare different sizes even when the shelf prices are hard to compare directly.",
			"Weight ounces and fluid ounces measure different things. The same comparison also needs the price that actually applies, including any relevant promotion."
		],
		openQuestions: [
			"Are the shelf labels expressed per the same unit and for the same kind of product?",
			"Does a package price depend on a coupon, membership or buying more than one?"
		],
		whatWouldChangeMinds: ["Recalculate both prices using the same unit and the applicable package price and quantity."],
		misconceptions: ["A bigger package can cost less or more per unit; package size alone does not determine it."],
		editorSummary: "Price per matching unit compares package value independently of package size.",
		population: "Retail price comparisons across different package sizes of comparable products.",
		scope: "Explain unit pricing using a simple hypothetical example.",
		excludedEvidence: ["Exclude personalized purchasing advice or ranking unlike goods by price alone."],
		uncertainty: "Label rounding, discounts and different forms of a product can limit direct comparison.",
		searchDatabases: ["Food-label regulations, agency guidance and weights-and-measures references"],
		sources: [
			researchSource("Unit Pricing Guide", "National Institute of Standards and Technology", 2025, "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/1181e2025/NIST.SP.1181e2025.html", "", "Recommends consistent unit measures across sizes and explains how unit pricing supports comparison.", "technical_reference", "supports", checkedAt),
			researchSource("Uniform Unit Pricing: Tools for Consumers to Fight Shrinkflation", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/programs-projects/uniform-unit-pricing-tools-consumers-fight-shrinkflation", "", "Explains how shoppers can use package quantity and price to calculate unit prices.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
