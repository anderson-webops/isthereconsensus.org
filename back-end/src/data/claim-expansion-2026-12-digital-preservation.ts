import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:26:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function preservationEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "historical-case-studies",
		searchDatabases: ["Library of Congress digital collections and web archives, National Archives preservation documentation, and the Digital Preservation Coalition handbook"],
		excludedEvidence: ["Exclude claims about the completeness of individual captures or collections without evidence specific to those records."]
	}, checkedAt);
}

export const digitalPreservationClaims = [
	preservationEntry({
		slug: "does-a-matching-checksum-prove-who-created-a-file",
		title: "Does a matching checksum prove who created a file?",
		bottomLine: "No. It gives evidence that the checked bytes match the bytes used to make a trusted earlier checksum. The checksum alone does not identify an author or say what happened before the earlier value was recorded. For that, look for custody records or other evidence about the file's origin.",
		stableCore: ["Fixity checks compare bytes over time.", "Authorship requires separate evidence about the file's origin."],
		openQuestions: ["What is the source of the reference checksum?", "Who documented the file's origin and transfers?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["Authorship requires separate evidence about the file's origin."],
		editorSummary: "Fixity checks compare bytes over time. Authorship requires separate evidence about the file's origin.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "What is the source of the reference checksum?",
		uncertainty: "The strength of the comparison depends on the checksum algorithm and the trustworthiness of the reference value.",
		sources: [
			reference("Glossary", "Library of Congress", "https://www.loc.gov/programs/digital-collections-management/glossary/", "Defines digital preservation terms, including fixity, bit-level preservation, and format migration."),
			reference("Digital Preservation Strategy 2022–2026", "National Archives and Records Administration", "https://www.archives.gov/files/preservation/digital-preservation/digital-preservation-strategy-2022-2026.pdf#page=5", "Documents archival checksums, preservation events, and long-term stewardship.")
		]
	}),
	preservationEntry({
		slug: "can-a-checksum-repair-a-corrupted-archive-file",
		title: "Can a checksum repair a corrupted archive file?",
		bottomLine: "No. A mismatch can flag that a file changed. It does not contain the missing or damaged bytes. An archive can use the original checksum to help check an intact replacement from a separate copy.",
		stableCore: ["A checksum can help detect change and verify a replacement.", "Recovery requires a separate source of the original data."],
		openQuestions: ["Is there an independent copy that matches the reference checksum?", "What evidence indicates that the candidate copy is intact?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["Recovery requires a separate source of the original data."],
		editorSummary: "A checksum can help detect change and verify a replacement.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Is there an independent copy that matches the reference checksum?",
		uncertainty: "A mismatch alone does not identify the cause of a change.",
		sources: [
			reference("Protect Your Data: File Fixity and Data Integrity", "Library of Congress", "https://blogs.loc.gov/thesignal/2014/04/protect-your-data-file-fixity-and-data-integrity/", "Explains comparison to a stored digest and recovery from an independently kept good copy."),
			reference("Digital Preservation Strategy 2022–2026", "National Archives and Records Administration", "https://www.archives.gov/files/preservation/digital-preservation/digital-preservation-strategy-2022-2026.pdf#page=5", "Documents archival checksums, preservation events, and long-term stewardship.")
		]
	}),
	preservationEntry({
		slug: "does-preserving-every-byte-guarantee-a-file-will-open-in-the-future",
		title: "Does preserving every byte guarantee a file will open in the future?",
		bottomLine: "No. An intact file may still need an old program, codec, or device. Keeping the original bytes gives future users something to work with. Keeping a usable way to open those bytes is a separate task.",
		stableCore: ["An intact bitstream can depend on obsolete software or hardware.", "Long-term access may require keeping or replacing those dependencies."],
		openQuestions: ["Can the original file still be opened with documented tools?", "Which program, codec, or device does the file depend on?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["Long-term access may require keeping or replacing those dependencies."],
		editorSummary: "An intact bitstream can depend on obsolete software or hardware.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Can the original file still be opened with documented tools?",
		uncertainty: "Future support varies by format and by the tools available.",
		sources: [
			reference("Bit Level Preservation and Long Term Usability", "Library of Congress", "https://www.loc.gov/programs/digital-collections-management/digital-formats/bit-level-preservation-and-long-term-usability/", "Distinguishes retention of original files from future ability to open and use them."),
			reference("Preservation Action", "Digital Preservation Coalition", "https://www.dpconline.org/handbook/organisational-activities/preservation-action", "Explains media and format migration, emulation, and validation after conversion.")
		]
	}),
	preservationEntry({
		slug: "does-moving-an-archive-from-tape-to-disk-change-the-file-format",
		title: "Does moving an archive from tape to disk change the file format?",
		bottomLine: "It can stay exactly the same. A copy from tape to disk can preserve every byte while changing where those bytes are stored. Converting the file to a different format is a separate step, with different checks for success.",
		stableCore: ["Changing the storage medium need not change the files stored on it.", "A media transfer can be checked by comparing file checksums."],
		openQuestions: ["Did the process copy files, convert files, or do both?", "Were file checksums compared before and after the transfer?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["A media transfer can be checked by comparing file checksums."],
		editorSummary: "Changing the storage medium need not change the files stored on it.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Did the process copy files, convert files, or do both?",
		uncertainty: "If the workflow also converts files, treat that as a separate action.",
		sources: [
			reference("Preservation Action", "Digital Preservation Coalition", "https://www.dpconline.org/handbook/organisational-activities/preservation-action", "Explains media and format migration, emulation, and validation after conversion."),
			reference("PREMIS Data Dictionary for Preservation Metadata", "Library of Congress", "https://www.loc.gov/standards/premis/v3/premis-3-0-final.pdf", "Defines preservation objects, actions, agents, outcomes, and links among them.")
		]
	}),
	preservationEntry({
		slug: "how-can-an-archive-run-software-from-an-obsolete-computer",
		title: "How can an archive run software from an obsolete computer?",
		bottomLine: "Emulation can recreate enough of the old computing environment to let the original software run. That can matter for games and interactive works, where a screenshot preserves the look of one moment, but not how the work responds. The archive still needs to test which behaviors the emulator can reproduce.",
		stableCore: ["Emulation aims to run original files in a recreated environment.", "Interactive behavior is distinct from a static capture of its appearance."],
		openQuestions: ["Which original interactions can be tested in the recreated environment?", "Which parts of the original computing environment does the emulator provide?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["Interactive behavior is distinct from a static capture of its appearance."],
		editorSummary: "Emulation aims to run original files in a recreated environment.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Which original interactions can be tested in the recreated environment?",
		uncertainty: "The required operating system, firmware, or peripherals may affect what can be reproduced.",
		sources: [
			reference("Preservation Action", "Digital Preservation Coalition", "https://www.dpconline.org/handbook/organisational-activities/preservation-action", "Explains media and format migration, emulation, and validation after conversion."),
			reference("Bit Level Preservation and Long Term Usability", "Library of Congress", "https://www.loc.gov/programs/digital-collections-management/digital-formats/bit-level-preservation-and-long-term-usability/", "Distinguishes retention of original files from future ability to open and use them.")
		]
	}),
	preservationEntry({
		slug: "how-do-archives-check-that-a-file-conversion-kept-what-matters",
		title: "How do archives check that a file conversion kept what matters?",
		bottomLine: "They first identify what needs to survive, then check the converted copy against those requirements. For a spreadsheet, readable cells may be enough for one collection, while formulas are essential for another. A file can open successfully and still have lost a property the archive meant to keep.",
		stableCore: ["Conversion checks should be tied to the properties the record needs to retain.", "The right properties depend on the type of record and its intended use."],
		openQuestions: ["Which properties were checked before and after conversion?", "Does the conversion preserve these properties under realistic use?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["The right properties depend on the type of record and its intended use."],
		editorSummary: "Conversion checks should be tied to the properties the record needs to retain.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Which properties were checked before and after conversion?",
		uncertainty: "A conversion can preserve some properties while changing or dropping others.",
		sources: [
			reference("Digital Preservation Framework", "National Archives and Records Administration", "https://www.archives.gov/preservation/digital-preservation/risk", "Identifies format risks and important record properties to preserve."),
			reference("Preservation Action", "Digital Preservation Coalition", "https://www.dpconline.org/handbook/organisational-activities/preservation-action", "Explains media and format migration, emulation, and validation after conversion.")
		]
	}),
	preservationEntry({
		slug: "is-there-one-best-file-format-for-all-digital-archives",
		title: "Is there one best file format for all digital archives?",
		bottomLine: "No. An audio recording, a spreadsheet, and a website have different features to retain. Archives also pay attention to whether a format is documented and widely supported and whether it depends on other tools. Format recommendations apply to particular kinds of material and can change as support changes.",
		stableCore: ["Preservation recommendations differ across types of material.", "Documentation, adoption, and external dependencies affect long-term prospects."],
		openQuestions: ["What must this item retain, and which formats support those features?", "Which dependencies would an archive need to maintain to keep the format usable?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["Documentation, adoption, and external dependencies affect long-term prospects."],
		editorSummary: "Preservation recommendations differ across types of material.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "What must this item retain, and which formats support those features?",
		uncertainty: "Institutions may choose differently based on holdings and available tools.",
		sources: [
			reference("Sustainability of Digital Formats", "Library of Congress", "https://www.loc.gov/preservation/digital/formats/index.html", "Describes format sustainability criteria including disclosure, adoption, and dependencies."),
			reference("Recommended Formats Statement", "Library of Congress", "https://www.loc.gov/preservation/resources/rfs/", "Lists preservation preferences that depend on the kind of material.")
		]
	}),
	preservationEntry({
		slug: "why-keep-archive-copies-in-different-locations",
		title: "Why keep archive copies in different locations?",
		bottomLine: "Separating copies reduces the chance that one local failure, such as a building flood, destroys every copy. It also gives the archive another place to recover a file from. Separation is more useful when the archive checks that its copies can actually be restored.",
		stableCore: ["Geographically separated copies reduce exposure to a single local failure.", "A restore test checks recovery in a way that a copy count cannot."],
		openQuestions: ["Has the archive verified that a copy at the other location can be restored?", "What failures could still affect both copies?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["A restore test checks recovery in a way that a copy count cannot."],
		editorSummary: "Geographically separated copies reduce exposure to a single local failure.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Has the archive verified that a copy at the other location can be restored?",
		uncertainty: "The benefit depends on whether the copies share other points of failure.",
		sources: [
			reference("Getting Started", "Digital Preservation Coalition", "https://www.dpconline.org/handbook/getting-started", "Outlines independent copies, storage diversity, metadata, and format management."),
			reference("Core Requirements for a Digital Preservation System", "Digital Preservation Coalition", "https://www.dpconline.org/docs/knowledge-base/2581-core-requirements-for-a-digital-preservation-system-v1/file#page=4", "Describes independent copies, restore tests, renderability, and records of preservation actions.")
		]
	}),
	preservationEntry({
		slug: "what-does-a-digital-archives-preservation-event-record",
		title: "What does a digital archive's preservation event record?",
		bottomLine: "It records something the archive did to an item, such as checking its checksum or converting its format. An event can say when it happened, which file it affected, and whether it succeeded. That history complements the catalog description, which is mainly there to help people identify and find the item.",
		stableCore: ["A preservation event documents an action and its outcome.", "The event can link the action to the affected file and the responsible tool or party."],
		openQuestions: ["Which recorded action explains the version in use?", "Does the event record explain the outcome as well as the action?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["The event can link the action to the affected file and the responsible tool or party."],
		editorSummary: "A preservation event documents an action and its outcome.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Which recorded action explains the version in use?",
		uncertainty: "The details recorded vary with the system and its preservation policy.",
		sources: [
			reference("PREMIS Data Dictionary for Preservation Metadata", "Library of Congress", "https://www.loc.gov/standards/premis/v3/premis-3-0-final.pdf", "Defines preservation objects, actions, agents, outcomes, and links among them."),
			reference("Use of Approved Inventory Systems", "Library of Congress", "https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/use-of-approved-inventory-systems/", "Explains the role of inventory and preservation metadata in maintaining access.")
		]
	}),
	preservationEntry({
		slug: "is-the-image-on-an-archives-website-always-the-preservation-copy",
		title: "Is the image on an archive's website always the preservation copy?",
		bottomLine: "No. An archive can keep a high-resolution file and publish a smaller copy that is easier to browse. A thumbnail can help identify an image without preserving the fine detail needed to read it closely. Check which version the archive supplies if detail matters.",
		stableCore: ["A public image can be a derivative made for discovery or access.", "The preservation and display versions can have different resolution or detail."],
		openQuestions: ["Does the download provide the master or an access derivative?", "Can the available version show the detail required for the intended use?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["The preservation and display versions can have different resolution or detail."],
		editorSummary: "A public image can be a derivative made for discovery or access.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Does the download provide the master or an access derivative?",
		uncertainty: "Some collections expose a full-size file; others show only lower-resolution versions.",
		sources: [
			reference("Principles of Access", "Library of Congress", "https://www.loc.gov/programs/digital-collections-management/access/principles-of-access/", "Describes lower-resolution derivatives and thumbnails used for discovery."),
			reference("Bit Level Preservation and Long Term Usability", "Library of Congress", "https://www.loc.gov/programs/digital-collections-management/digital-formats/bit-level-preservation-and-long-term-usability/", "Distinguishes retention of original files from future ability to open and use them.")
		]
	}),
	preservationEntry({
		slug: "what-does-a-warc-file-hold-in-a-web-archive",
		title: "What does a WARC file hold in a web archive?",
		bottomLine: "It holds records from a web capture, such as responses containing pages, images, or other collected resources. A replay tool reads the archive to show a browsable version. The WARC can store what the capture collected; it does not imply the crawler collected everything on the original site.",
		stableCore: ["WARC is a container for records from web archiving.", "Replay tools present collected resources from that container."],
		openQuestions: ["Which resources were collected for the page and capture date?", "Can the replay tool read the stored archive format?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["Replay tools present collected resources from that container."],
		editorSummary: "WARC is a container for records from web archiving.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Which resources were collected for the page and capture date?",
		uncertainty: "The contents depend on the crawler, site, and scope of the capture.",
		sources: [
			reference("Web Archives: Recommended Formats Statement", "Library of Congress", "https://www.loc.gov/preservation/resources/rfs/webarchives.html", "Describes the format used to store collected web archive material."),
			reference("Web Archiving Glossary", "Library of Congress", "https://www.loc.gov/programs/web-archiving/glossary/", "Distinguishes archived capture files, dates, and playback tools.")
		]
	}),
	preservationEntry({
		slug: "why-can-an-archived-web-page-load-while-its-chart-is-blank",
		title: "Why can an archived web page load while its chart is blank?",
		bottomLine: "The capture may have saved the page itself but missed the data an interactive chart requests after the page loads. The page can replay while the chart stays empty. A missing chart in the archive does not establish that the chart was blank on the live site.",
		stableCore: ["A saved page can depend on resources outside the main document.", "Dynamic data requests can fall outside a web crawler's capture."],
		openQuestions: ["Is there another capture or a separate record of the chart data?", "Did the chart depend on a separate resource or live service?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["Dynamic data requests can fall outside a web crawler's capture."],
		editorSummary: "A saved page can depend on resources outside the main document.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Is there another capture or a separate record of the chart data?",
		uncertainty: "Different recording tools and captures may preserve different pieces of the page.",
		sources: [
			reference("Frequently Asked Questions About Web Archiving", "Library of Congress", "https://www.loc.gov/programs/web-archiving/frequently-asked-questions/", "Documents crawler coverage limits, selected capture schedules, and WARC storage."),
			reference("Web Archiving Glossary", "Library of Congress", "https://www.loc.gov/programs/web-archiving/glossary/", "Distinguishes archived capture files, dates, and playback tools.")
		]
	}),
	preservationEntry({
		slug: "can-following-a-link-in-a-web-archive-change-the-capture-date",
		title: "Can following a link in a web archive change the capture date?",
		bottomLine: "Yes. In the Library of Congress web archive, a linked page can open with a different capture date. If you use two linked pages to document what a site said at a particular time, check each page's capture banner separately.",
		stableCore: ["Linked pages can replay from different captures.", "The replay banner identifies the date of the resource being displayed."],
		openQuestions: ["Do both pages show a capture date suitable for the comparison?", "Which archived date does the destination page itself display?"],
		whatWouldChangeMinds: ["Check the item's recorded preservation history, format, or capture for the case at hand."],
		misconceptions: ["The replay banner identifies the date of the resource being displayed."],
		editorSummary: "Linked pages can replay from different captures.",
		population: "Digital objects held in archives and libraries, as covered by the cited guidance.",
		scope: "Do both pages show a capture date suitable for the comparison?",
		uncertainty: "Other archives can use different date-selection and replay rules.",
		sources: [
			reference("Tips on Searching the Web Archive", "Library of Congress", "https://www.loc.gov/programs/web-archiving/for-researchers/searching-the-web-archive/", "Explains date selection and possible capture-date changes while following archived links."),
			reference("Web Archiving Glossary", "Library of Congress", "https://www.loc.gov/programs/web-archiving/glossary/", "Distinguishes archived capture files, dates, and playback tools.")
		]
	})
];
