import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:23:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function electrostaticsEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		searchDatabases: ["University physics textbooks, classroom demonstrations and research on static charge"],
		excludedEvidence: ["Exclude practical electrical safety thresholds and device-specific performance guarantees."]
	}, checkedAt);
}

export const electrostaticsClaims = [
	electrostaticsEntry({
		slug: "does-rubbing-two-objects-create-electric-charge",
		title: "Does rubbing two objects create electric charge?",
		bottomLine: "Rubbing can leave two objects charged, but it does not create net charge. Contact and separation can move charge from one surface to the other. If the two objects start neutral and no charge escapes to their surroundings, the positive and negative charges gained balance.",
		stableCore: ["Contact and separation can redistribute existing charge.", "Total electric charge is conserved in an isolated system."],
		openQuestions: ["Did either object exchange charge with a hand or another surface?", "Could charge have leaked away before measurement?"],
		whatWouldChangeMinds: ["Measure both objects after contact and account for any connected surfaces."],
		misconceptions: ["Charged objects do not imply that the pair gained net charge."],
		editorSummary: "Contact and separation can redistribute existing charge.",
		population: "Ordinary contact electrification of two objects.",
		scope: "Charge conservation rather than the microscopic carrier in every material.",
		uncertainty: "Electron, ion and material transfer can contribute in different combinations.",
		sources: [
			reference("Electric Charge", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/5-1-electric-charge", "Describes static charge, everyday static effects and conservation of charge."),
			reference("Triboelectric Effects", "Harvard University", "https://sciencedemonstrations.fas.harvard.edu/presentations/triboelectric-effects", "Demonstrates charge transfer and explains reproducibility limits for common series.")
		]
	}),
	electrostaticsEntry({
		slug: "why-can-a-charged-balloon-stick-to-an-uncharged-wall",
		title: "Why can a charged balloon stick to an uncharged wall?",
		bottomLine: "The balloon's electric field shifts charges slightly in the nearby wall material. The opposite charge is drawn a little closer than like charge, so the attraction can exceed the repulsion even though the wall as a whole stays neutral. The surface can then help hold the balloon against gravity.",
		stableCore: ["A neutral material can polarize in an external field.", "Forces from nearer and farther charge can fail to cancel."],
		openQuestions: ["Is the wall finish clean and dry?", "Does the balloon keep its charge during the observation?"],
		whatWouldChangeMinds: ["Compare the pull on the same surface with the balloon charged and after its charge dissipates."],
		misconceptions: ["Attraction does not prove the wall had a net opposite charge beforehand."],
		editorSummary: "A neutral material can polarize in an external field.",
		population: "A charged balloon near a wall in a classroom or home.",
		scope: "Explain the origin of attraction without assuming a charged wall.",
		uncertainty: "The strength depends on charge, contact, wall material and humidity.",
		sources: [
			reference("Conductors, Insulators, and Charging by Induction", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/5-2-conductors-insulators-and-charging-by-induction", "Explains polarization, charge mobility and the role of an electrical connection to ground."),
			reference("Electric Charge", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/5-1-electric-charge", "Describes static charge, everyday static effects and conservation of charge.")
		]
	}),
	electrostaticsEntry({
		slug: "why-can-static-charge-stay-in-one-spot-on-plastic",
		title: "Why can static charge stay in one spot on plastic?",
		bottomLine: "In an electrical insulator such as many plastics, charge has trouble moving through the material or along a clean, dry surface. A charged patch can persist instead of spreading until the whole object is at one potential, as it would in a conductor. Moisture or contact can give charge a path away.",
		stableCore: ["Insulating materials restrict motion of excess charge.", "An isolated metal object redistributes charge even if its total charge stays fixed."],
		openQuestions: ["Is the object externally insulated or connected to other material?", "Is there moisture or a conductive coating on the plastic?"],
		whatWouldChangeMinds: ["Compare charge maps after a local deposit on insulating and conductive surfaces."],
		misconceptions: ["A material that holds charge in place is not necessarily the material that gained the most charge."],
		editorSummary: "Insulating materials restrict motion of excess charge.",
		population: "Static charge on everyday plastic and metal surfaces.",
		scope: "Distinguish charge mobility from charge generation.",
		uncertainty: "Real insulators have leakage rates that vary with material and conditions.",
		sources: [
			reference("Conductors, Insulators, and Charging by Induction", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/5-2-conductors-insulators-and-charging-by-induction", "Explains polarization, charge mobility and the role of an electrical connection to ground."),
			reference("Conductors in Electrostatic Equilibrium", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/6-4-conductors-in-electrostatic-equilibrium", "Describes field and charge distribution within and around conducting surfaces.")
		]
	}),
	electrostaticsEntry({
		slug: "why-does-static-cling-often-fade-faster-in-humid-air",
		title: "Why does static cling often fade faster in humid air?",
		bottomLine: "At higher humidity, many surfaces pick up a thin layer of water that can let charge leak away faster. That can make static cling weaker or shorter-lived. Humidity affects some material pairs differently, though, and can change both the amount of charge transferred and how fast it disappears.",
		stableCore: ["Moisture can increase surface conductivity and speed charge loss.", "Charge generation and charge retention are different processes."],
		openQuestions: ["Do the materials absorb or adsorb much moisture?", "Was charge measured immediately or only after a delay?"],
		whatWouldChangeMinds: ["Measure both initial charge and subsequent decay for the same materials at different humidities."],
		misconceptions: ["Humidity does not always reduce contact charging by the same amount."],
		editorSummary: "Moisture can increase surface conductivity and speed charge loss.",
		population: "Static charge on ordinary materials as humidity varies.",
		scope: "Explain surface leakage without assuming all triboelectric charging decreases uniformly.",
		uncertainty: "Surface chemistry, temperature and handling can affect the humidity response.",
		sources: [
			reference("Static Electricity and Surface Moisture", "University of California, Santa Barbara", "https://scienceline.ucsb.edu/getkey.php?key=3640", "Illustrates how a damp surface provides a path for charge to dissipate."),
			reference("Effect of Relative Humidity and Materials on Triboelectric Charging", "Missouri University of Science and Technology", "https://scholarsmine.mst.edu/ele_comeng_facwork/2546/", "Reports how environmental conditions and material pairing affect measured charging.")
		]
	}),
	electrostaticsEntry({
		slug: "does-grounding-a-conductor-guarantee-its-net-charge-is-zero",
		title: "Does grounding a conductor guarantee its net charge is zero?",
		bottomLine: "No. Grounding fixes the conductor's potential relative to ground by allowing charge to flow. With another charged object nearby, the conductor can take on a net charge while its potential remains at the ground reference. Zero potential and zero total charge are different conditions.",
		stableCore: ["A ground connection allows exchange of charge.", "Nearby charges affect how much charge is needed to maintain the reference potential."],
		openQuestions: ["What charges or electric fields are nearby?", "Does the conductor remain connected to the reference ground?"],
		whatWouldChangeMinds: ["Compare conductor charge at the same potential with and without the external charge."],
		misconceptions: ["A zero volt reference does not imply a conductor is neutral."],
		editorSummary: "A ground connection allows exchange of charge.",
		population: "Ideal grounded conductors in static external electric fields.",
		scope: "Distinguish a voltage boundary condition from total charge.",
		uncertainty: "A real ground path can have resistance and a transient response.",
		sources: [
			reference("Conductors, Insulators, and Charging by Induction", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/5-2-conductors-insulators-and-charging-by-induction", "Explains polarization, charge mobility and the role of an electrical connection to ground."),
			reference("Image Method", "University of Virginia", "https://galileoandeinstein.phys.virginia.edu/Elec_Mag/2022_Lectures/EM_08_Images.html", "Calculates charge on a grounded sphere near an external point charge.")
		]
	}),
	electrostaticsEntry({
		slug: "do-connected-metal-spheres-share-charge-equally",
		title: "Do connected metal spheres always share charge equally?",
		bottomLine: "No. Charges move until connected conductors reach the same potential, not necessarily the same charge. For two widely separated conducting spheres, the larger sphere holds more of the excess charge at that shared potential. Identical spheres in a symmetric setting share it equally.",
		stableCore: ["Equal potential is the static equilibrium condition for connected conductors.", "For a sphere far from other objects, capacitance grows with radius."],
		openQuestions: ["Are the spheres separated enough for their mutual influence to be small?", "Are other conductors or external fields breaking the symmetry?"],
		whatWouldChangeMinds: ["Compare measured charge and potential on connected spheres with different radii."],
		misconceptions: ["Equal voltages do not by themselves imply equal stored charges."],
		editorSummary: "Equal potential is the static equilibrium condition for connected conductors.",
		population: "Conducting spheres connected by a conductor in electrostatic equilibrium.",
		scope: "Why equilibrium distributes charge by geometry rather than equally by object.",
		uncertainty: "Nearby surfaces and the connecting wire can alter the ideal ratio.",
		sources: [
			reference("Conductors and Charge Sharing", "Duke University", "https://webhome.phy.duke.edu/~rgb/Class/potential/node6.html", "Explains equipotential connected spheres and how curvature relates to static fields."),
			reference("Equipotential Surfaces and Conductors", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/7-5-equipotential-surfaces-and-conductors", "Relates conductor equilibrium to the potential over its surface and to field geometry.")
		]
	}),
	electrostaticsEntry({
		slug: "does-a-closed-metal-shell-have-to-be-grounded-to-shield-an-empty-cavity",
		title: "Does a closed metal shell have to be grounded to shield an empty cavity?",
		bottomLine: "No. In electrostatic equilibrium, charges in a closed conducting shell shift until the metal and the cavity wall are at one potential. If the cavity is empty, its electric field is zero even if the whole shell is isolated. Grounding changes the potential reference, not this result.",
		stableCore: ["A static external field can rearrange charge on the outer surface of an isolated shell.", "A closed constant-potential boundary with no charges inside gives zero field in the cavity."],
		openQuestions: ["Is the shell closed and the cavity free of charged objects?", "Is the field static rather than changing rapidly?"],
		whatWouldChangeMinds: ["Compare the cavity field in the static model with different constant shell potentials."],
		misconceptions: ["The static result does not automatically cover open seams or all electromagnetic signals."],
		editorSummary: "A static external field can rearrange charge on the outer surface of an isolated shell.",
		population: "Empty cavities inside closed conducting shells.",
		scope: "Shielding against static electric fields rather than other kinds of shielding.",
		uncertainty: "An opening, charge inside, or a time-dependent field changes the problem.",
		sources: [
			reference("Conductors in Electrostatic Equilibrium", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/6-4-conductors-in-electrostatic-equilibrium", "Describes field and charge distribution within and around conducting surfaces."),
			reference("Electrostatic Boundary Conditions", "Ohio State University", "https://ximera.osu.edu/electromagnetics/electromagnetics/electrostatics/digInElectricFieldBoundaryConditions", "Explains shielding of empty cavities and the relation of surface charge to the exterior field.")
		]
	}),
	electrostaticsEntry({
		slug: "can-electric-potential-be-zero-where-the-electric-field-isnt",
		title: "Can electric potential be zero where the electric field isn’t?",
		bottomLine: "Yes. Midway between equal positive and negative charges, their potentials add to zero if the reference is far away. But their electric fields both point from the positive charge toward the negative charge there, so the fields add. Field depends on how fast the potential changes with position, not on its value at one point.",
		stableCore: ["Scalar potentials add without directions; electric fields add as vectors.", "Potential zero can be chosen without changing the field."],
		openQuestions: ["Which position is used as the zero of potential?", "What is the slope of the potential around the point?"],
		whatWouldChangeMinds: ["Calculate both signed potential contributions and the field vectors at the midpoint."],
		misconceptions: ["Zero potential is not the same as constant potential across a region."],
		editorSummary: "Scalar potentials add without directions; electric fields add as vectors.",
		population: "Electrostatic field and potential of a pair of point charges.",
		scope: "Distinguish zero value from zero spatial change.",
		uncertainty: "Other nearby charges will generally move the point where the potential is zero.",
		sources: [
			reference("Electricity and Magnetism: Midpoint Potential Example", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-02t-electricity-and-magnetism-spring-2005/b6fe35a81f1772227b34fcc4c281b154_prs_w05d2.pdf#page=37", "Works through the potential between equal and opposite charges."),
			reference("Electric Potential", "University of Tennessee, Knoxville", "https://labs.phys.utk.edu/mbreinig/phys222core/modules/m2/Electric%20potential.html", "Connects changes in electric potential with electric field and discusses the choice of reference.")
		]
	}),
	electrostaticsEntry({
		slug: "can-a-triboelectric-chart-always-predict-which-material-becomes-positive",
		title: "Can a triboelectric chart always predict which material becomes positive?",
		bottomLine: "No. These charts summarize tendencies for materials that touch and separate, but the measured sign can depend on the surfaces and how they were handled. For some pairs, changing surface condition or stretching one material can even reverse the sign. A chart is a starting expectation rather than a universal ranking.",
		stableCore: ["A triboelectric series summarizes contact charging under particular conditions.", "Surface preparation and deformation can alter the observed polarity."],
		openQuestions: ["How were the two surfaces cleaned, manufactured or handled?", "Was the polarity checked under the same contact conditions as the reference?"],
		whatWouldChangeMinds: ["Repeat the comparison under controlled surface and contact conditions and measure both signs."],
		misconceptions: ["A material does not have one fixed charge sign independent of what it touches."],
		editorSummary: "A triboelectric series summarizes contact charging under particular conditions.",
		population: "Measured contact electrification between common material surfaces.",
		scope: "Limits of triboelectric ranking charts.",
		uncertainty: "Not every chart or experimental condition produces the same ordering.",
		sources: [
			reference("Triboelectric Effects", "Harvard University", "https://sciencedemonstrations.fas.harvard.edu/presentations/triboelectric-effects", "Demonstrates charge transfer and explains reproducibility limits for common series."),
			reference("Dependence of Contact Electrification on the Magnitude of Strain in Polymeric Materials", "University of Illinois Urbana–Champaign", "https://experts.illinois.edu/en/publications/dependence-of-contact-electrification-on-the-magnitude-of-strain-/", "Reports a material pair in which strain reversed the observed contact-charging polarity.")
		]
	}),
	electrostaticsEntry({
		slug: "why-does-a-smaller-gap-increase-parallel-plate-capacitance",
		title: "Why does a smaller gap increase parallel-plate capacitance?",
		bottomLine: "With a fixed amount of charge and wide plates close together, the electric field between the plates is nearly unchanged as the gap shrinks. The same field acts across a shorter distance, so the voltage difference is smaller. The capacitor therefore holds more charge per volt.",
		stableCore: ["Ideal parallel-plate capacitance is inversely proportional to the gap at fixed area and dielectric.", "Capacitance is charge divided by voltage difference."],
		openQuestions: ["Is the gap small compared with the size of the plates?", "Did plate overlap or the material in the gap also change?"],
		whatWouldChangeMinds: ["Compare calculated and measured capacitance while changing only the gap."],
		misconceptions: ["A gap change does not make stored charge change if the plates are electrically isolated."],
		editorSummary: "Ideal parallel-plate capacitance is inversely proportional to the gap at fixed area and dielectric.",
		population: "Ideal or approximately parallel-plate capacitors.",
		scope: "Show why geometry changes capacitance.",
		uncertainty: "Fields near the edges become more important when the gap is large.",
		sources: [
			reference("Capacitors and Capacitance", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance", "Defines capacitance and derives its dependence on the geometry of parallel plates."),
			reference("Capacitors and Dielectrics", "OpenStax", "https://openstax.org/books/physics/pages/18-5-capacitors-and-dielectrics", "Describes capacitance, dielectric effects and voltage across parallel plates.")
		]
	}),
	electrostaticsEntry({
		slug: "does-putting-an-insulator-in-a-capacitor-change-charge-or-voltage",
		title: "Does putting an insulator in a capacitor change charge or voltage?",
		bottomLine: "It depends on what is held fixed. A dielectric in the gap increases capacitance. In the ideal isolated case, the charge on the plates stays fixed, so the voltage drops. If an ideal power source instead holds the voltage fixed, more charge flows onto the plates.",
		stableCore: ["Polarization of a dielectric changes the charge-to-voltage ratio.", "The electrical connection determines whether charge or voltage remains fixed."],
		openQuestions: ["Is the capacitor still connected to a voltage source?", "Does the material fill the gap without changing the plate spacing?"],
		whatWouldChangeMinds: ["Compare a fixed-charge and a fixed-voltage case in the same capacitor model."],
		misconceptions: ["Adding a dielectric does not always change the voltage in the same way."],
		editorSummary: "Polarization of a dielectric changes the charge-to-voltage ratio.",
		population: "Ideal dielectric-filled capacitors at fixed charge or fixed voltage.",
		scope: "Distinguish boundary conditions when capacitance increases.",
		uncertainty: "Partial filling, leakage and nonlinear behavior can change the result.",
		sources: [
			reference("Capacitor with a Dielectric", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/8-4-capacitor-with-a-dielectric", "Explains changes in the capacitance and voltage of an isolated capacitor when a dielectric is inserted."),
			reference("Capacitors and Dielectrics", "OpenStax", "https://openstax.org/books/physics/pages/18-5-capacitors-and-dielectrics", "Describes capacitance, dielectric effects and voltage across parallel plates.")
		]
	}),
	electrostaticsEntry({
		slug: "why-can-an-electric-field-be-stronger-near-a-sharp-conductor-tip",
		title: "Why can an electric field be stronger near a sharp conductor tip?",
		bottomLine: "In many ordinary conductor shapes, surface charge is more concentrated near outward points than on gently curved areas. More charge per unit area gives a stronger field just outside that region. The full shape and nearby objects also matter, so curvature alone does not tell you exactly how strong the field is.",
		stableCore: ["The component of the static field just outside a conducting surface depends on local surface charge density.", "A sharper outward surface can concentrate charge in a common geometry."],
		openQuestions: ["What is the full conductor geometry?", "Are nearby conductors or applied fields changing the charge distribution?"],
		whatWouldChangeMinds: ["Compare static field maps of different shapes under the same boundary conditions."],
		misconceptions: ["A static field at the surface does not extend as a nonzero equilibrium field inside the metal."],
		editorSummary: "The component of the static field just outside a conducting surface depends on local surface charge density.",
		population: "Electrostatic fields at conducting surfaces.",
		scope: "Qualitative relation among geometry, charge density and local field.",
		uncertainty: "A simple inverse-radius rule is not exact for arbitrary shapes.",
		sources: [
			reference("Conductors and Charge Sharing", "Duke University", "https://webhome.phy.duke.edu/~rgb/Class/potential/node6.html", "Explains equipotential connected spheres and how curvature relates to static fields."),
			reference("Conductors in Electrostatic Equilibrium", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/6-4-conductors-in-electrostatic-equilibrium", "Describes field and charge distribution within and around conducting surfaces.")
		]
	}),
	electrostaticsEntry({
		slug: "how-does-static-electricity-put-toner-in-the-right-places-in-a-laser-printer",
		title: "How does static electricity put toner in the right places in a laser printer?",
		bottomLine: "The printer uses light to make a pattern of electric charge on a light-sensitive surface. Charged particles of toner are directed onto the image pattern and then transferred to the paper. Heat and pressure fuse the powder to the paper, so the visible image does not depend on static cling forever.",
		stableCore: ["A photoconductive surface can hold a patterned charge image.", "Electrostatic transfer and permanent fusing are different steps."],
		openQuestions: ["Does the device use dry toner rather than liquid ink?", "Which part of the process is responsible for placing versus fixing the image?"],
		whatWouldChangeMinds: ["Compare the image-development and fusing stages in a documented printer design."],
		misconceptions: ["The laser does not burn the letters into the paper in an ordinary toner printer."],
		editorSummary: "A photoconductive surface can hold a patterned charge image.",
		population: "Electrophotographic laser printers.",
		scope: "Explain the roles of patterned charge and fusing in printing.",
		uncertainty: "Different printer designs can use different charge polarities.",
		sources: [
			reference("Applications of Electrostatics", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/7-6-applications-of-electrostatics", "Explains charge imaging, toner development and transfer in copying and printing."),
			reference("Electrophotographic", "Rochester Institute of Technology", "https://www.rit.edu/ipi/dp3/digital-printing-technologies/electrophotographic", "Documents electrostatic imaging, toner transfer and fusing on paper.")
		]
	})
];
