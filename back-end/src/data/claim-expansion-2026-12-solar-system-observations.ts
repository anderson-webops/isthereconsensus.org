import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:24:35.000Z";
const topicSlug = "astronomy-and-space";

export const solarSystemObservationsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-comets-tail-always-trail-behind-it",
		title: "Does a comet’s tail always trail behind it?",
		bottomLine: "No. A comet’s ion tail generally points away from the Sun, whether the comet is moving toward or away from it. The dust tail also extends generally away from the Sun but often bends toward the comet’s orbital path.",
		stableCore: [
			"The solar wind carries charged gas outward to make the ion tail.",
			"Sunlight pushes on dust grains, which also keep moving in their own orbits."
		],
		openQuestions: [
			"Which tail is visible in the image?",
			"Where is the Sun relative to the comet at the time?"
		],
		whatWouldChangeMinds: ["Compare the image with the directions to the Sun and along the orbit."],
		misconceptions: ["A comet’s tail does not work like smoke trailing behind a moving vehicle."],
		editorSummary: "The solar wind carries charged gas outward to make the ion tail.",
		population: "Active comets showing dust or ion tails.",
		scope: "Distinguish tail direction from direction of travel.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Viewing angle can change how far apart the tails look.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Comet Facts", "NASA", undefined, "https://science.nasa.gov/solar-system/comets/facts/", "", "Explains how sunlight and the solar wind make comet dust and ion tails.", "technical_reference", "supports", checkedAt),
			researchSource("Structure of a Comet", "European Space Agency", undefined, "https://www.esa.int/it/media/structure-of-a-comet-en-270391", "", "Shows that the plasma tail points away from the Sun while the dust tail curves toward the orbital path.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-meteor-leave-a-meteorite-on-the-ground",
		title: "Does every meteor leave a meteorite on the ground?",
		bottomLine: "No. A meteor is the streak of light produced when a fast object enters the atmosphere. A meteorite is material that survives to reach the ground. Many visible meteors leave no surviving piece.",
		stableCore: [
			"The object in space is called a meteoroid in the usual terminology.",
			"Brightness describes the atmospheric event, not a confirmed object on the ground."
		],
		openQuestions: [
			"Was any material actually recovered?",
			"Can the recovered material be linked to the observed trajectory?"
		],
		whatWouldChangeMinds: ["Separate a sighting of the atmospheric streak from evidence of a recovered meteorite."],
		misconceptions: ["Seeing a shooting star does not establish that a rock landed."],
		editorSummary: "The object in space is called a meteoroid in the usual terminology.",
		population: "Meteoroids entering a planetary atmosphere.",
		scope: "Distinguish a visible meteor from surviving material.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Whether anything survives depends on size, composition and how the object enters.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Meteors and Meteorites: Facts", "NASA", undefined, "https://science.nasa.gov/solar-system/meteors-meteorites/facts/", "", "Defines meteors and meteorites by the atmospheric event and survival to the surface.", "technical_reference", "supports", checkedAt),
			researchSource("Center for Near Earth Object Studies: Frequently Asked Questions", "NASA Jet Propulsion Laboratory", undefined, "https://cneos.jpl.nasa.gov/faq/", "", "Distinguishes meteoroids, meteors and meteorites.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-asteroids-visible-brightness-tell-you-exactly-how-big-it-is",
		title: "Can an asteroid’s visible brightness tell you exactly how big it is?",
		bottomLine: "No. A large dark asteroid and a smaller reflective one can appear equally bright under comparable viewing conditions. Measuring the heat the asteroid emits in the infrared gives astronomers another way to constrain its size.",
		stableCore: [
			"The fraction of sunlight reflected is called albedo.",
			"Even when distance and viewing geometry are accounted for, size and reflectivity both influence reflected brightness."
		],
		openQuestions: [
			"Was reflectivity measured or assumed?",
			"Did the size estimate use thermal data or direct images as well?"
		],
		whatWouldChangeMinds: ["Check the observation and any assumed albedo before treating the diameter as known."],
		misconceptions: ["Two asteroids of equal visible brightness need not have the same diameter."],
		editorSummary: "The fraction of sunlight reflected is called albedo.",
		population: "Unresolved asteroids observed in visible or thermal infrared light.",
		scope: "Explain why reflected brightness alone leaves diameter uncertain.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Thermal size estimates still depend on observations and assumptions about surface heating.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("How to Tell the Size of an Asteroid", "NASA Jet Propulsion Laboratory", 2011, "https://www.jpl.nasa.gov/images/pia14733-how-to-tell-the-size-of-an-asteroid/", "", "Illustrates how visible and thermal infrared measurements constrain asteroid size and albedo.", "technical_reference", "supports", checkedAt),
			researchSource("Asteroid Size Estimator", "NASA Jet Propulsion Laboratory", undefined, "https://cneos.jpl.nasa.gov/tools/ast_size_est.html", "", "Shows how assumed albedo enters diameter estimates based on visible brightness.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-small-moons-orbit-reveal-an-asteroids-mass",
		title: "Can a small moon’s orbit reveal an asteroid’s mass?",
		bottomLine: "Yes. The time a moon takes to orbit and the size of its orbit together tell astronomers the combined mass of the two objects. If the moon is much less massive than the asteroid, the combined mass is close to the asteroid’s mass.",
		stableCore: [
			"Orbital motion responds to gravity rather than directly to how bright the objects are.",
			"Astronomers can estimate average density if they also know the system’s volume."
		],
		openQuestions: [
			"How well was the orbit tracked?",
			"Is the moon small enough for its mass to be neglected?"
		],
		whatWouldChangeMinds: ["Check whether the reported value is for the whole system or the larger object."],
		misconceptions: ["A moon’s orbital period alone does not determine mass without a measure of orbit size."],
		editorSummary: "Orbital motion responds to gravity rather than directly to how bright the objects are.",
		population: "Binary asteroids with observed satellite orbits.",
		scope: "Explain the dynamical measurement and what mass it yields.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Uncertain orbit size and shape limit the estimate.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("A Contact Binary Satellite of the Asteroid (152830) Dinkinesh", "Nature", 2024, "https://www.nature.com/articles/s41586-024-07378-0", "", "Derives the Dinkinesh system mass from Selam’s measured orbit and an orbital model.", "landmark_study", "supports", checkedAt),
			researchSource("Dinkinesh", "NASA", undefined, "https://science.nasa.gov/solar-system/asteroids/dinkinesh/", "", "Describes the Lucy mission observations of Dinkinesh and its satellite Selam.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-all-asteroids-single-solid-rocks",
		title: "Are all asteroids single solid rocks?",
		bottomLine: "No. Some asteroids are piles of boulders and smaller pieces held together mainly by their weak gravity. NASA’s visit to Bennu showed a boulder-covered body with surface material loose enough to move readily when disturbed.",
		stableCore: [
			"A rubble pile can have gaps and many sizes of rock inside it.",
			"A loose surface and the body’s overall density provide different clues to its structure."
		],
		openQuestions: [
			"Is the structure inferred from density, direct imaging or both?",
			"Do the observations describe the whole body or just the surface?"
		],
		whatWouldChangeMinds: ["Combine shape and volume measurements with mass and direct surface observations."],
		misconceptions: ["An asteroid can remain a single orbiting object without being one solid piece of rock."],
		editorSummary: "A rubble pile can have gaps and many sizes of rock inside it.",
		population: "Asteroids with spacecraft or orbital measurements of structure.",
		scope: "Distinguish rubble piles from monolithic objects.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "The interior arrangement is harder to observe than the surface.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Bennu Facts", "NASA", undefined, "https://science.nasa.gov/solar-system/asteroids/101955-bennu/facts/", "", "Describes Bennu’s boulders and evidence of how loosely its surface is packed.", "technical_reference", "supports", checkedAt),
			researchSource("OSIRIS-REx Sample Return Press Kit", "NASA", 2023, "https://science.nasa.gov/wp-content/uploads/2023/09/osirisrexpresskit-2023.pdf", "", "Describes Bennu as a rubble pile and reports measurements of its shape.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-more-craters-always-mean-an-older-planetary-surface",
		title: "Do more craters always mean an older planetary surface?",
		bottomLine: "Not always. On comparable terrain, more craters per unit area usually suggest that the surface has been exposed longer. But lava, ice movement or other changes can cover or erase old craters. The count tells you about the history of the visible surface, not when the planet formed.",
		stableCore: [
			"Crater density compares counts over area rather than total counts alone.",
			"The sizes and preservation of craters matter when comparing terrain."
		],
		openQuestions: [
			"Were the same crater sizes counted on both surfaces?",
			"Is there evidence that one surface was renewed or covered?"
		],
		whatWouldChangeMinds: ["Compare crater counts with mapped deposits and independent ages where available."],
		misconceptions: ["A young-looking surface does not imply that the object beneath it is young."],
		editorSummary: "Crater density compares counts over area rather than total counts alone.",
		population: "Cratered terrain on planets, moons and dwarf planets.",
		scope: "Explain crater counts as evidence of relative surface age.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Impact rates and preservation can differ between regions and objects.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Counting Craters on the Moon", "NASA", 2010, "https://science.nasa.gov/svs/counting-craters-on-the-moon/", "", "Uses differences in lunar crater density to infer relative ages of terrain.", "technical_reference", "supports", checkedAt),
			researchSource("Pluto Facts", "NASA", undefined, "https://science.nasa.gov/dwarf-planets/pluto/facts/", "", "Describes Pluto’s crater-poor nitrogen plains and discusses how the surface changes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-parts-of-the-moon-stay-dark-even-as-the-moon-turns",
		title: "How can parts of the Moon stay dark even as the Moon turns?",
		bottomLine: "Near the poles, the Sun stays low in the sky. Some deep crater floors lie behind high rims at every angle the sunlight reaches. Those patches never receive direct sunlight, even though most of the Moon has both day and night.",
		stableCore: [
			"Permanent shadow depends on local terrain and the Sun’s low angle near the poles.",
			"Very cold, shaded patches can retain water ice and other substances that would escape more readily in warmer places."
		],
		openQuestions: [
			"Is the site a crater floor, rim or nearby plain?",
			"Does it miss direct sunlight throughout the year?"
		],
		whatWouldChangeMinds: ["Use terrain and illumination records covering a full cycle rather than one picture."],
		misconceptions: ["Some polar patches stay shadowed, but a whole side of the Moon does not."],
		editorSummary: "Permanent shadow depends on local terrain and the Sun’s low angle near the poles.",
		population: "Polar terrain on the Moon.",
		scope: "Explain how permanent local shadows differ from ordinary night.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "The presence and amount of ice vary from place to place.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Permanent Shadows on the Moon", "NASA", 2009, "https://science.nasa.gov/svs/permanent-shadows-on-the-moon/", "", "Models the Sun’s low angle and persistent shadow at the lunar south pole.", "technical_reference", "supports", checkedAt),
			researchSource("Lunar Science: Volatile Cycles", "NASA", undefined, "https://science.nasa.gov/lunar-science/focus-areas/volatile-cycles/", "", "Connects long-lived polar shadows and cold temperatures with storage of water ice and other volatiles.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-the-polar-caps-on-mars-made-only-of-frozen-carbon-dioxide",
		title: "Are the polar caps on Mars made only of frozen carbon dioxide?",
		bottomLine: "No. Mars has both water ice and frozen carbon dioxide at its poles. Carbon dioxide frost spreads each winter and retreats as it warms. Water ice remains at both poles, and some carbon dioxide ice persists at the south pole through summer.",
		stableCore: [
			"The visible caps change through the Martian seasons.",
			"Frozen carbon dioxide is often called dry ice."
		],
		openQuestions: [
			"Which pole and season does the image or measurement show?",
			"Does the measurement describe the surface coating or ice underneath?"
		],
		whatWouldChangeMinds: ["Compare observations at different seasons and distinguish surface ice from the layers below it."],
		misconceptions: ["Bright polar ice on Mars is not necessarily all water ice or all dry ice."],
		editorSummary: "The visible caps change through the Martian seasons.",
		population: "Seasonal and lasting polar ice on Mars.",
		scope: "Distinguish water ice from seasonal and persistent carbon dioxide ice.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Ice composition and layering vary with location and season.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Frozen: Ice on Earth and Well Beyond", "NASA", 2022, "https://science.nasa.gov/earth/frozen-ice-on-earth-and-well-beyond/", "", "Describes seasonal carbon dioxide frost and persistent water ice at both Martian poles.", "technical_reference", "supports", checkedAt),
			researchSource("Martian Colors Provide Clues about Martian Water", "NASA", undefined, "https://science.nasa.gov/asset/hubble/martian-colors-provide-clues-about-martian-water/", "", "Identifies water ice and carbon dioxide ice together in observations of the Martian polar region.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-the-sky-near-a-sunset-on-mars-look-blue",
		title: "Why can the sky near a sunset on Mars look blue?",
		bottomLine: "Fine dust in the Martian atmosphere scatters light differently at different angles. Near the setting Sun, it can keep more blue light close to the Sun’s direction, while the wider sky can still look reddish. Rovers have photographed this blue glow.",
		stableCore: [
			"The color is strongest near the Sun rather than throughout the sky.",
			"Different cameras and image processing can change how the result looks on screen."
		],
		openQuestions: [
			"How dusty was the atmosphere during the observation?",
			"Which part of the sky is shown in the image?"
		],
		whatWouldChangeMinds: ["Compare calibrated images near and away from the Sun at the same time."],
		misconceptions: ["A blue glow near the Sun does not mean the entire Martian sky turns blue."],
		editorSummary: "The color is strongest near the Sun rather than throughout the sky.",
		population: "Dust scattering observed by rovers during Martian sunsets.",
		scope: "Explain why colors depend on direction near the horizon.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Dust abundance, grain sizes and viewing conditions can affect how strong the glow appears.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("NASA’s Curiosity Rover Views Serene Sundown on Mars", "NASA Jet Propulsion Laboratory", 2015, "https://www.jpl.nasa.gov/news/nasas-curiosity-rover-views-serene-sundown-on-mars/", "", "Reports Curiosity’s blue sunset images and links the color to fine atmospheric dust.", "technical_reference", "supports", checkedAt),
			researchSource("Color Variations in the Sky at Sunset", "NASA Jet Propulsion Laboratory", 1997, "https://www.jpl.nasa.gov/images/pia00917-color-variations-in-the-sky-at-sunset/", "", "Documents a similar pattern observed by Mars Pathfinder and explains scattering near the Sun.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-jupiters-moon-io-so-volcanically-active",
		title: "Why is Jupiter’s moon Io so volcanically active?",
		bottomLine: "Jupiter’s gravity pulls more strongly on the near side of Io than on the far side. Io’s distance from Jupiter changes during each orbit, so the moon repeatedly changes shape. That flexing generates internal heat, which fuels the volcanoes.",
		stableCore: [
			"Orbital interactions with neighboring moons help keep Io’s orbit from becoming circular.",
			"The tidal force changes as Io’s distance from Jupiter changes."
		],
		openQuestions: [
			"Where inside Io is the heat being generated?",
			"Do the observed hot spots fit models of the moon’s interior?"
		],
		whatWouldChangeMinds: ["Compare the distribution of heat and volcanic activity with models of tidal heating."],
		misconceptions: ["Io’s volcanoes are not powered by being close to the Sun."],
		editorSummary: "Orbital interactions with neighboring moons help keep Io’s orbit from becoming circular.",
		population: "Tidal heating of Io in the Jupiter system.",
		scope: "Explain the source of Io’s internal heat.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "The depth and geographical distribution of internal heating remain subjects of study.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Io Facts", "NASA", undefined, "https://science.nasa.gov/jupiter/jupiter-moons/io/facts/", "", "Explains how variable tidal forces flex Io and drive internal heating.", "technical_reference", "supports", checkedAt),
			researchSource("Europa Facts", "NASA", undefined, "https://science.nasa.gov/jupiter/jupiter-moons/europa/europa-facts/", "", "Describes the orbital resonance among Io, Europa and Ganymede and its link to tidal heating.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-saturn-the-only-planet-in-the-solar-system-with-rings",
		title: "Is Saturn the only planet in the solar system with rings?",
		bottomLine: "No. Jupiter, Saturn, Uranus and Neptune all have rings. Saturn’s are much more conspicuous from Earth. The other giant planets have fainter rings, which are easier to detect with spacecraft or suitable telescope observations.",
		stableCore: [
			"A planetary ring is made of many particles orbiting the planet.",
			"Jupiter’s rings contain small, dark particles."
		],
		openQuestions: [
			"Which planet and wavelength were used for the image?",
			"How does the viewing angle change the contrast of the rings?"
		],
		whatWouldChangeMinds: ["Compare observations suited to faint rings before assuming a planet lacks them."],
		misconceptions: ["A ring can be present even when it is hard to see in an ordinary image."],
		editorSummary: "A planetary ring is made of many particles orbiting the planet.",
		population: "Ring systems of the four giant planets in our solar system.",
		scope: "Distinguish Saturn’s prominent rings from the fainter rings of the other giants.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "The rings’ visibility depends on their material and how they are observed.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Basics of Space Flight: The Solar System", "NASA", undefined, "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/", "", "Lists and compares the ring systems of Jupiter, Saturn, Uranus and Neptune.", "technical_reference", "supports", checkedAt),
			researchSource("Jupiter Facts", "NASA", undefined, "https://science.nasa.gov/jupiter/jupiter-facts/", "", "Explains why the small dark particles in Jupiter’s rings are difficult to see.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-saturns-rings-sometimes-seem-to-disappear",
		title: "Why do Saturn’s rings sometimes seem to disappear?",
		bottomLine: "The rings are very thin compared with their width. As Saturn moves around the Sun, our view of the rings changes. When Earth sees them nearly edge-on, we see much less of their broad, bright faces, so they can be hard to make out.",
		stableCore: [
			"The opening angle changes during Saturn’s orbit while the rings remain present.",
			"Sensitive images can still pick up a thin line when the rings appear edge-on."
		],
		openQuestions: [
			"How open are the rings from Earth’s viewpoint?",
			"Can the image resolve a faint, thin line near Saturn?"
		],
		whatWouldChangeMinds: ["Compare images made at different viewing angles before inferring any physical change to the rings."],
		misconceptions: ["The rings do not vanish physically when the view becomes edge-on."],
		editorSummary: "The opening angle changes during Saturn’s orbit while the rings remain present.",
		population: "Earth-based views of Saturn’s rings.",
		scope: "Explain the apparent disappearance as a change in viewing geometry.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Instrument sensitivity and sunlight angle affect how much of the edge is visible.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Saturn’s Rings Viewed from Earth", "NASA", 2009, "https://science.nasa.gov/asset/hubble/saturns-rings-viewed-from-earth/", "", "Shows that ring visibility drops as Earth views the thin rings edge-on.", "technical_reference", "supports", checkedAt),
			researchSource("Saturn’s Rings Edge-on", "NASA", 1998, "https://science.nasa.gov/photojournal/saturns-rings-edge-on/", "", "Documents an edge-on Hubble observation where the ring edge still reflects some light.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-mountains-on-pluto-be-made-from-water-ice",
		title: "Can mountains on Pluto be made from water ice?",
		bottomLine: "Yes. At Pluto’s low temperatures, water ice is rigid enough to form mountains. The softer nitrogen ice seen in nearby plains can move like a glacier. An icy world can have materials that play very different roles depending on the kind of ice.",
		stableCore: [
			"Water ice and frozen nitrogen are different materials with different mechanical properties.",
			"Some mountain surfaces can have coatings of other frozen substances."
		],
		openQuestions: [
			"Does the observation reveal surface frost or the material that makes up the mountain?",
			"How are composition and shape measured together?"
		],
		whatWouldChangeMinds: ["Compare compositional observations with topography before inferring what supports a mountain."],
		misconceptions: ["An icy surface does not mean all of its ices behave like soft terrestrial snow."],
		editorSummary: "Water ice and frozen nitrogen are different materials with different mechanical properties.",
		population: "Mountain and plain terrain observed on Pluto.",
		scope: "Explain why water ice can act as bedrock on Pluto.",
		excludedEvidence: ["Exclude inferring properties of unobserved objects or places from one example alone."],
		uncertainty: "Surface coatings can obscure the composition of material beneath them.",
		searchDatabases: ["NASA and ESA mission references, NASA Jet Propulsion Laboratory technical resources and published spacecraft observations"],
		sources: [
			researchSource("Pluto Facts", "NASA", undefined, "https://science.nasa.gov/dwarf-planets/pluto/facts/", "", "Describes water-ice mountain blocks and nitrogen-rich plains.", "technical_reference", "supports", checkedAt),
			researchSource("The Icy Mountains of Pluto", "NASA", 2015, "https://science.nasa.gov/photojournal/the-icy-mountains-of-pluto/", "", "Explains why water ice, rather than softer surface ices, can support the observed mountains.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
