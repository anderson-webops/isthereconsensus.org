import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:44:56.000Z";
const topicSlug = "energy-and-infrastructure";

export const pavementPerformanceClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-wheel-path-ruts-mean-only-the-top-layer-wore-away",
		title: "Do wheel-path ruts mean only the top layer wore away?",
		bottomLine: "No. A rut is a lasting dip in a wheel path. Material may have shifted or compacted in the asphalt, the base or even the soil underneath. Surface wear can also contribute, depending on the road and traffic.",
		stableCore: [
			"Rut depth is measured across the wheel path, rather than along the direction of travel.",
			"Different layers can contribute to the same visible dip."
		],
		openQuestions: [
			"Does the cross-section show material pushed up beside the rut?",
			"Which layer was deformed when the pavement was inspected?"
		],
		whatWouldChangeMinds: ["Use measurements of the cross-section and underlying layers to identify the cause."],
		misconceptions: ["A dip in the wheel path does not by itself identify the failing layer."],
		editorSummary: "Ruts can result from deformation at the surface or within deeper layers.",
		population: "Wheel-path rutting in asphalt-surfaced roads.",
		scope: "Explain why appearance alone cannot locate the cause.",
		excludedEvidence: ["Exclude choosing a repair from rut depth alone."],
		uncertainty: "Layer conditions, traffic and environmental factors vary by site.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Distress Identification Manual: Asphalt Concrete Surfaces", "Federal Highway Administration", 2014, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/13092/001.cfm", "", "Defines rutting as a wheel-path depression and describes measuring it.", "technical_reference", "supports", checkedAt),
			researchSource("Impact of Environmental Factors on Pavement Performance in the Absence of Heavy Loads", "Federal Highway Administration", 2016, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/16078/index.cfm", "", "Discusses permanent deformation in multiple pavement layers.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-network-of-cracks-in-asphalt-come-from-heavy-traffic",
		title: "Does every network of cracks in asphalt come from heavy traffic?",
		bottomLine: "No. Repeated loads can produce close, connected fatigue cracks in wheel paths. Larger rectangular blocks may form across the pavement, including where tires rarely pass, as asphalt ages and shrinks during temperature changes. The crack pattern and location help tell them apart.",
		stableCore: [
			"Fatigue cracking is linked to repeated loading, but pavement support affects where it develops.",
			"Block cracking is classified separately from wheel-path fatigue cracking."
		],
		openQuestions: [
			"Are the cracks concentrated in wheel paths or spread across the lane?",
			"Do the pieces form large blocks or small irregular shapes?"
		],
		whatWouldChangeMinds: ["Compare the distress pattern with pavement age, material and heavy-vehicle exposure."],
		misconceptions: ["Interconnected cracks do not all have the same cause."],
		editorSummary: "Crack location and shape help separate fatigue cracking from block cracking.",
		population: "Asphalt-surfaced pavements with interconnected cracking.",
		scope: "Distinguish typical patterns without diagnosing a particular site.",
		excludedEvidence: ["Exclude assigning causation from a photograph alone."],
		uncertainty: "Patterns can overlap and more than one distress can be present.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Distress Identification Manual: Asphalt Concrete Surfaces", "Federal Highway Administration", 2014, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/13092/001.cfm", "", "Separately defines and illustrates fatigue and block cracking.", "technical_reference", "supports", checkedAt),
			researchSource("Introduction to Pavement Distresses", "Pavement Interactive", undefined, "https://pavementinteractive.org/reference-desk/pavement-management/pavement-distresses/introduction/", "", "Discusses repeated loads and asphalt shrinkage as distinct mechanisms.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-cracks-in-an-old-road-reappear-through-a-new-asphalt-layer",
		title: "Can cracks in an old road reappear through a new asphalt layer?",
		bottomLine: "Yes. Movement where there is a joint or crack in the old pavement can create stress in the asphalt above it. A new crack can then form near the old line. Engineers call this reflection cracking.",
		stableCore: [
			"An overlay can make the surface look continuous even when the underlying joints remain.",
			"Temperature-related movement and traffic loading can contribute."
		],
		openQuestions: [
			"Do the new cracks line up with joints or faults in the old material?",
			"Was the new layer placed over concrete slabs, cracked asphalt or another surface?"
		],
		whatWouldChangeMinds: ["Compare the pattern with records of the old pavement and sections where the layers are exposed."],
		misconceptions: ["Cracks above an old joint do not necessarily originate from a defect in only the new mix."],
		editorSummary: "An overlay can develop cracks along weaknesses or joints in the underlying pavement.",
		population: "Asphalt overlays on older pavement.",
		scope: "Explain reflection cracking rather than identifying a specific road’s failure.",
		excludedEvidence: ["Exclude prescribing overlay design or repair from crack position alone."],
		uncertainty: "Underlying movement and interface conditions influence whether cracks reflect.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Distress Identification Manual: Asphalt Concrete Surfaces", "Federal Highway Administration", 2014, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/13092/001.cfm", "", "Identifies reflection cracking at joints beneath asphalt overlays.", "technical_reference", "supports", checkedAt),
			researchSource("Introduction to Pavement Distresses", "Pavement Interactive", undefined, "https://pavementinteractive.org/reference-desk/pavement-management/pavement-distresses/introduction/", "", "Explains joint movement and why cracks can form in an overlying surface.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-asphalt-raveling-and-bleeding-describe-the-same-damage",
		title: "Do asphalt raveling and bleeding describe the same damage?",
		bottomLine: "No. Raveling is the loss of particles from the surface, which can leave it rough and pitted. Bleeding is the appearance of excess asphalt binder at the surface, often as a smooth, glossy patch. One sheds material; the other leaves binder exposed at the top.",
		stableCore: [
			"The terms describe visible conditions, not a complete diagnosis of the underlying mix.",
			"Bleeding can cover surface texture; raveling can expose or dislodge individual particles."
		],
		openQuestions: [
			"Is aggregate coming loose, or is binder filling the spaces at the surface?",
			"What are the temperature and material conditions when the defect is visible?"
		],
		whatWouldChangeMinds: ["Inspect the actual surface and compare the affected area with the surrounding pavement."],
		misconceptions: ["A change in pavement texture does not have just one possible cause."],
		editorSummary: "Raveling removes aggregate particles; bleeding brings binder to the surface.",
		population: "Surface distress in asphalt concrete.",
		scope: "Recognize two distinct visible defects.",
		excludedEvidence: ["Exclude inferring skid resistance without appropriate measurements."],
		uncertainty: "Other surface conditions can resemble these defects.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Distress Identification Manual: Asphalt Concrete Surfaces", "Federal Highway Administration", 2014, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/13092/001.cfm", "", "Provides separate definitions and images of bleeding and raveling.", "technical_reference", "supports", checkedAt),
			researchSource("Introduction to Pavement Distresses", "Pavement Interactive", undefined, "https://pavementinteractive.org/reference-desk/pavement-management/pavement-distresses/introduction/", "", "Explains typical causes and visual differences in the two surface conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-potholes-only-form-when-water-freezes",
		title: "Do potholes only form when water freezes?",
		bottomLine: "No. Freezing and thawing can open cracks and worsen existing damage, but potholes can also form in warmer weather. Water can weaken support, and repeated traffic can loosen and remove pieces from already damaged pavement.",
		stableCore: [
			"A pothole is a loss of material, not simply a crack.",
			"Weather, pavement condition and traffic can act together."
		],
		openQuestions: [
			"Was the pavement already cracked or raveled?",
			"Were wet conditions, freezing or heavy traffic present before material broke away?"
		],
		whatWouldChangeMinds: ["Look at the local condition and weather history before assigning a cause."],
		misconceptions: ["Potholes outside winter are not evidence that freezing is somehow required."],
		editorSummary: "Freeze-thaw is one contributor to potholes, not a universal requirement.",
		population: "Potholes in asphalt roads.",
		scope: "Explain environmental and traffic contributors.",
		excludedEvidence: ["Exclude attributing an individual pothole to climate or traffic without site evidence."],
		uncertainty: "Potholes can develop through different sequences of damage.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Status of the Nation’s Highways, Bridges, and Transit: Infrastructure Conditions", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/policy/23cpr/chap6.cfm", "", "Describes freeze-thaw as a contributing mechanism to pothole formation.", "technical_reference", "supports", checkedAt),
			researchSource("Impact of Environmental Factors on Pavement Performance in the Absence of Heavy Loads", "Federal Highway Administration", 2016, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/16078/index.cfm", "", "Discusses potholes and material durability problems under warmer asphalt conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-filling-a-pothole-always-fix-what-caused-it",
		title: "Does filling a pothole always fix what caused it?",
		bottomLine: "No. A surface patch fills the missing area, but it may leave a weak or wet layer underneath. If the original problem remains, material can break away around the patch or the hole can reopen.",
		stableCore: [
			"Some repairs replace damaged layers as well as the surface; a quick fill is a different intervention.",
			"Repeated failure at one spot can justify checking drainage and support."
		],
		openQuestions: [
			"How much damaged material was removed?",
			"Did the repair address any weakness below the surface?"
		],
		whatWouldChangeMinds: ["Review the repair depth and inspect the support and drainage if damage keeps returning."],
		misconceptions: ["The disappearance of the hole does not establish that the cause was removed."],
		editorSummary: "A patch can restore the surface while leaving deeper problems in place.",
		population: "Pothole repairs on asphalt roads.",
		scope: "Distinguish surface restoration from repairing underlying causes.",
		excludedEvidence: ["Exclude deciding the minimum safe repair or design for an individual road."],
		uncertainty: "Repair durability depends on materials, existing structure and site conditions.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Pavement Patching and Repair Maintenance Manual", "Washington State Department of Transportation", undefined, "https://www.wsdot.wa.gov/publications/manuals/fulltext/M51-01/Chapter3.pdf", "", "Describes patching and repairs for pavement problems that can involve the base.", "technical_reference", "supports", checkedAt),
			researchSource("Distress Identification Manual: Asphalt Concrete Surfaces", "Federal Highway Administration", 2014, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/13092/001.cfm", "", "Separately classifies patches and deterioration of patched areas.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-chip-seal-make-a-road-structurally-stronger",
		title: "Does chip seal make a road structurally stronger?",
		bottomLine: "Not in the way a structural layer does. Chip seal adds small stones held by an asphalt binder as a protective wearing surface. It can help keep water out and restore texture, but it does not rebuild a weak base or materially increase the pavement’s load-carrying capacity.",
		stableCore: [
			"Chip seal is used to preserve a road that can still support its loads.",
			"Different surface treatments can look similar but serve different purposes."
		],
		openQuestions: [
			"Was the existing problem loss of surface texture or structural damage?",
			"Does the project include additional repairs or a structural overlay?"
		],
		whatWouldChangeMinds: ["Check the treatment description and condition of the existing pavement before attributing structural benefits."],
		misconceptions: ["A fresh stone surface does not mean the road base was rebuilt."],
		editorSummary: "Chip seal preserves the surface rather than rebuilding the road structure.",
		population: "Chip sealing of existing paved roads.",
		scope: "Explain what the wearing layer can and cannot address.",
		excludedEvidence: ["Exclude evaluating individual chip seal projects from appearance alone."],
		uncertainty: "Results depend on existing condition, materials and traffic.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Evaluation of Pavement Safety Performance: Pavement Treatment Types", "Federal Highway Administration", 2015, "https://www.fhwa.dot.gov/publications/research/safety/14065/004.cfm", "", "Specifies that chip seal is a wearing surface, not a structural layer.", "technical_reference", "supports", checkedAt),
			researchSource("Chip Seal", "Washington State Department of Transportation", undefined, "https://wsdot.wa.gov/construction-planning/preserving-our-roads-bridges/chip-seal", "", "Describes the preservation purposes and the binder-and-stone surface.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-road-crews-remove-asphalt-before-laying-new-asphalt",
		title: "Why do road crews remove asphalt before laying new asphalt?",
		bottomLine: "Milling removes part of the old surface. That can give the new layer room without raising the road above nearby curbs or structures. It can also remove damaged material or reset the surface profile before paving.",
		stableCore: [
			"Removal depth can vary depending on defects and the design of the new surface.",
			"Shallow milling may leave damage in deeper layers that still needs attention."
		],
		openQuestions: [
			"Is the project changing the road profile or keeping the original elevation?",
			"How deep does the existing cracking or deformation extend?"
		],
		whatWouldChangeMinds: ["Check the removal and overlay depths against the problem the project is designed to address."],
		misconceptions: ["Milling does not always mean the entire pavement is removed."],
		editorSummary: "Milling makes space for a new layer and can remove damaged surface material.",
		population: "Asphalt milling ahead of resurfacing.",
		scope: "Explain how removal supports resurfacing and elevation control.",
		excludedEvidence: ["Exclude recommending a specific removal depth."],
		uncertainty: "Local surface constraints and damage depth determine the scope.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Project Development and Design Manual: Pavements", "Federal Highway Administration", undefined, "https://highways.fhwa.dot.gov/sites/fhwa.dot.gov/files/Chapter_11.pdf", "", "Explains the purposes of milling and cautions about full-depth cracking.", "technical_reference", "supports", checkedAt),
			researchSource("Performance Evaluation of Pavement Preservation Treatments: Introduction", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/preservation/pubs/perfeval/chap01.cfm", "", "Distinguishes mill-and-fill treatments from other preservation or reconstruction options.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-full-depth-recycling-turn-an-old-road-into-the-base-of-the-new-one",
		title: "Can full-depth recycling turn an old road into the base of the new one?",
		bottomLine: "Yes. Full-depth reclamation can break up the asphalt and incorporate a portion of the material underneath to make a new base in place. A new wearing surface can then be added above it. This differs from milling off only the upper layer.",
		stableCore: [
			"Projects can use different stabilizers, or sometimes none, depending on the materials and design.",
			"The term refers to the layers reclaimed for the base, not necessarily digging out all underlying soil."
		],
		openQuestions: [
			"Which existing layers are being reclaimed?",
			"Is a separate new surfacing layer planned?"
		],
		whatWouldChangeMinds: ["Check the construction specification and layer cross-section to see where reclaimed material will be used."],
		misconceptions: ["Recycling a road in place does not require all old asphalt to become the top surface again."],
		editorSummary: "Full-depth reclamation can reuse old pavement as part of a reconstructed base.",
		population: "In-place recycling of asphalt pavements.",
		scope: "Distinguish base reclamation from surface milling.",
		excludedEvidence: ["Exclude inferring the appropriate stabilizer or reconstruction depth for a site."],
		uncertainty: "The treatment depends on available materials and the condition below the road.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Construction Manual: Recycled Pavement", "California Department of Transportation", undefined, "https://dot.ca.gov/programs/construction/construction-manual/section-4-30-recycled-pavement", "", "Describes full-depth recycling options and the use of reclaimed material as base.", "technical_reference", "supports", checkedAt),
			researchSource("Performance Evaluation of Pavement Preservation Treatments: Introduction", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/preservation/pubs/perfeval/chap01.cfm", "", "Distinguishes full-depth reclamation from overlays and other treatments.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-recycled-share-of-an-asphalt-mix-equal-its-recycled-binder-share",
		title: "Does the recycled share of an asphalt mix equal its recycled binder share?",
		bottomLine: "No. Reclaimed asphalt pavement contains both stone and the aged binder that holds it together. A percentage by total mix weight uses the weight of the whole mixture. A percentage of binder replaced uses only the amount of binder, a different denominator.",
		stableCore: [
			"A report should say whether the percentage refers to aggregate, total mix or binder.",
			"The aged binder content of reclaimed material affects how much new binder it can replace."
		],
		openQuestions: [
			"Does the specification state the denominator?",
			"What share of the reclaimed material is binder?"
		],
		whatWouldChangeMinds: ["Use the reported masses for reclaimed material and binder separately before comparing percentages."],
		misconceptions: ["A 20% recycled mix is not automatically 20% recycled binder."],
		editorSummary: "Reclaimed mix content and binder replacement describe different shares.",
		population: "Asphalt mixes containing reclaimed pavement.",
		scope: "Distinguish material percentages by denominator.",
		excludedEvidence: ["Exclude estimating project recycling or emissions from an unlabeled percentage."],
		uncertainty: "Specifications can define these shares differently.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Reclaimed Asphalt Pavement: Material Description", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/97148/rap131.cfm", "", "Defines reclaimed asphalt pavement as containing both asphalt binder and mineral aggregate.", "technical_reference", "supports", checkedAt),
			researchSource("Recycled Materials in Asphalt Pavements", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/recycling/141020.cfm", "", "Defines asphalt binder replacement separately from reclaimed material measured by mix or aggregate weight.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-warm-mix-asphalt-mean-roads-are-paved-with-cold-material",
		title: "Does warm-mix asphalt mean roads are paved with cold material?",
		bottomLine: "No. Warm-mix technologies let crews produce and place asphalt at lower temperatures than conventional hot mix. The material is still heated. Cold-mix and cold-recycling processes are separate categories.",
		stableCore: [
			"Lower production temperature can reduce the energy needed for heating, all else equal.",
			"Warm-mix methods differ in how they make the mixture easier to handle at lower temperatures."
		],
		openQuestions: [
			"Is the specification for a warm-mix technology or a different cold process?",
			"Are the production and placement temperatures stated for the particular mix?"
		],
		whatWouldChangeMinds: ["Compare the specified mix and temperature range rather than relying on the word warm."],
		misconceptions: ["Warm mix is not another name for unheated asphalt."],
		editorSummary: "Warm-mix technologies reduce production and placement temperatures relative to conventional hot mix.",
		population: "Warm-mix asphalt used in road construction.",
		scope: "Explain the relative temperature comparison.",
		excludedEvidence: ["Exclude prescribing production temperatures or quantifying project emissions."],
		uncertainty: "Temperature reductions vary by technology, plant and material.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Warm Mix Asphalt FAQs", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/INNOVATION/everydaycounts/edc-1/wma-faqs.cfm", "", "Explains warm mix in relation to traditional hot mix and plant energy use.", "technical_reference", "supports", checkedAt),
			researchSource("Authorization Criteria for Warm Mix Asphalt Technologies", "California Department of Transportation", undefined, "https://mets.dot.ca.gov/aml/CTAMLAuthorizationCriteria.php?amlid=67&group=0", "", "Defines the purpose of authorized warm-mix technologies.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-road-roughness-index-measure-grip-in-the-rain",
		title: "Does the road roughness index measure grip in the rain?",
		bottomLine: "No. The International Roughness Index describes ride roughness using the road’s profile along the wheel path. Wet grip depends on how tires interact with the surface, including small-scale texture and water. A road can give a smooth ride while still having poor wet friction.",
		stableCore: [
			"The roughness index applies a standard vehicle model to a measured profile.",
			"Surface friction and ride quality are separate assessment goals."
		],
		openQuestions: [
			"Is the report describing ride smoothness or a friction test?",
			"Were the grip measurements taken under conditions relevant to the question?"
		],
		whatWouldChangeMinds: ["Review a friction measurement rather than using roughness as a substitute."],
		misconceptions: ["A low roughness reading does not prove good wet traction."],
		editorSummary: "Road roughness describes ride quality, not grip on a wet surface.",
		population: "Roadway profile measurements and pavement friction assessment.",
		scope: "Distinguish an index of ride roughness from traction.",
		excludedEvidence: ["Exclude judging whether an individual road is safe to drive at a certain speed."],
		uncertainty: "Both roughness and friction vary across locations and test methods.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("HPMS Field Manual: Measuring Pavement Roughness", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/ohim/hpmsmanl/appe.cfm", "", "Describes how the International Roughness Index is calculated from a longitudinal road profile.", "technical_reference", "supports", checkedAt),
			researchSource("Surface Texture for Asphalt and Concrete Pavements", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/t504036.cfm", "", "Explains the importance of different scales of surface texture to wet friction.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-road-texture-matter-at-more-than-one-scale",
		title: "Why does road texture matter at more than one scale?",
		bottomLine: "Tiny rough spots on individual stones can help the tire grip. Larger spaces and grooves in the surface give water somewhere to move away from the tire. A surface can have one kind of texture without enough of the other.",
		stableCore: [
			"Pavement engineers call fine grain roughness microtexture and larger surface relief macrotexture.",
			"Polished aggregate can lose much of its fine texture while the larger pattern still looks prominent."
		],
		openQuestions: [
			"Is the evaluation about water moving away or the local grip of the aggregate?",
			"Is there a measurement of texture as well as visible grooves?"
		],
		whatWouldChangeMinds: ["Compare measured texture and friction rather than relying only on surface appearance."],
		misconceptions: ["Visible grooves alone do not describe every scale of pavement texture."],
		editorSummary: "Fine and coarse surface texture contribute differently to wet-pavement friction.",
		population: "Texture of paved asphalt and concrete surfaces.",
		scope: "Explain the physical roles of microtexture and macrotexture.",
		excludedEvidence: ["Exclude using texture appearance alone to determine safe driving conditions."],
		uncertainty: "Friction also depends on water, tires and test conditions.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Surface Texture for Asphalt and Concrete Pavements", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/pavement/t504036.cfm", "", "Defines microtexture and macrotexture and their roles in wet friction.", "technical_reference", "supports", checkedAt),
			researchSource("Distress Identification Manual: Asphalt Concrete Surfaces", "Federal Highway Administration", 2014, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/13092/001.cfm", "", "Identifies polished aggregate as a separate form of asphalt surface distress.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-pavement-load-test-tell-engineers-about-layers-they-cannot-see",
		title: "Can a pavement load test tell engineers about layers they cannot see?",
		bottomLine: "Yes, indirectly. A falling-weight deflectometer applies a short load and measures how far the surface moves at several distances from that load. Engineers can use the pattern to estimate how stiff the pavement and its support are, together with other information such as layer thickness.",
		stableCore: [
			"The instrument measures movement at the surface, not the stiffness of each layer directly.",
			"Temperature and seasonal moisture can change a pavement’s response."
		],
		openQuestions: [
			"Are construction records or measurements of layer thickness available?",
			"Were pavement temperature and test location accounted for?"
		],
		whatWouldChangeMinds: ["Compare model estimates with other measurements and construction records before drawing layer-specific conclusions."],
		misconceptions: ["A deflection reading is not a direct measurement of material strength at depth."],
		editorSummary: "Surface movement under a known load can provide evidence about hidden pavement layers.",
		population: "Non-destructive pavement testing with load and surface deflection measurements.",
		scope: "Explain the difference between measured movement and inferred stiffness.",
		excludedEvidence: ["Exclude calculating load capacity or diagnosing a road from one measurement."],
		uncertainty: "Different layer combinations can produce similar surface responses.",
		searchDatabases: ["Federal Highway Administration pavement manuals, state transportation agency guidance and pavement engineering references"],
		sources: [
			researchSource("Falling Weight Deflectometer", "Federal Highway Administration", undefined, "https://infotechnology.fhwa.dot.gov/falling-weight-deflectometer-fwd/", "", "Describes the instrument and its use to assess pavement structure without destructive testing.", "technical_reference", "supports", checkedAt),
			researchSource("Using Falling Weight Deflectometer Data: Final Report", "Federal Highway Administration", 2017, "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/16009/002.cfm", "", "Discusses interpreting pavement deflections with environmental conditions and test location.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
