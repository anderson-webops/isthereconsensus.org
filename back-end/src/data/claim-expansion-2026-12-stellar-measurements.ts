import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:26:58.000Z";
const topicSlug = "astronomy-and-space";

export const stellarMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-larger-stellar-magnitude-mean-a-brighter-star",
		title: "Does a larger stellar magnitude mean a brighter star?",
		bottomLine: "No. Within the same filter and magnitude system, the smaller number means more light. A magnitude 1 star appears 100 times as bright as a magnitude 6 star in that filter.",
		stableCore: [
			"Magnitude runs in reverse: a bright source can have a negative value.",
			"Equal changes in magnitude represent equal ratios of light, not equal amounts of light."
		],
		openQuestions: [
			"Were the magnitudes measured through the same filter?",
			"Are both measurements on the same magnitude system?"
		],
		whatWouldChangeMinds: ["Compare measurements through a common filter and on a common calibration scale."],
		misconceptions: ["A difference of five magnitudes means a factor of 100 in measured light, not a factor of five."],
		editorSummary: "Lower magnitude numbers indicate brighter sources within a single measurement system.",
		population: "Calibrated stellar photometry in a common filter and magnitude system.",
		scope: "Interpret magnitudes and differences without comparing unrelated filters.",
		excludedEvidence: ["Exclude mixing apparent and absolute magnitudes or different zero points."],
		uncertainty: "Variable stars can have different magnitudes at different times.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("The Brightness of Stars", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/17-1-the-brightness-of-stars", "", "Explains the reverse magnitude scale and its five-step factor of 100.", "technical_reference", "supports", checkedAt),
			researchSource("Universe Glossary", "NASA", undefined, "https://science.nasa.gov/universe/glossary/", "", "Defines the brightness ratio for a one-magnitude decrease.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-distance-does-a-stars-absolute-magnitude-use",
		title: "What distance does a star’s absolute magnitude use?",
		bottomLine: "Ten parsecs, about 33 light-years. A star’s absolute magnitude is the magnitude it would have at that standard distance without light being lost to intervening dust. It lets astronomers compare stars without giving nearby stars an advantage.",
		stableCore: [
			"A star need not actually lie ten parsecs away.",
			"Absolute magnitude can refer to a specific filter; it does not necessarily describe the total energy emitted at all wavelengths."
		],
		openQuestions: [
			"Which filter or total-light convention does the quoted magnitude use?",
			"Has dimming by dust been accounted for?"
		],
		whatWouldChangeMinds: ["Check the recorded distance, filter and extinction correction used to calculate the magnitude."],
		misconceptions: ["Absolute magnitude describes a standardized comparison, not another observation made from Earth."],
		editorSummary: "Ten parsecs is the reference distance for comparing stellar absolute magnitudes.",
		population: "Absolute magnitudes of stars, with or without a specified filter.",
		scope: "Define the reference distance and distinguish filtered from total-light measures.",
		excludedEvidence: ["Exclude solar-system absolute magnitudes, which use a different convention."],
		uncertainty: "A star’s inferred value depends on the distance and any correction for obscuration.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("The Brightness of Stars", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/17-1-the-brightness-of-stars", "", "Defines absolute magnitude at ten parsecs and distinguishes it from apparent magnitude.", "technical_reference", "supports", checkedAt),
			researchSource("Hubble Glossary", "NASA", undefined, "https://science.nasa.gov/mission/hubble/multimedia/hubble-glossary/", "", "Defines absolute magnitude using the same ten-parsec reference.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-astronomers-tell-stellar-parallax-from-proper-motion",
		title: "How do astronomers tell stellar parallax from proper motion?",
		bottomLine: "They follow the star over time. Parallax repeats each year as the observer moves around the Sun. Ordinary proper motion adds a drift across the sky. Measurements at different times of year help separate the repeating shift from the drift.",
		stableCore: [
			"The pattern of the parallax shift also depends on where the star lies on the sky.",
			"A companion can add orbital motion on top of the repeating shift and the long-term drift."
		],
		openQuestions: [
			"Do the observing dates sample different parts of the yearly cycle?",
			"Is there evidence of orbital motion or another deviation from steady drift?"
		],
		whatWouldChangeMinds: ["Fit the repeated positions with the annual observing geometry and test whether a simple drift still explains the residual movement."],
		misconceptions: ["A star can show parallax and proper motion in the same set of observations."],
		editorSummary: "Annual parallax repeats; ordinary proper motion builds up across years.",
		population: "Repeated astrometry of Milky Way stars from observers orbiting the Sun.",
		scope: "Separate annual observer-driven shifts from stellar motion across the sky.",
		excludedEvidence: ["Exclude deriving a particular star’s motion from a single observation."],
		uncertainty: "Limited time coverage and unresolved companions can make the signals harder to separate.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("How Does Gaia Study the Milky Way?", "European Space Agency", undefined, "https://www.esa.int/da/articles/about-us/directorates/science/gaia/how-does-gaia-study-the-milky-way", "", "Distinguishes the annual pattern from a long-term drift and explains repeated observation.", "technical_reference", "supports", checkedAt),
			researchSource("Gaia’s First Year of Scientific Observations", "European Space Agency", 2015, "https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-s-first-year-of-scientific-observations", "", "Describes the two effects in early Gaia observations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-stellar-spectrum-give-the-stars-full-three-dimensional-velocity",
		title: "Does a stellar spectrum give the star’s full three-dimensional velocity?",
		bottomLine: "No. A Doppler shift measures the part of the motion toward or away from us. For the sideways part, astronomers measure how the star moves across the sky and use its distance to turn that angular motion into a speed.",
		stableCore: [
			"A star can move quickly across the sky while showing little Doppler shift from its motion.",
			"A measured speed also needs a reference frame, such as motion relative to the Sun."
		],
		openQuestions: [
			"Is the catalog giving radial velocity, angular motion or a full space velocity?",
			"What distance and reference frame were used to report the motion?"
		],
		whatWouldChangeMinds: ["Combine a calibrated radial velocity with distance and both components of proper motion in a stated reference frame."],
		misconceptions: ["A small radial velocity does not imply that the star is nearly stationary."],
		editorSummary: "Spectra measure line-of-sight motion; distance and astrometry complete the velocity.",
		population: "Ordinary stellar motion measured through spectra and astrometry.",
		scope: "Distinguish radial, transverse and total space velocity.",
		excludedEvidence: ["Exclude treating an angular rate by itself as a speed in kilometers per second."],
		uncertainty: "Line shifts and distance estimates introduce measurement uncertainty.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("Using Spectra to Measure Stellar Radius, Composition, and Motion", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/17-4-using-spectra-to-measure-stellar-radius-composition-and-motion", "", "Separates the radial, transverse and total velocity components.", "technical_reference", "supports", checkedAt),
			researchSource("How Does Gaia Study the Milky Way?", "European Space Agency", undefined, "https://www.esa.int/da/articles/about-us/directorates/science/gaia/how-does-gaia-study-the-milky-way", "", "Explains why Gaia needs both astrometry and radial velocities for full motion.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-a-cool-giant-star-shine-more-brightly-than-a-hotter-star",
		title: "How can a cool giant star shine more brightly than a hotter star?",
		bottomLine: "A cool giant can have much more surface area. Each square meter puts out less energy than a square meter on a hotter star, but the giant can have enough area to emit more energy in total.",
		stableCore: [
			"A comparison of total energy output differs from a comparison of how bright stars appear from Earth.",
			"A stellar temperature and total luminosity together constrain the star’s radius."
		],
		openQuestions: [
			"Is the comparison using total emitted power or brightness through one filter?",
			"Do the measurements include enough information to estimate the stars’ radii?"
		],
		whatWouldChangeMinds: ["Compare the stars’ surface temperatures, radii and total luminosities on the same basis."],
		misconceptions: ["Cooler stars are not necessarily less luminous overall."],
		editorSummary: "A giant can offset a lower surface temperature with a much larger radiating area.",
		population: "Stellar effective temperature, radius and total luminosity.",
		scope: "Explain the high luminosity of cool giants without estimating individual radii.",
		excludedEvidence: ["Exclude inferring emitted power from apparent brightness alone."],
		uncertainty: "Luminosities inferred from limited wavelengths may need corrections for unmeasured light.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("The H–R Diagram", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/18-4-the-h-r-diagram", "", "Explains how a cool giant’s surface area makes high luminosity possible.", "technical_reference", "supports", checkedAt),
			researchSource("Gaia’s Hertzsprung-Russell Diagram", "European Space Agency", 2018, "https://www.esa.int/media/gaia-s-hertzsprung-russell-diagram", "", "Shows the distinct giant population in a diagram built from Gaia measurements.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-stars-have-the-same-spectral-type-but-different-luminosity-classes",
		title: "Can two stars have the same spectral type but different luminosity classes?",
		bottomLine: "Yes. A temperature type such as G2 can describe stars with similar surface temperatures. The Roman numeral adds a separate classification. G2 V identifies a main-sequence star of that type; a giant of the same temperature type can have a different numeral.",
		stableCore: [
			"Features in a spectrum respond to how strongly gravity acts at a star’s surface as well as to temperature.",
			"A luminosity class is a category, not an exact measurement of power or radius."
		],
		openQuestions: [
			"Does the reported classification include a Roman numeral?",
			"Do the available spectral lines distinguish stars with different surface gravity?"
		],
		whatWouldChangeMinds: ["Check temperature type and gravity-sensitive features against the classification standards used for the spectrum."],
		misconceptions: ["Matching the Sun’s temperature type alone does not establish that a star is a close twin of the Sun."],
		editorSummary: "The temperature type and luminosity class convey different information.",
		population: "Ordinary stellar spectra using the temperature-type and luminosity-class convention.",
		scope: "Interpret the two parts of a stellar label.",
		excludedEvidence: ["Exclude assuming that the classification sets an exact luminosity for every star."],
		uncertainty: "Unusual chemistry, noisy spectra and blended stars can make classification harder.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("The H–R Diagram and Cosmic Distances", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/19-4-the-h-r-diagram-and-cosmic-distances", "", "Shows how spectral lines distinguish luminosity classes within a temperature type.", "technical_reference", "supports", checkedAt),
			researchSource("The H–R Diagram", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/18-4-the-h-r-diagram", "", "Relates temperature and luminosity to separate stellar populations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-stronger-hydrogen-lines-always-mean-a-star-has-more-hydrogen",
		title: "Do stronger hydrogen lines always mean a star has more hydrogen?",
		bottomLine: "No. The visible hydrogen lines are strongest over a particular range of surface temperatures. At cooler temperatures too few hydrogen atoms start in the right energy state; at much hotter temperatures more hydrogen is ionized. Abundance is only one influence on line strength.",
		stableCore: [
			"A pattern of lines can identify hydrogen without directly measuring how much hydrogen is present.",
			"Temperature and atmospheric conditions must be considered when turning line strengths into abundances."
		],
		openQuestions: [
			"Which hydrogen lines were measured?",
			"Does the comparison account for differences in stellar temperature and atmosphere?"
		],
		whatWouldChangeMinds: ["Compare the line strengths with a model that accounts for temperature and other atmospheric properties."],
		misconceptions: ["Relatively weak visible hydrogen lines do not establish that a star is hydrogen-poor."],
		editorSummary: "A hydrogen line’s strength depends on the conditions of the absorbing gas.",
		population: "Visible hydrogen absorption lines in ordinary stellar photospheres.",
		scope: "Explain why the strength of the Balmer lines is not a raw abundance gauge.",
		excludedEvidence: ["Exclude abundance estimates from a single line with no atmospheric information."],
		uncertainty: "The relevant conditions differ by line and stellar atmosphere.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("The Spectra of Stars (and Brown Dwarfs)", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/17-3-the-spectra-of-stars-and-brown-dwarfs", "", "Explains excitation and ionization as the reason visible hydrogen lines peak in A-type stars.", "technical_reference", "supports", checkedAt),
			researchSource("Using Spectra to Measure Stellar Radius, Composition, and Motion", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/17-4-using-spectra-to-measure-stellar-radius-composition-and-motion", "", "Describes the atmospheric conditions that must be considered in composition analysis.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-stars-look-like-one-overluminous-star",
		title: "Can two stars look like one unusually luminous star?",
		bottomLine: "Yes. If a telescope cannot separate them, it can record their combined light as one source. Two identical stars would together give twice as much light as one, with the same measured color. That makes the pair look about three-quarters of a magnitude brighter.",
		stableCore: [
			"Unequal stars can alter the combined color as well as the brightness.",
			"A position above the single-star sequence can be a clue, but brightness by itself does not confirm a binary."
		],
		openQuestions: [
			"Can a sharper image separate the two sources?",
			"Do repeated position or spectrum measurements show signs of an orbit?"
		],
		whatWouldChangeMinds: ["Use follow-up imaging, astrometry or spectroscopy to test the binary interpretation."],
		misconceptions: ["One catalog point is not proof that all its light comes from one star."],
		editorSummary: "Unresolved stars can be plotted as a single, brighter source.",
		population: "Unresolved stellar pairs in photometric surveys and color-magnitude diagrams.",
		scope: "Describe the exact equal-star example and limits of interpreting real pairs.",
		excludedEvidence: ["Exclude inferring the frequency of binaries from a single diagram."],
		uncertainty: "The size of the offset depends on the components and the filter.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance", "Crossref DOI identity and linked-update index"],
		sources: [
			researchSource("Gaia Data Release 2: Observational Hertzsprung-Russell diagrams", "Astronomy & Astrophysics", 2018, "https://doi.org/10.1051/0004-6361/201832843", "10.1051/0004-6361/201832843", "Figure 8 shows the approximately 0.75-magnitude displacement for identical unresolved pairs.", "landmark_study", "supports", checkedAt),
			researchSource("Measuring Stellar Masses", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/18-2-measuring-stellar-masses", "", "Distinguishes visual binaries from pairs found through spectra even when their light is unresolved.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-cepheid-pulsations-help-measure-distance",
		title: "How do Cepheid pulsations help measure distance?",
		bottomLine: "A Cepheid’s pulse period tells astronomers how much light it should give off on average, using a relation calibrated on other Cepheids. Comparing that estimate with the light received gives the distance after accounting for dimming along the way.",
		stableCore: [
			"Astronomers identify the star’s variable type before choosing a calibration.",
			"Measurements across the pulse cycle estimate average brightness better than a single snapshot."
		],
		openQuestions: [
			"Is the star securely identified as the type used in the calibration?",
			"Have foreground dust and nearby blended stars been accounted for?"
		],
		whatWouldChangeMinds: ["Use repeated measurements, an appropriate calibration and the stated corrections for dimming and blends."],
		misconceptions: ["The method does not assign every Cepheid the same luminosity; the period matters."],
		editorSummary: "The pulse period estimates intrinsic brightness, which can be compared with the observed light.",
		population: "Cepheid stars used as calibrated distance indicators.",
		scope: "Explain the period-to-luminosity comparison without estimating a particular distance.",
		excludedEvidence: ["Exclude applying one calibration to all stars that vary periodically."],
		uncertainty: "Dust, chemical composition, classification and blended light can affect inferred distances.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("Variable Stars: One Key to Cosmic Distances", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/19-3-variable-stars-one-key-to-cosmic-distances", "", "Describes the four steps from Cepheid period and luminosity to distance.", "technical_reference", "supports", checkedAt),
			researchSource("Universe Glossary", "NASA", undefined, "https://science.nasa.gov/universe/glossary/", "", "Describes the discovery of the Cepheid period–luminosity relation and its use.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-regular-dimming-prove-a-star-is-pulsating",
		title: "Does regular dimming prove a star is pulsating?",
		bottomLine: "No. A star can change brightness as it expands and contracts, but a pair of stars can also dim regularly when one passes in front of the other. The timing, shape and other measurements of the dips help tell these explanations apart.",
		stableCore: [
			"An eclipsing pair may show two dips of different depths per orbit.",
			"A pulsating star can also change its surface temperature or show motion in its spectrum."
		],
		openQuestions: [
			"Are the brightness changes narrow dips or a broader cycle?",
			"Do color or repeated spectral measurements support an eclipse or a pulsation?"
		],
		whatWouldChangeMinds: ["Check a well-sampled light curve together with color or spectral evidence before assigning a variable type."],
		misconceptions: ["A repeating light curve alone need not identify its cause."],
		editorSummary: "Regular brightness changes can come from the star itself or from an orbiting companion.",
		population: "Periodic stellar brightness changes from pulsation or eclipses.",
		scope: "Compare two common causes without treating them as the only possibilities.",
		excludedEvidence: ["Exclude diagnosing a particular system from its period alone."],
		uncertainty: "Sparse observations or simultaneous pulsations and eclipses make interpretation harder.",
		searchDatabases: ["OpenStax Astronomy, ESA Gaia references, NASA science glossaries and AAVSO variable-star guidance"],
		sources: [
			researchSource("Types of Variable Stars: A Guide for Beginners", "American Association of Variable Star Observers", undefined, "https://archive.aavso.org/types-of-variables-guide-for-beginners/", "", "Distinguishes pulsating and eclipsing variable classes and how their brightness changes arise.", "technical_reference", "supports", checkedAt),
			researchSource("Measuring Stellar Masses", "OpenStax", 2022, "https://openstax.org/books/astronomy-2e/pages/18-2-measuring-stellar-masses", "", "Explains recurring dimming caused by eclipses in a binary system.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
