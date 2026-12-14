import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:31:00.000Z";
const topicSlug = "physics-and-chemistry";

export const textilePropertiesClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-a-cotton-shirt-stretch-without-any-elastane",
		title: "Can a cotton shirt stretch without any elastane?",
		bottomLine: "Yes. A cotton knit is made of loops that can change shape when pulled. This lets the fabric stretch even without elastane. How far it stretches and how well it returns to its original size depend on how it was made.",
		stableCore: [
			"Cotton describes the fiber; knitting describes the fabric structure.",
			"Different knit patterns stretch by different amounts and in different directions."
		],
		openQuestions: [
			"Is the fabric knit or woven?",
			"Is the observation about stretch or recovery afterward?"
		],
		whatWouldChangeMinds: ["Compare specimens cut in the same direction and check both extension and recovery."],
		misconceptions: ["A stretchy shirt does not necessarily contain elastane."],
		editorSummary: "Cotton describes the fiber; knitting describes the fabric structure.",
		population: "Garments made from knitted cotton.",
		scope: "Distinguish stretch arising from fabric structure from stretch fibers.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Yarn, knit pattern and finish can all affect recovery.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("All About Textiles", "MIT Center for Bits and Atoms", undefined, "https://akaspar.pages.cba.mit.edu/textiles-recitation/background.html", "", "Explains how woven and knitted materials differ structurally.", "technical_reference", "supports", checkedAt),
			researchSource("Cutting Edge: Sourcing Materials", "Cornell University", undefined, "https://courses.cit.cornell.edu/cuttingedge/sourcing_matl/10sourcing.html", "", "Describes common knit constructions and distinguishes them from fiber content.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-woven-fabric-stretch-more-when-pulled-diagonally",
		title: "Why can a woven fabric stretch more when pulled diagonally?",
		bottomLine: "Pulling a woven fabric diagonally lets its two sets of yarns shift their angles relative to each other. That movement can increase the fabric’s length in that direction even when the yarns themselves stretch very little.",
		stableCore: [
			"The lengthwise yarns are called warp and the crosswise yarns are called weft.",
			"A diagonal across both sets of yarns is called the bias."
		],
		openQuestions: [
			"Was the fabric pulled along the yarns or diagonally?",
			"Is it woven tightly enough to limit yarn movement?"
		],
		whatWouldChangeMinds: ["Compare fabric pieces cut with and across the grain under similar loads."],
		misconceptions: ["Stretch across a diagonal does not require elastic yarns."],
		editorSummary: "The lengthwise yarns are called warp and the crosswise yarns are called weft.",
		population: "Woven fabrics pulled in different directions.",
		scope: "Explain how shifting yarn angles creates bias stretch.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Finishes and weave structure can reduce the amount of movement.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Understanding Fabric Grain", "University of Kentucky Cooperative Extension", undefined, "https://fcs.mgcafe.uky.edu/sites/fcs.mgcafe.uky.edu/files/ct-mmb-210.pdf", "", "Explains woven fabric grain and the behavior of off-grain pieces.", "technical_reference", "supports", checkedAt),
			researchSource("Fabric and Fashion: Fibers, Yarns and Fabric Structures", "University of Wyoming Extension", undefined, "https://www.uwyo.edu/4-h/projects/_files/fabric-fashion/fabric-and-fashion-lesson-2.pdf", "", "Identifies bias as a diagonal direction that provides stretch.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-rayon-made-from-bamboo-the-same-as-a-fabric-woven-from-bamboo-fibers",
		title: "Is rayon made from bamboo the same as a fabric woven from bamboo fibers?",
		bottomLine: "No. In rayon made from bamboo, bamboo supplies cellulose that is processed and formed into new fibers. In fabric made directly from bamboo fiber, the fibers themselves come from the plant without first being remade as rayon.",
		stableCore: [
			"The plant source and the resulting manufactured fiber are different pieces of information.",
			"Fabric properties also depend on yarn, construction and finishing."
		],
		openQuestions: [
			"Does the label list rayon, viscose or bamboo fiber?",
			"Is a claimed property supported by a test on the finished fabric?"
		],
		whatWouldChangeMinds: ["Check the listed fiber and the way it was produced."],
		misconceptions: ["Rayon made from bamboo does not automatically retain the properties of the bamboo plant."],
		editorSummary: "The plant source and the resulting manufactured fiber are different pieces of information.",
		population: "Textiles described as bamboo, rayon or viscose.",
		scope: "Distinguish cellulose source from the final fiber.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "The source alone does not establish how the textile will behave.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Bamboo Textiles", "U.S. Federal Trade Commission", undefined, "https://www.ftc.gov/bamboo-textiles", "", "Distinguishes rayon or viscose made from bamboo from textiles made of bamboo fiber.", "technical_reference", "supports", checkedAt),
			researchSource("Understand Your Fibers", "University of Georgia Cooperative Extension", undefined, "https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers/", "", "Describes rayon as a manufactured fiber made from cellulose.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-higher-fabric-weight-in-grams-per-square-meter-mean-it-is-thicker",
		title: "Does a higher fabric weight in grams per square meter mean it is thicker?",
		bottomLine: "Not necessarily. Grams per square meter tells you how much a piece of fabric weighs for its area. A dense flat fabric can weigh more than a thicker fabric with more open space. Thickness is a separate measurement.",
		stableCore: [
			"Fabric mass per area depends on how much material is in a given area.",
			"Thickness depends in part on how bulky the yarns and the fabric structure are."
		],
		openQuestions: [
			"Were weight and thickness measured on the same fabric?",
			"Was the compressible fabric measured under a specified pressure?"
		],
		whatWouldChangeMinds: ["Compare measured thickness separately from the weight per unit area."],
		misconceptions: ["A higher GSM number is not automatically a higher thickness rating."],
		editorSummary: "Fabric mass per area depends on how much material is in a given area.",
		population: "Textiles described by areal mass or thickness.",
		scope: "Distinguish weight per area from thickness.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Lofty fabrics can compress differently under a test load.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Standard Test Methods for Mass Per Unit Area of Fabric", "ASTM International", undefined, "https://store.astm.org/d3776_d3776m-09ae02.html", "", "Defines a standard measure of mass per unit area for fabrics.", "technical_reference", "supports", checkedAt),
			researchSource("Standard Test Method for Thickness of Textile Materials", "ASTM International", undefined, "https://store.astm.org/standards/d1777", "", "Defines a separate standard test for textile thickness.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-wicking-the-same-as-absorbing-water",
		title: "Is wicking the same as absorbing water?",
		bottomLine: "No. Wicking describes how liquid moves along or through a fabric. Absorption describes water uptake. A fabric can move water through spaces between its yarns even when its fibers take up little water themselves.",
		stableCore: [
			"Liquid movement depends on the fabric’s channels and its surface properties.",
			"Wicking and uptake can be measured separately."
		],
		openQuestions: [
			"Does the test track distance traveled or amount taken up?",
			"Is the measurement about the fibers or the whole fabric?"
		],
		whatWouldChangeMinds: ["Look for a test that measures the particular property being compared."],
		misconceptions: ["A fabric that moves a droplet away quickly does not necessarily hold a large amount of water."],
		editorSummary: "Liquid movement depends on the fabric’s channels and its surface properties.",
		population: "Garment fabrics exposed to liquid moisture.",
		scope: "Distinguish capillary transport from water uptake.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Fabric construction and finishes can alter both properties.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Liquid Moisture Management Properties of Textile Fabrics", "AATCC", undefined, "https://members.aatcc.org/store/tm195/591/", "", "Distinguishes water absorption from wicking effects within a textile structure.", "technical_reference", "supports", checkedAt),
			researchSource("New AATCC Test Method for Horizontal and Vertical Wicking", "AATCC", 2025, "https://www.aatcc.org/news-read/insights/aatcc-releases-new-moisture-management-method", "", "Describes a method for measuring how far liquid moves across a fabric.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-fabric-that-wicks-quickly-always-dry-quickly",
		title: "Does a fabric that wicks quickly always dry quickly?",
		bottomLine: "No. Wicking spreads liquid, while drying requires it to evaporate. Spreading can expose more surface area, but drying still depends on the amount of water and the surrounding air, temperature and humidity.",
		stableCore: [
			"A textile drying test tracks evaporation under specified conditions.",
			"The same fabric can dry at different rates when conditions change."
		],
		openQuestions: [
			"Did the test start with the same amount of water on each textile?",
			"Was airflow or temperature held the same?"
		],
		whatWouldChangeMinds: ["Compare drying tests directly instead of inferring the result from wicking distance."],
		misconceptions: ["A fast wicking result is not by itself a fast drying result."],
		editorSummary: "A textile drying test tracks evaporation under specified conditions.",
		population: "Textiles tested for moisture transport and drying.",
		scope: "Separate liquid movement from evaporation.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "A laboratory drying result depends on its test conditions.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("New AATCC Test Method for Horizontal and Vertical Wicking", "AATCC", 2025, "https://www.aatcc.org/news-read/insights/aatcc-releases-new-moisture-management-method", "", "Defines wicking measurements across or up the fabric.", "technical_reference", "supports", checkedAt),
			researchSource("Drying Rate of Fabrics: Heated Plate Method", "AATCC", undefined, "https://members.aatcc.org/store/tm201/955/", "", "Defines a different procedure for measuring drying under controlled conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "if-water-beads-on-fabric-does-that-prove-water-cannot-pass-through-it",
		title: "If water beads on fabric, does that prove water cannot pass through it?",
		bottomLine: "No. Beading shows that water is not readily spreading across the surface. Water can still pass through the material or through seams when it is pressed against the fabric or exposed for longer. A spray result and a water-pressure result describe different performance.",
		stableCore: [
			"A surface can shed drops without resisting sustained pressure.",
			"Even if a fabric resists penetration, seams and openings can affect the finished item."
		],
		openQuestions: [
			"Was the fabric sprayed or tested under pressure?",
			"Were the seams included in the test?"
		],
		whatWouldChangeMinds: ["Look for a penetration test that matches the expected kind of exposure."],
		misconceptions: ["A beading demonstration is not equivalent to a waterproofness test."],
		editorSummary: "A surface can shed drops without resisting sustained pressure.",
		population: "Water-repellent fabrics and textile rain barriers.",
		scope: "Distinguish surface wetting from water penetration.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Results depend on the method and whether a fabric sample or finished item was evaluated.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Resistance and Repellency Module: Example Report", "AATCC", undefined, "https://www.aatcc.org/wp-content/uploads/2022/04/SampleReport-RR-2020-11.pdf", "", "Shows distinct measurements for spray repellency and water penetration under pressure.", "technical_reference", "supports", checkedAt),
			researchSource("Review of Waterproof Breathable Membranes", "Polymers", 2023, "https://pmc.ncbi.nlm.nih.gov/articles/PMC10419557/", "", "Describes how waterproof textile structures resist liquid water penetration.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-fabric-keep-liquid-water-out-but-still-let-water-vapor-through",
		title: "Can a fabric keep liquid water out but still let water vapor through?",
		bottomLine: "Yes. Some membranes resist liquid entry while allowing water vapor to move through. One design uses tiny water-repelling pores; another uses a layer that transports moisture without open pores. The rate depends on the material and the air conditions on both sides.",
		stableCore: [
			"Vapor transmission and liquid penetration are measured separately.",
			"A test result for the membrane alone does not describe every layer or seam in a garment."
		],
		openQuestions: [
			"Was the measurement for the finished fabric or only the membrane?",
			"What temperature and humidity difference were used?"
		],
		whatWouldChangeMinds: ["Look for both a water penetration result and a vapor transmission result."],
		misconceptions: ["Water vapor permeability does not mean liquid water passes through freely."],
		editorSummary: "Vapor transmission and liquid penetration are measured separately.",
		population: "Waterproof and breathable textile membranes.",
		scope: "Distinguish liquid-water resistance from water vapor transport.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Different test methods may produce values that are not directly comparable.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Review of Waterproof Breathable Membranes", "Polymers", 2023, "https://pmc.ncbi.nlm.nih.gov/articles/PMC10419557/", "", "Describes porous and nonporous membranes that resist liquid water while transmitting vapor.", "technical_reference", "supports", checkedAt),
			researchSource("Textile Testing Materials: Quality Control Catalog", "AATCC", undefined, "https://members.aatcc.org/userfiles/uploads/AATCC_Quality-Control-Catalog__2025_Final_Digital.pdf", "", "Lists separate standard methods for hydrostatic resistance and vapor transmission.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-heavier-garment-always-insulate-better",
		title: "Does a heavier garment always insulate better?",
		bottomLine: "No. A thick, lofty material can trap still air and resist heat flow without much added mass. Two garments of the same weight may insulate differently because of their thickness, fit and construction.",
		stableCore: [
			"Air held in and between layers contributes to thermal insulation.",
			"Weight measures mass, not how quickly heat moves through a garment."
		],
		openQuestions: [
			"Were the complete garments tested or just their fabrics?",
			"Were fit and compression comparable?"
		],
		whatWouldChangeMinds: ["Compare thermal resistance under the same conditions instead of using garment weight as the only guide."],
		misconceptions: ["A heavier garment is not necessarily more insulating."],
		editorSummary: "Air held in and between layers contributes to thermal insulation.",
		population: "Clothing assemblies compared for dry heat transfer.",
		scope: "Distinguish garment weight from thermal resistance.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Insulation varies with how the garment fits and how much air the assembly retains.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Measurement Methods of the Thermal Resistance of Materials Used in Clothing", "Materials", 2023, "https://pmc.ncbi.nlm.nih.gov/articles/PMC10224179/", "", "Reviews measurements and the role of enclosed air in garment insulation.", "technical_reference", "supports", checkedAt),
			researchSource("Heat Exchange Through Clothing", "ILO Encyclopaedia of Occupational Health and Safety", undefined, "https://www.iloencyclopaedia.org/part-vi-16255/heat-and-cold/item/685-heat-exchange-through-clothing", "", "Explains why layer thickness and trapped air affect heat exchange.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-wind-reduce-the-insulation-a-jacket-provides",
		title: "Can wind reduce the insulation a jacket provides?",
		bottomLine: "Yes. Wind can move air at the outside of clothing and through porous fabric or openings. That can carry heat away faster than in still air, even though the fabric and its thickness have not changed.",
		stableCore: [
			"Still-air thermal resistance describes one set of test conditions.",
			"Fabric permeability and openings affect how much air enters the layers."
		],
		openQuestions: [
			"Was the garment measured in still or moving air?",
			"How much air can enter through the fabric or its openings?"
		],
		whatWouldChangeMinds: ["Compare measurements at similar fit and layer combinations across wind conditions."],
		misconceptions: ["A still-air result does not guarantee the same insulation in the wind."],
		editorSummary: "Still-air thermal resistance describes one set of test conditions.",
		population: "Clothing systems exposed to moving air.",
		scope: "Explain how wind affects heat exchange without making a safety rating.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "The size of the effect depends on construction, fit and wind conditions.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Heat Exchange Through Clothing", "ILO Encyclopaedia of Occupational Health and Safety", undefined, "https://www.iloencyclopaedia.org/part-vi-16255/heat-and-cold/item/685-heat-exchange-through-clothing", "", "Describes the effect of wind and movement on the air layers around clothing.", "technical_reference", "supports", checkedAt),
			researchSource("Impact of Garment Construction and Environmental Factors on Heat Transfer", "International Journal of Biometeorology", 2025, "https://link.springer.com/article/10.1007/s00484-025-02907-6", "", "Reports effects of garment construction and air movement on heat transfer.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-some-wool-sweaters-become-smaller-and-denser-after-washing",
		title: "Why can some wool sweaters become smaller and denser after washing?",
		bottomLine: "Wool fibers have surface scales. When wet wool is agitated, the fibers can move and catch on one another. That can make the fabric felt into a tighter, denser structure. Some wool fabrics are treated to reduce this effect.",
		stableCore: [
			"Felting changes how fibers are arranged rather than simply shortening each fiber.",
			"Not every wool garment has the same resistance to felting."
		],
		openQuestions: [
			"Was the wool treated to resist felting?",
			"Did it become denser or just change shape?"
		],
		whatWouldChangeMinds: ["Check the garment’s fiber treatment and care instructions before attributing a size change to felting."],
		misconceptions: ["A sweater can shrink without the individual wool fibers getting shorter."],
		editorSummary: "Felting changes how fibers are arranged rather than simply shortening each fiber.",
		population: "Wool garments exposed to laundering.",
		scope: "Explain why felting can change fabric dimensions.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Wool finishing, blends and the way the garment was washed affect the outcome.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Machine Washable Wool", "The Woolmark Company", undefined, "https://www.woolmark.com/industry/product-development/processing-innovations/machine-washable-wool/", "", "Explains how wool scales interlock during wet agitation and how treatment reduces felting.", "technical_reference", "supports", checkedAt),
			researchSource("Understand Your Fibers", "University of Georgia Cooperative Extension", undefined, "https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers/", "", "Notes that laundering can shrink and felt wool depending on its treatment and blend.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-small-balls-of-fuzz-form-on-some-clothes",
		title: "Why do small balls of fuzz form on some clothes?",
		bottomLine: "Rubbing can pull fiber ends to the surface. Those loose ends can tangle into little balls called pills while remaining attached to the fabric. Fiber, yarn and fabric design affect how easily the pills form and how long they stay.",
		stableCore: [
			"Areas that rub repeatedly can show more visible pilling.",
			"Both natural and manufactured fibers can pill."
		],
		openQuestions: [
			"Does pilling occur mainly in places that rub?",
			"Are the compared fabrics made with similar yarns and construction?"
		],
		whatWouldChangeMinds: ["Compare fabrics after comparable rubbing or use rather than assuming fiber name settles the question."],
		misconceptions: ["Pilling is not proof that a garment contains synthetic fibers."],
		editorSummary: "Areas that rub repeatedly can show more visible pilling.",
		population: "Woven, knitted or nonwoven textiles subject to abrasion.",
		scope: "Explain the physical origin of fabric pills.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "The balance between formation and wear-off affects how many pills remain.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("In-Situ Observations of Abrasion Mechanisms of Nonwoven Fabric", "Wear", 2019, "https://public.websites.umich.edu/~thouless/Wang%282019%29.pdf", "", "Observes fiber damage and pilling associated with abrasion.", "technical_reference", "supports", checkedAt),
			researchSource("Standard Test Method for Pilling Resistance and Related Surface Changes", "ASTM International", undefined, "https://store.astm.org/standards/d3512/d3512m.htm", "", "Identifies fiber, yarn, fabric and finish as contributors to pilling.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-fabric-keep-its-color-in-the-wash-but-still-rub-color-onto-another-surface",
		title: "Can a fabric keep its color in the wash but still rub color onto another surface?",
		bottomLine: "Yes. Resistance to laundering and resistance to rubbing are different properties. A fabric can keep most of its color after washing yet transfer noticeable color where it rubs against a lighter surface. Wet rubbing and dry rubbing can also give different results.",
		stableCore: [
			"Color transfer by rubbing is called crocking.",
			"Colorfastness always needs to be read with the exposure used in the test."
		],
		openQuestions: [
			"Was the rating for washing, rubbing or another exposure?",
			"Did the test consider both wet and dry rubbing?"
		],
		whatWouldChangeMinds: ["Check the colorfastness test that matches the type of transfer being observed."],
		misconceptions: ["A good result in one colorfastness test does not guarantee a good result in every test."],
		editorSummary: "Color transfer by rubbing is called crocking.",
		population: "Dyed textiles evaluated for color change or transfer.",
		scope: "Distinguish laundering resistance from rubbing transfer.",
		excludedEvidence: ["Exclude product-specific performance claims without a relevant test of that product."],
		uncertainty: "Dye, construction, finish and moisture affect the outcome.",
		searchDatabases: ["Textile standards organizations, public university and extension references, and textile materials research"],
		sources: [
			researchSource("Textile Testing Materials: Quality Control Catalog", "AATCC", undefined, "https://members.aatcc.org/userfiles/uploads/AATCC_Quality-Control-Catalog__2025_Final_Digital.pdf", "", "Lists separate standard tests for crocking, laundering and light exposure.", "technical_reference", "supports", checkedAt),
			researchSource("Textile Colorfastness Testing Guide", "Korea Apparel Testing and Research Institute", undefined, "https://kafti.or.kr/theme/basic_eng/colorfastness_testing.php", "", "Describes color transfer by rubbing and distinguishes wet and dry conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
