import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:12:20.000Z";

function source(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const mechanics = (note: string) => source("Introduction to Mechanical Properties of Materials", "University of Cambridge DoITPoMS", "https://www.doitpoms.ac.uk/tlplib/mechanical_properties/printall.php", note);
const plasticity = (note: string) => source("Plasticity Regime", "Engineering LibreTexts", "https://eng.libretexts.org/Courses/California_State_Polytechnic_University_Humboldt/Mechanical_Behavior_of_Material/Chapter_9%253A_Plasticity_Regime", note);
const failure = (note: string) => source("Creep, Fracture, and Fatigue", "Engineering LibreTexts", "https://eng.libretexts.org/Courses/California_State_Polytechnic_University_Humboldt/Mechanical_Behavior_of_Material/Chapter_10%3A_Creep%2C_Fracture%2C_and_Fatigue", note);
const processing = (note: string) => source("Metal Processing", "University of Washington", "https://depts.washington.edu/matseed/mse_resources/Webpage/Metals/metalprocessing.htm", note);

function metalEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "excludedEvidence" | "searchDatabases">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		excludedEvidence: ["Exclude fitness-for-service decisions for specific components and instructions for heat-treating a particular part."],
		searchDatabases: ["University materials science references, technical publications, and metallurgical literature"]
	}, checkedAt);
}

export const metalPropertiesClaims = [
	metalEntry({
		slug: "is-a-stronger-metal-necessarily-stiffer",
		title: "Is a stronger metal necessarily stiffer?",
		bottomLine: "No. Stiffness describes how much a material deforms under a load it can recover from. Strength describes the stress that causes an outcome such as permanent deformation or failure. Two steels can stretch by similar amounts under a light load even if one takes far more stress to bend permanently.",
		stableCore: ["Young's modulus measures the slope of the initial elastic response in tension.", "Yield strength describes the onset of specified permanent deformation."],
		openQuestions: ["Are the samples the same size and shape?", "Does the quoted strength mean yield strength or ultimate tensile strength?"],
		whatWouldChangeMinds: ["Compare the elastic slopes and yield points on stress-strain curves measured under matching conditions."],
		misconceptions: ["A higher yield strength does not imply a higher Young's modulus."],
		editorSummary: "Stiffness and strength describe different parts of a load test.",
		population: "Metals tested in tension, with attention to material properties rather than part shape.",
		scope: "Distinguish reversible stiffness from strength thresholds.",
		uncertainty: "Stiffness of a finished part also depends on its shape and how it is loaded.",
		sources: [
			mechanics("Distinguishes elastic stiffness from plastic deformation and strength."),
			plasticity("Connects yield strength with mechanisms that impede permanent deformation.")
		]
	}),
	metalEntry({
		slug: "is-a-harder-metal-also-tougher",
		title: "Is a harder metal also tougher?",
		bottomLine: "Not necessarily. A hard metal resists a dent in a hardness test. A tough metal resists breaking, which may mean absorbing energy as it deforms or resisting the growth of a crack. A treatment can make a steel harder while making it easier to break under a sharp impact.",
		stableCore: ["An indentation test and a fracture or impact test measure different behavior.", "A change in material processing can move hardness and toughness in different directions."],
		openQuestions: ["Which hardness and toughness tests were used?", "Were temperature, loading rate and the presence of a notch comparable?"],
		whatWouldChangeMinds: ["Compare measured indentation and fracture or impact behavior across those material conditions."],
		misconceptions: ["A surface that is difficult to dent can still be prone to fracture."],
		editorSummary: "Resistance to indentation and resistance to fracture require different tests.",
		population: "Metal samples characterized by hardness and fracture or impact tests.",
		scope: "Separate hardness from toughness without treating different toughness measures as interchangeable.",
		uncertainty: "The relationship between measures varies with alloy, treatment, test method and temperature.",
		sources: [
			mechanics("Introduces indentation hardness and discusses toughness as a separate property."),
			processing("Describes the hard but brittle condition of certain steels after quenching.")
		]
	}),
	metalEntry({
		slug: "why-can-cold-working-make-a-metal-harder-to-bend-again",
		title: "Why can cold working make a metal harder to bend again?",
		bottomLine: "Permanent deformation can make further deformation harder. As a metal is bent or rolled, small defects called dislocations move and multiply. They get in each other's way, so more stress is needed to keep changing the shape. This is called work hardening.",
		stableCore: ["Cold working deforms a metal below temperatures at which recrystallization would readily erase the effect.", "In many metals, permanent deformation raises resistance to further deformation."],
		openQuestions: ["How much permanent deformation occurred?", "Is the next load applied in the same direction as the first?"],
		whatWouldChangeMinds: ["Compare the load response of similar samples with different amounts and directions of prior deformation."],
		misconceptions: ["Work hardening refers to a change in resistance to permanent deformation, not necessarily a large change in elastic stiffness."],
		editorSummary: "Moving defects can become obstacles to further permanent deformation.",
		population: "Common crystalline metals plastically deformed at relatively low temperature.",
		scope: "Explain why many metals strengthen as they are cold-worked.",
		uncertainty: "The amount of hardening varies with alloy, deformation history and test direction.",
		sources: [
			plasticity("Explains how dislocation motion and interactions give rise to work hardening."),
			mechanics("Relates work hardening to measured plastic response and hardness.")
		]
	}),
	metalEntry({
		slug: "can-annealing-make-cold-worked-metal-easier-to-shape-again",
		title: "Can annealing make cold-worked metal easier to shape again?",
		bottomLine: "Yes. Heating a cold-worked metal can let defects rearrange and, under suitable conditions, let new grains grow. That can reduce the strength added by cold working and restore the metal's ability to deform before it breaks.",
		stableCore: ["Recovery rearranges some defects left by deformation.", "Recrystallization can replace deformed grains with new grains."],
		openQuestions: ["How much cold work was done before heating?", "Was there enough time and heat for recovery or recrystallization?"],
		whatWouldChangeMinds: ["Compare the microstructure and tensile behavior before and after treatment for the same alloy."],
		misconceptions: ["A short period of warming does not necessarily erase cold work."],
		editorSummary: "Heat can undo some of the changes introduced by cold working.",
		population: "Cold-worked metals that can recover or recrystallize during subsequent heating.",
		scope: "Explain the connection between annealing, microstructure and the ability to deform.",
		uncertainty: "Alloy, prior deformation, time and temperature determine the degree of softening.",
		sources: [
			processing("Describes annealing and recrystallization in cold-worked metals."),
			plasticity("Compares dislocation populations in cold-worked and annealed metals.")
		]
	}),
	metalEntry({
		slug: "why-is-hardened-steel-tempered-after-quenching",
		title: "Why is hardened steel tempered after quenching?",
		bottomLine: "Quenching can leave suitable steels very hard but brittle. Tempering reheats the steel in a controlled way to change that structure and reduce internal stress. It often trades some hardness for better resistance to cracking or breaking.",
		stableCore: ["Some steels form a hard structure called martensite during quenching.", "Tempering adjusts properties after hardening rather than merely repeating the quench."],
		openQuestions: ["Which grade and initial condition are being compared?", "What balance of hardness and toughness does the application call for?"],
		whatWouldChangeMinds: ["Compare hardness and toughness tests across documented heat treatments for the same steel grade."],
		misconceptions: ["The hardest as-quenched condition is not automatically the most durable condition."],
		editorSummary: "Tempering adjusts the hardness and toughness of quenched steel.",
		population: "Steels capable of hardening by quenching and subsequent tempering.",
		scope: "Explain the purpose of tempering without recommending a treatment schedule.",
		uncertainty: "Property changes depend on the alloy and treatment; toughness does not improve uniformly at every tempering condition.",
		sources: [
			source("Shigley's Mechanical Engineering Design: Mechanical Properties of Materials", "Texas A&M University hosted text", "https://jackson.engr.tamu.edu/wp-content/uploads/sites/229/2023/03/Shigleys-Mechanical-Engineering-Design_TextBook.pdf", "Describes the brittle as-quenched condition and the changes that accompany tempering."),
			processing("Distinguishes quenching, hardening and tempering in steel processing.")
		]
	}),
	metalEntry({
		slug: "can-repeated-loads-break-metal-below-its-yield-strength",
		title: "Can repeated loads break metal below its yield strength?",
		bottomLine: "Yes. A single load may leave no visible permanent bend, yet repeated loading can start or grow a small crack. Eventually the crack can leave too little intact material to carry the load. This process is called fatigue.",
		stableCore: ["Fatigue depends on stress changes and the number of times they occur.", "Local stresses near surface flaws or geometric changes can differ from the stress estimated for the whole part."],
		openQuestions: ["How did the load change over time?", "Were there small cracks, surface flaws or signs of corrosion before the failure?"],
		whatWouldChangeMinds: ["Compare cyclic test results and fracture evidence for the material and loading in question."],
		misconceptions: ["Surviving one load does not establish a life under repeated loading."],
		editorSummary: "Small cracks can grow under repeated loading below the usual yield stress.",
		population: "Metal test samples and components under repeated loads.",
		scope: "Explain cyclic damage below the stress that causes bulk yielding in a single test.",
		uncertainty: "Fatigue life depends on local stress, material, environment, geometry and loading history.",
		sources: [
			failure("Explains why fatigue cracks can grow under stresses lower than the yield stress measured in a single load test."),
			source("Stress concentration", "Jönköping University Applied Mechanics", "https://mechanics.ju.se/SolidMechanics/StressConcentration.html", "Shows how notches and holes can raise local stress above the surrounding value.")
		]
	}),
	metalEntry({
		slug: "can-metal-keep-changing-shape-under-a-constant-load",
		title: "Can metal keep changing shape under a constant load?",
		bottomLine: "Yes. Some metals slowly accumulate permanent deformation under a steady load, particularly at temperatures high for that alloy. This is called creep. A short test at room temperature can miss an effect that matters over years at a high working temperature.",
		stableCore: ["Creep is time-dependent deformation under load.", "Temperature relative to a metal's melting temperature helps explain why creep matters in different conditions."],
		openQuestions: ["How long does the load last?", "How high is the operating temperature for this particular metal?"],
		whatWouldChangeMinds: ["Compare long-duration strain measurements for the alloy at relevant temperatures and loads."],
		misconceptions: ["A constant load does not imply a constant shape for every material and time scale."],
		editorSummary: "A steady load can produce slow, permanent deformation.",
		population: "Metals exposed to sustained mechanical loads, particularly at elevated temperature.",
		scope: "Separate time-dependent creep from immediate elastic deformation and cyclic fatigue.",
		uncertainty: "Creep rates can vary sharply with temperature, stress and microstructure.",
		sources: [
			mechanics("Defines creep as time-dependent permanent deformation and discusses its temperature sensitivity."),
			failure("Describes creep behavior and distinguishes it from repeated-load fatigue.")
		]
	}),
	metalEntry({
		slug: "why-does-bent-sheet-metal-spring-back-when-the-tool-is-removed",
		title: "Why does bent sheet metal spring back when the tool is removed?",
		bottomLine: "Bending usually causes both permanent and reversible deformation. When the tool releases the sheet, the reversible part recovers but the permanent part remains. A bend can therefore open a little and still keep most of its new shape.",
		stableCore: ["Elastic deformation recovers when the load is removed.", "Permanent deformation does not disappear simply because the tool is removed."],
		openQuestions: ["How tight was the bend compared with the sheet thickness?", "How much of the sheet deformed permanently?"],
		whatWouldChangeMinds: ["Compare the loaded and unloaded bend angles for the same sheet and tool geometry."],
		misconceptions: ["A part that springs back can still have undergone permanent deformation."],
		editorSummary: "Elastic recovery opens a bend while permanent deformation remains.",
		population: "Sheet metal bent in a forming tool.",
		scope: "Explain springback and distinguish the shape during loading from the final shape.",
		uncertainty: "The amount depends on the alloy, sheet thickness, bend geometry and forming conditions.",
		sources: [
			researchSource("Analytical prediction of springback based on residual differential strain during sheet metal bending", "Proceedings of the Institution of Mechanical Engineers, Part C: Journal of Mechanical Engineering Science", 2008, "https://journals.sagepub.com/doi/10.1243/09544062JMES682", "10.1243/09544062JMES682", "Relates springback to elastic recovery and the material and geometric conditions during bending.", "technical_reference", "supports", checkedAt),
			mechanics("Distinguishes elastic recovery on unloading from retained plastic deformation.")
		]
	}),
	metalEntry({
		slug: "does-a-hole-in-a-pulled-metal-sheet-raise-stress-near-its-edge",
		title: "Does a hole in a pulled metal sheet raise stress near its edge?",
		bottomLine: "Yes. A hole changes how the surrounding material carries the pull. The stress can bunch up near parts of the rim and be higher there than far from the hole. The highest stress depends on the hole shape, the sheet and the direction of the load.",
		stableCore: ["Stress need not be uniform in a part that has a hole.", "The local peak is distinct from a load divided by an overall cross-sectional area."],
		openQuestions: ["What direction is the sheet pulled?", "How close are the hole and its edges to other features?"],
		whatWouldChangeMinds: ["Compare a strain map or verified model with the uniform stress estimated far from the hole."],
		misconceptions: ["An average stress for the whole sheet does not describe the stress at every point."],
		editorSummary: "Holes can concentrate stress at particular points along their rims.",
		population: "Sheets with holes loaded in tension.",
		scope: "Explain the local stress concentration without assigning one factor to all geometries.",
		uncertainty: "Hole shape, stiffness direction, thickness, nearby edges and yielding can change the peak.",
		sources: [
			source("Stress and strain concentration at a circular hole in an infinite plate", "NASA Technical Reports Server", "https://ntrs.nasa.gov/citations/19930082747", "Analyzes the difference between the local stress at the hole and the stress far from it."),
			source("Stress concentration", "Jönköping University Applied Mechanics", "https://mechanics.ju.se/SolidMechanics/StressConcentration.html", "Illustrates how hole shape changes the distribution of stress near the rim.")
		]
	}),
	metalEntry({
		slug: "can-smaller-crystal-grains-make-a-metal-stronger",
		title: "Can smaller crystal grains make a metal stronger?",
		bottomLine: "Yes, in many ordinary metals. Boundaries between grains hinder the motion of defects that let the metal change shape. Reducing the grain size can therefore raise the stress needed for permanent deformation. The trend has limits, especially when the grains become extremely small.",
		stableCore: ["A piece of metal often contains many crystals called grains.", "Grain size can change yield strength without a change in overall chemical composition."],
		openQuestions: ["Over what range of grain sizes was the metal tested?", "Did the treatment also change defect density, texture or other features?"],
		whatWouldChangeMinds: ["Compare yield strengths across controlled grain sizes while tracking other microstructural changes."],
		misconceptions: ["A grain-size trend observed in ordinary alloys need not continue to the smallest possible grains."],
		editorSummary: "Grain boundaries can impede the movements that let metal yield.",
		population: "Polycrystalline metals over grain sizes where ordinary grain-boundary strengthening applies.",
		scope: "Describe the established grain-size effect and the limits of extending it.",
		uncertainty: "The size of the effect and the very fine-grain limit depend on the material and its processing.",
		sources: [
			plasticity("Describes the Hall-Petch relationship and differentiates grain-size strengthening from other mechanisms."),
			researchSource("Six decades of the Hall–Petch effect – a survey of grain-size strengthening studies on pure metals", "International Materials Reviews", 2016, "https://dspace.mit.edu/bitstream/handle/1721.1/112642/Six%20decades.pdf", "10.1080/09506608.2016.1191808", "Reviews evidence for the grain-size effect and issues with extrapolating the relationship.", "technical_reference", "supports", checkedAt)
		]
	}),
	metalEntry({
		slug: "does-a-magnet-sticking-to-a-metal-rule-out-stainless-steel",
		title: "Does a magnet sticking to a metal rule out stainless steel?",
		bottomLine: "No. Some common stainless steels are magnetic, including ferritic grades. Many austenitic grades show little attraction in the annealed condition, but forming them can make some areas magnetic. A magnet alone cannot identify the stainless grade or tell you how well it resists corrosion.",
		stableCore: ["Stainless steel includes several families with different crystal structures.", "Cold work can change the magnetic response of some austenitic stainless steels."],
		openQuestions: ["Is the attraction uniform or strongest near formed areas?", "Is there a grade label or documented composition?"],
		whatWouldChangeMinds: ["Compare the magnetic observation with verified grade information and, if needed, material analysis."],
		misconceptions: ["A strong attraction to a magnet is compatible with several types of stainless steel."],
		editorSummary: "Stainless grades differ in magnetism, and processing can change it.",
		population: "Common ferritic, duplex, martensitic and austenitic stainless steels.",
		scope: "Explain limits of using magnetic attraction to identify stainless steel.",
		uncertainty: "The observed response also depends on the magnet, shape and history of the part.",
		sources: [
			source("Categories, grades and product forms", "worldstainless", "https://worldstainless.org/about-stainless/what-are-stainless-steels/categories-grades-and-product-forms/", "Describes stainless families and differences in their microstructure."),
			source("Erection and Installation of Stainless Steel Components", "Euro Inox / worldstainless", "https://www.worldstainless.org/Files/issf/non-image-files/PDF/Euro_Inox/ErectionInstallation_EN.pdf", "Describes magnetic attraction in ferritic and duplex grades and after cold work in some austenitic grades.")
		]
	}),
	metalEntry({
		slug: "can-the-same-steel-become-more-brittle-in-the-cold",
		title: "Can the same steel become more brittle in the cold?",
		bottomLine: "Yes. Some steels that deform before breaking at warmer temperatures can fracture with much less deformation in the cold. This shift is called a ductile-to-brittle transition. Different steels have different transition ranges, and some show no sharp transition in ordinary use.",
		stableCore: ["Fracture behavior can change with temperature even when the steel's composition stays the same.", "A notched impact test can show a change in absorbed energy across temperatures."],
		openQuestions: ["Which steel grade and treatment were used?", "How fast was it loaded, and was there a notch or crack?"],
		whatWouldChangeMinds: ["Compare impact or fracture measurements over a range of temperatures with the same material and test conditions."],
		misconceptions: ["There is no single temperature at which all steels become brittle."],
		editorSummary: "Some steels absorb far less energy before fracture at lower temperatures.",
		population: "Steel grades with temperature-dependent fracture behavior.",
		scope: "Explain a ductile-to-brittle transition without assigning a universal temperature.",
		uncertainty: "The measured range depends on grade, treatment, specimen shape, test and loading rate.",
		sources: [
			mechanics("Describes ductile-to-brittle transition and its dependence on temperature and material."),
			failure("Discusses the difference between ductile and brittle fracture behavior and its testing.")
		]
	}),
	metalEntry({
		slug: "why-can-a-stretched-metal-test-bar-get-thinner-in-one-spot",
		title: "Why can a stretched metal test bar get thinner in one spot?",
		bottomLine: "As a ductile bar stretches, it gets thinner. At first, the metal can harden enough during stretching to spread the deformation. Later, a thinner region can shrink faster than it hardens. More and more stretching then occurs at that spot, forming a neck.",
		stableCore: ["Necking is concentrated permanent deformation during a tensile test.", "The ability of a section to carry load depends on both its material strength and its remaining area."],
		openQuestions: ["At what extension does thinning stop being uniform?", "Did the sample have any initial variation in thickness?"],
		whatWouldChangeMinds: ["Compare local measurements of width and extension with the changing tensile force."],
		misconceptions: ["Reaching the highest force in a tensile test is not necessarily the same instant as breaking."],
		editorSummary: "Once thinning wins over hardening, stretch concentrates in a neck.",
		population: "Ductile metal specimens pulled in a standard uniaxial tensile test.",
		scope: "Explain the transition from distributed stretching to local necking.",
		uncertainty: "Some metals break before a large neck forms; rate, material and shape affect the response.",
		sources: [
			plasticity("Explains the onset of localized thinning and its relation to strain hardening."),
			mechanics("Relates plastic deformation and ductility to what is seen in tensile tests.")
		]
	})
];
