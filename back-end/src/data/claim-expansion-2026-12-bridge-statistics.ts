import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:41:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function bridgeEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["Federal Highway Administration National Bridge Inventory, reporting specifications and Bureau of Transportation Statistics tables"],
		excludedEvidence: ["Exclude engineering judgments about individual bridges and current traffic restrictions inferred from historical records."]
	}, checkedAt);
}

export const bridgeStatisticsClaims = [
	bridgeEntry({
		slug: "can-a-culvert-count-as-a-highway-bridge",
		title: "Can a culvert count as a highway bridge?",
		bottomLine: "Yes. A culvert under a U.S. public road can be counted in the National Bridge Inventory if it meets the federal bridge definition. That is why the total includes some crossings without a visible deck. A small drain does not qualify simply because it carries water beneath a road.",
		stableCore: ["Qualifying culverts can be part of federal bridge totals.", "The condition category for a culvert uses its culvert rating."],
		openQuestions: ["Does this table include culverts?", "Is this a local or federal inventory?"],
		whatWouldChangeMinds: ["Check the reporting scope before comparing tallies."],
		misconceptions: ["A bridge total can include structures drivers do not see."],
		editorSummary: "Qualifying culverts can be part of federal bridge totals.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: Qualifying culverts can be part of federal bridge totals.",
		uncertainty: "Local inventories can include smaller structures.",
		sources: [
			reference("Tables of Frequently Requested National Bridge Inventory Information", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/britab.cfm", "Defines highway bridge coverage, condition classes and deck area."),
			reference("Bridge Investment Program Questions and Answers", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/bip/qa.cfm", "Explains inclusion of qualifying culverts in highway bridge reporting.")
		]
	}),
	bridgeEntry({
		slug: "does-a-twenty-foot-opening-meet-the-federal-bridge-length-cutoff",
		title: "Does a 20-foot opening meet the federal bridge length cutoff?",
		bottomLine: "No. The U.S. federal highway bridge definition requires an opening of more than 20 feet, measured along the roadway centerline in the specified way. Exactly 20 feet does not pass that cutoff. The opening used for this definition can differ from the full structure length.",
		stableCore: ["The cutoff is strictly greater than 20 feet.", "There are defined measurements for crossings with multiple openings."],
		openQuestions: ["Which field does the reported length come from?", "How was the opening measured?"],
		whatWouldChangeMinds: ["Use the length measured under the federal definition."],
		misconceptions: ["The full structure length and the qualifying opening are different measures."],
		editorSummary: "The cutoff is strictly greater than 20 feet.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: The cutoff is strictly greater than 20 feet.",
		uncertainty: "Local inventories can have different thresholds.",
		sources: [
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples."),
			reference("National Bridge Inspection Standards Questions and Answers", "Federal Highway Administration", "https://www.fhwa.dot.gov/BRIDGE/nbis/", "Explains the federal bridge definition and inspection reporting.")
		]
	}),
	bridgeEntry({
		slug: "is-a-highway-bridge-condition-rating-an-average",
		title: "Is a highway bridge condition rating an average?",
		bottomLine: "No. The U.S. National Bridge Inventory assigns the summary category using the lowest applicable major component rating. If the deck and upper structure are rated 8 but the supporting components below are rated 4, the bridge falls into the poor category. A mean would mask the lowest score.",
		stableCore: ["The lowest applicable rating sets the category.", "Culverts have a separate condition field used in the classification."],
		openQuestions: ["Which component determined the category?", "Are both reports using the same rating method?"],
		whatWouldChangeMinds: ["Compare component ratings when the summary categories match."],
		misconceptions: ["A higher deck rating cannot offset another component's lower rating."],
		editorSummary: "The lowest applicable rating sets the category.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: The lowest applicable rating sets the category.",
		uncertainty: "The category does not describe every inspection finding.",
		sources: [
			reference("Tables of Frequently Requested National Bridge Inventory Information", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/britab.cfm", "Defines highway bridge coverage, condition classes and deck area."),
			reference("InfoBridge: Bridge Condition by State", "Federal Highway Administration", "https://infobridge.fhwa.dot.gov/BridgeConditionbyState", "Explains the national good, fair and poor bridge condition categories.")
		]
	}),
	bridgeEntry({
		slug: "can-bridge-deck-area-and-bridge-count-give-different-percentages",
		title: "Can bridge deck area and bridge count give different percentages?",
		bottomLine: "Yes. A bridge count gives the same weight to every bridge, while a deck-area measure gives more weight to larger bridges. If the smaller of two bridges accounts for one tenth of their combined area and is the only one in poor condition, the result is 50% by count but 10% by area.",
		stableCore: ["A bridge count weights each structure equally.", "A deck-area measure weights larger structures more heavily."],
		openQuestions: ["Which denominator does the report use?", "Do the two totals cover the same bridges?"],
		whatWouldChangeMinds: ["Recalculate with a common coverage and denominator."],
		misconceptions: ["A percentage of area does not imply the same percentage of bridges."],
		editorSummary: "A bridge count weights each structure equally.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: A bridge count weights each structure equally.",
		uncertainty: "The inventory uses different width fields in certain cases.",
		sources: [
			reference("Tables of Frequently Requested National Bridge Inventory Information", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/britab.cfm", "Defines highway bridge coverage, condition classes and deck area."),
			reference("Condition of U.S. Highway Bridges", "Bureau of Transportation Statistics", "https://www.bts.gov/content/condition-us-highway-bridges", "Publishes bridge condition figures by count and deck area.")
		]
	}),
	bridgeEntry({
		slug: "does-a-poor-bridge-rating-mean-the-bridge-is-closed",
		title: "Does a poor bridge rating mean the bridge is closed?",
		bottomLine: "No. Poor is a condition category in the U.S. National Bridge Inventory. Whether a bridge is open, posted with restrictions or closed is recorded separately. For current access, check notices from the road agency and signs at the site; an annual table cannot show every temporary closure or reopening.",
		stableCore: ["The condition rating summarizes component conditions.", "Posting and closure have their own status codes."],
		openQuestions: ["When was the record last updated?", "What does the road agency report now?"],
		whatWouldChangeMinds: ["Use official current notices for access decisions."],
		misconceptions: ["A bridge in the poor category can still be open."],
		editorSummary: "The condition rating summarizes component conditions.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: The condition rating summarizes component conditions.",
		uncertainty: "A published snapshot can lag current conditions or restrictions.",
		sources: [
			reference("Conditions and Performance Report Highlights", "Federal Highway Administration", "https://www.fhwa.dot.gov/policy/23cpr/highlights.cfm", "Explains current and historical labels for bridge condition and appraisal."),
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples.")
		]
	}),
	bridgeEntry({
		slug: "are-poor-and-structurally-deficient-the-same-in-historic-bridge-data",
		title: "Are poor and structurally deficient the same in historic bridge data?",
		bottomLine: "No. Historical U.S. bridge reports used structurally deficient for bridges with poor component conditions and for some that failed other appraisal criteria. The former functionally obsolete label addressed features such as width or clearance against standards. Check the definitions before comparing a historical total with a newer poor-condition total.",
		stableCore: ["Structural deficiency formerly used some additional criteria.", "Functional obsolescence referred to features measured against standards."],
		openQuestions: ["Which rules applied in each reporting year?", "Can the original component ratings support a consistent series?"],
		whatWouldChangeMinds: ["Reconstruct comparisons from definitions held constant over time."],
		misconceptions: ["A historical functional label does not automatically describe physical deterioration."],
		editorSummary: "Structural deficiency formerly used some additional criteria.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: Structural deficiency formerly used some additional criteria.",
		uncertainty: "The definitions depend on the report vintage.",
		sources: [
			reference("Conditions and Performance Report Highlights", "Federal Highway Administration", "https://www.fhwa.dot.gov/policy/23cpr/highlights.cfm", "Explains current and historical labels for bridge condition and appraisal."),
			reference("Additional Guidance on 23 CFR 650 D", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/0650dsup.cfm", "Lists the historical criteria for structural deficiency and functional obsolescence.")
		]
	}),
	bridgeEntry({
		slug: "does-bridge-average-daily-traffic-show-what-crossed-yesterday",
		title: "Does a bridge’s annual average daily traffic show what crossed yesterday?",
		bottomLine: "No. Annual average daily traffic describes the vehicle volume for an average day of a year. Short counts can be adjusted for weekly and seasonal patterns to estimate it. Actual traffic yesterday may have been higher or lower. The bridge inventory also records the year the volume represents.",
		stableCore: ["Annual average volume summarizes a year of traffic.", "A short count can be adjusted to estimate that average."],
		openQuestions: ["Which traffic data year does the inventory report?", "What was the coverage of the traffic count?"],
		whatWouldChangeMinds: ["Use a dated daily count for a question about yesterday."],
		misconceptions: ["The annual average counts vehicle passages, not unique travelers."],
		editorSummary: "Annual average volume summarizes a year of traffic.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: Annual average volume summarizes a year of traffic.",
		uncertainty: "Accuracy varies with count coverage and the adjustment method.",
		sources: [
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples."),
			reference("Traffic Monitoring Guide: Traffic Data Methodologies", "Federal Highway Administration", "https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/traffic-data-methodologies.cfm", "Explains the calculation and interpretation of annual averages.")
		]
	}),
	bridgeEntry({
		slug: "does-the-bridge-inventory-year-tell-you-when-a-bridge-was-inspected",
		title: "Does the bridge inventory year tell you when a bridge was inspected?",
		bottomLine: "No. It identifies an annual release of the U.S. National Bridge Inventory. The inspection date belongs to the individual record and can differ from the release year. A national table combines submitted records; it does not represent a single round of inspections on the date shown.",
		stableCore: ["The release year identifies a national data snapshot.", "Inspection dates come from bridge-level reports."],
		openQuestions: ["What is the data snapshot date?", "When was the recorded inspection done?"],
		whatWouldChangeMinds: ["Compare both the release date and the inspection date."],
		misconceptions: ["A 2026 release does not imply every bridge was inspected in 2026."],
		editorSummary: "The release year identifies a national data snapshot.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: The release year identifies a national data snapshot.",
		uncertainty: "A file may be updated or corrected during the reporting cycle.",
		sources: [
			reference("Download National Bridge Inventory Data Files", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/nbi/nbi_data.cfm", "Explains the annual reporting and release schedule and the limitations of the files."),
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples.")
		]
	}),
	bridgeEntry({
		slug: "does-the-bridge-owner-always-handle-maintenance",
		title: "Does the bridge owner always handle maintenance?",
		bottomLine: "No. The U.S. National Bridge Inventory records ownership and primary maintenance responsibility separately. Both fields may identify the same agency, or maintenance may be assigned to another. A count of city-owned bridges is not necessarily a count of the bridges that city maintains.",
		stableCore: ["The owner and maintenance agency have their own fields.", "Primary responsibility does not enumerate every agency involved."],
		openQuestions: ["Which agency is listed as primary for maintenance?", "Has an agreement changed since the inventory was compiled?"],
		whatWouldChangeMinds: ["Check the maintenance field and any governing agreement."],
		misconceptions: ["The bridge's location alone does not identify the maintenance agency."],
		editorSummary: "The owner and maintenance agency have their own fields.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: The owner and maintenance agency have their own fields.",
		uncertainty: "Some arrangements divide responsibilities among multiple organizations.",
		sources: [
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples."),
			reference("National Bridge Inventory Data Crosswalk", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/datacrosswalk.cfm", "Identifies legacy and newer reporting fields and limitations of the transition.")
		]
	}),
	bridgeEntry({
		slug: "does-the-bridge-year-built-tell-you-when-it-was-rehabilitated",
		title: "Does the bridge year built tell you when it was rehabilitated?",
		bottomLine: "No. The U.S. bridge inventory separates the year built from records of later work. A decades-old bridge may have undergone recent rehabilitation while keeping its older construction date. To date the rehabilitation, look at the work history and the type of work reported.",
		stableCore: ["Original construction is distinct from later work.", "A work date is interpreted alongside the work type."],
		openQuestions: ["Does the record cover the entire work history?", "Was the recorded work rehabilitation or something else?"],
		whatWouldChangeMinds: ["Review work records before using age to infer when components were updated."],
		misconceptions: ["A recent work date does not automatically change the year built."],
		editorSummary: "Original construction is distinct from later work.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: Original construction is distinct from later work.",
		uncertainty: "Older and newer data formats represent later work differently.",
		sources: [
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples."),
			reference("National Bridge Inventory Data Crosswalk", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/datacrosswalk.cfm", "Identifies legacy and newer reporting fields and limitations of the transition.")
		]
	}),
	bridgeEntry({
		slug: "can-a-crossing-have-more-than-one-bridge-inventory-record",
		title: "Can a crossing have more than one bridge inventory record?",
		bottomLine: "Yes. A crossing with separate structures for opposite directions can have separate bridge numbers, even if drivers use one name for the whole crossing. Counting records can therefore give a different number from counting named places where roads cross a river or valley.",
		stableCore: ["Parallel structures can have distinct identifiers.", "The crossing name need not match one inventory record."],
		openQuestions: ["Do the records have different structure identifiers?", "Did work merge or replace previously separate structures?"],
		whatWouldChangeMinds: ["Use identifiers and structural history before deduplicating records."],
		misconceptions: ["Two inventory records near one point can describe separate structures."],
		editorSummary: "Parallel structures can have distinct identifiers.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: Parallel structures can have distinct identifiers.",
		uncertainty: "Historic changes can make a structure-level match across years harder.",
		sources: [
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples."),
			reference("National Bridge Inventory Data Crosswalk", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/datacrosswalk.cfm", "Identifies legacy and newer reporting fields and limitations of the transition.")
		]
	}),
	bridgeEntry({
		slug: "does-a-national-highway-system-bridge-statistic-cover-all-bridges",
		title: "Does a National Highway System bridge statistic cover all U.S. highway bridges?",
		bottomLine: "No. A statistic for bridges carrying the National Highway System covers that designated network, including applicable ramps. A county or city can have bridges in the national inventory that are outside the designated network. An all-inventory statistic can therefore use a wider denominator.",
		stableCore: ["The National Highway System defines a reporting subset.", "The selection of bridges affects the resulting percentage."],
		openQuestions: ["Does the source report the designated network or the whole inventory?", "Does the measure also weight by area?"],
		whatWouldChangeMinds: ["Compare like network coverage before interpreting differences."],
		misconceptions: ["A statistic can be national without covering every public road bridge."],
		editorSummary: "The National Highway System defines a reporting subset.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: The National Highway System defines a reporting subset.",
		uncertainty: "Network designation and report year affect coverage.",
		sources: [
			reference("Calculation of National Performance Management Measures for Assessing Bridge Condition", "U.S. Government Publishing Office", "https://www.govinfo.gov/content/pkg/CFR-2024-title23-vol1/pdf/CFR-2024-title23-vol1-part490.pdf#page=37", "Identifies the scope of federal performance measures for bridges carrying the designated network."),
			reference("Condition of U.S. Highway Bridges", "Bureau of Transportation Statistics", "https://www.bts.gov/content/condition-us-highway-bridges", "Publishes bridge condition figures by count and deck area.")
		]
	}),
	bridgeEntry({
		slug: "does-a-bridge-over-a-highway-carry-that-highway",
		title: "Does a bridge over a highway carry that highway?",
		bottomLine: "Not necessarily. A street can cross above an Interstate without carrying Interstate traffic. U.S. bridge records distinguish features carried by the structure from features it crosses. If you are grouping bridges by the road they carry, check which feature is listed as being on the bridge.",
		stableCore: ["The inventory identifies a feature's position relative to the bridge.", "A structure can cross one route while carrying a different one."],
		openQuestions: ["Which feature is on the bridge?", "Which feature does the traffic field describe?"],
		whatWouldChangeMinds: ["Use the feature position and route when assigning bridges to networks."],
		misconceptions: ["An Interstate in a record may be the road below the bridge."],
		editorSummary: "The inventory identifies a feature's position relative to the bridge.",
		population: "U.S. public highway bridges covered by federal inventory reporting.",
		scope: "Interpret the published measure: The inventory identifies a feature's position relative to the bridge.",
		uncertainty: "A single bridge can have several associated features.",
		sources: [
			reference("Specifications for the National Bridge Inventory", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf", "Defines federal bridge inventory fields and gives reporting examples."),
			reference("National Bridge Inventory Data Crosswalk", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/snbi/datacrosswalk.cfm", "Identifies legacy and newer reporting fields and limitations of the transition.")
		]
	})
];
