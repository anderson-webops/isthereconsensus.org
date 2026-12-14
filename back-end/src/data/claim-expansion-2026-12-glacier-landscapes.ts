import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T03:56:00.000Z";
const topicSlug = "earth-and-geoscience";

export const glacierLandscapeClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-glacier-ice-flow-backward-when-a-glacier-retreats",
		title: "Does glacier ice flow backward when a glacier retreats?",
		bottomLine: "No. A glacier retreats when its front moves back up the valley. The ice can still move toward the front while melting or breaking off faster than new ice arrives.",
		stableCore: [
			"Ice motion and the position of the glacier front are separate measurements.",
			"At a glacier that ends in water, pieces can break off as icebergs. That can move the front back even while ice flows toward it."
		],
		openQuestions: [
			"How much of the loss at a particular glacier comes from melting versus ice breaking off?",
			"How does the position of its front change from season to season?"
		],
		whatWouldChangeMinds: ["Compare repeat maps of the glacier front with measurements of the ice flowing toward it."],
		misconceptions: ["A retreating front does not mean the ice reverses direction."],
		editorSummary: "Retreat describes the position of the front, not the direction of ice flow.",
		population: "Valley glaciers flowing toward a land or water margin.",
		scope: "Distinguish ice movement from changes in the position of the glacier front.",
		excludedEvidence: ["Exclude inferring the total mass change of a glacier from its front position alone."],
		uncertainty: "The causes and timing of retreat vary with the glacier and its surroundings.",
		searchDatabases: ["Geological survey and cryosphere technical references"],
		sources: [
			researchSource("Science of Glaciers", "National Snow and Ice Data Center", undefined, "https://nsidc.org/learn/parts-cryosphere/glaciers/science-glaciers", "", "Explains how the ice can move toward the front while the front retreats.", "technical_reference", "supports", checkedAt),
			researchSource("Glossary of Glacier Terminology", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/of/2004/1216/text.html", "", "Defines retreat in terms of ice loss at the front exceeding the ice arriving there.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-some-glacier-ice-look-blue",
		title: "Why does some glacier ice look blue?",
		bottomLine: "Ice absorbs red light more readily than blue light. If light travels far enough through the ice before reaching your eyes, more red is removed and the remaining light looks blue.",
		stableCore: [
			"Numerous air bubbles scatter light back before it travels far through the ice, which can give ice a white appearance.",
			"Light can travel farther through compact ice with fewer bubbles, making the difference in absorption easier to see."
		],
		openQuestions: [
			"How much does bubble content change the color of a particular ice face?",
			"How does the apparent color change with viewing angle and lighting?"
		],
		whatWouldChangeMinds: ["Compare the light emerging from ice samples with different thicknesses and bubble contents under the same lighting."],
		misconceptions: ["Blue glacier ice does not need to reflect a blue sky to look blue."],
		editorSummary: "Red light is absorbed more strongly when light travels through the ice.",
		population: "Visible light passing through glacier ice with varying bubble content.",
		scope: "Distinguish absorption in ice from scattering at bubbles.",
		excludedEvidence: ["Exclude ice colored mainly by sediment or other impurities."],
		uncertainty: "Illumination, the distance light travels and impurities can change the appearance.",
		searchDatabases: ["Geological survey and cryosphere technical references"],
		sources: [
			researchSource("Why is glacier ice blue?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/why-glacier-ice-blue", "", "Explains why the color intensifies as light travels farther through ice.", "technical_reference", "supports", checkedAt),
			researchSource("Glacier Quick Facts", "National Snow and Ice Data Center", undefined, "https://nsidc.org/learn/parts-cryosphere/glaciers/glacier-quick-facts", "", "Contrasts dense blue ice with white ice that contains more air bubbles.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-does-a-glacial-valley-become-a-fjord",
		title: "How does a glacial valley become a fjord?",
		bottomLine: "A glacier cuts a deep valley that reaches the coast. When the ice retreats, seawater can fill the part of the valley below sea level. That flooded glacial valley is a fjord.",
		stableCore: [
			"Ice erodes the floor and sides of a valley, often leaving a broad floor and steep walls.",
			"A fjord may continue inland as a valley above sea level. The boundary between the two depends on the elevation of the valley floor relative to the sea."
		],
		openQuestions: [
			"How much of a particular fjord's depth was carved during different glaciations?",
			"How did changes in sea level affect when the valley flooded?"
		],
		whatWouldChangeMinds: ["Compare the shape of the seabed with maps of the valley above water and evidence of previous ice extent."],
		misconceptions: ["A narrow coastal inlet is not necessarily a fjord; its glacial origin matters."],
		editorSummary: "A fjord is a glacial valley whose lower section is flooded by the sea.",
		population: "Coastal valleys shaped by glaciers.",
		scope: "Explain how glacial erosion and later flooding produce fjords.",
		excludedEvidence: ["Exclude narrow inlets with no evidence of glacial carving."],
		uncertainty: "The basic origin is clear, but the timing and history differ between fjords.",
		searchDatabases: ["Geological survey and cryosphere technical references"],
		sources: [
			researchSource("U-Shaped Valleys, Fjords, and Hanging Valleys", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/ushapedvalleysfjordshangingvalleys.htm", "", "Describes steep-walled glacial valleys whose floors are inundated by the ocean.", "technical_reference", "supports", checkedAt),
			researchSource("Why Glaciers Matter", "National Snow and Ice Data Center", undefined, "https://nsidc.org/learn/parts-cryosphere/glaciers/why-glaciers-matter", "", "Explains fjords as an example of landforms cut by moving ice.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-do-moraines-show-where-glaciers-used-to-end",
		title: "How do moraines show where glaciers used to end?",
		bottomLine: "Glaciers carry rocks and sediment. Debris can build up in a ridge near the front of the ice. If that ridge survives after retreat, it can mark a former position of the glacier front.",
		stableCore: [
			"A front that stays in one place for a time can leave a ridge even while ice continues to flow toward it.",
			"Several ridges can record different positions reached during retreat. Other kinds of moraines form along the sides of a glacier rather than at its front."
		],
		openQuestions: [
			"Did the ridge form at the glacier's farthest reach or during a pause farther up the valley?",
			"How old are the deposits associated with each ridge?"
		],
		whatWouldChangeMinds: ["Map the deposits and compare their position and age with other evidence of past ice margins."],
		misconceptions: ["A moraine can show where ice once ended without giving the calendar year by itself."],
		editorSummary: "Debris ridges left near glacier fronts can preserve a record of earlier ice margins.",
		population: "Preserved moraines around former or present glaciers.",
		scope: "Distinguish ridges marking former fronts from deposits along glacier sides.",
		excludedEvidence: ["Exclude interpreting every rubble ridge as glacial without supporting field evidence."],
		uncertainty: "Later ice advances, erosion or sediment cover can erase or obscure earlier ridges.",
		searchDatabases: ["Geological survey and cryosphere technical references"],
		sources: [
			researchSource("Terminal and Recessional Moraines", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/terminalandrecessionalmoraines.htm", "", "Describes debris ridges that preserve different past positions of a glacier front.", "technical_reference", "supports", checkedAt),
			researchSource("Lateral and Medial Moraines", "U.S. National Park Service", undefined, "https://www.nps.gov/articles/lateralmedialmoraines.htm", "", "Distinguishes deposits at glacier sides and between merging ice streams from those at the front.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
