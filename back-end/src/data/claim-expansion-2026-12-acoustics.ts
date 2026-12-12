import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:15:00.000Z";

export const acousticsClaims = [
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "do-two-equal-noise-sources-double-the-decibel-reading",
		title: "Do two equal noise sources double the decibel reading?",
		bottomLine: "No. If two independent sources each measure 60 decibels at the same spot when running alone, together they produce about 63 decibels there. The sound energy doubles, but the decibel number uses a logarithmic scale.",
		stableCore: [
			"When unrelated noises overlap, their average contributions add on a linear scale before the result is converted to decibels. Two equally strong contributions add about three decibels.",
			"Sounds that are precisely synchronized are a separate case. At some locations their waves can reinforce each other, while at other locations they can partly cancel."
		],
		openQuestions: [
			"What happens if one source is much louder than the other at the listening position?",
			"Do the combined sources have the same frequency content as the sources measured separately?"
		],
		whatWouldChangeMinds: ["Check the estimate by measuring each source and then both together at the same position with identical meter settings."],
		misconceptions: ["Three extra decibels does not mean a listener will perceive the sound as twice as loud."],
		editorSummary: "Doubling the combined sound intensity adds about three decibels instead of doubling the reading.",
		population: "Sound levels measured at a fixed point for independent, steady sources.",
		scope: "Explain when and how decibel levels combine, separating physical sound level from perceived loudness.",
		excludedEvidence: ["Exclude synchronized tones that interfere predictably when applying the three-decibel rule."],
		uncertainty: "The result depends on source independence and on using comparable measurements with the same weighting and settings.",
		searchDatabases: ["Technical references and publisher records"],
		sources: [
			researchSource(
				"17.3 Sound Intensity",
				"OpenStax University Physics Volume 1",
				2016,
				"https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity",
				"",
				"Defines decibel level from sound intensity on a logarithmic scale.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"OSHA Technical Manual, Section III, Chapter 5: Noise",
				"Occupational Safety and Health Administration",
				undefined,
				"https://www.osha.gov/otm/section-3-health-hazards/chapter-5",
				"",
				"Appendix B gives the formula for adding independent noise levels and an example of two equal levels adding about three decibels.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "does-doubling-distance-from-a-sound-source-always-cut-six-decibels",
		title: "Does doubling distance from a sound source always cut six decibels?",
		bottomLine: "About six decibels is the ideal result for a small source spreading sound freely in all directions. Doubling the distance spreads the same power over four times the area. In a room, beside a highway, or near a large speaker array, the change can differ.",
		stableCore: [
			"The inverse-square rule follows from the growing area of a sphere around a source. A listener twice as far away receives one-quarter of the sound intensity under those conditions.",
			"A long, busy roadway can behave more like a line of sources than one compact source. Walls, terrain and the ground can also change how much sound reaches a listener."
		],
		openQuestions: [
			"At what distance does a particular machine become small enough to behave approximately like a point source?",
			"How much do nearby walls change the decrease over the first few meters?"
		],
		whatWouldChangeMinds: ["Repeated readings at several distances, with source activity held steady and the surroundings documented."],
		misconceptions: ["A six-decibel decrease is not a universal conversion from distance to perceived loudness."],
		editorSummary: "The six-decibel rule assumes a point-like source and freely spreading sound.",
		population: "Sound from isolated compact sources, extended sources and sources in reflective spaces.",
		scope: "Compare ideal spreading with real sound level changes as listening distance increases.",
		excludedEvidence: ["Exclude changes in source power between measurements."],
		uncertainty: "Nearby surfaces, source direction and the way sound spreads can change the result.",
		searchDatabases: ["Technical references and publisher records"],
		sources: [
			researchSource(
				"17.3 Sound Intensity",
				"OpenStax University Physics Volume 1",
				2016,
				"https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity",
				"",
				"Derives the inverse-square relationship for intensity from the area of a spreading spherical wave.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"3. Acoustical Considerations",
				"Federal Highway Administration",
				undefined,
				"https://www.fhwa.dot.gov/Environment/noise/noise_barriers/design_construction/design/design03.cfm",
				"",
				"The highway engineering manual distinguishes spreading from a point source and from an extended line of traffic.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "do-acoustic-panels-stop-sound-from-reaching-the-next-room",
		title: "Do acoustic panels stop sound from reaching the next room?",
		bottomLine: "Panels that absorb sound can make a room less echoey, but their absorption rating does not tell you how much sound passes into the next room. That depends on the whole separation between the rooms, including the wall, door and gaps or other routes around them.",
		stableCore: [
			"An absorption rating describes how much incident sound a material absorbs under specified conditions. It is useful when choosing finishes to control reflections inside a room.",
			"A transmission rating describes how well an assembly blocks sound traveling through it. A partition can have a good lab rating but let sound pass around it through an open ceiling space, duct or gap."
		],
		openQuestions: [
			"Which route carries the most sound between two particular rooms: the wall, the door, the ceiling or a shared duct?",
			"Does the same treatment reduce low-pitched sound as much as speech?"
		],
		whatWouldChangeMinds: ["Measurements made both inside the treated room and on the other side of the installed partition, with each frequency range reported separately."],
		misconceptions: ["A rating for absorption is not a rating for blocking sound through a wall."],
		editorSummary: "Echo control and room-to-room isolation require different measurements.",
		population: "Interior panels, partitions and other assemblies separating rooms.",
		scope: "Distinguish absorption of sound inside a room from transmission and indirect paths between rooms.",
		excludedEvidence: ["Exclude claims about how much a single product blocks without testing the complete installation."],
		uncertainty: "The result depends on frequency, the wall or floor construction, gaps and indirect sound paths.",
		searchDatabases: ["Technical references and publisher records"],
		sources: [
			researchSource(
				"P100: Facilities Standards for the Public Buildings Service",
				"US General Services Administration",
				2024,
				"https://www.gsa.gov/system/files/P100%202024%20Final%20%281%29.pdf#page=164",
				"",
				"The acoustic criteria treat material absorption and sound isolation by assemblies as separate properties.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Classroom Acoustics",
				"Acoustical Society of America",
				undefined,
				"https://acousticalsociety.org/wp-content/uploads/2022/01/Classroom-Acoustics.pdf",
				"",
				"The design guide separates reducing reflected sound in a classroom from reducing transmission from adjoining spaces.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "education-and-learning",
		slug: "can-classroom-reverberation-make-speech-harder-to-understand",
		title: "Can classroom reverberation make speech harder to understand?",
		bottomLine: "Yes. If reflections linger, the end of one word can overlap the next. A teacher's voice may be audible but still hard to follow, especially with background noise or at seats farther from the speaker.",
		stableCore: [
			"The Acoustical Society of America distinguishes room reverberation from noise produced by other sources. Longer-lasting reflections can reduce the clarity of speech without making the room seem quiet.",
			"A field study in elementary schools found that differences in room reverberation were associated with differences in speech perception and recall of spoken items. It does not establish how much a renovation would improve grades."
		],
		openQuestions: [
			"Which seats gain the most when a particular classroom reduces late reflections?",
			"How much does a reduction in background noise help when reverberation remains the same?"
		],
		whatWouldChangeMinds: ["Classroom comparisons measuring speech comprehension before and after changes that distinguish reverberation from background noise."],
		misconceptions: ["Making the voice louder does not necessarily restore the clarity lost when successive sounds overlap."],
		editorSummary: "Audible words can still be difficult to understand when late reflections mask what comes next.",
		population: "Elementary classrooms and instructional rooms where listeners need to understand spoken words.",
		scope: "Examine the effects of prolonged reflections on speech understanding, keeping test performance distinct from long-term academic outcomes.",
		excludedEvidence: ["Exclude studies that measure sound level only without characterizing reflected sound or speech perception."],
		uncertainty: "Effects vary with listener distance, background noise, hearing and the room's pattern of reflections.",
		searchDatabases: [
			"Technical references and publisher records",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"Classroom Acoustics",
				"Acoustical Society of America",
				undefined,
				"https://acousticalsociety.org/wp-content/uploads/2022/01/Classroom-Acoustics.pdf",
				"",
				"The guide explains why excessive reflections and background noise can both impair speech in classrooms.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Effects of Classroom Acoustics on Performance and Well-Being in Elementary School Children: A Field Study",
				"Environment and Behavior",
				2010,
				"https://doi.org/10.1177/0013916509336813",
				"10.1177/0013916509336813",
				"The field study compared elementary classrooms with different amounts of reverberation, including tasks for speech perception and short-term recall.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "why-can-low-pitched-noise-be-heard-behind-a-barrier",
		title: "Why can low-pitched noise be heard behind a barrier?",
		bottomLine: "Sound waves can spread around the top and ends of a barrier. This is called diffraction. Lower pitches have longer wavelengths and generally spread farther into the area behind a barrier than higher pitches do.",
		stableCore: [
			"A barrier that blocks your view of a source can reduce sound without creating a silent zone. Sound following a longer path around an edge can still reach the listener.",
			"How well the barrier works depends on the wavelength, the height and length of the barrier, and where the source and listener are. Sound can also pass through a thin barrier or escape through a gap, which is different from diffraction."
		],
		openQuestions: [
			"How much of the remaining noise reaches the listener over the barrier rather than around its ends?",
			"How does moving the listener change the mix of pitches that remain audible?"
		],
		whatWouldChangeMinds: ["Frequency-by-frequency measurements at several positions behind a barrier while keeping the source steady."],
		misconceptions: ["Hearing a sound behind a wall does not establish that it passed directly through the wall."],
		editorSummary: "Lower pitches can remain audible because their longer waves spread farther into the area behind a barrier.",
		population: "Outdoor barriers blocking the direct line between a source and a listener.",
		scope: "Explain how sound diffracts around barrier edges, separating that route from sound passing through the barrier.",
		excludedEvidence: ["Exclude the acoustics of fully sealed room partitions when comparing the effect of open barrier edges."],
		uncertainty: "Real barriers also interact with the ground and nearby surfaces, so geometry and frequency both matter.",
		searchDatabases: ["Technical references and publisher records"],
		sources: [
			researchSource(
				"3. Acoustical Considerations",
				"Federal Highway Administration",
				undefined,
				"https://www.fhwa.dot.gov/Environment/noise/noise_barriers/design_construction/design/design03.cfm",
				"",
				"The highway barrier manual explains why lower frequencies diffract farther behind a barrier and distinguishes diffraction from transmission.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"1.6 Huygens’s Principle",
				"OpenStax University Physics Volume 3",
				2016,
				"https://openstax.org/books/university-physics-volume-3/pages/1-6-huygenss-principle",
				"",
				"The physics chapter describes diffraction around edges and through openings, including how its extent depends on wavelength.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "is-a-note-one-octave-higher-always-the-same-number-of-hertz-higher",
		title: "Is a note one octave higher always the same number of hertz higher?",
		bottomLine: "No. An octave is a ratio of two to one. From 220 to 440 hertz is an octave, and from 440 to 880 hertz is another octave. The higher pair differs by more hertz even though the musical interval is the same.",
		stableCore: [
			"In equal temperament, the twelve equal semitones of an octave are equal ratios, not equal additions of hertz. Multiplying the ratios for all twelve steps doubles the starting frequency.",
			"Real instruments need not be tuned exactly to those ideal frequencies. Piano tuners often make octaves slightly wider to account for how real strings vibrate."
		],
		openQuestions: [
			"How much does octave stretching vary with piano size and register?",
			"How closely do listeners' judgments of a matching octave follow the exact two-to-one ratio at very high or low pitches?"
		],
		whatWouldChangeMinds: ["Recordings that measure the frequencies of notes and compare them with listeners' or tuners' choices in the same register."],
		misconceptions: ["An octave is not a fixed frequency difference such as 220 hertz."],
		editorSummary: "Going up an octave doubles frequency, so the change in hertz depends on where you start.",
		population: "Musical notes with definite pitches and instruments tuned in octaves.",
		scope: "Explain the octave as a frequency ratio and distinguish ideal tuning from practical adjustments.",
		excludedEvidence: ["Exclude very noisy or unpitched sounds when comparing the pitch of two notes."],
		uncertainty: "Instrument design, tuning choices and perception can depart slightly from the ideal ratio.",
		searchDatabases: ["Technical references and publisher records"],
		sources: [
			researchSource(
				"13.4 Math and Music",
				"OpenStax Contemporary Mathematics",
				2023,
				"https://openstax.org/books/contemporary-mathematics/pages/13-4-math-and-music",
				"",
				"The textbook works through octave changes as doubling and halving frequencies.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Acoustics FAQ",
				"University of New South Wales",
				undefined,
				"https://phys.unsw.edu.au/jw/musFAQ.html",
				"",
				"The guide gives the two-to-one octave rule and explains why actual piano tuning often stretches it slightly.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt)
];
