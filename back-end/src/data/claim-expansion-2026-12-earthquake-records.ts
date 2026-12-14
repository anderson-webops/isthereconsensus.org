import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:46:00.000Z";
const topicSlug = "earth-and-geoscience";

export const earthquakeRecordsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-one-earthquake-have-different-shaking-intensities-in-different-towns",
		title: "Can one earthquake have different shaking intensities in different towns?",
		bottomLine: "Yes. Magnitude describes the size of the earthquake at its source. Intensity describes the shaking and its effects at a particular place. Two towns can have very different intensities during the same earthquake.",
		stableCore: [
			"Ground motion changes as waves travel away from the rupture.",
			"Local ground conditions can affect shaking, so distance alone does not determine intensity."
		],
		openQuestions: [
			"Are the reports comparing source magnitude or local intensity?",
			"What were the local ground conditions and distances from the rupture?"
		],
		whatWouldChangeMinds: ["Compare instrument records and intensity reports at the two sites for the same event."],
		misconceptions: ["An intensity value applies to a place, rather than to the earthquake as a whole."],
		editorSummary: "The same earthquake can cause different shaking and effects at different sites.",
		population: "Local observations of a single earthquake.",
		scope: "Distinguish event magnitude from location-specific intensity.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "An intensity map summarizes local variation and need not match the experience of every building.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("Earthquake Magnitude, Energy Release, and Shaking Intensity", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity", "", "Distinguishes magnitude from local shaking intensity and describes effects of travel distance and local geology.", "technical_reference", "supports", checkedAt),
			researchSource("How Are Earthquakes Detected?", "British Geological Survey", undefined, "https://www.bgs.ac.uk/discovering-geology/earth-hazards/earthquakes/how-are-earthquakes-detected/", "", "Describes how seismological measurements differ from intensity observations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-magnitude-7-earthquake-release-ten-times-the-energy-of-a-magnitude-6",
		title: "Does a magnitude 7 earthquake release ten times the energy of a magnitude 6?",
		bottomLine: "The usual rule of thumb is about 32 times the energy for a rise of one magnitude unit. The factor of ten comes from how wave amplitude is used in some magnitude scales. Neither rule gives the exact shaking at a particular site.",
		stableCore: [
			"A rise of two magnitude units corresponds to roughly 1,000 times the energy under the standard approximation.",
			"Moment magnitude and a magnitude estimated directly from radiated energy describe related but different properties, so actual energy ratios vary."
		],
		openQuestions: [
			"Which magnitude scales are being compared?",
			"Is the comparison about wave amplitude, radiated energy or local ground motion?"
		],
		whatWouldChangeMinds: ["Use comparable magnitude estimates and check direct radiated-energy estimates if an exact ratio matters."],
		misconceptions: ["An energy ratio does not say how much harder the ground shakes at a given address."],
		editorSummary: "The usual factor of about 32 refers to energy, not measured local intensity.",
		population: "Comparisons of earthquake magnitudes and radiated energy.",
		scope: "Describe the logarithmic energy approximation without treating it as exact for individual events.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "Actual radiated energy can differ among events of similar moment magnitude.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("Earthquake Magnitude, Energy Release, and Shaking Intensity", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity", "", "Gives the approximate energy scaling and distinguishes energy magnitude from moment magnitude.", "technical_reference", "supports", checkedAt),
			researchSource("Magnitude Types", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/earthquake-hazards/magnitude-types", "", "Documents scales based on wave amplitude, seismic moment and radiated energy.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-the-reported-magnitude-of-an-earthquake-change",
		title: "Why can the reported magnitude of an earthquake change?",
		bottomLine: "The first estimate uses the measurements available at the time. More stations report later, and analysts may be able to use a method better suited to the earthquake. Either can change the reported number.",
		stableCore: [
			"Early estimates favor speed; later estimates can include waves that took longer to reach distant instruments.",
			"A magnitude revision describes a change in the estimate of the same event."
		],
		openQuestions: [
			"What data and magnitude method were used in each update?",
			"Do the reports have the same event identifier?"
		],
		whatWouldChangeMinds: ["Compare the event archive's preferred and superseded solutions, including their timestamps and magnitude types."],
		misconceptions: ["An upward magnitude revision is not evidence of a second shock."],
		editorSummary: "Early magnitude estimates can change as the data and method improve.",
		population: "Rapidly reported earthquake magnitudes and subsequent catalog revisions.",
		scope: "Separate estimate revisions for one event from records of separate events.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "A revision's size and direction depend on the earthquake and the available measurements.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("Why and When Does the USGS Update the Magnitude of an Earthquake?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/whywhen-does-usgs-update-magnitude-earthquake", "", "Describes how early solutions are updated as more observations and methods become available.", "technical_reference", "supports", checkedAt),
			researchSource("ComCat Event Terms", "U.S. Geological Survey", undefined, "https://earthquake.usgs.gov/data/comcat/data-eventterms.php", "", "Defines preliminary and preferred solutions in the earthquake catalog.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-earthquake-moment-magnitude-only-depend-on-how-far-a-fault-slipped",
		title: "Does earthquake moment magnitude only depend on how far a fault slipped?",
		bottomLine: "No. It depends on seismic moment, which combines the area of the fault that broke, how far it slipped on average and the rigidity of the rock. The same average slip can correspond to different moment magnitudes.",
		stableCore: [
			"Slip is the amount of displacement across the fault. It can vary across the rupture.",
			"The area used is the portion that actually ruptured, not the length of the entire named fault."
		],
		openQuestions: [
			"What part of the fault ruptured?",
			"How were average slip and the rigidity of the faulted rock estimated?"
		],
		whatWouldChangeMinds: ["Compare the seismic-moment estimates and their finite-fault models rather than matching a single slip value."],
		misconceptions: ["A single offset at the surface does not establish the earthquake's moment magnitude."],
		editorSummary: "The ruptured area and rock rigidity matter alongside average slip.",
		population: "Earthquakes with estimated seismic moment or finite-fault slip.",
		scope: "Explain the components of seismic moment used in moment magnitude.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "Simple models represent spatially variable slip and rigidity with effective or averaged quantities.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("Finite Faults", "U.S. Geological Survey", undefined, "https://earthquake.usgs.gov/data/finitefault/", "", "Defines scalar moment as the product of average slip, rupture area and shear modulus.", "technical_reference", "supports", checkedAt),
			researchSource("Magnitude Types", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/earthquake-hazards/magnitude-types", "", "Explains how moment magnitude is calculated from seismic moment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-epicenter-mark-the-entire-area-where-a-fault-broke",
		title: "Does the epicenter mark the entire area where a fault broke?",
		bottomLine: "No. It marks the point at the surface directly above where the rupture started underground. During a large earthquake, the fault can keep breaking for many kilometers away from that starting point.",
		stableCore: [
			"The underground starting point is the hypocenter, also called the focus.",
			"A finite-fault model shows an estimated extent of the rupture and how much different parts of it slipped."
		],
		openQuestions: [
			"Is the map showing an epicenter point or the modeled fault rupture?",
			"How well constrained is the length or geometry of the rupture?"
		],
		whatWouldChangeMinds: ["Compare the epicenter map with the event's finite-fault model and its supporting observations."],
		misconceptions: ["The map pin does not mark all the nearby places that may have experienced strong shaking."],
		editorSummary: "The epicenter shows where rupture began in plan view, not where it ended or how far it extended.",
		population: "Maps of earthquake epicenters and rupture extent.",
		scope: "Distinguish a location point from a rupture area.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "Finite-fault models can have uncertainties in the geometry and slip distribution.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("The Science of Earthquakes", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes", "", "Defines hypocenter and epicenter in relation to the start of fault slip.", "technical_reference", "supports", checkedAt),
			researchSource("Finite Faults", "U.S. Geological Survey", undefined, "https://earthquake.usgs.gov/data/finitefault/", "", "Describes finite-fault products and how they represent slip along the rupture.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-later-earthquake-be-larger-than-the-first-in-a-sequence",
		title: "Can a later earthquake be larger than the first in a sequence?",
		bottomLine: "Yes. If a related earthquake later turns out to be larger, the earlier event may be reclassified as a foreshock. A forecast can estimate the chance of a larger event, but the label foreshock depends on what happens afterward.",
		stableCore: [
			"In a simple sequence, the mainshock is the largest event identified and smaller related events after it are aftershocks.",
			"Not every close-in-time earthquake is part of the same sequence. Analysts also consider where events occurred."
		],
		openQuestions: [
			"Do the events belong to the same spatial and temporal cluster?",
			"Which probabilities and forecast period were stated before the later event?"
		],
		whatWouldChangeMinds: ["Compare the current event sequence with the dated forecast and the locations and magnitudes of subsequent events."],
		misconceptions: ["A first classification is not a guarantee that the largest event has already happened."],
		editorSummary: "A later larger event can change how earlier earthquakes in the same sequence are classified.",
		population: "Earthquake sequences with events clustered in space and time.",
		scope: "Separate retrospective classification from prospective aftershock probabilities.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "Whether a later earthquake is grouped with a given sequence depends on its location, timing and the method used.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("Earthquake Sequence Product", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/earthquake-hazards/science/earthquake-sequence-product", "", "Defines foreshocks, mainshocks and aftershocks within earthquake clusters.", "technical_reference", "supports", checkedAt),
			researchSource("Aftershock Forecast Overview", "U.S. Geological Survey", undefined, "https://earthquake.usgs.gov/data/oaf/overview.php", "", "Explains forecasts for later events including the probability of an earthquake larger than the first.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-seismic-stations-estimate-where-an-earthquake-started",
		title: "How do seismic stations estimate where an earthquake started?",
		bottomLine: "They record when seismic waves arrive. Faster P waves generally reach a station before slower S waves. Comparing arrival times across several stations with a model of wave speeds helps estimate where and when the earthquake started.",
		stableCore: [
			"The gap between P and S arrivals is useful for estimating distance. Signals from different directions help pin down the source location.",
			"Depth is harder to constrain when the closest instruments are far away or the stations have poor coverage around the source."
		],
		openQuestions: [
			"How many stations recorded clear arrivals?",
			"How are those stations spread around the estimated location?"
		],
		whatWouldChangeMinds: ["Compare solutions using nearby and more widely distributed stations and review the reported depth uncertainty."],
		misconceptions: ["One arrival time at one station does not usually fix the earthquake's three-dimensional location."],
		editorSummary: "Several arrival observations and a wave-speed model constrain an earthquake's source location.",
		population: "Earthquakes located using seismic network arrivals.",
		scope: "Explain ordinary P and S arrival-based location methods.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "Location precision depends on the station geometry, observations and wave-speed model.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("How Are Earthquakes Detected?", "British Geological Survey", undefined, "https://www.bgs.ac.uk/discovering-geology/earth-hazards/earthquakes/how-are-earthquakes-detected/", "", "Describes how P- and S-wave arrival times at different seismometers are used to locate an earthquake.", "technical_reference", "supports", checkedAt),
			researchSource("Locating Earthquakes in the Yellowstone Region", "U.S. Geological Survey", undefined, "https://www.usgs.gov/observatories/yvo/news/locating-earthquakes-yellowstone-region", "", "Illustrates earthquake location and the value of nearby stations and good coverage.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-growing-earthquake-catalog-prove-that-earthquakes-are-more-frequent",
		title: "Does a growing earthquake catalog prove that earthquakes are more frequent?",
		bottomLine: "Not on its own. As networks add instruments and improve detection, they record smaller earthquakes they would have missed before. Compare periods using a magnitude threshold that the network was likely to detect throughout.",
		stableCore: [
			"Catalog coverage can vary by place, time and event size.",
			"A regional cluster can raise the observed count for a while even without a long-term change in rate."
		],
		openQuestions: [
			"Which magnitudes were recorded reliably throughout the comparison period?",
			"Is the comparison global or regional, and how are clusters handled?"
		],
		whatWouldChangeMinds: ["Repeat the comparison over periods with similar detection coverage using a documented completeness threshold."],
		misconceptions: ["A higher count of reported small earthquakes need not mean the ground became more active."],
		editorSummary: "Changes in detection must be separated from changes in the underlying rate.",
		population: "Earthquake catalog counts compared across different years or networks.",
		scope: "Evaluate counting bias before interpreting long-term earthquake frequencies.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "A catalog-wide pattern does not establish whether every region changed at the same rate.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("Has Naturally Occurring Earthquake Activity Been Increasing?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/why-are-we-having-so-many-or-so-few-earthquakes-has-naturally-occurring-earthquake-activity", "", "Explains the increase in reported earthquakes caused by improved instrumental detection.", "technical_reference", "supports", checkedAt),
			researchSource("ComCat Event Terms", "U.S. Geological Survey", undefined, "https://earthquake.usgs.gov/data/comcat/data-eventterms.php", "", "Documents aggregated earthquake records and the characteristics of contributed event solutions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-colored-point-on-an-earthquake-shaking-map-have-a-sensor",
		title: "Does every colored point on an earthquake shaking map have a sensor?",
		bottomLine: "No. ShakeMap combines measurements with estimates for places that lack instruments. An early map may rely more on a model. As station records and felt reports arrive, a later map can show a different pattern.",
		stableCore: [
			"Seismic stations provide measurements at specific locations, and reports of what people felt can add information in other areas.",
			"The colored background represents estimated shaking between and beyond observations. Map symbols distinguish data points from the estimated surface."
		],
		openQuestions: [
			"Which map version is displayed?",
			"Are there station observations near the place you are looking at?"
		],
		whatWouldChangeMinds: ["Check the plotted observations and compare versions produced before and after local data arrived."],
		misconceptions: ["The map's fine grid does not mean a sensor measured shaking at every point."],
		editorSummary: "ShakeMap shows a modeled shaking field informed by available observations.",
		population: "USGS ShakeMap event products.",
		scope: "Distinguish measurements at sites from spatial estimates elsewhere.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "Estimates generally depend more on the model where nearby observations are sparse.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("ShakeMap: Observations and Quality Control", "U.S. Geological Survey", undefined, "https://ghsc.code-pages.usgs.gov/esi/shakemap/science-guide/observations/index.html", "", "Explains the instrumental and felt-intensity observations used by ShakeMap and how they are marked.", "technical_reference", "supports", checkedAt),
			researchSource("ShakeMap: Versions", "U.S. Geological Survey", undefined, "https://ghsc.code-pages.usgs.gov/esi/shakemap/products-guide/event-page/versions.html", "", "Explains why an early ShakeMap may be model-dominated and how later updates use new observations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-all-reported-earthquake-magnitudes-on-the-richter-scale",
		title: "Are all reported earthquake magnitudes on the Richter scale?",
		bottomLine: "No. The original Richter scale, called local magnitude, was developed for a particular set of instruments and distances in Southern California. Many modern reports, especially for large earthquakes, use moment magnitude or another scale.",
		stableCore: [
			"Magnitude labels such as ML and Mw identify different estimation methods.",
			"Some older or amplitude-based scales become less sensitive for very large earthquakes. Moment magnitude uses seismic moment to describe source size."
		],
		openQuestions: [
			"Does the event record specify the type of magnitude?",
			"Are the two values derived from the same kind of data and calibrated for the same setting?"
		],
		whatWouldChangeMinds: ["Look up the magnitude type listed with the preferred estimate before comparing reported numbers."],
		misconceptions: ["A news report that says Richter may be using the term loosely for an earthquake magnitude."],
		editorSummary: "Local magnitude is one of several scales used to describe earthquake size.",
		population: "Public reports and earthquake catalogs that give numerical magnitudes.",
		scope: "Explain when the Richter label applies and why event records include magnitude types.",
		excludedEvidence: ["Exclude applying these general definitions as real-time safety guidance or as a site-specific forecast."],
		uncertainty: "Different methods can give somewhat different values for the same earthquake.",
		searchDatabases: ["Geological survey methods, operational product documentation and catalog definitions"],
		sources: [
			researchSource("Magnitude Types", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/earthquake-hazards/magnitude-types", "", "Lists local magnitude, moment magnitude and other scales with their applicability.", "technical_reference", "supports", checkedAt),
			researchSource("Why Do USGS Earthquake Magnitudes Differ From Those Published by Other Agencies?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/why-do-usgs-earthquake-magnitudes-differ-those-published-other-agencies", "", "Explains why agencies use different magnitude methods for the same event.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
