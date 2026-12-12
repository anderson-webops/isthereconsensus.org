import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

export const multimediaCheckedAt = "2026-12-12T13:47:15.000Z";
export const multimediaClaims = [
	reviewedEntry(
		{
			topicSlug: "education-and-learning",
			slug: "does-breaking-a-video-lesson-into-steps-help-learning",
			title: "Does breaking a video lesson into steps help learning?",
			bottomLine:
				"Usually, yes. Learners tend to remember more and solve new problems better when a presentation pauses between meaningful steps. A natural break might come after a diagram shows water evaporating, before it shows how clouds form.",
			stableCore: [
				"A review of 56 investigations found small to moderate gains. Even lessons with pauses set by the designer showed benefits. A pause button alone does not capture what these studies tested.",
				"In one experiment, students watched a lesson about lightning twice. Those who saw it in steps first and continuously second did better on new problems than students who watched in the opposite order. The groups did not show a clear difference in recall."
			],
			openQuestions: [
				"Where should breaks fall for learners who already know the process?",
				"How much of the gain comes from extra time to think?"
			],
			whatWouldChangeMinds: [
				"Equal-time comparisons of pauses at meaningful boundaries and pauses at arbitrary intervals would help isolate the role of structure.",
				"Delayed tests of familiar and unfamiliar processes could reveal when learners stop benefiting from pauses."
			],
			misconceptions: [
				"A break between steps differs from slowing down every spoken word.",
				"These findings establish no ideal video length in minutes."
			],
			editorSummary: "A learner can benefit on a new problem even when recall scores look similar.",
			population: "Students learning from narrated animations and other multimedia presentations.",
			scope: "Compare continuous lessons with presentations divided into meaningful segments, separating recall from use in new problems.",
			excludedEvidence: [
				"Exclude comparisons of unrelated short and long videos.",
				"Exclude changes in playback speed alone."
			],
			uncertainty: "Pauses may change both study time and the way learners organize the material.",
			searchDatabases: [
				"Indexed research abstracts and article excerpts",
				"Crossref publication and update records"
			],
			sources: [
				researchSource(
					"A Meta-analysis of the Segmenting Effect",
					"Educational Psychology Review",
					2019,
					"https://doi.org/10.1007/s10648-018-9456-4",
					"10.1007/s10648-018-9456-4",
					"Across 56 investigations, learners generally remembered more and applied what they learned better after segmented presentations.",
					"meta_analysis",
					"supports",
					multimediaCheckedAt
				),
				researchSource(
					"When learning is just a click away: Does simple user interaction foster deeper understanding of multimedia messages?",
					"Journal of Educational Psychology",
					2001,
					"https://doi.org/10.1037/0022-0663.93.2.390",
					"10.1037/0022-0663.93.2.390",
					"The lightning experiment compared two orders of the same presentations. Transfer favored starting with segments; recall did not show the same advantage.",
					"context",
					"context",
					multimediaCheckedAt
				)
			]
		},
		multimediaCheckedAt
	),
	reviewedEntry(
		{
			topicSlug: "education-and-learning",
			slug: "do-visual-cues-help-readers-connect-text-and-diagrams",
			title: "Do visual cues help readers connect text and diagrams?",
			bottomLine:
				"Yes, on average. When a paragraph describes a pump, matching a valve’s label to its position in the diagram can help readers follow the explanation. The useful part is showing which words and parts go together.",
			stableCore: [
				"A review of lessons combining text and pictures found that cues linking the two improved comprehension and the ability to apply an idea. The average benefit was small to moderate.",
				"A broader review also found better recall and performance on new problems with cues. The two reviews may cover some of the same experiments, so their study counts cannot simply be added."
			],
			openQuestions: [
				"When does an experienced reader already know where to look?",
				"Which cues work best when several parts move at once?"
			],
			whatWouldChangeMinds: [
				"Direct comparisons using identical diagrams could separate the effects of matching labels, arrows and synchronized highlighting.",
				"Tests with a new, unmarked diagram could show how much learners can carry over without the cues."
			],
			misconceptions: [
				"A decorative border does not tell a reader which part a sentence describes.",
				"Looking at the right place and understanding the process are separate outcomes."
			],
			editorSummary:
				"Cues are most informative when they identify a relationship the reader would otherwise need to find.",
			population: "Learners studying explanations that combine words and pictures.",
			scope: "Assess cues identifying corresponding text and visual elements, using comprehension and application tests.",
			excludedEvidence: [
				"Exclude comparisons that add an explanation only to the cued version.",
				"Exclude gaze duration alone as proof of understanding."
			],
			uncertainty: "Broader studies combine different cue types and do not establish a single best design.",
			searchDatabases: [
				"Indexed research abstracts and article excerpts",
				"Crossref publication and update records"
			],
			sources: [
				researchSource(
					"Signaling text-picture relations in multimedia learning: A comprehensive meta-analysis",
					"Educational Research Review",
					2016,
					"https://doi.org/10.1016/j.edurev.2015.12.003",
					"10.1016/j.edurev.2015.12.003",
					"Cues linking words to pictures showed a small to moderate benefit on comprehension and application tasks.",
					"meta_analysis",
					"supports",
					multimediaCheckedAt
				),
				researchSource(
					"A meta-analysis of how signaling affects learning with media",
					"Educational Research Review",
					2018,
					"https://doi.org/10.1016/j.edurev.2017.11.001",
					"10.1016/j.edurev.2017.11.001",
					"The broader review found advantages for remembering information and using it in new problems.",
					"meta_analysis",
					"supports",
					multimediaCheckedAt
				)
			]
		},
		multimediaCheckedAt
	),
	reviewedEntry(
		{
			topicSlug: "education-and-learning",
			slug: "can-interesting-tangents-make-a-lesson-harder-to-remember",
			title: "Can interesting tangents make a lesson harder to remember?",
			bottomLine:
				"Yes. People often remember less of the main lesson when it includes fascinating but unrelated details. A story about a record-breaking storm could distract from a lesson on air pressure if it never connects the record to the science.",
			stableCore: [
				"An early review found that irrelevant extras could hurt both recall of the main ideas and the ability to use them to solve problems. Individual experiments did not all find a cost.",
				"A later synthesis also found a disadvantage on average, with results varying by presentation format. These reviews may draw on overlapping experiments."
			],
			openQuestions: [
				"Can a well-placed aside increase interest enough to encourage later study?",
				"Does placing the same aside after the explanation reduce interference?"
			],
			whatWouldChangeMinds: [
				"Experiments measuring voluntary reading over several weeks could reveal benefits missed by immediate quizzes.",
				"Comparisons with equal reading time and matched text length could clarify how much the relevance of the detail matters."
			],
			misconceptions: [
				"An example that explains a difficult step serves a different purpose from an unrelated fact.",
				"Remembering the entertaining story does not show that a reader remembers the main argument."
			],
			editorSummary: "The distinction is whether an interesting detail helps explain the idea being tested.",
			population: "Learners studying instructional material with and without interesting, unrelated additions.",
			scope: "Compare recall and application of the central explanation when peripheral stories or illustrations are added.",
			excludedEvidence: [
				"Exclude examples needed to understand the main idea.",
				"Exclude enjoyment ratings as a substitute for tests of learning."
			],
			uncertainty: "Short tests may miss changes in curiosity and later independent study.",
			searchDatabases: [
				"Indexed research abstracts and article excerpts",
				"Crossref publication and update records"
			],
			sources: [
				researchSource(
					"Keep it Coherent: A Meta-Analysis of the Seductive Details Effect",
					"Educational Psychology Review",
					2020,
					"https://doi.org/10.1007/s10648-020-09522-4",
					"10.1007/s10648-020-09522-4",
					"The average cost of irrelevant details varied with how the material was presented.",
					"meta_analysis",
					"supports",
					multimediaCheckedAt
				),
				researchSource(
					"A review of research and a meta-analysis of the seductive detail effect",
					"Educational Research Review",
					2012,
					"https://doi.org/10.1016/j.edurev.2012.05.003",
					"10.1016/j.edurev.2012.05.003",
					"The review found poorer recall and application on average, with variation across experiments.",
					"meta_analysis",
					"supports",
					multimediaCheckedAt
				)
			]
		},
		multimediaCheckedAt
	)
];
