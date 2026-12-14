import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:47:34.000Z";
const topicSlug = "historical-case-studies";

export const archaeologicalChronologyClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-charcoal-from-a-hearth-be-much-older-than-the-fire",
		title: "Can charcoal from a hearth be much older than the fire?",
		bottomLine: "Yes. Radiocarbon dating a piece of charcoal estimates when the wood grew. Heartwood in a long-lived tree can already be old when it is burned, and the wood can be stored or reused after cutting. A charred seed from the same fire can be closer in age to the event if its context is secure.",
		stableCore: [
			"Burning the wood does not reset the age of the carbon already in it.",
			"Short-lived material can reduce the gap between carbon uptake and use, but it still needs a secure connection to the fire."
		],
		openQuestions: [
			"Which part of the plant was sampled?",
			"Could the wood have been reused or the charcoal moved into the hearth later?"
		],
		whatWouldChangeMinds: ["Compare dated samples from short-lived material and check how they relate to the hearth."],
		misconceptions: ["An old charcoal date does not necessarily date the fire that made it."],
		editorSummary: "Charcoal can date the growth of the fuel rather than when it burned.",
		population: "Wood and short-lived plant remains recovered from archaeological hearths.",
		scope: "Explain the old-wood effect without assigning a date to a site.",
		excludedEvidence: ["Exclude assuming any buried seed or charcoal came from the same event."],
		uncertainty: "The gap depends on the sample’s age when burned and how it entered the deposit.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Radiocarbon Dating and Chronological Modelling: The Bayesian Process", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/the-bayesian-process/", "", "Explains why inner wood and long-lived trees can predate a burning event.", "technical_reference", "supports", checkedAt),
			researchSource("Standards and Guidelines for Archaeological Survey and Excavation in Maryland", "Maryland Historical Trust", undefined, "https://mht.maryland.gov/media/471/download?inline=", "", "Distinguishes long-lived wood charcoal from short-lived samples when assessing archaeological events.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-seashell-give-an-older-radiocarbon-age-than-a-land-sample-of-the-same-age",
		title: "Why can a seashell give an older radiocarbon age than a land sample of the same age?",
		bottomLine: "A seashell gets much of its carbon from seawater. That carbon can have less carbon-14 than carbon taken from the air by a land plant growing at the same time. The difference can make the shell appear older unless researchers use an appropriate marine calibration and account for local conditions.",
		stableCore: [
			"Ocean carbon circulates and mixes rather than matching atmospheric carbon-14 at all places and times.",
			"The local offset can vary, so one subtraction is not appropriate for every shell."
		],
		openQuestions: [
			"What water body did the shell come from?",
			"Is there a suitable local correction for the place and period?"
		],
		whatWouldChangeMinds: ["Use a published calibration and local evidence appropriate to the sample’s carbon source."],
		misconceptions: ["A greater uncalibrated age does not prove that a shell formed earlier than a land sample."],
		editorSummary: "Different carbon sources can give different radiocarbon readings for the same calendar age.",
		population: "Marine shells and terrestrial plant samples of comparable calendar age.",
		scope: "Explain the marine reservoir effect and its relevance to calibration.",
		excludedEvidence: ["Exclude assigning a fixed correction to all marine or freshwater samples."],
		uncertainty: "Local circulation and exchanging carbon sources can complicate correction.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Radiocarbon Dating and Chronological Modelling: Radiocarbon Dating", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/radiocarbon-dating", "", "Explains reservoir offsets and why marine samples require suitable calibration.", "technical_reference", "supports", checkedAt),
			researchSource("Standards and Guidelines for Archaeological Survey and Excavation in Maryland", "Maryland Historical Trust", undefined, "https://mht.maryland.gov/media/471/download?inline=", "", "Notes that archaeological shell dates require consideration of the carbon reservoir.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-before-present-in-radiocarbon-dating-mean-before-this-year",
		title: "Does ‘before present’ in radiocarbon dating mean before this year?",
		bottomLine: "No. The standard reference year is 1950. The unit also matters: an uncalibrated number in radiocarbon years BP is not the same thing as a calibrated date in calendar years before 1950.",
		stableCore: [
			"The reference year stays fixed when a report is read later.",
			"The label cal BP indicates calibrated calendar years before that reference, while an uncalibrated lab result needs calibration before calendar conversion."
		],
		openQuestions: [
			"Does the report say BP, cal BP or a calendar range?",
			"Has the age already been calibrated using the appropriate curve?"
		],
		whatWouldChangeMinds: ["Check the original laboratory or publication notation before converting an age to a calendar date."],
		misconceptions: ["A figure marked BP should not be subtracted from the current year."],
		editorSummary: "Radiocarbon reporting uses 1950 as the reference; calibration determines the calendar interpretation.",
		population: "Standard radiocarbon results and their calibrated calendar ages.",
		scope: "Explain notation and the fixed reference year.",
		excludedEvidence: ["Exclude assuming every date in geology uses the same convention."],
		uncertainty: "Reports that omit units can be ambiguous and need verification.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Calibration", "Oxford Radiocarbon Accelerator Unit", undefined, "https://c14new.arch.ox.ac.uk/calibration.html", "", "Defines before present against 1950 and shows how a radiocarbon age is reported.", "technical_reference", "supports", checkedAt),
			researchSource("Radiocarbon Dating and Chronological Modelling: Radiocarbon Dating", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/radiocarbon-dating", "", "Distinguishes laboratory ages from calibrated reporting conventions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-modern-carbon-make-an-old-radiocarbon-sample-look-too-young",
		title: "Can modern carbon make an old radiocarbon sample look too young?",
		bottomLine: "Yes. Old material may contain very little carbon-14. If younger carbon gets mixed into it, the extra carbon-14 can be a sizable share of the measured signal. The result can look younger than the original material, especially near the method’s useful limit.",
		stableCore: [
			"A precise measurement can still be biased if it measures a mixture.",
			"The direction of bias depends on what was added: older carbon can have the opposite effect."
		],
		openQuestions: [
			"Is there evidence that material from another time entered the sample?",
			"Was sample quality checked and does independent evidence support the age?"
		],
		whatWouldChangeMinds: ["Compare separately prepared samples and independent dating evidence when contamination could affect the result."],
		misconceptions: ["A small laboratory error bar does not guarantee the right carbon source was measured."],
		editorSummary: "Younger contaminants can shift an old radiocarbon result toward a younger measured age.",
		population: "Radiocarbon samples vulnerable to mixing with more recent carbon.",
		scope: "Explain a measurement bias without prescribing laboratory procedures.",
		excludedEvidence: ["Exclude diagnosing contamination from an unexpected result alone."],
		uncertainty: "The size of the error depends on the age and amount of added carbon.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Scientific Dating of Pleistocene Sites: Scientific Dating Methods", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/scientific-dating-pleistocene-sites/scientific-dating-methods", "", "Illustrates the effect of small modern-carbon contamination on older samples.", "technical_reference", "supports", checkedAt),
			researchSource("Radiocarbon Dating and Chronological Modelling: Radiocarbon Dating", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/radiocarbon-dating", "", "Explains why pretreatment and sample integrity matter before calendar calibration.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-layer-order-narrow-radiocarbon-date-ranges",
		title: "Can layer order narrow radiocarbon date ranges?",
		bottomLine: "Yes, if the order and the dated samples’ links to the layers are secure. A chronological model can give more weight to sets of dates that fit the observed sequence. It cannot independently prove that the layers were interpreted correctly or that each sample belongs to the intended event.",
		stableCore: [
			"Layer order supplies information about which events came first, rather than an independent calendar year.",
			"A model may reveal tension between lab measurements and the expected sequence."
		],
		openQuestions: [
			"Which ordering assumptions are based on excavation records?",
			"Would a different defensible model produce substantially different dates?"
		],
		whatWouldChangeMinds: ["Compare models with and without uncertain ordering assumptions and seek independent checks."],
		misconceptions: ["A narrow modeled interval is not proof that its assumptions were correct."],
		editorSummary: "Secure event order can sharpen dates when combined with calibrated measurements.",
		population: "Archaeological radiocarbon dates combined with stratigraphic sequence information.",
		scope: "Explain the value and limits of chronological modeling.",
		excludedEvidence: ["Exclude treating model output as independent dating evidence for its own assumptions."],
		uncertainty: "Precision and reliability depend on sample association, measurement and model structure.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Radiocarbon Dating and Chronological Modelling: The Bayesian Process", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/the-bayesian-process/", "", "Explains the joint use of calibrated measurements, stratigraphic information and checks on models.", "technical_reference", "supports", checkedAt),
			researchSource("How Do Archeologists Know How Old a Site Is?", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/000/how-do-archeologists-know-how-old-a-site-is.htm", "", "Explains why intact site context and stratigraphy matter for interpreting archaeological dates.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-sunlight-help-set-the-clock-for-the-burial-of-sand",
		title: "Can sunlight help set the clock for the burial of sand?",
		bottomLine: "Yes. Sunlight can empty energy traps in minerals such as quartz. Once grains are buried in darkness, natural radiation slowly fills the traps again. Measuring the stored signal can estimate how long it has been since the grains last received enough light, which often dates burial.",
		stableCore: [
			"This use of optical luminescence estimates sediment burial rather than when the mineral formed.",
			"Grains that were not exposed to enough light before burial can retain earlier signals."
		],
		openQuestions: [
			"Were the grains exposed to enough daylight before burial?",
			"Is there evidence the buried layer was later mixed or exposed?"
		],
		whatWouldChangeMinds: ["Compare the sediment history and replicate ages before interpreting the result as burial time."],
		misconceptions: ["Luminescence dates of sediment are not ages of the individual mineral crystals."],
		editorSummary: "Sunlight can reset a mineral signal used to date how long sediment has been buried.",
		population: "Light-sensitive mineral grains in buried archaeological sediments.",
		scope: "Distinguish sediment burial dating from dating the firing of pottery.",
		excludedEvidence: ["Exclude assuming all sediments reset fully in sunlight during transport."],
		uncertainty: "Partial resetting and uncertain natural radiation rates affect some results.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Scientific Dating of Pleistocene Sites: Scientific Dating Methods", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/scientific-dating-pleistocene-sites/scientific-dating-methods", "", "Explains the last-daylight event for optically stimulated luminescence.", "technical_reference", "supports", checkedAt),
			researchSource("Optically Stimulated Luminescence Dating of Sands Underlying the Gravel Beach Ridges of Dungeness and Camber", "English Heritage", 2005, "https://historicengland.org.uk/research/results/reports/5418/OpticallyStimulatedLuminescence%28OSL%29DatingofSandsUnderlyingtheGravelBeachRidgesofDungenessandCamberSoutheastEnglandUK", "", "Demonstrates dating a sediment deposit from the last sunlight exposure of its grains.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-magnetic-field-help-date-an-archaeological-hearth",
		title: "Can the magnetic field help date an archaeological hearth?",
		bottomLine: "Sometimes. When suitable minerals in a hearth cool after strong heating, they can preserve the direction of Earth’s magnetic field at the time. If the hearth stayed in place, researchers can compare that direction with a regional record to estimate when the last strong firing occurred.",
		stableCore: [
			"The method dates the recorded heating and cooling event, not necessarily when the hearth was built.",
			"A match can permit several time intervals if the field took similar directions more than once."
		],
		openQuestions: [
			"Has the hearth moved or been disturbed since its last firing?",
			"Is there a suitable regional reference curve for comparison?"
		],
		whatWouldChangeMinds: ["Compare the magnetic result with independent dates and the condition of the hearth."],
		misconceptions: ["One magnetic direction does not always identify a unique date."],
		editorSummary: "Fired material that cooled in place can record a field direction useful for dating.",
		population: "Undisturbed heated structures with measurable remanent magnetization.",
		scope: "Explain directional archaeomagnetic dating of a firing event.",
		excludedEvidence: ["Exclude applying the orientation method to dislodged fragments with unknown original positions."],
		uncertainty: "Preservation, magnetic signal and reference coverage affect the date range.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Archaeometallurgy: Guidelines for Best Practice", "Historic England", undefined, "https://historicengland.org.uk/images-books/publications/archaeometallurgy-guidelines-best-practice/heag003-archaeometallurgy-guidelines/", "", "Explains dating furnaces or hearths that cooled in place using past field directions.", "technical_reference", "supports", checkedAt),
			researchSource("Little Furnace Wood: Archaeomagnetic and Radiocarbon Dating", "Historic England", 2008, "https://historicengland.org.uk/research/results/reports/27-2008", "", "Shows multiple possible ranges and an example that could not yield a reliable date.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-chemistry-of-volcanic-ash-link-different-dig-sites",
		title: "Can the chemistry of volcanic ash link different dig sites?",
		bottomLine: "Yes. Glass fragments from an eruption can have a distinctive mix of elements. If ash layers at two sites match in chemistry and fit the rest of the evidence, they may mark the same eruption. That can link the sites’ timelines even when the surrounding layers look different.",
		stableCore: [
			"Chemical similarity is evaluated alongside layer order and other properties of the ash.",
			"Ash moved and deposited again after the eruption does not directly date its new layer to the eruption."
		],
		openQuestions: [
			"Do the glass compositions distinguish this eruption from other possibilities?",
			"Was the ash deposited directly or washed in later?"
		],
		whatWouldChangeMinds: ["Compare the fingerprint, surrounding strata and independent eruption ages before accepting the match."],
		misconceptions: ["Ash layers with similar color need not come from the same eruption."],
		editorSummary: "A securely matched primary ash layer can connect timelines across sites.",
		population: "Archaeological and sedimentary sites containing volcanic ash.",
		scope: "Explain geochemical correlation rather than direct dating of an artifact.",
		excludedEvidence: ["Exclude identifying an eruption from ash appearance alone."],
		uncertainty: "Alteration, mixtures and similar compositions can complicate matches.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("USGS Tephrochronology Project", "U.S. Geological Survey", undefined, "https://www.usgs.gov/centers/gmeg/science/usgs-tephrochronology-tephra-project", "", "Describes chemical fingerprints and their combination with independent chronological information.", "technical_reference", "supports", checkedAt),
			researchSource("Tephrochronology of Owens Lake Sediments", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/of/1993/of93-683/5-chronology/2-tephro/tephro.html", "", "Shows correlations using composition, physical characteristics and stratigraphic position together.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-pottery-styles-help-sort-archaeological-finds-by-age",
		title: "Can pottery styles help sort archaeological finds by age?",
		bottomLine: "Yes. Shapes and decorations can change over time, so collections from reliably ordered deposits can establish a local sequence. A pot found elsewhere can be compared with that sequence. Style usually gives an approximate period, not an exact year of manufacture.",
		stableCore: [
			"Seriation can use patterns in the relative frequencies of pottery types across collections.",
			"Trade, regional differences and long use can place a style outside its most common period."
		],
		openQuestions: [
			"Was the reference sequence built from that region and type of site?",
			"Do independently dated objects or layers support the ordering?"
		],
		whatWouldChangeMinds: ["Check a style-based date against the deposit and independently dated reference groups."],
		misconceptions: ["The same decoration need not have begun or ended everywhere at the same time."],
		editorSummary: "Pottery styles help establish relative order when a suitable local comparison exists.",
		population: "Archaeological pottery assemblages with established regional sequences.",
		scope: "Explain relative dating based on styles and type frequencies.",
		excludedEvidence: ["Exclude assigning an exact date to an isolated piece from its appearance."],
		uncertainty: "Reuse, trade and incomplete sequences can widen the plausible range.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Education: Pottery Sequence Dating", "American Research Center in Egypt, Orange County Chapter", undefined, "https://arceoc.org/education.html", "", "Describes the use of pottery shape and decoration to place assemblages in relative order.", "technical_reference", "supports", checkedAt),
			researchSource("Compound-Specific Radiocarbon Dating of Lipid Residues Preserved in Archaeological Pottery Vessels", "University of Bristol", 2019, "https://research-information.bris.ac.uk/files/189624767/Final_Copy_2019_01_23_Casanova_E_PhD.pdf#page=44", "", "Distinguishes typological sequences and seriation from independent calendar dating.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-dating-a-mineral-crust-above-cave-art-give-the-painting-date",
		title: "Does dating a mineral crust above cave art give the painting date?",
		bottomLine: "No. The date estimates when the mineral crust formed. If the crust truly grew over the paint, the painting must already have been there. The crust can show that the art is at least that old, but it does not say how long before the crust the art was made.",
		stableCore: [
			"A dated crust underneath the paint can instead limit how old the art could be.",
			"The relationship between the sampled layer and the paint must be demonstrated, not assumed from proximity."
		],
		openQuestions: [
			"Is the dated material demonstrably above or below the paint?",
			"Did the crust preserve the isotope record needed for a reliable age?"
		],
		whatWouldChangeMinds: ["Check the layer relationship and independent dates or replicate measurements before accepting the bound."],
		misconceptions: ["A date on a crust is not a direct date on a pigment."],
		editorSummary: "A crust over cave art can establish a minimum age for the art, not its creation year.",
		population: "Cave art with mineral deposits that can be dated and related to the paint.",
		scope: "Distinguish direct dates from bounds based on dated calcite.",
		excludedEvidence: ["Exclude reporting specific cave-art ages or inferring a date when the layer relationship is unclear."],
		uncertainty: "Thin, irregular or altered deposits can make ages harder to interpret.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Uranium-Thorium Dating of Cave Art", "Oxford University Press", undefined, "https://academic.oup.com/edited-volume/28279/chapter-abstract/214426309", "", "Explains how dates from crusts above and below art constrain painting ages.", "technical_reference", "supports", checkedAt),
			researchSource("The Archaeology of Western Arnhem Land’s Rock Art", "ANU Press", undefined, "https://press-files.anu.edu.au/downloads/press/n3991/html/ch01.xhtml?page=5", "", "Discusses minimum ages from overlying calcite and the practical difficulty of thin crusts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-dated-layer-above-a-find-set-the-latest-possible-burial-date",
		title: "Can a dated layer above a find set the latest possible burial date?",
		bottomLine: "Yes, if the dated layer formed after the find was buried and sealed it in place. The find must have been there before the seal formed. The date must be tied to the sealing event itself, not simply to the manufacture of an older object later included in the sealing layer.",
		stableCore: [
			"This upper limit on the calendar date is called a terminus ante quem.",
			"A later pit or other disturbance can place an object underneath a layer without the object having been deposited first."
		],
		openQuestions: [
			"Does the upper layer really seal the find, or is it cut by a later feature?",
			"Does the evidence date when the seal formed or just an object in it?"
		],
		whatWouldChangeMinds: ["Verify the stratigraphic relationship and how the age of the sealing event was established."],
		misconceptions: ["Knowing the age of a loose artifact above a find does not necessarily establish the latest possible date of the find’s burial."],
		editorSummary: "A securely dated seal can constrain how late an underlying deposit formed.",
		population: "Archaeological deposits beneath independently dated sealing features.",
		scope: "Explain the latest possible calendar date for a deposition event.",
		excludedEvidence: ["Exclude assuming apparent depth alone establishes the required sequence."],
		uncertainty: "The time between the underlying burial and sealing can be long.",
		searchDatabases: ["Public archaeology and geoscience guidance, university research repositories and institutional dating references"],
		sources: [
			researchSource("Decoding the Past: The Work of Archaeologists", "Smithsonian Institution", undefined, "https://www.smithsonianeducation.org/images/educators/lesson_plan/decoding_the_past/DecodingThePast.pdf", "", "Distinguishes limits before and after which deposits could have formed.", "technical_reference", "supports", checkedAt),
			researchSource("How Do Archeologists Know How Old a Site Is?", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/000/how-do-archeologists-know-how-old-a-site-is.htm", "", "Explains chronological constraints from documented layer and artifact relationships.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
