import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:10:11.000Z";
const topicSlug = "energy-and-infrastructure";
const mapMatchingBenchmark = researchSource("Open source map matching with Markov decision processes: A new method and a detailed benchmark with existing approaches", "Transactions in GIS", 2023, "https://onlinelibrary.wiley.com/doi/10.1111/tgis.13107", "10.1111/tgis.13107", "Compares map-matching methods on multiple datasets. The published correction concerns numbering in the introduction.", "landmark_study", "supports", checkedAt);

export const positioningClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-does-a-gps-receiver-usually-need-four-satellites",
		title: "Why does a GPS receiver usually need four satellites?",
		bottomLine: "An ordinary GPS fix solves for four unknowns: your position in three dimensions and the error in the receiver's clock. Each satellite provides one measurement, so the receiver normally needs at least four.",
		stableCore: [
			"The receiver estimates how long each radio signal took to arrive. An error in its own clock shifts all the apparent distances.",
			"The measurements are solved together for both position and clock offset. More usable signals can provide extra information when their directions are well spread."
		],
		openQuestions: [
			"Which satellites provide usable direct signals?",
			"Is a separate aid, such as a known height, available to constrain the solution?"
		],
		whatWouldChangeMinds: ["Compare solutions with different sets of satellite measurements while holding receiver assumptions fixed."],
		misconceptions: ["There is no dedicated fourth satellite measuring only time. Each satellite supplies the same kind of timing measurement."],
		editorSummary: "Four measurements are normally needed to estimate three position coordinates and one receiver-clock offset.",
		population: "Standalone GPS fixes using satellite timing measurements.",
		scope: "Explain the four unknowns in a basic three-dimensional solution.",
		excludedEvidence: ["Exclude fixes that use separately known height, clock information or external positioning aids."],
		uncertainty: "Even four usable satellites can give a weak fix if their geometry is poor.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("Code Based Positioning (SPS)", "European Space Agency Navipedia", undefined, "https://gssc.esa.int/navipedia/index.php/Code_Based_Positioning_%28SPS%29", "", "Sets out the basic position and clock solution from at least four satellite measurements.", "technical_reference", "supports", checkedAt),
			researchSource("How Satellite Navigation Works", "European Space Agency", undefined, "https://gssc.esa.int/navipedia/bookshelf/books/1.pdf", "", "Illustrates how time-of-flight measurements help locate a receiver and account for clock offset.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-gps-show-the-wrong-side-of-the-street-downtown",
		title: "Why can GPS show the wrong side of the street downtown?",
		bottomLine: "Tall buildings can block direct signals and bounce others toward your receiver. A reflected signal has traveled farther, which can make the receiver misjudge the distance to a satellite. Missing signals can also make the position harder to pin down.",
		stableCore: [
			"A building can block the direct signal so that only a reflection reaches the receiver.",
			"When direct and reflected versions arrive together, they can interfere with the receiver's timing measurement."
		],
		openQuestions: [
			"Which signals reached the device directly?",
			"Is the discrepancy in the receiver's location estimate, the map or the way the app places the dot?"
		],
		whatWouldChangeMinds: ["Compare fixes at surveyed points along the street and in open sky using the same receiver."],
		misconceptions: ["Seeing many satellite signals does not mean all of them are useful or arrived directly."],
		editorSummary: "Signal blockage and reflection can degrade satellite positions between tall buildings.",
		population: "Satellite positioning in streets surrounded by buildings.",
		scope: "Explain direct-path blockage and reflection without assigning errors to a particular app.",
		excludedEvidence: ["Exclude a guarantee of any device's street-level accuracy."],
		uncertainty: "The size and direction of the error depend on the surroundings, satellite directions and receiver processing.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("GPS Accuracy", "National Coordination Office for Space-Based Positioning, Navigation, and Timing", undefined, "https://www.gps.gov/gps-accuracy", "", "Identifies blockage and reflected signals as common causes of position errors near buildings.", "technical_reference", "supports", checkedAt),
			researchSource("Urban positioning: 3D mapping-aided GNSS using dual-frequency pseudorange measurements from smartphones", "NAVIGATION", 2021, "https://onlinelibrary.wiley.com/doi/full/10.1002/navi.448", "10.1002/navi.448", "Distinguishes blocked direct paths from interference between direct and reflected signals in smartphone measurements.", "landmark_study", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-gps-height-often-less-precise-than-location-on-a-map",
		title: "Why is GPS height often less precise than location on a map?",
		bottomLine: "The receiver can get satellite signals from different compass directions, but the satellites it can see are all above its horizon. That uneven geometry often makes height harder to pin down than position across the ground.",
		stableCore: [
			"The effect of satellite layout on a position estimate can be summarized separately for horizontal and vertical directions.",
			"This difference in uncertainty is separate from a difference in height reference, such as height above an ellipsoid versus elevation on a map."
		],
		openQuestions: [
			"How well are the usable satellites spread across the sky?",
			"Does the device supplement satellite height with a pressure sensor or a ground model?"
		],
		whatWouldChangeMinds: ["Compare horizontal and vertical fixes against a surveyed reference, using the same height datum and recording satellite geometry."],
		misconceptions: ["Good accuracy for the map dot does not establish equally good accuracy for its height."],
		editorSummary: "Satellite geometry often amplifies vertical position errors more than horizontal position errors.",
		population: "Ordinary satellite positioning with satellites visible above the receiver.",
		scope: "Explain the usual difference in horizontal and vertical uncertainty.",
		excludedEvidence: ["Exclude promises about a specific receiver and differences caused by a height-datum mismatch."],
		uncertainty: "The horizontal-to-vertical accuracy ratio is not fixed and changes with the satellites and equipment.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("Positioning Error", "European Space Agency Navipedia", undefined, "https://gssc.esa.int/navipedia/index.php/Positioning_Error", "", "Derives separate horizontal and vertical geometry factors from satellite-to-receiver directions.", "technical_reference", "supports", checkedAt),
			researchSource("Global Positioning System Standard Positioning Service Performance Standard, 5th edition", "U.S. Department of Defense", 2020, "https://www.gps.gov/sites/default/files/2025-07/2020-SPS-performance-standard.pdf", "", "Specifies separate global-average 95th-percentile horizontal and vertical position error standards.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-gps-height-differ-from-elevation-on-a-map",
		title: "Why can GPS height differ from elevation on a map?",
		bottomLine: "They may use different zero levels. Satellite positioning can give height above a smooth mathematical model of Earth called an ellipsoid. A map may give elevation in a vertical datum tied to a gravity-based reference surface closer to mean sea level.",
		stableCore: [
			"A compatible geoid model can convert an ellipsoidal height into an estimate of elevation in a specified vertical datum.",
			"The correction varies by location. Some devices and apps apply a height conversion before showing a number."
		],
		openQuestions: [
			"What height reference does the app or receiver use?",
			"Which vertical datum and geoid model were used for the map?"
		],
		whatWouldChangeMinds: ["Compare the two values after bringing them into the same vertical datum, then check them against a survey benchmark."],
		misconceptions: ["A sizable difference between two altitude displays does not by itself show that one receiver is failing."],
		editorSummary: "Convert both heights to the same reference before comparing them.",
		population: "GNSS heights and elevations reported by maps or surveying systems.",
		scope: "Explain the reference-surface difference and the need for a compatible conversion.",
		excludedEvidence: ["Exclude guidance on legal survey boundaries and work requiring a certified datum transformation."],
		uncertainty: "Models and source measurements have uncertainty even after a correct conversion.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("The Geoid Height Service", "NOAA National Geodetic Survey", undefined, "https://geodesy.noaa.gov/web_services/geoid.shtml", "", "Describes converting ellipsoid height to orthometric height in a specified U.S. datum.", "technical_reference", "supports", checkedAt),
			researchSource("Vertical Datums", "NOAA National Geodetic Survey", undefined, "https://www.geodesy.noaa.gov/docs/datums.html", "", "Explains how geoid models relate GNSS heights to elevations in a vertical datum.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-phone-get-a-gps-fix-without-mobile-data",
		title: "Can a phone get a GPS fix without mobile data?",
		bottomLine: "Yes, if its satellite receiver is enabled and can get usable signals. The receiver can estimate your position from the satellites without a mobile data connection. Downloading the map, getting live traffic and planning routes are separate tasks.",
		stableCore: [
			"A phone can combine satellite positions with other location sources when those are available. Satellite reception itself is a separate process.",
			"An app may navigate offline if it has map and routing data saved for the area. That depends on the app and travel mode."
		],
		openQuestions: [
			"Will the phone use its satellite receiver in the selected mode and settings?",
			"Is the whole route stored in a format the app can use offline?"
		],
		whatWouldChangeMinds: ["With an offline map already saved, check whether the phone obtains a new satellite fix outside without mobile data."],
		misconceptions: ["A blank map without internet does not necessarily mean the phone has no position fix."],
		editorSummary: "A satellite fix can work offline; map, routing and traffic features have their own data needs.",
		population: "Phones equipped with satellite navigation receivers.",
		scope: "Separate the position fix from app features that may need online data.",
		excludedEvidence: ["Exclude guarantees for particular airplane-mode implementations or emergency navigation."],
		uncertainty: "Device settings, satellite visibility and the app's stored map coverage affect what works offline.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("LocationManager", "Android Developers", undefined, "https://developer.android.com/reference/android/location/LocationManager", "", "Identifies a provider that determines location from GNSS satellites and distinguishes it from network-based location.", "technical_reference", "supports", checkedAt),
			researchSource("Download areas & navigate offline in Google Maps", "Google Maps Help", undefined, "https://support.google.com/maps/answer/6291838", "", "Documents an example of offline navigation and the limits imposed by downloaded map coverage.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-navigation-app-put-you-on-a-parallel-road",
		title: "Why can a navigation app put you on a parallel road?",
		bottomLine: "An app may use an estimated position and the shape of nearby roads to guess which road you're on. If two roads are close together, slightly inaccurate or widely spaced readings can make the wrong road look like the better fit.",
		stableCore: [
			"Map matching can consider a sequence of observations and how roads connect, rather than picking the nearest road each time.",
			"The road map is another source of error: it may omit a road or draw it in the wrong place."
		],
		openQuestions: [
			"Is the estimated position already wrong, or does the error appear only after the app matches it to a road?",
			"Can the latest traveled path distinguish the two roads at a junction?"
		],
		whatWouldChangeMinds: ["Compare raw fixes, the mapped route and an independently recorded route on the same drive."],
		misconceptions: ["A dot drawn exactly on a road can reflect the app's inference, not a precise location measurement."],
		editorSummary: "Road matching is useful but can choose the wrong route when alternatives fit noisy observations.",
		population: "Road-navigation systems that match position traces to a road network.",
		scope: "Explain why one mapped road can be inferred from ambiguous location data.",
		excludedEvidence: ["Exclude undocumented behavior of individual apps."],
		uncertainty: "The error rate depends on the road geometry, sample timing, map and algorithm.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("Hidden Markov Map Matching Through Noise and Sparseness", "ACM SIGSPATIAL GIS", 2009, "https://www.microsoft.com/en-us/research/publication/hidden-markov-map-matching-noise-sparseness/", "10.1145/1653771.1653818", "Tests map matching on known routes as sampling is reduced and location noise increases.", "landmark_study", "supports", checkedAt),
			{
				...mapMatchingBenchmark,
				citationStatus: "corrected",
				statusSources: [
					...mapMatchingBenchmark.statusSources ?? [],
					"https://doi.org/10.1111/tgis.13162"
				]
			}
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-inertial-navigation-drift-without-an-external-fix",
		title: "Why does inertial navigation drift without an external fix?",
		bottomLine: "An inertial system estimates where it has gone by adding up measurements of motion over time. Small sensor errors add up too. A system can keep producing a position without a satellite signal while gradually drifting away from its true position.",
		stableCore: [
			"Accelerometer readings are combined over time to estimate velocity, then displacement. A small constant acceleration error can therefore have a growing effect on position.",
			"Gyroscope errors can tilt the estimated reference direction. The system can then mistake part of gravity for movement."
		],
		openQuestions: [
			"How long is the system running without an independent reference?",
			"Does it have another source of position or motion information to correct drift?"
		],
		whatWouldChangeMinds: ["Compare position estimates with known reference points at increasing times since the last independent correction."],
		misconceptions: ["A continuous position display is not evidence that position error stays bounded when the system has no external corrections."],
		editorSummary: "Errors in motion and orientation can accumulate in an inertial position estimate.",
		population: "Unaided inertial estimates using accelerometers and gyroscopes.",
		scope: "Explain why sensor errors accumulate and why independent measurements can help.",
		excludedEvidence: ["Exclude claims about navigation performance for particular vehicles or devices."],
		uncertainty: "Drift depends on sensor quality, calibration and motion, so there is no universal error rate.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("An Introduction to Inertial Navigation", "University of Cambridge Computer Laboratory", 2007, "https://www.cl.cam.ac.uk/techreports/UCAM-CL-TR-696.pdf", "", "Derives how errors in acceleration and orientation propagate into an inertial position estimate.", "technical_reference", "supports", checkedAt),
			researchSource("Strapdown Inertial Navigation", "University of California, Berkeley", undefined, "https://rotations.berkeley.edu/strapdown-inertial-navigation/", "", "Explains integration drift and how other navigation measurements can limit it.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-gps-position-show-which-way-youre-facing",
		title: "Can a GPS position show which way you're facing?",
		bottomLine: "A single position fix tells you where the receiver is. It does not tell you which way it faces. While moving, a receiver can estimate your direction of travel, which need not match your heading.",
		stableCore: [
			"A vehicle can move sideways relative to where it points, as when wind or water carries it across its heading.",
			"A device can estimate its heading from a separate compass sensor or, with suitable equipment, the relative positions of two antennas."
		],
		openQuestions: [
			"Is the directional arrow showing heading or direction of motion?",
			"Is the receiver moving far enough for a stable estimate of travel direction?"
		],
		whatWouldChangeMinds: ["Compare a separate heading measurement with the direction between reliable position fixes along a known path."],
		misconceptions: ["Turning a stationary single-antenna receiver does not, by itself, change its direction of travel."],
		editorSummary: "Position, heading and direction of travel are different quantities, even when an app represents each with an arrow.",
		population: "Single-position satellite fixes and systems that display travel direction or heading.",
		scope: "Distinguish position from orientation and horizontal direction of movement.",
		excludedEvidence: ["Exclude guarantees about the sensors used by specific apps."],
		uncertainty: "Direction of travel estimates can be unstable at low speeds; heading estimates depend on separate sensors or antenna geometry.",
		searchDatabases: ["Satellite navigation standards, geodetic references and positioning studies"],
		sources: [
			researchSource("Location", "Android Developers", undefined, "https://developer.android.com/reference/android/location/Location.html", "", "Defines horizontal bearing as direction of travel and distinguishes it from device orientation.", "technical_reference", "supports", checkedAt),
			researchSource("CPT7 and CPT7700 Installation and Operation User Manual", "NovAtel", undefined, "https://docs.novatel.com/OEM7/Content/PDFs/CPT7_Installation_Operation_Manual.pdf#page=120", "", "Separates dual-antenna heading from track over ground and gives examples of why travel direction can differ from orientation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
