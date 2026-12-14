import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:06:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function magnetismEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		searchDatabases: ["University electromagnetism textbooks, electrical engineering notes and laboratory demonstrations"],
		excludedEvidence: ["Exclude device-specific predictions without matching field, material and load conditions."]
	}, checkedAt);
}

export const everydayMagnetismClaims = [
	magnetismEntry({
		slug: "does-breaking-a-bar-magnet-separate-its-poles",
		title: "Does breaking a bar magnet separate its poles?",
		bottomLine: "No. Each piece of an ordinary magnet has both a north and a south pole. Before the break, many tiny magnetic regions were already aligned inside the bar. When the pieces separate, each still has aligned regions and a field that loops from one pole to the other.",
		stableCore: ["Both fragments can behave as smaller bar magnets.", "Magnetic field lines loop rather than terminating at the fracture."],
		openQuestions: ["Did breaking or heating change the alignment inside the pieces?", "How are the poles of each piece identified?"],
		whatWouldChangeMinds: ["Map the field at the two ends of each separated fragment."],
		misconceptions: ["A cut does not isolate one pole in each piece."],
		editorSummary: "Both fragments can behave as smaller bar magnets.",
		population: "Ordinary bar magnets broken into pieces.",
		scope: "What breaking a bar magnet does to its pole pattern.",
		uncertainty: "Irregular fragments may not produce a simple field shape.",
		sources: [
			reference("Magnetic Fields and Lines", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/11-2-magnetic-fields-and-lines", "Explains the direction and closed-loop character of the field around a magnet."),
			reference("Cut a Magnet", "University of Minnesota", "https://spademos.umn.edu/5G10.20", "Demonstrates that each fragment of a broken magnet still has two poles.")
		]
	}),
	magnetismEntry({
		slug: "why-can-either-end-of-a-magnet-pick-up-a-steel-clip",
		title: "Why can either end of a magnet pick up a steel clip?",
		bottomLine: "Either end can temporarily magnetize an ordinary steel clip. The side closest to the magnet tends to acquire the opposite pole and is pulled toward it. Flipping the magnet reverses which poles form in the clip, but the force still pulls the clip toward the stronger field.",
		stableCore: ["The clip's magnetization responds to the field applied to it.", "An induced magnetic moment can be attracted toward a stronger field."],
		openQuestions: ["Is the clip already strongly magnetized?", "Does the clip contain readily magnetized steel?"],
		whatWouldChangeMinds: ["Compare the force on the same unmagnetized clip at each pole."],
		misconceptions: ["Attraction does not reveal which pole of the magnet is facing the clip."],
		editorSummary: "The clip's magnetization responds to the field applied to it.",
		population: "Ordinary steel clips near bar magnets.",
		scope: "Induced magnetization rather than attraction between two fixed magnets.",
		uncertainty: "The two ends need not exert equal forces in a particular setup.",
		sources: [
			reference("Magnetism in Matter", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter", "Describes domain alignment, ferromagnetism and the magnetic response of materials."),
			reference("Magnetic Fields and Lines", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/11-2-magnetic-fields-and-lines", "Explains the direction and closed-loop character of the field around a magnet.")
		]
	}),
	magnetismEntry({
		slug: "can-heating-a-permanent-magnet-make-it-lose-its-magnetism",
		title: "Can heating a permanent magnet make it lose its magnetism?",
		bottomLine: "Yes. Heating can weaken a permanent magnet, and above its Curie temperature a ferromagnetic material loses its long-range magnetic order. Cooling restores the ability to be magnetized, but does not guarantee that its original field returns. Some magnets can suffer lasting losses well below their Curie temperature.",
		stableCore: ["Thermal motion can disrupt the alignment responsible for ferromagnetism.", "Recovering magnetic order on cooling is different from restoring the original bulk magnetization."],
		openQuestions: ["Which alloy or grade is the magnet?", "Was its field measured before and after cooling?"],
		whatWouldChangeMinds: ["Compare field measurements at the same room temperature before and after controlled heating."],
		misconceptions: ["A material capable of being magnetized need not still be a strong magnet."],
		editorSummary: "Thermal motion can disrupt the alignment responsible for ferromagnetism.",
		population: "Ferromagnetic permanent magnets exposed to heat.",
		scope: "Difference between loss of useful magnet strength and loss of ferromagnetic order.",
		uncertainty: "The temperature for lasting damage depends on the material and the magnetic circuit.",
		sources: [
			reference("Magnetism in Matter", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter", "Describes domain alignment, ferromagnetism and the magnetic response of materials."),
			reference("Curie Point of Permanent Magnets", "University of Iowa", "https://instructional-resources.physics.uiowa.edu/5g5010-curie-point-permanent-magnets", "Demonstrates loss of magnetic attraction under heating and references Curie measurements.")
		]
	}),
	magnetismEntry({
		slug: "does-reversing-current-in-a-wire-reverse-its-magnetic-field",
		title: "Does reversing current in a wire reverse its magnetic field?",
		bottomLine: "Yes. The magnetic field from a long straight wire wraps around the wire. Reverse the current and the field turns the opposite way at the same points. Earth's field and fields from nearby objects do not automatically reverse with it.",
		stableCore: ["The field due to the wire changes direction with the conventional current.", "The measured field also includes the background."],
		openQuestions: ["Can the contribution of the circuit's return wire be separated?", "Is the ambient field large compared with the wire's field?"],
		whatWouldChangeMinds: ["Compare field readings at the same point with equal currents in opposite directions."],
		misconceptions: ["Reversing the wire's field does not necessarily turn a nearby compass exactly 180 degrees."],
		editorSummary: "The field due to the wire changes direction with the conventional current.",
		population: "A long straight wire carrying steady current.",
		scope: "Direction of the field produced by a current.",
		uncertainty: "Nearby conductors and the Earth's field can change the observed pattern.",
		sources: [
			reference("Magnetic Field Due to a Thin Straight Wire", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/12-2-magnetic-field-due-to-a-thin-straight-wire", "Gives the relation between current direction and the magnetic field around a wire."),
			reference("Magnetic Fields and Lines", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/11-2-magnetic-fields-and-lines", "Explains the direction and closed-loop character of the field around a magnet.")
		]
	}),
	magnetismEntry({
		slug: "does-an-electromagnet-need-an-iron-core-to-make-a-field",
		title: "Does an electromagnet need an iron core to make a magnetic field?",
		bottomLine: "No. Current in a coil makes a magnetic field even if the middle contains only air. A suitable iron core becomes magnetized and can strengthen the field. The change depends on the core material and shape, and on whether there is an air gap.",
		stableCore: ["A current-carrying coil generates its own field.", "A magnetizable core changes the field by responding to the coil."],
		openQuestions: ["Were the coil and current held fixed?", "Where in the magnetic circuit was the field measured?"],
		whatWouldChangeMinds: ["Measure the field in the same location with and without a suitable core at the same current."],
		misconceptions: ["An unpowered piece of soft iron does not explain the entire field of a powered coil."],
		editorSummary: "A current-carrying coil generates its own field.",
		population: "Electric coils with and without ferromagnetic cores.",
		scope: "Separate the field from coil current and the contribution of the core.",
		uncertainty: "The core can approach saturation, so its contribution does not keep growing proportionally.",
		sources: [
			reference("Solenoids and Toroids", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/12-6-solenoids-and-toroids", "Derives the field of a current-carrying coil without requiring a magnetic core."),
			reference("Magnetism in Matter", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter", "Describes domain alignment, ferromagnetism and the magnetic response of materials.")
		]
	}),
	magnetismEntry({
		slug: "can-an-electromagnet-stay-slightly-magnetized-after-switching-off",
		title: "Can an electromagnet stay slightly magnetized after switching off?",
		bottomLine: "Yes, if it has a core that retains some magnetization. The field produced directly by coil current disappears once that current has stopped, but the core can keep some of the alignment it acquired. This remaining magnetization is called remanence.",
		stableCore: ["A core's magnetic response can depend on its prior field.", "Current falling to zero does not guarantee that the core field falls to zero."],
		openQuestions: ["Was the remaining field measured after the current settled?", "Is the core designed for low residual magnetism?"],
		whatWouldChangeMinds: ["Check for residual field with current confirmed zero and compare cores."],
		misconceptions: ["Residual attraction does not by itself show the switch is leaking current."],
		editorSummary: "A core's magnetic response can depend on its prior field.",
		population: "Electromagnets with ferromagnetic cores.",
		scope: "Core remanence rather than the electrical turn-off transient.",
		uncertainty: "The amount left depends on the material, shape and prior magnetization.",
		sources: [
			reference("Magnetism in Matter", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter", "Describes domain alignment, ferromagnetism and the magnetic response of materials."),
			reference("Solenoids and Toroids", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/12-6-solenoids-and-toroids", "Derives the field of a current-carrying coil without requiring a magnetic core.")
		]
	}),
	magnetismEntry({
		slug: "does-moving-a-magnet-faster-past-a-coil-produce-more-voltage",
		title: "Does moving a magnet faster past a coil produce more voltage?",
		bottomLine: "Usually, for the same magnet and path. Passing the coil more quickly changes the magnetic flux through it in less time. At the same position on the path, greater speed gives a larger induced voltage where the flux is changing with position. The signal also lasts for less time.",
		stableCore: ["Induced voltage depends on how rapidly flux changes.", "The voltage can be zero at a point where the flux briefly stops changing, even while the magnet moves."],
		openQuestions: ["Is the magnet taking the same path and orientation?", "Can the instrument record the shorter pulse?"],
		whatWouldChangeMinds: ["Compare voltage traces for the same path at controlled speeds."],
		misconceptions: ["A higher peak voltage does not mean the magnet's own field became stronger."],
		editorSummary: "Induced voltage depends on how rapidly flux changes.",
		population: "A magnet passed along a fixed path relative to a pickup coil.",
		scope: "Effect of speed on a measured induction pulse.",
		uncertainty: "Coil load and instrument response affect the trace seen in practice.",
		sources: [
			reference("Faraday’s Law", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law", "Relates induced voltage to the rate of change of flux through the coil."),
			reference("Faraday’s Law of Induction", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/cha10faraday_law.pdf", "Describes how movement changes flux and illustrates the resulting induced voltage.")
		]
	}),
	magnetismEntry({
		slug: "can-turning-a-coil-in-a-steady-magnetic-field-create-voltage",
		title: "Can turning a coil in a steady magnetic field create voltage?",
		bottomLine: "Yes. As the coil turns, its opening faces the field at different angles. That changes the magnetic flux through it even if the field itself is steady. A rotation that leaves the angle unchanged, such as spinning a coil about the field direction in a uniform field, does not create that change.",
		stableCore: ["Flux depends on the angle between the field and the coil opening.", "Rotating a coil is one way to change flux without varying the field strength."],
		openQuestions: ["Does the rotation actually change the coil's angle to the field?", "Is the coil staying within a nearly uniform region?"],
		whatWouldChangeMinds: ["Compare pickup voltage for rotations that do and do not change the tilt relative to the field."],
		misconceptions: ["Motion by itself does not guarantee a change in flux."],
		editorSummary: "Flux depends on the angle between the field and the coil opening.",
		population: "A rotating closed coil in a steady magnetic field.",
		scope: "The role of angle in electromagnetic induction.",
		uncertainty: "An inhomogeneous field or a changing coil area can add other contributions.",
		sources: [
			reference("Faraday’s Law", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law", "Relates induced voltage to the rate of change of flux through the coil."),
			reference("Electric Generators and Back Emf", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-6-electric-generators-and-back-emf", "Explains generation from a rotating coil and the relation between electrical and mechanical power.")
		]
	}),
	magnetismEntry({
		slug: "why-does-a-magnet-fall-more-slowly-through-a-copper-tube",
		title: "Why does a magnet fall more slowly through a copper tube?",
		bottomLine: "As the magnet falls, its changing field drives loops of electric current in the copper. The loops produce their own fields and push back against the motion. Some of the energy from the fall heats the tube, even though copper is not strongly attracted to a stationary magnet.",
		stableCore: ["Electrical conductivity lets currents circulate in the tube wall.", "The opposing force comes from induction during relative motion."],
		openQuestions: ["How closely does the magnet fit the tube without touching?", "Is the tube wall a continuous electrical path?"],
		whatWouldChangeMinds: ["Compare the same magnet falling through conducting and nonconducting tubes of similar size."],
		misconceptions: ["A slower fall does not mean copper acts like iron near a stationary magnet."],
		editorSummary: "Electrical conductivity lets currents circulate in the tube wall.",
		population: "A freely falling magnet in a conducting tube.",
		scope: "Magnetic braking from eddy currents.",
		uncertainty: "Tube geometry, conductivity and the magnet's strength affect the amount of slowing.",
		sources: [
			reference("Eddy Currents", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-5-eddy-currents", "Explains circulating induced currents, magnetic damping and the role of interrupted paths."),
			reference("Eddy Currents", "University of Wisconsin–Madison", "https://www.physics.wisc.edu/outreach/wonders-of-physics-outreach-fellows/activities/eddy-currents/", "Demonstrates magnetic braking in a copper tube and describes energy transfer.")
		]
	}),
	magnetismEntry({
		slug: "why-do-slots-weaken-eddy-current-braking-in-a-metal-plate",
		title: "Why do slots weaken eddy-current braking in a metal plate?",
		bottomLine: "Slots can interrupt the largest current loops that would otherwise form as a metal plate moves through a magnetic field. Smaller loops may still form in the remaining metal, but the braking can be much weaker. A slot matters most when it cuts across a path the current would have taken.",
		stableCore: ["Eddy currents need closed conducting paths.", "The shape and orientation of cuts affect the paths that remain."],
		openQuestions: ["Do the cuts cross the dominant loops?", "Are the solid and cut plates compared at the same speed and field?"],
		whatWouldChangeMinds: ["Compare braking in plates of the same material, with and without slots."],
		misconceptions: ["Cutting a slot does not necessarily eliminate every eddy current."],
		editorSummary: "Eddy currents need closed conducting paths.",
		population: "Moving conducting plates in nonuniform magnetic fields.",
		scope: "Effect of interrupting current paths on magnetic braking.",
		uncertainty: "Some cuts change mass or stiffness as well as the current pattern.",
		sources: [
			reference("Eddy Currents", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-5-eddy-currents", "Explains circulating induced currents, magnetic damping and the role of interrupted paths."),
			reference("Lenz’s Law: Tubes and Magnets", "University of Iowa", "https://instructional-resources.physics.uiowa.edu/5k2025-lenzs-law-tubes-and-magnets", "Compares continuous and slotted conductors in an induction demonstration.")
		]
	}),
	magnetismEntry({
		slug: "why-are-many-transformer-cores-made-from-thin-layers",
		title: "Why are many transformer cores made from thin layers?",
		bottomLine: "A changing magnetic field can drive unwanted currents inside a solid metal core. Thin steel layers insulated from each other interrupt the larger loops and cut heating. The layers can still guide magnetic flux through the core. Some designs use a high-resistance core material instead.",
		stableCore: ["Core eddy currents dissipate energy as heat.", "Insulated laminations constrain the current paths."],
		openQuestions: ["What is the operating frequency?", "Are electrical connections between the layers restoring larger current loops?"],
		whatWouldChangeMinds: ["Compare losses between similar solid and laminated cores at the same excitation."],
		misconceptions: ["Laminations do not eliminate every source of transformer heating."],
		editorSummary: "Core eddy currents dissipate energy as heat.",
		population: "Laminated iron or steel cores under alternating excitation.",
		scope: "Why insulation between layers reduces eddy-current losses.",
		uncertainty: "Other magnetic and winding losses remain, and core design depends on frequency.",
		sources: [
			reference("Eddy Currents", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-5-eddy-currents", "Explains circulating induced currents, magnetic damping and the role of interrupted paths."),
			reference("Electrical Machines: Transformers", "Texas A&M University", "https://overbye.engr.tamu.edu/wp-content/uploads/sites/146/2025/02/ECEN460_Spring2025_Lect06.pdf", "Illustrates how transformer core laminations affect eddy-current loops.")
		]
	}),
	magnetismEntry({
		slug: "can-a-transformer-change-the-frequency-of-ac-power",
		title: "Can a transformer change the frequency of AC power?",
		bottomLine: "An ordinary transformer changes voltage while keeping the input's fundamental frequency. Apply a steady 50 hertz AC signal and the repeating part of the output is still 50 hertz. Deliberately changing the frequency calls for a different conversion process.",
		stableCore: ["Transformer voltage comes from the shared, changing magnetic flux.", "The turns ratio scales voltage in the ideal model but does not change how often the input repeats."],
		openQuestions: ["Is the output measured at the transformer or after other electronics?", "Is the core working without major distortion?"],
		whatWouldChangeMinds: ["Compare the input and secondary waveforms and their fundamental frequencies."],
		misconceptions: ["A distorted output with harmonics does not establish a new fundamental frequency."],
		editorSummary: "Transformer voltage comes from the shared, changing magnetic flux.",
		population: "Ordinary transformers under steady alternating excitation.",
		scope: "Frequency versus voltage conversion.",
		uncertainty: "Saturation and nonlinear loading can introduce harmonic distortion.",
		sources: [
			reference("Transformers", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers", "Derives voltage and current relationships for windings sharing alternating magnetic flux."),
			reference("Faraday’s Law", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law", "Relates induced voltage to the rate of change of flux through the coil.")
		]
	}),
	magnetismEntry({
		slug: "why-is-a-hand-crank-generator-harder-to-turn-under-load",
		title: "Why is a hand-crank generator harder to turn under load?",
		bottomLine: "When a connected device draws current, that current creates a magnetic field that opposes the rotation driving the generator. Holding the crank at the same speed takes more effort. The added mechanical work supplies the electrical load and any extra losses.",
		stableCore: ["A loaded generator transfers mechanical input to an electrical circuit.", "Opposing torque grows when current is drawn in a simple generator."],
		openQuestions: ["Were crank speed and gear ratio held fixed?", "How much real power was the load drawing?"],
		whatWouldChangeMinds: ["Compare the torque at the same speed with the output open and connected to a known load."],
		misconceptions: ["An open generator can have voltage without delivering substantial power to an external load."],
		editorSummary: "A loaded generator transfers mechanical input to an electrical circuit.",
		population: "Small hand-driven generators supplying ordinary electrical loads.",
		scope: "Why mechanical effort changes when the generator supplies power.",
		uncertainty: "Bearing drag and electrical losses can also change the effort.",
		sources: [
			reference("Electric Generators and Back Emf", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-6-electric-generators-and-back-emf", "Explains generation from a rotating coil and the relation between electrical and mechanical power."),
			reference("Lenz’s Law", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/13-2-lenzs-law", "Explains the opposing effect of induced current and its relation to energy conservation.")
		]
	})
];
