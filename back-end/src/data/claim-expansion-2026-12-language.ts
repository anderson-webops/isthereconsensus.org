import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:23:00.000Z";
const topicSlug = "language-and-communication";
const referenceRecords = ["Publisher and institutional records", "Crossref publication and update records"];

export const languageClaims = [
	reviewedEntry({
		topicSlug,
		slug: "is-sign-language-the-same-everywhere",
		title: "Is sign language the same everywhere?",
		bottomLine: "No. Communities use different sign languages, with their own vocabulary and grammar. American Sign Language (ASL) and British Sign Language (BSL) are distinct languages, even though English is widely spoken in both countries.",
		stableCore: [
			"ASL has its own grammar. It does not simply replace English words with hand signs.",
			"Sign languages have their own histories. The language used by a signing community cannot be inferred from the main spoken language nearby."
		],
		openQuestions: [
			"How well do signers of particular languages understand one another without prior contact?",
			"How do regional varieties change when signers interact frequently across regions?"
		],
		whatWouldChangeMinds: ["Historical records and direct comprehension studies can refine which languages are related and how well their users understand one another."],
		misconceptions: ["Sharing a spoken language does not mean two countries share a sign language."],
		editorSummary: "ASL and BSL are distinct languages with different histories.",
		population: "Established sign languages used by signing communities.",
		scope: "Distinguish natural sign languages from the idea of one universal signed language.",
		excludedEvidence: ["Exclude improvised gestures and systems that manually encode a spoken language."],
		uncertainty: "Differences between named languages are established; mutual comprehension varies with the language pair and the signers' experience.",
		searchDatabases: referenceRecords,
		sources: [
			researchSource("What Is American Sign Language?", "National Institute on Deafness and Other Communication Disorders", undefined, "https://www.nidcd.nih.gov/health/american-sign-language", "", "The institute describes ASL as a natural language with distinct grammar and gives BSL as an example of a different sign language.", "technical_reference", "supports", checkedAt),
			researchSource("Ten Things You Should Know About Sign Languages", "Current Directions in Psychological Science", 2023, "https://doi.org/10.1177/09637214231173071", "10.1177/09637214231173071", "The review describes how sign languages differ in their structures and linguistic histories.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-you-guess-the-meaning-of-a-sign-by-looking",
		title: "Can you guess the meaning of a sign just by looking?",
		bottomLine: "Sometimes. A sign may look like the action or object it refers to, but the resemblance often becomes clear only after you learn what the sign means. Looking at a sign is usually not enough to know its meaning.",
		stableCore: [
			"Linguists call a resemblance between a sign and its meaning iconicity. Recognizing the resemblance after hearing the meaning is a different task from guessing the meaning without help.",
			"In an experiment with isolated ASL signs, people who did not know ASL guessed some signs much more often than others. Knowing what kind of movement or object a sign depicts can matter."
		],
		openQuestions: [
			"How much does seeing a sign in a conversation improve first guesses?",
			"How much do shared cultural experiences affect which signs people can guess?"
		],
		whatWouldChangeMinds: ["Comparable studies across sign languages that measure unaided guesses separately from judgments made after people learn the meaning."],
		misconceptions: ["A sign can resemble its meaning without making that meaning obvious to someone who has never seen it."],
		editorSummary: "A visual resemblance can help, but it does not make a sign's meaning obvious.",
		population: "Viewers without prior knowledge of the sign language, primarily in experiments using isolated ASL signs.",
		scope: "Distinguish free guesses of a sign's meaning from ratings made after the meaning is supplied.",
		excludedEvidence: ["Do not generalize isolated-sign tasks to comprehension of an entire signed conversation."],
		uncertainty: "Guessing rates depend on which signs are tested, how answers are scored and what clues viewers receive.",
		searchDatabases: referenceRecords,
		sources: [
			researchSource("One grammar or two? Sign Languages and the Nature of Human Language", "WIREs Cognitive Science", 2014, "https://doi.org/10.1002/wcs.1297", "10.1002/wcs.1297", "This technical overview distinguishes recognizable visual resemblance from being able to infer the intended meaning without being told.", "technical_reference", "supports", checkedAt),
			researchSource("The perceived mapping between form and meaning in American Sign Language depends on linguistic knowledge and task: evidence from iconicity and transparency judgments", "Language and Cognition", 2019, "https://doi.org/10.1017/langcog.2019.18", "10.1017/langcog.2019.18", "Experiments compared iconicity judgments and tested unaided meaning guesses for 430 ASL signs.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-bilingual-children-mix-languages-in-one-sentence",
		title: "Why do bilingual children mix languages in one sentence?",
		bottomLine: "Mixing languages is a normal part of bilingual speech. A child might use a word that comes to mind more easily or follow the way people around them talk. Mixing alone does not show that the child cannot tell the languages apart.",
		stableCore: [
			"Children may know a word in one language before they learn its counterpart in the other. Using the word they know helps them keep the conversation going.",
			"In a small study of young French-English bilingual children, the children changed some of their language choices when speaking with someone who used only one of their languages. How much they changed varied."
		],
		openQuestions: [
			"How much does the mix of languages children hear at school and at home affect when they switch?",
			"How does the reason for switching change as a child's vocabulary grows in each language?"
		],
		whatWouldChangeMinds: ["Studies following children across a wider range of language pairs and settings, with separate measures of vocabulary and choice of language partner."],
		misconceptions: ["Using a word from the other language is not, on its own, evidence of a language disorder."],
		editorSummary: "Young bilingual speakers sometimes draw on both languages to keep a conversation going.",
		population: "Young children learning and using two spoken languages.",
		scope: "Explain ordinary language mixing in conversation and what it can tell us about a child's language choices.",
		excludedEvidence: ["Exclude clinical diagnosis and comparisons of which home language routines produce the best outcomes."],
		uncertainty: "The frequency and causes of mixing differ by child, partner, setting and stage of language development.",
		searchDatabases: referenceRecords,
		sources: [
			researchSource("Learning More Than One Language", "American Speech-Language-Hearing Association", undefined, "https://www.asha.org/public/speech/development/learning-more-than-one-language/", "", "The professional association describes mixing as a common feature of learning and using more than one language.", "technical_reference", "supports", checkedAt),
			researchSource("Bilingualism in the Early Years: What the Science Says", "Learning Landscapes", 2013, "https://pmc.ncbi.nlm.nih.gov/articles/PMC6168212/", "", "The review discusses word availability, community practices and early sensitivity to the language a conversation partner uses.", "context", "supports", checkedAt),
			researchSource("Talking with strangers: A study of bilingual children's communicative competence", "Applied Psycholinguistics", 1996, "https://doi.org/10.1017/S0142716400008183", "10.1017/S0142716400008183", "The study observed children making different degrees of accommodation to a monolingual conversation partner.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-speech-with-a-strong-accent-still-be-easy-to-understand",
		title: "Can speech with a strong accent still be easy to understand?",
		bottomLine: "Yes. Listeners can notice a strong accent and still understand the words clearly. An accent can affect how easy speech is to follow, but the strength of the accent alone cannot tell you how much a listener will understand.",
		stableCore: [
			"Researchers use different tasks to measure how strong an accent sounds, how easy the speech feels to follow and how many words listeners actually recognize.",
			"In one study, listeners recognized many words even in some samples they rated as heavily accented. A later synthesis found that listeners use partly different speech cues to judge accent and ease of understanding."
		],
		openQuestions: [
			"How do these relationships change when people talk in noise rather than hearing clean recordings?",
			"How much does experience with a particular accent change the gap between rating its strength and understanding the speech?"
		],
		whatWouldChangeMinds: ["Studies pairing word recognition and listener ratings across more languages, speaking tasks and listener backgrounds."],
		misconceptions: ["A noticeable accent need not prevent clear communication."],
		editorSummary: "The strength of an accent and the ease of understanding it are related but distinct.",
		population: "Listeners evaluating adults speaking a second language, with much of the cited research on English.",
		scope: "Separate accent ratings, perceived ease and word recognition in second-language speech.",
		excludedEvidence: ["Exclude judgments about the speaker's competence, and do not treat ratings by one listener group as universal."],
		uncertainty: "The size of the gap depends on the speaker, listener and task. These sources do not give one expected gap across all languages and situations.",
		searchDatabases: ["Consensus.app targeted paper search", ...referenceRecords],
		sources: [
			researchSource("Foreign Accent, Comprehensibility, and Intelligibility in the Speech of Second Language Learners", "Language Learning", 1995, "https://doi.org/10.1111/j.1467-1770.1995.tb00963.x", "10.1111/j.1467-1770.1995.tb00963.x", "Listeners rated English clips and transcribed them, revealing that heavily accented speech could still be intelligible.", "landmark_study", "supports", checkedAt),
			researchSource("What Characterizes Comprehensible and Native-like Pronunciation Among English-as-a-Second-Language Speakers? Meta-Analyses of Phonological, Rater, and Instructional Factors", "TESOL Quarterly", 2021, "https://doi.org/10.1002/tesq.3027", "10.1002/tesq.3027", "The meta-analyses found that some speech features were related differently to perceived ease and accent ratings.", "meta_analysis", "supports", checkedAt)
		]
	}, checkedAt)
];
