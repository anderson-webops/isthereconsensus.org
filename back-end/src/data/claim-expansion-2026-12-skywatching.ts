import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:07:10.000Z";
const topicSlug = "astronomy-and-space";

export const skywatchingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-dont-eclipses-happen-every-month",
		title: "Why don't eclipses happen every month?",
		bottomLine: "The Moon's orbit is tilted by about five degrees relative to Earth's orbit around the Sun. Most months the new Moon passes above or below the Sun from our point of view, and the full Moon misses Earth's shadow.",
		stableCore: [
			"An eclipse can happen when the Moon reaches the right phase near one of the two points where its orbit crosses the plane of Earth's orbit. Those crossing points are called nodes.",
			"A solar eclipse requires a new Moon near a node; a lunar eclipse requires a full Moon near a node. These alignments become possible during stretches of the year called eclipse seasons."
		],
		openQuestions: [
			"How close to a node does the Moon need to be for an eclipse to be partial rather than total?",
			"Why does the timing of eclipse seasons shift through the calendar?"
		],
		whatWouldChangeMinds: ["Observed eclipse timings and locations can test calculations based on the measured Moon orbit."],
		misconceptions: ["The new Moon is a phase that happens every month. It does not mean the Moon is directly in front of the Sun."],
		editorSummary: "A new or full Moon is necessary for an eclipse, but the orbit must also bring it into the right alignment.",
		population: "The Sun, Earth and Moon in their current orbits.",
		scope: "Explain eclipse opportunities using Moon phase and the tilt of the lunar orbit.",
		excludedEvidence: ["Exclude questions about the cause of ordinary lunar phases or about local eclipse visibility."],
		uncertainty: "Whether an eclipse occurs, what kind it is and where it is visible depend on the exact alignment.",
		searchDatabases: ["Observatory, agency and publisher references"],
		sources: [
			researchSource(
				"Why Do Eclipses Happen?",
				"NASA Science",
				undefined,
				"https://science.nasa.gov/eclipses/geometry/",
				"",
				"The geometry guide illustrates why the Moon's shadow usually passes above or below Earth at new Moon.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"4.7 Eclipses of the Sun and Moon",
				"OpenStax Astronomy 2e",
				2022,
				"https://openstax.org/books/astronomy-2e/pages/4-7-eclipses-of-the-sun-and-moon",
				"",
				"The textbook explains both lunar and solar eclipses using the tilt of the Moon's orbit and the alignment needed for shadows to overlap.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-the-moon-look-red-during-a-total-lunar-eclipse",
		title: "Why does the Moon look red during a total lunar eclipse?",
		bottomLine: "Earth blocks direct sunlight from reaching the Moon, but its atmosphere bends some sunlight into the shadow. The atmosphere scatters shorter wavelengths more strongly, so the light that reaches the Moon is often reddish.",
		stableCore: [
			"The light reaching the eclipsed Moon has passed through Earth's atmosphere at a shallow angle. It has been filtered in much the same way as the light from a red sunset.",
			"Not every eclipse is equally bright. High concentrations of volcanic particles can dim the Moon during an eclipse, and researchers have used some records of unusually dark eclipses alongside other evidence of historic eruptions."
		],
		openQuestions: [
			"How much do clouds and aerosols along different parts of Earth's rim affect one eclipse?",
			"Can calibrated eclipse photographs distinguish the effects of atmospheric dust from the Moon's path through the shadow?"
		],
		whatWouldChangeMinds: ["Calibrated observations of eclipse color and brightness linked to measurements of the atmosphere along the path of the sunlight."],
		misconceptions: ["The Moon is reflecting filtered sunlight. Its surface is not emitting red light to produce the eclipse color."],
		editorSummary: "Red sunlight reaches the Moon after passing through Earth's atmosphere around the edge of the shadow.",
		population: "Total lunar eclipses viewed from Earth.",
		scope: "Explain the light path and color during totality and distinguish the general mechanism from predicting one event's brightness.",
		excludedEvidence: ["Exclude reddish Moons low on the horizon outside an eclipse."],
		uncertainty: "The amount of light reaching the Moon varies with Earth's atmosphere and the eclipse geometry.",
		searchDatabases: [
			"Observatory, agency and publisher references",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"An Almost Total Lunar Eclipse",
				"NASA Science",
				undefined,
				"https://science.nasa.gov/solar-system/moon/an-almost-total-lunar-eclipse/",
				"",
				"The explanation describes why sunlight filtered through a long path in Earth's atmosphere tends to look red.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Lunar eclipses illuminate timing and climate impact of medieval volcanism",
				"Nature",
				2023,
				"https://doi.org/10.1038/s41586-023-05751-z",
				"10.1038/s41586-023-05751-z",
				"The analysis uses historical descriptions of unusually dark total eclipses with other records to investigate past volcanic aerosols.",
				"context",
				"context",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-moon-actually-wider-on-the-horizon",
		title: "Is the Moon actually wider on the horizon?",
		bottomLine: "No. The rising Moon can look much wider to the eye, but photographs taken with the same camera settings show nearly the same width when it is higher. The size difference people perceive is called the Moon illusion.",
		stableCore: [
			"The atmosphere can flatten the Moon's image vertically near the horizon because light from its lower edge bends more than light from its upper edge. That effect does not account for the Moon looking much wider.",
			"Experiments with simulated Moons suggest that how far away the Moon seems may affect perceived size. They do not settle why the illusion varies so much from one view to another."
		],
		openQuestions: [
			"How much do landmarks in the foreground contribute compared with other distance cues?",
			"Which cues explain the differences in perceived size among observers watching the same Moon?"
		],
		whatWouldChangeMinds: ["Experiments changing individual landscape and distance cues while keeping the Moon's angular width fixed."],
		misconceptions: ["A photo in which a distant building and the Moon both look large can reflect the framing and lens, rather than a change in the Moon's size."],
		editorSummary: "The apparent enlargement is much larger than any change in measured width over the same evening.",
		population: "The same Moon viewed near the horizon and higher in the sky during one night.",
		scope: "Separate measured angular width from perceived width and from atmospheric flattening.",
		excludedEvidence: ["Exclude comparisons from different points in the Moon's orbit or with different camera zoom settings."],
		uncertainty: "The large change is perceptual; the exact reasons for the strength of the illusion remain unsettled.",
		searchDatabases: [
			"Observatory, agency and publisher references",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"The Moon Illusion: Why Does the Moon Look So Big Sometimes?",
				"NASA Science",
				2023,
				"https://science.nasa.gov/solar-system/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/",
				"",
				"NASA distinguishes same-zoom photographic measurements from what observers perceive and discusses the limits of proposed explanations.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Explaining the moon illusion",
				"Proceedings of the National Academy of Sciences",
				2000,
				"https://doi.org/10.1073/pnas.97.1.500",
				"10.1073/pnas.97.1.500",
				"Experiments using artificial Moons examine how perceived distance can affect apparent size. They test one explanation rather than resolving all accounts.",
				"context",
				"context",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-stars-usually-twinkle-more-than-planets",
		title: "Why do stars usually twinkle more than planets?",
		bottomLine: "Moving air bends starlight by different amounts from moment to moment, so a star's brightness can seem to flicker. Most visible stars look like points through ordinary optics, while a nearby planet covers a tiny disk. Flickering from different parts of that disk tends to average out.",
		stableCore: [
			"The atmosphere is constantly mixing warmer and cooler air. Differences in how the air bends light can make a point of starlight fluctuate in brightness.",
			"Light from low objects travels through more air than light from objects overhead. Even planets may flicker noticeably close to the horizon or when the air is especially turbulent."
		],
		openQuestions: [
			"How much does a planet's changing apparent size affect the amount it twinkles?",
			"How much of the flicker at one observing site comes from turbulence near the ground?"
		],
		whatWouldChangeMinds: ["Brightness measurements comparing stars and planets at similar heights as atmospheric conditions change."],
		misconceptions: ["A star's fast flicker does not ordinarily indicate rapid changes in the star itself."],
		editorSummary: "A planet's disk spreads its light across multiple paths through the air, reducing how much it flickers overall.",
		population: "Stars and planets viewed in visible light from the ground.",
		scope: "Explain the effect of atmospheric turbulence and apparent angular size on rapid brightness changes.",
		excludedEvidence: ["Separate rapid flicker caused by Earth's atmosphere from intrinsic variable-star brightness."],
		uncertainty: "The difference depends on the atmosphere, the object's height in the sky and its apparent size.",
		searchDatabases: ["Observatory, agency and publisher references"],
		sources: [
			researchSource(
				"Scintillation",
				"National Radio Astronomy Observatory",
				undefined,
				"https://www.gb.nrao.edu/GBTopsdocs/primer/scintillation.htm",
				"",
				"The observatory primer describes atmospheric scintillation, viewing angle and the averaging of light from a planet's apparent disk.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Curiosities: Why do stars appear to twinkle in the night sky?",
				"University of Wisconsin–Madison",
				undefined,
				"https://news.wisc.edu/curiosities-why-do-stars-appear-to-twinkle-in-the-night-sky/",
				"",
				"The explanation contrasts how turbulent air affects a point-like star and the different parts of a planet's disk.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-meteor-shower-streaks-seem-to-come-from-one-point",
		title: "Why do meteor shower streaks seem to come from one point?",
		bottomLine: "Particles in the same meteor stream arrive along nearly parallel paths. Seen from Earth, those paths seem to fan out from a point in the sky, just as parallel railway tracks seem to meet in the distance. That point is called the radiant.",
		stableCore: [
			"The radiant describes a direction, not the place where the particles were made. The Perseids seem to radiate from near Perseus, but the particles come from debris left by comet Swift–Tuttle.",
			"A meteor from a shower can appear far from the radiant. Tracing its apparent path backward helps distinguish shower meteors from unrelated ones, though a track that points the right way can do so by chance."
		],
		openQuestions: [
			"How much does the apparent radiant move as Earth crosses a stream over several nights?",
			"How accurately can two cameras separate overlapping showers that appear to come from nearby directions?"
		],
		whatWouldChangeMinds: ["Multi-station tracks with speed estimates that distinguish streams arriving from similar directions."],
		misconceptions: ["A constellation can give a shower its name without being the source of its meteors."],
		editorSummary: "The apparent common origin comes from perspective, not from particles traveling from the named constellation.",
		population: "Particles in a common meteoroid stream observed as they enter the atmosphere.",
		scope: "Explain how nearly parallel trajectories produce an apparent point of origin in the sky.",
		excludedEvidence: ["Exclude calculations of the number of meteors a viewer should expect to see."],
		uncertainty: "A shower's radiant can cover a small area rather than a perfect point, and unrelated meteors can appear at the same time.",
		searchDatabases: ["Observatory, agency and publisher references"],
		sources: [
			researchSource(
				"Perseids or Sporadic Meteors? Maybe Both",
				"NASA Science",
				2016,
				"https://science.nasa.gov/blogs/earth-matters/2016/08/17/perseids-or-sporadic-meteors-maybe-both/",
				"",
				"NASA compares the near-parallel trajectories measured by all-sky cameras with the way ground observers see them projected.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Minor Showers Observations",
				"International Meteor Organization",
				undefined,
				"https://www.imo.net/observations/methods/visual-observation/minor/",
				"",
				"The observation guide explains how the radiant and apparent track help identify possible members of a meteor shower.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-are-auroras-green-red-or-purple",
		title: "Why are auroras green, red or purple?",
		bottomLine: "Energetic particles can transfer energy to gases high in Earth's atmosphere. Those gases release some of the energy as light. Oxygen can give off green or red light, and nitrogen can contribute blue and purple tones.",
		stableCore: [
			"Green light near 558 nanometers is a common sign of excited oxygen. The red light from oxygen usually comes from higher, thinner air, where an excited atom can stay excited longer without hitting another particle.",
			"Several emissions can overlap along one line of sight. The colors a camera records can also be stronger than what a person sees because the eye is less sensitive to color in faint light."
		],
		openQuestions: [
			"How much of a purple patch is due to nitrogen rather than overlapping emissions?",
			"How well can a photograph alone distinguish light from different heights?"
		],
		whatWouldChangeMinds: ["Calibrated spectra and altitude measurements that separate overlapping light from different gases."],
		misconceptions: ["Red and green aurora can both come from oxygen. A different color does not always mean a different gas."],
		editorSummary: "Different energy states of the same gas can make different colors.",
		population: "Visible auroras in Earth's upper atmosphere.",
		scope: "Explain the main colors using gas species, energy states and altitude without assigning exact heights from color alone.",
		excludedEvidence: ["Exclude ordinary airglow and other lights that are not caused by an aurora."],
		uncertainty: "Altitude ranges overlap and the color recorded depends on particle energy, viewing direction and sensitivity to light.",
		searchDatabases: ["Observatory, agency and publisher references"],
		sources: [
			researchSource(
				"Auroras",
				"NASA Science",
				undefined,
				"https://science.nasa.gov/sun/auroras/",
				"",
				"NASA describes the major oxygen and nitrogen emissions and explains how light from different gases can mix.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Aurora",
				"NOAA National Calibration Center",
				undefined,
				"https://ncc.nesdis.noaa.gov/VIIRS/SWX/Aurora.php",
				"",
				"The NOAA reference connects auroral light to oxygen and nitrogen and distinguishes the common green, red, blue and purple colors.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt)
];
