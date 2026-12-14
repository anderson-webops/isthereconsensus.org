import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:11:30.000Z";
const topicSlug = "physics-and-chemistry";

export const lightingMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-two-lamps-with-the-same-lumens-put-the-same-light-on-a-desk",
		title: "Do two lamps with the same lumens put the same light on a desk?",
		bottomLine: "Not necessarily. Lumens describe how much visible light a lamp emits overall. Lux describes how much light falls on each square meter of the desk. Lamp position and how the fixture directs the light can make those values differ.",
		stableCore: [
			"Light can be spread across a room or concentrated on a small task area.",
			"The same desk can have different lux readings at its center and edges."
		],
		openQuestions: [
			"How far away is each lamp and where does it aim?",
			"Is the reading taken at the same position and angle on the desk?"
		],
		whatWouldChangeMinds: ["Measure illuminance on the same work surface under comparable ambient conditions."],
		misconceptions: ["A lumen number on a package is not a reading of light on a particular surface."],
		editorSummary: "Light output and light delivered to a task surface are different measurements.",
		population: "Indoor lamps and work surfaces.",
		scope: "Distinguish luminous flux from surface illuminance.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Shades, reflections and other light sources can affect measured lux.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Lux", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/glossary-term/26871", "", "Defines lux as luminous flux per unit area.", "technical_reference", "supports", checkedAt),
			researchSource("Radiometry and Photometry: Review for Vision Optics", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/publications/radiometry-and-photometry-review-vision-optics", "", "Distinguishes luminous flux in lumens from illuminance in lux.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-narrow-spotlight-have-more-candela-than-a-floodlight-with-the-same-lumens",
		title: "Can a narrow spotlight have more candela than a floodlight with the same lumens?",
		bottomLine: "Yes. If both emit the same amount of light, the narrow beam can concentrate more of it in one direction. Candela measures intensity in a direction, so it can be higher at the center of the spotlight.",
		stableCore: [
			"A center-beam candela value does not say how much light reaches points outside the beam.",
			"Beam angle and intensity distribution describe features that a total lumen rating does not capture."
		],
		openQuestions: [
			"Is the candela value on the beam axis or in another direction?",
			"Are the fixtures compared at the same total light output?"
		],
		whatWouldChangeMinds: ["Compare measured intensity distributions at equivalent directions and total flux."],
		misconceptions: ["Higher center-beam intensity does not prove a lamp emits more light overall."],
		editorSummary: "Beam concentration can increase intensity without increasing total emitted light.",
		population: "Directional fixtures such as floods and spotlights.",
		scope: "Distinguish total luminous flux from directional intensity.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "A narrow beam does not guarantee a higher measured center if optics or beam shape differ.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Candela", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/si-redefinition/candela", "", "Distinguishes light in a particular direction from total flux.", "technical_reference", "supports", checkedAt),
			researchSource("Determination of the Optical Beam Axis, Centre Beam Intensity, and Beam Angle of Directional Light Sources", "International Commission on Illumination", 2019, "https://www.cie.co.at/publications/determination-optical-beam-axis-centre-beam-intensity-and-beam-angle-directional-light", "", "Defines center-beam intensity and beam angle as separate attributes of directional light sources.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-doubling-the-distance-from-a-lamp-always-cut-illuminance-to-a-quarter",
		title: "Does doubling the distance from a lamp always cut illuminance to a quarter?",
		bottomLine: "For an effectively point-like source in free space, yes, when the measurement direction and surface angle stay the same. A large fixture viewed from close up, or a room where walls reflect light onto the surface, may not follow that simple rule.",
		stableCore: [
			"In the ideal case, the same light spreads over an area that grows with the square of distance.",
			"A real measurement can include ambient or bounced light in addition to the light arriving directly from the source."
		],
		openQuestions: [
			"Is the light source small compared with the measurement distance?",
			"Were surface angle, aiming and reflected light comparable?"
		],
		whatWouldChangeMinds: ["Measure at several distances under controlled conditions and compare the result with inverse-square behavior."],
		misconceptions: ["The rule is a geometry approximation, not a universal correction for every indoor lux reading."],
		editorSummary: "Inverse-square scaling holds for suitable point-source measurement conditions.",
		population: "Direct illumination compared at different distances.",
		scope: "Explain the ideal relationship and when geometry violates its assumptions.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Nearby extended sources, surface tilt and reflections can alter the relationship.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Realization of the Candela", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/sensor-science/optical-radiation/realization-candela", "", "Uses the inverse-square relationship for photometric measurements at a known distance.", "technical_reference", "supports", checkedAt),
			researchSource("Radiometry and Photometry: Review for Vision Optics", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/publications/radiometry-and-photometry-review-vision-optics", "", "Explains photometric quantities used to distinguish source intensity from light incident on a surface.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-5000-kelvin-led-operate-at-5000-kelvin",
		title: "Does a 5,000-kelvin LED operate at 5,000 kelvin?",
		bottomLine: "No. The number on the lighting label describes the color appearance of the emitted light. It compares that color with a reference heated radiator. It does not tell you how hot the LED chip or bulb gets.",
		stableCore: [
			"Higher correlated color temperatures tend to look cooler or bluer even though they correspond to a hotter reference radiator.",
			"Actual component temperature depends on electrical power and how the lamp releases heat."
		],
		openQuestions: [
			"Does the specification refer to correlated color temperature or to a physical operating temperature?",
			"Where on the product was physical temperature measured?"
		],
		whatWouldChangeMinds: ["Compare the label's color data with separate thermal measurements or operating specifications."],
		misconceptions: ["Warm-looking and cool-looking light are visual descriptions, not bulb-surface temperatures."],
		editorSummary: "Kelvin ratings on LED labels describe light color, not the temperature of the device.",
		population: "White LED lamps sold with correlated color temperature ratings.",
		scope: "Distinguish a color comparison from a thermal measurement.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "A single color-temperature number does not capture differences in tint or spectral composition.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("LED Color Characteristics", "U.S. Department of Energy", undefined, "https://www.energy.gov/sites/default/files/2016/08/f33/led-color-characteristics-factsheet.pdf", "", "Defines correlated color temperature by comparison with a hypothetical heated blackbody.", "technical_reference", "supports", checkedAt),
			researchSource("LED Basics", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/led-basics", "", "Distinguishes color appearance from physical operation and lifetime considerations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-leds-with-the-same-color-temperature-make-objects-look-different",
		title: "Can two LEDs with the same color temperature make objects look different?",
		bottomLine: "Yes. Two lights can look like a similar shade of white but have different amounts of light at individual wavelengths. A colored object reflects some wavelengths more than others, so its color can look different under the two lamps.",
		stableCore: [
			"Correlated color temperature describes the light's appearance. Color rendition describes how that light makes illuminated objects look.",
			"A spectral distribution or color-rendition report can distinguish sources that have the same nominal kelvin label."
		],
		openQuestions: [
			"Are the lamps matched for color temperature and tint, or just the label value?",
			"Which object colors matter, and are there data on how each lamp renders them?"
		],
		whatWouldChangeMinds: ["Compare representative objects under controlled light or consult their detailed color-rendition results."],
		misconceptions: ["A matching kelvin label is not a guarantee of matching color rendition."],
		editorSummary: "Equivalent color-temperature labels can hide different spectra.",
		population: "White LED sources with similar nominal correlated color temperature.",
		scope: "Distinguish light color, spectrum and rendered object colors.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Observed differences depend on the objects, the lamps and the viewing context.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Color and Spectrum", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/color-and-spectrum", "", "Explains separate color appearance and color-rendition metrics and the effects of spectral differences.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding LED Color-Tunable Products", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/understanding-led-color-tunable-products", "", "Shows how sources with the same nominal color temperature can produce different color-rendering results.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-an-led-chips-lumens-per-watt-the-same-as-the-whole-fixtures",
		title: "Is an LED chip’s lumens per watt the same as the whole fixture’s?",
		bottomLine: "Not usually. A fixture includes a driver and often lenses, reflectors or diffusers. They can use power or reduce how much light exits the fixture. Whole-fixture efficacy compares the light that leaves it with its total electrical input.",
		stableCore: [
			"The component rating and fixture rating can both be expressed in lumens per watt while using different measurement boundaries.",
			"Optics can direct light to the task more effectively even if they reduce total lumens leaving the fixture."
		],
		openQuestions: [
			"Was power measured at the LED source or at the fixture input?",
			"Was light measured from the bare source or the assembled fixture?"
		],
		whatWouldChangeMinds: ["Compare whole-fixture flux and input power under a common test protocol."],
		misconceptions: ["A package-level efficacy value does not say how efficient the installed fixture is."],
		editorSummary: "Device and fixture efficacy describe different system boundaries.",
		population: "Assembled LED luminaires and their light-producing components.",
		scope: "Distinguish efficacy at the source from efficacy of the complete product.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Temperature, driver configuration and optics can affect the comparison.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("LED Basics", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/led-basics", "", "Separates LED device efficacy and complete luminaire efficacy.", "technical_reference", "supports", checkedAt),
			researchSource("Purchasing Energy-Efficient Commercial and Industrial LED Luminaires", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-commercial-and-industrial-led-luminaires", "", "Defines a luminaire efficacy calculation from measured light output and fixture input watts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-led-l70-rating-say-when-the-light-will-stop-working",
		title: "Does an LED L70 rating say when the light will stop working?",
		bottomLine: "Not necessarily. L70 refers to a threshold of 70% of initial light output under a stated test or projection. A device can still be working at that point. Other components, such as the power supply, can fail earlier.",
		stableCore: [
			"Some claims use LED package data under specified temperature and current conditions. Fixture-level performance also depends on how the finished product is built.",
			"An estimate or projection is not an exact operating time for an individual unit."
		],
		openQuestions: [
			"Does the claim refer to the LED source or to the whole lamp or fixture?",
			"Were component failures included in the lifetime definition?"
		],
		whatWouldChangeMinds: ["Read the measurement boundary, test temperature and treatment of early failure in the lifetime claim."],
		misconceptions: ["A light does not necessarily switch off at the reported L70 time."],
		editorSummary: "L70 is an output-retention threshold, distinct from an individual failure date.",
		population: "LED lighting products with lumen-maintenance claims.",
		scope: "Distinguish gradual loss of output from component failure and warranty periods.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Actual output and failure timing depend on operating conditions and system design.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Guide to Evaluating LED Lumen Maintenance", "U.S. Department of Energy", undefined, "https://www1.eere.energy.gov/buildings/publications/pdfs/ssl/guide_lumen_maintenance.pdf", "", "Defines the 70% output threshold and describes component-based assessment conditions.", "technical_reference", "supports", checkedAt),
			researchSource("LED Luminaire Lifetime: Recommendations for Testing and Reporting", "U.S. Department of Energy and Next Generation Lighting Industry Alliance", 2011, "https://www1.eere.energy.gov/buildings/publications/pdfs/ssl/led_luminaire-lifetime-guide_june2011.pdf", "", "Discusses fixture failure modes and lifetime reporting.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-led-that-looks-steady-still-vary-in-brightness-over-time",
		title: "Can an LED that looks steady still vary in brightness over time?",
		bottomLine: "Yes. A driver or dimmer can cause rapid changes in light output that are hard to notice while looking at a still object. The variation may become more noticeable with motion, or it can be detected by a suitable light sensor.",
		stableCore: [
			"Temporal light modulation describes changes in output through time. Its frequency and depth both matter.",
			"The same lamp can behave differently at full power and when connected to different dimmers."
		],
		openQuestions: [
			"Which dimmer and setting were tested?",
			"Was light output measured as a waveform rather than averaged over time?"
		],
		whatWouldChangeMinds: ["Record the light waveform at relevant settings and compare the timing and depth of variations."],
		misconceptions: ["Looking steady in one situation does not establish constant light output."],
		editorSummary: "Modulation can exist even when an observer does not see obvious flicker.",
		population: "LED lighting installed with compatible or incompatible driver and dimmer combinations.",
		scope: "Explain a measurable light-output variation without inferring a health effect.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Visibility depends on waveform, motion, setting and observer.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Flicker Research", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/flicker-research", "", "Describes rapid temporal light modulation and how driver strategies and dimming affect it.", "technical_reference", "supports", checkedAt),
			researchSource("Metrics and Test Methods", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/metrics-and-test-methods", "", "Identifies lighting test methods and metrics that go beyond static output values.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-rooms-with-the-same-measured-desk-lux-have-different-glare",
		title: "Can two rooms with the same measured desk lux have different glare?",
		bottomLine: "Yes. Desk lux measures light falling on the work surface. Glare also depends on what your eyes see, such as a small bright fixture against a dark ceiling or a bright reflection in a screen.",
		stableCore: [
			"Moving or shielding a bright source can change glare without changing the task illumination by the same amount.",
			"The source's brightness toward the viewer, its size and position, and the surrounding background all affect glare."
		],
		openQuestions: [
			"Where is the bright source relative to the viewer's line of sight?",
			"How bright are the source and background from that viewing position?"
		],
		whatWouldChangeMinds: ["Compare the luminance pattern from typical viewing positions as well as the task illuminance."],
		misconceptions: ["A high or low desk lux value alone does not measure glare."],
		editorSummary: "The distribution of light in the field of view matters separately from task illumination.",
		population: "Indoor lighting with different fixture geometry or viewing conditions.",
		scope: "Distinguish work-surface illuminance from perceived glare.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Glare responses depend on the observer and visual setting.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Glare", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/glare", "", "Describes experiments that vary source position, luminance distribution and background conditions.", "technical_reference", "supports", checkedAt),
			researchSource("Metrics and Test Methods", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/ssl/metrics-and-test-methods", "", "Identifies distinct test approaches for glare from non-uniform sources and task illuminance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-two-light-sources-that-emit-the-same-radiant-power-produce-the-same-lumens",
		title: "Do two light sources that emit the same radiant power produce the same lumens?",
		bottomLine: "Not necessarily. Radiant power counts energy per second as electromagnetic radiation. Lumens weight that power by a standard model of human visual sensitivity. The same radiant power can produce different lumens at different wavelengths.",
		stableCore: [
			"The eye's daylight sensitivity is greatest in part of the green region and lower toward the limits of visible light.",
			"Radiant watts are also different from the electrical watts drawn by the lamp, since not all electrical input leaves as radiation."
		],
		openQuestions: [
			"Is power measured as electrical input or emitted radiation?",
			"What wavelengths contribute to the radiant and photometric measurements?"
		],
		whatWouldChangeMinds: ["Use the emitted spectrum and the standard visibility weighting when comparing radiant power with lumens."],
		misconceptions: ["Lumens are not obtained by multiplying all radiant watts by one wavelength-independent factor."],
		editorSummary: "Photometry weights a spectrum to reflect standard visual sensitivity.",
		population: "Light sources with different spectral distributions.",
		scope: "Distinguish electrical input, radiometric power and visually weighted flux.",
		excludedEvidence: ["Exclude inferring installation compliance, individual health outcomes or room performance from a label value alone."],
		uncertainty: "Standard sensitivity functions are reference models and do not capture every viewing situation.",
		searchDatabases: ["Photometry standards, lighting test references and public technology guides"],
		sources: [
			researchSource("Radiometry and Photometry: Review for Vision Optics", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/publications/radiometry-and-photometry-review-vision-optics", "", "Defines the distinction between radiometric and photometric measurements and units.", "technical_reference", "supports", checkedAt),
			researchSource("Candela", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/si-redefinition/candela", "", "Explains how visual sensitivity at different wavelengths enters the definition of photometric units.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
