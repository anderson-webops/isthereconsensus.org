import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:18:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function forestEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "ecology-and-conservation",
		searchDatabases: ["Forest inventory field manuals, FAO reporting definitions and IPCC carbon accounting guidelines"],
		excludedEvidence: ["Exclude conclusions about particular parcels or forest trends without comparable inventories and land-use evidence."]
	}, checkedAt);
}

export const forestInventoryClaims = [
	forestEntry({
		slug: "can-land-with-no-standing-trees-still-be-counted-as-forest",
		title: "Can land with no standing trees still be counted as forest?",
		bottomLine: "Yes. In FAO reporting, forest land that has temporarily lost its trees through cutting or natural disturbance can remain classified as forest if it is expected to regenerate and has not switched to another main use. A tree-cover map of the same land can show no current canopy.",
		stableCore: ["Forest land is classified using land use and expected regeneration as well as current trees.", "Temporary canopy absence is distinct from a lasting conversion of the land."],
		openQuestions: ["What is the current predominant use of the land?", "Does the definition specify how long regeneration may take?"],
		whatWouldChangeMinds: ["Check regeneration evidence and later land use before changing the classification."],
		misconceptions: ["A temporarily treeless patch need not be missing from a forest land inventory."],
		editorSummary: "Forest land is classified using land use and expected regeneration as well as current trees.",
		population: "Areas classified under the FAO Global Forest Resources Assessment.",
		scope: "Distinguish temporarily unstocked forest land from bare land converted to another use.",
		uncertainty: "Definitions and regeneration time frames can differ in other programs.",
		sources: [
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories."),
			reference("Principles and Process of Harmonizing Forest-Related Definitions", "Food and Agriculture Organization", "https://www.fao.org/4/XII/0965-B1.htm", "Explains the distinction between land cover and land use and why framework definitions differ.")
		]
	}),
	forestEntry({
		slug: "can-a-city-gain-tree-canopy-without-gaining-forest-land",
		title: "Can a city gain tree canopy without gaining forest land?",
		bottomLine: "Yes. Broad crowns over streets and yards can add to urban tree canopy while streets and yards remain urban land. Canopy measures overhead cover. A forest-area inventory also considers land use and thresholds, so the canopy numbers and forest-area numbers can move separately.",
		stableCore: ["Tree canopy is the ground area covered in an overhead projection of trees.", "Land can have tree cover without being counted as forest under a land-use definition."],
		openQuestions: ["Does the canopy percentage refer to the whole city or only eligible parcels?", "Were map resolution and season comparable across years?"],
		whatWouldChangeMinds: ["Compare canopy maps and land-use classifications for the same city boundary."],
		misconceptions: ["A rise in neighborhood tree cover does not require an increase in classified forest land."],
		editorSummary: "Tree canopy is the ground area covered in an overhead projection of trees.",
		population: "Urban canopy maps and forest land inventories.",
		scope: "Separate overhead cover from a land-use classification.",
		uncertainty: "Leaf season, mapping resolution and small patches can affect estimates.",
		sources: [
			reference("Tree Canopy Cover Datasets", "U.S. Forest Service", "https://data.fs.usda.gov/geodata/rastergateway/treecanopycover/", "Documents the mapped percentage tree canopy cover products."),
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories.")
		]
	}),
	forestEntry({
		slug: "does-satellite-tree-cover-loss-always-mean-deforestation",
		title: "Does satellite tree cover loss always mean deforestation?",
		bottomLine: "No. A loss map can detect the canopy disappearing without showing what happens to the land next. A harvested plantation that will regrow and a forest converted to cropland can both register as tree cover loss. The latter is a land-use conversion; the former can be temporary.",
		stableCore: ["Satellite cover loss can have different causes and durations.", "Reporting deforestation requires a rule about land conversion, not just canopy disappearance."],
		openQuestions: ["What sort of tree cover was present before the loss?", "Was there evidence of a lasting change in land use afterward?"],
		whatWouldChangeMinds: ["Compare the loss map with subsequent images or independently mapped land use."],
		misconceptions: ["A loss pixel does not identify its own cause."],
		editorSummary: "Satellite cover loss can have different causes and durations.",
		population: "Satellite tree-cover monitoring compared with land-use reporting.",
		scope: "Distinguish canopy disturbance from permanent conversion.",
		uncertainty: "Clouds, time of observation and minimum mapping size also affect detected losses.",
		sources: [
			reference("Global Forest Watch’s 2025 Tree Cover Loss Data Explained", "World Resources Institute and Global Forest Watch", "https://staging.globalforestwatch.org/blog/data-and-tools/2025-tree-cover-loss-data-explained/", "Distinguishes detected canopy disturbance from land conversion."),
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories.")
		]
	}),
	forestEntry({
		slug: "can-net-forest-area-stay-flat-while-a-country-loses-forest",
		title: "Can net forest area stay flat while a country loses forest?",
		bottomLine: "Yes. If 500 hectares are converted away from forest and another 500 hectares become forest, total forest area can end up unchanged. Net change shows the difference between gains and losses. It does not describe whether the replacement forest has the same species, age or habitat.",
		stableCore: ["Net change can hide simultaneous gross gains and losses.", "Adding area in one place does not restore the ecological characteristics lost in another."],
		openQuestions: ["Are gains and losses for the same reporting definition and years?", "Were the forest types of the gains and losses reported?"],
		whatWouldChangeMinds: ["Compare gross area changes and forest types before interpreting a flat net result."],
		misconceptions: ["An unchanged total does not prove that no forest was converted."],
		editorSummary: "Net change can hide simultaneous gross gains and losses.",
		population: "Forest-area changes within a common geographic boundary.",
		scope: "Separate net forest area from gross changes and forest composition.",
		uncertainty: "A net figure alone cannot track habitat quality or whether gains persist.",
		sources: [
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories."),
			reference("Global Forest Watch Glossary", "World Resources Institute and Global Forest Watch", "https://staging.globalforestwatch.org/help/glossary/", "Defines gains and losses and distinguishes net change from gross removal.")
		]
	}),
	forestEntry({
		slug: "is-planting-trees-on-forest-land-reforestation-or-afforestation",
		title: "Is planting trees on forest land reforestation or afforestation?",
		bottomLine: "Under FAO reporting, planting or deliberately seeding trees on land still classed as forest is reforestation. Establishing forest on land previously used for something else is afforestation. The activity can look the same on the ground, but the prior land use makes the statistical distinction.",
		stableCore: ["Reforestation in the reporting framework does not change land use from nonforest to forest.", "Afforestation establishes forest on land previously under another use."],
		openQuestions: ["How was the land classified before establishment?", "Is the new land expected to meet the forest definition?"],
		whatWouldChangeMinds: ["Check the prior and new land-use records, not only a photo of the planting."],
		misconceptions: ["A bare site after harvest is not automatically nonforest before replanting."],
		editorSummary: "Reforestation in the reporting framework does not change land use from nonforest to forest.",
		population: "Intentional establishment of trees in FAO reporting.",
		scope: "Differentiate afforestation and reforestation by land use.",
		uncertainty: "Other frameworks may use different time periods or labels.",
		sources: [
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories."),
			reference("Principles and Process of Harmonizing Forest-Related Definitions", "Food and Agriculture Organization", "https://www.fao.org/4/XII/0965-B1.htm", "Explains the distinction between land cover and land use and why framework definitions differ.")
		]
	}),
	forestEntry({
		slug: "are-primary-forest-and-old-growth-the-same-classification",
		title: "Are primary forest and old growth the same classification?",
		bottomLine: "No. The FAO primary-forest category concerns natural regeneration, native species and little visible evidence of significant human disturbance to ecological processes. Old-growth assessments often focus on later development stages, such as large old trees and structural diversity. The categories can overlap, but one label does not automatically establish the other.",
		stableCore: ["Primary forest emphasizes natural origin and largely undisturbed ecological processes.", "Old-growth criteria can include age, tree size and structural features appropriate to a forest type."],
		openQuestions: ["Which framework and forest type define the categories?", "Is there evidence about both stand development and its disturbance history?"],
		whatWouldChangeMinds: ["Apply the stated definitions to field structure and land-use history separately."],
		misconceptions: ["Primary and old growth cannot be used as interchangeable labels in every inventory."],
		editorSummary: "Primary forest emphasizes natural origin and largely undisturbed ecological processes.",
		population: "FAO primary forest and U.S. Forest Service old-growth assessments.",
		scope: "Compare the criteria, not the value of any specific forest.",
		uncertainty: "Age and structure thresholds vary among forests and assessment programs.",
		sources: [
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories."),
			reference("Mature and Old Growth Forests", "U.S. Forest Service", "https://research.fs.usda.gov/managingland/oldgrowthforests", "Explains the role of forest-specific age, tree size and structural diversity in old-growth definitions.")
		]
	}),
	forestEntry({
		slug: "does-all-planted-forest-count-as-plantation-forest",
		title: "Does all planted forest count as plantation forest?",
		bottomLine: "No. FAO uses planted forest for land where planted or deliberately seeded trees predominate. Within that category, plantation forest is a narrower group: it is intensively managed and meets criteria about species number, age and spacing. Planting trees for restoration does not necessarily produce a plantation under that definition.",
		stableCore: ["Plantation forest is a subset of planted forest in FAO reporting.", "Planting alone does not establish the narrower management and structure criteria."],
		openQuestions: ["Do planted trees predominate in the mature stand?", "Does the stand meet the source's criteria for plantation forest?"],
		whatWouldChangeMinds: ["Compare the establishment method and management history against the source definitions."],
		misconceptions: ["Deliberately planting trees does not automatically determine the forest's eventual structure."],
		editorSummary: "Plantation forest is a subset of planted forest in FAO reporting.",
		population: "Planted and plantation forest categories in the FAO assessment.",
		scope: "Separate forest origin from the narrower plantation classification.",
		uncertainty: "Agency definitions differ, particularly for mixed, irregular or restoration stands.",
		sources: [
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories."),
			reference("Definitions Related to Planted Forests", "Food and Agriculture Organization", "https://www.fao.org/4/ae347e/ae347e02.htm", "Traces the distinctions among tree planting, land use and classifications of planted forests.")
		]
	}),
	forestEntry({
		slug: "how-can-forest-inventories-estimate-tree-totals-without-counting-every-tree",
		title: "How can forest inventories estimate tree totals without counting every tree?",
		bottomLine: "An inventory samples plots selected to represent a larger area. Crews measure the trees that meet the rules on each plot, and survey estimators expand those observations to the larger area. Returning to plots also helps measure change. Estimates for small places or uncommon tree types may have much more uncertainty.",
		stableCore: ["Plot observations are combined using a statistical sampling design.", "Sampling uncertainty depends on how many relevant plots support the estimate."],
		openQuestions: ["Does the estimate apply to a large region or a small subset?", "What uncertainty is reported for that group of trees or land?"],
		whatWouldChangeMinds: ["Check the number of plots, sample design and standard error for the estimate."],
		misconceptions: ["A regional estimate is not a tree-by-tree map or a substitute for a local inventory."],
		editorSummary: "Plot observations are combined using a statistical sampling design.",
		population: "Forest Inventory and Analysis plot-based estimates.",
		scope: "How representative field plots support broader estimates.",
		uncertainty: "Plot density and access can limit detail for rare conditions and small areas.",
		sources: [
			reference("Forest Inventory and Analysis Data Collection", "U.S. Forest Service", "https://research.fs.usda.gov/pnw/centers/datacollection", "Explains plot sampling, field measurements and repeated visits."),
			reference("The Forest Inventory and Analysis Sampling Frame", "U.S. Forest Service", "https://research.fs.usda.gov/treesearch/20376", "Defines sampled populations and explains when local estimates need broader sample support.")
		]
	}),
	forestEntry({
		slug: "why-do-foresters-measure-tree-diameter-at-breast-height",
		title: "Why do foresters measure tree diameter at breast height?",
		bottomLine: "Tree trunks taper and can flare near the ground, so measurements at different heights are not directly comparable. U.S. field protocols usually use a point 4.5 feet above ground for diameter at breast height. They give special instructions for cases such as forks, deformities or slope so later measurements can use a consistent point.",
		stableCore: ["A standard height makes trunk diameters more comparable.", "Unusual stems and terrain need consistent exceptions rather than an arbitrary measuring spot."],
		openQuestions: ["Is the trunk forked or swollen near the standard height?", "Does the inventory use diameter at breast height or a different reference point?"],
		whatWouldChangeMinds: ["Compare repeated measurements at the same marked location on the trunk."],
		misconceptions: ["Breast height is a measurement convention, not the height of the individual observer."],
		editorSummary: "A standard height makes trunk diameters more comparable.",
		population: "U.S. forest field measurements of standing trees.",
		scope: "Explain why a fixed reference height is used.",
		uncertainty: "Protocols vary outside the U.S. and for some species or stem forms.",
		sources: [
			reference("National Core Field Guide for the Nationwide Forest Inventory", "U.S. Forest Service", "https://research.fs.usda.gov/understory/nationwide-forest-inventory-field-guide", "Provides consistent field protocols for tree diameter and live and dead trees."),
			reference("Sampling and Measuring Timber", "University of Minnesota Extension", "https://extension.umn.edu/natural-resources/forestry-and-wildlife/forestry/managing-woodlands/sampling-and-measuring-timber", "Explains standard trunk diameter measurements and their role in a timber inventory.")
		]
	}),
	forestEntry({
		slug: "can-a-forest-with-fewer-trees-have-more-basal-area",
		title: "Can a forest with fewer trees have more basal area?",
		bottomLine: "Yes. Basal area adds up trunk cross-sections at breast height within a unit of land. A trunk twice as wide has about four times the cross-sectional area, so a smaller number of big trees can have more basal area than many small ones.",
		stableCore: ["Basal area is based on area of stems, not the number of stems.", "A tree's contribution grows with the square of its diameter in the usual circular approximation."],
		openQuestions: ["Are the same land area and minimum tree size used?", "Can large-stem and small-stem size classes be separated?"],
		whatWouldChangeMinds: ["Calculate stem cross-sections from diameters before comparing areas per acre."],
		misconceptions: ["Basal area is not the canopy area viewed from above."],
		editorSummary: "Basal area is based on area of stems, not the number of stems.",
		population: "Forest measurements of trunk area per unit of land.",
		scope: "Separate tree density by stem count from density by basal area.",
		uncertainty: "Stem shape and inclusion thresholds affect measured area.",
		sources: [
			reference("Forest Stewardship: Terminology", "Penn State Extension", "https://extension.psu.edu/forest-stewardship-terminology", "Defines basal area and diameter at breast height."),
			reference("Wildlife Judging Manual: Glossary", "University of Georgia Extension", "https://extension.uga.edu/content/dam/extension-county-offices/fayette-county/4h/competitions/wildlife-judging-materials/FayetteWildlifeJudgingManual.pdf#page=91", "Defines basal area per acre as summed trunk cross-sectional area.")
		]
	}),
	forestEntry({
		slug: "is-growing-stock-volume-the-same-as-total-forest-biomass",
		title: "Is growing stock volume the same as total forest biomass?",
		bottomLine: "No. Growing stock is wood volume for specified living tree stems. Forest biomass is usually reported as dry mass and can include branches and roots, depending on the table. Equal stem volumes can represent different dry masses because wood density differs. You need the component definitions and conversion factors to compare them.",
		stableCore: ["Growing stock volume and biomass use different physical units.", "Biomass can include more parts of the tree than the counted stem volume."],
		openQuestions: ["Which stem sizes and tree parts are included in each figure?", "Were density and branch or root expansion factors applied?"],
		whatWouldChangeMinds: ["Check component boundaries and conversions before comparing the series."],
		misconceptions: ["A cubic meter of growing stock is not a fixed amount of total biomass for all species."],
		editorSummary: "Growing stock volume and biomass use different physical units.",
		population: "Forest volume and biomass inventories.",
		scope: "Distinguish wood volume from dry mass.",
		uncertainty: "Growing-stock and biomass definitions differ among inventory systems.",
		sources: [
			reference("Global Forest Resources Assessment 2025: Terms and Definitions", "Food and Agriculture Organization", "https://fra-data.fao.org/definitions/fra/2025/en/tad", "Defines forest land, regeneration, forest origin, growing stock and forest change categories."),
			reference("2006 IPCC Guidelines for National Greenhouse Gas Inventories: Forest Land", "Intergovernmental Panel on Climate Change", "https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/4_Volume4/V4_04_Ch4_Forest_Land.pdf", "Defines carbon pools, biomass estimation and methods for tracking stock changes, gains and losses.")
		]
	}),
	forestEntry({
		slug: "is-a-forest-that-stores-a-lot-of-carbon-always-a-large-carbon-sink",
		title: "Is a forest that stores a lot of carbon always a large carbon sink?",
		bottomLine: "No. A carbon stock tells you how much is stored. A sink tells you how much carbon is taken up on balance over a period. A forest can hold a large stock while adding little that year, or lose stock after a disturbance. A smaller stock can be growing more quickly.",
		stableCore: ["Stored carbon is a quantity; a net change is measured across a period.", "Sink estimates depend on the pools and boundaries included."],
		openQuestions: ["Are the same land area and carbon pools included at both dates?", "Does the estimate include harvested products or only carbon on the forest site?"],
		whatWouldChangeMinds: ["Compare consistently defined carbon stocks over time or check the measured gains and losses."],
		misconceptions: ["A single large stock estimate does not establish the size of an annual sink."],
		editorSummary: "Stored carbon is a quantity; a net change is measured across a period.",
		population: "Forest carbon accounting across specified pools and years.",
		scope: "Distinguish standing carbon stock from net uptake.",
		uncertainty: "Transfers, fires and decay can change the balance, and results depend on the time window.",
		sources: [
			reference("2006 IPCC Guidelines for National Greenhouse Gas Inventories: Forest Land", "Intergovernmental Panel on Climate Change", "https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/4_Volume4/V4_04_Ch4_Forest_Land.pdf", "Defines carbon pools, biomass estimation and methods for tracking stock changes, gains and losses."),
			reference("Greenhouse Gas Inventory Guidelines: Frequently Asked Questions", "Intergovernmental Panel on Climate Change", "https://www.ipcc-nggip.iges.or.jp/faq/faq", "Discusses gain-loss estimation, land-use boundaries and carbon storage in wood products.")
		]
	}),
	forestEntry({
		slug: "does-carbon-leave-the-forest-inventory-as-soon-as-a-tree-dies",
		title: "Does forest carbon disappear from the inventory as soon as a tree dies?",
		bottomLine: "No. A dead tree can remain standing or fall, and some of its carbon remains in dead wood. A forest carbon inventory can move that carbon out of the living-tree category and into a dead-wood category. It then tracks losses as the material decomposes or burns, along with other transfers or removals.",
		stableCore: ["Live biomass and dead wood are separate accounting pools.", "A transfer from one pool to another does not automatically mean an immediate atmospheric emission."],
		openQuestions: ["Was the dead wood left on site, removed or burned?", "Does the inventory track both standing and downed dead material?"],
		whatWouldChangeMinds: ["Compare the stock changes in live and dead wood after the disturbance."],
		misconceptions: ["Tree mortality does not imply that all wood carbon entered the atmosphere on the day the tree died."],
		editorSummary: "Live biomass and dead wood are separate accounting pools.",
		population: "Forest carbon stock accounting for tree mortality.",
		scope: "Separate pool transfers and emissions after tree death.",
		uncertainty: "Decomposition rate, disturbance type, and inventory boundaries affect the accounting.",
		sources: [
			reference("2006 IPCC Guidelines for National Greenhouse Gas Inventories: Forest Land", "Intergovernmental Panel on Climate Change", "https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/4_Volume4/V4_04_Ch4_Forest_Land.pdf", "Defines carbon pools, biomass estimation and methods for tracking stock changes, gains and losses."),
			reference("National Core Field Guide for the Nationwide Forest Inventory", "U.S. Forest Service", "https://research.fs.usda.gov/understory/nationwide-forest-inventory-field-guide", "Provides consistent field protocols for tree diameter and live and dead trees.")
		]
	})
];
