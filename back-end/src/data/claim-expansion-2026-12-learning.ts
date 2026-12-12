import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

export const learningCheckedAt = "2026-12-12T13:45:56.000Z";

export const learningClaims = [
	reviewedEntry(
		{
			topicSlug: "education-and-learning",
			slug: "does-guessing-answers-before-a-lesson-help-you-learn",
			title: "Does guessing answers before a lesson help you learn?",
			bottomLine:
				"Yes, mainly for the material the questions cover. If you try to guess why the seasons change before reading a chapter on Earth, you may remember that explanation better. Expect much less benefit for an unrelated section on tides.",
			stableCore: [
				"A preregistered meta-analysis found a moderate advantage for material students were asked about in advance. For other material in the same lesson, the average difference was close to zero.",
				"Two reading experiments compared advance questions with simply reading or seeing learning objectives. Results favored the questions, although only the second experiment and the combined analysis cleared the conventional statistical threshold."
			],
			openQuestions: [
				"How much of the benefit comes from looking for the answer while reading?",
				"Does the advantage last through an end-of-term exam with differently worded questions?"
			],
			whatWouldChangeMinds: [
				"Classroom trials showing comparable gains on material outside the advance questions would broaden the conclusion.",
				"Delayed tests with new wording could show whether students remember the explanation or mainly recognize the original prompt."
			],
			misconceptions: [
				"Students encounter the correct answer during study. Guessing alone is a different exercise.",
				"A quiz after a lesson asks students to recall something they already studied."
			],
			editorSummary:
				"Advance questions can guide attention to particular ideas. A higher score on those ideas tells us little about recall of the rest of the lesson.",
			population:
				"Learners in controlled studies of advance questions, including experiments with reading passages.",
			scope: "Compare answering questions before studying with studying without those questions. Separate later performance on targeted and untargeted material.",
			excludedEvidence: [
				"Quizzes given only after studying address retrieval practice.",
				"A test limited to the original questions cannot measure gains elsewhere in the lesson."
			],
			uncertainty:
				"The size of the advantage on delayed classroom tests and the role of attention remain uncertain.",
			band: "broad",
			certainty: "moderate",
			searchDatabases: ["PubMed abstracts", "Crossref publication and update records"],
			sources: [
				researchSource(
					"Guessing as a learning intervention: A meta-analytic review of the prequestion effect",
					"Psychonomic Bulletin & Review",
					2023,
					"https://pubmed.ncbi.nlm.nih.gov/37640836/",
					"10.3758/s13423-023-02353-8",
					"The preregistered synthesis found a standardized difference of 0.54 for targeted material versus 0.04 for other material. These are separate pooled estimates, not percentage-point gains.",
					"meta_analysis",
					"supports",
					learningCheckedAt
				),
				researchSource(
					"Do prequestions support learning from text more than learning objectives?",
					"Journal of Experimental Psychology: Applied",
					2026,
					"https://pubmed.ncbi.nlm.nih.gov/41248075/",
					"10.1037/xap0000558",
					"Two experiments compared advance questions with reading alone and reading with objectives. They tested learning from text, not long-term performance across a school curriculum.",
					"context",
					"context",
					learningCheckedAt
				)
			]
		},
		learningCheckedAt
	)
];
