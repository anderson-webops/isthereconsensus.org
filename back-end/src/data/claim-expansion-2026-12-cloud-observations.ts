import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:25:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function cloudEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "climate-and-environment",
		searchDatabases: ["National Weather Service observing guidance, NOAA atmospheric science references and the WMO Cloud Atlas"],
		excludedEvidence: ["Exclude forecasts for a particular site and operational decisions based on cloud appearance alone."]
	}, checkedAt);
}

export const cloudObservationsClaims = [
	cloudEntry({
		slug: "is-the-visible-part-of-a-cloud-water-vapor",
		title: "Is the visible part of a cloud water vapor?",
		bottomLine: "No. Water vapor is an invisible gas. The cloud you see consists of tiny liquid drops, ice crystals, or both. They scatter light, making the cloud visible. Invisible water vapor can still be present in the air around and within the cloud.",
		stableCore: ["Cloud particles form when water in the air condenses or deposits as ice.", "A humid sky can appear clear when it lacks enough droplets or crystals to see."],
		openQuestions: ["Does the cloud contain droplets, ice or a mixture?", "Has the air reached conditions that allow cloud particles to form?"],
		whatWouldChangeMinds: ["Compare measurements that distinguish gas-phase water from condensed particles."],
		misconceptions: ["The white plume of condensed water is not the visible gas itself."],
		editorSummary: "Cloud particles form when water in the air condenses or deposits as ice.",
		population: "Clouds observed in the atmosphere.",
		scope: "Distinguish water vapor from visible liquid and solid particles.",
		uncertainty: "Dust, smoke and haze can also scatter light, so visibility alone cannot identify the particles.",
		sources: [
			reference("How Clouds Form", "National Oceanic and Atmospheric Administration", "https://www.noaa.gov/jetstream/clouds/how-clouds-form", "Describes cooling as air rises, droplet formation and ongoing evaporation and condensation."),
			reference("The Four Core Types of Clouds", "National Oceanic and Atmospheric Administration", "https://www.noaa.gov/jetstream/clouds/four-core-types-of-clouds", "Describes cloud forms and the level where cumulus bases develop.")
		]
	}),
	cloudEntry({
		slug: "why-do-many-cumulus-clouds-have-a-flat-bottom",
		title: "Why do many cumulus clouds have a flat bottom?",
		bottomLine: "Sun-warmed air can rise in pockets and cool as it expands. If nearby pockets start with similar warmth and moisture, they begin forming droplets at about the same height. That makes the bases look flat even as rising currents build rounded tops.",
		stableCore: ["Cloud bases form where rising pockets become cool enough for condensation.", "Similar near-surface conditions can produce cloud bases at similar heights."],
		openQuestions: ["Did the rising air begin with similar temperature and moisture across the area?", "Do mixing or uneven terrain change the observed base height?"],
		whatWouldChangeMinds: ["Compare base heights with the level of condensation inferred from local atmospheric measurements."],
		misconceptions: ["A flat base does not mean the air beneath it has stopped rising."],
		editorSummary: "Cloud bases form where rising pockets become cool enough for condensation.",
		population: "Daytime cumulus developing from similar near-surface air.",
		scope: "Why a family of puffy clouds can share a flat-looking base.",
		uncertainty: "Cloud edges and base heights vary when the incoming air has different moisture or temperature.",
		sources: [
			reference("How Clouds Form", "National Oceanic and Atmospheric Administration", "https://www.noaa.gov/jetstream/clouds/how-clouds-form", "Describes cooling as air rises, droplet formation and ongoing evaporation and condensation."),
			reference("The Four Core Types of Clouds", "National Oceanic and Atmospheric Administration", "https://www.noaa.gov/jetstream/clouds/four-core-types-of-clouds", "Describes cloud forms and the level where cumulus bases develop.")
		]
	}),
	cloudEntry({
		slug: "how-can-a-lenticular-cloud-stay-in-one-place-when-wind-is-blowing",
		title: "How can a lenticular cloud stay in one place when wind is blowing?",
		bottomLine: "A steady wind over a mountain can create a standing wave downwind. As air rises in part of the wave it cools, and drops can form. As the same air sinks farther along, the drops can evaporate. New droplets replace old ones in the same region, so the lens-shaped cloud can look stationary.",
		stableCore: ["The cloud marks a fixed part of the airflow rather than a fixed parcel of air.", "Condensation and evaporation can sustain a nearly stationary visible pattern."],
		openQuestions: ["Is the cloud downwind of a mountain or similar obstruction?", "Did the wind direction and layer of moisture stay steady?"],
		whatWouldChangeMinds: ["Compare wind observations with the cloud position through time."],
		misconceptions: ["A stationary cloud shape does not show that the wind is calm."],
		editorSummary: "The cloud marks a fixed part of the airflow rather than a fixed parcel of air.",
		population: "Lenticular clouds associated with mountain waves.",
		scope: "Separate motion of air from movement of the visible cloud pattern.",
		uncertainty: "Cloud position and visibility can change as wind and moisture change.",
		sources: [
			reference("Mountain Wave Activity Over the Southern Rockies", "National Weather Service", "https://www.weather.gov/abq/features_mountainwaves", "Documents nearly stationary waves and lenticular clouds under flowing air."),
			reference("How Clouds Form", "National Oceanic and Atmospheric Administration", "https://www.noaa.gov/jetstream/clouds/how-clouds-form", "Describes cooling as air rises, droplet formation and ongoing evaporation and condensation.")
		]
	}),
	cloudEntry({
		slug: "why-can-rain-streaks-hang-under-a-cloud-without-reaching-the-ground",
		title: "Why can rain streaks hang under a cloud without reaching the ground?",
		bottomLine: "Precipitation can fall into drier air and disappear before it reaches the ground. Liquid drops evaporate, and ice particles can turn directly into vapor or melt and then evaporate. The visible streaks are called virga when they do not reach the surface.",
		stableCore: ["The presence of falling particles below a cloud does not guarantee precipitation at the surface.", "Dry layers can remove part or all of the falling precipitation."],
		openQuestions: ["How dry is the air below the cloud?", "Does a surface observation show any precipitation reaching the ground?"],
		whatWouldChangeMinds: ["Compare the streaks with local surface observations and the humidity profile."],
		misconceptions: ["A rain-looking streak is not proof that the ground below it is wet."],
		editorSummary: "The presence of falling particles below a cloud does not guarantee precipitation at the surface.",
		population: "Rain and ice particles falling into air below a cloud.",
		scope: "Explain virga without treating appearance as a surface measurement.",
		uncertainty: "Some precipitation may reach the ground elsewhere beneath the same cloud.",
		sources: [
			reference("Hydrometeors Consisting of Falling Particles", "World Meteorological Organization", "https://cloudatlas.wmo.int/en/hydrometeors-falling-particles.html", "Defines virga as precipitation that does not reach Earth's surface."),
			reference("Description of the Hydrologic Cycle", "NOAA Northwest River Forecast Center", "https://www.nwrfc.noaa.gov/info/water_cycle/hydrology.cgi", "Explains evaporation and the liquid and ice routes to precipitation.")
		]
	}),
	cloudEntry({
		slug: "can-a-cloud-contain-liquid-water-below-freezing",
		title: "Can a cloud contain liquid water below freezing?",
		bottomLine: "Yes. Tiny droplets can stay liquid below 0 °C. This is called supercooling. Freezing often starts when a suitable particle or an existing ice crystal helps initiate the change. A cloud below freezing can therefore be mostly liquid, mostly ice, or a mixture.",
		stableCore: ["The freezing point does not say when an individual droplet actually freezes.", "Liquid droplets and ice crystals can coexist below 0 °C."],
		openQuestions: ["What temperatures occur within the cloud?", "Has precipitation phase been measured rather than inferred from temperature alone?"],
		whatWouldChangeMinds: ["Measure liquid droplets and ice particles in the same temperature layer."],
		misconceptions: ["A subfreezing temperature reading is not by itself a cloud-phase observation."],
		editorSummary: "The freezing point does not say when an individual droplet actually freezes.",
		population: "Atmospheric cloud layers below 0 °C.",
		scope: "Distinguish a freezing threshold from the observed phase of tiny droplets.",
		uncertainty: "Cloud phase depends on temperature range, particles and the cloud's history.",
		sources: [
			reference("What Causes a Wintry Mix of Precipitation?", "National Weather Service", "https://www.weather.gov/arx/why_wintrymix", "Explains why subfreezing clouds can still contain liquid drops."),
			reference("International Cloud Atlas Glossary", "World Meteorological Organization", "https://cloudatlas.wmo.int/glossary.html", "Defines supercooled liquid water and related cloud terms.")
		]
	}),
	cloudEntry({
		slug: "can-rain-form-without-any-ice-in-the-cloud",
		title: "Can rain form without any ice in the cloud?",
		bottomLine: "Yes. In a liquid cloud, droplets of different sizes fall at different speeds. A larger drop can catch smaller droplets and merge with them, growing until it falls as rain. This warm-rain process does not require snowflakes to form and melt.",
		stableCore: ["Some raindrops grow through collisions and merging of liquid droplets.", "An ice-based process is another route to rain, not a requirement for all rain."],
		openQuestions: ["Did the cloud extend into temperatures where ice was present?", "Did the drops have time to grow enough to fall and survive below the cloud?"],
		whatWouldChangeMinds: ["Compare the cloud's measured phase with the size spectrum of the falling drops."],
		misconceptions: ["Liquid rain at the ground does not identify which process formed it."],
		editorSummary: "Some raindrops grow through collisions and merging of liquid droplets.",
		population: "Rain-producing liquid clouds and mixed-phase alternatives.",
		scope: "Explain collision and coalescence rather than diagnose a particular shower.",
		uncertainty: "Cloud depth, liquid water and lifetime determine whether merging produces rain.",
		sources: [
			reference("Precipitation", "National Oceanic and Atmospheric Administration", "https://prod-01-alb-www-noaa.woc.noaa.gov/jetstream/atmosphere/precipitation", "Compares droplet merging with ice-crystal growth in mixed clouds."),
			reference("Coalescence", "National Weather Service", "https://forecast.weather.gov/glossary.php?word=coalescence", "Defines the joining of cloud droplets to form raindrops.")
		]
	}),
	cloudEntry({
		slug: "is-the-reported-cloud-ceiling-the-lowest-cloud-you-can-see",
		title: "Is the reported cloud ceiling the lowest cloud you can see?",
		bottomLine: "No. In routine surface weather reports, the ceiling is the base of the lowest layer classified as broken or overcast, or the reported vertical visibility into a surface obscuration. A few clouds can be lower than the ceiling without setting it.",
		stableCore: ["Cloud-base height can be reported for layers that do not meet the coverage requirement for a ceiling.", "When an obscuration blocks the view upward, the report can describe vertical visibility instead."],
		openQuestions: ["What coverage category is reported for the lowest layer?", "Is fog or another surface obscuration limiting the vertical view?"],
		whatWouldChangeMinds: ["Read the coverage codes and heights together in a reported observation."],
		misconceptions: ["A low scattered layer is not automatically the ceiling."],
		editorSummary: "Cloud-base height can be reported for layers that do not meet the coverage requirement for a ceiling.",
		population: "U.S. routine surface weather observation terminology.",
		scope: "Distinguish the ceiling from the lowest reported cloud base.",
		uncertainty: "Reports summarize conditions around a station rather than every point nearby.",
		sources: [
			reference("Federal Standard Definitions for Meteorological Services", "National Oceanic and Atmospheric Administration", "https://repository.library.noaa.gov/view/noaa/56579/noaa_56579_DS1.pdf#page=8", "Defines ceiling separately from the base height of a cloud layer."),
			reference("Weather Service Operations Handbook: Aviation Weather Observations", "National Oceanic and Atmospheric Administration", "https://repository.library.noaa.gov/view/noaa/47778/noaa_47778_DS1.pdf", "Specifies sky coverage and when a layer or obscuration establishes a ceiling.")
		]
	}),
	cloudEntry({
		slug: "does-an-automatic-cloud-height-sensor-see-the-whole-sky-at-once",
		title: "Does an automatic cloud-height sensor see the whole sky at once?",
		bottomLine: "No. A typical laser ceilometer points upward and estimates cloud-base height from the time it takes light to scatter back. A station can combine repeated readings as clouds pass over it to estimate layers and coverage. That is different from taking a picture of the whole sky at once.",
		stableCore: ["A ceilometer samples a relatively narrow upward path.", "Automatic reports can use a series of returns to estimate conditions."],
		openQuestions: ["How variable is the cloud field around the station?", "Is the layer within the instrument's reporting range?"],
		whatWouldChangeMinds: ["Compare the local time series with a simultaneous wide-sky observation."],
		misconceptions: ["One station reading does not locate every nearby cloud."],
		editorSummary: "A ceilometer samples a relatively narrow upward path.",
		population: "Automated U.S. surface cloud observations using a ceilometer.",
		scope: "Explain how a local vertical instrument supports a cloud report.",
		uncertainty: "Thin clouds, obscuration and range limits can restrict detection.",
		sources: [
			reference("Ceilometer", "National Weather Service", "https://www.weather.gov/asos/Ceilometer.html", "Explains the vertically pointed laser and time averaging used in automatic reports."),
			reference("Laser Ceilometer", "NOAA Physical Sciences Laboratory", "https://www.psl.noaa.gov/data/cruises/ceilometer.html", "Describes using reflected light to measure cloud base or vertical visibility.")
		]
	}),
	cloudEntry({
		slug: "can-two-overcast-skies-let-through-different-amounts-of-sunlight",
		title: "Can two overcast skies let through different amounts of sunlight?",
		bottomLine: "Yes. Overcast tells you the cloud layer covers the sky, not how much light gets through it. Some clouds cover the entire field of view yet let a bright glow through; thicker or denser layers can block more light. Cloud coverage and light transmission measure different things.",
		stableCore: ["Coverage describes how much of the sky is clouded.", "Transmission depends on the amount and kind of cloud particles along the light path."],
		openQuestions: ["Are the Sun's height and surface surroundings comparable?", "Is the report describing cloud cover or the cloud's thickness?"],
		whatWouldChangeMinds: ["Compare surface light measurements at the same solar angle under different overcast layers."],
		misconceptions: ["Complete cloud cover does not imply the same daylight level every time."],
		editorSummary: "Coverage describes how much of the sky is clouded.",
		population: "Ground observations of overcast skies.",
		scope: "Separate sky coverage from light transmission.",
		uncertainty: "Particle properties, layer depth and solar angle all affect observed brightness.",
		sources: [
			reference("Weather Service Operations Handbook: Aviation Weather Observations", "National Oceanic and Atmospheric Administration", "https://repository.library.noaa.gov/view/noaa/47778/noaa_47778_DS1.pdf", "Specifies sky coverage and when a layer or obscuration establishes a ceiling."),
			reference("Ten Basic Clouds", "National Oceanic and Atmospheric Administration", "https://www.noaa.gov/jetstream/clouds/ten-basic-clouds", "Shows that widespread cloud layers differ in thickness and how readily the Sun can be seen through them.")
		]
	}),
	cloudEntry({
		slug: "can-coastal-fog-form-even-on-a-windy-day",
		title: "Can coastal fog form even on a windy day?",
		bottomLine: "Yes. Wind can carry warm, moist air over colder water or ground. The air near that colder surface cools until it can form fog. This process, called advection fog, differs from the kind that often forms when the land cools on a calm night.",
		stableCore: ["Horizontal movement can bring moist air into contact with a colder surface.", "Different fog formation processes favor different wind and cloud conditions."],
		openQuestions: ["Is the incoming air moist relative to the surface temperature?", "Which way is the wind bringing air into the foggy area?"],
		whatWouldChangeMinds: ["Check the air, dew point and surface temperatures along the incoming wind path."],
		misconceptions: ["Fog does not always require clear skies or calm air."],
		editorSummary: "Horizontal movement can bring moist air into contact with a colder surface.",
		population: "Advection fog near coasts and other cool surfaces.",
		scope: "Explain how wind can support a fog-forming process.",
		uncertainty: "Mixing, changing winds and warmer surfaces can also thin or disperse the fog.",
		sources: [
			reference("Advection Fog", "National Weather Service", "https://www.weather.gov/safety/fog-advection", "Describes fog forming as moist air moves over a colder surface even with wind."),
			reference("How Fog Forms", "National Weather Service", "https://www.weather.gov/lmk/fog_tutorial", "Distinguishes cooling by advection from evaporation and mixing over water.")
		]
	}),
	cloudEntry({
		slug: "why-can-mist-rise-from-a-lake-when-the-air-is-cold",
		title: "Why can mist rise from a lake when the air is cold?",
		bottomLine: "Cold air passing over comparatively warm water picks up water vapor from the surface. Mixing with the colder air can make that moist air reach saturation, forming tiny liquid drops just above the water. The visible mist is sometimes called steam fog, even though it is neither boiling water nor visible water vapor.",
		stableCore: ["Steam fog involves evaporation from a relatively warm surface into cold air.", "The visible material is the liquid produced after the added vapor condenses."],
		openQuestions: ["How different are the air and water temperatures?", "Is the incoming cold air dry enough to acquire moisture from the lake?"],
		whatWouldChangeMinds: ["Compare readings of air temperature, water temperature and humidity near the water surface."],
		misconceptions: ["Steam fog can form over ordinary lake water far below boiling."],
		editorSummary: "Steam fog involves evaporation from a relatively warm surface into cold air.",
		population: "Steam fog over relatively warm water beneath cold air.",
		scope: "Distinguish evaporation and condensation from boiling.",
		uncertainty: "Wind, moisture and temperature contrast affect how much mist forms.",
		sources: [
			reference("How Fog Forms", "National Weather Service", "https://www.weather.gov/lmk/fog_tutorial", "Distinguishes cooling by advection from evaporation and mixing over water."),
			reference("Fog Glossary", "National Weather Service", "https://forecast.weather.gov/glossary.php?word=Fog", "Defines advection fog and fog produced by evaporation into cooler air.")
		]
	}),
	cloudEntry({
		slug: "why-do-clouds-sometimes-line-up-in-parallel-streets",
		title: "Why do clouds sometimes line up in parallel streets?",
		bottomLine: "Cold air moving over a warmer surface can develop long rolls of rising and sinking air. Clouds form along the rising parts where air cools enough to condense moisture. Gaps often mark the sinking parts. Seen from above, several rolls in a row can produce parallel cloud bands.",
		stableCore: ["Cloud streets can mark organized rolling convection.", "The bands often line up roughly with the prevailing low-level flow."],
		openQuestions: ["Is colder air moving across warmer water or land?", "Do the bands align with the wind or cut across it like another wave pattern?"],
		whatWouldChangeMinds: ["Compare the band orientation with the low-level wind and surface temperature pattern."],
		misconceptions: ["A regular row of clouds does not always trace a ridge or front."],
		editorSummary: "Cloud streets can mark organized rolling convection.",
		population: "Parallel shallow-convection cloud bands seen from the ground or satellite.",
		scope: "Explain formation of cloud streets and distinguish alternative banding mechanisms.",
		uncertainty: "Not every parallel band is a cloud street; waves can produce other patterns.",
		sources: [
			reference("Cloud Streets", "NOAA Physical Sciences Laboratory", "https://psl.noaa.gov/outreach/education/science/convection/Pattern_s2.html", "Explains the roll convection that forms lines of cloud."),
			reference("Cloud Streets and Gravity Waves in the Mid-Atlantic", "NOAA National Environmental Satellite, Data, and Information Service", "https://www.nesdis.noaa.gov/news/cloud-streets-and-gravity-waves-the-mid-atlantic", "Shows parallel streets in satellite images and explains alignment with wind.")
		]
	}),
	cloudEntry({
		slug: "why-does-a-thin-cloud-sometimes-have-a-round-hole-with-a-falling-streak",
		title: "Why does a thin cloud sometimes have a round hole with a falling streak?",
		bottomLine: "A fallstreak hole can form in a thin layer of supercooled liquid droplets. Where ice starts forming, ice crystals grow and nearby liquid drops can evaporate. Falling crystals leave a visible streak under the opening. Some cases occur after aircraft pass through the cold layer.",
		stableCore: ["A fallstreak hole is linked to a change from supercooled liquid toward ice.", "A hole and its trailing crystals can grow or change shape after the first freezing event."],
		openQuestions: ["Was there a shallow layer of supercooled cloud?", "Is the falling streak centered in or near the opening?"],
		whatWouldChangeMinds: ["Compare the shape and evolution with measurements of cloud phase and available movement records."],
		misconceptions: ["An opening does not require the whole cloud layer to have warmed or cleared."],
		editorSummary: "A fallstreak hole is linked to a change from supercooled liquid toward ice.",
		population: "Cavum features in thin supercooled cloud layers.",
		scope: "Explain the hole-and-streak combination rather than identify every round cloud gap.",
		uncertainty: "Appearance alone usually cannot establish what initiated the first freezing.",
		sources: [
			reference("Cavum", "World Meteorological Organization", "https://cloudatlas.wmo.int/en/clouds-supplementary-features-cavum.html", "Describes a hole in a supercooled layer with falling ice particles or wisps."),
			reference("Precipitation", "National Oceanic and Atmospheric Administration", "https://prod-01-alb-www-noaa.woc.noaa.gov/jetstream/atmosphere/precipitation", "Compares droplet merging with ice-crystal growth in mixed clouds.")
		]
	})
];
