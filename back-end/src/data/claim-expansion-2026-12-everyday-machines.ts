import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T23:03:00.000Z";
const topicSlug = "physics-and-chemistry";
const mechanicsReferences = ["Physics textbooks and engineering references"];

export const everydayMachineClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-is-it-easier-to-pedal-uphill-in-a-low-gear",
		title: "Why is it easier to pedal uphill in a low gear?",
		bottomLine: "In a low gear, the bicycle travels a shorter distance for each turn of the pedals. That lets the rider push less hard on the pedals, but they must turn the pedals more times to cover the same distance.",
		stableCore: [
			"For the same turning effort at the pedals, lower gearing delivers greater torque to the rear wheel. The wheel turns fewer times per turn of the pedals.",
			"Switching gears changes the trade-off between pedal force and pedaling rate. It does not change how much energy is needed just to raise the same rider and bicycle to the top of the same hill."
		],
		openQuestions: [
			"Which gear gives a comfortable pedaling rate at a given speed and slope?",
			"How much do drivetrain losses change between gear combinations?"
		],
		whatWouldChangeMinds: ["Compare pedal force, pedaling rate and wheel speed for matched climbs in different gears."],
		misconceptions: ["Needing less force per pedal turn does not mean a low gear does the climb with fewer pedal turns."],
		editorSummary: "Low gearing lets the rider trade more pedal turns for less force during each turn.",
		population: "Chain-driven bicycles climbing at a given speed.",
		scope: "Explain how changing gear ratio affects pedal force and distance per turn.",
		excludedEvidence: ["Exclude claims about the best cadence for a particular rider and ignore drivetrain losses in the ideal comparison."],
		uncertainty: "The mechanical relationship is established; comfort and metabolic effort can vary with the rider and pedaling rate.",
		searchDatabases: mechanicsReferences,
		sources: [
			researchSource("Drivetrain", "West Virginia University Science Behind the Sport", undefined, "https://sciencebehindthesport.wvu.edu/cycling/drivetrain", "", "The university resource relates bicycle gear ratio to distance per pedal turn and explains why low gears require less pedal force uphill.", "technical_reference", "supports", checkedAt),
			researchSource("Gearing up", "New Zealand Ministry of Education", undefined, "https://newzealandcurriculum.tahurangi.education.govt.nz/gearing-up/5637190495.p", "", "The curriculum explains the trade-off between pedal force and distance traveled per turn.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-spinning-wheels-keep-a-bicycle-upright",
		title: "Do spinning wheels keep a bicycle upright?",
		bottomLine: "Spinning wheels can affect how a bicycle balances, but they are not required for it to right itself. Researchers built an experimental bicycle that recovered from a small tilt while moving, even though extra wheels spinning the opposite way canceled the usual gyroscopic effect.",
		stableCore: [
			"Some bicycles can steer toward the side they start to lean toward. This can move the wheels back beneath the bicycle and help it recover without a rider.",
			"The experiment showed that neither the usual gyroscopic effect nor the usual caster-like steering geometry was essential in the tested design. It did not show that these effects never matter on ordinary bicycles."
		],
		openQuestions: [
			"How much do steering geometry and weight placement each contribute to stability in a particular bicycle?",
			"Over what range of speeds will a given bicycle right itself after a small disturbance?"
		],
		whatWouldChangeMinds: ["Compare measured lean and steering after the same disturbance across multiple bicycle designs and speeds."],
		misconceptions: ["A spinning wheel alone does not explain why every bicycle balances at every speed."],
		editorSummary: "A moving bicycle can correct small tilts without the usual wheel gyroscopic effect if the design allows it to steer back into balance.",
		population: "Moving riderless bicycles recovering from small disturbances.",
		scope: "Distinguish the conditions needed for self-stability from effects that can contribute to it.",
		excludedEvidence: ["Exclude practical riding advice and comparisons of human balance at rest."],
		uncertainty: "A design that is stable over some speeds may be unstable at other speeds. The relative importance of different effects varies by bicycle.",
		searchDatabases: ["Consensus.app targeted paper search", ...mechanicsReferences, "Crossref publication and update records"],
		sources: [
			researchSource("A Bicycle Can Be Self-Stable Without Gyroscopic or Caster Effects", "Science", 2011, "https://doi.org/10.1126/science.1201959", "10.1126/science.1201959", "The landmark experiment and model demonstrate recovery from small tilts in a bicycle designed to cancel the wheel spin contribution.", "landmark_study", "supports", checkedAt),
			researchSource("Department of Physics Colloquium", "Cornell University", undefined, "https://events.cornell.edu/event/department_of_physics_colloquium_1021", "", "The colloquium summary distinguishes a bicycle's self-steering from the steering a rider supplies.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-the-bottom-of-a-rolling-wheel-moving",
		title: "Is the bottom of a rolling wheel moving?",
		bottomLine: "In the ideal case of a wheel rolling without slipping on a stationary road, the point at the bottom is momentarily still relative to the road. The wheel's center moves forward, but rotation moves that point backward by the same amount at that instant.",
		stableCore: [
			"At the top of an ideal rolling wheel, the motion from rotation adds to the center's forward motion. That point moves twice as fast as the center relative to the ground.",
			"A point on the rim is at the bottom only for an instant. As it rises, another point becomes the one in contact with the ground."
		],
		openQuestions: [
			"How does a real tire's contact patch differ from the single point in the rigid-wheel model?",
			"When a wheel skids, how large is its motion relative to the road at the contact?"
		],
		whatWouldChangeMinds: ["Track a mark on a rolling wheel in successive images from a camera fixed relative to the road."],
		misconceptions: ["A wheel can move forward even if a different point on the rim comes to rest for an instant at each contact."],
		editorSummary: "In ideal rolling without slipping, the backward motion from rotation cancels the wheel's forward motion at the contact point.",
		population: "Rigid wheels in ideal rolling contact with a fixed surface.",
		scope: "Compare the instantaneous motion at the top, bottom and center in the ground frame.",
		excludedEvidence: ["Exclude skidding and treating a flexible tire's full contact patch as a single rigid point."],
		uncertainty: "The zero-speed result follows from the no-slip assumption. It is not a prediction for a skidding wheel.",
		searchDatabases: mechanicsReferences,
		sources: [
			researchSource("Rolling Motion", "OpenStax University Physics Volume 1", 2016, "https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion", "", "The textbook shows the forward velocity of the wheel's center and the cancellation at the point of contact.", "technical_reference", "supports", checkedAt),
			researchSource("Instant centers: rolling contact", "Purdue University Basic Mechanics II", undefined, "https://www.purdue.edu/freeform/me274/course-material/animations/instant-centers-rolling-contact/", "", "The instructional comparison shows why the point is at rest during ideal rolling but not while sliding.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-some-pulleys-make-a-load-easier-to-lift",
		title: "Why do some pulleys make a load easier to lift?",
		bottomLine: "In a pulley system, several sections of the same rope can share the load. That can reduce the force needed to pull the free end, but you must pull more rope to lift the load the same height. A single pulley fixed overhead can change the direction of the pull without reducing the force.",
		stableCore: [
			"In an ideal setup with two vertical rope sections sharing a load equally, each carries half the weight. To raise the load one meter, both sections shorten, so two meters of rope are pulled through.",
			"Simple machines trade force for distance. Friction and the weight of moving parts mean a real system can require more effort than the ideal example."
		],
		openQuestions: [
			"How much does friction reduce the force advantage in a particular pulley system?",
			"How do angled rope sections change the share of the load each section carries?"
		],
		whatWouldChangeMinds: ["Measure pull force and rope travel in a classroom model and compare them with the load and its change in height."],
		misconceptions: ["Counting the visible wheels alone does not tell you the mechanical advantage."],
		editorSummary: "Supporting rope sections can share a load, reducing pull force at the cost of more rope travel.",
		population: "Basic fixed and movable pulley systems with a steady, vertical load.",
		scope: "Explain the force-distance trade-off in an ideal pulley arrangement.",
		excludedEvidence: ["Exclude loading recommendations, lifting equipment selection and actual rigging procedures."],
		uncertainty: "Real performance depends on the geometry, friction and weight of equipment.",
		searchDatabases: mechanicsReferences,
		sources: [
			researchSource("Simple Machines", "OpenStax College Physics 2e", 2022, "https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines", "", "The textbook illustrates the force gained and distance traded in pulley systems.", "technical_reference", "supports", checkedAt),
			researchSource("Simple Machines", "Georgia State University HyperPhysics", undefined, "https://hyperphysics.phy-astr.gsu.edu/hbase/Mechanics/lever.html", "", "The physics reference distinguishes a fixed pulley from arrangements with several rope sections supporting the load.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-does-a-flywheel-store-energy",
		title: "How does a flywheel store energy?",
		bottomLine: "A flywheel stores energy in a spinning mass. A motor can add energy by spinning it faster. When the flywheel drives a generator, it slows down and returns some of that stored energy as electricity.",
		stableCore: [
			"A flywheel's energy depends on how fast it spins and how its mass is spread around its axis. For the same flywheel, twice the spin rate means four times the stored rotational energy.",
			"Some energy is lost during storage and conversion. A flywheel that is left spinning cannot supply electricity indefinitely."
		],
		openQuestions: [
			"How much energy does a particular flywheel lose while it waits between charging and discharge?",
			"Which uses benefit most from storing energy for short intervals in a spinning mass?"
		],
		whatWouldChangeMinds: ["Compare electrical input, rotor speed and energy returned under equivalent charge, storage and discharge conditions."],
		misconceptions: ["A flywheel stores energy supplied earlier; it is not a source of new energy."],
		editorSummary: "A flywheel charges by spinning faster and releases energy by slowing down.",
		population: "Electromechanical flywheel storage systems.",
		scope: "Explain the movement of energy between an electrical system and a rotating mass.",
		excludedEvidence: ["Exclude construction advice and comparisons of specific commercial products."],
		uncertainty: "Usable storage time and efficiency depend on the design, its operating conditions and how the energy is used.",
		searchDatabases: mechanicsReferences,
		sources: [
			researchSource("DOE Energy Storage Handbook, Chapter 7: Flywheels", "Sandia National Laboratories", undefined, "https://www.sandia.gov/app/uploads/sites/163/2022/03/ESHB_Ch07_Flywheels_Bender.pdf", "", "The handbook describes charging and discharging and relates stored energy to rotational inertia and speed.", "technical_reference", "supports", checkedAt),
			researchSource("Technology Data for Energy Storage", "Danish Energy Agency", undefined, "https://ens.dk/sites/ens.dk/files/Analyser/version_02_-_technology_data_catalogue_for_energy_storage.pdf", "", "The flywheel chapter explains mechanical energy storage and describes practical energy losses.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-tires-lose-energy-even-when-they-dont-skid",
		title: "Why do tires lose energy even when they don’t skid?",
		bottomLine: "The rubber and other materials in a tire bend and flatten as they meet the road, then spring back. They return only part of the energy used to deform them. Some goes into heat, so keeping a tire rolling takes energy even if it is not sliding.",
		stableCore: [
			"The part of the tire touching the road changes with each turn. Each region of the tire repeatedly changes shape and recovers.",
			"Rubber's deformation and recovery do not retrace the same path. The resulting energy loss, known as hysteresis, is an important source of rolling resistance."
		],
		openQuestions: [
			"How much do temperature, load and tire materials change the rolling loss for a particular tire?",
			"How much of the total energy use of a vehicle comes from rolling resistance rather than drag or other losses?"
		],
		whatWouldChangeMinds: ["Measure energy loss while matched tires roll under controlled load and temperature without skidding."],
		misconceptions: ["Rolling resistance and skidding are different: the tire can lose energy through deformation without sliding along the road."],
		editorSummary: "Repeated flexing of a tire turns some mechanical energy into heat.",
		population: "Flexible road tires rolling on a firm surface.",
		scope: "Explain how tire deformation contributes to rolling resistance even without obvious slip.",
		excludedEvidence: ["Exclude advice about choosing tires or setting pressure, and do not assign a universal energy loss to every tire."],
		uncertainty: "Materials, load, surface and temperature affect the magnitude; deformation inside the tire is not the only possible loss.",
		searchDatabases: mechanicsReferences,
		sources: [
			researchSource("Tires and Passenger Vehicle Fuel Economy: Informing Consumers, Improving Performance", "Transportation Research Board", undefined, "https://www.nationalacademies.org/read/11620/chapter/5", "", "The technical report explains how repeated deformation of rubber dissipates mechanical energy as heat.", "technical_reference", "supports", checkedAt),
			researchSource("Technologies and Approaches to Reducing the Fuel Consumption of Medium- and Heavy-Duty Vehicles", "National Research Council", undefined, "https://www.nationalacademies.org/read/12845/chapter/7", "", "The assessment identifies repeated inelastic tire deformation as a major contributor to rolling resistance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
