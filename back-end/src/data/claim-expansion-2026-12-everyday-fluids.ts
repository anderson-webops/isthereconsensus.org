import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:00:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function fluidEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		searchDatabases: ["Fluid mechanics and chemistry textbooks, educational demonstrations and supporting experiments"],
		excludedEvidence: ["Exclude application-specific performance claims without matching fluid, surface and flow conditions."]
	}, checkedAt);
}

export const everydayFluidsClaims = [
	fluidEntry({
		slug: "why-does-water-bead-up-on-a-waxed-car",
		title: "Why does water bead up on a waxed car?",
		bottomLine: "Water spreads less readily on wax than on many clean, unwaxed surfaces. On wax, the edge of a water drop meets the surface at a steeper angle, so the drop holds a rounded shape instead of spreading into a thin layer.",
		stableCore: ["Beading reflects how a particular liquid wets a surface.", "The angle at the rim of a drop measures wetting."],
		openQuestions: ["How clean is the surface?", "Is the wax coating intact and even?"],
		whatWouldChangeMinds: ["Compare equal-sized drops on clean coated and uncoated samples."],
		misconceptions: ["Water beading does not mean the wax changed the water's bulk properties."],
		editorSummary: "Beading reflects how a particular liquid wets a surface.",
		population: "Water drops on waxed and unwaxed surfaces.",
		scope: "Wetting and contact angle on a coated surface.",
		uncertainty: "Dirt, texture and coating wear can change the measured angle.",
		sources: [
			reference("Cohesion and Adhesion in Liquids: Surface Tension and Capillary Action", "OpenStax", "https://openstax.org/books/college-physics/pages/11-8-cohesion-and-adhesion-in-liquids-surface-tension-and-capillary-action", "Explains contact angles, surface tension forces and the direction and height of capillary rise."),
			reference("Interfacial Phenomena: Lecture Notes", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-357-interfacial-phenomena-fall-2010/04759cfc15c79928ca9f72a18b3864dd_MIT18_357F10_lec_all.pdf", "Develops the physics of wetting, curved interfaces, capillary pressures and surfactant effects.")
		]
	}),
	fluidEntry({
		slug: "how-can-a-steel-paper-clip-stay-on-top-of-water",
		title: "How can a steel paper clip stay on top of water?",
		bottomLine: "A gently placed clip can bend the surface without sinking through it. Surface tension pulls along that bent surface and has an upward component that can help support the clip. If the clip goes fully underwater, it loses that support and normally sinks.",
		stableCore: ["Surface tension acts along the water surface.", "The weight can be supported by surface tension together with the pressure force from displaced water."],
		openQuestions: ["Was the clip placed gently enough to avoid breaking the surface?", "Was soap or another contaminant present?"],
		whatWouldChangeMinds: ["Compare the same clip at a clean water surface and fully submerged."],
		misconceptions: ["A clip on the surface does not show that steel is less dense than water."],
		editorSummary: "Surface tension acts along the water surface.",
		population: "Small metal objects placed on water.",
		scope: "Support at the air-water interface.",
		uncertainty: "The clip's shape, mass and wetting affect whether it stays on the surface.",
		sources: [
			reference("Surface Tension and Water", "U.S. Geological Survey", "https://www.usgs.gov/water-science-school/science/surface-tension-and-water", "Describes water surface tension and demonstrates its support of a steel paper clip."),
			reference("Cohesion and Adhesion in Liquids: Surface Tension and Capillary Action", "OpenStax", "https://openstax.org/books/college-physics/pages/11-8-cohesion-and-adhesion-in-liquids-surface-tension-and-capillary-action", "Explains contact angles, surface tension forces and the direction and height of capillary rise.")
		]
	}),
	fluidEntry({
		slug: "why-does-water-rise-higher-in-a-narrow-glass-tube",
		title: "Why does water rise higher in a narrow glass tube?",
		bottomLine: "Water that wets a glass tube climbs along its wall. In a narrower tube, the rim pulling upward is larger relative to the area of the water column it has to lift. For tubes of the same material under the same conditions, halving the radius doubles the ideal final rise.",
		stableCore: ["Capillary rise balances the pull at the rim against the weight of the raised water.", "The final height in an ideal round wetting tube is inversely proportional to radius."],
		openQuestions: ["Do both tubes have the same surface finish?", "Has the liquid reached a steady height?"],
		whatWouldChangeMinds: ["Measure the final rise in tubes of known radius using the same liquid and wall material."],
		misconceptions: ["Rising higher does not establish that water rises faster."],
		editorSummary: "Capillary rise balances the pull at the rim against the weight of the raised water.",
		population: "Water in clean, narrow round glass tubes.",
		scope: "Equilibrium rise rather than speed of uptake.",
		uncertainty: "A changing contact angle or uneven tube can alter the height.",
		sources: [
			reference("Capillary Action and Water", "U.S. Geological Survey", "https://www.usgs.gov/water-science-school/science/capillary-action-and-water", "Shows narrower tubes giving higher rise and explains water uptake in paper."),
			reference("Cohesion and Adhesion in Liquids: Surface Tension and Capillary Action", "OpenStax", "https://openstax.org/books/college-physics/pages/11-8-cohesion-and-adhesion-in-liquids-surface-tension-and-capillary-action", "Explains contact angles, surface tension forces and the direction and height of capillary rise.")
		]
	}),
	fluidEntry({
		slug: "can-capillary-action-lower-a-liquid-level",
		title: "Can capillary action lower a liquid level?",
		bottomLine: "Yes. In a tube the liquid poorly wets, its surface can curve downward at the wall instead of climbing it. When the contact angle measured through the liquid exceeds 90 degrees, the level in a narrow tube sits below the level in the outside reservoir.",
		stableCore: ["Capillary action can raise or lower a liquid surface.", "The contact angle of the liquid and solid sets the direction in a clean ideal tube."],
		openQuestions: ["What materials meet at the rim?", "Is the surface clean enough for the relevant contact angle to apply?"],
		whatWouldChangeMinds: ["Measure the contact angle and compare the level inside and outside a narrow tube."],
		misconceptions: ["High surface tension alone does not guarantee a capillary rise."],
		editorSummary: "Capillary action can raise or lower a liquid surface.",
		population: "Liquid in a round tube open to a reservoir.",
		scope: "Direction of the equilibrium capillary height.",
		uncertainty: "Roughness and contamination can change wetting and the size of the depression.",
		sources: [
			reference("Cohesion and Adhesion in Liquids: Surface Tension and Capillary Action", "OpenStax", "https://openstax.org/books/college-physics/pages/11-8-cohesion-and-adhesion-in-liquids-surface-tension-and-capillary-action", "Explains contact angles, surface tension forces and the direction and height of capillary rise."),
			reference("Interfacial Phenomena: Lecture Notes", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-357-interfacial-phenomena-fall-2010/04759cfc15c79928ca9f72a18b3864dd_MIT18_357F10_lec_all.pdf", "Develops the physics of wetting, curved interfaces, capillary pressures and surfactant effects.")
		]
	}),
	fluidEntry({
		slug: "why-can-water-climb-a-paper-towel",
		title: "Why can water climb a paper towel?",
		bottomLine: "Water wets the towel's fibers and moves along the tiny spaces between them. Surface tension can draw it up those paths against gravity, much as it draws water up a narrow tube. A towel has a network of irregular pores, so it wets over a region rather than along one smooth line.",
		stableCore: ["A wettable pore network can draw in liquid without a pump.", "The size and connections of the pores affect how the wetting front spreads."],
		openQuestions: ["Are the fibers treated to resist water?", "Is evaporation affecting the visible wetting front?"],
		whatWouldChangeMinds: ["Observe how far water travels from the immersed edge under comparable conditions."],
		misconceptions: ["The towel does not need a solid channel that looks like a drinking straw."],
		editorSummary: "A wettable pore network can draw in liquid without a pump.",
		population: "Water uptake in absorbent paper.",
		scope: "Capillary wicking through a fibrous material.",
		uncertainty: "Pore structure, competing evaporation and contact quality affect uptake.",
		sources: [
			reference("Capillary Action and Water", "U.S. Geological Survey", "https://www.usgs.gov/water-science-school/science/capillary-action-and-water", "Shows narrower tubes giving higher rise and explains water uptake in paper."),
			reference("Properties of Liquids", "OpenStax", "https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids", "Explains liquid viscosity, surface tension and wetting, including temperature dependence.")
		]
	}),
	fluidEntry({
		slug: "why-do-small-water-drops-look-rounder-than-large-puddles",
		title: "Why do small water drops look rounder than large puddles?",
		bottomLine: "Surface tension favors a small surface area, so a tiny drop on a nonabsorbent surface can look like part of a sphere. In a larger drop, the weight matters more and the drop flattens into a puddle. The angle where it meets the surface still depends on the coating or material.",
		stableCore: ["Gravity distorts large drops more strongly relative to surface tension.", "Drop size and wetting both affect the outline."],
		openQuestions: ["Are the drops on the same level surface?", "Do they have the same composition?"],
		whatWouldChangeMinds: ["Compare side profiles across drop volumes while holding the surface fixed."],
		misconceptions: ["Large puddles still have surface tension."],
		editorSummary: "Gravity distorts large drops more strongly relative to surface tension.",
		population: "Resting water drops on level, nonabsorbent surfaces.",
		scope: "How size shifts the balance between gravity and surface tension.",
		uncertainty: "Even small drops can spread far on a strongly wetting surface.",
		sources: [
			reference("Interfacial Phenomena: Lecture Notes", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-357-interfacial-phenomena-fall-2010/04759cfc15c79928ca9f72a18b3864dd_MIT18_357F10_lec_all.pdf", "Develops the physics of wetting, curved interfaces, capillary pressures and surfactant effects."),
			reference("Cohesion and Adhesion in Liquids: Surface Tension and Capillary Action", "OpenStax", "https://openstax.org/books/college-physics/pages/11-8-cohesion-and-adhesion-in-liquids-surface-tension-and-capillary-action", "Explains contact angles, surface tension forces and the direction and height of capillary rise.")
		]
	}),
	fluidEntry({
		slug: "is-the-air-pressure-higher-inside-a-smaller-soap-bubble",
		title: "Is the air pressure higher inside a smaller soap bubble?",
		bottomLine: "Yes, if the bubbles are nearly spherical and their films have the same surface tension. The tighter curve of a smaller bubble requires a larger pressure difference across the film. A soap film has two surfaces, one facing the air inside and one facing the air outside.",
		stableCore: ["Pressure difference increases with curvature at fixed surface tension.", "Both interfaces of a soap film contribute."],
		openQuestions: ["Are both bubbles surrounded by the same air pressure?", "Are the films similar enough to have comparable surface tension?"],
		whatWouldChangeMinds: ["Compare pressure difference at several radii for the same solution."],
		misconceptions: ["A smaller bubble can have higher pressure even though it holds less air."],
		editorSummary: "Pressure difference increases with curvature at fixed surface tension.",
		population: "Nearly spherical soap bubbles in ordinary air.",
		scope: "Curvature and pressure difference across a soap film.",
		uncertainty: "Film composition and shape can change over a bubble's lifetime.",
		sources: [
			reference("Interfacial Phenomena: Lecture Notes", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-357-interfacial-phenomena-fall-2010/04759cfc15c79928ca9f72a18b3864dd_MIT18_357F10_lec_all.pdf", "Develops the physics of wetting, curved interfaces, capillary pressures and surfactant effects."),
			reference("Soap Bubbles", "Exploratorium", "https://annex.exploratorium.edu/ronh/bubbles/bubbles.html", "Introduces the shape and mechanics of a bubble with a thin liquid film.")
		]
	}),
	fluidEntry({
		slug: "why-does-pepper-move-away-when-soap-touches-water",
		title: "Why does pepper move away when soap touches water?",
		bottomLine: "Soap lowers surface tension near the point where it touches. The rest of the surface initially has higher tension and pulls the surface liquid away from that spot. Pepper moves with the surface, making the flow visible.",
		stableCore: ["A difference in surface tension drives flow along the surface.", "Floating particles trace that flow."],
		openQuestions: ["Does the water already contain detergent?", "Is the observed motion stronger than the disturbance from touching the water?"],
		whatWouldChangeMinds: ["Compare touching with plain water and touching with detergent at the same spot."],
		misconceptions: ["The visible motion does not require soap to repel pepper grains directly."],
		editorSummary: "A difference in surface tension drives flow along the surface.",
		population: "Floating particles on water with a local addition of detergent.",
		scope: "Surface-tension-driven flow in a simple demonstration.",
		uncertainty: "The effect fades as detergent spreads, and contamination can make it hard to see.",
		sources: [
			reference("Easy Demonstration of the Marangoni Effect by Prolonged and Directional Motion", "Journal of Chemical Education", "https://doi.org/10.1021/ed400316a", "Describes how soap creates surface flows and discusses the pepper demonstration."),
			reference("Surface Tension and Water", "U.S. Geological Survey", "https://www.usgs.gov/water-science-school/science/surface-tension-and-water", "Describes water surface tension and demonstrates its support of a steel paper clip.")
		]
	}),
	fluidEntry({
		slug: "why-do-soap-bubbles-last-longer-than-pure-water-bubbles",
		title: "Why do soap bubbles last longer than pure-water bubbles?",
		bottomLine: "A thin pure-water film drains and breaks quickly. Soap molecules collect at both surfaces of the film. They lower its surface tension and can help resist local thinning: stretching one patch makes its surface tension rise relative to nearby patches, pulling liquid back toward it.",
		stableCore: ["A bubble's lifetime depends on how long its thin film stays intact.", "Surfactants can help a film resist uneven stretching and thinning."],
		openQuestions: ["How quickly does evaporation thin the film?", "Do film additives or humidity differ between tests?"],
		whatWouldChangeMinds: ["Compare lifetimes from the same blowing setup at the same humidity."],
		misconceptions: ["Lower surface tension alone does not fully explain how long a film survives."],
		editorSummary: "A bubble's lifetime depends on how long its thin film stays intact.",
		population: "Thin water films with and without ordinary soap.",
		scope: "Film stability rather than bubble color.",
		uncertainty: "Air currents, drainage, evaporation and formulation all matter.",
		sources: [
			reference("Soap", "Exploratorium", "https://annex.exploratorium.edu/ronh/bubbles/soap.html", "Explains how soap changes the lifetime and stability of water films."),
			reference("Interfacial Phenomena: Lecture Notes", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-357-interfacial-phenomena-fall-2010/04759cfc15c79928ca9f72a18b3864dd_MIT18_357F10_lec_all.pdf", "Develops the physics of wetting, curved interfaces, capillary pressures and surfactant effects.")
		]
	}),
	fluidEntry({
		slug: "how-does-dish-detergent-help-water-remove-grease",
		title: "How does dish detergent help water remove grease?",
		bottomLine: "Detergent contains molecules with one end that interacts well with water and another that interacts well with oil. At the boundary between grease and water, these molecules make it easier to break the grease into small droplets that water can carry away.",
		stableCore: ["Surfactants collect where oil meets water.", "Loosened grease can leave with the washing water in dispersed droplets."],
		openQuestions: ["Is the grease still liquid at the wash temperature?", "How much agitation or rinsing is used?"],
		whatWouldChangeMinds: ["Compare leftover grease with and without detergent at the same temperature and agitation."],
		misconceptions: ["Removing grease does not require chemically destroying the oil."],
		editorSummary: "Surfactants collect where oil meets water.",
		population: "Everyday washing of greasy dishes.",
		scope: "How surfactants help disperse grease for rinsing.",
		uncertainty: "Grease type, water hardness and detergent formulation can affect cleaning.",
		sources: [
			reference("Celebrating Chemistry: Surfactants", "American Chemical Society", "https://www.acs.org/content/dam/acsorg/education/outreach/celebrating-chemistry/2014-cced-celebrating-chemistry-english.pdf#page=9", "Explains how detergent molecules surround oil and help wash it away."),
			reference("Interfacial Phenomena: Lecture Notes", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-357-interfacial-phenomena-fall-2010/04759cfc15c79928ca9f72a18b3864dd_MIT18_357F10_lec_all.pdf", "Develops the physics of wetting, curved interfaces, capillary pressures and surfactant effects.")
		]
	}),
	fluidEntry({
		slug: "why-does-warm-syrup-usually-pour-more-easily",
		title: "Why does warm syrup usually pour more easily?",
		bottomLine: "For the same syrup, warming generally lowers its viscosity, its resistance to flow. That lets it move faster under the same push or tilt. If heating also removes water, the syrup can become more concentrated, so that is a different comparison.",
		stableCore: ["Temperature affects the viscosity of many liquids.", "Composition should be held constant when comparing flow at two temperatures."],
		openQuestions: ["Was water lost while warming the syrup?", "Were both samples poured from containers with the same opening?"],
		whatWouldChangeMinds: ["Time equal amounts flowing through the same opening at two measured temperatures."],
		misconceptions: ["A faster pour does not show that the syrup changed into a different substance."],
		editorSummary: "Temperature affects the viscosity of many liquids.",
		population: "Syrups warmed without changing composition.",
		scope: "Temperature effect on resistance to liquid flow.",
		uncertainty: "Crystal formation and substantial evaporation can change the result.",
		sources: [
			reference("Properties of Liquids", "OpenStax", "https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids", "Explains liquid viscosity, surface tension and wetting, including temperature dependence."),
			reference("Viscosity and Laminar Flow; Poiseuille’s Law", "OpenStax", "https://openstax.org/books/college-physics-2e/pages/12-4-viscosity-and-laminar-flow-poiseuilles-law", "Derives the dependence of laminar tube flow on radius, pressure drop and viscosity.")
		]
	}),
	fluidEntry({
		slug: "does-doubling-a-pipes-diameter-double-the-flow",
		title: "Does doubling a pipe’s diameter double the flow?",
		bottomLine: "There is no fixed doubling rule. For steady laminar flow through a straight round tube, doubling the diameter gives 16 times the flow if the pressure drop, length and fluid viscosity stay the same. That result can fail when flow becomes turbulent or other parts of the system limit it.",
		stableCore: ["Laminar tube flow scales with the fourth power of radius at a fixed pressure drop.", "Changing the diameter can change the flow regime and invalidate that model."],
		openQuestions: ["Is the pressure drop across the tube actually held fixed?", "Is flow laminar in both tubes?"],
		whatWouldChangeMinds: ["Measure flow and pressure drop at both diameters and confirm the flow regime."],
		misconceptions: ["Cross-sectional area alone does not set flow at a given pressure difference."],
		editorSummary: "Laminar tube flow scales with the fourth power of radius at a fixed pressure drop.",
		population: "Steady flow of a constant-viscosity liquid in a round tube.",
		scope: "Poiseuille scaling under its assumptions.",
		uncertainty: "Fittings, entrance effects, turbulence and a changing pump output can matter.",
		sources: [
			reference("Viscosity and Laminar Flow; Poiseuille’s Law", "OpenStax", "https://openstax.org/books/college-physics-2e/pages/12-4-viscosity-and-laminar-flow-poiseuilles-law", "Derives the dependence of laminar tube flow on radius, pressure drop and viscosity."),
			reference("Fluid Dynamics", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/14-5-fluid-dynamics", "Distinguishes fluid flow assumptions and relates flow rate to cross-sectional area and speed.")
		]
	}),
	fluidEntry({
		slug: "why-is-cornstarch-and-water-hard-to-stir-quickly",
		title: "Why is cornstarch and water hard to stir quickly?",
		bottomLine: "A concentrated cornstarch suspension may flow when you move slowly and resist when you move it quickly. Under enough stress, interactions between crowded particles can make it much harder for them to slide past one another. It can flow again once the stress is removed.",
		stableCore: ["Particles are suspended rather than dissolved.", "A concentrated suspension can thicken under shear and can temporarily jam under some conditions."],
		openQuestions: ["How concentrated is the mixture?", "Is the resistance from a sustained shear or a brief impact?"],
		whatWouldChangeMinds: ["Compare the force needed to move slowly and quickly through the same suspension."],
		misconceptions: ["Temporary stiffness does not establish a permanent change into a solid."],
		editorSummary: "Particles are suspended rather than dissolved.",
		population: "Concentrated cornstarch in water.",
		scope: "Rate-dependent resistance of an ordinary suspension.",
		uncertainty: "Concentration and the way motion is applied affect the response.",
		sources: [
			reference("Safer and Greener Polymer Demonstrations for STEM Outreach", "ACS Polymers Au", "https://doi.org/10.1021/acspolymersau.1c00019", "Describes cornstarch in water as a familiar shear-thickening suspension."),
			reference("Ultrasonic Studies of Jamming Transitions", "American Chemical Society Petroleum Research Fund", "https://acswebcontent.acs.org/prfar/2013/Paper12285.html", "Describes measured flow and interfacial differences for concentrated starch suspensions.")
		]
	})
];
