import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:49:00.000Z";
const topicSlug = "physics-and-chemistry";

export const concreteMaterialsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "are-cement-and-concrete-the-same-material",
		title: "Are cement and concrete the same material?",
		bottomLine: "No. Cement is the binder. Concrete is the finished mixture of binder, water and aggregate such as sand or gravel. The cement reacts with water to form a hardened paste that holds the aggregate together.",
		stableCore: [
			"Portland cement is one common binder; blended hydraulic cements are also used.",
			"A bag of cement and a bag of dry concrete mix contain different materials, even though both products may contain cement."
		],
		openQuestions: ["Does the product contain aggregate as well as binder?", "Is the binder hydraulic, and is it sold separately or as part of a dry mix?"],
		whatWouldChangeMinds: ["Check the product description to see whether it is a binder or a complete mix."],
		misconceptions: ["A bag labeled cement does not necessarily contain the sand or stone present in concrete mix."],
		editorSummary: "Cement is one ingredient of most ordinary concrete.",
		population: "Ordinary concrete made with hydraulic cement.",
		scope: "Distinguish the binder from the composite.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Binder and aggregate composition vary by product.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Cement and Concrete FAQ", "American Cement Association", undefined, "https://www.cement.org/cement-concrete/cement-concrete-faq/", "", "Defines cement as an ingredient of concrete and explains the function of the paste.", "technical_reference", "supports", checkedAt),
			researchSource("How Cement Is Made", "American Cement Association", undefined, "https://www.cement.org/cement-concrete/how-cement-is-made/", "", "Separates cement manufacturing from mixing concrete with aggregate and water.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-concrete-harden-mainly-because-it-dries",
		title: "Does concrete harden mainly because it dries?",
		bottomLine: "No. Ordinary concrete hardens because the cement reacts chemically with water, a process called hydration. Drying out too soon can slow that reaction. Concrete made with hydraulic cement can even harden under water.",
		stableCore: [
			"Setting describes the transition away from a workable mixture. Strength can continue to develop afterward.",
			"Curing manages moisture and temperature during early hardening. It is a separate step from waiting for a surface to look dry."
		],
		openQuestions: ["Has the material retained enough moisture for hydration under the conditions it experienced?", "Were setting time and strength measured separately?"],
		whatWouldChangeMinds: ["Compare strength development in matched specimens kept under different curing conditions."],
		misconceptions: ["A dry-looking surface is not a reliable sign that concrete has reached its design strength."],
		editorSummary: "Hydration drives strength development; early drying can interfere with it.",
		population: "Ordinary concrete with hydraulic cement.",
		scope: "Explain hardening, setting and moisture retention without prescribing a project cure.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Strength development also depends on temperature, mixture and age.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Cement and Concrete FAQ", "American Cement Association", undefined, "https://www.cement.org/cement-concrete/cement-concrete-faq/", "", "Explains the ability of hydraulic cement to harden through reaction with water, including underwater.", "technical_reference", "supports", checkedAt),
			researchSource("Guide for Curing of Portland Cement Concrete Pavements: The Initial Curing Period", "Federal Highway Administration", 2005, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/02099/chapt3.cfm", "", "Discusses controlling early water loss while concrete is curing.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-adding-extra-water-weaken-a-concrete-mix",
		title: "Can adding extra water weaken a concrete mix?",
		bottomLine: "Yes. With the other ingredients unchanged, extra mixing water usually raises the water-to-binder ratio. The hardened paste can then have more connected pores and lower strength. The mix still needs to be workable enough to place and compact properly.",
		stableCore: [
			"The ratio is based on ingredient masses, not on how wet the surface looks.",
			"Workability and water content are related but can also be influenced by aggregate or water-reducing admixtures."
		],
		openQuestions: ["Did water change while the total binder and other ingredients stayed the same?", "Was fresh consistency altered by admixture as well as water?"],
		whatWouldChangeMinds: ["Compare batch records and hardened strength tests at the same age and curing conditions."],
		misconceptions: ["Water retained for curing is different from extra water added to change a fresh mixture."],
		editorSummary: "Adding water can improve handling at the cost of hardened properties, depending on the mix.",
		population: "Comparable conventional concrete mixes with different mixing-water contents.",
		scope: "Isolate water-to-binder ratio from placement and curing differences.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Lowering the ratio does not help if poor placement or compaction creates defects.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Applications of Cement", "American Cement Association", undefined, "https://www.cement.org/cement-concrete/applications-of-cement/", "", "Explains the importance of a low enough ratio without making placement or consolidation impractical.", "technical_reference", "supports", checkedAt),
			researchSource("Air Entrainment and Concrete Durability", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/pubs/hif17009.pdf", "", "Describes how water-to-cementitious ratio influences capillary porosity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-higher-slump-test-reading-mean-concrete-will-be-weaker",
		title: "Does a higher slump test reading mean concrete will be weaker?",
		bottomLine: "Not by itself. A slump test shows how much fresh concrete settles after a mold is lifted away. Extra water can increase slump, but a water-reducing admixture can also make concrete flow more easily without extra mixing water.",
		stableCore: [
			"Slump is a fresh-mixture consistency measurement, not a compressive strength test.",
			"Two mixes with the same slump can reach it in different ways and end up with different hardened properties."
		],
		openQuestions: ["Did the slump change because of added water, admixture, temperature or another mix difference?", "What test and age were used to evaluate hardened strength?"],
		whatWouldChangeMinds: ["Compare the slump, batch proportions and cylinder results rather than assuming strength from slump alone."],
		misconceptions: ["Two batches with the same slump do not necessarily have the same water content."],
		editorSummary: "Slump reports fresh consistency and cannot substitute for a strength test.",
		population: "Conventional concrete evaluated with a slump test.",
		scope: "Distinguish consistency from strength and water content.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Standard slump is less informative for some unusually stiff or highly flowable mixtures.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Frequently Asked Questions: Slump and Workability", "American Concrete Institute", undefined, "https://www.concrete.org/frequentlyaskedquestions/faqid/738.aspx", "", "Explains that admixtures can produce high slump at low water-to-cementitious ratios.", "technical_reference", "supports", checkedAt),
			researchSource("Portland Cement Concrete: Application Description", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/97148/app2.cfm", "", "Describes slump as a consistency indicator and lists separate hardened properties.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-tiny-air-bubbles-help-concrete-survive-freezing-and-thawing",
		title: "Can tiny air bubbles help concrete survive freezing and thawing?",
		bottomLine: "Yes. Many small, well-distributed air pockets give water room to move when ice forms. That reduces pressure inside wet concrete. Large random voids from poor compaction do not provide the same kind of protection.",
		stableCore: [
			"The distribution and spacing of the bubbles matter, not just the total percentage of air.",
			"The benefit is relevant when hardened concrete is exposed to enough moisture and repeated freezing."
		],
		openQuestions: ["Were small bubbles deliberately entrained, and how wet will the concrete become?", "Does the exposure repeatedly combine moisture with freezing temperatures?"],
		whatWouldChangeMinds: ["Examine the hardened air-void system and compare freeze-thaw results under relevant moisture conditions."],
		misconceptions: ["The amount of air alone does not describe how protective the bubble structure will be."],
		editorSummary: "Purposeful air entrainment helps protect wet concrete from freeze-thaw damage.",
		population: "Hardened concrete exposed to freeze-thaw cycling.",
		scope: "Distinguish entrained bubbles from large trapped voids.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Protection varies with air-void structure, permeability, saturation and exposure.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Air Entrainment and Concrete Durability", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/pubs/hif17009.pdf", "", "Explains how pore sizes, air-void distribution and saturation affect resistance to freezing and thawing.", "technical_reference", "supports", checkedAt),
			researchSource("Working With Concrete", "American Cement Association", undefined, "https://www.cement.org/cement-concrete/working-with-concrete/", "", "Describes how entrained air pockets help relieve pressure during freezing.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-grooves-in-a-concrete-sidewalk-prevent-every-crack",
		title: "Do grooves in a concrete sidewalk prevent every crack?",
		bottomLine: "No. A contraction joint gives a shrinking slab a preferred place to crack. The crack can form below the groove and be less noticeable at the surface. Cracks can still form elsewhere.",
		stableCore: [
			"As the material loses moisture or cools, it tends to contract. Restraint can create tension that causes cracking.",
			"Joints intended to guide shrinkage cracks differ from isolation joints that separate adjacent parts."
		],
		openQuestions: ["Is the groove a contraction joint, and where did the actual crack form?", "Are separately detailed isolation joints present?"],
		whatWouldChangeMinds: ["Compare the crack pattern with joint locations and the slab's placement and curing conditions."],
		misconceptions: ["A visible crack in a control joint can mean the joint served its purpose."],
		editorSummary: "Contraction joints influence the location of many cracks rather than eliminating cracking.",
		population: "Concrete slabs on the ground.",
		scope: "Explain shrinkage crack control without specifying a layout.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "The outcome also depends on slab geometry, restraint, timing and other sources of stress.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Joints in Concrete Slabs on Grade", "National Ready Mixed Concrete Association", undefined, "https://dwf5xsckjwgax.cloudfront.net/general-uploads/CIP_6_Cracks_In_On_Grade_Slabs.pdf", "", "Explains why contraction joints create a planned plane of weakness and describes other joint types.", "technical_reference", "supports", checkedAt),
			researchSource("Technical Advisory: Concrete Pavement Joints", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/ta504030.pdf", "", "Explains how a weakened plane controls crack location under contraction and restraint.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-concrete-stop-getting-stronger-after-28-days",
		title: "Does concrete stop getting stronger after 28 days?",
		bottomLine: "No. Twenty-eight days is a commonly specified age for testing compressive strength. Hydration and strength gain can continue afterward when temperature and moisture allow. Some mixtures develop strength more slowly than others.",
		stableCore: [
			"The test age is set to make acceptance results comparable under the project specification.",
			"A later test can answer a different question, such as how much strength a slower-reacting mix developed by an older age."
		],
		openQuestions: ["What test age was specified, and how were specimens cured?", "Are comparisons based on the same mixture and test conditions?"],
		whatWouldChangeMinds: ["Compare strength measurements of the same mix at several specified ages."],
		misconceptions: ["A later strength increase does not change the result at the specified test age."],
		editorSummary: "A standard acceptance age is not the end of the hardening process.",
		population: "Hydraulic-cement concrete with strength measured at fixed ages.",
		scope: "Separate the testing convention from material strength development.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Rates vary with binder composition, temperature and curing history.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Frequently Asked Questions: Standard-Cured and Field-Cured Cylinders", "American Concrete Institute", undefined, "https://www.concrete.org/frequentlyaskedquestions/faqid/881.aspx", "", "Identifies 28 days or another designated age for specified compressive strength tests.", "technical_reference", "supports", checkedAt),
			researchSource("Blended Cements", "American Cement Association", undefined, "https://www.cement.org/cement-concrete/blended-cements/", "", "Discusses differing strength development curves for blended binders.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-lab-cured-concrete-cylinder-measure-the-slabs-exact-strength",
		title: "Does a lab-cured concrete cylinder measure the slab's exact strength?",
		bottomLine: "No. A standard-cured cylinder shows how a sample performs under defined conditions. The slab may have experienced different temperatures and moisture, so its actual strength at a specific location can differ.",
		stableCore: [
			"Standard-cured cylinders primarily support strength acceptance under a common procedure.",
			"Field-cured specimens can help estimate strength development under site conditions, but their history may still differ from that of the slab."
		],
		openQuestions: ["Was the specimen standard-cured or field-cured, and what decision is the test meant to inform?", "What temperatures and moisture conditions did the cylinder and slab actually experience?"],
		whatWouldChangeMinds: ["Use the specified test protocol and appropriate in-place evidence if the actual member's strength is the question."],
		misconceptions: ["A lab cylinder and a field-cured specimen can answer different acceptance questions."],
		editorSummary: "A standard specimen result characterizes the sample under the prescribed procedure, not every part of the slab.",
		population: "Slabs and representative test cylinders made from the delivered concrete.",
		scope: "Distinguish materials acceptance from assessment of in-place strength.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Sampling, specimen handling and site conditions influence the relationship.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Frequently Asked Questions: Standard-Cured and Field-Cured Cylinders", "American Concrete Institute", undefined, "https://www.concrete.org/frequentlyaskedquestions/faqid/881.aspx", "", "Distinguishes standard-cured acceptance cylinders from field-cured specimens used for assessing site conditions.", "technical_reference", "supports", checkedAt),
			researchSource("CIP 35: Testing Compressive Strength of Concrete", "National Ready Mixed Concrete Association", undefined, "https://cdn.zephyrcms.com/2348096f-8890-41c7-b890-bcab8364e607/-/inline/yes/cip-35-testing-compressive-strength-of-concrete.pdf", "", "Explains specimen preparation, curing conditions and the interpretation of strength results.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-rust-on-hidden-steel-cause-pieces-of-concrete-to-break-off",
		title: "Can rust on hidden steel cause pieces of concrete to break off?",
		bottomLine: "Yes. When steel reinforcement corrodes, the corrosion products can take up more space than the original metal. Pressure builds in the surrounding concrete, which can crack and eventually break off. This is one cause of spalling.",
		stableCore: [
			"Concrete normally helps protect embedded steel. Chlorides from deicing salt or seawater can contribute to a loss of that protection.",
			"Corrosion is not the only cause of missing pieces. Similar surface damage can result from other processes."
		],
		openQuestions: ["Is the damage aligned with reinforcement, and what exposure has the concrete had?", "Does the concrete show evidence of salt exposure or other deterioration mechanisms?"],
		whatWouldChangeMinds: ["Compare the crack pattern with reinforcement location and condition and use material tests when needed."],
		misconceptions: ["Intact-looking concrete around a spall does not show whether adjacent reinforcement is unaffected."],
		editorSummary: "Corroding steel can exert pressure from inside the concrete cover.",
		population: "Steel-reinforced concrete with possible corrosion-related deterioration.",
		scope: "Explain the corrosion mechanism without diagnosing a particular structure.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Visible damage alone may not identify its cause or severity.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Corrosion Resistant Alloys for Reinforced Concrete: Introduction", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/09020/chapt1.htm", "", "Describes chloride-induced corrosion and how corrosion products can lead to cracking and spalling.", "technical_reference", "supports", checkedAt),
			researchSource("Guidelines for Detection, Analysis, and Treatment of Materials-Related Distress in Concrete Pavements: Distress Mechanisms", "Federal Highway Administration", 2002, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/01163/app.cfm", "", "Distinguishes corrosion damage from other mechanisms of concrete distress.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-stone-in-concrete-react-and-make-the-concrete-expand",
		title: "Can stone in concrete react and make the concrete expand?",
		bottomLine: "Yes. Some aggregates contain forms of silica that react with alkaline liquid in the concrete's pores. In the presence of enough moisture, the reaction product can swell and contribute to cracking.",
		stableCore: [
			"This mechanism is called alkali-silica reaction, or ASR. The type of aggregate and the concrete's chemistry both matter.",
			"A map-like crack pattern can flag possible ASR, but other causes can produce similar patterns."
		],
		openQuestions: ["Are reactive minerals present, and was there sufficient moisture?", "Do laboratory samples show evidence of the reaction inside the concrete?"],
		whatWouldChangeMinds: ["Use representative samples and a qualified examination of the aggregate and reaction products."],
		misconceptions: ["A network of surface cracks alone does not establish ASR."],
		editorSummary: "Some aggregate can participate in a moisture-dependent reaction that expands the concrete.",
		population: "Concrete that contains potentially reactive silica in its aggregates.",
		scope: "Explain ASR and separate possible signs from confirmation.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "The occurrence and extent of damage vary with the specific mix, exposure and time.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Alkali-Silica Reaction Field Identification Handbook", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/concrete/asr/pubs/hif12022.pdf", "", "Describes the chemical mechanism and field signs used to investigate possible ASR.", "technical_reference", "supports", checkedAt),
			researchSource("The Use of Lithium to Prevent or Mitigate Alkali-Silica Reaction in Concrete Pavements and Structures: Chapter 3", "Federal Highway Administration", 2007, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/concrete/06133/002.cfm", "", "Summarizes tests for aggregate reactivity and expansion of candidate concrete systems.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "would-clean-kiln-energy-remove-all-carbon-dioxide-from-cement-making",
		title: "Would clean kiln energy remove all carbon dioxide from cement making?",
		bottomLine: "No. In conventional Portland cement manufacture, heating limestone releases carbon dioxide from the limestone itself. Cleaner energy can reduce fuel-related emissions, while emissions from the chemical reaction require separate measures.",
		stableCore: [
			"Heating calcium carbonate produces calcium oxide and carbon dioxide as part of clinker manufacture.",
			"The relative contributions of fuel and chemistry vary by kiln, fuel and materials. They should be reported separately when comparing changes."
		],
		openQuestions: ["Is the estimate for process emissions, fuel emissions or the whole product life cycle?", "Does the reduction affect clinker production or only the kiln's energy supply?"],
		whatWouldChangeMinds: ["Check the facility emissions breakdown and clinker production before attributing a reduction to fuel switching."],
		misconceptions: ["A kiln using fuel with lower emissions can still release carbon dioxide from its feedstock."],
		editorSummary: "Cleaner energy does not eliminate carbon dioxide released during limestone calcination.",
		population: "Conventional Portland cement clinker production.",
		scope: "Distinguish chemical process emissions from energy emissions.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "The remaining emissions depend on feedstock, process and any capture or alternative chemistry.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Cement Manufacture and the Environment: Part I, Chemistry and Technology", "Journal of Industrial Ecology", 2002, "https://pubs.usgs.gov/publication/70023914", "10.1162/108819802320971650", "Describes the limestone chemistry and separates calcination emissions from fuel combustion.", "technical_reference", "supports", checkedAt),
			researchSource("Subpart H Information Sheet", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/ghgreporting/subpart-h-information-sheet", "", "Describes clinker production and inputs used in U.S. cement process-emissions reporting.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-you-compare-concrete-carbon-labels-without-checking-the-units",
		title: "Can you compare concrete carbon labels without checking the units?",
		bottomLine: "No. A carbon number per cubic yard and one per cubic meter are not directly comparable. Put them on the same basis, then check that the declarations cover the same life-cycle stages and that the mixes can do the same job.",
		stableCore: [
			"An environmental product declaration states a declared unit and the stages included in its results.",
			"A lower result per unit volume does not necessarily mean lower emissions for the whole project if the alternatives require different volumes or serve different functions."
		],
		openQuestions: ["Do the declarations use compatible rules, system boundaries and units, and are the products functionally comparable?", "Is the comparison limited to manufacturing, or does it include later life-cycle stages?"],
		whatWouldChangeMinds: ["Compare declarations with matched scope and convert the units before evaluating alternatives for an equivalent application."],
		misconceptions: ["An environmental product declaration reports impacts; its existence does not mean the product is low carbon."],
		editorSummary: "Comparable carbon declarations need consistent units and life-cycle boundaries plus an equivalent use.",
		population: "Environmental product declarations for ready-mixed or related concrete products.",
		scope: "Explain appropriate comparison of declared global warming potential.",
		excludedEvidence: ["Exclude treating general material behavior as project-specific design, inspection or acceptance."],
		uncertainty: "Declarations can differ in data quality, geography and production assumptions even when units match.",
		searchDatabases: ["Engineering society guidance, public technical reports and construction product documentation"],
		sources: [
			researchSource("Reducing Embodied Greenhouse Gas Emissions for Construction Materials and Products", "U.S. Environmental Protection Agency", undefined, "https://www.epa.gov/system/files/documents/2023-11/reducing-embodied-greenhouse-gas-emissions-for-construction-materials-and-products-508.pdf", "", "Explains declared quantities and the purpose of reporting life-cycle greenhouse gas impacts.", "technical_reference", "supports", checkedAt),
			researchSource("Find and Compare Materials", "Building Transparency", undefined, "https://docs.buildingtransparency.org/ec3/main-features/find-and-compare-materials", "", "Documents how comparison depends on categories, declared units and functional equivalence.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
