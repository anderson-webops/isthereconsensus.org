import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:55:43.000Z";
const topicSlug = "energy-and-infrastructure";

export const woodMaterialsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-wood-have-a-moisture-content-above-100-percent",
		title: "Can wood have a moisture content above 100 percent?",
		bottomLine: "Yes. Wood moisture content is usually measured against the weight of the dry wood. A piece containing 120 grams of water and 100 grams of dry wood has 120% moisture content on that basis. Water still makes up only about 55% of the piece’s total wet weight.",
		stableCore: [
			"The two percentages use different denominators.",
			"Freshly cut wood can hold water weighing more than the dry wood itself."
		],
		openQuestions: [
			"Is the moisture content reported on a dry or wet basis?",
			"How was the dry weight established?"
		],
		whatWouldChangeMinds: ["Check the reporting basis before comparing percentages or calculating water mass."],
		misconceptions: ["A dry-basis reading above 100% does not mean more than all of the sample is water."],
		editorSummary: "Wood moisture content can exceed 100% when water is compared with dry wood weight.",
		population: "Wood samples reported using dry-basis moisture content.",
		scope: "Explain why dry-basis and wet-basis percentages differ.",
		excludedEvidence: ["Exclude assuming a meter accurately reads every high moisture level."],
		uncertainty: "Different measurement methods have different useful ranges.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Wood and Moisture Relationships", "Oregon State University Extension Service", undefined, "https://extension.oregonstate.edu/catalog/pub/em8600", "", "Defines dry-basis moisture and explains why it can exceed 100%.", "technical_reference", "supports", checkedAt),
			researchSource("Wood and Moisture", "Purdue University Extension", undefined, "https://extension.purdue.edu/extmedia/FNR/FNR-37.html", "", "Gives examples of green-wood moisture content greater than dry-wood mass.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-green-wood-shrink-at-the-same-rate-throughout-drying",
		title: "Does green wood shrink at the same rate throughout drying?",
		bottomLine: "No. Water can drain from spaces inside very wet wood with little shrinkage. Most shrinkage begins as water leaves the cell walls. Different parts of a board can reach that stage at different times, so the change is not perfectly uniform.",
		stableCore: [
			"The fiber saturation concept separates water held in walls from free water in cell spaces.",
			"The surface may begin shrinking while the inner wood remains wetter."
		],
		openQuestions: [
			"Is the measurement an average through the board or an assessment at a specific depth?",
			"Has cell-wall moisture started falling in the part being measured?"
		],
		whatWouldChangeMinds: ["Compare moisture and dimensions as drying progresses rather than extrapolating a constant shrinkage rate."],
		misconceptions: ["Removing a given mass of water does not always change dimensions by the same amount."],
		editorSummary: "Loss of bound water drives most ordinary drying shrinkage.",
		population: "Solid wood moving from a green condition toward normal service moisture.",
		scope: "Distinguish free-water loss from cell-wall drying.",
		excludedEvidence: ["Exclude applying one universal saturation number to every board."],
		uncertainty: "Species and moisture gradients affect when local shrinkage begins.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Wood and Moisture Relationships", "Oregon State University Extension Service", undefined, "https://extension.oregonstate.edu/catalog/pub/em8600", "", "Explains free water, bound water and fiber saturation.", "technical_reference", "supports", checkedAt),
			researchSource("Dimensional Changes in Wood", "Oklahoma State University Extension", undefined, "https://extension.okstate.edu/fact-sheets/dimensional-changes-in-wood", "", "Describes the moisture conditions under which wood dimensions change.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-board-shrink-equally-in-every-direction",
		title: "Does a board shrink equally in every direction?",
		bottomLine: "No. Ordinary wood shrinks much less along the grain than across it. Across the grain, it usually shrinks more along the growth rings than across them. The way a board is cut through those rings can therefore affect whether it cups as it dries.",
		stableCore: [
			"The two cross-grain directions are commonly called tangential and radial.",
			"Boards of the same species can move differently depending on their grain and how they were sawn."
		],
		openQuestions: [
			"Which direction is being measured relative to the grain and growth rings?",
			"Is the board cut in a way that makes the two directions matter across its width?"
		],
		whatWouldChangeMinds: ["Check the board orientation and species before estimating dimensional change."],
		misconceptions: ["Grain-dependent movement is not identical in all directions."],
		editorSummary: "Wood usually moves most around the growth rings and least along its length.",
		population: "Normal solid wood undergoing moisture changes.",
		scope: "Distinguish longitudinal, radial and tangential movement.",
		excludedEvidence: ["Exclude predicting the final shape of a particular board from grain direction alone."],
		uncertainty: "Species, grain deviation and drying conditions affect movement.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Physical and Mechanical Properties of Clear Wood", "USDA Forest Products Laboratory", undefined, "https://www.fpl.fs.usda.gov/documnts/pdf2007/fpl_2007_green003.pdf", "", "Describes differences between tangential, radial and lengthwise shrinkage.", "technical_reference", "supports", checkedAt),
			researchSource("Dimensional Changes in Wood", "Oklahoma State University Extension", undefined, "https://extension.okstate.edu/fact-sheets/dimensional-changes-in-wood", "", "Shows how shrinkage directions and sawing patterns affect dimensions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-kiln-dried-wood-stop-swelling-and-shrinking",
		title: "Does kiln-dried wood stop swelling and shrinking?",
		bottomLine: "No. Kiln drying brings wood to a target moisture content. Later, wood can take up moisture in more humid air and lose it in drier air. That can change its dimensions even if it was dry when it left the kiln.",
		stableCore: [
			"Wood tends toward a moisture content associated with the surrounding temperature and humidity.",
			"A finish can slow moisture exchange without necessarily stopping it."
		],
		openQuestions: [
			"How do the conditions in use compare with the storage or drying conditions?",
			"Which dimensions are across the grain and most sensitive to moisture change?"
		],
		whatWouldChangeMinds: ["Compare the moisture content at use with the prior condition and account for grain direction."],
		misconceptions: ["Kiln dried does not mean permanently fixed at one moisture content."],
		editorSummary: "Dried wood can still move as the humidity around it changes.",
		population: "Kiln-dried solid wood in ordinary service environments.",
		scope: "Explain seasonal movement after drying.",
		excludedEvidence: ["Exclude prescribing a target for a particular installation."],
		uncertainty: "Rate and amount depend on finishes, thickness, grain and environment.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Wood Handbook: Drying and Control of Moisture Content", "USDA Forest Products Laboratory", 2021, "https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr282/chapter_13_fpl_gtr282.pdf", "", "Explains dimensional changes in already dried lumber with changes in relative humidity.", "technical_reference", "supports", checkedAt),
			researchSource("Wood and Moisture Relationships", "Oregon State University Extension Service", undefined, "https://extension.oregonstate.edu/catalog/pub/em8600", "", "Describes moisture exchange and swelling in wood after drying.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-wood-moisture-meters-disagree-about-the-same-board",
		title: "Can wood moisture meters disagree about the same board?",
		bottomLine: "Yes. A pin meter estimates moisture from electrical resistance between its probes. A pinless meter senses an electrical property of a volume near the surface. They can respond to different depths, species settings and moisture gradients even on the same board.",
		stableCore: [
			"A reading from a surface zone is not necessarily representative of a wetter core.",
			"Factors such as density and temperature can affect the relationship between a meter reading and actual water content."
		],
		openQuestions: [
			"Do the instruments use the right settings for the wood and temperature?",
			"Do they sample the same depth and location?"
		],
		whatWouldChangeMinds: ["Compare matched readings with a suitable reference measurement when accuracy matters."],
		misconceptions: ["Two meters do not have to agree when they sense different parts of a board."],
		editorSummary: "Interpret a moisture reading with the meter type, calibration and measurement depth.",
		population: "Handheld moisture estimates in solid wood.",
		scope: "Explain why pin and pinless readings can differ.",
		excludedEvidence: ["Exclude treating one reading as a complete condition assessment."],
		uncertainty: "Calibration, species, depth and moisture distribution affect accuracy.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Wood and Moisture Relationships", "Oregon State University Extension Service", undefined, "https://extension.oregonstate.edu/catalog/pub/em8600", "", "Discusses resistance and dielectric meters and factors that affect readings.", "technical_reference", "supports", checkedAt),
			researchSource("Wood Handbook: Drying and Control of Moisture Content", "USDA Forest Products Laboratory", 2021, "https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr282/chapter_13_fpl_gtr282.pdf", "", "Describes electrical moisture measurement and its use alongside direct weighing methods.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-hardwood-always-mean-wood-that-is-harder-than-softwood",
		title: "Does hardwood always mean wood that is harder than softwood?",
		bottomLine: "No. Hardwood and softwood name groups of trees, not two grades of hardness. Hardwood comes from flowering plants, while the commercial softwoods mainly come from conifers. Individual species can depart from the pattern suggested by the names.",
		stableCore: [
			"Hardness is a material property that can be measured separately from tree classification.",
			"Hardness is not the same as stiffness, strength or resistance to decay."
		],
		openQuestions: [
			"Which species are being compared?",
			"Which physical property matters for the comparison?"
		],
		whatWouldChangeMinds: ["Use measurements for the relevant species and property rather than the hardwood label alone."],
		misconceptions: ["The name softwood does not mean every piece is softer than every hardwood."],
		editorSummary: "Hardwood and softwood are botanical terms rather than a physical hardness scale.",
		population: "Commercial hardwood and softwood species.",
		scope: "Separate botanical names from measurable material properties.",
		excludedEvidence: ["Exclude generalizing one species’ measurement to the entire group."],
		uncertainty: "Wood properties vary within species as well as between species.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Wood Identification for Species Native to Virginia", "Virginia Cooperative Extension", undefined, "https://www.vt.edu/content/pubs_ext_vt_edu/en/ANR/ANR-64/ANR-64.html", "", "Explains the taxonomic distinction and why it is not a measure of hardness.", "technical_reference", "supports", checkedAt),
			researchSource("Hardwood or Hard Wood?", "Penn State Extension", undefined, "https://extension.psu.edu/hardwood-or-hard-wood", "", "Describes exceptions to the expected physical hardness ranking.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-a-standard-dry-two-by-four-smaller-than-two-by-four-inches",
		title: "Why is a standard dry two-by-four smaller than two by four inches?",
		bottomLine: "Two by four is a nominal size, or name for the size class. In the standard U.S. dry dressed product, the actual dimensions are commonly about 1½ by 3½ inches after the lumber has been surfaced and prepared for sale. Rough or green lumber can have different dimensions.",
		stableCore: [
			"Dressed dimensions depend on the product and whether it is sold as green or dry.",
			"Nominal and actual sizes should be read as distinct specifications."
		],
		openQuestions: [
			"Is the board standard dry dressed lumber, rough stock or another product?",
			"What actual dimensions are shown on the label or measured on the board?"
		],
		whatWouldChangeMinds: ["Measure the stock or check its actual size specification when fit matters."],
		misconceptions: ["The nominal size does not promise a board measuring two inches by four inches."],
		editorSummary: "A dry dressed two-by-four uses a nominal name and a smaller actual dimension.",
		population: "U.S. standard dry dressed softwood dimension lumber.",
		scope: "Interpret nominal size versus dressed size.",
		excludedEvidence: ["Exclude applying U.S. values to all countries or lumber types."],
		uncertainty: "Moisture changes, tolerances and nonstandard stock can change actual dimensions.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("NIST Handbook 130: Uniform Regulation for the Method of Sale of Commodities", "National Institute of Standards and Technology", 2025, "https://www.nist.gov/document/2025-nist-handbook-130-iv-b", "", "Lists nominal and minimum dressed sizes separately for dry and green softwood lumber.", "technical_reference", "supports", checkedAt),
			researchSource("Wood Handbook: Wood as an Engineering Material", "USDA Forest Products Laboratory", 2010, "https://research.fs.usda.gov/download/treesearch/37440.pdf", "", "Explains the nominal and actual dimensions used when describing dimension lumber.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-boards-of-the-same-species-have-different-structural-grades",
		title: "Can boards of the same species have different structural grades?",
		bottomLine: "Yes. Structural grading considers the individual piece, not just its species. Knots and grain that runs at an angle can affect how the wood carries load. Some grades also use machine measurements. Two boards of the same species and size can therefore have different grades.",
		stableCore: [
			"The position and size of a knot influence how it affects the board.",
			"An appearance grade and a structural grade answer different questions."
		],
		openQuestions: [
			"Does the grade identify strength-related criteria or surface appearance?",
			"Was the board visually graded, machine rated or sold without a structural grade?"
		],
		whatWouldChangeMinds: ["Refer to the actual grade mark and product documentation for the piece."],
		misconceptions: ["An attractive surface does not establish that a board has a high structural grade."],
		editorSummary: "Piece-level traits can change structural grades within a wood species.",
		population: "Stress-graded lumber of the same species and dimensions.",
		scope: "Explain why grade depends on more than species.",
		excludedEvidence: ["Exclude inferring allowable loads or grading a board by photo."],
		uncertainty: "Use conditions and the adopted grading system affect interpretation.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Stress Grades and Design Properties for Lumber, Round Timber, and Ties", "USDA Forest Products Laboratory", undefined, "https://research.fs.usda.gov/treesearch/37425", "", "Describes visual and mechanical stress grading for lumber.", "technical_reference", "supports", checkedAt),
			researchSource("Wood Handbook: Wood as an Engineering Material", "USDA Forest Products Laboratory", 2010, "https://research.fs.usda.gov/download/treesearch/37440.pdf", "", "Explains how knots and grain continuity affect graded lumber relative to clear wood.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-plywood-and-oriented-strand-board-made-from-the-same-wood-layers",
		title: "Are plywood and oriented strand board made from the same wood layers?",
		bottomLine: "No. Plywood bonds thin sheets of wood called veneers, usually with grain direction alternating between layers. Oriented strand board uses elongated wood pieces arranged in layers. Both can be rated as structural panels, but they are made from different forms of wood.",
		stableCore: [
			"The layering can improve stability compared with a single solid board.",
			"Panel labels communicate the tested use, thickness and exposure rating; the material name alone does not."
		],
		openQuestions: [
			"Does the required panel specification allow both materials?",
			"What is the product’s specific span and exposure rating?"
		],
		whatWouldChangeMinds: ["Compare panel stamps and specifications rather than assuming the same grade from appearance."],
		misconceptions: ["OSB is not plywood with rougher veneers; its layers contain wood strands."],
		editorSummary: "Plywood uses continuous veneers, while OSB uses oriented strands.",
		population: "Conventional plywood and structural oriented strand board.",
		scope: "Explain how the panels are assembled.",
		excludedEvidence: ["Exclude treating all panels as interchangeable."],
		uncertainty: "Properties depend on grade, construction and use conditions.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Plywood", "APA – The Engineered Wood Association", undefined, "https://www.apawood.org/engineered-wood-products/plywood-osb/plywood/", "", "Describes plywood manufacture from cross-layered veneers.", "technical_reference", "supports", checkedAt),
			researchSource("Oriented Strand Board", "APA – The Engineered Wood Association", undefined, "https://www.apawood.org/engineered-wood-products/plywood-osb/osb-oriented-strand-board/", "", "Describes OSB manufacture from strands oriented in layers.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-medium-density-fiberboard-the-same-as-particleboard",
		title: "Is medium-density fiberboard the same as particleboard?",
		bottomLine: "No. Medium-density fiberboard, or MDF, is made from refined wood fibers. Particleboard is made from larger wood particles. Both are bonded panels, but the difference in what goes into them helps explain differences in surface texture and how they are used.",
		stableCore: [
			"MDF often has a fine, comparatively uniform surface suited to machining or finishing.",
			"Neither material name establishes a particular exposure rating, strength or water resistance."
		],
		openQuestions: [
			"Is the product labeled fiberboard or particleboard?",
			"Does the specific grade meet the conditions the panel will encounter?"
		],
		whatWouldChangeMinds: ["Check product specifications rather than using the surface appearance to infer all performance properties."],
		misconceptions: ["A fiber-based panel is not just another name for a particle-based panel."],
		editorSummary: "MDF and particleboard are different products made from different sizes and forms of wood material.",
		population: "Manufactured MDF and particleboard panels.",
		scope: "Distinguish their feedstock and typical characteristics.",
		excludedEvidence: ["Exclude recommending a product for a structural or persistently wet use."],
		uncertainty: "Properties vary by density, binder and product grade.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Wood Handbook: Wood-Based Composite Materials", "USDA Forest Products Laboratory", 2021, "https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr282/chapter_11_fpl_gtr282.pdf", "", "Distinguishes the manufacture and characteristics of MDF and particleboard.", "technical_reference", "supports", checkedAt),
			researchSource("Medium Density Fiberboard Manufacturing", "U.S. Environmental Protection Agency", 2002, "https://www.epa.gov/sites/default/files/2020-10/documents/c10s0603.pdf", "", "Defines the refined fibers used for MDF and contrasts its surface and edges with particleboard.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-exposure-1-on-a-wood-panel-mean-it-can-stay-exposed-outdoors",
		title: "Does ‘Exposure 1’ on a wood panel mean it can stay exposed outdoors?",
		bottomLine: "No. Exposure 1 describes a bond intended to withstand limited wetting, such as from construction delays. Exterior-rated panels have a bond classification intended for repeated wetting or long-term exposure when properly finished and maintained. Neither label says the wood is immune to decay.",
		stableCore: [
			"Bond classification describes moisture resistance of the bond, not structural grade or span rating.",
			"Exposure 1 can appear on either plywood or rated OSB."
		],
		openQuestions: [
			"Does the product label say Exposure 1 or Exterior?",
			"Will the panel face weather permanently or only before it is enclosed?"
		],
		whatWouldChangeMinds: ["Check the panel classification and manufacturer’s stated use before interpreting the label."],
		misconceptions: ["Exposure 1 does not mean permanent exterior exposure."],
		editorSummary: "The two labels describe different levels of adhesive-bond exposure.",
		population: "APA-classified plywood and OSB structural panels.",
		scope: "Interpret bond classification without deciding a specific building detail.",
		excludedEvidence: ["Exclude inferring decay resistance, load rating or code compliance from the bond label alone."],
		uncertainty: "Performance depends on exposure details, finish and maintenance.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Structural I and Exposure 1", "APA – The Engineered Wood Association", undefined, "https://help.apawood.org/portal/en/kb/articles/exp-1-struc-i", "", "Defines Exposure 1 and Exterior bonds and separates them from strength grades.", "technical_reference", "supports", checkedAt),
			researchSource("Plywood", "APA – The Engineered Wood Association", undefined, "https://www.apawood.org/engineered-wood-products/plywood-osb/plywood/", "", "States the application limits and distinguishes bond durability from decay resistance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-cross-laminated-timber-and-glulam-the-same-material",
		title: "Are cross-laminated timber and glulam the same material?",
		bottomLine: "No. Cross-laminated timber, or CLT, usually has layers of boards running in alternating directions, creating a large panel. Glued laminated timber, or glulam, has layers aligned mainly along the member and is often made into beams or columns. Both use bonded lumber, but the grain arrangement differs.",
		stableCore: [
			"Both fall under engineered mass-timber products in common usage.",
			"The intended loading and the product design differ, so similar thickness does not make them interchangeable."
		],
		openQuestions: [
			"Are the board layers crosswise or parallel?",
			"Does the product documentation describe a panel or a beam and its intended use?"
		],
		whatWouldChangeMinds: ["Look for the product designation and orientation of the layers rather than relying on the word laminated."],
		misconceptions: ["Lamination alone does not specify the direction of the grain."],
		editorSummary: "CLT typically has cross-oriented layers; glulam keeps layers largely parallel.",
		population: "Common cross-laminated timber panels and structural glulam members.",
		scope: "Distinguish product construction and usual forms.",
		excludedEvidence: ["Exclude judging structural substitution, connection design or fire performance."],
		uncertainty: "Manufactured products can use different layer arrangements and should follow their specifications.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("What Is Mass Timber?", "WoodWorks – Wood Products Council", undefined, "https://www.woodworks.org/resources/what-is-mass-timber/", "", "Describes CLT and glulam together, including how layers and typical uses differ.", "technical_reference", "supports", checkedAt),
			researchSource("ANSI A190.1: Standard for Structural Glued Laminated Timber", "APA – The Engineered Wood Association", undefined, "https://www.apawood.org/what-we-do/standards-development/ansi-a1901-standard-for-structural-glued-laminated-timber/", "", "Defines structural glulam with approximately parallel grain in all laminations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-wood-panels-span-rating-tell-you-its-thickness",
		title: "Does a wood panel’s span rating tell you its thickness?",
		bottomLine: "No. A span rating describes support spacing for a stated application. Thickness is a separate marking. Two numbers in a common sheathing span rating refer to roof and floor uses, rather than to the width or thickness of the panel.",
		stableCore: [
			"Panels with the same nominal thickness can have different performance ratings.",
			"The rating assumes the panel is used as intended, including the relevant strength direction."
		],
		openQuestions: [
			"Is the stamp giving the span rating, thickness or performance category?",
			"Which application does each number refer to?"
		],
		whatWouldChangeMinds: ["Read the complete panel label and product data before comparing dimensions or performance."],
		misconceptions: ["A stamp with two span numbers is not reporting panel dimensions."],
		editorSummary: "Span ratings and thickness markings describe separate features.",
		population: "U.S. performance-rated plywood and OSB sheathing.",
		scope: "Explain what the label terms measure.",
		excludedEvidence: ["Exclude spacing or load recommendations for a specific project."],
		uncertainty: "Ratings apply under the conditions defined for the panel and application.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Wood Handbook: Wood-Based Composite Materials", "USDA Forest Products Laboratory", 2021, "https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr282/chapter_11_fpl_gtr282.pdf", "", "Identifies span rating and nominal thickness as separate entries on panel grade stamps.", "technical_reference", "supports", checkedAt),
			researchSource("Plywood", "APA – The Engineered Wood Association", undefined, "https://www.apawood.org/engineered-wood-products/plywood-osb/plywood/", "", "Explains that span ratings relate to support spacing for the specified use.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-pressure-treating-wood-make-it-waterproof",
		title: "Does pressure-treating wood make it waterproof?",
		bottomLine: "No. Preservative pressure treatment is intended to protect against deterioration in specified exposure conditions. Treated wood can still absorb water and swell, shrink or check as it dries. A product may also be treated to repel water, but that is a separate property.",
		stableCore: [
			"The intended exposure of a treated product is not necessarily the same for every treatment.",
			"Water management still matters even when the wood is more resistant to deterioration."
		],
		openQuestions: [
			"Does the label describe preservative treatment, water repellency or both?",
			"What type of exposure is the product intended for?"
		],
		whatWouldChangeMinds: ["Check the product’s treatment and moisture-related claims separately."],
		misconceptions: ["A preservative stamp does not mean the wood cannot get wet."],
		editorSummary: "Resistance to deterioration and resistance to water uptake are different properties.",
		population: "Preservative-treated wood in ordinary outdoor environments.",
		scope: "Distinguish preservation from waterproofing.",
		excludedEvidence: ["Exclude selecting treatment chemicals or approving a specific installation."],
		uncertainty: "Performance depends on treatment, exposure and water management.",
		searchDatabases: ["USDA Forest Products Laboratory, university extension references, NIST and public wood product standards guidance"],
		sources: [
			researchSource("Exterior Wood in the South: Selection, Applications, and Finishes", "USDA Forest Products Laboratory", undefined, "https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr69.pdf", "", "Combines preservative use with separate moisture management and finishes.", "technical_reference", "supports", checkedAt),
			researchSource("Wood and Moisture Relationships", "Oregon State University Extension Service", undefined, "https://extension.oregonstate.edu/catalog/pub/em8600", "", "Explains why wood continues to exchange moisture and move under wet and dry conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
