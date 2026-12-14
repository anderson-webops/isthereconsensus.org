import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:19:36.000Z";
const topicSlug = "public-policy-and-safety";

export const railwayOperationsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-is-the-outer-rail-often-higher-on-a-curve",
		title: "Why is the outer rail often higher on a curve?",
		bottomLine: "Raising the outer rail banks the track toward the middle of the curve. This reduces how much sideways force passengers feel at the intended speed. How much banking is appropriate depends on the curve and the speeds of trains that use it.",
		stableCore: [
			"Track banking is also called cant or superelevation.",
			"A banking angle suited to one speed will not balance the sideways effect at every speed."
		],
		openQuestions: [
			"Is the curve used by trains with different operating speeds?",
			"How tight is the curve?"
		],
		whatWouldChangeMinds: ["Compare the curve, banking and expected speed rather than judging one measurement alone."],
		misconceptions: ["A higher outer rail on a curve can be an intentional design feature."],
		editorSummary: "Track banking is also called cant or superelevation.",
		population: "Banked curves on passenger and mixed-use railways.",
		scope: "Explain why railway curves can have different rail heights.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "The sideways effect changes with curvature and speed.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Mixed Freight and Higher-Speed Passenger Trains: Framework for Superelevation Design", "Federal Railroad Administration", undefined, "https://railroads.dot.gov/elibrary/mixed-freight-and-higher-speed-passenger-trains-framework-superelevation-design", "", "Relates track banking to curvature, speed and mixed railway traffic.", "technical_reference", "supports", checkedAt),
			researchSource("Tilt Technology for Railway Vehicles", "Federal Railroad Administration", undefined, "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/15202/PB92224252.pdf", "", "Explains how track banking changes the sideways force felt on curves.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-two-train-wheels-on-one-axle-roll-different-distances-around-a-curve",
		title: "How can two train wheels on one axle roll different distances around a curve?",
		bottomLine: "The wheels can turn at the same rate and still cover different distances. Their treads are shaped so that when the axle shifts sideways, the outer wheel can ride on a larger effective radius and the inner wheel on a smaller one.",
		stableCore: [
			"The rail on the outside of a curve follows a longer path.",
			"The rolling radius is set by where the rail contacts the wheel tread."
		],
		openQuestions: [
			"What wheel and rail shapes are in use?",
			"Is the curve tight enough for noticeable slip or flange contact?"
		],
		whatWouldChangeMinds: ["Compare the contact points and rolling radii before assuming both wheels cover the same distance."],
		misconceptions: ["A rigid axle does not require both wheels to roll the same distance per revolution."],
		editorSummary: "The rail on the outside of a curve follows a longer path.",
		population: "Rail vehicles with rigid axle wheelsets and shaped treads.",
		scope: "Explain rolling radius differences on curves.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Tight curves and worn profiles can change the contact and add slip.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Track Design Handbook for Light Rail Transit: Wheel and Rail Geometry", "Transportation Research Board", 2000, "https://onlinepubs.trb.org/Onlinepubs/tcrp/tcrp_rpt_57-b.pdf", "", "Explains rolling radius differences as a tapered wheelset shifts on a curve.", "technical_reference", "supports", checkedAt),
			researchSource("Wheel/Rail Noise Control Manual", "Transportation Research Board", undefined, "https://onlinepubs.trb.org/onlinepubs/tcrp/tcrp_rpt_23.pdf", "", "Explains how the difference helps compensate for the unequal rail path lengths.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-a-tilting-train-the-same-thing-as-a-train-on-banked-track",
		title: "Is a tilting train the same thing as a train on banked track?",
		bottomLine: "No. Banking is built into the track by raising the outer rail. A tilting train leans its passenger body inward relative to the running gear. The same train can use both effects on a curve.",
		stableCore: [
			"Track banking applies to every train on the same rails.",
			"Body tilt changes how passengers experience the turn without changing the track geometry."
		],
		openQuestions: [
			"Does the train have a tilting body?",
			"Is the curve also banked?"
		],
		whatWouldChangeMinds: ["Compare the track geometry with the train body’s movement through the curve."],
		misconceptions: ["A leaning passenger cabin does not show how much the track itself is banked."],
		editorSummary: "Track banking applies to every train on the same rails.",
		population: "Passenger trains with body tilt and railways with banked curves.",
		scope: "Distinguish vehicle body tilt from track cant.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Ride effects vary with the train design, speed and curve.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Mixed Freight and Higher-Speed Passenger Trains: Framework for Superelevation Design", "Federal Railroad Administration", undefined, "https://railroads.dot.gov/elibrary/mixed-freight-and-higher-speed-passenger-trains-framework-superelevation-design", "", "Defines track superelevation as part of the geometry of a curve.", "technical_reference", "supports", checkedAt),
			researchSource("Tilt Technology for Railway Vehicles", "Federal Railroad Administration", undefined, "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/15202/PB92224252.pdf", "", "Explains why passenger rail vehicles can tilt their bodies on existing banked track.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-trains-sometimes-squeal-on-tight-curves",
		title: "Why do trains sometimes squeal on tight curves?",
		bottomLine: "Wheel and rail contact can excite vibrations as the train rounds the curve. These vibrations can make a high-pitched squeal, especially where a wheel does not roll smoothly along the rail. Several other sounds can also occur on curves.",
		stableCore: [
			"Curving noise can vary between cars using the same track.",
			"A common form of curve squeal involves sideways motion at the wheel and rail contact."
		],
		openQuestions: [
			"Are the same curves noisy for different trains?",
			"Is the sound tonal or more like ordinary rolling noise?"
		],
		whatWouldChangeMinds: ["Compare recordings and locations before identifying the source of a particular sound."],
		misconceptions: ["A squeal on a curve does not uniquely identify one mechanical cause."],
		editorSummary: "Curving noise can vary between cars using the same track.",
		population: "Wheel and rail noise on curved railway track.",
		scope: "Explain a common cause of tonal curve noise.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "The exact cause can differ with wheel shape, track geometry and contact conditions.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Wheel/Rail Noise Control Manual", "Transportation Research Board", undefined, "https://onlinepubs.trb.org/onlinepubs/tcrp/tcrp_rpt_23.pdf", "", "Distinguishes wheel squeal from several other kinds of curving noise.", "technical_reference", "supports", checkedAt),
			researchSource("Wheel/Rail Profile Management and Maintenance Guidelines for Transit Operations", "Transportation Research Board", undefined, "https://onlinepubs.trb.org/onlinepubs/tcrp/tcrp_rpt_71v5.pdf", "", "Discusses the connection between wheel and rail shape, slip and noise on curves.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-fallen-leaves-affect-a-train-s-braking",
		title: "How can fallen leaves affect a train’s braking?",
		bottomLine: "Passing wheels can press wet leaves into a thin film on the rail. The film can reduce the grip between steel wheel and rail, which can make both braking and starting harder.",
		stableCore: [
			"The issue is the layer at the point of contact, not the weight of loose leaves.",
			"The change in grip depends on conditions at the rail surface."
		],
		openQuestions: [
			"Was a leaf film present or only loose leaves nearby?",
			"Were the rail and leaves damp?"
		],
		whatWouldChangeMinds: ["Look for evidence about rail surface conditions before attributing a particular delay to leaves."],
		misconceptions: ["Small amounts of leaf material can matter if they form a low-grip surface."],
		editorSummary: "The issue is the layer at the point of contact, not the weight of loose leaves.",
		population: "Steel-wheel railways during leaf fall.",
		scope: "Explain the grip loss behind leaf-related service disruption.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Leaf fall alone does not show how much grip a train had on a particular run.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Our Leaf-Busting Operation", "Network Rail", undefined, "https://www.networkrail.co.uk/stories/our-leaf-busting-operation/", "", "Describes compacted leaf film and its effect on braking and acceleration.", "technical_reference", "supports", checkedAt),
			researchSource("A New Understanding of Leaf-Induced Low Adhesion to Reduce Delays", "Rail Safety and Standards Board", undefined, "https://www.rssb.co.uk/track-record-library/a-new-understanding-of-leaf-induced-low-adhesion-to-reduce-delays", "", "Reviews research into how leaf material reduces wheel and rail grip.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-welded-rails-handle-heat-if-there-are-few-gaps",
		title: "How can welded rails handle heat if there are few gaps?",
		bottomLine: "Steel would get longer when heated if it could move freely. When welded rail is held in place, the same warming mostly puts it under compression. The track is designed around a range of rail temperatures rather than relying on a gap at every joint.",
		stableCore: [
			"Cooling a restrained rail can put it under tension instead.",
			"The relevant temperature is the temperature of the rail itself."
		],
		openQuestions: [
			"Is the rail continuously welded or divided by expansion joints?",
			"Was the temperature measured at the rail or in the air?"
		],
		whatWouldChangeMinds: ["Check the type of track and distinguish rail temperature from the air temperature."],
		misconceptions: ["Fewer visible joints do not mean the rail is unaffected by temperature."],
		editorSummary: "Cooling a restrained rail can put it under tension instead.",
		population: "Continuously welded railway track under changing temperature.",
		scope: "Explain restraint and thermal stress without giving maintenance instructions.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Track designs and temperature conditions differ among railways.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Procedures for Installation, Adjustment, Maintenance, and Inspection of Continuous Welded Rail", "Federal Railroad Administration", 2021, "https://railroads.dot.gov/sites/fra.dot.gov/files/2021-08/FRA%20CWR%20Generic%20Plan%20-%20Effective_July%202021%5B67%5D.pdf", "", "Explains how restrained rails develop compressive and tensile thermal forces.", "technical_reference", "supports", checkedAt),
			researchSource("Why Rails Buckle in Britain", "Network Rail", undefined, "https://www.networkrail.co.uk/stories/why-rails-buckle-in-britain/", "", "Connects heating, expansion forces and track design in public terms.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-are-there-crushed-stones-under-many-railroad-tracks",
		title: "Why are there crushed stones under many railroad tracks?",
		bottomLine: "The stones form a layer called ballast. They support the ties that hold the rails and let water drain away. The ballast also helps keep the ties and track in position as trains pass.",
		stableCore: [
			"The ties sit across the track beneath the rails.",
			"Fine material building up between stones can reduce drainage."
		],
		openQuestions: [
			"Is this section built on ballast or on another support system?",
			"Is the question about drainage or support?"
		],
		whatWouldChangeMinds: ["Identify the track form and how water drains before judging the role of the stone layer."],
		misconceptions: ["Ballast serves a structural and drainage purpose, not a decorative one."],
		editorSummary: "The ties sit across the track beneath the rails.",
		population: "Railways with ballasted track and cross ties.",
		scope: "Explain what the stone layer does.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "The way ballast performs depends on the material and its condition.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Railway Jargon Buster", "Network Rail", undefined, "https://safety.networkrail.co.uk/jargon-buster/", "", "Defines ballast as graded stone that provides support and drainage.", "technical_reference", "supports", checkedAt),
			researchSource("Quantitative Assessment of the Influence of Drainage on Track Support", "Federal Railroad Administration", undefined, "https://railroads.dot.gov/elibrary/quantitative-assessment-influence-drainage-track-support", "", "Examines how ballast condition affects drainage and track support.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-railroad-tracks-be-built-without-a-bed-of-loose-stones",
		title: "Can railroad tracks be built without a bed of loose stones?",
		bottomLine: "Yes. Some track uses a concrete slab to support the rails or their fastenings instead of a loose stone bed. You can see both slab and stone-supported sections in a single rail network.",
		stableCore: [
			"Ballast and slab are different ways to support and hold track in position.",
			"A slab can carry different designs of rail fastenings."
		],
		openQuestions: [
			"Which kind of track support is installed at the location?",
			"Does the route use the same track form in stations and between them?"
		],
		whatWouldChangeMinds: ["Look at the support beneath the rails rather than assuming every section uses ballast."],
		misconceptions: ["A lack of visible stones is not evidence that a track has no structural support."],
		editorSummary: "Ballast and slab are different ways to support and hold track in position.",
		population: "Railways with slab and ballasted track forms.",
		scope: "Distinguish two types of rail support.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "The choice varies with the corridor, structure and design requirements.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Hot Weather and the Railway", "Network Rail", undefined, "https://www.networkrail.co.uk/campaigns/hot-weather-and-the-railway/", "", "Identifies railway sections built on reinforced concrete rather than sleepers and stones.", "technical_reference", "supports", checkedAt),
			researchSource("Crossrail Master Configuration", "Crossrail Learning Legacy", undefined, "https://learninglegacy.crossrail.co.uk/wp-content/uploads/2018/07/12C-004-01_Master-Configuration11.0.pdf", "", "Lists distinct Crossrail track forms, including ballast and direct-fix slabs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-may-a-train-never-reach-its-listed-top-speed-between-stations",
		title: "Why may a train never reach its listed top speed between stations?",
		bottomLine: "A train needs time and distance to accelerate and to slow down. If stops are close together, it can have to start braking before reaching its top speed. Time spent standing at stations lowers the average speed further.",
		stableCore: [
			"The maximum possible speed and the end-to-end average are distinct measurements.",
			"A higher top speed may make little difference on a route with short gaps between stops."
		],
		openQuestions: [
			"How far apart are the stops on this service?",
			"Does the quoted trip time include stops?"
		],
		whatWouldChangeMinds: ["Compare station spacing and actual running times rather than comparing top speed alone."],
		misconceptions: ["A train’s advertised top speed is not a promise about how fast every trip runs."],
		editorSummary: "The maximum possible speed and the end-to-end average are distinct measurements.",
		population: "Passenger rail services with intermediate stops.",
		scope: "Explain why route speed differs from maximum train speed.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Curves, speed restrictions and the timetable can also affect the trip.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Transit Capacity and Quality of Service Manual: Rail Transit Capacity", "Transportation Research Board", 2003, "https://onlinepubs.trb.org/onlinepubs/tcrp/docs/tcrp100/Part5.pdf", "", "Models operating speed as a function of station spacing, dwell and acceleration.", "technical_reference", "supports", checkedAt),
			researchSource("Through-Running Regional Rail: Operations", "National Academies of Sciences, Engineering, and Medicine", undefined, "https://www.nationalacademies.org/read/29479/chapter/4", "", "Discusses timetable margins and station conditions that affect regional rail travel time.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-boarding-take-longer-when-the-train-floor-and-platform-are-different-heights",
		title: "Why can boarding take longer when the train floor and platform are different heights?",
		bottomLine: "Steps can slow people getting on and off, and some designs require crews to deploy steps or other boarding equipment. When the train floor and platform line up, more passengers can move directly between them, which can shorten the stop.",
		stableCore: [
			"Door layout and how many people are moving also matter.",
			"Level boarding does not automatically remove a horizontal gap."
		],
		openQuestions: [
			"How many doors are available at the station?",
			"Is there a step or gap that needs separate boarding equipment?"
		],
		whatWouldChangeMinds: ["Compare dwell for trips with similar passenger volumes and door layouts."],
		misconceptions: ["A stop can take longer even when the train reaches the platform on time."],
		editorSummary: "Door layout and how many people are moving also matter.",
		population: "Passenger train stops with different platform and floor heights.",
		scope: "Explain how vertical boarding differences can affect stop duration.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Actual stop time also depends on passenger volume, doors and operating procedures.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Through-Running Regional Rail: Operations", "National Academies of Sciences, Engineering, and Medicine", undefined, "https://www.nationalacademies.org/read/29479/chapter/4", "", "Identifies steps and trap doors as dwell factors and explains the benefit of level boarding.", "technical_reference", "supports", checkedAt),
			researchSource("Transit Capacity and Quality of Service Manual: Rail Transit Capacity", "Transportation Research Board", 2003, "https://onlinepubs.trb.org/onlinepubs/tcrp/docs/tcrp100/Part5.pdf", "", "Describes passenger boarding and alighting as components of station dwell.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-last-station-limit-how-often-trains-run-on-a-line",
		title: "Can the last station limit how often trains run on a line?",
		bottomLine: "Yes. Trains that reverse at the end of a line need space and time before they can leave in the opposite direction. If the next train cannot arrive until a platform or route is clear, the terminal can limit frequency even when the rest of the line can carry more trains.",
		stableCore: [
			"A terminal can have several platforms allowing some simultaneous movements.",
			"A line may instead send some arriving trains through the station or turn some trains earlier."
		],
		openQuestions: [
			"How many terminal tracks can be used independently?",
			"Do all trains finish their run at the same station?"
		],
		whatWouldChangeMinds: ["Compare the terminal’s sustained throughput with the capacity of the rest of the line."],
		misconceptions: ["A fast running time between stations does not guarantee that trains can be turned around as quickly."],
		editorSummary: "A terminal can have several platforms allowing some simultaneous movements.",
		population: "Passenger lines with a terminal or turnback station.",
		scope: "Explain when terminal operations can limit frequency.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "The limit depends on the track layout, service pattern and timetable.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Transit Capacity and Quality of Service Manual: Rail Transit Capacity", "Transportation Research Board", 2003, "https://onlinepubs.trb.org/onlinepubs/tcrp/docs/tcrp100/Part5.pdf", "", "Includes terminal turnaround among the constraints on rail capacity.", "technical_reference", "supports", checkedAt),
			researchSource("Through-Running Regional Rail: Operations", "National Academies of Sciences, Engineering, and Medicine", undefined, "https://www.nationalacademies.org/read/29479/chapter/4", "", "Discusses how turnbacks and conflicting movements can affect regional rail service.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-train-through-a-shared-downtown-rail-tunnel-serve-every-branch",
		title: "Does every train through a shared downtown rail tunnel serve every branch?",
		bottomLine: "No. Trains from several branches can share the downtown tracks and divide again outside the center. A rider going to a particular branch needs a train for that branch, so departures at a central platform can be more frequent than the trains to that destination.",
		stableCore: [
			"The shared section can combine departures from multiple routes.",
			"A branching network can offer direct trips between some branches without offering every possible pairing."
		],
		openQuestions: [
			"Which trains continue to the branch you are measuring?",
			"Do some trains turn back before reaching the far end?"
		],
		whatWouldChangeMinds: ["Check the destination and service pattern for each departure before using the downtown frequency."],
		misconceptions: ["The number of trains in the shared tunnel does not tell you how often trains reach one branch."],
		editorSummary: "The shared section can combine departures from multiple routes.",
		population: "Regional rail networks with multiple branches and a shared central corridor.",
		scope: "Distinguish combined downtown service from a branch’s own service.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Patterns can change with the hour or timetable.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Through-Running Regional Rail: Case Studies", "National Academies of Sciences, Engineering, and Medicine", undefined, "https://www.nationalacademies.org/read/29479/chapter/3", "", "Documents regional rail branches sharing central corridors and making different onward journeys.", "technical_reference", "supports", checkedAt),
			researchSource("Through-Running Regional Rail: Stations", "National Academies of Sciences, Engineering, and Medicine", undefined, "https://www.nationalacademies.org/read/29479/chapter/5", "", "Shows how trains using the same station may continue through it or turn back.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-breeze-arrive-on-a-subway-platform-before-the-train",
		title: "Why can a breeze arrive on a subway platform before the train?",
		bottomLine: "A moving train pushes air ahead of it and draws air behind it. In a tunnel the air has limited space to move around the train. Part of the displaced air can reach a station before the train comes into view.",
		stableCore: [
			"Engineers call this the piston effect.",
			"The same moving train can create different pressure changes in different tunnels."
		],
		openQuestions: [
			"Is the platform connected directly to the tunnel opening?",
			"Are ventilation fans or another train also moving air?"
		],
		whatWouldChangeMinds: ["Compare the timing of the breeze with train movement and ventilation operation."],
		misconceptions: ["A platform breeze can come from a train that has not yet reached the station."],
		editorSummary: "An approaching train pushes air through the tunnel before it reaches the platform.",
		population: "Underground railway tunnels and connected stations.",
		scope: "Explain how moving trains displace air in confined tunnels.",
		excludedEvidence: ["Exclude diagnosing a specific train, track section or service without appropriate records."],
		uncertainty: "Station openings, tunnel geometry and ventilation affect the strength and direction of the breeze.",
		searchDatabases: ["Transportation Research Board, Federal Railroad Administration, National Academies and public railway engineering references"],
		sources: [
			researchSource("Use of Non-Metallic Materials in Ventilation Airways", "Crossrail Learning Legacy", undefined, "https://learninglegacy.crossrail.co.uk/documents/use-of-non-metallic-materials-in-ventilation-airways-a-review-of-aerodynamic-performance-and-material-requirements/", "", "Describes pressure fluctuations caused by train movement in a tunnel.", "technical_reference", "supports", checkedAt),
			researchSource("ASHRAE Handbook: Enclosed Vehicular Facilities", "ASHRAE", undefined, "https://handbook.ashrae.org/handbooks/A19/SI/A19_Ch16/a19_ch16_si.aspx", "", "Explains how approaching trains displace air and create airflow where passengers wait.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
