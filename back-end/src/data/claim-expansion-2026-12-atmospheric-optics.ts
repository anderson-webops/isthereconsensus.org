import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:54:00.000Z";
const topicSlug = "weather-and-forecasting";
const weatherReferences = ["Meteorological agency and atmospheric optics references"];
const practicalMeteorology = researchSource("Practical Meteorology, Chapter 22: Atmospheric Optics", "University of British Columbia", undefined, "https://www.eoas.ubc.ca/books/Practical_Meteorology/prmet/Ch22-Optics.pdf", "", "The textbook explains how refraction in ice crystals and air layers produces halos and mirages.", "technical_reference", "supports", checkedAt);

export const atmosphericOpticsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-do-some-clouds-look-white-and-others-gray",
		title: "Why do some clouds look white and others gray?",
		bottomLine: "Cloud droplets scatter the colors in sunlight fairly evenly, so a well-lit cloud often looks white. The underside of a thick cloud can look gray because less light reaches it and shines back toward you.",
		stableCore: [
			"White and gray can result from the same scattering process. A gray cloud base is often darker because of the amount of light reaching your eyes, rather than because the droplets are a different color.",
			"Cloud thickness, the position of the Sun and shadows from other clouds can change the apparent brightness. The sunlit top of a cloud can look bright even when its base looks dark."
		],
		openQuestions: [
			"How strongly do thickness and lighting each affect the brightness of a particular cloud?",
			"How does the same cloud look from above and below under the same sunlight?"
		],
		whatWouldChangeMinds: ["Compare views or brightness measurements of the same cloud from several directions with its thickness and illumination recorded."],
		misconceptions: ["A dark cloud is not darker because the water it contains is gray."],
		editorSummary: "Cloud droplets scatter all visible colors, but less light often escapes from the underside of a thick cloud.",
		population: "Daylit clouds observed from the ground or from above.",
		scope: "Explain white and gray cloud appearance through scattering, optical thickness and illumination.",
		excludedEvidence: ["Exclude clouds lit primarily by sunset colors or artificial lights."],
		uncertainty: "A cloud's color alone does not reliably tell you whether it is raining or how thick it is.",
		searchDatabases: weatherReferences,
		sources: [
			researchSource("The Color of Clouds", "NOAA JetStream", undefined, "https://www.noaa.gov/jetstream/clouds/color-of-clouds", "", "NOAA explains the scattering that produces white clouds and describes how clouds or their bases can appear gray.", "technical_reference", "supports", checkedAt),
			researchSource("Why are clouds white?", "Met Office", undefined, "https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds/why-are-clouds-white", "", "The reference distinguishes white scattered light from the reduced illumination at the bases of clouds.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-dont-clouds-fall-to-the-ground",
		title: "Why don’t clouds fall to the ground?",
		bottomLine: "A cloud is made of many tiny droplets or ice crystals rather than a single mass of water. Small droplets fall slowly through the surrounding air. Rising air can carry them upward, and as they move, droplets can form in one place and evaporate in another.",
		stableCore: [
			"Gravity acts on a cloud droplet, but air resistance limits how fast it falls. For very small droplets that speed can be much lower than the speed of air moving upward in a cloud.",
			"Some droplets grow into larger drops that fall faster. When drops are large enough to fall through the rising air and survive the trip below the cloud, they can reach the ground as rain."
		],
		openQuestions: [
			"How fast is the air moving where droplets grow in a particular cloud?",
			"How much of the water falling from the base evaporates before reaching the ground?"
		],
		whatWouldChangeMinds: ["Compare droplet sizes and air motion with observations of precipitation below the cloud."],
		misconceptions: ["A droplet can fall relative to the air around it even when that air carries it upward relative to the ground."],
		editorSummary: "Cloud droplets fall slowly relative to the air, and the cloud persists as droplets form and disappear.",
		population: "Clouds containing small liquid droplets or ice particles.",
		scope: "Explain why a cloud remains visible aloft and how larger droplets can fall out as precipitation.",
		excludedEvidence: ["Exclude a single numerical fall speed for all droplets and clouds."],
		uncertainty: "Air motion and particle sizes vary across clouds. Some precipitation evaporates before it reaches the ground.",
		searchDatabases: weatherReferences,
		sources: [
			researchSource("Precipitation and the Water Cycle", "U.S. Geological Survey", 2019, "https://www.usgs.gov/water-science-school/science/precipitation-and-water-cycle", "", "The reference explains how cloud droplets grow and when their fall speed can exceed an updraft.", "technical_reference", "supports", checkedAt),
			researchSource("Cloud Development", "U.S. National Weather Service", undefined, "https://www.weather.gov/source/zhu/ZHU_Training_Page/clouds/cloud_development/clouds.htm", "", "The training guide compares the slow fall of tiny droplets with the faster fall of larger drops.", "technical_reference", "supports", checkedAt),
			researchSource("How Clouds Form", "NOAA JetStream", undefined, "https://www.noaa.gov/jetstream/clouds/how-clouds-form", "", "NOAA describes condensation and evaporation as clouds form, change and disappear.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-fog-often-form-in-valleys-overnight",
		title: "Why does fog often form in valleys overnight?",
		bottomLine: "On clear nights, the ground loses heat and cools the air just above it. Cool air can also drain downhill and collect in a valley. If the air cools enough for water vapor to condense, tiny droplets form near the ground and make fog.",
		stableCore: [
			"Valley fog can form where cool air settles into low ground. Enough moisture must be present for the air to reach saturation as it cools.",
			"Fog is made of droplets or sometimes ice particles in the air. Dew forms on surfaces, so a dewy morning and a foggy one are related but not the same."
		],
		openQuestions: [
			"How soon will a particular valley cool enough for fog to form?",
			"Will the fog thin after sunrise or persist if the valley stays cool?"
		],
		whatWouldChangeMinds: ["Compare overnight temperature, humidity and visibility on the valley floor with measurements farther up the slopes."],
		misconceptions: ["A valley can be cold without becoming foggy if there is too little moisture for the air to reach saturation."],
		editorSummary: "Overnight cooling and pooling of cool air can produce fog when the valley air is moist enough.",
		population: "Low-lying valleys where fog develops through overnight cooling.",
		scope: "Explain how surface cooling and cold-air drainage can favor the formation of fog.",
		excludedEvidence: ["Exclude fog carried in from elsewhere and forecasts of conditions on a particular road."],
		uncertainty: "Fog formation varies with wind, cloud cover, moisture and terrain. Not every valley fog clears soon after sunrise.",
		searchDatabases: weatherReferences,
		sources: [
			researchSource("How Fog Forms", "U.S. National Weather Service", undefined, "https://www.weather.gov/lmk/fog_tutorial", "", "The tutorial explains the role of cooling and cold-air drainage in saturating the air near a valley floor.", "technical_reference", "supports", checkedAt),
			researchSource("What is fog?", "Met Office", undefined, "https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/fog", "", "The guide distinguishes valley fog and other fog types, and discusses the conditions that affect persistence.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-hot-road-look-wet",
		title: "Why can a hot road look wet when it’s dry?",
		bottomLine: "Air just above hot pavement can be warmer than the air higher up. Light passing through these layers bends. When light from the sky bends upward into your eyes, it can seem to come from the road, making the pavement look as if it has a pool of water on it.",
		stableCore: [
			"Warm and cool air bend light differently. With hot air closest to the ground, a ray can curve upward before it reaches the surface.",
			"The eye sees the light arriving from below even though it originated in the sky. This is called an inferior mirage because the apparent image is below the source."
		],
		openQuestions: [
			"How much does the apparent shimmer change as the pavement heats or the air mixes?",
			"How can an observer distinguish an atmospheric mirage from a genuine reflection off the road?"
		],
		whatWouldChangeMinds: ["Compare images with measurements of air temperature at several heights and with observations of surface reflection."],
		misconceptions: ["A bright patch on a hot road can be an image formed by bending light through air; it does not necessarily come from a reflective pool."],
		editorSummary: "Temperature differences in the air can bend skylight upward so the road appears to reflect the sky.",
		population: "Views close to horizontal over a hot, dry surface with strong near-ground temperature differences.",
		scope: "Explain the classic inferior mirage and distinguish it from a superficially similar surface reflection.",
		excludedEvidence: ["Exclude the inference that every bright patch on a road is a mirage."],
		uncertainty: "Brightness alone does not identify the mechanism. Surface reflections can look similar, even when the temperature difference in the air is weak.",
		searchDatabases: ["Consensus.app targeted paper search", ...weatherReferences, "Crossref publication and update records"],
		sources: [
			practicalMeteorology,
			researchSource("Mirages and Other Atmospheric Optical Phenomena", "Georgia State University HyperPhysics", undefined, "https://www.hyperphysics.phy-astr.gsu.edu/hbase/atmos/mirage.html", "", "The optics reference diagrams rays bending upward above a hot surface and explains their wet-looking appearance.", "technical_reference", "supports", checkedAt),
			researchSource("Road surface mirage: A bunch of hot air?", "Chinese Science Bulletin", 2011, "https://doi.org/10.1007/s11434-011-4347-9", "10.1007/s11434-011-4347-9", "A field report describes a mirrorlike surface effect under different conditions, illustrating why appearance alone does not identify atmospheric refraction.", "context", "context", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-makes-a-wide-ring-around-the-moon",
		title: "What makes a wide ring around the Moon?",
		bottomLine: "A common lunar halo forms when moonlight passes through tiny six-sided ice crystals in the air. The crystals bend many of the rays by about 22 degrees or a little more, so the ring appears with an inner edge about 22 degrees from the Moon.",
		stableCore: [
			"Light can enter one face of an ice crystal and leave through another. The angle of the faces makes the crystal bend rays in a characteristic range of directions.",
			"This wide halo is different from a smaller corona close to the Moon. A corona can form when light spreads around tiny droplets."
		],
		openQuestions: [
			"Which crystal shapes and orientations make a particular ring bright or incomplete?",
			"Is the observed ring a broad halo or a smaller ring formed by droplets?"
		],
		whatWouldChangeMinds: ["Measure the ring's angular radius and compare it with observations of the cloud particles responsible."],
		misconceptions: ["A lunar halo forms in Earth's atmosphere, not on or around the Moon itself."],
		editorSummary: "Six-sided ice crystals bend moonlight and produce a common halo with a radius of about 22 degrees.",
		population: "Typical wide lunar halos viewed through thin ice clouds.",
		scope: "Explain the common 22-degree halo and distinguish it from a smaller corona.",
		excludedEvidence: ["Exclude other halo shapes and claims that a halo by itself predicts precipitation."],
		uncertainty: "Other optical rings can occur. The ring's size and shape help distinguish them, and not every halo is complete.",
		searchDatabases: weatherReferences,
		sources: [
			practicalMeteorology,
			researchSource("Optical effects: nature's light show", "Met Office", undefined, "https://weather.metoffice.gov.uk/learn-about/weather/optical-effects", "", "The guide distinguishes halos from coronas and explains the role of hexagonal ice crystals in forming common halos.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-sunlight-look-redder-at-sunset",
		title: "Why does sunlight look redder at sunset?",
		bottomLine: "When the Sun is low, its light travels through more air before reaching you. More of the blue light scatters out of that direct path, leaving the sunlight that reaches you richer in reds and oranges.",
		stableCore: [
			"The longer path matters as well as the color of the light: air molecules scatter shorter visible wavelengths such as blue more strongly than longer ones such as red.",
			"Clouds can look orange when reddish sunlight illuminates them. Dust, smoke and other particles can also change the colors, but a sunset can look red without unusual pollution."
		],
		openQuestions: [
			"How much do particles or high clouds change the color of a particular sunset?",
			"How does the spectrum of direct sunlight change as the Sun approaches the horizon?"
		],
		whatWouldChangeMinds: ["Compare measurements of the light spectrum at higher and lower Sun angles and under different levels of airborne particles."],
		misconceptions: ["The Sun itself does not change color between noon and sunset; the longer atmospheric path changes what reaches the observer."],
		editorSummary: "A longer path through the atmosphere scatters more blue light out of the direct beam.",
		population: "Sunset and sunrise light observed through Earth's atmosphere.",
		scope: "Explain the reddening of direct sunlight near the horizon.",
		excludedEvidence: ["Exclude other planets, camera color processing and a requirement that every sunset be red."],
		uncertainty: "Local clouds and airborne particles affect the colors that are visible on any given evening.",
		searchDatabases: weatherReferences,
		sources: [
			researchSource("Why the sky is blue and sunsets red", "Met Office", undefined, "https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/why-is-the-sky-blue", "", "The guide explains why the longer path of sunset light preferentially removes shorter wavelengths from the direct beam.", "technical_reference", "supports", checkedAt),
			researchSource("Crepuscular Rays and Light Scattering", "NASA Earth Observatory", 2022, "https://science.nasa.gov/earth/earth-observatory/crepuscular-rays-and-light-scattering-150090/", "", "NASA illustrates the longer atmospheric path and how warmer sunlight can color clouds.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
