import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:39:53.000Z";
const topicSlug = "physics-and-chemistry";

export const windowGlassClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-can-laminated-glass-hold-together-after-it-cracks",
		title: "Why can laminated glass hold together after it cracks?",
		bottomLine: "A sheet of plastic or another bonding material sits between the layers of glass. When a glass layer cracks, many of the pieces can stay attached to that layer instead of falling away. The glass can still be broken even when the pieces stay in place.",
		stableCore: [
			"Lamination changes how fragments are retained; heat treatment changes the glass itself.",
			"A laminate can contain annealed, heat-strengthened or tempered glass."
		],
		openQuestions: [
			"What is the interlayer and which types of glass does it bond?",
			"Did the impact damage the interlayer or detach it from the surrounding assembly?"
		],
		whatWouldChangeMinds: ["Compare tests of the complete laminate and its intended installation."],
		misconceptions: ["Laminated glass is not necessarily unbreakable."],
		editorSummary: "An interlayer can retain fragments even after the glass layers fracture.",
		population: "Laminated architectural glazing.",
		scope: "Explain how bonding between layers affects broken fragments.",
		excludedEvidence: ["Exclude predicting whether a broken panel is safe to leave in place."],
		uncertainty: "Retention depends on the laminate construction, damage and support.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("SunGuard: Build with Light", "Guardian Glass", undefined, "https://www.glass.org/sites/default/files/2020-09/sunguard_-_build_with_light.pdf", "", "Describes fragment adhesion to the plastic interlayer and the use of different glass types.", "technical_reference", "supports", checkedAt),
			researchSource("Engineering Standards Manual", "National Glass Association", 2019, "https://www.glass.org/sites/default/files/2019-10/EngineeringStandardsManual_2019_pw.pdf", "", "Distinguishes laminating heat-treated lites from heat treatment alone.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-heat-strengthened-glass-the-same-as-fully-tempered-glass",
		title: "Is heat-strengthened glass the same as fully tempered glass?",
		bottomLine: "No. Both are made by heating and cooling the glass, but fully tempered glass is made with more compression at its surface. The two can break in different patterns. A heat-treated label by itself does not tell you which category a product meets.",
		stableCore: [
			"Heat strengthening and full tempering target different levels of surface compression.",
			"A separate test or mark can be needed to establish that a glazing product meets an impact standard."
		],
		openQuestions: [
			"Does the product documentation state heat strengthened or fully tempered?",
			"Does it list a specific impact or safety classification, if one is relevant?"
		],
		whatWouldChangeMinds: ["Check the manufacturer’s test designation for the actual product."],
		misconceptions: ["Heat treated does not specify a single strength or breakage pattern."],
		editorSummary: "Heat strengthening and full tempering are distinct treatments.",
		population: "Heat-treated architectural flat glass.",
		scope: "Distinguish heat treatment categories and separate product certifications.",
		excludedEvidence: ["Exclude determining legal suitability for a particular installation."],
		uncertainty: "Exact performance depends on the product and applicable testing method.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("Engineering Standards Manual", "National Glass Association", 2019, "https://www.glass.org/sites/default/files/2019-10/EngineeringStandardsManual_2019_pw.pdf", "", "Defines heat-strengthened and fully tempered glass as separate categories and notes certification distinctions.", "technical_reference", "supports", checkedAt),
			researchSource("SunGuard: Build with Light", "Guardian Glass", undefined, "https://www.glass.org/sites/default/files/2020-09/sunguard_-_build_with_light.pdf", "", "Describes differences in strength and breakage between the products.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-newly-formed-glass-sometimes-cooled-slowly",
		title: "Why is newly formed glass sometimes cooled slowly?",
		bottomLine: "Slow, controlled cooling lets temperatures even out within the piece while the glass can still relax. If different parts cool and contract at different times, the finished object can retain internal stress. This controlled cooling is called annealing.",
		stableCore: [
			"Thick and thin portions can cool at different rates.",
			"Annealing reduces unwanted internal stress and serves a different purpose from tempering."
		],
		openQuestions: [
			"Does the piece have sections of different thickness?",
			"Is the process meant to relieve residual stress or to create surface compression?"
		],
		whatWouldChangeMinds: ["Check the documented treatment and the finished object’s residual stress."],
		misconceptions: ["Annealing does not mean every manufacturing process is intended to leave glass in surface compression."],
		editorSummary: "Annealing helps reduce stresses left by uneven cooling.",
		population: "Glass objects cooled after hot forming.",
		scope: "Explain the purpose of annealing without giving production settings.",
		excludedEvidence: ["Exclude assigning a cooling schedule to an individual piece."],
		uncertainty: "The relevant rates depend on the glass and the shape of the object.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("Annealing", "Corning Museum of Glass", undefined, "https://allaboutglass.cmog.org/definition/annealing", "", "Defines annealing and explains the effect of cooling too quickly.", "technical_reference", "supports", checkedAt),
			researchSource("Why Must Glass Be Cooled Slowly?", "Corning Museum of Glass", undefined, "https://info.cmog.org/node/541", "", "Explains why reducing temperature differences during cooling reduces strain.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-glass-be-strengthened-by-changing-ions-at-the-surface",
		title: "Can glass be strengthened by changing ions at the surface?",
		bottomLine: "Yes. Some glasses can be treated so that larger ions replace smaller ones near the surface. The larger ions crowd the surface layer into compression, making it harder for a shallow crack to open under the same applied load.",
		stableCore: [
			"This is a chemical treatment, distinct from creating compression by rapidly cooling heated glass.",
			"The compression layer can help a glass retain strength after minor damage; it does not eliminate the possibility of breaking."
		],
		openQuestions: [
			"Was the glass composition designed for ion exchange?",
			"How deep is the damaged region relative to the strengthened layer?"
		],
		whatWouldChangeMinds: ["Check the documented process and measured strength before and after representative damage."],
		misconceptions: ["Chemically strengthened glass can still scratch or break."],
		editorSummary: "Ion exchange can create a compressed layer without full thermal tempering.",
		population: "Chemically strengthened glass with ion exchange near the surface.",
		scope: "Describe the mechanism without specifying a production recipe.",
		excludedEvidence: ["Exclude using treatment labels to predict an individual screen’s drop performance."],
		uncertainty: "Strength depends on composition, stress profile, damage and load.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("The Secret of Tough Glass: Ion Exchange", "Corning", undefined, "https://www.corning.com/worldwide/en/innovation/the-glass-age/science-of-glass/the-secret-of-tough-glass-ion-exchange.html", "", "Explains replacement of smaller ions and formation of surface compression.", "technical_reference", "supports", checkedAt),
			researchSource("History of Strengthening Glass", "Corning", undefined, "https://www.corning.com/cala/en/innovation/materials-science/glass/history-strengthening-glass.html", "", "Provides historical and technical context for chemical strengthening as a distinct method.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-borosilicate-glass-usually-tolerate-temperature-changes-better",
		title: "Why does borosilicate glass usually tolerate temperature changes better?",
		bottomLine: "It usually expands and contracts less than ordinary soda-lime glass when its temperature changes. So when one part heats or cools faster than another, the parts tend to pull against each other less. That improves resistance to thermal shock without making the glass immune to breakage.",
		stableCore: [
			"The comparison concerns expansion of common compositions, not all possible formulations.",
			"Shape, thickness and flaws still influence whether a particular piece cracks."
		],
		openQuestions: [
			"What glass composition is documented for the piece?",
			"Was the heating even or localized?"
		],
		whatWouldChangeMinds: ["Compare tested thermal-shock performance for the actual composition and shape."],
		misconceptions: ["A product’s brand name alone does not establish the glass composition or safe temperature range."],
		editorSummary: "Lower thermal expansion can reduce stress during uneven temperature changes.",
		population: "Common borosilicate and soda-lime glasses.",
		scope: "Explain thermal expansion and thermal-shock resistance.",
		excludedEvidence: ["Exclude recommending temperature limits or handling procedures for any vessel."],
		uncertainty: "Different formulations, damage and geometry can change performance.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("The Science Behind Pyrex Glass", "Corning Museum of Glass", undefined, "https://pyrex.cmog.org/content/science-behind-pyrex-glass", "", "Explains the lower expansion of common borosilicate compared with soda-lime glass.", "technical_reference", "supports", checkedAt),
			researchSource("Does Glass Break If It Gets Too Hot or Too Cold?", "Corning Museum of Glass", 2024, "https://libanswers.cmog.org/faq/364291", "", "Explains how uneven temperatures and flaws affect breakage.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-uneven-sunlight-put-stress-on-a-window-pane",
		title: "Can uneven sunlight put stress on a window pane?",
		bottomLine: "Yes. A part of the pane warmed by sunlight can try to expand more than a cooler part of the same pane. That difference can create tensile stress. This can contribute to cracking even when no object strikes the glass.",
		stableCore: [
			"Shading, edge conditions and how much solar energy the glass absorbs matter.",
			"Thermal stress is one possible cause of breakage; it is not a diagnosis from the crack alone."
		],
		openQuestions: [
			"Was there a temperature contrast across the pane?",
			"Do other signs point to mechanical damage or another cause?"
		],
		whatWouldChangeMinds: ["Look at conditions before failure and inspect the glass and its support before attributing the crack."],
		misconceptions: ["Glass need not reach one universal high temperature for uneven heating to create stress."],
		editorSummary: "Temperature differences across a pane can create stress without an impact.",
		population: "Building glazing exposed to uneven heating or shading.",
		scope: "Explain one mechanism of thermal stress in glazing.",
		excludedEvidence: ["Exclude diagnosing an individual crack or recommending a replacement type."],
		uncertainty: "Risk depends on the assembly, edges, energy absorption and existing defects.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("Does Glass Break If It Gets Too Hot or Too Cold?", "Corning Museum of Glass", 2024, "https://libanswers.cmog.org/faq/364291", "", "Explains how temperature differences produce stress and open existing flaws.", "technical_reference", "supports", checkedAt),
			researchSource("Thermal Stress in Heat-Treated Spandrel Applications", "National Glass Association", 2024, "https://members.glass.org/cvweb/cgi-bin/msascartdll.dll/ProductInfo?productcd=THERMALSTRESS", "", "Documents solar-induced thermal stress as a relevant failure mechanism in glazing.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-clear-window-coating-reduce-heat-transfer",
		title: "Can a clear window coating reduce heat transfer?",
		bottomLine: "Yes. A low-emissivity coating can reduce the exchange of heat by infrared radiation while letting visible light through. A window can look clear while transferring less heat in this way. Different coatings can admit different amounts of solar energy.",
		stableCore: [
			"Visible appearance alone does not give the coating’s infrared properties.",
			"The window still transfers heat through other paths, including its frame."
		],
		openQuestions: [
			"Is the coating designed for lower heat loss, lower solar heat gain or both?",
			"What does the complete window’s rating show?"
		],
		whatWouldChangeMinds: ["Compare certified ratings for windows with the relevant coating, frame and glazing."],
		misconceptions: ["A low-emissivity coating need not act like a dark tint."],
		editorSummary: "Visible light and infrared heat transfer can respond differently to a thin coating.",
		population: "Low-emissivity coatings on building windows.",
		scope: "Explain selective radiation control rather than recommending a specific purchase.",
		excludedEvidence: ["Exclude estimating savings without information about the building and climate."],
		uncertainty: "Coating placement and glazing design affect the final performance.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("High-Performance Window Systems: Glass", "U.S. Department of Energy", undefined, "https://bsesc.energy.gov/energy-basics/high-performance-window-systems-glass", "", "Identifies low-emissivity coatings as a way to reduce heat transfer through glazing.", "technical_reference", "supports", checkedAt),
			researchSource("Measure Guideline: Energy-Efficient Window Performance and Selection", "U.S. Department of Energy", 2012, "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_windows.pdf", "", "Explains how window coatings change heat transfer and solar transmission.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-low-window-u-factor-also-mean-low-solar-heat-gain",
		title: "Does a low window U-factor also mean low solar heat gain?",
		bottomLine: "Not necessarily. U-factor describes heat transfer driven by a temperature difference. The solar heat gain coefficient describes the fraction of incoming solar energy that becomes heat indoors. Two windows can have similar U-factors while admitting different amounts of solar heat.",
		stableCore: [
			"Lower U-factor means lower temperature-driven heat transfer under the rating conditions.",
			"Solar gain varies with sunlight and orientation; the rating lets products be compared under defined conditions."
		],
		openQuestions: [
			"Do both ratings describe the whole product?",
			"Is the comparison about retaining indoor heat or limiting heat from sunlight?"
		],
		whatWouldChangeMinds: ["Compare both labeled ratings for the same product under the intended conditions."],
		misconceptions: ["A single thermal rating does not describe all window heat flows."],
		editorSummary: "U-factor and solar heat gain coefficient quantify different effects.",
		population: "Residential windows carrying comparable energy ratings.",
		scope: "Distinguish temperature-driven heat transfer from solar heat gain.",
		excludedEvidence: ["Exclude choosing a window based on one rating alone."],
		uncertainty: "Climate, orientation, shading and installation affect real performance.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("Purchasing Energy-Efficient Residential Windows, Doors, and Skylights", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-residential-windows-doors-and-skylights", "", "Defines U-factor and solar heat gain coefficient separately for residential products.", "technical_reference", "supports", checkedAt),
			researchSource("Measure Guideline: Energy-Efficient Window Performance and Selection", "U.S. Department of Energy", 2012, "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_windows.pdf", "", "Shows how glazing and coatings can vary the two ratings separately.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-center-of-glass-insulation-describe-the-whole-window",
		title: "Does center-of-glass insulation describe the whole window?",
		bottomLine: "No. The glass near the center may insulate differently from the frame or the spacer at the edge. A whole-window rating accounts for those parts too. Two windows with similar center-glass performance can have different overall heat loss.",
		stableCore: [
			"A spacer can create a more conductive path near the edge of an insulated glass unit.",
			"For a fair product comparison, check that both ratings use the same boundary."
		],
		openQuestions: [
			"Is the quoted U-factor for the center, the complete glazing unit or the whole product?",
			"Are the frames and spacers comparable?"
		],
		whatWouldChangeMinds: ["Use a whole-product rating when comparing finished windows."],
		misconceptions: ["A favorable center value does not describe every part of the opening."],
		editorSummary: "Frames and edges can change whole-window performance even when the middle of the glass is the same.",
		population: "Framed residential windows and insulating glazing units.",
		scope: "Explain the difference between center and product thermal ratings.",
		excludedEvidence: ["Exclude inferring heat loss for a specific installed window from center data alone."],
		uncertainty: "Window dimensions and frame design influence the whole-product value.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("Measure Guideline: Energy-Efficient Window Performance and Selection", "U.S. Department of Energy", 2012, "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_windows.pdf", "", "Explains heat transfer through spacers and the effect of frame and edge details.", "technical_reference", "supports", checkedAt),
			researchSource("Purchasing Energy-Efficient Residential Windows, Doors, and Skylights", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-residential-windows-doors-and-skylights", "", "Describes insulation measures for the glass, gas fill, frame and sash.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-fog-between-window-panes-mean-the-same-thing-as-room-side-condensation",
		title: "Does fog between window panes mean the same thing as condensation on the room side?",
		bottomLine: "No. Room-side condensation can form when humid indoor air meets cold glass. Persistent moisture between the panes of a sealed unit points instead to moisture getting into that unit, often because its seal has failed. The location of the water matters.",
		stableCore: [
			"Condensation on an accessible surface and fog inside a sealed gap have different explanations.",
			"Window edges may be colder than the center and can show room-side moisture first."
		],
		openQuestions: [
			"Can the moisture be wiped from an exposed surface?",
			"Is the assembly a factory-sealed insulating unit or a separate storm-window system?"
		],
		whatWouldChangeMinds: ["Identify the surface where the moisture appears and confirm the type of window before diagnosing it."],
		misconceptions: ["A fogged window does not always indicate the same moisture problem."],
		editorSummary: "Where condensation appears helps distinguish a cold surface from moisture inside a sealed unit.",
		population: "Double-pane windows, especially factory-sealed insulating units.",
		scope: "Distinguish room-side condensation from persistent fog within a sealed unit.",
		excludedEvidence: ["Exclude diagnosing moisture trapped between nonsealed storm-window layers under the same rule."],
		uncertainty: "Condensation can vary with weather and indoor humidity.",
		searchDatabases: ["Public building energy manuals, materials-science references and glass industry technical guidance"],
		sources: [
			researchSource("Measure Guideline: Wood Window Repair, Rehabilitation, and Replacement", "U.S. Department of Energy", 2012, "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_wood_windows.pdf", "", "Identifies fogging between the lites as an indicator of insulating-glass seal failure.", "technical_reference", "supports", checkedAt),
			researchSource("Purchasing Energy-Efficient Residential Windows, Doors, and Skylights", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-residential-windows-doors-and-skylights", "", "Explains condensation resistance as a rating for moisture forming on the interior surface.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
