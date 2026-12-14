import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:55:11.000Z";
const topicSlug = "weather-and-forecasting";

export const weatherRadarClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-weather-radar-miss-shallow-rain-far-from-the-radar-site",
		title: "Can weather radar miss shallow rain far from the radar site?",
		bottomLine: "Yes. The radar beam usually samples higher above the ground as distance increases. Low clouds and shallow precipitation can lie underneath even the lowest scan. A blank area in that scan can therefore miss rain that a closer radar or a surface gauge detects.",
		stableCore: [
			"The lowest scan is aimed slightly above the horizon.",
			"Earth’s curvature and the way air bends the beam affect its height above the ground."
		],
		openQuestions: [
			"How high is the beam over the location?",
			"Do nearer radars or surface reports show precipitation?"
		],
		whatWouldChangeMinds: ["Compare the beam coverage with a closer radar or nearby measurements at the surface."],
		misconceptions: ["A distant blank radar pixel does not prove that there is no rain below the beam."],
		editorSummary: "The lowest scan is aimed slightly above the horizon.",
		population: "Long-range ground-based weather radar scans.",
		scope: "Explain how beam height can hide shallow precipitation.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Beam height varies with terrain, radar elevation and atmospheric conditions.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("NWS Doppler Radar Sampling Issues", "National Weather Service", undefined, "https://www.weather.gov/lmk/radar_sample", "", "Describes the increased chance of overshooting shallow features at long range.", "technical_reference", "supports", checkedAt),
			researchSource("Radar Rainfall Estimation: Capabilities and Limitations", "National Weather Service", undefined, "https://preview.weather.gov/mrx/radarrainfallestimates", "", "Explains how radars can miss low precipitation in valleys and farther from the site.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-mountains-create-gaps-in-a-weather-radar-image",
		title: "Can mountains create gaps in a weather radar image?",
		bottomLine: "Yes. Terrain can intercept part or all of a radar beam. Behind a ridge the returns can look weaker or go missing. It can happen repeatedly along the same direction from the radar site, even as storm patterns move through the area.",
		stableCore: [
			"Lower tilts are often more affected by terrain than higher tilts.",
			"Other radar sites may view the same area from a less obstructed angle."
		],
		openQuestions: [
			"Does the gap appear in the same direction from one site on different days?",
			"Do other tilts or radar sites see echoes there?"
		],
		whatWouldChangeMinds: ["Compare several scans and a beam-blockage map before treating the gap as a break in the rain."],
		misconceptions: ["A long, fixed gap on one scan does not necessarily mean the air there is dry."],
		editorSummary: "Lower tilts are often more affected by terrain than higher tilts.",
		population: "Weather radar viewing across mountainous terrain.",
		scope: "Explain how terrain can obstruct a radar beam.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "The amount of blockage depends on direction, altitude and the selected scan.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Radar Rainfall Estimation: Capabilities and Limitations", "National Weather Service", undefined, "https://preview.weather.gov/mrx/radarrainfallestimates", "", "Describes terrain blockage and its effect on rainfall estimates.", "technical_reference", "supports", checkedAt),
			researchSource("Quantitative Precipitation Estimate Mosaic Process", "National Weather Service", undefined, "https://vlab.noaa.gov/web/wdtd/-/qpe-mosaic-process", "", "Describes how radar quality and blockage are accounted for when combining several sites.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-melting-snow-make-a-bright-band-on-weather-radar",
		title: "Why can melting snow make a bright band on weather radar?",
		bottomLine: "Snowflakes that are starting to melt can develop a coating of liquid water while still much larger than the raindrops they become. They can reflect more radar energy than the snow above or the rain below. A tilt that crosses this layer can show an arc or band of stronger echoes.",
		stableCore: [
			"The bright band can sit well above the ground.",
			"A strong return from the melting layer can bias a rain estimate if it is treated as all liquid rain."
		],
		openQuestions: [
			"Does the band match the height where snow begins to melt?",
			"Do surface reports show the same increase in precipitation intensity?"
		],
		whatWouldChangeMinds: ["Compare the feature across heights and against the expected melting level."],
		misconceptions: ["A bright ring or arc is not automatically a ring of heavier rain at the ground."],
		editorSummary: "The bright band can sit well above the ground.",
		population: "Radar scans intersecting layers of melting precipitation.",
		scope: "Explain how changes in particle phase and size affect reflected energy.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "The strength and shape of the band vary with atmospheric structure and sampling geometry.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Glossary: Bright Band", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=bright+band", "", "Defines bright band as enhanced return from snow melting to rain.", "technical_reference", "supports", checkedAt),
			researchSource("Radar Interpretation: Echo Tops and Bright Bands", "National Weather Service", undefined, "https://www.weather.gov/media/wrh/online_publications/TMs/TM-195.pdf", "", "Describes how the melting layer can change radar interpretation and estimated intensities.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-heavy-storm-weaken-the-radar-signal-from-another-storm-behind-it",
		title: "Can a heavy storm weaken the radar signal from another storm behind it?",
		bottomLine: "Yes. Heavy precipitation can absorb or scatter some radar energy before it reaches the farther storm and again on the way back. Its echo may look weaker than it would from an unobstructed direction. This loss is called attenuation.",
		stableCore: [
			"The microwave wavelength affects how strongly rain and hail weaken the signal.",
			"A persistent distant gap could also come from beam height or terrain blockage."
		],
		openQuestions: [
			"Does the weak echo lie behind a strong one from the radar’s point of view?",
			"Does another radar site show a stronger return beyond the first storm?"
		],
		whatWouldChangeMinds: ["Compare the same region from a second viewing angle to check for attenuation."],
		misconceptions: ["Weaker returned energy beyond a storm does not by itself establish that precipitation there is lighter."],
		editorSummary: "The microwave wavelength affects how strongly rain and hail weaken the signal.",
		population: "Ground-based radars viewing separate storms along the same line.",
		scope: "Explain how foreground precipitation can reduce signal from farther targets.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Rain intensity, wavelength and the length of the affected path influence signal loss.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("NWS Weather Radar", "National Weather Service", undefined, "https://www.weather.gov/mlb/Doppler_Dual_Pol_Weather_Radar", "", "Explains attenuation by heavy precipitation and how the effect varies with radar wavelength.", "technical_reference", "supports", checkedAt),
			researchSource("Radar Basics: Propagation and Scanning", "National Weather Service", undefined, "https://training.weather.gov/nwstc/NEXRAD/RADAR/Section1-2.html", "", "Describes transmitted and returned radar energy and the effect of propagation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-very-high-reflectivity-value-on-weather-radar-prove-there-is-hail",
		title: "Does a very high reflectivity value on weather radar prove there is hail?",
		bottomLine: "No. Hail can produce a strong return, but heavy rain and some mixtures of rain and ice can also do so. Reflectivity measures returned energy; it does not identify a particle by itself. Forecasters can combine different radar measurements and other observations to assess whether hail is likely.",
		stableCore: [
			"The size, number and material of the particles affect the return.",
			"Different particle mixtures can produce overlapping reflectivity values."
		],
		openQuestions: [
			"Were the strong echoes observed aloft or near the ground?",
			"Do other radar products or observations support a hail interpretation?"
		],
		whatWouldChangeMinds: ["Compare reflectivity with precipitation-type clues and independent reports before concluding that hail was observed."],
		misconceptions: ["A single dBZ value is not a reliable hail diagnosis."],
		editorSummary: "The size, number and material of the particles affect the return.",
		population: "Weather radar reflectivity in thunderstorms.",
		scope: "Distinguish strong radar returns from identification of hail.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Aloft and surface precipitation can differ, and the same reflectivity can come from different mixtures.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Weather Spotter’s Field Guide: dBZ", "National Weather Service", undefined, "https://www.weather.gov/spotterguide/glossary_d", "", "Defines dBZ and cautions against using a single value to confirm hail.", "technical_reference", "supports", checkedAt),
			researchSource("Dual-Polarization Radar Products", "National Weather Service", undefined, "https://preview.weather.gov/jan/dualpolupgrade-products", "", "Describes measurements beyond reflectivity that provide information about particles.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-composite-radar-reflectivity-be-stronger-than-base-reflectivity",
		title: "Why can composite radar reflectivity be stronger than base reflectivity?",
		bottomLine: "A base reflectivity image shows echoes from one radar tilt, often the lowest. A composite image shows the strongest return found across the scanned heights at each location. It can highlight a strong echo aloft even when the low-level picture looks weaker.",
		stableCore: [
			"A maximum across scans need not occur near the ground.",
			"A composite image combines information from several heights."
		],
		openQuestions: [
			"Which tilt does the base image show?",
			"Could the strongest composite return be above the lowest slice?"
		],
		whatWouldChangeMinds: ["Compare individual tilts to see where the strongest return occurs."],
		misconceptions: ["The stronger color in a composite is not necessarily the stronger echo at the ground."],
		editorSummary: "A maximum across scans need not occur near the ground.",
		population: "Base and composite reflectivity products from weather radar.",
		scope: "Explain the difference between one angle and a maximum across angles.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "The contributing heights depend on range and scan pattern.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Glossary: Reflectivity", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=reflectivity", "", "Defines composite products using maximum reflectivity and distinguishes lower base tilts.", "technical_reference", "supports", checkedAt),
			researchSource("How NWS Radar Works", "National Weather Service", undefined, "https://www.weather.gov/bmx/radar_aboutnwsradar_howdoesitwork", "", "Explains how the radar forms a volume from successive tilts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-does-dual-polarization-radar-tell-a-flattened-raindrop-from-a-rounder-particle",
		title: "How does dual-polarization radar tell a flattened raindrop from a rounder particle?",
		bottomLine: "It compares radar returns for two orientations of the signal. A population of particles that are wider horizontally tends to return more energy in the horizontal orientation. Rounder particles can return more nearly equal amounts, although the overall signal also depends on the mix present.",
		stableCore: [
			"Differential reflectivity compares the horizontal and vertical returns.",
			"It is a property of the sampled mixture, not of a single particle."
		],
		openQuestions: [
			"Are the returns consistent across the sampled volume?",
			"Could a mixture of rain, ice and other targets affect the result?"
		],
		whatWouldChangeMinds: ["Combine differential reflectivity with other radar fields to interpret particle shapes."],
		misconceptions: ["Dual-polarization radar does not take a picture of each individual raindrop."],
		editorSummary: "Differential reflectivity compares the horizontal and vertical returns.",
		population: "Dual-polarization weather radar products.",
		scope: "Explain how relative polarizations provide information on particle shape.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Particle orientation, composition and mixtures can complicate interpretation.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Dual-Polarization Radar Products", "National Weather Service", undefined, "https://preview.weather.gov/jan/dualpolupgrade-products", "", "Defines differential reflectivity and relates positive values to horizontally wider targets.", "technical_reference", "supports", checkedAt),
			researchSource("Advanced Spotter Training: Differential Reflectivity and Correlation", "National Weather Service", undefined, "https://www.weather.gov/media/lwx/skywarn/Convectionforwebsite.pdf", "", "Distinguishes the power ratio from other dual-polarization measures of target diversity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-fast-radar-target-appear-to-move-in-the-wrong-direction-on-a-velocity-image",
		title: "Can a fast radar target appear to move in the wrong direction on a velocity image?",
		bottomLine: "Yes. Doppler radar can measure radial motion unambiguously only within a range set by how it sends pulses. Faster motion can wrap around the measurement scale and appear as a speed with the wrong sign. Processing tries to correct this effect, called velocity aliasing.",
		stableCore: [
			"The limit applies to motion toward or away from the radar.",
			"An abrupt color reversal can be a display of the wrap rather than a physical boundary."
		],
		openQuestions: [
			"Is an isolated reversal consistent with surrounding observations?",
			"Was a velocity correction applied in the product?"
		],
		whatWouldChangeMinds: ["Compare neighboring samples and velocity products before treating a wrapped value as actual reversed motion."],
		misconceptions: ["A sharp jump between inbound and outbound colors need not be a real wind reversal."],
		editorSummary: "The limit applies to motion toward or away from the radar.",
		population: "Pulsed Doppler weather radar and radial velocity products.",
		scope: "Explain how aliasing differs from actual motion.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Algorithms can correct many wraps, but correction can be ambiguous in some weather.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Doppler Radar Guide", "National Weather Service", undefined, "https://training.weather.gov/wdtd/courses/rac/products/srm/story_content/external_files/Doppler%20Guide%202nd%20Ed.pdf", "", "Defines the unambiguous velocity interval and describes velocity aliasing.", "technical_reference", "supports", checkedAt),
			researchSource("NWS Weather Radar", "National Weather Service", undefined, "https://www.weather.gov/mlb/Doppler_Dual_Pol_Weather_Radar", "", "Discusses Doppler measurements and how weather radar velocity is interpreted.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-tornado-produce-a-radar-debris-signature",
		title: "Does every tornado produce a radar debris signature?",
		bottomLine: "No. The signature depends on a radar seeing enough debris carried into its beam. A tornado can lack a recognizable signature if there is little debris, if the beam is high above the surface, or if the signal is too weak to distinguish from nearby precipitation.",
		stableCore: [
			"A debris signature is evidence of debris in the sampled air, not a direct picture of a tornado on the ground.",
			"The absence of a signature is limited evidence about what happened near the ground."
		],
		openQuestions: [
			"How high did the radar sample over the storm?",
			"Are there other observations consistent with the event?"
		],
		whatWouldChangeMinds: ["Distinguish evidence of lofted debris from evidence of rotation and independent observations."],
		misconceptions: ["A missing radar debris signature does not show that no tornado occurred."],
		editorSummary: "A debris signature is evidence of debris in the sampled air, not a direct picture of a tornado on the ground.",
		population: "Dual-polarization radar observations of tornadoes.",
		scope: "Explain why a debris signature is not present in every event.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Radar distance, debris availability and storm characteristics affect detection.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("NWS Doppler Radar: Tornado Debris", "National Weather Service", undefined, "https://www.weather.gov/lmk/nws_radar_dualpol_tordebris", "", "Notes that debris signatures are less evident for weak or distant events.", "technical_reference", "supports", checkedAt),
			researchSource("Dual-Polarization Radar Applications", "National Weather Service", undefined, "https://preview.weather.gov/jan/dualpolupgrade-applications", "", "Explains how multiple products can support an interpretation of lofted debris.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-all-heights-in-a-weather-radar-volume-scanned-at-the-same-moment",
		title: "Are all heights in a weather radar volume scanned at the same moment?",
		bottomLine: "No. A typical rotating weather radar gathers observations at one tilt and then changes angles. The full volume combines sweeps taken over several minutes. A storm can move or change while those measurements are being made.",
		stableCore: [
			"A volume scan is a sequence rather than an instant three-dimensional photograph.",
			"Even a displayed product with one time can use several sweeps."
		],
		openQuestions: [
			"Which scan strategy was running?",
			"How far apart in time were the individual tilts?"
		],
		whatWouldChangeMinds: ["Check sweep times when interpreting small differences between a low and high part of a fast-moving storm."],
		misconceptions: ["Two heights in one volume do not necessarily show the storm at exactly the same instant."],
		editorSummary: "A volume scan is a sequence rather than an instant three-dimensional photograph.",
		population: "Weather radars that build volumes from successive tilt scans.",
		scope: "Explain the timing limits of volume sampling.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Some modes repeat selected low tilts more often than the rest of the volume.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("How NWS Radar Works", "National Weather Service", undefined, "https://www.weather.gov/bmx/radar_aboutnwsradar_howdoesitwork", "", "Describes successive elevation sweeps and the time needed for a full scan.", "technical_reference", "supports", checkedAt),
			researchSource("Glossary: Volume Coverage Pattern", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=VCP", "", "Defines the volume coverage pattern as a sequence of radar samples.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-national-radar-mosaic-show-one-uniform-scan-height-everywhere",
		title: "Does a national radar mosaic show one uniform scan height everywhere?",
		bottomLine: "No. A mosaic combines data from multiple radar sites. Because each site is a different distance from the same point, their lowest usable observations may be at different heights. The way the data are blended depends on the product.",
		stableCore: [
			"A continuous-looking map can combine returns sampled at different heights.",
			"The most useful radar for a location can differ across products."
		],
		openQuestions: [
			"Which radars supplied data for the area?",
			"Does the product give a common altitude, a maximum or a blend of available data?"
		],
		whatWouldChangeMinds: ["Check product documentation for how scan height, quality and distance enter the mosaic."],
		misconceptions: ["A seamless image does not guarantee uniform sampling height."],
		editorSummary: "A continuous-looking map can combine returns sampled at different heights.",
		population: "U.S. products that combine data from many weather radars.",
		scope: "Explain how radar sampling differs across a national mosaic.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "The amount of variation depends on site spacing, scan patterns and terrain blockage.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Seamless Hybrid Scan Reflectivity", "National Weather Service", undefined, "https://vlab.noaa.gov/web/wdtd/mrms-products-guide/-/asset_publisher/IxcQMoMMU83h/content/seamless-hybrid-scan-reflectivity-shsr-", "", "Notes that a seamless reflectivity mosaic includes data from different heights.", "technical_reference", "supports", checkedAt),
			researchSource("Quantitative Precipitation Estimate Mosaic Process", "National Weather Service", undefined, "https://vlab.noaa.gov/web/wdtd/-/qpe-mosaic-process", "", "Describes how the mosaic weights observations by distance and height.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-storm-relative-wind-colors-differ-from-ordinary-radar-velocity-colors",
		title: "Why can storm-relative wind colors differ from ordinary radar velocity colors?",
		bottomLine: "Storm-relative velocity removes the estimated movement of the whole storm from the velocity display. This makes it easier to see how sampled air or particles move relative to the storm instead of relative to the ground-based radar. The underlying observations have not been replaced by a second measurement.",
		stableCore: [
			"Both displays still depend on the component of velocity along the radar beam.",
			"Changing the reference does not create a new set of radar observations."
		],
		openQuestions: [
			"What storm motion was assumed?",
			"Is the selected radar product base velocity or storm-relative velocity?"
		],
		whatWouldChangeMinds: ["Check the volume and reference frame before comparing color patterns."],
		misconceptions: ["Different colors on these two products do not necessarily mean the wind physically changed."],
		editorSummary: "Both displays still depend on the component of velocity along the radar beam.",
		population: "Base and storm-relative weather radar velocity products.",
		scope: "Distinguish motion measured relative to a radar site from motion relative to the storm.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "The result depends on how accurately the storm’s motion is estimated.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Glossary: Storm Relative", "National Weather Service", undefined, "https://marine.weather.gov/glossary.php?word=Storm+Relative", "", "Defines the storm-relative product and why removing storm motion can reveal patterns.", "technical_reference", "supports", checkedAt),
			researchSource("Advanced Spotter Training: Base and Storm-Relative Velocity", "National Weather Service", undefined, "https://www.weather.gov/media/psr/Skywarn/Advanced%20Spotter%20Training%20Presentation%202024.pdf", "", "Shows side-by-side base and storm-relative velocity using different reference frames.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-radar-echo-top-the-same-as-the-visible-cloud-top",
		title: "Is the radar echo top the same as the visible cloud top?",
		bottomLine: "Not necessarily. An echo-top product estimates the highest point where the radar detects a return strong enough to cross a set threshold. The cloud may extend above that point if its small particles produce weak returns. Radar sampling can also change the estimated height.",
		stableCore: [
			"The threshold and radar tilt coverage define what the product can detect.",
			"A weak cloud above the strongest precipitation need not appear on an echo-top map."
		],
		openQuestions: [
			"Which echo threshold does the product use?",
			"Is there a satellite or other observation to compare cloud-top height?"
		],
		whatWouldChangeMinds: ["Check both the product definition and an independent cloud-top estimate before equating them."],
		misconceptions: ["An echo-top number is not a direct measurement of the visible cloud boundary."],
		editorSummary: "The threshold and radar tilt coverage define what the product can detect.",
		population: "Echo-top estimates for weather radar.",
		scope: "Distinguish radar-detectable height from cloud-top height.",
		excludedEvidence: ["Exclude using this interpretation to make decisions about an active storm from one radar image alone."],
		uncertainty: "Scan geometry and weak returns aloft can lead to underestimates or overestimates.",
		searchDatabases: ["Public National Weather Service radar training resources, technical documentation and NOAA product guides"],
		sources: [
			researchSource("Glossary: Echo Tops", "National Weather Service", undefined, "https://forecast.weather.gov/glossary.php?word=echo+top", "", "Defines echo tops using the highest samples above a reflectivity threshold.", "technical_reference", "supports", checkedAt),
			researchSource("Radar Interpretation: Echo Tops and Bright Bands", "National Weather Service", undefined, "https://www.weather.gov/media/wrh/online_publications/TMs/TM-195.pdf", "", "Discusses errors in echo-top height caused by weak returns and radar beam properties.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
