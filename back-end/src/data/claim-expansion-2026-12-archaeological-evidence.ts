import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T23:12:00.000Z";
const topicSlug = "historical-case-studies";
const archaeologyReferences = ["Archaeological guidance and publisher records"];

export const archaeologicalEvidenceClaims = [
	reviewedEntry({
		topicSlug,
		slug: "are-deeper-archaeological-layers-always-older",
		title: "Are deeper archaeological layers always older?",
		bottomLine: "In an undisturbed stack, lower layers were laid down before the layers above them. But a later pit can cut into older ground and be filled with younger material. Archaeologists look at how deposits meet and cut through one another, rather than relying on depth alone.",
		stableCore: [
			"The order of undisturbed layers can establish which deposit formed first, even without knowing a calendar date.",
			"A cut must be younger than the layers it passes through. Objects in the fill can be older than the filling event if they were brought in with reused soil."
		],
		openQuestions: [
			"Are the contacts between layers intact or interrupted by later activity?",
			"Were objects found together deposited at the same time or brought together later?"
		],
		whatWouldChangeMinds: ["Compare records of the layer boundaries with independent dates or evidence of later disturbance."],
		misconceptions: ["A deeper object is not necessarily older if it lies in a newer feature that cuts through older deposits."],
		editorSummary: "Layer order gives a relative age only when later cuts and disturbances are accounted for.",
		population: "Layered archaeological deposits and later features that intersect them.",
		scope: "Explain relative order from undisturbed layers and from evidence of later disturbance.",
		excludedEvidence: ["Exclude claims of calendar dates based only on an object's depth."],
		uncertainty: "The interpretation depends on the quality of the record and whether distinct deposits or disturbances can be recognized.",
		searchDatabases: archaeologyReferences,
		sources: [
			researchSource("Learn about archeology", "U.S. National Park Service Southeast Archeological Center", undefined, "https://www.nps.gov/orgs/1539/learn-about-archeology.htm", "", "The archaeological reference describes stratigraphy and the principle of superposition.", "technical_reference", "supports", checkedAt),
			researchSource("Digging into Archaeology", "Manifold @ CUNY", undefined, "https://cuny.manifoldapp.org/read/digging-into-archaeology/section/f17daac0-b24a-47cc-9ffd-bdacd66ab4ac", "", "The textbook explains recording the relationships between deposits, cuts and fills to infer their order.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-tree-rings-tell-when-an-old-building-was-built",
		title: "Can tree rings tell when an old building was built?",
		bottomLine: "Sometimes. A pattern of wide and narrow rings in a beam can match a dated record. If the outermost growth ring survives, the match can date when the tree was felled. The building may be younger if the timber was stored or reused.",
		stableCore: [
			"Researchers match a sequence of ring widths to an established chronology, rather than treating the number of rings alone as a calendar date.",
			"If the beam has been trimmed and the outer rings are missing, the last dated ring establishes an earliest possible time for felling, not necessarily its year."
		],
		openQuestions: [
			"Do enough rings survive to match the wood securely to a chronology?",
			"Do beams from different parts of the structure come from the same construction period or later repairs?"
		],
		whatWouldChangeMinds: ["Compare several dated timbers with surviving outer rings and records of how they were used in the building."],
		misconceptions: ["A dated tree ring tells when the tree grew that wood. It does not by itself give a building's completion date."],
		editorSummary: "Tree rings can date timber growth or felling, while the construction date also depends on how the timber was used.",
		population: "Historical buildings with surviving wood that can be matched to a tree-ring chronology.",
		scope: "Distinguish the date of ring growth, tree felling and construction.",
		excludedEvidence: ["Exclude dating by ring counts alone and assumptions that all timbers were cut for the same project."],
		uncertainty: "Precision depends on the wood species, available reference patterns and completeness of the outer rings.",
		searchDatabases: archaeologyReferences,
		sources: [
			researchSource("Dendrochronology: Guidelines on producing and interpreting dendrochronological dates", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/dendrochronology-guidelines", "", "The guidance explains the method and how dated timbers contribute to interpreting historic buildings.", "technical_reference", "supports", checkedAt),
			researchSource("Dendrochronological Data in Archaeology: A Guide to Good Practice", "Archaeology Data Service", undefined, "https://guides.archaeologydataservice.ac.uk/dendro/aims/", "", "The guide explains why missing outer rings can limit the result to an earliest possible date for felling.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-one-radiocarbon-result-give-several-date-ranges",
		title: "Why can one radiocarbon result give several date ranges?",
		bottomLine: "The amount of carbon-14 in the atmosphere has varied over time. To turn a lab result into calendar years, researchers compare it with measurements from material of known age. Sometimes the same lab result fits more than one part of that comparison record.",
		stableCore: [
			"A calibration curve compares radiocarbon measurements with calendar ages from reference records, such as independently dated tree rings.",
			"The curve is not a straight line. Small rises and dips can make separated calendar ranges fit the same result. A range is more informative than picking one year without independent evidence."
		],
		openQuestions: [
			"How much does the shape of the calibration curve widen the possible range for this sample?",
			"Can independent dates or the observed sequence of layers narrow down which range applies?"
		],
		whatWouldChangeMinds: ["Check the calibrated distribution using the appropriate curve and look for independent evidence that separates the possible ranges."],
		misconceptions: ["A small lab measurement error does not guarantee a narrow or single range of calendar dates."],
		editorSummary: "Variation in past atmospheric carbon-14 can make a measured age correspond to several possible calendar ranges.",
		population: "Terrestrial archaeological samples calibrated against an appropriate atmospheric radiocarbon record.",
		scope: "Explain why calibrated calendar dates can have one or several ranges.",
		excludedEvidence: ["Exclude dating outside a method's useful range and applying a terrestrial calibration curve directly to marine samples."],
		uncertainty: "The width and number of ranges depend on lab uncertainty, the calibration curve and the information available about the sample.",
		searchDatabases: [...archaeologyReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Radiocarbon Dating and Chronological Modelling: Radiocarbon Dating", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/radiocarbon-dating/", "", "The guidance illustrates how one radiocarbon measurement can map to multiple calendar ranges.", "technical_reference", "supports", checkedAt),
			researchSource("The IntCal20 Northern Hemisphere Radiocarbon Age Calibration Curve (0–55 cal kBP)", "Radiocarbon", 2020, "https://doi.org/10.1017/RDC.2020.41", "10.1017/RDC.2020.41", "The reference curve combines dated records into a calibration for Northern Hemisphere atmospheric radiocarbon ages.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-light-help-date-ancient-pottery",
		title: "How can light help date ancient pottery?",
		bottomLine: "Firing pottery can reset a signal stored in some of its minerals. Natural radiation builds the signal back up slowly. In a laboratory, the minerals release light when heated; the amount of light helps estimate how long it has been since the last strong heating.",
		stableCore: [
			"The method is called thermoluminescence dating. The estimate uses both the signal that accumulated and the rate at which the material absorbed radiation from its surroundings.",
			"The event being dated is the last heating strong enough to reset the signal. For an ordinary pot that can be the original firing, but a later fire can change what the date means."
		],
		openQuestions: [
			"Did the original firing fully reset the signal in the measured minerals?",
			"How consistently can the past radiation exposure be estimated when the pottery's surroundings changed?"
		],
		whatWouldChangeMinds: ["Compare results with independent dates from securely associated material and check whether the pottery was reheated."],
		misconceptions: ["Thermoluminescence is not a measurement of how long ago the clay itself formed."],
		editorSummary: "Light released by minerals can help estimate the time since pottery last underwent strong heating.",
		population: "Archaeological ceramics with suitable minerals and interpretable exposure history.",
		scope: "Explain the stored luminescence signal and the event it can date.",
		excludedEvidence: ["Exclude laboratory operating procedures and methods that date the last exposure of buried sediment to sunlight."],
		uncertainty: "The result depends on whether heating reset the signal and how well the past radiation dose rate is known.",
		searchDatabases: archaeologyReferences,
		sources: [
			researchSource("Thermoluminescence Dating: A Guide to Good Practice", "Archaeology Data Service", undefined, "https://guides.archaeologydataservice.ac.uk/cs_thermo/", "", "The archaeology guide describes the development of the stored signal and its use in dating ceramic objects.", "technical_reference", "supports", checkedAt),
			researchSource("Scientific Dating of Pleistocene Sites: Scientific Dating Methods", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/scientific-dating-pleistocene-sites/scientific-dating-methods", "", "The agency guidance distinguishes heating and light exposure as events that can reset different luminescence clocks.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-archaeologists-tell-where-obsidian-artifacts-came-from",
		title: "Can archaeologists tell where an obsidian artifact came from?",
		bottomLine: "Often they can identify where its raw stone most likely formed. Obsidian from different volcanic sources can contain different amounts of trace elements. A match between an artifact and a reference source can identify the likely origin of the material, but not who carried it or which route it took.",
		stableCore: [
			"Some elemental patterns are distinctive enough to separate volcanic sources. Researchers compare a measured artifact with known source samples rather than relying on its color or shine.",
			"Similar chemical patterns at different sources can make a match less certain. A source that was never sampled can also be missing from the comparison."
		],
		openQuestions: [
			"Are all plausible sources represented in the reference collection?",
			"Does independent archaeological evidence support movement through trade, direct travel or another route?"
		],
		whatWouldChangeMinds: ["Compare the artifact with a broader reference collection and look for independent evidence of its movement between sites."],
		misconceptions: ["Matching the raw stone to a volcano does not prove that the artifact was made at the volcano."],
		editorSummary: "Chemical comparisons can identify where obsidian formed, while transport and manufacture remain separate questions.",
		population: "Obsidian artifacts with candidate geological sources available for comparison.",
		scope: "Explain source identification from elemental measurements and the limits of inferring human movement.",
		excludedEvidence: ["Exclude instructions for collecting artifacts and definitive trade routes inferred only from an elemental match."],
		uncertainty: "Confidence depends on source coverage, differences among geological sources and the quality of the measurements.",
		searchDatabases: ["Consensus.app targeted paper search", ...archaeologyReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Obsidian: The MVP of Yellowstone's Stones", "U.S. National Park Service", undefined, "https://home.nps.gov/articles/archeology-obsidian-mvp-yellowstone-stones.htm", "", "The archaeological overview explains how trace elements distinguish sources of obsidian.", "technical_reference", "supports", checkedAt),
			researchSource("Geochemistry-based machine learning approach applied to an archaeological provenance study: the obsidian blades of Tulūl al-Baqarat (Iraq)", "Frontiers in Earth Science", 2025, "https://doi.org/10.3389/feart.2025.1675908", "10.3389/feart.2025.1675908", "The case study compares nine blades with reference glasses and reports which source best matched the chemistry.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-newest-coin-tell-you-when-a-hoard-was-buried",
		title: "Does the newest coin tell you when a hoard was buried?",
		bottomLine: "It tells you the hoard could not have been buried before that coin was made, if the coin was originally part of the deposit. It does not tell you how much later the burial happened. Coins can stay in use or be saved for years.",
		stableCore: [
			"The youngest securely dated coin sets an earliest possible date, called a terminus post quem. Older coins in the same group cannot set a later bound.",
			"The age of a layer that seals the deposit, or another independent date from the site, can sometimes narrow the possible period."
		],
		openQuestions: [
			"Was the newest coin deposited with the others or introduced by later disturbance?",
			"How long might coins of that issue have remained in everyday use or been retained?"
		],
		whatWouldChangeMinds: ["Compare secure coin identifications with the recorded deposit and dates from layers or features above it."],
		misconceptions: ["The date stamped on the newest coin is a limit on the burial date, not necessarily the date of burial."],
		editorSummary: "A securely identified latest coin gives the earliest possible burial date, not the actual burial year.",
		population: "Coin groups from documented archaeological deposits.",
		scope: "Explain how the most recent securely associated object constrains the deposition date.",
		excludedEvidence: ["Exclude dating unrecorded collections and equating a coin's age with the date of a layer without establishing their association."],
		uncertainty: "The gap between manufacture and burial may be short or long. Mint dates can themselves be known only within a range.",
		searchDatabases: archaeologyReferences,
		sources: [
			researchSource("Digging into Archaeology", "Manifold @ CUNY", undefined, "https://cuny.manifoldapp.org/read/digging-into-archaeology/section/f17daac0-b24a-47cc-9ffd-bdacd66ab4ac", "", "The textbook uses dated coins to illustrate the earliest possible date of an archaeological deposit.", "technical_reference", "supports", checkedAt),
			researchSource("On the Edge of Empire", "Cardiff University ORCA", undefined, "https://orca.cardiff.ac.uk/id/eprint/113449/1/On%20The%20Edge%20of%20Empire.pdf", "", "The university-hosted study discusses why a coin's mint date cannot alone establish when a hoard entered the ground.", "context", "supports", checkedAt)
		]
	}, checkedAt)
];
