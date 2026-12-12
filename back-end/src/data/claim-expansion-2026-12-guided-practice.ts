import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T21:43:00.000Z";
const referencesCheckedAt = "2026-12-12T21:58:18.000Z";

export const guidedPracticeClaims = [
	reviewedEntry(
		{
			topicSlug: "education-and-learning",
			slug: "does-gradually-removing-solution-steps-help-students-practice-math",
			title: "Does gradually removing solution steps help students practice math?",
			bottomLine:
				"It can help students solve similar problems on their own. Start with a complete solution, leave the last step for the learner on the next example, then ask them to fill in more of the steps. The evidence is stronger for similar problems than for applying the method in a new setting.",
			stableCore: [
				"Three experiments found that removing steps gradually helped learners solve new problems of a similar kind. In these experiments, leaving out the final steps first worked better than leaving out the opening steps first.",
				"A sixth-grade geometry study found that students in the two gradual-removal groups scored higher when the researchers compared the groups together with the other two groups. The test changed the numbers but kept the problem forms, so it tells us more about similar exercises than unfamiliar ones."
			],
			openQuestions: [
				"How should a teacher decide when a student is ready to complete one more step?",
				"Do the gains last when a test requires students to choose a method they have not just practiced?"
			],
			whatWouldChangeMinds: [
				"Larger classroom trials that hold practice time constant and use delayed tests with both similar and unfamiliar problems."
			],
			misconceptions: [
				"Removing a step gives the learner something to solve; simply hiding the final answer leaves the rest of the practice unchanged.",
				"The geometry study found no clear evidence that working-memory scores identified who benefited more."
			],
			editorSummary:
				"Gradual practice can bridge the jump from following a full solution to solving a similar problem alone.",
			population: "Learners practicing multistep academic problems, including sixth-grade geometry students.",
			scope: "Compare examples that progressively omit steps with full examples or independent practice.",
			excludedEvidence: [
				"Exclude comparisons of completed examples and independent practice that do not test gradual step removal."
			],
			uncertainty:
				"The classroom study was short: 114 students took the pretest and 73 finished the study. Long-term gains on unfamiliar problems remain uncertain.",
			searchDatabases: [
				"Consensus.app targeted paper search",
				"Publisher and university article records",
				"Crossref publication and update records"
			],
			sources: [
				researchSource(
					"Organizing Instruction and Study to Improve Student Learning",
					"Institute of Education Sciences",
					2007,
					"https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf#page=21",
					"",
					"The practice guide recommends mixing worked solutions with independent practice and describes omitting more steps as learners gain skill. The broader recommendation is not an effect estimate for omitting steps alone.",
					"guideline",
					"supports",
					referencesCheckedAt
				),
				researchSource(
					"From Example Study to Problem Solving: Smooth Transitions Help Learning",
					"The Journal of Experimental Education",
					2002,
					"https://doi.org/10.1080/00220970209599510",
					"10.1080/00220970209599510",
					"One field experiment and two laboratory experiments tested how students transition from studying a full example to solving problems. The evidence favored gradual step removal on similar problems.",
					"context",
					"supports",
					checkedAt
				),
				researchSource(
					"Does working memory moderate the effect of fading on math performance?",
					"British Journal of Educational Psychology",
					2026,
					"https://doi.org/10.1111/bjep.12781",
					"10.1111/bjep.12781",
					"Sixth graders did three geometry homework assignments. The pooled comparison favored the two gradual-removal conditions, and working-memory scores did not clearly modify that comparison. First published online in 2025.",
					"context",
					"supports",
					checkedAt
				)
			]
		},
		referencesCheckedAt
	)
];
