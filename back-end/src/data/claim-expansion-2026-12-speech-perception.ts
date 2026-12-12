import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:26:00.000Z";
const topicSlug = "language-and-communication";
const referenceRecords = ["Publisher and institutional records", "Crossref publication and update records"];
const originalVisualSpeechStudy = researchSource("Visual Contribution to Speech Intelligibility in Noise", "The Journal of the Acoustical Society of America", 1954, "https://doi.org/10.1121/1.1907309", "10.1121/1.1907309", "This landmark experiment compared word recognition with and without a view of the talker. The publisher records an erratum; the summary relies on later results for the direction of the benefit and does not quote the original effect size.", "landmark_study", "context", checkedAt);

export const speechPerceptionClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-listeners-get-used-to-an-unfamiliar-accent-quickly",
		title: "Can listeners get used to an unfamiliar accent quickly?",
		bottomLine: "Yes. In experiments, listeners sometimes processed accented speech faster after hearing just a few sentences. The benefit can carry over to a new speaker with a similar accent, but it does not necessarily carry over to a different accent.",
		stableCore: [
			"English-speaking listeners initially took longer to respond after hearing unfamiliar accented sentences. That delay got smaller within a minute in one set of experiments.",
			"In a later study, practice with one accent helped people transcribe words from new speakers with a similar accent. Practicing with a different accent was less helpful."
		],
		openQuestions: [
			"How long does the benefit of brief exposure last without further conversation?",
			"How does background noise change how quickly listeners adjust?"
		],
		whatWouldChangeMinds: ["Experiments comparing immediate and delayed comprehension for new speakers across more languages and listening settings."],
		misconceptions: ["Getting better at understanding a particular accent does not mean it has become less noticeable."],
		editorSummary: "Listeners can adjust quickly to unfamiliar pronunciation, with benefits that depend on the speech they hear next.",
		population: "Listeners in controlled experiments with accented English sentences or words.",
		scope: "Assess a listener's adjustment after brief exposure to a speaker or accent.",
		excludedEvidence: ["Exclude long-term language learning and changes in the speaker's own pronunciation."],
		uncertainty: "The time and size of the benefit vary with the task, listeners and speakers. The experiments do not establish a universal adaptation time.",
		searchDatabases: ["Consensus.app targeted paper search", ...referenceRecords],
		sources: [
			researchSource("Rapid adaptation to foreign-accented English", "The Journal of the Acoustical Society of America", 2004, "https://doi.org/10.1121/1.1815131", "10.1121/1.1815131", "The foundational experiments measured response times and observed adaptation after brief exposure to Spanish- or Chinese-accented English.", "landmark_study", "supports", checkedAt),
			researchSource("Specificity and generalization in perceptual adaptation to accented speech", "The Journal of the Acoustical Society of America", 2019, "https://doi.org/10.1121/1.5110302", "10.1121/1.5110302", "Listeners transcribed words more accurately when training and test accents matched, even when the speakers differed.", "context", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-listening-practice-help-you-hear-new-speech-sounds",
		title: "Can listening practice help you hear unfamiliar speech sounds in another language?",
		bottomLine: "Yes. Practicing with recordings from several speakers can help learners tell unfamiliar speech sounds apart. Some gains carry over to voices or words the learner did not practice with. This evidence is about hearing the differences, rather than speaking more clearly.",
		stableCore: [
			"In a typical exercise, learners hear examples from several speakers, choose which sound they heard and receive feedback. Hearing different voices gives them more than one example of each sound.",
			"A review of 79 studies found better performance on perception tests after training, including in comparisons with control groups. Some gains lasted after training and extended to unfamiliar test material."
		],
		openQuestions: [
			"For a given sound pair, how many voices and practice sessions are needed for gains to carry over?",
			"How much do gains on sound-identification tasks help listeners follow everyday conversations?"
		],
		whatWouldChangeMinds: ["Trials comparing matched amounts of practice and measuring delayed recognition of new words from new speakers in conversation."],
		misconceptions: ["Success on a sound-identification test does not establish that learners can produce those sounds reliably in conversation."],
		editorSummary: "Practice with multiple voices improves recognition of unfamiliar speech sounds, with some transfer beyond the practice material.",
		population: "Second-language learners practicing selected consonants, vowels, tones or other sound contrasts.",
		scope: "Assess perception after training with varied examples, including retention and transfer on listening tests.",
		excludedEvidence: ["Exclude classroom pronunciation grades and speech production outcomes as measures of listening gains."],
		uncertainty: "Effects vary with the sound, training format, test and learner. Comparisons with control groups do not settle the optimal amount of voice variety.",
		searchDatabases: ["Consensus.app targeted paper search", ...referenceRecords],
		sources: [
			researchSource("High variability phonetic training (HVPT): A meta-analysis of L2 perceptual training studies", "Studies in Second Language Acquisition", 2025, "https://doi.org/10.1017/S0272263125100879", "10.1017/S0272263125100879", "The synthesis reviewed 79 studies and reported gains in perception, retention and some transfer to new test material.", "meta_analysis", "supports", checkedAt),
			researchSource("A Meta-Analysis of Second Language Phonetic Training: Exploring Overall Effect and Moderating Factors", "Journal of Speech, Language, and Hearing Research", 2025, "https://doi.org/10.1044/2024_JSLHR-24-00432", "10.1044/2024_JSLHR-24-00432", "A broader synthesis of phonetic training supplies context on differences among training approaches and learner groups.", "meta_analysis", "context", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-seeing-a-speakers-face-help-you-hear-in-noise",
		title: "Does seeing a speaker's face help you follow speech in noise?",
		bottomLine: "Yes. Seeing a talker's mouth move can help you recognize words that background noise partly covers. The benefit depends on how clearly you can see the face and how much of the speech is still audible.",
		stableCore: [
			"The movements of the lips and jaw provide clues about the sounds a person is making. Those clues can narrow down what you heard.",
			"Experiments comparing sound alone with sound plus a view of the speaker often find better word or sentence recognition when the listener can see the speaker."
		],
		openQuestions: [
			"How much does the benefit shrink when the face is small or poorly lit?",
			"How does the benefit change when several people speak at once and you have to choose whose face to watch?"
		],
		whatWouldChangeMinds: ["Comparisons using the same recordings with and without a visible face across realistic noise levels and conversation settings."],
		misconceptions: ["Understanding more words while watching a speaker does not mean you could read the whole conversation from their lips alone."],
		editorSummary: "A view of the speaker gives listeners speech cues that can help when sound is partly masked.",
		population: "Listeners hearing speech against background noise with or without a synchronized view of the speaker.",
		scope: "Compare recognition of speech when a matching visual signal is available versus sound alone.",
		excludedEvidence: ["Exclude silent lipreading as the comparison of interest and studies that deliberately pair mismatched speech and video."],
		uncertainty: "The size of the benefit depends on the speech, background noise, quality of the view and individual listener.",
		searchDatabases: referenceRecords,
		sources: [
			researchSource("Enhancing Speech Intelligibility: Interactions Among Context, Modality, Speech Style, and Masker", "Journal of Speech, Language, and Hearing Research", 2014, "https://doi.org/10.1044/JSLHR-H-13-0076", "10.1044/JSLHR-H-13-0076", "Listeners recognized sentences better with a view of the speaker, with performance also depending on the competing sound and other speech cues.", "context", "supports", checkedAt),
			researchSource("Audiovisual speech perception: Moving beyond McGurk", "The Journal of the Acoustical Society of America", 2022, "https://doi.org/10.1121/10.0015262", "10.1121/10.0015262", "The review discusses later evidence for the benefit of matching speech and vision in noisy conditions.", "context", "supports", checkedAt),
			{
				...originalVisualSpeechStudy,
				citationStatus: "corrected",
				statusSources: [
					...originalVisualSpeechStudy.statusSources ?? [],
					"https://doi.org/10.1121/1.1907384"
				]
			}
		]
	}, checkedAt)
];
