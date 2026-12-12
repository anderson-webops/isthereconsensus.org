import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T21:51:00.000Z";
const referencesCheckedAt = "2026-12-12T21:58:18.000Z";
const topicSlug = "arts-and-creativity";

export const museumDesignClaims = [
	reviewedEntry({
		topicSlug,
		slug: "do-explanatory-museum-labels-change-how-people-look-at-art",
		title: "Do explanatory museum labels change how people look at art?",
		bottomLine: "Yes, they can change what people notice. A label that points out an unusual detail can send the viewer looking for it. A label about the painting's history can instead draw attention to why the scene was painted.",
		stableCore: [
			"At a modern art museum in Florence, visitors who got detailed labels on their second visit spent longer looking at the paintings and rated them as less complex. A comparison group saw short labels on both visits, helping distinguish the change in labels from the effect of a second look.",
			"At Amsterdam's Rijksmuseum, visitors who read labels about colonial history spent more time looking at the text at first than visitors who read labels focused on what the paintings showed. The two styles also elicited different comments about the works."
		],
		openQuestions: [
			"Which kinds of explanation help people notice more without telling them what to think?",
			"Do visitors notice different things if they read the label before rather than after their first look?"
		],
		whatWouldChangeMinds: ["Field trials across museums that vary text length separately from content and test what visitors remember after the visit."],
		misconceptions: ["Looking longer at a painting or label does not by itself show that a visitor understood it better."],
		editorSummary: "A label can direct attention to the work's visual details or its history, depending on what the text explains.",
		population: "Visitors in studies of modern and historical paintings in two European museums.",
		scope: "Compare changes to the information on art labels and measure viewing behavior or visitor responses.",
		excludedEvidence: ["Exclude changes to signage that only help visitors find an artwork without interpreting it."],
		uncertainty: "The studies involved a small selection of paintings. Neither establishes the best label length or style for all visitors.",
		searchDatabases: ["Consensus.app targeted paper search", "Publisher and university article records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Complete Guide to Adult Audience Interpretive Materials",
				"J. Paul Getty Museum",
				2011,
				"https://www.getty.edu/education/museum_educators/downloads/aaim_completeguide.pdf#page=4",
				"",
				"The Getty's guide explains how interpretive labels can encourage close looking or supply context. It describes design goals rather than an experimental outcome.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"Psychophysiological and behavioral responses to descriptive labels in modern art museums",
				"PLOS ONE",
				2023,
				"https://doi.org/10.1371/journal.pone.0284149",
				"10.1371/journal.pone.0284149",
				"Thirty volunteers saw eight paintings. The detailed-label group spent more time examining the works after the label change.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Reading between the lines: how visitor type and label design shape engagement with art in the museum",
				"Journal of Cultural Cognitive Science",
				2026,
				"https://doi.org/10.1007/s41809-026-00203-2",
				"10.1007/s41809-026-00203-2",
				"A study of three paintings compared labels emphasizing visual description with labels emphasizing colonial history. Early attention to the text and some responses differed.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-gallery-layout-change-which-artworks-visitors-notice",
		title: "Does gallery layout change which artworks visitors notice?",
		bottomLine: "Yes. Where a piece hangs and which other pieces can be seen from the same spot can change how much attention it gets. The works visitors already want to see can still draw them after the layout changes.",
		stableCore: [
			"In two experiments, how visible a work was, on its own and alongside other works, influenced how visitors divided their attention. More total looking time was associated with better recognition right after the visit, whether that time came from longer looks or several shorter ones.",
			"At Vienna's Belvedere, visitors generally looked at paintings longer after the collection was rearranged. Interest in particular works was more stable. The rearrangement changed several things at once, so that study cannot isolate placement from changes such as the labels."
		],
		openQuestions: [
			"Do layout effects on recognition last a day or a week after the visit?",
			"How does placement affect visitors who view the same display from different heights?"
		],
		whatWouldChangeMinds: ["Studies moving the same artworks between positions while keeping labels and lighting constant, with delayed tests of recognition."],
		misconceptions: ["A longer look can help with recognizing a work without making it a visitor's favorite."],
		editorSummary: "Sight lines shape how visitors divide their time; the interests they bring shape what they seek out.",
		population: "Visitors to experimental exhibition layouts and a permanent museum collection.",
		scope: "Assess how placement, visibility and the grouping of artworks relate to attention and recognition.",
		excludedEvidence: ["Exclude comparisons that use visitor satisfaction alone instead of observing viewing behavior."],
		uncertainty: "Short recognition tests do not establish lasting memory, and a museum-wide rearrangement changes more than sight lines.",
		searchDatabases: ["Consensus.app targeted paper search", "Publisher and university article records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Smithsonian Guidelines for Accessible Exhibition Design",
				"Smithsonian Institution",
				undefined,
				"https://www.sifacilities.si.edu/sites/default/files/Files/Accessibility/accessible-exhibition-design1.pdf#page=7",
				"",
				"The guidance addresses how placement and furniture change sight lines for seated and standing visitors. It does not estimate attention or recall.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"How the Visitors’ Cognitive Engagement Is Driven (but Not Dictated) by the Visibility and Co-visibility of Art Exhibits",
				"Frontiers in Psychology",
				2020,
				"https://doi.org/10.3389/fpsyg.2020.00350",
				"10.3389/fpsyg.2020.00350",
				"Mobile eye tracking and an unexpected recognition test linked sight lines with attention and total looking time with immediate recognition.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"The display makes a difference: A mobile eye tracking study on the perception of art before and after a museum’s rearrangement",
				"Journal of Eye Movement Research",
				2020,
				"https://doi.org/10.16910/jemr.13.2.6",
				"10.16910/jemr.13.2.6",
				"Researchers compared two displays of the Belvedere collection with 259 visitors. Viewing time changed, while interest in particular works proved more stable.",
				"context",
				"context",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-viewers-rate-original-artworks-higher-than-reproductions",
		title: "Do viewers rate original artworks higher than reproductions?",
		bottomLine: "Sometimes, but it is hard to separate the original from where and how it is shown. Studies that compare an original in a gallery with a copy on a lab screen change more than one thing. The advantage for originals is less clear when the setting is held apart.",
		stableCore: [
			"A review of 11 studies found a small average advantage for originals. In eight of the studies, the original and copy were shown in different settings in a way that made the two effects hard to separate. After accounting for that problem, the advantage was no longer clear.",
			"One experiment showed originals and reproductions in both a museum and a lab. People rated the museum displays more positively on liking and interest, but the researchers did not detect a separate advantage for viewing the original."
		],
		openQuestions: [
			"Do originals have a larger effect when the copy cannot reproduce scale, texture or lighting?",
			"Does knowing which artwork is the original change ratings when the two versions look similar?"
		],
		whatWouldChangeMinds: ["Larger studies comparing physically similar displays in the same place and measuring qualities such as awe separately from liking."],
		misconceptions: ["A rating of how much someone likes a work does not measure its historical value or whether they would rather see the original."],
		editorSummary: "An original's apparent advantage can reflect the gallery experience, the quality of the copy, or both.",
		population: "Viewers comparing genuine artworks with copies in museums or research settings.",
		scope: "Compare ratings of aesthetic experience and distinguish the physical artwork from the viewing setting.",
		excludedEvidence: ["Exclude sale prices and judgements of authenticity alone as measures of the viewing experience."],
		uncertainty: "Only three studies in the review separated the setting from authenticity. The comparison does not establish that all kinds of copies offer the same experience as originals.",
		band: "mixed",
		certainty: "low",
		searchDatabases: ["Consensus.app targeted paper search", "Publisher and university article records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Is a “real” artwork better than a reproduction? A meta-analysis of the genuineness effect.",
				"Psychology of Aesthetics, Creativity, and the Arts",
				2023,
				"https://doi.org/10.1037/aca0000399",
				"10.1037/aca0000399",
				"The pooled difference favored originals, but the result was sensitive to whether a comparison also changed the setting.",
				"meta_analysis",
				"debate",
				checkedAt
			),
			researchSource(
				"Effects of Context and Genuineness in the Experience of Art",
				"Empirical Studies of the Arts",
				2019,
				"https://doi.org/10.1177/0276237418822896",
				"10.1177/0276237418822896",
				"The experiment varied setting and whether viewers saw originals independently. It found a setting effect without detecting a separate effect of authenticity.",
				"context",
				"context",
				checkedAt
			)
		]
	}, checkedAt)
];
