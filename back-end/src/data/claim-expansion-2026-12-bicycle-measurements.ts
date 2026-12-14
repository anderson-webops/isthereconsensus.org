import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:51:19.000Z";
const topicSlug = "physics-and-chemistry";

export const bicycleMeasurementsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-a-bicycle-with-24-gear-combinations-have-24-different-ratios",
		title: "Does a bicycle with 24 gear combinations have 24 different ratios?",
		bottomLine: "Not necessarily. The ratio depends on the front and rear tooth counts divided by one another. A 48-tooth front ring with a 24-tooth rear sprocket has the same ratio as a 36-tooth ring with an 18-tooth sprocket. Different combinations can therefore produce the same wheel turns per pedal turn.",
		stableCore: [
			"Multiplying the number of rings by the number of sprockets counts combinations.",
			"Ratios can be close together as well as exactly equal."
		],
		openQuestions: [
			"What tooth counts are available on the front and rear?",
			"Which combinations produce the same or nearly the same ratio?"
		],
		whatWouldChangeMinds: ["Compare calculated ratios rather than counting combinations alone."],
		misconceptions: ["Two chain positions can yield the same ratio even if the parts are different sizes."],
		editorSummary: "Multiplying the number of rings by the number of sprockets counts combinations.",
		population: "Bicycles with multiple front and rear sprockets.",
		scope: "Distinguish the number of combinations from the number of distinct ratios.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Near matches can feel similar without being exactly identical.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Gearing and Gear Development", "Cycling UK", undefined, "https://www.cyclinguk.org/sites/default/files/documents/magazine/pdf/cuk201903063.pdf", "", "Gives the tooth-count calculation used to compare bicycle gears.", "technical_reference", "supports", checkedAt),
			researchSource("Science of Cycling: History of Drives and Gears", "Exploratorium", undefined, "https://annex.exploratorium.edu/cycling/gears1.html", "", "Describes how front and rear gear choices change the wheel’s relation to the pedals.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-bicycles-with-the-same-gear-ratio-travel-the-same-distance-per-pedal-turn",
		title: "Do bicycles with the same gear ratio travel the same distance per pedal turn?",
		bottomLine: "Only if their drive-wheel circumferences are the same. The gear ratio determines how many times the wheel turns for one full turn of the pedals. A larger wheel travels farther per revolution, so it travels farther per pedal turn at the same ratio.",
		stableCore: [
			"Wheel turns and distance traveled are different measurements.",
			"Distance per pedal turn is often called development or rollout."
		],
		openQuestions: [
			"Are the bikes using the same rolling circumference?",
			"Is the ratio quoted from tooth counts or from distance per revolution?"
		],
		whatWouldChangeMinds: ["Compare actual rolling circumference as well as the gear ratio."],
		misconceptions: ["Equal tooth counts do not guarantee equal travel per crank revolution across bicycles."],
		editorSummary: "Wheel turns and distance traveled are different measurements.",
		population: "Chain-driven bicycles with different wheel sizes.",
		scope: "Explain why wheel circumference affects distance per pedal turn.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "The effective rolling circumference can differ slightly from a nominal tire size.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Gearing and Gear Development", "Cycling UK", undefined, "https://www.cyclinguk.org/sites/default/files/documents/magazine/pdf/cuk201903063.pdf", "", "Calculates distance traveled using the gear ratio and wheel size.", "technical_reference", "supports", checkedAt),
			researchSource("A Computer Simulation of Free-Range Exercise in the Laboratory", "Journal of Applied Physiology", 1999, "https://journals.physiology.org/doi/full/10.1152/jappl.1999.87.4.1386", "", "Models bicycle speed as a function of gear ratio, cadence and wheel size.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-cyclists-pedal-at-the-same-cadence-but-produce-different-power",
		title: "Can two cyclists pedal at the same cadence but produce different power?",
		bottomLine: "Yes. Cadence tells you how many times the pedals turn per minute. Power also depends on how much turning force, or torque, is applied. At the same cadence, the cyclist applying more average torque produces more mechanical power.",
		stableCore: [
			"Cadence is a rotation rate rather than a force measurement.",
			"Mechanical power combines torque with rotational speed."
		],
		openQuestions: [
			"Was the same cadence maintained for the measurement?",
			"How was the turning force measured?"
		],
		whatWouldChangeMinds: ["Compare torque at the same cadence before inferring a difference in power."],
		misconceptions: ["Matching a pedaling rhythm does not mean matching mechanical output."],
		editorSummary: "Cadence is a rotation rate rather than a force measurement.",
		population: "Cycling with comparable crank rotation rates.",
		scope: "Distinguish cadence, torque and power.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Torque changes through a pedal turn; comparisons need consistent averaging.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Science Behind the Sport: Drivetrain", "West Virginia University", undefined, "https://sciencebehindthesport.wvu.edu/cycling/drivetrain", "", "Explains how pushing harder or pedaling faster changes cycling power.", "technical_reference", "supports", checkedAt),
			researchSource("Work and Power for Rotational Motion", "OpenStax", undefined, "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion", "", "Derives rotational power from applied torque and angular velocity.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-rides-with-the-same-average-watts-involve-different-amounts-of-work",
		title: "Can two rides with the same average watts involve different amounts of work?",
		bottomLine: "Yes. Watts measure work per second. At an average of 150 watts, 20 minutes of pedaling is 180 kilojoules of mechanical work, while 40 minutes is 360 kilojoules, if the averages use the full time in each case.",
		stableCore: [
			"Average power multiplied by the corresponding duration gives total mechanical work.",
			"The computed work depends on how pauses and zero-power intervals are handled."
		],
		openQuestions: [
			"Were the same time definitions used for both averages?",
			"Does the figure represent mechanical work or an estimate of energy used by the body?"
		],
		whatWouldChangeMinds: ["Multiply each average by the exact time used to compute it."],
		misconceptions: ["Mechanical work at the pedals is not directly the same as food energy used by the rider."],
		editorSummary: "Average power multiplied by the corresponding duration gives total mechanical work.",
		population: "Cycling sessions with average mechanical power.",
		scope: "Explain the difference between a work rate and total work.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Missing samples or averages that omit coasting can change the estimate.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Power", "OpenStax", undefined, "https://openstax.org/books/university-physics-volume-1/pages/7-4-power", "", "Defines power as the rate of work and relates average power to elapsed time.", "technical_reference", "supports", checkedAt),
			researchSource("Power Profiling and the Power-Duration Relationship in Cycling", "European Journal of Applied Physiology", undefined, "https://link.springer.com/article/10.1007/s00421-021-04833-y", "", "Discusses measurement and interpretation of cycling power over different durations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-pedal-and-a-rear-hub-power-meter-disagree-even-when-both-work-correctly",
		title: "Can a pedal and a rear-hub power meter disagree even when both work correctly?",
		bottomLine: "Yes. The pedal meter measures power before it goes through the chain and gears. A hub meter measures what reaches the back wheel after some energy has been lost along the way. Calibration, timing and measurement methods can add other differences.",
		stableCore: [
			"Meters at different places in the drivetrain measure different points in the energy path.",
			"A difference between measurement points need not imply a difference in the rider’s effort."
		],
		openQuestions: [
			"Are the readings aligned in time and averaged the same way?",
			"Were the meters calibrated and measured over the same power range?"
		],
		whatWouldChangeMinds: ["Compare synchronized measurements and account for where each meter records power."],
		misconceptions: ["Any difference between two power meters is not automatically a device fault."],
		editorSummary: "Meters at different places in the drivetrain measure different points in the energy path.",
		population: "Bicycles fitted with power meters at different drivetrain locations.",
		scope: "Explain why measurement location affects agreement.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "The difference is not a fixed correction across bikes or conditions.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Caveats and Recommendations to Assess the Validity and Reliability of Cycling Power Meters", "Sensors", undefined, "https://pmc.ncbi.nlm.nih.gov/articles/PMC8749704/", "", "Reviews effects of meter location and mechanical losses on power readings.", "technical_reference", "supports", checkedAt),
			researchSource("Power Profiling and the Power-Duration Relationship in Cycling", "European Journal of Applied Physiology", undefined, "https://link.springer.com/article/10.1007/s00421-021-04833-y", "", "Explains why readings can vary slightly with gauge placement and drivetrain efficiency.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-one-sided-bicycle-power-meter-misestimate-total-power",
		title: "Can a one-sided bicycle power meter misestimate total power?",
		bottomLine: "Yes. A meter that measures one leg and doubles it gives the right total only when both legs contribute equally. If the measured leg contributes 55 percent of the work, doubling its reading overestimates the total by 10 percent.",
		stableCore: [
			"Left and right contributions can change with effort or conditions.",
			"Independent measurements on both sides can reveal differences that a single sensor cannot."
		],
		openQuestions: [
			"Which side does the meter measure?",
			"Is there a comparable measurement of the other leg?"
		],
		whatWouldChangeMinds: ["Compare with a meter that measures both sides independently when the difference matters."],
		misconceptions: ["Doubling a single side is an estimate rather than a measure of both legs."],
		editorSummary: "Left and right contributions can change with effort or conditions.",
		population: "Cycling power meters that estimate total from one side.",
		scope: "Explain how leg differences affect the estimated total.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "How large the error is can change along a ride.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Caveats and Recommendations to Assess the Validity and Reliability of Cycling Power Meters", "Sensors", undefined, "https://pmc.ncbi.nlm.nih.gov/articles/PMC8749704/", "", "Reviews single-sided and bilateral measurement setups and their limits.", "technical_reference", "supports", checkedAt),
			researchSource("A Critical Review of the Methods Used to Measure, Analyse and Interpret Kinetic Asymmetries During Cycling", "Journal of Science and Cycling", 2024, "https://repository.essex.ac.uk/39471/1/966-Article%20Text-5098-1-10-20241016.pdf", "", "Explains why power meter location and measurement approach matter for interpreting asymmetry.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-can-a-bicycles-back-wheel-turn-while-the-pedals-stay-still",
		title: "How can a bicycle’s back wheel turn while the pedals stay still?",
		bottomLine: "A freewheel lets the wheel turn faster than the sprockets when the rider is not driving it. In a common design, pawls engage a ring of teeth when you pedal and slip past those teeth while you coast. A fixed-gear bike lacks that separation.",
		stableCore: [
			"Some designs click while the mechanism is disengaged; others are quieter.",
			"A ratchet is one type of one-way connection."
		],
		openQuestions: [
			"Does the rear assembly contain a freewheel or freehub mechanism?",
			"Do the cranks turn when the rear wheel runs ahead?"
		],
		whatWouldChangeMinds: ["Distinguish an ordinary single-speed bicycle with a freewheel from a fixed-gear bicycle."],
		misconceptions: ["A single gear does not necessarily mean the pedals must turn while the bike rolls."],
		editorSummary: "Some designs click while the mechanism is disengaged; others are quieter.",
		population: "Bicycles with freewheel, freehub or fixed-gear drives.",
		scope: "Explain how a one-way drive permits coasting.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Not all freewheel mechanisms use the same internal design.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Determining Cassette and Freewheel Type", "Park Tool", undefined, "https://www.parktool.com/en-int/blog/repair-help/determining-cassette-freewheel-type", "", "Explains the locking and ratcheting directions of a bicycle freewheel mechanism.", "technical_reference", "supports", checkedAt),
			researchSource("Freehub Service", "Park Tool", undefined, "https://www.parktool.com/en-us/blog/repair-help/freehub-service", "", "Describes the use of pawls and other mechanisms in freehubs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-a-bicycle-lean-farther-on-a-faster-turn-of-the-same-radius",
		title: "Why does a bicycle lean farther on a faster turn of the same radius?",
		bottomLine: "A faster turn of the same radius needs a larger sideways force to curve the bike’s path. Leaning inward helps the combined rider and bike balance that sideways force against their weight. For the same speed, a tighter turn generally needs more lean on level ground.",
		stableCore: [
			"Turn radius and speed both affect the required inward acceleration.",
			"A moving bicycle must accelerate inward to follow a curved path."
		],
		openQuestions: [
			"Was the turn on level or banked ground?",
			"Did the rider’s position relative to the bike also change?"
		],
		whatWouldChangeMinds: ["Compare turns at the same radius and road slope before attributing lean differences to speed."],
		misconceptions: ["Tighter or faster turns do not use one fixed lean angle."],
		editorSummary: "Turn radius and speed both affect the required inward acceleration.",
		population: "Steady bicycle turns on level ground.",
		scope: "Explain the relation between steady turning and lean.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "This simple relation is not advice on safe cornering speeds or grip.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Uniform Circular Motion Problems and Exercises", "OpenStax", undefined, "https://openstax.org/books/college-physics-2e/pages/6-problems-exercises", "", "Derives the relation between lean, speed and radius for a level bicycle turn.", "technical_reference", "supports", checkedAt),
			researchSource("Development of a Bicycle Dynamic Model and Riding Environment", "U.S. Department of Transportation", undefined, "https://rosap.ntl.bts.gov/view/dot/44349/dot_44349_DS1.pdf", "", "Uses speed and radius to estimate lean in a bicycle dynamics model.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-bicycle-tire-test-on-a-smooth-drum-predict-losses-on-every-road-surface",
		title: "Can a bicycle tire test on a smooth drum predict losses on every road surface?",
		bottomLine: "No. A smooth drum can help compare how much energy different tires lose as they deform. Rough ground can introduce other losses as the bike and rider vibrate. A test on smooth equipment does not capture all of those effects.",
		stableCore: [
			"Tire pressure, surface texture and load can all affect rolling losses.",
			"Laboratory comparisons are most informative when their conditions match the intended use."
		],
		openQuestions: [
			"Did the lab surface resemble the road being compared?",
			"Was vibration or only tire deformation considered?"
		],
		whatWouldChangeMinds: ["Compare laboratory results with measurements on the intended surface."],
		misconceptions: ["The lowest loss on a smooth drum need not be the lowest loss on a rough road."],
		editorSummary: "Tire pressure, surface texture and load can all affect rolling losses.",
		population: "Bicycle tires evaluated in lab tests and outdoor riding.",
		scope: "Distinguish controlled rolling tests from total losses on a road.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Results can change with pressure, surface and the tire design.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Impact of Bicycle Tire Parameters on the Total Rolling Losses", "Delft University of Technology", undefined, "https://repository.tudelft.nl/record/uuid%3A7d45c36f-5df4-46bf-a526-b3f28a4a9fab", "", "Compares drum and real-surface methods and discusses additional vibration losses.", "technical_reference", "supports", checkedAt),
			researchSource("Measuring Rolling Resistance of Bicycle Track Tyres Through Laboratory and On-Track Testing", "Politecnico di Milano", undefined, "https://www.politesi.polimi.it/handle/10589/242437", "", "Shows why track conditions and load can affect how laboratory tire results carry over.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-cyclist-behind-another-rider-need-fewer-watts-at-the-same-speed",
		title: "Why can a cyclist behind another rider need fewer watts at the same speed?",
		bottomLine: "The leading rider changes the air flowing behind them. A following cyclist can experience less air resistance and therefore need less power to maintain the same speed. The size of the effect depends on spacing, wind direction and rider positions.",
		stableCore: [
			"Ground speed can stay the same while the airflow around a rider changes.",
			"A rider’s shape and position influence the wake behind them."
		],
		openQuestions: [
			"Were the riders aligned with the airflow?",
			"Was the difference measured under comparable speed and position?"
		],
		whatWouldChangeMinds: ["Compare power or drag in the same conditions before and after the change in position."],
		misconceptions: ["Riding the same speed does not mean the leading and trailing riders use the same power."],
		editorSummary: "Ground speed can stay the same while the airflow around a rider changes.",
		population: "Aerodynamic measurements of riders in a line.",
		scope: "Explain the basis of reduced drag behind another cyclist.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Studies report different effects depending on formation and airflow.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Riding Against the Wind: A Review of Competition Cycling Aerodynamics", "Sports Engineering", undefined, "https://link.springer.com/article/10.1007/s12283-017-0234-1", "", "Reviews evidence that rider spacing and position influence the drag reduction.", "technical_reference", "supports", checkedAt),
			researchSource("Measurement of Air Velocity and Turbulence in a Simulated Track Cycling Team Pursuit", "Journal of Wind Engineering and Industrial Aerodynamics", undefined, "https://www.sciencedirect.com/science/article/pii/S0167610519301527", "", "Measures how airflow changes across an in-line team pursuit formation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-watching-a-bicycle-coast-help-estimate-air-drag-and-rolling-resistance",
		title: "Can watching a bicycle coast help estimate air drag and rolling resistance?",
		bottomLine: "Yes. On a known surface, researchers can measure how quickly the bike slows without pedaling. By testing over a range of speeds and fitting a model, they can estimate how much of the slowdown comes from rolling resistance and how much from air drag.",
		stableCore: [
			"Air drag usually grows strongly with speed.",
			"Rolling resistance and air drag do not have the same relationship to speed."
		],
		openQuestions: [
			"Was wind or road slope measured or controlled?",
			"Did the rider keep a similar body position across runs?"
		],
		whatWouldChangeMinds: ["Compare repeat runs and check how much the result changes with the model assumptions."],
		misconceptions: ["One coasting observation cannot uniquely separate all forces slowing a bicycle."],
		editorSummary: "Air drag usually grows strongly with speed.",
		population: "Bicycle coast-down measurements done under controlled conditions.",
		scope: "Explain how the change of speed helps estimate different resistances.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Wind, road slope and rider position can bias the estimates.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Simplified Deceleration Method for Assessment of Resistive Forces in Cycling", "Medicine & Science in Sports & Exercise", undefined, "https://pubmed.ncbi.nlm.nih.gov/10527317/", "", "Demonstrates estimating drag and rolling resistance using changes in coasting speed.", "technical_reference", "supports", checkedAt),
			researchSource("Validation of an Outdoor Coast-Down Test to Measure Bicycle Resistance Parameters", "University of British Columbia", undefined, "https://civil-reactlab.sites.olt.ubc.ca/files/2022/11/Tengattini_2018_Validation-of-an-Outdoor-Coast-Down-Test-to-Measure-Bicycle-Resistance-Parameters.pdf", "", "Describes the assumptions and outdoors validation of a coast-down method.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-speed-in-an-indoor-cycling-app-the-same-as-wheel-speed",
		title: "Is the speed in an indoor cycling app the same as wheel speed?",
		bottomLine: "Not necessarily. Some apps turn measured power or trainer speed into a simulated speed. The app can show slower progress up a virtual hill even when the trainer’s flywheel or bicycle wheel is spinning at the same rate.",
		stableCore: [
			"A virtual course can estimate the effect of slope and resistance on speed.",
			"An app can simulate motion even when the bicycle is held in place."
		],
		openQuestions: [
			"Is the number displayed by the trainer or by the app?",
			"Which inputs does the simulation use?"
		],
		whatWouldChangeMinds: ["Compare the device’s reported values with the app’s definition before treating them as the same kind of speed."],
		misconceptions: ["An indoor app’s distance does not necessarily equal wheel circumference multiplied by wheel turns."],
		editorSummary: "A virtual course can estimate the effect of slope and resistance on speed.",
		population: "Indoor cycling trainers and apps that simulate road movement.",
		scope: "Distinguish a physical rotation measurement from modeled travel.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Different devices and apps can use different simulation assumptions.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Compatible Cycling Hardware", "Zwift", undefined, "https://support.zwift.com/it/compatible-cycling-hardware-BkPlq7gr", "", "Describes how cycling hardware supplies data used to compute in-game movement.", "technical_reference", "supports", checkedAt),
			researchSource("A Computer Simulation of Free-Range Exercise in the Laboratory", "Journal of Applied Physiology", 1999, "https://journals.physiology.org/doi/full/10.1152/jappl.1999.87.4.1386", "", "Demonstrates calculating simulated road speed from measured cycling inputs.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-longer-bicycle-crank-produce-the-same-turning-force-with-less-pedal-force",
		title: "Can a longer bicycle crank produce the same turning force with less pedal force?",
		bottomLine: "Yes, if the force is applied at the same effective angle. Torque is the product of force and its perpendicular distance from the axle. A longer crank can therefore produce the same torque with less force, but the pedal also travels farther per turn.",
		stableCore: [
			"Changing crank length changes the lever arm, not the definition of power.",
			"Pedal travel per turn is proportional to the crank length."
		],
		openQuestions: [
			"Was the pedal force applied in the same direction?",
			"Are you comparing force, rotational speed, or total work?"
		],
		whatWouldChangeMinds: ["Compare torque at the same crank position and force direction rather than comparing pedal force alone."],
		misconceptions: ["A longer crank does not create additional energy for a fixed amount of work."],
		editorSummary: "Changing crank length changes the lever arm, not the definition of power.",
		population: "Bicycle crank mechanics in a controlled comparison.",
		scope: "Explain how leverage changes the required force.",
		excludedEvidence: ["Exclude inferring an individual rider’s performance or a specific product’s specifications without relevant measurements."],
		uncertainty: "Real pedaling force and cadence vary through a turn; this does not determine an ideal crank length.",
		searchDatabases: ["Physics textbooks, public engineering and sports science research, and bicycle equipment technical references"],
		sources: [
			researchSource("Lubrication Fundamentals: Bicycle Forces and Torque", "Society of Tribologists and Lubrication Engineers", 2025, "https://www.stle.org/files/TLTArchives/2025/12_December/Lubrication_Fundamentals.aspx", "", "Describes how bicycle drivetrains convert force to torque at the cranks.", "technical_reference", "supports", checkedAt),
			researchSource("Work and Power for Rotational Motion", "OpenStax", undefined, "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion", "", "Distinguishes rotational work and power from torque alone.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
