import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T23:00:00.000Z";
const topicSlug = "astronomy-and-space";
const astronomyReferences = ["Astronomy textbooks and space agency references"];

export const observingSpaceClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-can-you-see-the-moon-during-the-day",
		title: "Why can you see the Moon during the day?",
		bottomLine: "The Moon can be above your horizon during daylight, and the sunlight it reflects can be bright enough to see against the blue sky. Its orbit changes where it appears relative to the Sun, so the best time to see it shifts with its phase.",
		stableCore: [
			"A first-quarter Moon appears east of the Sun and is often visible in the afternoon. A third-quarter Moon appears west of the Sun and is often visible in the morning.",
			"A new Moon is usually hard to see because the face toward Earth is mostly unlit and the Moon appears close to the Sun. A full Moon is near the direction opposite the Sun, so it is mainly visible at night."
		],
		openQuestions: [
			"How large is the contrast between the Moon and its background at different heights above the horizon?",
			"How do haze and cloud cover change whether a particular daytime phase is visible?"
		],
		whatWouldChangeMinds: ["Compare repeated observations with the Moon's phase, position and the brightness of the surrounding sky."],
		misconceptions: ["The Moon is not restricted to the night sky; it orbits whether the sky above you is bright or dark."],
		editorSummary: "Daylight visibility depends on whether the Moon is above the horizon and bright enough to stand out against the sky.",
		population: "Unassisted observations of the Moon from Earth in daylight.",
		scope: "Explain how position, phase and sky brightness govern visibility.",
		excludedEvidence: ["Exclude solar eclipses and attempts to observe objects close to the Sun with optical instruments."],
		uncertainty: "Visibility depends on location, local horizon, weather and contrast. The usual timing differs across phases and places.",
		searchDatabases: astronomyReferences,
		sources: [
			researchSource("Moon Phases", "NASA Science", undefined, "https://science.nasa.gov/moon/moon-phases/", "", "The reference describes daytime visibility and how the Moon's position and illuminated fraction vary by phase.", "technical_reference", "supports", checkedAt),
			researchSource("Why Can You See the Moon During the Day?", "NASA", undefined, "https://www.nasa.gov/solar-system/why-can-you-see-the-moon-during-the-day-we-asked-a-nasa-scientist-episode-19/", "", "The NASA explanation separates being above the horizon from being bright enough to see against a daylight sky.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-we-see-almost-the-same-side-of-the-moon",
		title: "Why do we see almost the same side of the Moon?",
		bottomLine: "The Moon turns once on its axis in about the same time it takes to orbit Earth once. That keeps roughly the same face pointing toward Earth. Small changes in our viewing angle let us see a little beyond that face over time.",
		stableCore: [
			"A Moon that did not rotate at all relative to distant stars would show Earth different sides as it moved around its orbit.",
			"The Moon's orbital speed changes slightly while its spin is steadier. This creates part of the apparent rocking motion called libration and lets us see past different edges over the course of an orbit."
		],
		openQuestions: [
			"Which features near the edge of the visible disk are visible at different points of an orbit?",
			"How much of the apparent rocking comes from changes in orbital speed rather than the tilt of the Moon's axis?"
		],
		whatWouldChangeMinds: ["Track recognizable surface features over an orbit and compare their apparent motion with the Moon's rotation and orbit."],
		misconceptions: ["The same face staying toward Earth does not mean the Moon fails to rotate or that its far side never sees sunlight."],
		editorSummary: "The Moon spins once per orbit, so we see nearly the same face, with small changes at the edges.",
		population: "Earth-based observations of the lunar surface across an orbit.",
		scope: "Explain synchronous rotation and the apparent rocking called libration.",
		excludedEvidence: ["Exclude the changing illumination that causes phases as an explanation for which surface faces Earth."],
		uncertainty: "The general motion is well measured. The exact surface visible varies with the time and viewing angle.",
		searchDatabases: astronomyReferences,
		sources: [
			researchSource("Top Moon Questions", "NASA Science", undefined, "https://science.nasa.gov/moon/top-moon-questions/", "", "NASA explains how the Moon's spin and orbital period match and distinguishes its far side from its unlit side.", "technical_reference", "supports", checkedAt),
			researchSource("Moon Essentials: Libration in Longitude", "NASA Scientific Visualization Studio", undefined, "https://science.nasa.gov/svs/moon-essentials-libration-in-longitude/", "", "The visualization shows how variable orbital speed and steadier rotation change the apparent view around the edges.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-venus-look-like-a-crescent-sometimes",
		title: "Why does Venus sometimes look like a crescent?",
		bottomLine: "The Sun lights the side of Venus that faces it. Because Venus orbits closer to the Sun than Earth does, we see different amounts of that lit side as Venus moves around its orbit. Near the part of its orbit where it passes between Earth and the Sun, it can look like a thin crescent.",
		stableCore: [
			"When Venus is on the far side of the Sun, its lit side faces more toward Earth and looks fuller. Near exact alignment, the Sun's glare makes it difficult to see.",
			"Venus is closer to us near its crescent phase than when it appears nearly full, so its apparent disk can be larger even while less of the disk is lit."
		],
		openQuestions: [
			"How does the apparent size of Venus change from one observable phase to another?",
			"How do the illuminated fraction and apparent disk size together affect its brightness?"
		],
		whatWouldChangeMinds: ["Compare images taken at separated points in the orbit with predictions of the phase and apparent size."],
		misconceptions: ["Earth's shadow is not what makes Venus look like a crescent."],
		editorSummary: "Venus appears to change shape because its orbit changes how much of its sunlit side we can see.",
		population: "Earth-based views of the disk of Venus at different points in its orbit.",
		scope: "Explain the changing illuminated fraction and its relationship to Earth-Venus distance.",
		excludedEvidence: ["Exclude observing instructions near the Sun and claims that the phases alone established every detail of the solar system."],
		uncertainty: "The geometry is well measured. Actual visibility also depends on separation from the Sun and conditions at the observer's location.",
		searchDatabases: astronomyReferences,
		sources: [
			researchSource("The Birth of Modern Astronomy", "OpenStax Astronomy", 2016, "https://openstax.org/books/astronomy/pages/2-4-the-birth-of-modern-astronomy", "", "The textbook describes the changing apparent size and phase of Venus using its orbit around the Sun.", "technical_reference", "supports", checkedAt),
			researchSource("Galileo's Phases of Venus and Other Planets", "NASA Science", undefined, "https://science.nasa.gov/resource/galileos-phases-of-venus-and-other-planets/", "", "The historical illustration summarizes telescopic observations of the phases and their implications for Venus's orbit.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-the-milky-way-look-like-a-band-across-the-sky",
		title: "Why does the Milky Way look like a band across the sky?",
		bottomLine: "We live inside the Milky Way's flattened disk. When we look along the disk, we see the combined light of many distant stars. Looking away from the disk, we see through its thinner dimension and encounter fewer stars.",
		stableCore: [
			"The band marks the part of the sky where our line of sight passes through more of the disk. Many of its stars are too faint or too close together on the sky to pick out individually.",
			"Dust between the stars blocks some visible light and makes dark lanes across the band."
		],
		openQuestions: [
			"How much light is hidden by dust in each part of the band?",
			"How does the band change in maps made with infrared rather than visible light?"
		],
		whatWouldChangeMinds: ["Compare maps at wavelengths that pass through dust to different degrees, together with distance measurements for stars in and out of the band."],
		misconceptions: ["The band is a view along part of our home galaxy from the inside, not a picture of its whole shape from the outside."],
		editorSummary: "The band is the combined glow of stars seen along the flattened disk of our own galaxy.",
		population: "Visible-light views of the Milky Way from inside its disk.",
		scope: "Explain why the stars appear concentrated in a band and why some parts look dark.",
		excludedEvidence: ["Exclude maps of exact spiral-arm locations and estimates of the total number of stars."],
		uncertainty: "The band's appearance depends on the direction, dust, viewing conditions and wavelength.",
		searchDatabases: astronomyReferences,
		sources: [
			researchSource("A Tour of the Universe", "OpenStax Astronomy", 2016, "https://openstax.org/books/astronomy/pages/1-6-a-tour-of-the-universe", "", "The textbook explains why a view along the disk gives a bright band crossed by dark dust lanes.", "technical_reference", "supports", checkedAt),
			researchSource("Sky Tellers: Galaxies", "Lunar and Planetary Institute", undefined, "https://www.lpi.usra.edu/education/skytellers/galaxies/", "", "The institute explains why looking along the wide part of the disk produces the apparent strip.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-blue-stars-hotter-than-red-stars",
		title: "Are blue stars hotter than red stars?",
		bottomLine: "A star that is naturally blue generally has a hotter visible surface than one that is naturally red. Hotter stars emit relatively more light at short wavelengths, while cooler stars emit a larger share at long wavelengths. Dust can make an otherwise blue star look redder.",
		stableCore: [
			"The relationship concerns the star's surface temperature, not the temperature in its core.",
			"Astronomers compare how bright a star is through different color filters. They can use those measurements, along with information about dust and the spectrum, to estimate its temperature."
		],
		openQuestions: [
			"How much does intervening dust change the measured color of a particular star?",
			"How well do temperatures from color measurements match temperatures from detailed spectra?"
		],
		whatWouldChangeMinds: ["Compare colors and spectra for stars with independently estimated temperatures and measured dust along the line of sight."],
		misconceptions: ["A red star is not automatically less luminous than a blue one; the amount of light also depends on the star's size."],
		editorSummary: "The natural color of starlight gives a clue to the star's surface temperature.",
		population: "Stars whose visible light is measured with known wavelength filters.",
		scope: "Relate a star's intrinsic color to its surface temperature.",
		excludedEvidence: ["Exclude false-color images and use of uncorrected color as an exact temperature measurement."],
		uncertainty: "Dust and the details of stellar atmospheres complicate precise temperature estimates from a single color.",
		searchDatabases: astronomyReferences,
		sources: [
			researchSource("Colors of Stars", "OpenStax Astronomy 2e", 2022, "https://openstax.org/books/astronomy-2e/pages/17-2-colors-of-stars", "", "The textbook explains the relationship between temperature and color and how measurements through different filters quantify it.", "technical_reference", "supports", checkedAt),
			researchSource("Stars in an Exoplanet World", "NASA Science", undefined, "https://science.nasa.gov/exoplanets/stars/", "", "NASA distinguishes hot blue-white stars from cooler orange-red stars and separates color from apparent brightness.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-we-know-what-tipped-uranus-onto-its-side",
		title: "Do we know what tipped Uranus onto its side?",
		bottomLine: "Not for sure. We can measure that Uranus spins almost on its side, but we do not know how it acquired that tilt. Simulations show that a giant impact could tilt the planet. Another proposal is that an ancient moon gradually tugged the spin axis over as its orbit changed.",
		stableCore: [
			"The angle between the spin axis and a line perpendicular to its orbital plane is about 98 degrees. The planet's tilt is observed; its early history is inferred.",
			"Impact and moon-migration models show ways the tilt could have developed under specific conditions. Showing that a model can reproduce the tilt does not establish that its proposed events actually occurred."
		],
		openQuestions: [
			"What would each scenario leave behind in the structure of the planet or the orbits and composition of its moons?",
			"Can either explanation account for several independent observations at the same time?"
		],
		whatWouldChangeMinds: ["New measurements of the planet's interior and moons that match predictions from one scenario and are difficult to reconcile with the others."],
		misconceptions: ["Measuring the tilt does not identify the event or sequence that produced it."],
		editorSummary: "Uranus's tilt is measured, while the impact and migrating-moon scenarios remain models of its past.",
		population: "Uranus and historical models of its spin and satellite system.",
		scope: "Distinguish the observed tilt from proposed explanations for its origin.",
		excludedEvidence: ["Exclude claims that the proposed ancient moon or a particular impact has been observed."],
		uncertainty: "The angle is well established. The timing, sequence and physical cause of the tilt are unresolved.",
		band: "unclear",
		certainty: "low",
		searchDatabases: ["Consensus.app targeted paper search", ...astronomyReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Uranus Facts", "NASA Science", undefined, "https://science.nasa.gov/Uranus/facts/", "", "NASA describes the observed sideways orientation and lists an early collision as a possible explanation.", "technical_reference", "supports", checkedAt),
			researchSource("Consequences of Giant Impacts on Early Uranus for Rotation, Internal Structure, Debris, and Atmospheric Erosion", "The Astrophysical Journal", 2018, "https://doi.org/10.3847/1538-4357/aac725", "10.3847/1538-4357/aac725", "The paper explores how hypothetical impacts affect rotation and other planetary properties in numerical simulations.", "context", "context", checkedAt),
			researchSource("Tilting Uranus via the migration of an ancient satellite", "Astronomy & Astrophysics", 2022, "https://doi.org/10.1051/0004-6361/202243953", "10.1051/0004-6361/202243953", "The paper models how migration of a hypothetical moon could tilt the planet by interacting with its spin over a long time.", "context", "context", checkedAt)
		]
	}, checkedAt)
];
