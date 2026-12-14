import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:31:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function wasteEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "climate-and-environment",
		searchDatabases: ["EPA, Eurostat, UN and Food Loss and Waste Protocol waste measurement references"],
		excludedEvidence: ["Exclude household disposal instructions and comparisons that do not match waste streams, units or destinations."]
	}, checkedAt);
}

export const wasteStatisticsClaims = [
	wasteEntry({
		slug: "is-the-amount-of-municipal-waste-generated-the-amount-sent-to-landfill",
		title: "Is the amount of municipal waste generated the amount sent to landfill?",
		bottomLine: "No. Generation counts materials as they enter the waste management system, before they are assigned to routes such as recycling, composting, combustion or landfill. Landfill tonnage is one destination. Generation can rise while landfilling falls if enough material goes to other routes.",
		stableCore: ["Generation is measured before the management route is assigned.", "Landfill tonnage counts material managed at one destination."],
		openQuestions: ["Are both totals for the same waste stream and period?", "Are non-landfill destinations included in the generation measure?"],
		whatWouldChangeMinds: ["Compare generation with the reported quantities going to each route."],
		misconceptions: ["A drop in landfilling does not by itself show that less waste was generated."],
		editorSummary: "Generation is measured before the management route is assigned.",
		population: "Municipal solid waste statistics by generation and management route.",
		scope: "Distinguish source quantities from one disposal destination.",
		uncertainty: "The totals can differ because of storage, shipping and reporting boundaries.",
		sources: [
			reference("Guide to the Facts and Figures Report about Materials, Waste and Recycling", "U.S. Environmental Protection Agency", "https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/guide-facts-and-figures-report-about", "Defines generation, treatment and the scope of the national municipal solid waste series."),
			reference("Municipal Waste Statistics", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Municipal_waste_statistics", "Presents generation and treatment totals by weight and explains why totals may differ.")
		]
	}),
	wasteEntry({
		slug: "does-us-municipal-solid-waste-include-every-kind-of-trash",
		title: "Does U.S. municipal solid waste include every kind of trash?",
		bottomLine: "No. EPA's municipal solid waste series covers common discards from homes, businesses and institutions, such as packaging, food and yard material. It does not include every kind of waste: construction and demolition debris is one separately tracked stream. A national municipal total should not be read as the total weight of all U.S. discards.",
		stableCore: ["Municipal waste reaches beyond household bins.", "Some large streams are outside the EPA municipal solid waste series."],
		openQuestions: ["Does the published figure refer to municipal or all waste?", "Does the local definition match the national series?"],
		whatWouldChangeMinds: ["Check the included and excluded sources before adding totals from separate reports."],
		misconceptions: ["Municipal solid waste is not limited to what city crews collect from homes."],
		editorSummary: "Municipal waste reaches beyond household bins.",
		population: "EPA national municipal solid waste reporting.",
		scope: "Explain the scope of the U.S. MSW series.",
		uncertainty: "A local reporting program may define the waste stream differently.",
		sources: [
			reference("Guide to the Facts and Figures Report about Materials, Waste and Recycling", "U.S. Environmental Protection Agency", "https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/guide-facts-and-figures-report-about", "Defines generation, treatment and the scope of the national municipal solid waste series."),
			reference("Sustainable Management of Construction and Demolition Materials", "U.S. Environmental Protection Agency", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "Defines the C&D stream and summarizes the national estimates by activity.")
		]
	}),
	wasteEntry({
		slug: "can-municipal-waste-per-person-fall-while-total-waste-rises",
		title: "Can municipal waste per person fall while total waste rises?",
		bottomLine: "Yes. If the total waste produced rises more slowly than the population, waste per person is lower. For example, 1,000 tonnes for 1,000 people is one tonne per person; 1,080 tonnes for 1,200 people is 0.9 tonnes per person, even though the total is higher.",
		stableCore: ["Per-person waste divides a total by a population count.", "A growing denominator can outweigh the rise in the numerator."],
		openQuestions: ["Does the population refer to residents or a service-area estimate?", "Is the series for all municipal waste or only disposal?"],
		whatWouldChangeMinds: ["Check total weight and population for the same geographic boundary and period."],
		misconceptions: ["Lower waste per person does not establish a lower collection burden in tonnes."],
		editorSummary: "Per-person waste divides a total by a population count.",
		population: "Population-normalized municipal waste generation measures.",
		scope: "Distinguish a rate from changes in the absolute total.",
		uncertainty: "Business waste, visitors and boundary changes can affect what per-resident numbers represent.",
		sources: [
			reference("Municipal Waste Statistics", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Municipal_waste_statistics", "Presents generation and treatment totals by weight and explains why totals may differ."),
			reference("Waste: Information on Data", "Eurostat", "https://ec.europa.eu/eurostat/web/waste/information-data", "Defines the tonnage and per-inhabitant reporting units for waste statistics.")
		]
	}),
	wasteEntry({
		slug: "does-a-full-bin-of-one-material-weigh-the-same-as-a-full-bin-of-another",
		title: "Does a full bin of one waste material weigh the same as a full bin of another?",
		bottomLine: "No. A bin measures volume, while waste statistics often use weight. A bin of loose film can occupy as much space as a bin of bottles and weigh much less. Even the same material can have a different weight for the same volume when it is compacted or wet.",
		stableCore: ["Volume and mass describe different properties of a waste stream.", "Conversion factors depend on the material and its condition."],
		openQuestions: ["Was the material weighed or estimated from its volume?", "Was it loose, wet or compacted when measured?"],
		whatWouldChangeMinds: ["Weigh a representative sample at the same volume and condition before converting totals."],
		misconceptions: ["The largest share by bin volume need not be the largest share by weight."],
		editorSummary: "Volume and mass describe different properties of a waste stream.",
		population: "Waste composition surveys and estimates made from container loads.",
		scope: "Explain when bulk weight and volume comparisons diverge.",
		uncertainty: "Mixed loads may not have a stable conversion factor.",
		sources: [
			reference("Volume-to-Weight Conversion Factors for Solid Waste", "U.S. Environmental Protection Agency", "https://www.epa.gov/smm/volume-weight-conversion-factors-solid-waste", "Provides distinct conversion factors for different materials and forms of collection."),
			reference("Waste: Information on Data", "Eurostat", "https://ec.europa.eu/eurostat/web/waste/information-data", "Defines the tonnage and per-inhabitant reporting units for waste statistics.")
		]
	}),
	wasteEntry({
		slug: "is-a-landfill-diversion-rate-the-same-as-a-recycling-rate",
		title: "Is a landfill diversion rate the same as a recycling rate?",
		bottomLine: "Not necessarily. A diversion measure can count more than material recycling. In some systems it includes composting or other routes that avoid landfill, and recovery can be defined to include energy recovery. A recycling measure has its own rules for which processes count. Compare the included routes before comparing percentages.",
		stableCore: ["Diversion and recycling can use different numerators.", "Programs can differ in how they classify composting, digestion and energy recovery."],
		openQuestions: ["What routes are credited in each rate?", "Is the denominator all waste generated, or only material collected for treatment?"],
		whatWouldChangeMinds: ["Recalculate using matching treatment routes and the same denominator."],
		misconceptions: ["Everything kept out of a landfill is not necessarily made into new material."],
		editorSummary: "Diversion and recycling can use different numerators.",
		population: "Municipal waste management and diversion reports.",
		scope: "Distinguish recycling from other landfill alternatives.",
		uncertainty: "Terms vary across programs, so a bare percentage is insufficient.",
		sources: [
			reference("Statewide Diversion and Per Capita Disposal Rate Statistics", "CalRecycle", "https://calrecycle.ca.gov/lgcentral/goalmeasure/disposalrate/", "Explains the distinction between disposal-based measures and reported diversion."),
			reference("Municipal Waste by Waste Management Operations: Metadata", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/env_wasmun_esms.htm", "Defines management operations and distinguishes recycling, recovery and landfilling.")
		]
	}),
	wasteEntry({
		slug: "does-every-tonne-collected-for-recycling-get-recycled",
		title: "Does every tonne collected for recycling get recycled?",
		bottomLine: "No. The incoming load can contain materials the facility cannot use. Sorting can also lose some wanted material, and further processing can remove more. The amount collected in a recycling stream is therefore different from the amount that qualifies as recycled under the reporting rules.",
		stableCore: ["Gross collection is measured before sorting and processing.", "A material can be lost or rejected between collection and recycled output."],
		openQuestions: ["At what point in the process is the published tonnage measured?", "Do the data track both rejects and usable material shipped onward?"],
		whatWouldChangeMinds: ["Compare incoming weight with the amounts reaching the defined recycling point and other destinations."],
		misconceptions: ["Putting an item into a recycling collection stream does not prove it became recycled output."],
		editorSummary: "Gross collection is measured before sorting and processing.",
		population: "Mixed recycling collection and processing records.",
		scope: "Distinguish incoming material from measured recycling outcomes.",
		uncertainty: "Reporting systems differ in the point at which they count material as recycled.",
		sources: [
			reference("Recycling Basics and Benefits", "U.S. Environmental Protection Agency", "https://www.epa.gov/recycle/recycling-basics-and-benefits", "Separates collection, sorting, processing and product manufacture and defines recycled-content claims."),
			reference("California Carpet Stewardship Program Annual Report: Definitions", "CalRecycle", "https://www2.calrecycle.ca.gov/Docs/Web/122481#page=108", "Distinguishes gross collection from recycled output in a program-specific recycling rate.")
		]
	}),
	wasteEntry({
		slug: "are-recyclable-and-made-with-recycled-content-the-same-claim",
		title: "Are recyclable and made with recycled content the same claim?",
		bottomLine: "No. Recycled content describes what went into the new product. Recyclable describes what could happen to the product after use, subject to collection and processing options. A box can contain recycled fibers even if a coating makes the finished box unsuitable for a particular local program.",
		stableCore: ["Recycled content concerns material inputs to manufacturing.", "Recyclability concerns a possible end-of-use route."],
		openQuestions: ["Does the claim apply to the whole item or just its packaging?", "Which end-of-use options exist in the place where it is discarded?"],
		whatWouldChangeMinds: ["Check both the stated content and the local acceptance rules for the complete product."],
		misconceptions: ["A recycled-content claim does not guarantee acceptance in a particular recycling bin."],
		editorSummary: "Recycled content concerns material inputs to manufacturing.",
		population: "Recycling terminology for products and packaging.",
		scope: "Separate input origin from potential future recovery.",
		uncertainty: "Recycled content may be pre-consumer or post-consumer; recyclability can vary locally.",
		sources: [
			reference("Recycling Basics and Benefits", "U.S. Environmental Protection Agency", "https://www.epa.gov/recycle/recycling-basics-and-benefits", "Separates collection, sorting, processing and product manufacture and defines recycled-content claims."),
			reference("Reduce, Reuse, Recycle, Buy Recycled", "U.S. Environmental Protection Agency", "https://archive.epa.gov/region09/waste/archive/web/html/reduce.html", "Explains differences among reuse, recycling and manufacturing with recovered content.")
		]
	}),
	wasteEntry({
		slug: "does-waste-treated-in-a-country-all-come-from-that-country",
		title: "Does waste treated in a country all come from that country?",
		bottomLine: "No. A facility can treat imported waste, while some waste generated domestically is exported for treatment. A table based on treatment location therefore answers a different question from one following waste generated in the country. Some indicators adjust for those flows.",
		stableCore: ["Waste generation has an origin; treatment has a destination.", "Import and export adjustments can link treatment figures to domestic generation."],
		openQuestions: ["Does the series follow origin or location of the facility?", "Can the treatment method of exported material be verified?"],
		whatWouldChangeMinds: ["Compare the published treatment total with border flows and the indicator's adjustment method."],
		misconceptions: ["Treatment within a border is not automatically treatment of waste produced within that border."],
		editorSummary: "Waste generation has an origin; treatment has a destination.",
		population: "National waste generation and treatment statistics in the Eurostat framework.",
		scope: "Distinguish treatment location from where material was discarded.",
		uncertainty: "Time lags, storage and incomplete destination data can affect reconciliation.",
		sources: [
			reference("Waste Management Indicators", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Waste_management_indicators", "Explains the adjustments needed to compare treatment with domestically generated waste."),
			reference("Municipal Waste by Waste Management Operations: Metadata", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/env_wasmun_esms.htm", "Defines management operations and distinguishes recycling, recovery and landfilling.")
		]
	}),
	wasteEntry({
		slug: "is-construction-and-demolition-debris-mostly-leftovers-from-building-new-structures",
		title: "Is construction and demolition debris mostly leftovers from new construction?",
		bottomLine: "Not in EPA's national estimate for 2018. Most of the weight came from demolition, rather than waste from building. Removing existing concrete or pavement can produce a large mass in one project. The category also includes work on roads, bridges and other structures, not just buildings.",
		stableCore: ["Construction and demolition debris includes materials from existing as well as new structures.", "Waste totals by weight can be dominated by dense materials such as concrete."],
		openQuestions: ["Does the estimate cover both buildings and infrastructure?", "Which year and method did the report use?"],
		whatWouldChangeMinds: ["Compare the construction and demolition columns in the source table."],
		misconceptions: ["Total debris is not a measure of how much material new builders wasted."],
		editorSummary: "Construction and demolition debris includes materials from existing as well as new structures.",
		population: "U.S. construction and demolition debris in EPA's 2018 estimates.",
		scope: "Distinguish demolition and construction contributions to the total.",
		uncertainty: "Local projects and more recent national periods can have a different mix.",
		sources: [
			reference("Sustainable Management of Construction and Demolition Materials", "U.S. Environmental Protection Agency", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "Defines the C&D stream and summarizes the national estimates by activity."),
			reference("Advancing Sustainable Materials Management: 2018 Fact Sheet", "U.S. Environmental Protection Agency", "https://www.epa.gov/sites/default/files/2020-11/documents/2018_ff_fact_sheet.pdf", "Separates C&D from MSW and shows which activities contributed to 2018 debris generation.")
		]
	}),
	wasteEntry({
		slug: "does-the-un-food-loss-index-include-what-households-throw-away",
		title: "Does the UN Food Loss Index include what households throw away?",
		bottomLine: "No. In the UN's Sustainable Development Goal reporting, the Food Loss Index covers losses before retail. Household discards are studied through the separate Food Waste Index, which also covers retail and food service. The two headline indicators have different coverage, so they are not interchangeable.",
		stableCore: ["The statistical boundary separates food loss before retail from food waste at and after retail.", "The indicators use different data and reporting conventions."],
		openQuestions: ["Does the report name the Food Loss Index or the Food Waste Index?", "What stage and denominator does the reported number cover?"],
		whatWouldChangeMinds: ["Check the stage definitions before comparing food loss and food waste headline figures."],
		misconceptions: ["A household kitchen discard is not counted in the UN's pre-retail Food Loss Index."],
		editorSummary: "The statistical boundary separates food loss before retail from food waste at and after retail.",
		population: "UN indicators for food loss and waste.",
		scope: "Clarify the reporting boundary across the food supply chain.",
		uncertainty: "Other studies can define loss and waste differently.",
		sources: [
			reference("Global Food Losses: SDG Indicator 12.3.1", "Food and Agriculture Organization", "https://www.fao.org/sustainable-development-goals-data-portal/data/indicators/1231-global-food-losses/en", "Distinguishes the Food Loss Index from the indicator for retail and consumption waste."),
			reference("Food Waste Index", "United Nations Environment Programme", "https://sdgs.unep.org/article/2a5-food-waste-index", "Defines the index's stages, with food and associated inedible parts in scope.")
		]
	}),
	wasteEntry({
		slug: "do-household-food-waste-totals-always-exclude-peels-and-bones",
		title: "Do household food waste totals always exclude peels and bones?",
		bottomLine: "No. UNEP's Food Waste Index includes food and associated inedible parts. Some studies count only the edible portion or report the two amounts separately. A household total that includes peels and bones therefore should not be read as the weight of edible food that nobody ate.",
		stableCore: ["Food waste measures can include inedible parts along with edible food.", "Comparisons need a shared definition of which material is in scope."],
		openQuestions: ["Does the study separate edible and inedible parts?", "How did it decide whether a part was edible in the population studied?"],
		whatWouldChangeMinds: ["Compare the same material categories before comparing waste amounts."],
		misconceptions: ["The full reported weight is not always a direct estimate of preventable edible waste."],
		editorSummary: "Food waste measures can include inedible parts along with edible food.",
		population: "Household and food-service waste statistics using different material boundaries.",
		scope: "Interpret inclusion of inedible parts, not individual food safety.",
		uncertainty: "Food customs and classification methods can change what is labeled inedible.",
		sources: [
			reference("Food Waste Index", "United Nations Environment Programme", "https://sdgs.unep.org/article/2a5-food-waste-index", "Defines the index's stages, with food and associated inedible parts in scope."),
			reference("Food Loss and Waste Accounting and Reporting Standard: Inventory Scope", "Food Loss and Waste Protocol", "https://flwprotocol.org/wp-content/uploads/2017/05/FLW_Standard_final_2016.pdf#page=43", "Explains why inventories should specify whether food, inedible parts or both are included.")
		]
	}),
	wasteEntry({
		slug: "is-donated-food-counted-as-food-waste-in-an-inventory",
		title: "Is donated food counted as food waste in an inventory?",
		bottomLine: "Food donated for people to eat is reported separately under the Food Loss and Waste Standard. It stays in the human food supply instead of being removed from it. The amount handed over for donation also does not show how much people ultimately ate; food later discarded can become waste at that later stage.",
		stableCore: ["Food rescue is measured separately from food removed from the human supply chain.", "Quantity donated and quantity consumed are separate outcomes."],
		openQuestions: ["Does the reporting system separate donation from disposal?", "Is the reported weight measured at handover or after distribution?"],
		whatWouldChangeMinds: ["Check the inventory boundary and follow disposition records when making consumption claims."],
		misconceptions: ["Weight donated is not automatically weight eaten or weight discarded."],
		editorSummary: "Food rescue is measured separately from food removed from the human supply chain.",
		population: "Food redistribution and Food Loss and Waste Standard inventories.",
		scope: "Distinguish redistribution from actual waste at a later stage.",
		uncertainty: "Some local dashboards use diversion categories that do not match inventory rules.",
		sources: [
			reference("Food Loss and Waste Standard Frequently Asked Questions", "Food Loss and Waste Protocol", "https://flwprotocol.org/flw-standard/faqs/", "Explains why redistribution for human consumption is outside a food loss and waste inventory."),
			reference("Quantifying and Reporting the Weight of Food Rescued", "Food Loss and Waste Protocol", "https://flwprotocol.org/wp-content/uploads/2017/05/FLW_Standard_final_2016.pdf#page=138", "Provides a separate accounting framework for rescued food.")
		]
	}),
	wasteEntry({
		slug: "does-a-modeled-recycling-savings-number-apply-to-every-tonne-of-waste",
		title: "Does a modeled recycling savings number apply to every tonne of waste?",
		bottomLine: "No. A model such as EPA's Waste Reduction Model compares specific material and management scenarios. Estimated savings from recycling aluminum instead of landfilling it do not automatically apply to a mixed load or a different baseline. The result is a modeled difference under stated assumptions, not a measurement at every facility.",
		stableCore: ["Modeled savings depend on the material and on both compared scenarios.", "The results are comparative rather than site-specific emissions measurements."],
		openQuestions: ["What is the baseline route and what is the alternative route?", "Do the material mix and units match the published factor?"],
		whatWouldChangeMinds: ["Recalculate using the corresponding materials, routes and assumptions before reusing a savings figure."],
		misconceptions: ["A single factor is not a fixed environmental benefit for every collected tonne."],
		editorSummary: "Modeled savings depend on the material and on both compared scenarios.",
		population: "EPA WARM comparisons of waste management routes.",
		scope: "Interpret modeled differences without treating them as direct measurements.",
		uncertainty: "Regional processes, energy systems and recovery outcomes can change realized impacts.",
		sources: [
			reference("Basic Information about the Waste Reduction Model", "U.S. Environmental Protection Agency", "https://www.epa.gov/waste-reduction-model/basic-information-about-waste-reduction-model", "Explains how baseline and alternative waste scenarios are compared using material-specific factors."),
			reference("WARM Documentation: Management Practices", "U.S. Environmental Protection Agency", "https://www.epa.gov/system/files/documents/2024-01/warm_management_practices_v16_dec.pdf", "Documents the modeling assumptions and factors behind different management routes.")
		]
	})
];
