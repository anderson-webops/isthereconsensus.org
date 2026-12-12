import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:29:00.000Z";
const topicSlug = "earth-and-geoscience";
const authorities = ["National mapping and geophysical agencies", "University cartography references"];
const projectionManual = researchSource("Map projections: A working manual", "U.S. Geological Survey", 1987, "https://pubs.usgs.gov/publication/pp1395", "10.3133/pp1395", "This technical manual describes the geometry and properties of major map projections, including Mercator.", "technical_reference", "supports", checkedAt);

export const cartographyClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-does-greenland-look-so-big-on-some-world-maps",
		title: "Why does Greenland look so big on some world maps?",
		bottomLine: "The Mercator projection stretches areas more as they get farther from the equator. Greenland lies far north, so it takes up more space on a Mercator map than its area on the globe would suggest. An equal-area map keeps regions in proportion, although it can change their shapes.",
		stableCore: [
			"A map projection is a way to put Earth's curved surface on a flat page. Mercator keeps local angles intact but uses an increasingly large scale toward the poles.",
			"An equal-area projection, such as Equal Earth, shows two regions with the same ground area using the same amount of space on the map."
		],
		openQuestions: [
			"Which equal-area projection makes nearby countries easiest to recognize on a particular map?",
			"How does the choice of projection affect readers' estimates of the size of unfamiliar places?"
		],
		whatWouldChangeMinds: ["Compare measured areas of marked regions on the same projection with their areas on the globe."],
		misconceptions: ["A region can look familiar in shape on a map while taking up far too much space relative to other regions."],
		editorSummary: "Mercator enlarges high-latitude areas relative to places nearer the equator.",
		population: "World maps made with Mercator or an equal-area projection.",
		scope: "Explain differences in apparent land area caused by how a globe is drawn on a flat surface.",
		excludedEvidence: ["Exclude differences in political borders, cropping and intentional changes in the shape of individual countries."],
		uncertainty: "The distortion depends on the projection and latitude. The answer does not assign a single exaggeration factor to every part of Greenland.",
		searchDatabases: ["Consensus.app targeted paper search", ...authorities, "Crossref publication and update records"],
		sources: [
			projectionManual,
			researchSource("The Equal Earth map projection", "International Journal of Geographical Information Science", 2019, "https://doi.org/10.1080/13658816.2018.1504949", "10.1080/13658816.2018.1504949", "The paper introduces an equal-area projection that preserves the relative sizes of regions on a world map.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-shortest-routes-look-curved-on-world-maps",
		title: "Why can the shortest route look curved on a world map?",
		bottomLine: "The shortest path along a globe follows an arc. When you draw that arc on a flat map, it can look curved. On a Mercator map, a straight line instead represents a constant bearing, which often gives a longer route.",
		stableCore: [
			"If Earth were a perfect sphere, the shorter part of the great circle through two places would give the shortest surface route. A great circle is a circle whose plane passes through the center of the sphere.",
			"On a Mercator map, the equator and meridians are examples where great-circle routes do appear straight. Other projections can draw great-circle arcs straight over the area they cover."
		],
		openQuestions: [
			"How much shorter is the curved route for a particular pair of cities?",
			"How much does using an ellipsoid rather than a sphere change the distance for that pair?"
		],
		whatWouldChangeMinds: ["Compare the ground distances of the two paths using the same endpoints and the same model of Earth."],
		misconceptions: ["A curved line on a flat map need not represent a longer trip than a straight line."],
		editorSummary: "A line drawn straight on Mercator usually keeps a constant bearing, while the shortest path on a globe can appear curved.",
		population: "Straight lines and shortest surface routes shown on flat world maps.",
		scope: "Compare constant-bearing routes and shortest surface routes using a spherical Earth approximation.",
		excludedEvidence: ["Exclude actual route choices made for weather, airspace, fuel use or other operational reasons."],
		uncertainty: "The amount of curvature depends on the projection and endpoints. Exact calculations can account for Earth's departure from a sphere.",
		searchDatabases: [...authorities, "Crossref publication and update records"],
		sources: [
			projectionManual,
			researchSource("Projection Properties", "Penn State Department of Geography", undefined, "https://courses.ems.psu.edu/geog486/node/856", "", "The cartography lesson illustrates the difference between a great-circle route and a constant-bearing line on a Mercator map.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-do-closely-spaced-contour-lines-mean",
		title: "What do closely spaced contour lines mean on a map?",
		bottomLine: "They show a steep slope when the lines use a fixed elevation interval. Each line marks a height. When neighboring lines are close, the ground gains or loses that amount of height over a short horizontal distance.",
		stableCore: [
			"The contour interval is the elevation difference between neighboring ordinary contours. It tells you how much higher or lower the next line is.",
			"Line spacing is most useful for comparing slopes on the same map. On two maps with different scales or contour intervals, the same amount of blank space can describe different slopes."
		],
		openQuestions: [
			"How much terrain detail is lost at the map's chosen contour interval?",
			"How closely do the mapped contours match current ground levels where the terrain has changed?"
		],
		whatWouldChangeMinds: ["Compare the rise and horizontal run inferred from the map with a survey of the same slope."],
		misconceptions: ["The distance between contours on the page is not the elevation change; the contour interval gives the elevation change."],
		editorSummary: "On a map with a fixed contour interval, closer lines show the same rise over a shorter distance.",
		population: "Ordinary elevation contours on topographic maps.",
		scope: "Explain slope from the relationship between contour interval and horizontal spacing.",
		excludedEvidence: ["Exclude lines that show other quantities, such as air pressure, and supplemental contours with different intervals."],
		uncertainty: "A contour map shows terrain only at the map's scale and elevation interval, so small cliffs or depressions may not appear.",
		searchDatabases: authorities,
		sources: [
			researchSource("US Topo Cartographic Specifications: Map Symbol Guide", "U.S. Geological Survey", undefined, "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide", "", "The specification explains the contour interval and shows how close spacing marks steeper slopes.", "technical_reference", "supports", checkedAt),
			researchSource("Relief representation", "Ordnance Survey", undefined, "https://docs.os.uk/more-than-maps/geographic-data-visualisation/guide-to-cartography/relief-representation", "", "The cartography guide explains how spacing indicates slope for contours with equal elevation intervals.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-a-compass-not-always-point-to-true-north",
		title: "Why doesn’t a compass always point to true north?",
		bottomLine: "True north is the direction toward the geographic North Pole. A magnetic compass lines up with the local magnetic field instead. The angle between the two directions is called magnetic declination, and it changes with place and time.",
		stableCore: [
			"A compass needle responds to the horizontal direction of the magnetic field where you stand. That direction may be east or west of true north.",
			"Some topographic maps show true north, magnetic north and grid north separately. Grid north follows the lines of the map's coordinate grid, and the magnetic arrow refers to conditions at a specified date."
		],
		openQuestions: [
			"How large is declination at a given location and date?",
			"How much do local magnetic anomalies explain a difference between a model estimate and a compass observation?"
		],
		whatWouldChangeMinds: ["Compare local magnetic measurements with an independently surveyed geographic bearing over time."],
		misconceptions: ["Magnetic declination is not one fixed correction that works everywhere."],
		editorSummary: "A compass follows the direction of the local magnetic field rather than a line to the geographic pole.",
		population: "Magnetic compass readings and their relationship to geographic bearings.",
		scope: "Explain geographic, magnetic and grid north without prescribing a navigation route.",
		excludedEvidence: ["Exclude compass error created by nearby magnets or metal from the definition of Earth's magnetic declination."],
		uncertainty: "Declination values depend on location and date. Local magnetic disturbances can affect an individual reading.",
		searchDatabases: authorities,
		sources: [
			researchSource("Magnetic Declination (Variation)", "NOAA National Centers for Environmental Information", undefined, "https://www.ngdc.noaa.gov/geomag/declination.shtml", "", "The reference defines declination as a difference in direction and explains that it varies by location and time.", "technical_reference", "supports", checkedAt),
			researchSource("What do the different north arrows on a USGS topographic map mean?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/what-do-different-north-arrows-a-usgs-topographic-map-mean", "", "The map guide distinguishes geographic, magnetic and grid north and explains the date associated with the magnetic arrow.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-the-international-date-line-zigzag",
		title: "Why does the International Date Line zigzag?",
		bottomLine: "The date line roughly follows 180° longitude, but local decisions about which calendar day to use make it bend around some islands and territories. That is why the date boundary on a map does not exactly follow the longitude line.",
		stableCore: [
			"The 180° meridian lies opposite 0° longitude. It provides a convenient reference for where adjacent local calendars switch dates in the Pacific.",
			"Governments can change which calendar day a place uses. Samoa moved to the western side of the date line in 2011 by skipping a date on its local calendar."
		],
		openQuestions: [
			"How have later civil time decisions changed the dates observed by neighboring Pacific islands?",
			"How do maps show the date boundary in international waters, where it does not follow a land jurisdiction?"
		],
		whatWouldChangeMinds: ["Current civil time rules and historical records of local changes can update the line for a particular place and date."],
		misconceptions: ["Crossing 180° longitude and changing the local calendar date are not always the same event."],
		editorSummary: "The date line deviates from 180° longitude because places can choose which side of the civil date boundary to follow.",
		population: "Civil calendar conventions near 180° longitude, with Samoa as a documented example.",
		scope: "Explain why the civil date boundary departs from the opposing meridian.",
		excludedEvidence: ["Exclude nautical day conventions and travel itinerary calculations."],
		uncertainty: "The map of civil dates depends on rules in force at the time. The idea of one physical line is a simplification.",
		searchDatabases: authorities,
		sources: [
			researchSource("What is longitude?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/longitude.html", "", "NOAA distinguishes the 180° meridian from actual civil date and time boundaries.", "technical_reference", "supports", checkedAt),
			researchSource("The International Date Line", "U.S. Naval Observatory", undefined, "https://aa.usno.navy.mil/faq/international_date", "", "The observatory explains local control of civil dates and records the change made by Samoa in 2011.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-map-scale-stay-correct-if-you-enlarge-the-map",
		title: "Does a map’s scale stay correct if you enlarge the map?",
		bottomLine: "A scale bar still works if it grows by the same amount as the rest of the map. A printed ratio such as 1:24,000 does not update when the map is enlarged, so the old ratio is then wrong.",
		stableCore: [
			"A ratio of 1:24,000 means one unit on the original map represents 24,000 of the same units on the ground. Doubling the map's dimensions makes the ratio 1:12,000.",
			"A scale bar doubles in length along with the map. The printed ground distance on the bar is still the same, so comparison with the bar gives the same result."
		],
		openQuestions: [
			"Was a digital map resized uniformly, or was it stretched more in one direction than the other?",
			"How far from the scale bar's reference location can a distance be estimated before projection distortion matters?"
		],
		whatWouldChangeMinds: ["Measure the image after resizing and compare with the original bar length and distances between known positions."],
		misconceptions: ["A larger image does not change the actual distance between the places mapped."],
		editorSummary: "After a uniform resize, a bar scale still changes in proportion to the map; the old written ratio does not.",
		population: "Maps and scale bars copied or resized together.",
		scope: "Compare graphical and numerical scales before and after uniform resizing.",
		excludedEvidence: ["Exclude unequal horizontal and vertical stretching and software that recomputes the displayed ratio when zooming."],
		uncertainty: "The scale bar keeps its original accuracy after uniform resizing. It does not remove distance distortion already introduced by the projection.",
		searchDatabases: authorities,
		sources: [
			researchSource("Shrinking and Flattening the Globe: Scale, Projections, and Datums", "Penn State Department of Geography", undefined, "https://courses.ems.psu.edu/geog160/book/export/html/1912", "", "The cartography chapter explains why a graphical scale changes with a resized map whereas a printed ratio does not.", "technical_reference", "supports", checkedAt),
			researchSource("Reference map tutorial, part 8", "Statistics Canada", undefined, "https://www150.statcan.gc.ca/n1/pub/92-195-x/2011001/other-autre/map-carte/p8-eng.htm", "", "The reference gives examples of representative fractions and bar scales and explains what each measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
