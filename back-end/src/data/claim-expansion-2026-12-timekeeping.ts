import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:05:28.000Z";

export const timekeepingClaims = [
	reviewedEntry({
		topicSlug: "astronomy-and-space",
		slug: "why-does-the-calendar-skip-some-leap-years",
		title: "Why does the calendar skip some leap years?",
		bottomLine: "Adding February 29 every four years would make the calendar drift slowly against the seasons. The Gregorian calendar skips leap days in century years unless the year is divisible by 400. That is why 1900 was not a leap year and 2000 was.",
		stableCore: [
			"The seasonal cycle is about 365.2422 days, slightly less than 365 and a quarter days.",
			"The Gregorian rule adds 97 leap days in 400 years, making the calendar year average 365.2425 days."
		],
		openQuestions: [
			"How much would the dates of the seasons drift under a different rule?",
			"How closely does the mean seasonal year match the calendar over long periods?"
		],
		whatWouldChangeMinds: ["Compare the mean lengths of proposed calendar cycles with astronomical estimates of the seasonal year."],
		misconceptions: ["The four-year rule has an exception: century years must be divisible by 400."],
		editorSummary: "Gregorian leap days keep dates aligned with the seasons more closely than adding a day every fourth year.",
		population: "The Gregorian civil calendar and Earth's seasonal cycle.",
		scope: "Explain the century exception and average year length.",
		excludedEvidence: ["Exclude historical adoption dates and other calendar systems."],
		uncertainty: "The seasonal year varies slightly over long periods, so the alignment is approximate.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("Leap Years", "U.S. Naval Observatory", undefined, "https://aa.usno.navy.mil/faq/leap_years", "", "Gives the Gregorian rule and derives 97 leap days per 400 years.", "technical_reference", "supports", checkedAt),
			researchSource("The Calendar", "OpenStax Astronomy 2e", 2022, "https://openstax.org/books/astronomy-2e/pages/4-4-the-calendar", "", "Compares the Julian and Gregorian leap-year rules and their alignment with the seasonal year.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "astronomy-and-space",
		slug: "why-does-utc-sometimes-have-a-leap-second",
		title: "Why does UTC sometimes have a leap second?",
		bottomLine: "Earth's rotation does not keep exactly the same pace as atomic time. A leap second adjusts Coordinated Universal Time (UTC) so civil time stays close to time measured from Earth's rotation.",
		stableCore: [
			"UT1 tracks Earth's rotation. UTC uses seconds defined by an atomic standard.",
			"The existing rule uses a difference of about 0.9 seconds between UTC and UT1 as the threshold for adjustment. An international decision calls for allowing a larger difference by 2035."
		],
		openQuestions: [
			"When would the measured drift trigger another adjustment under the applicable rules?",
			"What tolerance will apply after the international transition?"
		],
		whatWouldChangeMinds: ["Compare UT1 measurements with UTC and check the applicable international time standard."],
		misconceptions: ["A leap second changes the counting of UTC seconds; it does not change the duration of a second."],
		editorSummary: "Leap seconds keep civil time close to a time scale based on Earth's uneven rotation.",
		population: "UTC, UT1 and the international leap-second rule.",
		scope: "Explain the reason for leap seconds and distinguish it from plans to change the tolerance.",
		excludedEvidence: ["Exclude predictions of specific future adjustment dates."],
		uncertainty: "Earth's rotation varies, and policy determines how large a difference is allowed.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("Leap second and UT1-UTC information", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/time-and-frequency-division/time-services/leap-second-and-ut1-utc-information", "", "Distinguishes rotation-based UT1 from atomic time and explains the 0.9-second threshold.", "technical_reference", "supports", checkedAt),
			researchSource("On the use and future development of UTC", "General Conference on Weights and Measures", 2022, "https://www.bipm.org/en/cgpm-2022/resolution-4", "", "Records the decision to increase the maximum permitted difference in or before 2035.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "what-does-a-caesium-atomic-clock-count",
		title: "What does a caesium atomic clock count?",
		bottomLine: "It counts cycles from an electronic oscillator tuned to a frequency that caesium atoms respond to. That frequency defines the second: 9,192,631,770 cycles make one second.",
		stableCore: [
			"The atoms change between two energy states at a characteristic microwave frequency. The clock uses their response to keep its oscillator on tune.",
			"The definition specifies unperturbed caesium-133 atoms. A real clock must account for effects such as magnetic fields that can shift its measured frequency."
		],
		openQuestions: [
			"How well has a particular clock measured or corrected its environmental shifts?",
			"How consistently do independent clock laboratories reproduce the second?"
		],
		whatWouldChangeMinds: ["Compare independently operated caesium standards with their corrections and uncertainties stated."],
		misconceptions: ["The atoms act as a reference for the oscillator; the clock does not count atoms decaying."],
		editorSummary: "A caesium clock stabilizes an oscillator using an atomic transition that defines the SI second.",
		population: "Caesium-133 frequency standards.",
		scope: "Explain how the atomic reference relates to counted cycles.",
		excludedEvidence: ["Exclude performance rankings among different clock designs."],
		uncertainty: "The defined frequency is exact; a measurement made by a real clock has uncertainty.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("Second", "International Bureau of Weights and Measures", undefined, "https://www.bipm.org/en/si-base-units/second", "", "Specifies the exact frequency of the unperturbed caesium-133 transition used to define the second.", "technical_reference", "supports", checkedAt),
			researchSource("How Do Atomic Clocks Work?", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/atomic-clocks/how-do-atomic-clocks-work", "", "Explains how the atom's response steers a clock oscillator.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "how-does-a-quartz-watch-keep-time",
		title: "How does a quartz watch keep time?",
		bottomLine: "A tiny quartz crystal vibrates at a steady rate when driven by a circuit. The watch counts those vibrations to mark time.",
		stableCore: [
			"Quartz converts a voltage into a small change in shape and produces a voltage when it bends. The circuit uses this two-way effect to keep the crystal vibrating.",
			"A common watch crystal vibrates 32,768 times a second. The circuit can divide that rate by two fifteen times to get one pulse a second."
		],
		openQuestions: [
			"How much does temperature change the rate of a particular watch?",
			"Does the watch compensate for temperature or gradual changes in the crystal?"
		],
		whatWouldChangeMinds: ["Measure the watch against a reference clock over time and at different temperatures."],
		misconceptions: ["A battery supplies energy, but the crystal and circuit set the rate."],
		editorSummary: "A quartz watch counts vibrations sustained by an electrical circuit.",
		population: "Battery-powered quartz watches.",
		scope: "Explain how quartz vibration becomes a usable time signal.",
		excludedEvidence: ["Exclude GPS- or radio-corrected performance and comparisons among commercial watches."],
		uncertainty: "Temperature and aging can change a real crystal's frequency slightly.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("The Evolution of Time Measurement, Part 2 - Quartz Clocks", "IEEE Instrumentation and Measurement Magazine", 2011, "https://www.nist.gov/publications/evolution-time-measurement-part-2-quartz-clocks", "", "Reviews quartz oscillators and the design and limitations of quartz wristwatches.", "technical_reference", "supports", checkedAt),
			researchSource("Everyday Time and Atomic Time: Part 3", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/blogs/taking-measure/everyday-time-and-atomic-time-part-3", "", "Explains piezoelectric coupling, oscillator feedback and temperature sensitivity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "astronomy-and-space",
		slug: "why-is-solar-noon-not-always-at-twelve",
		title: "Why isn't solar noon always at 12:00?",
		bottomLine: "Solar noon is when the Sun crosses the north-south line in your sky. Clock noon follows the time zone. The two can differ because of where you are in the zone, the date and any daylight saving adjustment.",
		stableCore: [
			"Away from a time zone's reference meridian, the Sun crosses the local meridian earlier to the east and later to the west, all else equal.",
			"Earth's tilted axis and noncircular orbit make apparent solar time run ahead of or behind mean solar time over the year."
		],
		openQuestions: [
			"What is the location's longitude and UTC offset on the observation date?",
			"How much of the difference comes from the seasonal shift rather than the time-zone offset?"
		],
		whatWouldChangeMinds: ["Compare the measured meridian crossing with a calculation using longitude, date and civil clock offset."],
		misconceptions: ["At solar noon the Sun need not be directly overhead."],
		editorSummary: "Longitude, the seasonal variation in apparent solar time and civil clock rules can separate solar noon from 12:00.",
		population: "Local solar noon compared with the civil clock.",
		scope: "Explain the geographic and astronomical offsets.",
		excludedEvidence: ["Exclude sunrise, sunset and local horizon visibility calculations."],
		uncertainty: "The size and sign of the offset depend on longitude, date and the legal time offset.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("The Equation of Time", "U.S. Naval Observatory", undefined, "https://aa.usno.navy.mil/faq/eqtime", "", "Explains how Earth's axial tilt and changing orbital speed affect apparent solar time.", "technical_reference", "supports", checkedAt),
			researchSource("General Solar Position Calculations", "NOAA Global Monitoring Laboratory", undefined, "https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF", "", "Gives a solar-noon calculation that accounts for longitude, time-zone offset and the equation of time.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "astronomy-and-space",
		slug: "why-do-stars-cross-the-sky-earlier-each-night",
		title: "Why do stars cross the sky earlier each night?",
		bottomLine: "Earth takes about 23 hours and 56 minutes to turn once relative to distant stars. During that turn it also moves around the Sun, so it must turn a little farther to bring the Sun back to the same part of the sky. A star crosses the local meridian roughly four minutes earlier each day on the clock.",
		stableCore: [
			"A solar day averages 24 hours; a day measured relative to the stars is about four minutes shorter.",
			"Over a month the shift adds up to roughly two hours, which helps explain why different constellations are visible at the same evening hour in different seasons."
		],
		openQuestions: [
			"When does a given star cross the meridian at the observer's location?",
			"Is that crossing visible in darkness at this time of year?"
		],
		whatWouldChangeMinds: ["Record one star's meridian-crossing time for several nights at the same site and compare the intervals."],
		misconceptions: ["Earth's orbit, rather than a large daily change in its spin, accounts for most of the difference between the two day lengths."],
		editorSummary: "Earth has to turn a little farther to face the Sun again than it does to face a distant star again.",
		population: "The apparent motion of distant stars seen from a fixed location on Earth.",
		scope: "Explain the solar and sidereal day difference.",
		excludedEvidence: ["Exclude the changing daily positions of the Moon and planets."],
		uncertainty: "The four-minute shift is approximate and refers to clock time without a civil time change.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("Sidereal Time", "U.S. Naval Observatory", undefined, "https://aa.usno.navy.mil/data/siderealtime", "", "Quantifies sidereal time and the approximate daily shift in a star's meridian crossing.", "technical_reference", "supports", checkedAt),
			researchSource("Keeping Time", "OpenStax Astronomy", undefined, "https://openstax.org/books/astronomy/pages/4-3-keeping-time", "", "Uses Earth's rotation and orbit to explain why the solar day is longer.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "is-there-one-master-clock-that-defines-utc",
		title: "Is there one master clock that defines UTC?",
		bottomLine: "No. The International Bureau of Weights and Measures computes UTC from clock comparisons reported by laboratories around the world. Local laboratories keep and distribute their own close approximations of that shared reference.",
		stableCore: [
			"UTC is a computed reference. Its final values use measurements collected after the fact.",
			"A national laboratory can broadcast its live approximation. The monthly Circular T reports the measured differences between UTC and each participating laboratory's time scale."
		],
		openQuestions: [
			"How close was a particular laboratory's time to UTC on a given date?",
			"What contributing clocks and comparison links were available for that interval?"
		],
		whatWouldChangeMinds: ["Check the published UTC offset for the laboratory and time period in question."],
		misconceptions: ["A time signal from one national laboratory is a local realization of UTC, not the output of a single world clock."],
		editorSummary: "UTC combines measurements contributed by laboratories; live signals are local approximations.",
		population: "International UTC and the local laboratory time scales that approximate it.",
		scope: "Distinguish the reference calculation from live distribution.",
		excludedEvidence: ["Exclude how individual devices handle leap seconds."],
		uncertainty: "Local approximations differ slightly, and their offsets change with time.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("UTC", "International Bureau of Weights and Measures", undefined, "https://www.bipm.org/en/time-department/utc", "", "Describes international clock contributions, local time scales and the monthly publication of offsets.", "technical_reference", "supports", checkedAt),
			researchSource("Introduction to UTC(NIST)", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/time-and-frequency-division/time-realization/utcnist-time-scale/introduction-utcnist", "", "Explains the distinction between computed UTC and the real-time U.S. laboratory realization.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug: "physics-and-chemistry",
		slug: "why-does-network-delay-affect-computer-clock-synchronization",
		title: "Why does network delay affect computer clock synchronization?",
		bottomLine: "A time reply takes time to reach your computer. The Network Time Protocol compares timestamps in both directions to estimate how far apart the clocks are. If the request and reply take different amounts of time, that estimate can be off even when the server's clock is accurate.",
		stableCore: [
			"The protocol uses the local and remote send and receive times to estimate the round-trip delay and the difference between the clocks.",
			"If one direction consistently takes longer than the other, repeated measurements can reduce random variation without removing that bias."
		],
		openQuestions: [
			"How much does the path delay vary between measurements?",
			"Do multiple time sources agree within their estimated uncertainty?"
		],
		whatWouldChangeMinds: ["Compare the network estimate with a local reference clock to separate network effects from clock drift."],
		misconceptions: ["A high-quality server clock cannot by itself remove uncertainty from the path between server and client."],
		editorSummary: "Unequal travel times can bias the clock offset inferred from a two-way exchange.",
		population: "Ordinary two-way network time synchronization.",
		scope: "Explain the measurement distinction between network delay and clock difference.",
		excludedEvidence: ["Exclude network security and claims about the accuracy of a particular connection."],
		uncertainty: "Real accuracy depends on the path, timestamping and the local clock's stability.",
		searchDatabases: ["Metrology standards, observatory and timekeeping references"],
		sources: [
			researchSource("Network Time Protocol Version 4: Protocol and Algorithms Specification", "Internet Engineering Task Force", 2010, "https://www.rfc-editor.org/info/rfc5905/", "", "Specifies the four-timestamp exchange and equations for offset and round-trip delay.", "technical_reference", "supports", checkedAt),
			researchSource("NIST Internet Time Service (ITS)", "National Institute of Standards and Technology", undefined, "https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its", "", "Discusses path delay and time-transfer uncertainty on practical Internet links.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
