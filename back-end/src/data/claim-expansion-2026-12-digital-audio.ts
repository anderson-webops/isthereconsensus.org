import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:00:55.000Z";
const topicSlug = "physics-and-chemistry";

export const digitalAudioClaims = [
	reviewedEntry({
		topicSlug,
		slug: "what-is-the-difference-between-audio-sample-rate-and-bit-depth",
		title: "What's the difference between audio sample rate and bit depth?",
		bottomLine: "Sample rate tells you how many times per second the audio signal is measured. Bit depth tells you how finely each measurement can represent the signal's level in a typical uncompressed recording.",
		stableCore: [
			"With suitable filtering, the highest frequency that a sampled signal can represent is just below half the sample rate.",
			"In integer PCM audio, adding a bit doubles the number of available levels for each sample. It does not add more samples per second."
		],
		openQuestions: [
			"What frequencies does the recording need to preserve?",
			"How much noise comes from the equipment compared with rounding each sample to an available level?"
		],
		whatWouldChangeMinds: ["Compare the spectrum and noise of the same test signal recorded at different sample rates and bit depths."],
		misconceptions: ["Sample rate and bit depth are separate settings. Higher values do not tell you by themselves whether a difference will be audible."],
		editorSummary: "Sample rate sets the time interval between samples; integer bit depth sets the number of levels each sample can represent.",
		population: "Digital audio represented as integer pulse-code modulation (PCM).",
		scope: "Distinguish time sampling from the rounding of signal levels.",
		excludedEvidence: ["Exclude compressed file bitrate and comparisons of listener preferences."],
		uncertainty: "The usable frequency range and noise floor also depend on filtering and recording equipment.",
		searchDatabases: ["University digital audio teaching materials and MDN audio references"],
		sources: [
			researchSource("Digital Audio", "University of California, Irvine", undefined, "https://music.arts.uci.edu/dobrian/digitalaudio.htm", "", "Explains how sample frequency and amplitude resolution describe different parts of digital audio representation.", "technical_reference", "supports", checkedAt),
			researchSource("Digital audio concepts", "MDN Web Docs", undefined, "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_concepts", "", "Explains sampling, quantization, bit depth and the Nyquist frequency.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-converting-mp3-to-flac-bring-back-lost-audio",
		title: "Can converting an MP3 to FLAC bring back lost audio?",
		bottomLine: "No. FLAC can preserve the samples you get when you decode the MP3. It cannot recover details that were discarded when the MP3 was made.",
		stableCore: [
			"MP3 is a lossy format: it can discard information from its input to reduce file size.",
			"A lossless FLAC file decodes to the same sample values that went into its encoder. If those values came from an MP3, they are the MP3 decoder's output."
		],
		openQuestions: [
			"Is a copy from before the MP3 encoding still available?",
			"Did the conversion software also resample or otherwise change the decoded audio before encoding the FLAC?"
		],
		whatWouldChangeMinds: ["Compare the original samples, the samples fed to the FLAC encoder and the decoded FLAC samples."],
		misconceptions: ["A larger file can preserve the decoded MP3 exactly without restoring any missing information."],
		editorSummary: "FLAC preserves its input samples. It cannot undo an earlier lossy conversion.",
		population: "Audio decoded from MP3 and saved as FLAC.",
		scope: "Distinguish lossless storage of decoded samples from recovery of an earlier recording.",
		excludedEvidence: ["Exclude remastering, audio restoration and listening tests."],
		uncertainty: "The audible effect of the earlier lossy conversion depends on the material and the encoder settings.",
		searchDatabases: ["IETF standards and Library of Congress format descriptions"],
		sources: [
			researchSource("Free Lossless Audio Codec (FLAC)", "Internet Engineering Task Force", 2024, "https://www.rfc-editor.org/rfc/rfc9639.html", "", "Defines FLAC as a lossless format for PCM audio and specifies how original sample values can be checked.", "technical_reference", "supports", checkedAt),
			researchSource("Guide to Audio Formats", "Library of Congress", undefined, "https://www.loc.gov/static/programs/national-recording-preservation-plan/documents/Digital-Audio-Types.pdf", "", "Uses MP3 and FLAC as examples of lossy and lossless compression, respectively.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-turning-down-the-volume-fix-a-clipped-recording",
		title: "Can turning down the volume fix a clipped recording?",
		bottomLine: "No, if the clipping is already in the recording. Turning it down makes the distortion quieter. It does not restore the parts of the waveform that were cut off.",
		stableCore: [
			"Hard clipping can turn different peak levels into the same maximum or minimum value. The clipped samples no longer tell you how high or low the original peaks were.",
			"If the recording is intact and the clipping happens only during playback, reducing the level before the overloaded stage can prevent that playback distortion."
		],
		openQuestions: [
			"Was the waveform clipped during recording, or is a later stage being overloaded?",
			"Is there an unclipped copy or another recording of the same sound?"
		],
		whatWouldChangeMinds: ["Compare the waveform before and after the stage that appears to be clipping."],
		misconceptions: ["Restoration software can estimate missing peaks; it cannot read their exact original values from the clipped samples."],
		editorSummary: "Attenuation can prevent clipping downstream but cannot reconstruct peaks already cut off in a recording.",
		population: "Digital recordings with hard clipping or playback suspected of clipping.",
		scope: "Distinguish reducing the level before an overload from reducing it after clipping has changed the signal.",
		excludedEvidence: ["Exclude ratings of restoration tools and cases where a floating-point file retains samples above nominal full scale."],
		uncertainty: "The amount of audible distortion and the quality of any restoration depend on the signal and how much was clipped.",
		searchDatabases: ["ITU audio engineering reports and Audacity audio references"],
		sources: [
			researchSource("Audio levels and loudness", "International Telecommunication Union", 2011, "https://www.itu.int/dms_pub/itu-r/opb/rep/r-rep-bs.2054-2-2011-pdf-e.pdf", "", "Describes digital audio's full-scale level and the need for headroom to avoid overload.", "technical_reference", "supports", checkedAt),
			researchSource("Digital Audio Fundamentals", "Audacity Manual", undefined, "https://manual.audacityteam.org/man/digital_audio.html", "", "Explains how samples exceeding the recording range are clipped to the maximum value and why lowering the input can prevent distortion.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
