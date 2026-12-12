import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T21:48:22.000Z";
const referencesCheckedAt = "2026-12-12T21:58:18.000Z";

export const accessibilityClaims = [
	reviewedEntry({
		topicSlug: "vision-and-hearing",
		slug: "how-does-caption-speed-affect-video-comprehension",
		title: "How does caption speed affect video comprehension?",
		bottomLine: "Captions that go by too quickly can make a video harder to follow. Slower captions helped deaf students follow the documentaries tested, but adults in another study responded differently depending on their reading skills. Cutting words to make captions slower can also cut information.",
		stableCore: [
			"Deaf students watching short documentaries understood more at 90 or 120 words per minute than at 180. The pattern held for students at both reading levels in the study.",
			"Two experiments with adults varied caption speed and the amount of original text independently. Reading skill helped explain who understood the captions under each condition."
		],
		openQuestions: [
			"Does the same pattern hold when viewers can pause or replay the video?",
			"Does caption placement matter more when viewers also need to read a diagram?"
		],
		whatWouldChangeMinds: ["Experiments with modern video players that keep wording constant and measure comprehension at multiple speeds."],
		misconceptions: ["Caption speed and the amount of speech included in captions are separate choices."],
		editorSummary: "Caption speed and completeness both matter, and the best balance depends on the viewer and the material.",
		population: "Deaf school students and adults with different hearing levels and reading skills.",
		scope: "Effects of caption display rate and text reduction on understanding same-language video.",
		excludedEvidence: ["Exclude second-language vocabulary gains, translated subtitles and caption accuracy alone."],
		uncertainty: "The experiments used limited video samples and had overlapping research teams; they do not establish a universal reading rate.",
		searchDatabases: ["Publisher and journal records", "Crossref publication and update records", "Consensus.app targeted paper search"],
		sources: [
			researchSource(
				"Captioning Key: Presentation Rate",
				"Described and Captioned Media Program",
				undefined,
				"https://dcmp.org/learn/601-captioning-key---presentation-rate",
				"",
				"This guidance gives different target rates by educational level. These are production recommendations, not limits established by one experiment.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"Effect of Caption Rate on the Comprehension of Educational Television Programmes by Deaf School Students",
				"Deafness & Education International",
				2009,
				"https://doi.org/10.1179/146431509790559606",
				"10.1179/146431509790559606",
				"Students understood the short programs better at both slower rates tested than at 180 words per minute.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Parameters in Television Captioning for Deaf and Hard-of-Hearing Adults: Effects of Caption Rate Versus Text Reduction on Comprehension",
				"The Journal of Deaf Studies and Deaf Education",
				2008,
				"https://doi.org/10.1093/deafed/enn003",
				"10.1093/deafed/enn003",
				"The researchers changed speed and completeness separately and found that comprehension varied with reader characteristics.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug: "vision-and-hearing",
		slug: "does-audio-description-help-blind-viewers-follow-video",
		title: "Does audio description help blind viewers follow video?",
		bottomLine: "Yes, it can make details that are only shown on screen available to blind and low-vision viewers. For example, a short description can explain that an animal has slipped out of view when the original soundtrack gives no clue.",
		stableCore: [
			"In a study of 111 legally blind adults, viewers gained and retained more information from science programs with audio description. The difference was greater for the program that originally had less narration.",
			"In another study, listeners could infer some visual details from the regular soundtrack. The extra information a description adds depends on which details the dialogue, music and other sounds already convey."
		],
		openQuestions: [
			"Which details are most useful to viewers when a scene leaves very little time for added narration?",
			"When does describing the visual details in the main narration work better than using a separate track?"
		],
		whatWouldChangeMinds: ["Comparisons across genres that test both recall of visual events and whether descriptions obscure important sounds."],
		misconceptions: ["Audio description puts visual information into words. Captions make speech and other sounds available as text."],
		editorSummary: "Description adds the most when an important event is visible but hard to infer from the soundtrack.",
		population: "Blind and low-vision adults studying or watching recorded television programs.",
		scope: "Compare an original soundtrack with added narration of visual events, focusing on what viewers understand or remember.",
		excludedEvidence: ["Exclude studies of captions and audience preferences alone."],
		uncertainty: "The direct comparison used only two science programs; it cannot give an average improvement across genres.",
		searchDatabases: ["Publisher and journal records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Description of Visual Information",
				"World Wide Web Consortium, Web Accessibility Initiative",
				2024,
				"https://www.w3.org/WAI/media/av/description/",
				"",
				"The technical guidance distinguishes integrated description and separate tracks. It describes access to visual details rather than estimating learning gains.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"Adding Audio Description: Does it Make a Difference?",
				"Journal of Visual Impairment & Blindness",
				2001,
				"https://doi.org/10.1177/0145482x0109500402",
				"10.1177/0145482x0109500402",
				"The experiment compared described and undescribed science television and found a benefit for gaining and retaining information.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Evaluating Visual Information Provided by Audio Description",
				"Journal of Visual Impairment & Blindness",
				1996,
				"https://doi.org/10.1177/0145482x9609000504",
				"10.1177/0145482x9609000504",
				"Tests with the original soundtrack showed that some visual details intended for description could already be inferred from sound.",
				"context",
				"context",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug: "vision-and-hearing",
		slug: "can-tactile-maps-help-blind-people-learn-an-unfamiliar-layout",
		title: "Can tactile maps help blind people learn an unfamiliar layout?",
		bottomLine: "Yes. A raised map lets someone trace paths and feel how places connect. A map with spoken labels can also identify landmarks. In small studies, people used these maps to learn routes and remember where places were in relation to each other.",
		stableCore: [
			"In one experiment, ten people with a visual impairment and ten sighted participants learned a raised map of a small street layout. Participants could reproduce routes, point toward locations and estimate distances.",
			"A route-learning study with blind participants found that an audio-tactile map helped them build a mental picture of an unfamiliar route. A map can show how locations fit together without requiring the traveler to visit each one first."
		],
		openQuestions: [
			"How well does learning from a small map carry over to navigating a large building with several floors?",
			"Which combinations of raised features and spoken labels best help readers remember landmarks?"
		],
		whatWouldChangeMinds: ["Larger studies testing real trips and unfamiliar shortcuts after map study, with participants of different levels of tactile-map experience."],
		misconceptions: ["Learning where two streets meet is separate from finding a safe place to cross them."],
		editorSummary: "A tactile map can teach both the sequence of turns and the larger layout around a route.",
		population: "Blind and low-vision participants learning routes or small layouts from raised or audio-tactile maps.",
		scope: "Assess route recall, knowledge of where landmarks are, and navigation after map study.",
		excludedEvidence: ["Do not treat results on a tabletop layout as measured safety on real streets."],
		uncertainty: "Small studies and different map formats leave uncertainty about how much support transfers to larger, more complex spaces.",
		searchDatabases: ["Publisher and journal records", "Crossref publication and update records", "Consensus.app targeted paper search"],
		sources: [
			researchSource(
				"Guidelines and Standards for Tactile Graphics, 2022",
				"Braille Authority of North America",
				2022,
				"https://www.brailleauthority.org/sites/default/files/tg/Tactile%20Graphics%20Standards%20and%20Guidelines%202022_a11y.pdf#page=333",
				"",
				"The orientation and mobility section distinguishes maps for following a route from maps for learning a broad layout. It is design guidance, not a trial.",
				"technical_reference",
				"context",
				referencesCheckedAt
			),
			researchSource(
				"Cognitive map formation through tactile map navigation in visually impaired and sighted persons",
				"Scientific Reports",
				2022,
				"https://doi.org/10.1038/s41598-022-15858-4",
				"10.1038/s41598-022-15858-4",
				"Participants learned five marked places on a raised map and performed route and layout tasks. The experiment was not a street-navigation trial.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Cognitive maps of individuals with blindness for familiar and unfamiliar spaces: Construction through audio-tactile maps and walked experience",
				"Computers in Human Behavior",
				2017,
				"https://doi.org/10.1016/j.chb.2017.04.057",
				"10.1016/j.chb.2017.04.057",
				"The study compared learning from an audio-tactile map with walking a route; map access improved spatial knowledge on the unfamiliar route studied.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug: "education-and-learning",
		slug: "how-do-specialist-dyslexia-fonts-affect-reading-speed",
		title: "How do specialist dyslexia fonts affect reading speed?",
		bottomLine: "Studies have not found a consistent speed advantage from the letter shapes in specialist fonts for dyslexia. Some children may prefer a particular font or find individual letters easier to identify. That does not mean they will read a paragraph faster.",
		stableCore: [
			"A meta-analysis of 15 studies found no consistent improvement in how quickly or accurately children with dyslexia read with specialist fonts.",
			"In a study of 128 children, researchers tested letter shape separately from spacing. They found no clear improvement in speed or accuracy from the specialist letter shapes. Increasing only the spaces between letters slowed reading in the layouts tested.",
			"Another study compared Dyslexie and Calibri in children with and without dyslexia. Some letter naming was faster in Dyslexie, but the study found no advantage for reading words or whole passages."
		],
		openQuestions: [
			"Would children use a preferred font for longer reading sessions even if their measured speed stays the same?",
			"Does font preference change when readers can adjust spacing and text size independently?"
		],
		whatWouldChangeMinds: ["Repeated trials across different languages and ages that match letter size and spacing and measure sustained reading as well as preferences."],
		misconceptions: ["A reader can prefer a font even when it does not improve a timed reading score."],
		editorSummary: "Letter shape, spacing and personal preference are different from a measured gain in reading speed.",
		population: "School-age children with and without dyslexia in controlled reading tasks.",
		scope: "Compare specialist letter shapes with standard typefaces and distinguish letter naming, word reading and passage fluency.",
		excludedEvidence: ["Exclude comparisons that change font and spacing together when estimating the effect of letter shape alone."],
		uncertainty: "The tests were short. They say little about reading comfort over a full day or preferences in adults.",
		searchDatabases: ["Publisher and journal records", "Crossref publication and update records", "Consensus.app targeted paper search"],
		sources: [
			researchSource(
				"Does font improve reading in dyslexic children?: meta-analysis of dyslexia-friendly fonts and dyslexic children’s reading performance",
				"Annals of Dyslexia",
				2026,
				"https://doi.org/10.1007/s11881-026-00389-8",
				"10.1007/s11881-026-00389-8",
				"The synthesis of 15 studies found no consistent gain in speed or accuracy. Its overall pooled effect was near zero. The synthesis is not independent of all the individual studies cited here.",
				"meta_analysis",
				"supports",
				referencesCheckedAt
			),
			researchSource(
				"Inter-letter spacing, inter-word spacing, and font with dyslexia-friendly features: testing text readability in people with and without dyslexia",
				"Annals of Dyslexia",
				2020,
				"https://doi.org/10.1007/s11881-020-00194-x",
				"10.1007/s11881-020-00194-x",
				"Separately varying letter shape and spacing did not reveal a speed or accuracy benefit from the distinctive letter shapes.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Does a specialist typeface affect how fluently children with and without dyslexia process letters, words, and passages?",
				"Dyslexia",
				2022,
				"https://doi.org/10.1002/dys.1727",
				"10.1002/dys.1727",
				"The study found a possible letter-identification advantage without a corresponding improvement in word or passage reading.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt)
];
