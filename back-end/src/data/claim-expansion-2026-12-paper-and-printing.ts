import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:34:34.000Z";
const topicSlug = "physics-and-chemistry";

export const paperAndPrintingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-two-kinds-of-paper-labeled-24-pounds-weigh-the-same-per-sheet",
		title: "Do two kinds of paper labeled 24 pounds weigh the same per sheet?",
		bottomLine: "No. In U.S. paper labeling, some weights in pounds refer to a stack of sheets cut to a standard size for that grade. Bond and text papers use different standard sheet sizes. Two sheets cut to the same size can therefore weigh different amounts even when both labels show the same number of pounds.",
		stableCore: [
			"Pounds on the label refer to a reference stack and sheet size, not the weight of one sheet.",
			"Grams per square meter compare mass per area without relying on the grade’s reference sheet size."
		],
		openQuestions: [
			"Do the labels specify the same paper grade?",
			"Do both packages also report grams per square meter?"
		],
		whatWouldChangeMinds: ["Compare the area-based weights for sheets of different grades."],
		misconceptions: ["Identical pound markings across grades do not establish identical sheet weights."],
		editorSummary: "Pounds on the label refer to a reference stack and sheet size, not the weight of one sheet.",
		population: "U.S. paper stocks labeled with traditional pound basis weights.",
		scope: "Explain why the paper grade matters when comparing pound labels.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Labels may also include a metric value that makes the comparison clearer.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Helpful Facts About Paper", "Xerox", undefined, "https://download.support.xerox.com/pub/docs/DocuPrint_100_100MX/userdocs/any-os/en/HelpfulFactsAboutPaper.pdf", "", "Shows why equal pound ratings for bond and offset do not imply equal weight.", "technical_reference", "supports", checkedAt),
			researchSource("Paper Guide", "Xerox", undefined, "https://download.support.xerox.com/pub/docs/NV_EA_DPS/userdocs/any-os/en/PaperGuide8", "", "Explains the use of grade-specific basic sizes and an area-based metric weight.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-paper-fold-equally-well-in-both-directions",
		title: "Does paper fold equally well in both directions?",
		bottomLine: "Often no. Machine-made papers can have more fibers aligned along one direction, called the grain. Sheets generally bend and fold more readily when the fold runs parallel to the grain. A fold across it can be rougher, especially on thick paper.",
		stableCore: [
			"A single sheet can bend differently when turned a quarter-turn.",
			"The effect is often easier to notice on card and other stiffer papers."
		],
		openQuestions: [
			"Does the crease run along or across the grain?",
			"Are the samples comparable in thickness and finish?"
		],
		whatWouldChangeMinds: ["Compare folds made in both directions on samples from the same sheet."],
		misconceptions: ["The grain follows the fiber orientation, not necessarily the longest dimension of a cut sheet."],
		editorSummary: "A single sheet can bend differently when turned a quarter-turn.",
		population: "Machine-made paper with a preferred fiber direction.",
		scope: "Explain how grain affects folding.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Fiber orientation and coating strength vary across papers.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Paper: Library Preservation and Conservation Tutorial", "Cornell University Library", undefined, "https://chinapreservationtutorial.library.cornell.edu/content/paper/", "", "Describes how manufacturing aligns fibers and affects bending along and across grain.", "technical_reference", "supports", checkedAt),
			researchSource("Conservation of Paper Materials: Minor Repair", "National Diet Library", undefined, "https://www.ndl.go.jp/file/en/preservation/manual/1_Whole_text.pdf", "", "Discusses paper grain as a property relevant to paper handling and repair.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-one-damp-corner-make-a-sheet-of-paper-wrinkle",
		title: "Why can one damp corner make a sheet of paper wrinkle?",
		bottomLine: "Paper takes up moisture and expands. If one part gets wetter than the rest, the regions expand by different amounts and the sheet can buckle into waves. Drying may leave some distortion, especially if the paper absorbed a lot of water.",
		stableCore: [
			"Unequal moisture causes different parts of one sheet to change size differently.",
			"Wrinkling from uneven moisture is often called cockling."
		],
		openQuestions: [
			"Did just one side or region get wet?",
			"Did the shape change after the sheet dried?"
		],
		whatWouldChangeMinds: ["Check whether the wrinkles correspond to the wet area and its boundaries."],
		misconceptions: ["Paper can wrinkle even if it does not tear or lose visible fibers."],
		editorSummary: "Unequal moisture causes different parts of one sheet to change size differently.",
		population: "Sheets of paper exposed unevenly to moisture.",
		scope: "Explain why uneven swelling can cause cockling.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Paper type, sizing, coatings and drying conditions affect the result.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Salvaging Wet Collections: How to Air-Dry Collections", "Library of Congress", undefined, "https://guides.loc.gov/wet-collections/air-dry", "", "Describes expansion, cockling and warping associated with partial wetting and drying.", "technical_reference", "supports", checkedAt),
			researchSource("Paper Basics", "Texas State Library and Archives Commission", undefined, "https://www.tsl.texas.gov/arc/preserve/paper.html", "", "Explains how rapidly paper absorbs water and how that can distort it.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-acid-free-label-guarantee-that-paper-will-last-indefinitely",
		title: "Does an acid-free label guarantee that paper will last indefinitely?",
		bottomLine: "No. Low acidity helps slow one kind of damage, but it does not tell you how strong the paper is, what its other ingredients are or how it will be stored. Permanence standards consider several properties, and light, heat and moisture can still damage the finished item.",
		stableCore: [
			"A paper’s measured pH is only one property relevant to permanence.",
			"Alkaline reserve helps neutralize acids that reach or form in the paper."
		],
		openQuestions: [
			"Does the product specify a permanence standard or only an acid-free claim?",
			"What exposure to light, heat and humidity is expected?"
		],
		whatWouldChangeMinds: ["Use the applicable standard and storage conditions alongside the label."],
		misconceptions: ["Acid-free paper can still become damaged or discolored."],
		editorSummary: "A paper’s measured pH is only one property relevant to permanence.",
		population: "Paper labeled acid-free or intended for long-term collections.",
		scope: "Distinguish initial acidity from long-term durability.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "No material specification predicts the exact lifetime of an individual sheet.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Preservation FAQ: Paper", "Library of Congress", undefined, "https://www.loc.gov/preservation/about/faqs/paper.html", "", "Lists criteria for permanent paper beyond pH, including alkaline reserve and strength.", "technical_reference", "supports", checkedAt),
			researchSource("The Deterioration and Preservation of Paper", "Library of Congress", undefined, "https://www.loc.gov/preservation/care/deterioratebrochure", "", "Explains how acidity, temperature and moisture affect paper aging.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-visible-light-fade-a-print-behind-uv-filtering-glass",
		title: "Can visible light fade a print behind UV-filtering glass?",
		bottomLine: "Yes. A UV filter reduces exposure to ultraviolet light, but visible light still reaches the print and can fade sensitive inks or change the paper. How much damage occurs depends partly on light intensity and how long the print is exposed.",
		stableCore: [
			"Light damage accumulates over time.",
			"Different colors and papers can respond differently to the same exposure."
		],
		openQuestions: [
			"What amount of visible light reaches the print?",
			"How sensitive are the ink and paper to light?"
		],
		whatWouldChangeMinds: ["Compare exposure duration and brightness as well as the type of glazing."],
		misconceptions: ["Blocking UV does not remove all risk of light damage."],
		editorSummary: "Visible light can cause cumulative fading even when ultraviolet light is filtered out.",
		population: "Paper and prints displayed behind UV-filtering glazing.",
		scope: "Distinguish UV protection from protection against all light damage.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "The fading rate depends on the material and the illumination.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Limiting Light Damage", "Library of Congress", undefined, "https://www.loc.gov/preservation/care/light.html", "", "Explains that visible light can damage collections even after UV is removed.", "technical_reference", "supports", checkedAt),
			researchSource("Paper Basics", "Texas State Library and Archives Commission", undefined, "https://www.tsl.texas.gov/arc/preserve/paper.html", "", "Describes the permanence of light damage to printed records and paper.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-thermal-receipt-fade-without-anyone-rubbing-it",
		title: "Why can a thermal receipt fade without anyone rubbing it?",
		bottomLine: "Many receipts are printed by heating a coating that changes color, not by depositing conventional ink. Over time the image can fade or the surrounding sheet can darken. This can happen even if the receipt was never rubbed.",
		stableCore: [
			"Thermal printing depends on the stability of the coated sheet.",
			"Heat and light can affect the image after printing."
		],
		openQuestions: [
			"Was the receipt made on direct thermal paper?",
			"Did the text lighten or did the rest of the paper darken?"
		],
		whatWouldChangeMinds: ["Compare the remaining text with a photograph or copy made while it was legible."],
		misconceptions: ["No rubbing is needed for a thermally printed receipt to lose contrast."],
		editorSummary: "Thermal printing depends on the stability of the coated sheet.",
		population: "Direct thermal paper used for receipts and similar records.",
		scope: "Explain how receipt images become hard to read.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Thermal paper formulations and exposure histories vary.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Preservation of Facsimile Transmissions That Are Federal Records", "U.S. National Archives", 1996, "https://www.archives.gov/records-mgmt/bulletins/1996/96-03.html", "", "Describes both fading and background darkening on thermal papers.", "technical_reference", "supports", checkedAt),
			researchSource("Case Study: Preservation Photocopying", "Smithsonian Institution Archives", undefined, "https://siarchives.si.edu/what-we-do/preservation/preservation-photcopying", "", "Identifies thermal receipts and faxes as examples of unstable printed documents.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-brighter-paper-necessarily-hide-printing-on-the-other-side",
		title: "Does a brighter paper necessarily hide printing on the other side?",
		bottomLine: "No. Brightness measures how much blue light the paper reflects under specified conditions. Opacity measures how well it hides what is behind it. A sheet can look bright while still letting printing on the reverse show through.",
		stableCore: [
			"Brightness and opacity are separate optical properties.",
			"The ability to obscure a background is not described by blue reflectance alone."
		],
		openQuestions: [
			"Does the specification list both brightness and opacity?",
			"Is the show-through from a printed reverse side or the color of the backing?"
		],
		whatWouldChangeMinds: ["Compare opacity rather than brightness when the goal is to hide a printed reverse side."],
		misconceptions: ["A high brightness rating does not guarantee high opacity."],
		editorSummary: "Brightness and opacity are separate optical properties.",
		population: "Printing papers used for one-sided or two-sided prints.",
		scope: "Distinguish reflectance from the ability to obscure a backing.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Actual show-through also depends on how heavily each side is printed.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Brightness of Pulp, Paper and Paperboard: TAPPI T 452", "TAPPI", undefined, "https://imisrise.tappi.org/TAPPI/Products/01/T/0104T452.aspx", "", "Defines paper brightness using reflectance at a specified blue wavelength.", "technical_reference", "supports", checkedAt),
			researchSource("Opacity of Paper: TAPPI T 425", "TAPPI", undefined, "https://imisrise.tappi.org/TAPPI/Products/01/T/0104T425.aspx", "", "Describes an opacity test based on the sheet’s response over different backings.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-the-brightness-and-whiteness-ratings-on-paper-the-same",
		title: "Are the brightness and whiteness ratings on paper the same?",
		bottomLine: "No. A paper brightness test focuses on reflected blue light. A whiteness test uses a broader description of the paper’s apparent color under a specified light source. Papers can have similar brightness ratings and different tints or whiteness values.",
		stableCore: [
			"Brightness can be measured around a specified wavelength of light.",
			"CIE whiteness incorporates color as well as reflectance under a specified illuminant."
		],
		openQuestions: [
			"Which standard produced the rating?",
			"What light source was used in the measurement?"
		],
		whatWouldChangeMinds: ["Compare numbers from the same standard rather than treating brightness and whiteness as interchangeable."],
		misconceptions: ["Whiteness and brightness values are not two names for the same rating."],
		editorSummary: "Brightness can be measured around a specified wavelength of light.",
		population: "Printing paper measured for optical brightness and whiteness.",
		scope: "Distinguish the metric for blue reflectance from a broader color metric.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "The result can change with the instrument and the illumination used.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Brightness of Pulp, Paper and Paperboard: TAPPI T 452", "TAPPI", undefined, "https://imisrise.tappi.org/TAPPI/Products/01/T/0104T452.aspx", "", "Defines a directional paper brightness measure at 457 nanometers.", "technical_reference", "supports", checkedAt),
			researchSource("CIE Whiteness and Tint of Paper and Paperboard", "TAPPI", undefined, "https://www.tappi.org/contentassets/58af997fbe9b4f40a7545ee183554082/t562-b-2-d-1-sarg.pdf", "", "Defines CIE whiteness and tint and discusses how lighting affects the measurement.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-the-same-white-paper-look-bluer-under-some-lights",
		title: "Why can the same white paper look bluer under some lights?",
		bottomLine: "Some papers contain optical brighteners. These absorb ultraviolet light and give off some of that energy as visible blue light. A light source with more usable ultraviolet can make the sheet look bluer than another source does.",
		stableCore: [
			"Fluorescence adds blue light to what the paper normally reflects.",
			"Optical brighteners are used to offset an underlying yellowish tint."
		],
		openQuestions: [
			"Does the paper contain a fluorescent whitening agent?",
			"Do the two sources differ in their ultraviolet content?"
		],
		whatWouldChangeMinds: ["Compare the sheet under different lighting with a known paper that lacks brighteners."],
		misconceptions: ["A change in color under a different lamp is not necessarily evidence that the paper aged."],
		editorSummary: "Fluorescence adds blue light to what the paper normally reflects.",
		population: "Printing papers containing optical brighteners.",
		scope: "Explain why paper color can change with the lighting used.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Reflected color can also vary with the visible spectrum of the light source.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("CIE Whiteness and Tint of Paper and Paperboard", "TAPPI", undefined, "https://www.tappi.org/contentassets/58af997fbe9b4f40a7545ee183554082/t562-b-2-d-1-sarg.pdf", "", "Discusses how whitening agents and illuminating conditions affect paper appearance.", "technical_reference", "supports", checkedAt),
			researchSource("Brightness of Pulp, Paper and Paperboard: TAPPI T 452", "TAPPI", undefined, "https://imisrise.tappi.org/TAPPI/Products/01/T/0104T452.aspx", "", "Defines a standardized blue reflectance measurement rather than an unqualified visual property.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-inkjet-lines-look-sharp-on-one-paper-and-fuzzy-on-another",
		title: "Why can inkjet lines look sharp on one paper and fuzzy on another?",
		bottomLine: "Liquid ink may spread sideways or soak deeper depending on the paper’s surface and coating. A coating designed for the ink can control where droplets go. The same printer can therefore make noticeably different edges on different papers.",
		stableCore: [
			"The paper surface can control ink spreading without any change to image resolution.",
			"Ink, paper and print settings work together."
		],
		openQuestions: [
			"Were the printer settings and ink kept the same?",
			"Was one surface treated for inkjet printing?"
		],
		whatWouldChangeMinds: ["Print the same pattern on both paper types under otherwise comparable settings."],
		misconceptions: ["A fuzzy edge does not by itself show that the digital image had too few pixels."],
		editorSummary: "The paper surface can control ink spreading without any change to image resolution.",
		population: "Inkjet prints made on different paper surfaces.",
		scope: "Explain paper-dependent edge sharpness without conflating it with resolution.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Ink formulations and coating combinations differ.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Progress and Trends in Ink-Jet Printing Technology", "Society for Imaging Science and Technology", undefined, "https://www.imaging.org/IST/IST/Resources/Tutorials/Inkjet.aspx", "", "Explains how ink droplets spread and penetrate paper and how coatings change that behavior.", "technical_reference", "supports", checkedAt),
			researchSource("Influence of Pigment Particle Size and Pigment Ratio on Printability of Glossy Ink Jet Paper Coatings", "Journal of Imaging Science and Technology", undefined, "https://library.imaging.org/admin/apis/public/api/ist/website/downloadArticle/jist/49/1/art00008", "", "Studies how different inkjet paper coatings influence printing results.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-corrugated-cardboard-stiff-without-being-solid-all-the-way-through",
		title: "Why is corrugated cardboard stiff without being solid all the way through?",
		bottomLine: "The wavy middle layer holds two outer sheets apart. When the board bends, these outer layers carry much of the push and pull. Separating them increases bending stiffness without filling the entire space with paper.",
		stableCore: [
			"The corrugations help the outer sheets act together.",
			"The board can be much stiffer in one direction than in another."
		],
		openQuestions: [
			"Which direction do the corrugations run?",
			"Are the outer sheets bonded firmly to the middle?"
		],
		whatWouldChangeMinds: ["Compare the board in both bending directions and account for the flute shape."],
		misconceptions: ["The gaps in corrugated board do not mean they contribute nothing to the structure."],
		editorSummary: "The corrugations help the outer sheets act together.",
		population: "Corrugated board with liners and a fluted middle layer.",
		scope: "Explain how layer spacing and geometry create stiffness.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Stiffness also depends on the paper quality, bonding and flute direction.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Full-Field Measurements in the Edge Crush Test of a Corrugated Board", "Materials", 2021, "https://pmc.ncbi.nlm.nih.gov/articles/PMC8199211/", "", "Analyzes corrugated board as a layered structure with geometry-dependent mechanical behavior.", "technical_reference", "supports", checkedAt),
			researchSource("Cardboard Architecture Literature Review on Components and Performances", "Architecture", 2026, "https://www.mdpi.com/2673-8945/6/2/61", "", "Reviews the effect of corrugated board construction on strength and stiffness.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-edge-crush-rating-tell-you-exactly-how-much-a-cardboard-box-will-hold",
		title: "Does an edge crush rating tell you exactly how much a cardboard box will hold?",
		bottomLine: "No. An edge crush test measures a strip of corrugated board pushed on its cut edges. A finished box can fail in different ways depending on its dimensions, folds and construction. A box compression test measures the assembled box under its own test conditions.",
		stableCore: [
			"Board strength is one input to predicting box strength.",
			"A box compression result is still limited to the test setup and does not automatically give a safe stacking load."
		],
		openQuestions: [
			"Was the sample a strip of board or a whole box?",
			"Were the humidity and loading direction comparable?"
		],
		whatWouldChangeMinds: ["Use results for the assembled box when the question is how that box performs."],
		misconceptions: ["The number from an edge crush test is not the number of pounds a finished box can carry."],
		editorSummary: "Board strength is one input to predicting box strength.",
		population: "Corrugated board and containers evaluated in compression.",
		scope: "Distinguish a material test from a test of the assembled package.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "Package dimensions, folds, handling and storage conditions can change performance.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Full-Field Measurements in the Edge Crush Test of a Corrugated Board", "Materials", 2021, "https://pmc.ncbi.nlm.nih.gov/articles/PMC8199211/", "", "Describes the edge crush test on a sample of board.", "technical_reference", "supports", checkedAt),
			researchSource("Cardboard Architecture Literature Review on Components and Performances", "Architecture", 2026, "https://www.mdpi.com/2673-8945/6/2/61", "", "Distinguishes edge crush and box compression as tests of different structural properties.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-humid-air-weaken-cardboard-even-if-it-never-gets-splashed",
		title: "Can humid air weaken cardboard even if it never gets splashed?",
		bottomLine: "Yes. Paper fibers can take up moisture from humid air. Corrugated board can then become less stiff and resist compression less well, even without direct contact with liquid water.",
		stableCore: [
			"Air humidity affects how much moisture the board contains.",
			"Test results for dry board may not represent the same board after humid storage."
		],
		openQuestions: [
			"How long was the board exposed to humid air?",
			"Were the two samples conditioned separately before the test?"
		],
		whatWouldChangeMinds: ["Compare samples after they have adjusted to the conditions in which the board will be used."],
		misconceptions: ["A box does not have to be visibly wet for moisture to affect its strength."],
		editorSummary: "Air humidity affects how much moisture the board contains.",
		population: "Corrugated paperboard exposed to different relative humidity levels.",
		scope: "Explain moisture uptake from air and its effect on board mechanics.",
		excludedEvidence: ["Exclude assuming the same result for an unmeasured paper or finished item."],
		uncertainty: "The size of the effect depends on the board, the duration and the conditions.",
		searchDatabases: ["Library and archives conservation guidance, printing and paper standards, and published packaging research"],
		sources: [
			researchSource("Impact of Temperature and Humidity on Key Mechanical Properties of Corrugated Board", "Applied Sciences", 2024, "https://www.mdpi.com/2076-3417/14/24/12012", "", "Measures different mechanical properties under controlled humidity and temperature.", "technical_reference", "supports", checkedAt),
			researchSource("Humidity Effect on Compressive Deformation and Failure of Recycled and Virgin Layered Corrugated Paperboard Structures", "Composites Part B: Engineering", 2013, "https://www.sciencedirect.com/science/article/abs/pii/S1359836812003666", "", "Reports that higher humidity reduced compressive strength and stiffness in the tested boards.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
