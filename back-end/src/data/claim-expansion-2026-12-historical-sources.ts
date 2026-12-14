import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:37:15.000Z";
const topicSlug = "historical-case-studies";

export const historicalSourcesClaims = [
	reviewedEntry({
		topicSlug,
		slug: "is-a-primary-source-always-more-accurate-than-a-secondary-source",
		title: "Is a primary source always more accurate than a secondary source?",
		bottomLine: "No. A primary source gives direct evidence for the question being asked, but its creator may have seen only part of an event, made a mistake or had a reason to present it a certain way. A later account can compare several records and sometimes establish more.",
		stableCore: [
			"A letter is direct evidence of what its author wrote. It may be weaker evidence for events the author heard about from others.",
			"A later historian's account can show how different sources fit together, but its conclusions still depend on the sources and how the historian interprets them."
		],
		openQuestions: [
			"What could the creator have known firsthand?",
			"Does the later work show which records support its account?"
		],
		whatWouldChangeMinds: ["Compare independent records from different vantage points and check the reasoning used to reconcile them."],
		misconceptions: ["Primary describes a source's relationship to the research question, not a ranking of its truthfulness."],
		editorSummary: "Primary sources and secondary analyses provide different kinds of evidence; both require evaluation.",
		population: "Historical research based on documents, objects and later interpretations.",
		scope: "Distinguish direct evidence from accuracy and completeness.",
		excludedEvidence: ["Exclude deciding whether a specific historical allegation is true without examining its sources."],
		uncertainty: "The strength of a source changes with the question asked and the availability of independent evidence.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Getting Started with Primary Sources", "Library of Congress", undefined, "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/", "", "Explains how original materials function as primary sources and encourages comparison with other sources.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding Perspective in Primary Sources", "U.S. National Archives", undefined, "https://www.archives.gov/files/education/lessons/document-analysis/english/understanding-perspective-in-primary-sources.pdf", "", "Shows how a primary record can support one perspective while leaving other perspectives unrepresented.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-several-old-newspapers-printing-the-same-story-confirm-it-independently",
		title: "Do several old newspapers printing the same story confirm it independently?",
		bottomLine: "Not if they copied the story from one another or used the same original report. Multiple printings can show that a claim circulated widely without showing that multiple reporters checked it independently.",
		stableCore: [
			"Identical wording, the same unusual error and a shared credit line can point to a common source. Editors sometimes shortened or rewrote copied reports.",
			"A set of reprints can help trace how a story spread even when it adds little evidence that the reported event happened as described."
		],
		openQuestions: [
			"What is the earliest surviving version you can locate?",
			"Do any reports name different eyewitnesses or cite different records?"
		],
		whatWouldChangeMinds: ["Compare exact wording, dates and credits, then look for accounts based on separately documented observations."],
		misconceptions: ["Counting newspaper titles can overstate the number of independent sources."],
		editorSummary: "Repeated publication can establish circulation without independently corroborating what a story says.",
		population: "Historical newspapers that reprinted or exchanged material.",
		scope: "Separate the origin of a report from the number of places it appeared.",
		excludedEvidence: ["Exclude assuming copying from resemblance alone without checking dates and context."],
		uncertainty: "The earliest known printing may not be the original, and later editions can change the text.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Reprinting, Circulation, and the Network Author in Antebellum Newspapers", "American Literary History", 2015, "https://doi.org/10.1093/alh/ajv028", "10.1093/alh/ajv028", "Documents the exchange and circulation of reports across antebellum U.S. newspapers.", "landmark_study", "supports", checkedAt),
			researchSource("The Viral Texts Project", "Viral Texts Project", undefined, "https://viraltexts.org/", "", "Traces networks of reprinted texts across newspaper and magazine collections.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-might-an-old-newspaper-search-miss-a-word-thats-on-the-page",
		title: "Why might an old newspaper search miss a word that's on the page?",
		bottomLine: "The search often looks at text made by software from the page image. If the software misreads a faded letter, unusual typeface or broken line, the printed word can be there even though the search does not find it.",
		stableCore: [
			"Optical character recognition, or OCR, produces a searchable text layer that can differ from the scanned page.",
			"Not every issue or page from every title was digitized. Checking coverage and checking transcription errors are two separate steps."
		],
		openQuestions: [
			"Are the relevant title, issue and page in the collection?",
			"Can a variant spelling or a different word from the same passage find the image?"
		],
		whatWouldChangeMinds: ["Browse the issue images and compare a known printed phrase with the OCR text behind the search."],
		misconceptions: ["A missing keyword result does not by itself prove the word was never printed."],
		editorSummary: "Keyword searches can miss printed material because of OCR errors or gaps in digitization.",
		population: "Digitized historical newspaper collections using machine-generated text.",
		scope: "Explain false negatives in historical newspaper search.",
		excludedEvidence: ["Exclude treating an unverified OCR snippet as an exact quotation."],
		uncertainty: "Detection depends on print and scan quality, indexing and confirmed collection coverage.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Chronicling America: Frequently Asked Questions", "Library of Congress", undefined, "https://guides.loc.gov/chronicling-america/frequently-asked-questions", "", "Explains how image quality and unusual typography can cause OCR and keyword-search errors.", "technical_reference", "supports", checkedAt),
			researchSource("About This Collection: Chronicling America", "Library of Congress", undefined, "https://www.loc.gov/collections/chronicling-america/about-this-collection/", "", "Describes the collection as selected digitized newspaper pages rather than a complete archive of all papers.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-gap-in-the-historical-record-mean-the-event-did-not-happen",
		title: "Does a gap in the historical record mean the event did not happen?",
		bottomLine: "Not by itself. An event may never have been recorded, or its record may have been lost or deliberately left out of the collection. A missing record is stronger evidence when you can show that such events were normally recorded and that the relevant records survived.",
		stableCore: [
			"Archives preserve selected records. An agency or organization can create many more records than it keeps permanently.",
			"What a collection lacks can reflect who was recorded, what institutions saved and what survived, rather than how common an event was."
		],
		openQuestions: [
			"Who would normally have recorded this kind of event?",
			"How complete are the surviving records for that place and time?"
		],
		whatWouldChangeMinds: ["Check the record series, its retention history and independent sources, then judge how likely the event was to leave a surviving trace."],
		misconceptions: ["An absence in one collection cannot establish a general absence without evidence about its coverage."],
		editorSummary: "Missing records can be informative only in light of how records were created and retained.",
		population: "Historical inquiries based on incomplete surviving records.",
		scope: "Separate archival absence from proof of non-occurrence.",
		excludedEvidence: ["Exclude assuming deliberate suppression simply because a record is absent."],
		uncertainty: "The more complete and relevant the surviving record, the more informative an absence may be.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("NARA Appraisal and Approval", "U.S. National Archives", undefined, "https://www.archives.gov/records-mgmt/scheduling/nara-review", "", "Documents how the U.S. National Archives selects which federal records merit permanent retention.", "technical_reference", "supports", checkedAt),
			researchSource("Using the National Archives Catalog", "U.S. National Archives", undefined, "https://www.archives.gov/research/catalog/help/using", "", "Explains what the National Archives acquires and how records are organized and described for access.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-finding-aid-list-a-folder-without-listing-every-document-in-it",
		title: "Can a finding aid list a folder without listing every document in it?",
		bottomLine: "Yes. A finding aid describes how an archival collection is organized. It may list groups of records, boxes or folders without naming each letter or person mentioned inside.",
		stableCore: [
			"Records can be organized first by collection, then by series, subseries and container. The most detailed description varies by collection.",
			"A catalog description can be online even if the documents it describes must be consulted in a reading room."
		],
		openQuestions: [
			"What level of description does the finding aid provide?",
			"Which box or folder could contain the relevant document even if its name is absent?"
		],
		whatWouldChangeMinds: ["Check how the material is arranged and compare the folder description with the documents themselves or an archivist's inventory."],
		misconceptions: ["A person missing from the finding aid may still be mentioned in the original material."],
		editorSummary: "A collection guide locates groups of records but need not index every document or name.",
		population: "Archival finding aids and inventories of physical or digital records.",
		scope: "Explain how hierarchical description differs from item-level indexing.",
		excludedEvidence: ["Exclude claims about access restrictions for a particular collection."],
		uncertainty: "The level of detail and completeness differs across collections and repositories.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Understanding Finding Aids", "Library of Congress", undefined, "https://guides.loc.gov/finding-aids/understanding", "", "Defines a finding aid and explains that special collections are often described in groups rather than item by item.", "technical_reference", "supports", checkedAt),
			researchSource("Navigating Finding Aids", "Library of Congress", undefined, "https://guides.loc.gov/finding-aids/navigating", "", "Shows how collection descriptions lead through series and containers to available items.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-date-on-a-historic-photo-record-tell-when-the-scene-was-photographed",
		title: "Does the date in a historic photo record tell when the scene was photographed?",
		bottomLine: "Sometimes. A catalog date can refer to the exposure, a later print, a publication or the creation of the image being cataloged. Read the collection's field definitions before treating a date as when the original scene was photographed.",
		stableCore: [
			"A photograph can be copied, printed or published years after the original was made. The digital reproduction can be later still.",
			"A date range or a date in brackets can reflect an estimate based on evidence such as captions, the maker's working years or the type of photographic material."
		],
		openQuestions: [
			"Is the catalog describing a negative, a print or a reproduction?",
			"Does the item have an original dated caption, or is the date an estimate?"
		],
		whatWouldChangeMinds: ["Compare collection-specific catalog notes with the original caption, physical format and any independently dated copy."],
		misconceptions: ["An exact date attached to a scan or print need not date the scene it shows."],
		editorSummary: "The meaning of a catalog date depends on the object and the field being described.",
		population: "Catalog records for historical photographs and reproductions.",
		scope: "Distinguish exposure dates from dates for prints, publications and cataloged derivatives.",
		excludedEvidence: ["Exclude authenticating or assigning a date to a particular photograph without its supporting records."],
		uncertainty: "Collections use different conventions, and some images can only be dated to a broad interval.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Detroit Publishing Company: Cataloging the Collection", "Library of Congress", undefined, "https://www.loc.gov/pictures/collection/det/cataloging.html", "", "Explains that its cataloged creation date can differ from the period depicted and describes evidence used for estimated dates.", "technical_reference", "supports", checkedAt),
			researchSource("Farm Security Administration and Office of War Information: Cataloging the Collection", "Library of Congress", undefined, "https://www.loc.gov/pictures/static/data/fsa/resources/cataloging.html", "", "Provides an example of a collection where the creation field normally dates the exposure and missing captions produce broad date ranges.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-two-oral-history-interviews-disagree-about-the-same-event",
		title: "Why can two oral history interviews disagree about the same event?",
		bottomLine: "People experience events from different positions and remember them from the perspective of later years. Two interviews can therefore differ on details while still showing how different people understood the event.",
		stableCore: [
			"An interview reflects the narrator's experience and the questions and context of the interview itself.",
			"A date or sequence can be checked against other sources. Differences in emphasis or meaning can be historically useful even when the exact sequence remains uncertain."
		],
		openQuestions: [
			"Where was each person during the event and when were they interviewed?",
			"Which details can be checked against independent records, and which describe personal experience?"
		],
		whatWouldChangeMinds: ["Compare the complete interviews and their context with corroborating documents or other observations."],
		misconceptions: ["A discrepancy does not automatically show deliberate lying or make either interview worthless."],
		editorSummary: "Oral histories preserve experienced and remembered events; factual details and personal interpretations can require different kinds of evaluation.",
		population: "Recorded oral history interviews about shared events.",
		scope: "Explain disagreement without discrediting first-person testimony as a whole.",
		excludedEvidence: ["Exclude judgments about the truthfulness of a named narrator without supporting evidence."],
		uncertainty: "Memory, prompts and unequal access to contemporaneous records can limit agreement about particular details.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("OHA Core Principles", "Oral History Association", undefined, "https://oralhistory.org/oha-core-principles/", "", "Describes oral history as a memory-based account shaped by personal and social context.", "technical_reference", "supports", checkedAt),
			researchSource("OHA Guidelines for the Evaluation of Oral Historians", "Oral History Association", undefined, "https://oralhistory.org/oha-guidelines-for-the-evaluation-of-oral-historians/", "", "Recognizes subjectivity and describes how oral historians evaluate interviews.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-transcription-change-how-a-historical-document-reads",
		title: "Can a transcription change how a historical document reads?",
		bottomLine: "Yes. A transcription turns a document into readable text, and editors may handle spelling, crossed-out words, line breaks and unclear handwriting differently. A transcription can be accurate for searching while leaving out visual details that matter to another question.",
		stableCore: [
			"A transcription can preserve unusual spellings while adding a correction in brackets or in a separate field. An edited version might instead display a normalized reading.",
			"Layout, placement, handwriting and additions can carry information that ordinary plain text does not preserve."
		],
		openQuestions: [
			"Does the edition mark supplied, normalized or illegible text?",
			"Is punctuation or page layout part of the historical evidence being examined?"
		],
		whatWouldChangeMinds: ["Compare the disputed wording with the page image and the project's transcription conventions."],
		misconceptions: ["A printed transcription is not automatically a full visual reproduction of the source."],
		editorSummary: "Transcriptions preserve different features depending on their rules and intended use.",
		population: "Historical document transcripts and searchable text editions.",
		scope: "Explain the difference between transcription choices and the source image.",
		excludedEvidence: ["Exclude choosing a single transcription standard for every archival project."],
		uncertainty: "A source can remain hard to read even when multiple careful transcripts are available.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Transcription Tips", "U.S. National Archives", undefined, "https://www.archives.gov/citizen-archivist/transcribe/tips", "", "Explains how the National Archives marks uncertainty, preserves spelling and prioritizes searchability over replicating layout.", "technical_reference", "supports", checkedAt),
			researchSource("TEI Guidelines: Regularization and Normalization", "Text Encoding Initiative Consortium", undefined, "https://tei-c.org/Vault/P5/2.0.0/doc/tei-p5-doc/en/html/CO.html#CONONO", "", "Distinguishes original readings from corrected and regularized forms in a text edition.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-provenance-tell-you-about-a-museum-object",
		title: "What does provenance tell you about a museum object?",
		bottomLine: "Provenance is the record of where an object came from and who owned or held it over time. It can help explain how the object reached a museum and support an attribution, but gaps leave parts of that history uncertain.",
		stableCore: [
			"Catalogues, receipts, correspondence and marks on the object can support different links in the chain.",
			"A gap means that ownership or custody for that period is not documented. It does not by itself prove lawful or unlawful transfer, or establish that the object is a forgery."
		],
		openQuestions: [
			"Which links come from independent contemporary records?",
			"Do older records clearly identify the same object, rather than a similar one?"
		],
		whatWouldChangeMinds: ["Compare ownership documents and physical identifying details, and keep dates or transitions marked uncertain where evidence is missing."],
		misconceptions: ["A museum acquisition date does not establish the object's complete prior history."],
		editorSummary: "Provenance records an object's origin and custody; gaps identify what remains unverified.",
		population: "Museum objects and artworks with documented or incomplete ownership histories.",
		scope: "Explain what provenance research can support without asking it to settle every question about an object.",
		excludedEvidence: ["Exclude legal title determinations and attribution of a particular item."],
		uncertainty: "Ownership histories can remain incomplete after careful research.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Provenance", "Smithsonian National Collections Program", undefined, "https://ncp.si.edu/provenance", "", "Defines provenance and explains how documentation gaps affect authentication and attribution work.", "technical_reference", "supports", checkedAt),
			researchSource("Research on Museum Collection Provenance", "Getty Museum", undefined, "https://www.getty.edu/museum/provenance/", "", "Explains which ownership, location and sales details a provenance record can include and why gaps persist.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-boundary-on-an-old-map-prove-who-controlled-the-territory",
		title: "Does a boundary on an old map prove who controlled the territory?",
		bottomLine: "No. A boundary can show what a mapmaker believed, claimed or was asked to depict. To establish who actually governed or controlled an area, compare the map with independent records about administration, settlement or events on the ground.",
		stableCore: [
			"The map's date, maker, intended audience and legend help distinguish a survey, a proposed boundary and a political claim.",
			"A line's appearance can reflect the scale or purpose of the map. A precise-looking line is not necessarily precise evidence about what happened on the ground."
		],
		openQuestions: [
			"Was the map produced to document existing conditions or advocate a proposed boundary?",
			"What independent records describe how the area was administered at the same time?"
		],
		whatWouldChangeMinds: ["Compare maps from different creators with dated records of policy and practice, allowing for differences in purpose and scale."],
		misconceptions: ["A contemporary map can be strong evidence that a claim was made without proving that it was enforced."],
		editorSummary: "Maps are evidence of a representation that should be compared with other records before inferring control.",
		population: "Historical maps showing geographic or political boundaries.",
		scope: "Explain how to interpret map claims without adjudicating a specific dispute.",
		excludedEvidence: ["Exclude modern legal boundary advice and drawing an inference from one map alone."],
		uncertainty: "Competing sources can leave control and boundary location uncertain, especially when records are incomplete.",
		searchDatabases: ["Archival collection guides, historical methods standards and historical scholarship"],
		sources: [
			researchSource("Analyze a Map", "U.S. National Archives", undefined, "https://www.archives.gov/education/lessons/worksheets/analyze-a-map-intermediate", "", "Guides readers to identify the legend, maker, date and purpose and compare with other historical documents.", "technical_reference", "supports", checkedAt),
			researchSource("Teacher's Guide: Analyzing Maps", "Library of Congress", undefined, "https://www.loc.gov/static/programs/teachers/getting-started-with-primary-sources/documents/Analyzing_Maps.pdf", "", "Treats maps as sources shaped by audience, purpose and what their creators knew.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
