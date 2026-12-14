import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:37:32.000Z";
const topicSlug = "physics-and-chemistry";

export const soundMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-zero-decibels-of-sound-pressure-mean-perfect-silence",
		title: "Does zero decibels of sound pressure mean perfect silence?",
		bottomLine: "No. Zero decibels of sound pressure in air means the pressure fluctuations equal a small reference value: 20 micropascals. Smaller fluctuations can have a negative reading. The minus sign means below the reference, not negative sound pressure amplitude.",
		stableCore: [
			"The decibel scale expresses a ratio to a reference.",
			"Other sound measurements can use different references, so the quantity matters."
		],
		openQuestions: [
			"Is the reading labeled sound pressure level?",
			"What reference and measurement range does the instrument use?"
		],
		whatWouldChangeMinds: ["Check the quantity and reference before interpreting a zero or negative reading."],
		misconceptions: ["Zero on a logarithmic scale does not mean the measured quantity is zero."],
		editorSummary: "Zero dB SPL in air marks a reference level rather than silence.",
		population: "Sound pressure level in air.",
		scope: "Interpret zero and negative levels on a logarithmic scale.",
		excludedEvidence: ["Exclude applying the airborne reference directly to underwater acoustics."],
		uncertainty: "Low readings can be limited by the instrument’s own noise.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Noise Measurement Handbook", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm", "", "Defines the airborne sound pressure reference and the logarithmic relationship.", "technical_reference", "supports", checkedAt),
			researchSource("NIST Guide to the SI: Chapter 8", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-8", "", "Explains why a logarithmic level must be interpreted relative to its stated reference.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-sound-power-and-sound-pressure-decibels-interchangeable",
		title: "Are sound power and sound pressure decibels interchangeable?",
		bottomLine: "No. Sound power describes how much acoustic energy the source emits per second. Sound pressure describes fluctuations at the microphone. The same machine can have the same power output while the pressure level changes with distance, direction and reflections.",
		stableCore: [
			"The two levels use different references and represent different physical quantities.",
			"A pressure measurement must be interpreted with its location and test conditions."
		],
		openQuestions: [
			"Does the manufacturer report a source power level or a pressure reading at a stated distance?",
			"Were the equipment operating conditions comparable?"
		],
		whatWouldChangeMinds: ["Compare the same quantity and use site measurements when the question is what reaches a particular spot."],
		misconceptions: ["The same decibel number in two specifications may refer to different quantities."],
		editorSummary: "Sound power describes the source; sound pressure describes a location.",
		population: "Acoustic equipment specifications and airborne measurements.",
		scope: "Distinguish power emission from the pressure at a receiver.",
		excludedEvidence: ["Exclude converting between the levels without a suitable propagation model."],
		uncertainty: "Room surfaces and source direction can affect a local pressure reading.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Noise Measurement Handbook", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm", "", "Defines sound power and explains its relationship to local sound pressure.", "technical_reference", "supports", checkedAt),
			researchSource("Recommended Practice for the Use of Metric Units in Building Design and Construction", "National Bureau of Standards", undefined, "https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote938.pdf", "", "Sets out separate units, formulas and reference values for the two quantities.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-same-noise-read-differently-in-dba-and-dbc",
		title: "Can the same noise read differently in dBA and dBC?",
		bottomLine: "Yes. A-weighting and C-weighting assign different emphasis to frequencies before combining them. A-weighting reduces the contribution of low frequencies more strongly. Bass-heavy sound can therefore read higher in dBC than in dBA at the same position.",
		stableCore: [
			"The letter describes a frequency weighting, not a unit conversion with a fixed offset.",
			"Two sounds get different dBA-to-dBC gaps if their frequency content differs."
		],
		openQuestions: [
			"Were the measurement periods and time settings the same?",
			"Is low-frequency sound a large part of the signal?"
		],
		whatWouldChangeMinds: ["Check both measurements or the frequency-band data when comparing noise with different spectra."],
		misconceptions: ["A single correction cannot convert every dBA reading to dBC."],
		editorSummary: "The same sound can produce different values under different frequency weightings.",
		population: "Airborne sound level meters with A- and C-weighting.",
		scope: "Explain why changing weighting changes the reported level.",
		excludedEvidence: ["Exclude using this comparison alone to infer exposure or compliance."],
		uncertainty: "The size and direction of a difference depend on the full spectrum.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Noise Measurement Handbook", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm", "", "Defines the weighting networks and compares their frequency responses.", "technical_reference", "supports", checkedAt),
			researchSource("OSHA Technical Manual: Noise", "Occupational Safety and Health Administration", undefined, "https://www.osha.gov/otm/section-3-health-hazards/chapter-5", "", "Explains the meaning of dBA and dBC and how meters use weighting.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-sounds-with-the-same-dba-have-different-frequency-content",
		title: "Can two sounds with the same dBA have different frequency content?",
		bottomLine: "Yes. A dBA number combines weighted frequencies into one level. A hum and a hiss can produce the same number while concentrating sound in very different parts of the spectrum. A frequency-band measurement shows distinctions the single number leaves out.",
		stableCore: [
			"Equal overall levels do not imply equal levels in each octave band.",
			"Band data can help distinguish a broad sound from one concentrated in a narrow frequency range."
		],
		openQuestions: [
			"Are band measurements available for both sounds?",
			"Were microphone position and averaging settings the same?"
		],
		whatWouldChangeMinds: ["Compare frequency-band levels for the two sounds alongside their overall readings."],
		misconceptions: ["A single dBA reading does not describe the sound’s pitch or spectrum."],
		editorSummary: "An octave-band report contains frequency information that one dBA value cannot convey.",
		population: "Airborne noise measurements using a common overall weighting.",
		scope: "Distinguish overall weighted level from frequency content.",
		excludedEvidence: ["Exclude using the overall level to identify a particular source."],
		uncertainty: "Octave bands can still hide narrow tones within a band.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("OSHA Technical Manual: Noise", "Occupational Safety and Health Administration", undefined, "https://www.osha.gov/otm/section-3-health-hazards/chapter-5", "", "Explains octave-band analysis and how weighted bands are combined into an overall level.", "technical_reference", "supports", checkedAt),
			researchSource("Noise Measurement Handbook", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm", "", "Defines overall frequency-weighted levels and frequency-band measurements.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-equivalent-average-noise-the-same-as-the-loudest-moment",
		title: "Is equivalent average noise the same as the loudest moment?",
		bottomLine: "No. The equivalent sound level, called Leq, represents the sound energy averaged across a stated time. A short loud event can contribute substantially to that average without making it equal to the maximum. A peak reading describes a different feature of the sound.",
		stableCore: [
			"The same Leq can occur with steady noise or with bursts separated by quiet.",
			"A reported maximum and a true instantaneous peak can use different detector settings."
		],
		openQuestions: [
			"How long was the averaging window?",
			"Does the highest reported figure mean a meter maximum or a peak level?"
		],
		whatWouldChangeMinds: ["Use a time history or report both average and maximum measurements when individual events matter."],
		misconceptions: ["An average sound level does not tell you how loud the loudest event was."],
		editorSummary: "Leq summarizes energy over time; maxima and peaks summarize high events.",
		population: "Time-varying environmental sound.",
		scope: "Distinguish energy averages from peak and maximum measurements.",
		excludedEvidence: ["Exclude deriving an event’s height or duration from Leq alone."],
		uncertainty: "Short events may be affected by the meter’s time response.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Noise Measurement Handbook", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm", "", "Defines equivalent sound level over a specified interval and describes time weighting.", "technical_reference", "supports", checkedAt),
			researchSource("OSHA Technical Manual: Noise", "Occupational Safety and Health Administration", undefined, "https://www.osha.gov/otm/section-3-health-hazards/chapter-5", "", "Distinguishes peak sound from other sound-level measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-you-average-decibel-readings-by-adding-and-dividing",
		title: "Can you average decibel readings by adding and dividing?",
		bottomLine: "For an energy average, no. Half an hour at 60 dB and half an hour at 70 dB combine to about 67.4 dB, not 65 dB. The calculation averages the sound energy on a linear scale and then converts back to decibels.",
		stableCore: [
			"The example uses two equal-duration equivalent levels with the same frequency weighting.",
			"For different durations, the energy contribution is weighted by the time each measurement covers."
		],
		openQuestions: [
			"Are both numbers equivalent levels for known intervals?",
			"Do the readings share the same weighting and reference?"
		],
		whatWouldChangeMinds: ["Use the duration and level of each nonoverlapping interval to compute the combined Leq."],
		misconceptions: ["An arithmetic mean of decibel numbers is not usually the equivalent sound level."],
		editorSummary: "Equivalent sound levels combine by averaging their energy, not their decibel values.",
		population: "Equivalent sound levels measured over separate intervals.",
		scope: "Explain energy averaging with a simple equal-time example.",
		excludedEvidence: ["Exclude mixing peak readings with equivalent levels or inconsistent frequency weightings."],
		uncertainty: "Rounded interval values limit the precision of the combined result.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Noise Measurement Handbook", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm", "", "Provides the calculation for combining equivalent levels across sample intervals.", "technical_reference", "supports", checkedAt),
			researchSource("Sound Level Descriptors", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/Environment/noise/resources/sound_descr.cfm", "", "Explains why louder periods receive more weight in the time-equivalent measure.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-day-night-average-noise-count-the-same-sound-differently-at-night",
		title: "Does day-night average noise count the same sound differently at night?",
		bottomLine: "Yes. In the U.S. day-night average sound level, or DNL, sound during the defined nighttime hours gets a 10 dB adjustment before the daily energy average is calculated. The adjustment changes the metric, not the physical sound a meter records.",
		stableCore: [
			"The measure summarizes a full day and combines contributions from multiple events.",
			"A plain 24-hour Leq does not apply the DNL nighttime adjustment."
		],
		openQuestions: [
			"Does the report give DNL or an unadjusted daily equivalent level?",
			"How much of the noise occurred during the defined night period?"
		],
		whatWouldChangeMinds: ["Check the time-of-day distribution and the metric’s weighting before comparing daily figures."],
		misconceptions: ["The nighttime adjustment does not mean a source physically becomes louder after dark."],
		editorSummary: "DNL weights nighttime sound more heavily than daytime sound.",
		population: "U.S. environmental noise reports using DNL.",
		scope: "Explain the built-in nighttime weighting without evaluating site-specific compliance.",
		excludedEvidence: ["Exclude applying the adjustment to individual instantaneous meter readings as physical levels."],
		uncertainty: "Different metrics and jurisdictions can use different time definitions.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Sound Level Descriptors", "Federal Highway Administration", undefined, "https://www.fhwa.dot.gov/Environment/noise/resources/sound_descr.cfm", "", "Defines DNL, its daily interval and its 10 dB nighttime adjustment.", "technical_reference", "supports", checkedAt),
			researchSource("Noise Measurement Handbook", "Federal Highway Administration", 2018, "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm", "", "Distinguishes time-equivalent levels from daily descriptors with extra weighting.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-high-stc-rating-guarantee-that-a-wall-blocks-bass",
		title: "Does a high STC rating guarantee that a wall blocks bass?",
		bottomLine: "No. Sound Transmission Class summarizes tested sound insulation across a specified range and is most useful for sounds such as speech. A wall with a high STC can still let through deep bass. Measurements by frequency are more useful when deep sound is the concern.",
		stableCore: [
			"Insulation can vary substantially across frequency bands even when two assemblies have the same overall rating.",
			"Very low frequencies can fall outside the range used to calculate STC."
		],
		openQuestions: [
			"Does the report include transmission loss at the frequencies that matter?",
			"Is the source speech, bass-heavy music or machinery?"
		],
		whatWouldChangeMinds: ["Compare frequency-specific test data for the assembly and the relevant source."],
		misconceptions: ["An STC rating is not a fixed decibel reduction at every frequency."],
		editorSummary: "STC is a single-number summary and does not guarantee low-frequency performance.",
		population: "Building partitions and laboratory airborne sound-insulation ratings.",
		scope: "Describe limitations of interpreting STC for low-frequency sources.",
		excludedEvidence: ["Exclude predicting the bass level in a given room from STC alone."],
		uncertainty: "Performance also depends on the installed assembly and other paths.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("E413-10: Classification for Rating Sound Insulation", "ASTM International", 2010, "https://store.astm.org/e0413-10.html", "", "Limits use of this rating for spectra unlike speech, including many music and machinery sources.", "technical_reference", "supports", checkedAt),
			researchSource("Sound Matters: How to Achieve Acoustic Comfort in the Contemporary Office", "U.S. General Services Administration", 2011, "https://www.gsa.gov/system/files/GSA_Sound_Matters_%28Dec_2011%29_508.pdf", "", "Describes the role of STC in rating speech transmission through partitions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-sound-travel-between-rooms-around-a-high-rated-wall",
		title: "Why can sound travel between rooms around a high-rated wall?",
		bottomLine: "Sound can take paths other than through the wall. It can pass through a shared ceiling space as airborne sound or travel as vibration through connected floors and framing. A wall tested by itself does not account for those paths.",
		stableCore: [
			"Building acousticians call transmission around the separating assembly flanking transmission.",
			"A relatively weak path can limit how much improvement a stronger wall provides."
		],
		openQuestions: [
			"Is there a shared ceiling void, duct or connected floor structure?",
			"Was the number measured in the completed rooms or in a laboratory?"
		],
		whatWouldChangeMinds: ["Use a field assessment that distinguishes direct transmission from other paths."],
		misconceptions: ["Sound heard next door does not prove it passed straight through the partition."],
		editorSummary: "Adjacent-room sound isolation depends on all paths connecting the rooms.",
		population: "Airborne sound and vibration transmitted between adjacent rooms.",
		scope: "Distinguish direct partition transmission from flanking.",
		excludedEvidence: ["Exclude identifying the dominant path from the wall specification alone."],
		uncertainty: "Construction details can determine which path dominates.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("soundPATHS: Predicting Sound Transmission Between Rooms", "National Research Council Canada", undefined, "https://nrc.canada.ca/en/research-development/products-services/software-applications/soundpaths-web-application-predict-sound-transmission-between-rooms", "", "Distinguishes direct and flanking transmission and combines them for apparent performance.", "technical_reference", "supports", checkedAt),
			researchSource("Facilities Standards for the Public Buildings Service: 2022 Addendum", "U.S. General Services Administration", 2022, "https://www.gsa.gov/system/files/P100%202022%20Addendum%20Final_.pdf", "", "Explains how building measurements include paths absent from isolated assembly laboratory ratings.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-high-stc-rating-predict-how-much-footstep-noise-passes-through-a-floor",
		title: "Does a high STC rating predict how much footstep noise passes through a floor?",
		bottomLine: "Not by itself. STC rates insulation against airborne sound. Footsteps excite the floor directly, so floor and ceiling systems are also tested for impact sound, often with a standardized tapping machine. A good airborne rating does not substitute for that test.",
		stableCore: [
			"Impact Insulation Class, or IIC, summarizes a different kind of test from STC.",
			"The whole tested floor-ceiling assembly matters, including the surface and layers beneath it."
		],
		openQuestions: [
			"Does the test use airborne sound or an impact source?",
			"Does the tested assembly match the actual floor and its finish?"
		],
		whatWouldChangeMinds: ["Use impact-sound data from a comparable floor system when the concern is footsteps."],
		misconceptions: ["A floor can perform differently against airborne speech and direct impacts."],
		editorSummary: "STC and IIC rate different ways sound reaches another room.",
		population: "Floor-ceiling assemblies tested for airborne and impact transmission.",
		scope: "Distinguish airborne ratings from the standardized impact test.",
		excludedEvidence: ["Exclude treating a tapping-machine result as exact prediction of every footstep."],
		uncertainty: "Impact sound can vary with the floor, impact type and connected structural paths.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("CCMC 12419-R: Canadian Code Compliance Evaluation", "National Research Council Canada", undefined, "https://nrc.canada.ca/en/certifications-evaluations-standards/canadian-construction-materials-centre/ccmc-publications/document.html?id=12419-R&type=cert", "", "Identifies separate test methods for airborne and tapping-machine impact sound ratings.", "technical_reference", "supports", checkedAt),
			researchSource("E413-10: Classification for Rating Sound Insulation", "ASTM International", 2010, "https://store.astm.org/e0413-10.html", "", "Defines STC as a classification derived from airborne sound insulation testing.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-gaps-undermine-the-sound-isolation-of-a-heavy-door",
		title: "Can gaps undermine the sound isolation of a heavy door?",
		bottomLine: "Yes. Sound can leak through gaps around or under the door rather than traveling through the door itself. A laboratory rating for a complete door assembly does not tell you what an unsealed installation will achieve.",
		stableCore: [
			"The assembly includes the door, frame and seals, not just the door panel.",
			"Openings elsewhere in the room can still limit overall privacy."
		],
		openQuestions: [
			"Does the test cover the frame, bottom seal and perimeter seals?",
			"Do the seals contact properly when the door closes?"
		],
		whatWouldChangeMinds: ["Check the installed assembly and measure the room-to-room result if the required performance matters."],
		misconceptions: ["A heavy door leaf alone does not guarantee that the doorway blocks sound well."],
		editorSummary: "Gaps can bypass the sound insulation of the door panel.",
		population: "Door openings in walls separating rooms.",
		scope: "Explain the acoustic significance of assembly gaps.",
		excludedEvidence: ["Exclude recommending modifications to clearance, ventilation or fire-protection systems."],
		uncertainty: "The effect of a gap depends on its size, location and the other transmission paths.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Sound Control Door Assemblies", "Unified Facilities Guide Specifications", undefined, "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2008%2034%2073.pdf", "", "Specifies acoustic ratings for complete door assemblies and details of perimeter and bottom seals.", "technical_reference", "supports", checkedAt),
			researchSource("Sound Matters: How to Achieve Acoustic Comfort in the Contemporary Office", "U.S. General Services Administration", 2011, "https://www.gsa.gov/system/files/GSA_Sound_Matters_%28Dec_2011%29_508.pdf", "", "Identifies sealed acoustic doors as part of managing sound between rooms.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-sound-masking-make-speech-less-clear-without-making-a-room-quieter",
		title: "Can sound masking make speech less clear without making a room quieter?",
		bottomLine: "Yes. Sound masking adds a controlled background sound. That can make speech less distinct by reducing how much it stands out. The room’s overall sound level may rise even while distant conversation becomes harder to follow.",
		stableCore: [
			"Masking changes the contrast between speech and background sound; it does not increase the insulation of a wall.",
			"The level and frequency balance of the added sound affect comfort."
		],
		openQuestions: [
			"Is the goal less intelligible speech or a lower total noise level?",
			"Is the masking level consistent across the occupied area?"
		],
		whatWouldChangeMinds: ["Compare speech intelligibility and background levels separately before and after a change."],
		misconceptions: ["Sound masking does not cancel or remove the original conversation."],
		editorSummary: "Masking can reduce speech intelligibility by adding background sound.",
		population: "Office and other indoor sound-masking applications.",
		scope: "Explain masking and distinguish it from reducing the source level.",
		excludedEvidence: ["Exclude assuming masking meets confidentiality requirements on its own."],
		uncertainty: "Effects depend on the room, placement of listeners and other noise.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Sound Matters: How to Achieve Acoustic Comfort in the Contemporary Office", "U.S. General Services Administration", 2011, "https://www.gsa.gov/system/files/GSA_Sound_Matters_%28Dec_2011%29_508.pdf", "", "Explains the use of controlled background sound for speech privacy.", "technical_reference", "supports", checkedAt),
			researchSource("Buildings and Health", "U.S. General Services Administration", undefined, "https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/health/buildings-and-health", "", "Discusses balancing speech intelligibility, comfort and privacy in indoor acoustic design.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-quiet-room-necessarily-have-a-short-reverberation-time",
		title: "Does a quiet room necessarily have a short reverberation time?",
		bottomLine: "No. A room can be quiet before anyone speaks and still let sound linger once it starts. Background level describes the noise already present. Reverberation time describes how long reflections take to die away after a sound stops.",
		stableCore: [
			"A room’s reverberation can vary by frequency and can change when people or furnishings absorb sound.",
			"Turning off a fan can reduce background noise while leaving most acoustic reflections unchanged."
		],
		openQuestions: [
			"Was sound measured when the room was idle or after a test sound stopped?",
			"At what frequencies and occupancy was the reverberation measured?"
		],
		whatWouldChangeMinds: ["Measure background noise and sound decay separately when investigating the room."],
		misconceptions: ["A low noise reading does not establish that a room controls reflections well."],
		editorSummary: "Background noise and reverberation describe different properties of a room.",
		population: "Occupied and unoccupied indoor acoustic environments.",
		scope: "Separate steady background sound from decay after an event.",
		excludedEvidence: ["Exclude inferring intelligibility from either measurement alone."],
		uncertainty: "Room geometry, finishes and occupancy can change measured decay.",
		searchDatabases: ["Public acoustic measurement manuals, building acoustics guides and standards summaries"],
		sources: [
			researchSource("Sound Matters: How to Achieve Acoustic Comfort in the Contemporary Office", "U.S. General Services Administration", 2011, "https://www.gsa.gov/system/files/GSA_Sound_Matters_%28Dec_2011%29_508.pdf", "", "Lists reverberation time and background noise as separate design metrics.", "technical_reference", "supports", checkedAt),
			researchSource("Acoustic Comfort", "Whole Building Design Guide", undefined, "https://stg.wbdg.org/resources/acoustic-comfort", "", "Distinguishes background noise control and reverberation control in rooms for learning.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
