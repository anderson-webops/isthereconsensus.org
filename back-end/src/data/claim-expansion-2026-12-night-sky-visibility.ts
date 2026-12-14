import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:40:56.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const sky = (note: string) => reference("Astronomy 2e: The Sky Above", "OpenStax", "https://openstax.org/books/astronomy-2e/pages/2-1-the-sky-above", note);
const riseSet = (note: string) => reference("Rise, Set, and Twilight Definitions", "U.S. Naval Observatory", "https://aa.usno.navy.mil/faq/RST_defs", note);
const sunset = (note: string) => reference("Solar Calculator Glossary", "NOAA Global Monitoring Laboratory", "https://gml.noaa.gov/grad/solcalc/glossary.html", note);
const naturalLight = (note: string) => reference("Night Lights: Aurora, Noctilucent Clouds, and the Zodiacal Light", "NASA", "https://science.nasa.gov/solar-system/skywatching/night-sky-network/nsn-night-lights/", note);

function visibilityEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "astronomy-and-space",
		searchDatabases: ["Astronomy textbooks, NASA and observatory resources, and astronomical observing references"],
		excludedEvidence: ["Exclude event predictions for a particular location and guarantees of visibility from a single observing site."]
	}, checkedAt);
}

export const nightSkyVisibilityClaims = [
	visibilityEntry({
		slug: "why-do-stars-rise-about-four-minutes-earlier-each-night",
		title: "Why do stars rise about four minutes earlier each night?",
		bottomLine: "Earth has to turn a little extra to face the Sun again, because it moves along its orbit during each rotation. It takes about 23 hours and 56 minutes to face the same distant stars again, compared with about 24 hours on our clocks. So a star that rises at your location does so roughly four minutes earlier the next day.",
		stableCore: ["Earth's orientation repeats sooner relative to distant stars than relative to the Sun.", "The difference accumulates and helps explain why the stars visible at a given hour change with the seasons."],
		openQuestions: ["Are the times compared from the same place and in the same time standard?", "Does the object rise and set, or does it stay above the horizon there?"],
		whatWouldChangeMinds: ["Compare the time of the same star crossing the local sky on several consecutive dates."],
		misconceptions: ["The drift is mainly a result of Earth's motion, not a fast nightly movement of distant stars through the galaxy."],
		editorSummary: "A rotation relative to distant stars is shorter than a solar day.",
		population: "Fixed terrestrial observers tracking rising stars against ordinary clock time.",
		scope: "Separate the solar day used for clock time from the sidereal day traced by stars.",
		uncertainty: "Civil clock changes, horizon obstructions and conditions near rising add complications to real observations.",
		sources: [
			reference("Astronomy: Keeping Time", "OpenStax", "https://openstax.org/books/astronomy/pages/4-3-keeping-time", "Explains Earth's extra rotation relative to the Sun and its effect on star rise times."),
			sky("Describes the apparent daily rotation of the sky as seen from Earth.")
		]
	}),
	visibilityEntry({
		slug: "why-do-some-stars-never-set-from-some-places",
		title: "Why do some stars never set from some places?",
		bottomLine: "Earth's rotation makes stars appear to circle a point in the sky above its rotation axis. From some latitudes, a star close to that point traces a circle entirely above the horizon. Move to a different latitude and its circle may cut across the horizon, so the same star can rise and set there.",
		stableCore: ["A star that stays above the horizon throughout its daily circle is called circumpolar.", "Which stars are circumpolar depends on the observer's latitude."],
		openQuestions: ["How far is the star from the celestial pole?", "Does a hill or building hide part of the geometrically visible path?"],
		whatWouldChangeMinds: ["Compare the star's minimum altitude with a level horizon for the observer's latitude."],
		misconceptions: ["Circumpolar does not mean visible against the bright sky throughout the day."],
		editorSummary: "Some stars trace a whole daily circle above the local horizon.",
		population: "Stars viewed at different latitudes on Earth.",
		scope: "Explain geometric circumpolarity without promising that a star can always be seen.",
		uncertainty: "Atmosphere, daylight and nearby obstructions can prevent practical visibility.",
		sources: [
			sky("Illustrates the changing circumpolar zone from different latitudes."),
			riseSet("Explains the role of an unobstructed level horizon in definitions of rising and setting.")
		]
	}),
	visibilityEntry({
		slug: "can-polariss-height-in-the-sky-tell-you-your-latitude",
		title: "Can Polaris's height in the sky tell you your latitude?",
		bottomLine: "Approximately, in the Northern Hemisphere. The north celestial pole is as many degrees above a level northern horizon as your north latitude. Polaris is close to that pole, so its height is close to that angle. It is not exactly at the pole, which limits a quick estimate.",
		stableCore: ["The altitude of the north celestial pole follows from Earth's rotation axis and the observer's latitude.", "Polaris traces a small circle near the pole rather than staying at one exact point."],
		openQuestions: ["Is there a level horizon to measure from?", "How accurate does the latitude estimate need to be?"],
		whatWouldChangeMinds: ["Compare the measured altitude with the known latitude and account for where Polaris is around the celestial pole."],
		misconceptions: ["The altitude of Polaris by itself does not give longitude or a precise location."],
		editorSummary: "Polaris gives a rough latitude estimate because it lies close to the celestial pole.",
		population: "Northern Hemisphere observers with a view of the northern sky.",
		scope: "Explain the latitude-angle relation and the approximation involved.",
		uncertainty: "Atmospheric refraction, horizon shape and measurement error can matter, especially when Polaris is low.",
		sources: [
			sky("Derives the relationship between latitude and celestial pole altitude and identifies the position of Polaris."),
			sunset("Defines latitude, astronomical altitude and refraction relevant to observations near the horizon.")
		]
	}),
	visibilityEntry({
		slug: "does-an-equinox-always-have-exactly-twelve-hours-of-daylight",
		title: "Does an equinox always have exactly 12 hours of daylight?",
		bottomLine: "No. The equinox marks the Sun crossing the celestial equator. Sunrise and sunset, though, are measured using the edge of the Sun, and Earth's atmosphere bends sunlight so the Sun appears a little higher near the horizon. The time between sunrise and sunset generally exceeds 12 hours at the equinox for an unobstructed horizon away from the poles.",
		stableCore: ["An equinox is an astronomical event, not a direct measurement of the hours of daylight.", "The disk's visible edge and atmospheric refraction affect the conventional sunrise and sunset times."],
		openQuestions: ["Does daylight mean sunrise to sunset, or does it include twilight?", "What latitude and horizon are used?"],
		whatWouldChangeMinds: ["Compare a local sunrise-to-sunset calculation with the equinox time using the same horizon and standard definitions."],
		misconceptions: ["Equal daylight and night need not occur on the calendar date of the equinox."],
		editorSummary: "Refraction and the Sun's visible edge make daylight longer than the geometric ideal.",
		population: "Earth-based sunrise and sunset timing around the equinoxes.",
		scope: "Distinguish the equinox from days of equal measured daytime and nighttime.",
		uncertainty: "The difference depends on latitude, horizon and atmospheric conditions, with special behavior near the poles.",
		sources: [
			reference("Length of Day and Night at the Equinoxes", "U.S. Naval Observatory", "https://aa.usno.navy.mil/faq/equinoxes", "Explains why refraction and the upper edge of the disk change the time between sunrise and sunset."),
			sunset("Distinguishes apparent sunrise and sunset from geometric positions.")
		]
	}),
	visibilityEntry({
		slug: "why-does-twilight-last-longer-in-some-places",
		title: "Why does twilight last longer in some places?",
		bottomLine: "After sunset, sunlight can still reach air high above you and scatter back toward the ground. The glow fades as the Sun moves farther below the horizon. At higher latitudes, especially in summer, the Sun can take a shallow path below the horizon, so reaching the same depth can take much longer.",
		stableCore: ["Twilight stages are conventionally defined by the Sun's angle below the horizon.", "The Sun's path relative to the horizon depends on latitude and season."],
		openQuestions: ["Which twilight stage is being compared?", "Does the Sun descend far enough to reach that stage?"],
		whatWouldChangeMinds: ["Compare the time elapsed between the same solar angles at two sites and account for local sky conditions."],
		misconceptions: ["The end of twilight is not a fixed number of minutes after sunset everywhere."],
		editorSummary: "The Sun's angle of descent changes the length of twilight.",
		population: "Earth-based observers across latitudes and seasons.",
		scope: "Explain differences in the timing of twilight without predicting actual sky brightness.",
		uncertainty: "Clouds, aerosols, moonlight and artificial lights alter what a person sees at the same solar angle.",
		sources: [
			riseSet("Defines civil, nautical and astronomical twilight by angles below the horizon and explains scattered sunlight."),
			sky("Describes changes in apparent paths of celestial objects as seen from different latitudes.")
		]
	}),
	visibilityEntry({
		slug: "why-can-a-star-look-fainter-near-the-horizon",
		title: "Why can a star look fainter near the horizon?",
		bottomLine: "Light from a low star travels through more of Earth's atmosphere than light arriving from overhead. More molecules and particles can scatter or absorb it before it reaches your eyes or a camera. Astronomers call the loss of direct light atmospheric extinction.",
		stableCore: ["Low-angle viewing increases the amount of atmosphere along the line of sight.", "The loss depends on wavelength and on what is in the air."],
		openQuestions: ["Was the star compared at different heights in the same wavelength band?", "Did haze or clouds also change?"],
		whatWouldChangeMinds: ["Measure a stable star at several heights on the same clear night and compare the observed trend."],
		misconceptions: ["Fainter appearance near the horizon does not establish that the star itself emitted less light."],
		editorSummary: "Low stars are seen through a longer path of scattering and absorbing air.",
		population: "Optical observations of stars at different elevations above the horizon.",
		scope: "Explain extinction rather than the rapid apparent changes of brightness caused by twinkling.",
		uncertainty: "The amount of dimming varies with atmospheric conditions and can be hard to estimate very close to the horizon.",
		sources: [
			reference("Airmass", "San Diego State University astronomy reference", "https://aty.sdsu.edu/explain/extinction/airmass/intro.html", "Explains the longer path at lower altitude and use of airmass for stellar photometry."),
			reference("Transparency and Atmospheric Extinction", "Sky & Telescope", "https://skyandtelescope.org/astronomy-resources/transparency-and-atmospheric-extinction/", "Describes absorption and scattering and the relation between viewing angle and extinction.")
		]
	}),
	visibilityEntry({
		slug: "why-can-faint-stars-become-visible-after-your-eyes-adjust-to-the-dark",
		title: "Why can faint stars become visible after your eyes adjust to the dark?",
		bottomLine: "In dim light, your pupils widen quickly and your eyes also become more sensitive over a longer time. Light-sensitive rod cells contribute strongly to this dark adaptation. A faint star can become visible even when the star and the sky have not changed.",
		stableCore: ["Pupil changes are only one part of dark adaptation.", "Bright light can reduce sensitivity to faint objects again."],
		openQuestions: ["How long has the observer been away from bright lights?", "Did the brightness of the sky itself change during that time?"],
		whatWouldChangeMinds: ["Compare repeated visibility judgments against a stable sky after different amounts of exposure to bright light."],
		misconceptions: ["Stars appearing after a wait do not necessarily mean the sky has grown darker."],
		editorSummary: "Dark adaptation increases visual sensitivity over time.",
		population: "Unaided visual observations of dim night-sky sources.",
		scope: "Explain ordinary dark adaptation rather than diagnose any vision condition.",
		uncertainty: "Adaptation and limiting visibility vary with the observer, light exposure, sky and target.",
		sources: [
			reference("Dark Adaptation of the Human Eye and the Value of Red Flashlights", "National Park Service", "https://www.nps.gov/articles/dark-adaptation-of-the-human-eye-and-the-value-of-red-flashlights.htm", "Describes the slower adjustment of vision in addition to immediate changes in pupil size."),
			reference("Observing Secrets of Deep-Sky Objects Revealed", "Sky & Telescope", "https://skyandtelescope.org/stargazing-and-observing/secrets-of-deep-sky-observing/", "Explains how dark adaptation affects the visibility of faint objects.")
		]
	}),
	visibilityEntry({
		slug: "what-lights-the-faint-part-of-a-crescent-moon",
		title: "What lights the faint part of a crescent Moon?",
		bottomLine: "Sunlight reflects off Earth, reaches the Moon, and reflects back to us. This faint glow is called earthshine. The bright crescent is the part we can see that receives direct sunlight; earthshine can make the rest of the visible disk faintly recognizable.",
		stableCore: ["The bright crescent and the dim disk are lit by different paths of sunlight.", "Earth can look mostly sunlit from the Moon when the Moon looks like a thin crescent from Earth."],
		openQuestions: ["How thin is the bright crescent?", "Does haze or twilight reduce the contrast of the dim disk?"],
		whatWouldChangeMinds: ["Compare the dim disk across lunar phases and differing observing conditions."],
		misconceptions: ["A faint glow across the rest of a crescent disk does not mean an eclipse is in progress."],
		editorSummary: "Earth reflects sunlight onto the Moon's night side.",
		population: "Observations of a crescent Moon under conditions where earthshine can be seen.",
		scope: "Explain the path of light illuminating the non-sunlit part visible from Earth.",
		uncertainty: "The brightness varies with Earth's reflectance, viewing geometry and conditions near the observer.",
		sources: [
			reference("Earthshine and Climate", "NASA Earth Observatory", "https://science.nasa.gov/earth/earth-observatory/earthshine-and-climate-4532/", "Distinguishes the Moon's directly lit crescent from the remaining disk illuminated by reflected light from Earth."),
			reference("Skywatching FAQ", "NASA", "https://science.nasa.gov/skywatching/faq/", "Explains how the Moon's changing position alters which sunlit portions are visible.")
		]
	}),
	visibilityEntry({
		slug: "does-the-moon-rise-exactly-fifty-minutes-later-each-day",
		title: "Does the Moon rise exactly 50 minutes later each day?",
		bottomLine: "No. About 50 minutes is an average. The Moon usually moves eastward relative to distant stars, so Earth has to turn farther to bring it back across the local horizon. The interval changes with the Moon's path relative to that horizon and with where you stand on Earth.",
		stableCore: ["The Moon moves eastward on average relative to distant stars.", "The time of a rise depends on where the Moon's path intersects the local horizon."],
		openQuestions: ["What location and dates are being compared?", "Was the Moon's rise above the true horizon or an obstructed skyline?"],
		whatWouldChangeMinds: ["Compare published local moonrise times for consecutive dates rather than assuming the average increment."],
		misconceptions: ["The average daily shift is not a fixed alarm-clock rule."],
		editorSummary: "The Moon's average daily rise delay varies with viewing geometry.",
		population: "Earth-based observations of moonrise at different dates and latitudes.",
		scope: "Explain the usual later rise and why the interval is variable.",
		uncertainty: "A particular civil day can have no local moonrise, and some high-latitude periods are especially variable.",
		sources: [
			reference("Skywatching FAQ", "NASA", "https://science.nasa.gov/skywatching/faq/", "Describes the average delay and the Moon's eastward motion."),
			riseSet("Explains why a location can have no moonrise or moonset on a calendar date.")
		]
	}),
	visibilityEntry({
		slug: "why-are-sporadic-meteors-often-more-common-before-dawn",
		title: "Why are sporadic meteors often more common before dawn?",
		bottomLine: "Before dawn, your part of Earth is turning toward the direction Earth travels around the Sun. That side is more likely to meet incoming particles head-on, rather than waiting for them to catch up. Named showers can differ, depending on when their radiant is above the horizon and when the shower peaks.",
		stableCore: ["Sporadic meteors are distinct from meteors in known streams.", "The number visible depends on which trajectories reach the atmosphere above the observer."],
		openQuestions: ["Are the observations from a named shower or the sporadic background?", "Were darkness and coverage comparable at both times?"],
		whatWouldChangeMinds: ["Compare corrected counts across many intervals with comparable sky conditions and known showers identified separately."],
		misconceptions: ["A pre-dawn tendency in sporadic counts does not fix the local peak time for every shower."],
		editorSummary: "The morning side of Earth faces more directly into incoming particles.",
		population: "Sporadic meteors observed from the ground.",
		scope: "Explain a broad daily pattern in sporadic meteor counts rather than predict a particular shower.",
		uncertainty: "Season, latitude, observing conditions and active showers modify the pattern.",
		sources: [
			reference("Meteor Shower FAQ", "American Meteor Society", "https://www.amsmeteors.org/faq/", "Separates sporadic meteors from showers and describes the morning tendency."),
			reference("Visual Observing", "American Meteor Society", "https://static.amsmeteors.org/ams-programs/visual-observing/", "Explains how the orientation of the observer relative to Earth's motion changes over the night.")
		]
	}),
	visibilityEntry({
		slug: "can-moonlight-hide-faint-stars-far-from-the-moon-in-the-sky",
		title: "Can moonlight hide faint stars far from the Moon in the sky?",
		bottomLine: "Yes. Some moonlight scatters through Earth's atmosphere and brightens the sky well away from the Moon's disk. The stars still send the same light, but their contrast against the brighter background drops. How much the sky brightens depends on the Moon's position, phase and the air.",
		stableCore: ["Scattered light can raise the background far from its source.", "A brighter background makes faint objects harder to distinguish."],
		openQuestions: ["Was the Moon above the horizon?", "How bright and high was it, and were haze or thin clouds present?"],
		whatWouldChangeMinds: ["Measure sky brightness away from the Moon at similar angles and compare with a moonless observation."],
		misconceptions: ["Blocking the Moon from direct view does not remove its scattered light from the sky."],
		editorSummary: "Scattered moonlight reduces the contrast of faint stars against the sky.",
		population: "Optical night-sky observations while the Moon is above the horizon.",
		scope: "Explain scattered moonlight as a source of sky background.",
		uncertainty: "Wavelength, air conditions, angular distance and the Moon's altitude affect the magnitude of the change.",
		sources: [
			reference("Observing conditions: definitions", "European Southern Observatory", "https://www.eso.org/sci/observing/phase2/ObsConditions.XSHOOTER.html", "Describes the effect of moon illumination and position on visible sky background."),
			reference("Observing During Bright Time", "European Southern Observatory", "https://www.eso.org/sci/publications/messenger/archive/no.118-dec04/messenger-no118.pdf", "Documents the effects of scattered moonlight on optical observations.")
		]
	}),
	visibilityEntry({
		slug: "is-zodiacal-light-a-kind-of-twilight-in-earths-atmosphere",
		title: "Is zodiacal light a kind of twilight in Earth's atmosphere?",
		bottomLine: "No. Zodiacal light is sunlight scattered by dust between the planets, mostly near the plane in which the planets orbit. It can look like a faint wedge after dusk or before dawn, but ordinary twilight comes from sunlight scattered by Earth's atmosphere.",
		stableCore: ["The glow tends to follow the apparent path of the planets and Sun across the sky.", "Interplanetary dust rather than Earth's air scatters the light that produces this effect."],
		openQuestions: ["Does the glow align with the ecliptic?", "Could twilight, clouds or artificial light explain the observed shape?"],
		whatWouldChangeMinds: ["Compare the glow's orientation and timing with the ecliptic and known local sky backgrounds."],
		misconceptions: ["A wedge near the horizon after twilight is not necessarily sunlight scattered in the local atmosphere."],
		editorSummary: "Dust between the planets scatters sunlight into a faint wedge.",
		population: "Visible zodiacal light observed from Earth under dark skies.",
		scope: "Distinguish interplanetary dust scattering from atmospheric twilight.",
		uncertainty: "Visibility depends on the viewing geometry and background brightness; the origins of the dust need separate evidence.",
		sources: [
			naturalLight("Identifies reflected sunlight from interplanetary dust as the source of zodiacal light."),
			reference("Planetary Spectrum Generator Handbook", "NASA Goddard Space Flight Center", "https://psg.gsfc.nasa.gov/helpmodel.php", "Separates zodiacal light from ground-based atmospheric background sources.")
		]
	}),
	visibilityEntry({
		slug: "can-earths-atmosphere-glow-at-night-without-an-aurora",
		title: "Can Earth's atmosphere glow at night without an aurora?",
		bottomLine: "Yes. Even away from active auroras, gases high above Earth emit faint light called airglow. Some night airglow is produced by reactions involving molecules and atoms that sunlight changed earlier. It is usually much subtler than an aurora and can be visible in photographs of a dark sky.",
		stableCore: ["The upper atmosphere is a natural source of faint light.", "Night airglow can persist after the Sun is below the observer's horizon."],
		openQuestions: ["Was the light diffuse, banded or associated with a known auroral event?", "Could other natural or artificial sky backgrounds contribute?"],
		whatWouldChangeMinds: ["Use spectra, timing and direction to distinguish airglow from auroral emission, scattered light or camera artifacts."],
		misconceptions: ["Not every colored band in a night-sky image is an aurora."],
		editorSummary: "The upper atmosphere can emit its own faint night light.",
		population: "Natural background light from Earth's upper atmosphere.",
		scope: "Explain that airglow can occur separately from visible auroral displays.",
		uncertainty: "Colors and intensity vary with altitude, time, atmospheric dynamics and measurement.",
		sources: [
			reference("Why NASA Watches Airglow, the Colors of the Upper Atmospheric Wind", "NASA", "https://www.nasa.gov/solar-system/why-nasa-watches-airglow-the-colors-of-the-upper-atmospheric-wind/", "Describes airglow formation and contrasts it with brighter auroral displays."),
			reference("Planetary Spectrum Generator Handbook", "NASA Goddard Space Flight Center", "https://psg.gsfc.nasa.gov/helpmodel.php", "Identifies airglow as a natural atmospheric background for ground-based observations.")
		]
	})
];
