import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:00:00.000Z";
const topicSlug = "energy-and-infrastructure";

export const hydropowerClaims = [
	reviewedEntry({
		topicSlug,
		slug: "what-determines-how-much-power-a-hydropower-turbine-can-produce",
		title: "What determines how much power a hydropower turbine can produce?",
		bottomLine: "Two things matter: how much water passes through the turbine each second and how far that water drops. A large flow with a small drop can produce as much power as a smaller flow with a larger drop, if the equipment converts the energy equally well.",
		stableCore: [
			"The drop available to drive the turbine is called head. A greater head gives each unit of water more energy to deliver.",
			"The electrical output also depends on turbine and generator efficiency. Neither river size nor dam height alone determines output."
		],
		openQuestions: [
			"How much water can the turbine use at the available head?",
			"How does efficiency change as flow rises or falls?"
		],
		whatWouldChangeMinds: ["Compare measured flow, head and electricity output across operating conditions."],
		misconceptions: ["Water flowing past a plant does not generate electricity unless the plant can use it."],
		editorSummary: "Hydropower output depends on both usable water flow and head, as well as conversion efficiency.",
		population: "Conventional power plants using water driven by a difference in height.",
		scope: "Explain the physical contributors to turbine power.",
		excludedEvidence: ["Exclude devices that use the speed of an open current without an imposed head."],
		uncertainty: "Actual output varies with operating conditions and equipment limits.",
		searchDatabases: ["Energy agency and hydropower technical references"],
		sources: [
			researchSource("How Hydropower Works", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/water/how-hydropower-works", "", "Identifies flow and head as the two factors determining the available water energy.", "technical_reference", "supports", checkedAt),
			researchSource("Hydropower Primer", "Federal Energy Regulatory Commission", undefined, "https://www.ferc.gov/sites/default/files/2020-05/hydropower-primer.pdf", "", "Explains hydraulic head and how higher head can make up for lower flow.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-pumped-storage-hydropower-produce-more-energy-than-it-uses",
		title: "Does pumped-storage hydropower produce more energy than it uses?",
		bottomLine: "No. It uses electricity to pump water uphill. The water later runs downhill through a turbine to generate electricity, but losses mean it returns less energy than pumping used. Its value is being able to release the energy later.",
		stableCore: [
			"Pumping raises the water's gravitational potential energy. Letting it descend converts some of that energy back into electricity.",
			"Round-trip efficiency compares energy returned with energy used to charge the system over a comparable cycle."
		],
		openQuestions: [
			"How does efficiency vary with water levels and the way the equipment is operated?",
			"When is shifting electricity to a later time useful for the grid?"
		],
		whatWouldChangeMinds: ["Measure electricity used for pumping and returned by generation over a cycle with comparable starting and ending water levels."],
		misconceptions: ["A plant can generate electricity for several hours while still using more energy than it returns over a complete cycle."],
		editorSummary: "Pumped storage changes when electricity is available; it does not create net energy from pumped water.",
		population: "Pumped-storage hydropower systems.",
		scope: "Explain charging, generation and energy losses over a complete cycle.",
		excludedEvidence: ["Exclude electricity attributable to natural inflow in a mixed-use project."],
		uncertainty: "Efficiency varies by plant and operating conditions.",
		searchDatabases: ["Energy agency and hydropower technical references"],
		sources: [
			researchSource("Pumped Storage Hydropower", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/water/pumped-storage-hydropower", "", "Explains the use of two reservoirs to store and later return energy.", "technical_reference", "supports", checkedAt),
			researchSource("Utility-scale batteries and pumped storage return about 80% of the electricity they store", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/todayinenergy/detail.php?id=46756", "", "Defines round-trip efficiency and illustrates it with measured generation and consumption.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-run-of-river-hydropower-save-water-for-later",
		title: "Can run-of-river hydropower save water for later?",
		bottomLine: "Only to a limited extent. A run-of-river plant generally uses water as it arrives, so its output follows available river flow more closely than output from a plant with a large reservoir.",
		stableCore: [
			"Some run-of-river projects divert part of a river through a channel or pipe to take advantage of a natural drop.",
			"A plant with a large reservoir has more flexibility to store incoming water and release it later, though its options are still limited by reservoir levels and other demands on the water."
		],
		openQuestions: [
			"How much storage is actually available at a given plant?",
			"How does generation change between wet and dry seasons?"
		],
		whatWouldChangeMinds: ["Compare plant output, river flow and usable storage over several seasons."],
		misconceptions: ["Run-of-river does not necessarily mean there is no dam or that no water is diverted."],
		editorSummary: "Limited storage makes run-of-river generation depend more closely on river flow.",
		population: "Run-of-river hydroelectric facilities compared with plants that have substantial storage.",
		scope: "Distinguish the timing flexibility of the two approaches.",
		excludedEvidence: ["Exclude judging the environmental impact or design of individual projects."],
		uncertainty: "Short-term flexibility varies by project, and operating limits can constrain any plant.",
		searchDatabases: ["Energy agency and hydropower technical references"],
		sources: [
			researchSource("Types of Hydropower Plants", "U.S. Department of Energy", undefined, "https://www.energy.gov/cmei/water/types-hydropower-plants", "", "Describes diversion facilities and contrasts them with impoundment plants.", "technical_reference", "supports", checkedAt),
			researchSource("Hydropower Primer", "Federal Energy Regulatory Commission", undefined, "https://www.ferc.gov/sites/default/files/2020-05/hydropower-primer.pdf", "", "Distinguishes run-of-river operations with limited storage from peaking operations that use stored water.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
