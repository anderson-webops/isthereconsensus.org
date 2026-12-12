import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:18:00.000Z";
const topicSlug = "earth-and-geoscience";

export const rockClaims = [
	reviewedEntry({
		topicSlug,
		slug: "how-do-stalactites-grow-from-cave-ceilings",
		title: "How do stalactites grow from cave ceilings?",
		bottomLine: "In many limestone caves, water drips from the ceiling carrying dissolved material from the rock above. When the droplet loses carbon dioxide to the cave air, some of that material can form solid calcite. Over many drips, the deposit grows downward.",
		stableCore: [
			"Water that picks up carbon dioxide as it moves through soil can dissolve calcium carbonate from limestone. In the cave, losing carbon dioxide can reverse part of that process and leave a mineral deposit.",
			"A thin ring of calcite can build around a hanging droplet, with later droplets extending a hollow tube called a soda straw. Water flowing down the outside can make the deposit thicker, and drops reaching the floor can build a stalagmite."
		],
		openQuestions: [
			"How does drip frequency affect the shape and growth of a particular formation?",
			"How much does seasonal ventilation change the amount of carbon dioxide that escapes from each drip?"
		],
		whatWouldChangeMinds: ["Measurements of the cave air, drip chemistry and calcite deposition across wet and dry seasons."],
		misconceptions: ["A calcite stalactite can look like an icicle, but it grows by adding minerals rather than by freezing water."],
		editorSummary: "Dripping water can dissolve carbonate above the cave and deposit it again at the ceiling.",
		population: "Calcite dripstone in limestone caves and related carbonate cave settings.",
		scope: "Explain the transfer of dissolved material into solid deposits at a cave ceiling.",
		excludedEvidence: ["Exclude formations made of ice or minerals that form mainly by other processes."],
		uncertainty: "Drip chemistry, airflow and water supply vary, so the process does not imply a single growth rate.",
		searchDatabases: ["Geological survey, park and publisher references"],
		sources: [
			researchSource(
				"Speleothems",
				"U.S. National Park Service",
				undefined,
				"https://www.nps.gov/subjects/caves/speleothems.htm",
				"",
				"The reference distinguishes ceiling deposits from floor deposits and describes how a soda straw grows from successive drops.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Cave Geology in Depth",
				"U.S. National Park Service",
				undefined,
				"https://www.nps.gov/grba/planyourvisit/cave-geology-in-depth.htm",
				"",
				"The park's geology guide explains how carbon dioxide helps dissolve limestone above the cave and how its loss helps calcite form inside the cave.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-pumice-float-when-most-rocks-sink",
		title: "Why can pumice float when most rocks sink?",
		bottomLine: "Pumice is full of holes left by gas bubbles in volcanic material. If enough of those holes still contain gas, the entire piece can be less dense than water even though its solid parts are denser. Some pieces eventually sink as they take on more water.",
		stableCore: [
			"As volcanic material solidifies, it can preserve a foam-like structure. What matters for flotation is the density of the whole piece, including the space occupied by gas.",
			"Experiments found that water can enter connected pores and trap gas in isolated pockets. Gas can then slowly leave through the water. The piece loses buoyancy as water replaces trapped gas."
		],
		openQuestions: [
			"How much do pore shape and connectivity change float time for two pieces of the same size?",
			"What fraction of pumice from a particular underwater eruption remains afloat long enough to spread far?"
		],
		whatWouldChangeMinds: ["Time series that track water uptake, gas retention and whether individual pieces float."],
		misconceptions: ["A piece can float without having completely sealed pores; water can trap gas inside connected pores."],
		editorSummary: "Gas-filled pores lower the average density of a piece of pumice, even though the volcanic glass itself is dense.",
		population: "Pumice fragments with gas-filled pores exposed to water.",
		scope: "Explain flotation and eventual sinking in terms of whole-piece density and gas retention.",
		excludedEvidence: ["Exclude claims that all pumice floats or that all pieces remain afloat for a fixed time."],
		uncertainty: "Pore structure, size and how much gas remains affect the result.",
		searchDatabases: [
			"Geological survey, park and publisher references",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"Pumice",
				"U.S. Geological Survey",
				undefined,
				"https://volcano.wr.usgs.gov/vsc/glossary/pumice.html",
				"",
				"The glossary describes how gas leaves a porous structure in solidified volcanic material and why some pumice floats.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Trapped bubbles keep pumice afloat and gas diffusion makes pumice sink",
				"Earth and Planetary Science Letters",
				2017,
				"https://doi.org/10.1016/j.epsl.2016.11.055",
				"10.1016/j.epsl.2016.11.055",
				"Experiments imaged gas trapped in partially water-filled pumice and tested how slow gas loss affects flotation time.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-obsidian-glassy-instead-of-full-of-crystals",
		title: "Why is obsidian glassy instead of full of crystals?",
		bottomLine: "Obsidian forms when lava becomes solid before most atoms can arrange themselves into crystals. Cooling can leave them in a more disordered glass. The lava's composition and how easily it flows also affect how much time crystals have to grow.",
		stableCore: [
			"Obsidian usually forms from silica-rich lava. Such lava is relatively viscous, so the atoms and molecules move slowly as it cools and crystals can have difficulty forming and growing.",
			"Different melts can produce different amounts of glass at similar cooling rates. Obsidian can also preserve a few crystals that grew before the glass formed, so a small crystal does not rule it out."
		],
		openQuestions: [
			"How can crystals left in an obsidian flow help reconstruct its cooling history?",
			"How strongly did dissolved water affect crystal growth in a particular flow?"
		],
		whatWouldChangeMinds: ["Field textures and laboratory cooling experiments that compare melts of known composition."],
		misconceptions: ["Glass describes the largely disordered solid structure; it does not mean that obsidian is made from manufactured glass."],
		editorSummary: "Obsidian retains a glassy structure when the lava solidifies before extensive crystal growth.",
		population: "Volcanic glass formed by natural cooling of lava, especially silica-rich obsidian.",
		scope: "Explain why cooling and melt properties can limit crystallization.",
		excludedEvidence: ["Exclude glass created by lightning, impacts or manufacturing when explaining obsidian."],
		uncertainty: "One piece of glass does not establish an exact cooling rate without knowing more about its original melt.",
		searchDatabases: [
			"Geological survey, park and publisher references",
			"Crossref publication and update records"
		],
		sources: [
			researchSource(
				"Obsidian",
				"U.S. Geological Survey",
				undefined,
				"https://volcanoes.usgs.gov/vsc/glossary/obsidian.html",
				"",
				"The volcano glossary identifies obsidian as dense volcanic glass, commonly formed from rhyolitic lava.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Volcanic glasses, their origins and alteration processes",
				"Journal of Non-Crystalline Solids",
				1984,
				"https://doi.org/10.1016/0022-3093(84)90144-3",
				"10.1016/0022-3093(84)90144-3",
				"The paper explains how composition affects the ability of different volcanic melts to form glass rather than crystals.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-limestone-have-to-melt-to-become-marble",
		title: "Does limestone have to melt to become marble?",
		bottomLine: "No. Geological marble can form when limestone or dolostone is heated and its mineral grains recrystallize while the rock stays solid. The new grains often interlock, changing the texture even when much of the original mineral composition remains.",
		stableCore: [
			"Limestone commonly contains shells or other sedimentary textures. As calcite grains grow and rearrange during metamorphism, those features can become harder to recognize or disappear.",
			"Marble consists mainly of recrystallized calcite, dolomite or both. It can form during widespread heating and deformation or when a nearby body of hot magma heats the surrounding carbonate rock without melting it."
		],
		openQuestions: [
			"How much of the original bedding or fossil texture can survive in a particular marble?",
			"Which minerals in a sample reflect its original composition rather than changes during metamorphism?"
		],
		whatWouldChangeMinds: ["Mineral and texture measurements across a transition from original carbonate rock into marble."],
		misconceptions: ["A stone sold as marble for decoration is not necessarily marble under the geological definition."],
		editorSummary: "Marble forms through the growth and rearrangement of crystals in solid carbonate rock.",
		population: "Carbonate rocks transformed into geological marble.",
		scope: "Distinguish solid-state recrystallization from melting and cooling.",
		excludedEvidence: ["Exclude commercial stone labels as proof of geological origin."],
		uncertainty: "Grain size, color and surviving sedimentary features vary with the original rock and the conditions it experienced.",
		searchDatabases: ["Geological survey, park and publisher references"],
		sources: [
			researchSource(
				"How do you recognize limestone and marble?",
				"U.S. Geological Survey",
				undefined,
				"https://pubs.usgs.gov/gip/acidrain/4.html",
				"",
				"The USGS describes recrystallized, interlocking grains in marble and contrasts their texture with material in limestone.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"How Rocks are Classified",
				"U.S. National Park Service",
				undefined,
				"https://www.nps.gov/subjects/geology/how-rocks-are-classified.htm",
				"",
				"The geological reference explains solid-rock metamorphism and how heating next to hot magma can change surrounding rock.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-glacial-erratics-help-trace-the-movement-of-ice",
		title: "How do glacial erratics help trace the movement of ice?",
		bottomLine: "A glacier can pick up rock, carry it away from its source and leave it behind as the ice melts. If an erratic matches a distinctive rock exposed elsewhere, the match can help show which direction the ice carried it.",
		stableCore: [
			"An erratic often looks different from the bedrock it rests on. Geologists compare its minerals and texture with mapped outcrops and look for a trail of similar rocks.",
			"The National Park Service describes boulders near Yosemite's Tioga Pass that match rock east of the pass. The match is evidence that glacier ice could move over a divide rather than simply following the modern downhill route on the ground."
		],
		openQuestions: [
			"Can the boulder be matched to one source if similar rock crops out in several places?",
			"Did the ice carry the boulder in one episode or move it again after an earlier glacier left it behind?"
		],
		whatWouldChangeMinds: ["A distinctive match to bedrock supported by several erratics and other evidence of the direction the ice moved."],
		misconceptions: ["A single boulder that differs from local bedrock supports a search for its source but does not trace an exact ice route on its own."],
		editorSummary: "Matching transported rocks to their sources helps reconstruct ice flow across landscapes that no longer have glaciers.",
		population: "Boulders and smaller rocks transported and deposited by glacier ice.",
		scope: "Explain how rock matching helps reconstruct the direction of past glacier movement.",
		excludedEvidence: ["Exclude boulders with only a superficial visual resemblance when inferring a specific source."],
		uncertainty: "Different sources may produce similar rocks, and material can be moved more than once.",
		searchDatabases: ["Geological survey, park and publisher references"],
		sources: [
			researchSource(
				"Glacial Erratics",
				"U.S. National Park Service",
				undefined,
				"https://www.nps.gov/articles/erratics.htm",
				"",
				"The park service explains how erratics can be traced to bedrock and uses Tioga Pass as an example.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Thermal kames: The unique glacial hills of Yellowstone’s geyser basins",
				"U.S. Geological Survey",
				2023,
				"https://www.usgs.gov/observatories/yvo/news/thermal-kames-unique-glacial-hills-yellowstones-geyser-basins",
				"",
				"The USGS describes glacial transport and deposition of erratics in Yellowstone and the evidence they preserve.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-is-some-sandstone-red-while-other-layers-are-white",
		title: "Why is some sandstone red while other layers are white?",
		bottomLine: "A very thin coating of an iron mineral such as hematite can make pale sand grains look red. In some formations, fluids later remove or redistribute these coatings. The rock can become paler even though the sand grains themselves have not changed much.",
		stableCore: [
			"Much of the Navajo Sandstone in Utah consists of light-colored quartz grains. A small amount of hematite on their surfaces can change the color of the whole rock.",
			"Fluids passing through buried sandstone can remove iron oxide from some layers or concentrate it in others. That helps explain why red, pink and white layers can occur within the same rock formation."
		],
		openQuestions: [
			"Where did iron move after it was removed from a particular layer?",
			"Did the pigment form during sand transport, soon after burial or during a later episode of fluid flow?"
		],
		whatWouldChangeMinds: ["Mineral measurements across color boundaries, combined with evidence about how and when fluids moved through the rock."],
		misconceptions: ["Red sandstone does not have to be made of naturally red quartz grains."],
		editorSummary: "Iron minerals can color a sandstone even when they make up only a small part of the rock.",
		population: "Sandstone colored by iron-bearing minerals, especially the Navajo Sandstone.",
		scope: "Explain the role of grain coatings and later fluid movement in sandstone color.",
		excludedEvidence: ["Exclude using color alone to identify mineral content or establish a rock's age."],
		uncertainty: "Different minerals and histories can produce similar shades, so not every red or white sandstone formed the same way.",
		searchDatabases: ["Geological survey, park and publisher references"],
		sources: [
			researchSource(
				"Colors of the Navajo Sandstone",
				"U.S. National Park Service",
				undefined,
				"https://www.nps.gov/zion/learn/nature/navajo-colors.htm",
				"",
				"The Zion guide explains hematite coatings on quartz grains and later changes caused by fluids moving through the sandstone.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"What Gives Utah’s “Red Rock Country” its Color?",
				"Utah Geological Survey",
				2020,
				"https://geology.utah.gov/map-pub/survey-notes/glad-you-asked/glad-you-asked-what-gives-utahs-red-rock-country-its-color/",
				"",
				"The geological survey describes how the quantity and distribution of iron minerals influence rock color and notes uncertainty about when grain coatings formed.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt)
];
