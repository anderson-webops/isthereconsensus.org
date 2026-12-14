import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:50:23.000Z";
const topicSlug = "astronomy-and-space";

export const telescopeMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-do-bright-stars-have-spikes-in-webb-images",
		title: "Why do bright stars have spikes in Webb images?",
		bottomLine: "The spikes are part of how the telescope images a point of light. Light spreads and interferes at edges in Webb’s optical system. The shape of the main mirror and the supports for the secondary mirror help determine the pattern.",
		stableCore: [
			"Similar spikes recur around other bright point sources taken with the same setup.",
			"Faint sources can have the same underlying pattern without showing bright visible spikes."
		],
		openQuestions: [
			"Do the spikes line up on multiple point sources?",
			"Does the image combine observations taken with different telescope orientations?"
		],
		whatWouldChangeMinds: ["Compare the shapes against other point sources and the expected telescope pattern."],
		misconceptions: ["The spikes around a star are not beams coming from the star."],
		editorSummary: "Webb’s distinctive spikes are diffraction patterns made by its optics.",
		population: "Bright point sources in images made by the James Webb Space Telescope.",
		scope: "Explain the instrument’s diffraction pattern.",
		excludedEvidence: ["Exclude interpreting every straight feature in an astronomical image as diffraction."],
		uncertainty: "Visibility depends on brightness, observing setup and how the image is displayed.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Webb’s Diffraction Spikes", "NASA", 2022, "https://science.nasa.gov/asset/webb/webbs-diffraction-spikes/", "", "Illustrates separate contributions from mirror shape and secondary-mirror supports.", "technical_reference", "supports", checkedAt),
			researchSource("Text Description of Webb Diffraction Spikes Infographic", "NASA and Space Telescope Science Institute", 2022, "https://science.nasa.gov/wp-content/uploads/2023/07/webb-diffractionspikestranscriptstsci-01g77dqfw6pd35sh619tyxt8gt.pdf", "", "Describes why the repeated pattern is visible most easily on brighter point sources.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-a-larger-telescope-mirror-help-separate-two-nearby-stars",
		title: "Why does a larger telescope mirror help separate two nearby stars?",
		bottomLine: "At the same wavelength, a larger aperture gives a narrower diffraction pattern for each star. That can let two close-looking stars show up separately instead of blending into one blur. Air turbulence, focus or detector sampling can still limit the result.",
		stableCore: [
			"Resolution describes how close two sources can appear while remaining distinguishable.",
			"A larger aperture also usually collects more light, a separate benefit."
		],
		openQuestions: [
			"Were the observations made at the same wavelength?",
			"Was the limiting blur due to diffraction, the atmosphere or the instrument?"
		],
		whatWouldChangeMinds: ["Compare measured point-source patterns under matching wavelength and observing conditions."],
		misconceptions: ["A larger mirror does not guarantee sharper images in all ground-based conditions."],
		editorSummary: "A larger aperture can improve angular resolution as well as collect more light.",
		population: "Optical or infrared telescopes with otherwise comparable apertures.",
		scope: "Explain diffraction-limited angular resolution rather than display magnification.",
		excludedEvidence: ["Exclude predicting an individual telescope’s performance from diameter alone."],
		uncertainty: "Obstructions, atmosphere and sampling can affect the measured resolution.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Telescopes", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/6-1-telescopes", "", "Explains collecting area and the resolution benefit of aperture.", "technical_reference", "supports", checkedAt),
			researchSource("What Is Active and Adaptive Optics?", "European Southern Observatory", undefined, "https://www.eso.org/sci/facilities/develop/ao/what_ao.html", "", "Distinguishes diffraction-limited resolution from atmospheric blurring.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-ground-based-telescope-correct-some-of-the-blur-from-earths-atmosphere",
		title: "Can a ground-based telescope correct some of the blur from Earth’s atmosphere?",
		bottomLine: "Yes. Adaptive optics measures how turbulence distorts incoming light and changes the shape of a mirror to compensate. It can sharpen a ground-based image, especially under suitable conditions, but the correction has limits over the field and across wavelengths.",
		stableCore: [
			"The distortion changes quickly, so adaptive optics updates the correction during observations.",
			"A guide source supplies a reference for measuring the distortion."
		],
		openQuestions: [
			"How close is the target to the guide source or the corrected field?",
			"What wavelength and atmospheric conditions applied during the exposure?"
		],
		whatWouldChangeMinds: ["Check the measured sharpness across the image with the correction operating."],
		misconceptions: ["Adaptive optics does not remove atmospheric absorption or make every image uniformly sharp."],
		editorSummary: "A rapidly adjusted mirror can compensate for some turbulence above a ground telescope.",
		population: "Ground-based optical and infrared imaging using adaptive optics.",
		scope: "Explain correction of optical blur rather than changes in atmospheric transparency.",
		excludedEvidence: ["Exclude assuming every field or observation reaches the diffraction limit."],
		uncertainty: "The correction depends on wavelength, guide information and observing conditions.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("What Is Active and Adaptive Optics?", "European Southern Observatory", undefined, "https://www.eso.org/sci/facilities/develop/ao/what_ao.html", "", "Explains the measurement and compensation of atmospheric wavefront distortions.", "technical_reference", "supports", checkedAt),
			researchSource("Telescopes Today", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/6-2-telescopes-today", "", "Illustrates adaptive optics improving images taken from the ground.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-antenna-array-collect-as-much-light-as-a-solid-dish-its-full-width",
		title: "Does an antenna array collect as much light as a solid dish its full width?",
		bottomLine: "No. Spacing the antennas far apart can help the array distinguish finer detail. The gaps do not collect radio waves. Collecting area comes mainly from the dishes themselves, so a sparse array does not gather as much radiation as a filled dish spanning the same area.",
		stableCore: [
			"At a fixed wavelength the longest useful separation helps set the finest angular scale.",
			"Sensitivity also depends on the receivers, observing bandwidth and integration time."
		],
		openQuestions: [
			"Does the comparison concern sharpness or sensitivity?",
			"How much effective collecting area does the array actually have?"
		],
		whatWouldChangeMinds: ["Compare the array’s angular resolution and sensitivity separately with a stated wavelength and observing time."],
		misconceptions: ["The span of an array is not the diameter of a physically filled collecting surface."],
		editorSummary: "A wide array can resolve fine detail without collecting waves across all of its footprint.",
		population: "Sparse radio interferometers such as ALMA.",
		scope: "Distinguish baseline-driven resolution from physical collecting area.",
		excludedEvidence: ["Exclude assuming exact equivalence between an array and a filled dish."],
		uncertainty: "A configuration also affects sensitivity to particular angular scales.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Interferometry", "ALMA Observatory", undefined, "https://www.almaobservatory.org/en/about-alma/how-alma-works/technologies/interferometry/", "", "Explains why separated antennas improve the angular detail an interferometer can resolve.", "technical_reference", "supports", checkedAt),
			researchSource("Essential Radio Astronomy Lecture Summaries", "National Radio Astronomy Observatory", undefined, "https://science.nrao.edu/opportunities/courses/era/lecture-summaries", "", "Separates collecting area, maximum baseline and angular resolution quantitatively.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-radio-image-with-finer-detail-miss-a-broad-cloud",
		title: "Can a radio image with finer detail miss a broad cloud?",
		bottomLine: "Yes. A radio array set up to resolve very small features can miss smooth emission spread over a large area if it lacks close antenna pairs. Compact features can remain visible while the broad emission disappears from the reconstructed image.",
		stableCore: [
			"Short antenna separations help measure larger angular structures.",
			"Data from shorter baselines or a suitable single dish can help recover missing extended emission."
		],
		openQuestions: [
			"Is the source larger than the observation’s largest recoverable scale?",
			"Were measurements included that are sensitive to larger angular scales?"
		],
		whatWouldChangeMinds: ["Compare with observations that include shorter spacings before interpreting missing emission as absent."],
		misconceptions: ["A sharp image is not necessarily sensitive to all the light spread across its field."],
		editorSummary: "Fine resolution and sensitivity to broad emission are separate properties of an interferometer.",
		population: "Interferometric radio images of extended astronomical sources.",
		scope: "Explain loss of large-scale structure without asserting that every cloud needs the same configuration.",
		excludedEvidence: ["Exclude interpreting display contrast as proof that observations recovered all emission."],
		uncertainty: "The scales recovered depend on wavelength, antenna configuration and processing.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Proposing Guidance", "ALMA Science Portal at NRAO", undefined, "https://almascience.nrao.edu/proposing/learn-more", "", "Defines the largest recoverable scale and its dependence on short baselines.", "technical_reference", "supports", checkedAt),
			researchSource("Essential Radio Astronomy Lecture Summaries", "National Radio Astronomy Observatory", undefined, "https://science.nrao.edu/opportunities/courses/era/lecture-summaries", "", "Explains why sparse interferometers can lose sensitivity to extended smooth emission.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-telescopes-shift-slightly-between-exposures-of-the-same-target",
		title: "Why do telescopes shift slightly between exposures of the same target?",
		bottomLine: "A small shift moves the target onto different detector pixels. When the exposures are lined up and combined, usable measurements can replace information from bad pixels. Subpixel shifts can also sample details that a single exposure captured too coarsely.",
		stableCore: [
			"These planned offsets are called dithers.",
			"Dithering can improve sampling of the image the optics produced, but does not remove the diffraction limit."
		],
		openQuestions: [
			"Was the shift meant to avoid defective pixels, cover detector gaps or improve sampling?",
			"Do enough exposures cover the same sky positions?"
		],
		whatWouldChangeMinds: ["Check the exposure offsets and data quality before judging the reconstructed detail."],
		misconceptions: ["Intentional subpixel shifts are not evidence of a pointing mistake."],
		editorSummary: "Dithering measures the same sky at different detector positions.",
		population: "Dithered optical and infrared telescope observations.",
		scope: "Explain the purpose of small offsets between repeated exposures.",
		excludedEvidence: ["Exclude assuming that software can recover features the optics never resolved."],
		uncertainty: "Benefits depend on the offset pattern and usable overlapping observations.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("JWST Dithering Overview", "Space Telescope Science Institute", undefined, "https://jwst-docs.stsci.edu/jwst-general-support/jwst-dithering-overview", "", "Explains detector defect mitigation, gap coverage and sampling.", "technical_reference", "supports", checkedAt),
			researchSource("NIRCam Standard Subpixel Dithers", "Space Telescope Science Institute", undefined, "https://jwst-docs.stsci.edu/jwst-near-infrared-camera/nircam-operations/nircam-dithers-and-mosaics/nircam-subpixel-dithers/nircam-standard-subpixel-dithers", "", "Describes how fractional-pixel offsets improve imaging with under-sampled detector data.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-a-telescope-image-show-more-sky-than-one-exposure-covers",
		title: "How can a telescope image show more sky than one exposure covers?",
		bottomLine: "Astronomers can aim the telescope at several neighboring regions and join the images into a mosaic. Each exposure covers a limited field. A mosaic can keep the detail in those exposures while covering a much larger patch of sky.",
		stableCore: [
			"Tiles often overlap to help align their position and brightness.",
			"Observations in a large mosaic need not have been taken on the same date."
		],
		openQuestions: [
			"How many pointings or fields contributed to the image?",
			"Do the tiles share the same depth and filter coverage?"
		],
		whatWouldChangeMinds: ["Check the mosaic footprint and observation dates before treating every part as an identical exposure."],
		misconceptions: ["A large published image does not mean the telescope saw the whole region in one frame."],
		editorSummary: "A mosaic extends coverage by joining measurements from separate pointings.",
		population: "Astronomical image mosaics assembled from multiple fields.",
		scope: "Explain expanded viewing area without implying higher optical magnification.",
		excludedEvidence: ["Exclude assuming uniform measurement quality across the tiles."],
		uncertainty: "Exposure time, filtering and overlap can vary within a mosaic.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Hubble Finds a Field of Stars", "NASA", 2024, "https://science.nasa.gov/missions/hubble/hubble-finds-a-field-of-stars/", "", "Distinguishes a single instrument field of view from a stitched mosaic.", "technical_reference", "supports", checkedAt),
			researchSource("Hubble M31 PHAT Mosaic", "NASA", 2015, "https://science.nasa.gov/asset/hubble/hubble-m31-phat-mosaic/", "", "Documents a large Andromeda image made from separate Hubble pointings.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-cosmic-rays-show-up-in-a-single-telescope-exposure",
		title: "How can cosmic rays show up in a single telescope exposure?",
		bottomLine: "An energetic particle can strike the detector and leave a bright mark. The mark may appear in one exposure and vanish in another aligned image of the same sky. Comparing exposures and checking the affected pixels helps separate particle hits from light arriving from the target.",
		stableCore: [
			"A cosmic-ray strike can affect one pixel or a larger cluster of pixels.",
			"An actual short-lived astronomical event can also appear briefly, so one-frame visibility is only a clue."
		],
		openQuestions: [
			"Does the shape match the optical image of a point source?",
			"Did other exposures or instruments record a source at that sky position?"
		],
		whatWouldChangeMinds: ["Check the detector’s data-quality flags and compare nearby exposures before interpreting the mark."],
		misconceptions: ["Not every bright pixel in a raw image records an astronomical object."],
		editorSummary: "Particle strikes can leave transient detector marks unrelated to the sky image.",
		population: "Detector exposures affected by energetic particles.",
		scope: "Explain one way astronomers distinguish detector artifacts from light.",
		excludedEvidence: ["Exclude classifying all one-frame detections as particle strikes."],
		uncertainty: "Sparse exposures can make a transient source hard to distinguish from an artifact.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("How Are Webb’s Full-Color Images Made?", "NASA", undefined, "https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-are-webbs-full-color-images-made/", "", "Describes identifying and removing marks caused by energetic particles.", "technical_reference", "supports", checkedAt),
			researchSource("ACS Data Quality Flag Definitions", "Space Telescope Science Institute", undefined, "https://www.stsci.edu/hst/instrumentation/acs/data-analysis/dq-flag-definitions", "", "Documents flags for cosmic rays and rejected detector artifacts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-black-center-in-a-bright-star-image-mean-the-detector-was-overloaded",
		title: "Can a black center in a bright star image mean the detector was overloaded?",
		bottomLine: "Yes. A star can be bright enough that the detector can’t measure its core reliably. Some processed images show those unusable pixels as black. That display choice does not mean the star has a dark center.",
		stableCore: [
			"Saturation occurs when recorded light exceeds a usable range.",
			"A shorter exposure can keep the center measurable while a longer exposure shows fainter surroundings."
		],
		openQuestions: [
			"Does the data-quality layer mark the core as saturated or invalid?",
			"Are shorter unsaturated observations available for the same band?"
		],
		whatWouldChangeMinds: ["Check the exposure data and quality flags rather than using the display color alone."],
		misconceptions: ["Black pixels can represent missing data rather than low measured light."],
		editorSummary: "A displayed black core can flag saturation in a very bright source.",
		population: "Processed telescope images of bright sources with detector saturation.",
		scope: "Distinguish invalid or masked data from actual darkness.",
		excludedEvidence: ["Exclude assuming that every dark region is an image artifact."],
		uncertainty: "Display conventions vary, and some readout methods can recover partially saturated readings.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("How Are Webb’s Full-Color Images Made?", "NASA", undefined, "https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-are-webbs-full-color-images-made/", "", "Explains black cores as a way to flag unusable data in processed Webb imagery.", "technical_reference", "supports", checkedAt),
			researchSource("Tips and Tricks for Working with the JWST Pipeline", "Space Telescope Science Institute", undefined, "https://jwst-docs.stsci.edu/jwst-science-calibration-pipeline/tips-and-tricks-for-working-with-the-jwst-pipeline", "", "Describes saturation and when detection reads can or cannot recover usable values.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-an-infrared-space-telescope-need-to-be-cold",
		title: "Why does an infrared space telescope need to be cold?",
		bottomLine: "Warm equipment emits infrared light of its own. A telescope trying to see a faint infrared target can be swamped by that glow or by extra detector noise. Cooling the optics and detectors reduces unwanted signals; instruments measuring longer infrared wavelengths may need extra cooling.",
		stableCore: [
			"A sunshield helps keep external heat away from the cold side of the telescope.",
			"Webb’s mid-infrared instrument uses additional active cooling."
		],
		openQuestions: [
			"Which wavelengths is the instrument designed to measure?",
			"Is the limiting signal from the telescope, the detector or the astronomical background?"
		],
		whatWouldChangeMinds: ["Compare the instrument background at its specified operating temperature with the expected astronomical signal."],
		misconceptions: ["A sunshield and a refrigerator can serve complementary roles."],
		editorSummary: "Cooling helps keep the telescope’s own infrared emission and detector noise from masking faint signals.",
		population: "Space-based infrared telescopes and instruments.",
		scope: "Explain passive and active cooling for infrared observations.",
		excludedEvidence: ["Exclude assigning a single temperature requirement to every infrared instrument."],
		uncertainty: "Different bands, detector materials and observation conditions have different background limits.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Cryocooler", "NASA", undefined, "https://science.nasa.gov/mission/webb/cryocooler/", "", "Explains why optical and detector temperatures affect infrared backgrounds and noise.", "technical_reference", "supports", checkedAt),
			researchSource("Webb’s Sunshield", "NASA", undefined, "https://science.nasa.gov/mission/webb/webbs-sunshield/", "", "Describes passive shielding and Webb’s extra cooling for its mid-infrared instrument.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-some-exoplanet-images-have-a-dark-disk-where-the-star-should-be",
		title: "Why do some exoplanet images have a dark disk where the star should be?",
		bottomLine: "A coronagraph suppresses starlight so that a much fainter neighbor can be seen. The dark central patch can mark the region where light was blocked or masked in the image. It is not a picture of the star’s shape or a dark object passing in front of it.",
		stableCore: [
			"The mask limits measurements very close to the star.",
			"Some scattered starlight remains and must be accounted for when identifying a faint source."
		],
		openQuestions: [
			"Does the observation use a coronagraph, and what area does it mask?",
			"Has a candidate appeared consistently in independent observations?"
		],
		whatWouldChangeMinds: ["Read the image caption and observing setup before interpreting a dark central region or nearby point."],
		misconceptions: ["A central mask in a coronagraph image is not an eclipse."],
		editorSummary: "Coronagraphs suppress the central star to reveal nearby faint objects.",
		population: "Direct images of systems observed using an astronomical coronagraph.",
		scope: "Explain image masking and starlight suppression.",
		excludedEvidence: ["Exclude treating a faint spot as a confirmed planet from one image alone."],
		uncertainty: "Residual starlight and mask coverage limit what can be inferred close to the star.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Observing Exoplanets: What Can We Really See?", "NASA", undefined, "https://science.nasa.gov/universe/exoplanets/observing-exoplanets-what-can-we-really-see/", "", "Shows a dark central mask in an exoplanet image and explains its purpose.", "technical_reference", "supports", checkedAt),
			researchSource("Coronagraph Systems", "NASA", undefined, "https://science.nasa.gov/mission/roman-space-telescope/coronagraph-systems/", "", "Describes coronagraph masks and suppression of glare to reveal nearby objects.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-astronomical-instrument-record-a-spectrum-at-each-point-in-an-image",
		title: "Can an astronomical instrument record a spectrum at each point in an image?",
		bottomLine: "Yes. An integral-field spectrograph measures how much light arrives at many wavelengths for each sampled spot in a small patch of sky. The result is a data cube: two coordinates for position and a third for wavelength.",
		stableCore: [
			"A slice through the cube at one wavelength makes a map of light in that band.",
			"A spectrum across wavelengths at one position can show features that a broad-band image combines."
		],
		openQuestions: [
			"What angular and wavelength ranges did the instrument measure?",
			"Are the structures large enough to be resolved in the spatial samples?"
		],
		whatWouldChangeMinds: ["Check the spectral and spatial resolution before interpreting features at a location in the cube."],
		misconceptions: ["A normal three-color image and a spatially resolved spectrum contain different amounts of wavelength information."],
		editorSummary: "Integral-field spectroscopy measures position and wavelength together.",
		population: "Astronomical observations with an integral-field spectrograph.",
		scope: "Explain the three dimensions of a data cube.",
		excludedEvidence: ["Exclude treating every spatial sample as independent below the instrument resolution."],
		uncertainty: "Spatial and spectral sampling depend on the instrument and observing setup.",
		searchDatabases: ["NASA mission documentation, observatory technical references and OpenStax Astronomy"],
		sources: [
			researchSource("Integral Field Units", "European Southern Observatory", undefined, "https://www.eso.org/public/teles-instr/technology/ifu/", "", "Defines the field of view plus a spectral dimension in an integral-field data cube.", "technical_reference", "supports", checkedAt),
			researchSource("JWST Integral Field Spectroscopy", "Space Telescope Science Institute", undefined, "https://jwst-docs.stsci.edu/methods-and-roadmaps/jwst-integral-field-spectroscopy", "", "Describes how JWST records and samples spatially resolved spectra.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
