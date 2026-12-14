import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:13:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function crashReportingEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["NHTSA national crash datasets and reporting guidance, CDC mortality surveillance and Congressional Research Service reports"],
		excludedEvidence: ["Exclude fault determinations for individual crashes and causal or risk comparisons based solely on raw counts."]
	}, checkedAt);
}

export const crashReportingClaims = [
	crashReportingEntry({
		slug: "do-us-traffic-fatality-counts-only-include-deaths-at-the-scene",
		title: "Do U.S. traffic fatality counts include only deaths at the scene?",
		bottomLine: "No. In the federal Fatality Analysis Reporting System, a death can qualify if it occurs as a result of the crash within 30 days. That can include a person who dies later in a hospital. The 30-day rule means the total is not a count of every death ever attributed to a crash.",
		stableCore: ["A qualifying death can occur after the day of the crash.", "The federal traffic series uses a 30-day cutoff."],
		openQuestions: ["Which definition does the reported fatality total use?", "Did the person die within the dataset's follow-up window?"],
		whatWouldChangeMinds: ["Use matching follow-up windows when comparing fatality counts."],
		misconceptions: ["Deaths after transport to hospital are not automatically omitted."],
		editorSummary: "A qualifying death can occur after the day of the crash.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Which definition does the reported fatality total use?",
		uncertainty: "Some other death datasets do not apply the same cutoff.",
		sources: [
			reference("Fatality Analysis Reporting System", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/crash-data-systems/fatality-analysis-reporting-system", "Defines the trafficway, motor vehicle and time-to-death eligibility criteria."),
			reference("Road User Information in National Vital Statistics System Mortality Data", "Centers for Disease Control and Prevention", "https://stacks.cdc.gov/view/cdc/79018/cdc_79018_DS1.pdf", "Compares traffic fatality and death certificate measures, including place and time-to-death definitions.")
		]
	}),
	crashReportingEntry({
		slug: "-is-every-fatal-motor-vehicle-crash-included-in-fars",
		title: "Is every fatal motor vehicle crash included in FARS?",
		bottomLine: "No. A qualifying crash must involve a motor vehicle traveling on a trafficway customarily open to the public. A fatal crash in an area outside that scope can be tracked by a different system. The coverage rule depends on how the trafficway is used, rather than simply who owns the land.",
		stableCore: ["FARS is a census of qualifying traffic crashes.", "Nontraffic vehicle incidents are tracked separately."],
		openQuestions: ["Was the location a trafficway open to the public?", "Is the source a traffic or nontraffic dataset?"],
		whatWouldChangeMinds: ["Check location and eligibility rules before combining traffic and nontraffic totals."],
		misconceptions: ["A fatal vehicle incident is not automatically in the traffic census."],
		editorSummary: "FARS is a census of qualifying traffic crashes.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Was the location a trafficway open to the public?",
		uncertainty: "Some settings require the reporting agency to classify the trafficway.",
		sources: [
			reference("Fatality Analysis Reporting System", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/crash-data-systems/fatality-analysis-reporting-system", "Defines the trafficway, motor vehicle and time-to-death eligibility criteria."),
			reference("Non-Traffic Surveillance", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/crash-data-systems/non-traffic-surveillance", "Explains the separate recording of incidents outside traffic crash scope.")
		]
	}),
	crashReportingEntry({
		slug: "-do-traffic-crash-files-count-every-fatal-bicycle-crash",
		title: "Do federal motor vehicle traffic crash files count every fatal bicycle crash?",
		bottomLine: "No. FARS can include a cyclist who is killed in a qualifying crash involving a motor vehicle in transport. A cyclist who falls without any motor vehicle involvement is outside that eligibility rule. A motor vehicle crash count therefore cannot show the total number of cycling deaths from all causes.",
		stableCore: ["A cyclist can be counted as a nonoccupant in a motor vehicle crash.", "Cycling injuries without motor vehicles are not measured by that requirement."],
		openQuestions: ["Was a motor vehicle involved in transport?", "What type of cycling deaths does the other source cover?"],
		whatWouldChangeMinds: ["Check whether the dataset includes nonmotor-vehicle cycling incidents."],
		misconceptions: ["A FARS cyclist total is not a total of every fatal cycling incident."],
		editorSummary: "A cyclist can be counted as a nonoccupant in a motor vehicle crash.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Was a motor vehicle involved in transport?",
		uncertainty: "Definitions for transportation injury surveillance differ across datasets.",
		sources: [
			reference("Fatality Analysis Reporting System", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/crash-data-systems/fatality-analysis-reporting-system", "Defines the trafficway, motor vehicle and time-to-death eligibility criteria."),
			reference("Road User Information in National Vital Statistics System Mortality Data", "Centers for Disease Control and Prevention", "https://stacks.cdc.gov/view/cdc/79018/cdc_79018_DS1.pdf", "Compares traffic fatality and death certificate measures, including place and time-to-death definitions.")
		]
	}),
	crashReportingEntry({
		slug: "-are-state-crash-deaths-always-assigned-to-where-the-crash-happened",
		title: "Are state crash deaths always assigned to where the crash happened?",
		bottomLine: "No. A traffic crash dataset can group fatalities by crash location. A death-certificate-based table can group them by the person's residence. If a resident of one state is killed in a crash in another, the two reporting methods can place that death in different states.",
		stableCore: ["Crash location and residence are separate geographic fields.", "The two series answer different questions about a state's burden."],
		openQuestions: ["Does the table use crash site, place of death or residence?", "Does the population denominator match that geographic assignment?"],
		whatWouldChangeMinds: ["Compare geographic definitions before interpreting a difference in state totals."],
		misconceptions: ["A state resident who dies elsewhere can still appear in a residence-based total."],
		editorSummary: "Crash location and residence are separate geographic fields.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Does the table use crash site, place of death or residence?",
		uncertainty: "Coverage and time-to-death rules can also differ between datasets.",
		sources: [
			reference("Injury and Violence Data: About the Data", "Centers for Disease Control and Prevention", "https://www.cdc.gov/injury-violence-data/about/index.html", "Explains reporting death certificate geography by residence."),
			reference("Road User Information in National Vital Statistics System Mortality Data", "Centers for Disease Control and Prevention", "https://stacks.cdc.gov/view/cdc/79018/cdc_79018_DS1.pdf", "Compares traffic fatality and death certificate measures, including place and time-to-death definitions.")
		]
	}),
	crashReportingEntry({
		slug: "-does-no-recorded-distraction-prove-a-driver-was-not-distracted",
		title: "Does no recorded distraction prove a driver wasn’t distracted?",
		bottomLine: "No. Crash investigators cannot always determine what the driver was doing before a crash. Reporting guidance distinguishes unknown distraction from a determination that the driver was not distracted. A recorded count of distraction-affected crashes can miss cases where the evidence was unavailable.",
		stableCore: ["Unknown is different from a finding of no distraction.", "Distraction can be hard to reconstruct from available evidence."],
		openQuestions: ["How much of the reporting is unknown or missing?", "Did records or collection practices change across the comparison?"],
		whatWouldChangeMinds: ["Keep unknown values separate when calculating a reported distraction share."],
		misconceptions: ["A blank or unknown field is not a verified negative result."],
		editorSummary: "Unknown is different from a finding of no distraction.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "How much of the reporting is unknown or missing?",
		uncertainty: "Under-detection can vary across crash types and reporting places.",
		sources: [
			reference("Distracted Driving: Data and Surveillance", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/book/countermeasures-that-work/distracted-driving/data-surveillance", "Distinguishes unknown, negative and specific distraction reporting categories."),
			reference("Distracted Driving: Understanding the Problem", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/book/countermeasures-that-work/distracted-driving/understanding-problem", "Describes the definition and detection limits for distraction-related data.")
		]
	}),
	crashReportingEntry({
		slug: "-are-all-blood-alcohol-values-in-national-crash-estimates-directly-measured",
		title: "Are all blood alcohol values in national crash estimates directly measured?",
		bottomLine: "No. NHTSA uses statistical imputation to estimate missing blood alcohol concentrations for some national crash summaries. That method helps estimate group totals when tests are unavailable. It does not establish what a specific untested driver's blood alcohol level actually was.",
		stableCore: ["A measured test and an imputed value are different kinds of evidence.", "Imputation supports estimates across groups."],
		openQuestions: ["Which estimates include imputed results?", "What share of eligible drivers had reported test results?"],
		whatWouldChangeMinds: ["Use measured values for questions about actual test results and report the role of imputation for totals."],
		misconceptions: ["An estimate used for a missing test is not a test result."],
		editorSummary: "A measured test and an imputed value are different kinds of evidence.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Which estimates include imputed results?",
		uncertainty: "Model assumptions and missing test patterns affect the estimate.",
		sources: [
			reference("Traffic Safety Facts: Alcohol-Impaired Driving, 2024 Data", "National Highway Traffic Safety Administration", "https://crashstats.nhtsa.dot.gov/Api/Public/Publication/813815", "Defines driver involvement, the fatalities counted, and imputation of missing values."),
			reference("Multiple Imputation of Missing Blood Alcohol Concentration Values in FARS", "National Highway Traffic Safety Administration", "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/809403.pdf", "Describes estimating missing test results for statistical analyses.")
		]
	}),
	crashReportingEntry({
		slug: "-does-speeding-related-always-mean-a-driver-exceeded-the-posted-limit",
		title: "Does a speeding-related crash always mean a driver exceeded the posted limit?",
		bottomLine: "No. The federal reporting category can include racing, a speeding-related charge, or driving too fast for conditions as reported by police. A driver can be traveling below the posted limit and still be reported as going too fast for conditions. The category is wider than measured speed above a sign.",
		stableCore: ["The federal variable covers several speed-related circumstances.", "Reported speed involvement is not limited to a measured exceedance."],
		openQuestions: ["Which type of speeding was recorded?", "How was the speed-related finding determined?"],
		whatWouldChangeMinds: ["Read the speed coding rules before treating the count as posted-limit violations."],
		misconceptions: ["The speeding-related flag does not disclose an exact measured speed."],
		editorSummary: "The federal variable covers several speed-related circumstances.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Which type of speeding was recorded?",
		uncertainty: "Local reports differ in the evidence they have for travel speed.",
		sources: [
			reference("Speeding and Speed Management", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/book/countermeasures-that-work/speeding-and-speed-management", "Defines the federal speeding-related classification."),
			reference("FARS Coding and Validation Manual: Speed-Related Coding", "National Highway Traffic Safety Administration", "https://static.nhtsa.gov/nhtsa/downloads/GES/GES13/2013%20FARS%20NASS%20GES%20C%26V%20Manual.pdf#page=524", "Distinguishes conditions-related speeding from exceeding a posted limit.")
		]
	}),
	crashReportingEntry({
		slug: "-does-suspected-serious-injury-in-a-crash-report-mean-a-hospital-confirmed-it",
		title: "Does “suspected serious injury” in a crash report mean a hospital confirmed it?",
		bottomLine: "No. The police crash reporting category uses observable or reported signs to classify a suspected serious injury. Medical surveillance or a detailed investigation can use clinical information and a separate classification. The two measures can therefore describe different groups of injured people.",
		stableCore: ["Suspected serious injury is a crash-report classification.", "Clinical injury measures can use records collected later."],
		openQuestions: ["Who classified injury severity in this dataset?", "Does the report use a police code or a clinical scale?"],
		whatWouldChangeMinds: ["Compare like injury definitions or use linked records when evaluating differences."],
		misconceptions: ["Police-coded serious injuries are not automatically hospital-confirmed outcomes."],
		editorSummary: "Suspected serious injury is a crash-report classification.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Who classified injury severity in this dataset?",
		uncertainty: "Reporting criteria and data linkage vary by system and year.",
		sources: [
			reference("Glossary of Highway Safety Terms and Definitions", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/resources-guide/glossary-highway-safety-terms-and-definitions", "Defines recorded injury severity and impaired driving safety measures."),
			reference("Crash Investigation Sampling System", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/crash-data-systems/crash-investigation-sampling-system", "Explains towing eligibility, detailed investigation and use of medical records.")
		]
	}),
	crashReportingEntry({
		slug: "-does-the-crash-investigation-sampling-system-cover-every-crash-severity-and-vehicle-combination",
		title: "Does the Crash Investigation Sampling System include crashes with no towed passenger vehicle?",
		bottomLine: "No. NHTSA's Crash Investigation Sampling System samples crashes involving at least one passenger vehicle that was towed. Its investigators collect detailed information, but its eligibility differs from the broader Crash Report Sampling System. A finding in the detailed sample cannot automatically be applied to every minor crash or vehicle combination.",
		stableCore: ["The detailed sample has a passenger-vehicle towing requirement.", "A broader police-report sample serves a different measurement purpose."],
		openQuestions: ["Which vehicles were eligible in the cited dataset?", "Does the claim match the population the sample represents?"],
		whatWouldChangeMinds: ["Check sampling criteria before applying findings across crash types."],
		misconceptions: ["Detailed investigation does not necessarily mean the broadest coverage."],
		editorSummary: "The detailed sample has a passenger-vehicle towing requirement.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Which vehicles were eligible in the cited dataset?",
		uncertainty: "Coverage and sample design can change between data releases.",
		sources: [
			reference("Crash Investigation Sampling System", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/crash-data-systems/crash-investigation-sampling-system", "Explains towing eligibility, detailed investigation and use of medical records."),
			reference("Crash Report Sampling System", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/crash-data-systems/crash-report-sampling-system-crss", "Describes the broader police-reported crash sample and its eligibility.")
		]
	}),
	crashReportingEntry({
		slug: "-can-an-early-us-traffic-death-estimate-change-when-final-data-arrive",
		title: "Can an early U.S. traffic death estimate change when final data arrive?",
		bottomLine: "Yes. NHTSA can publish a statistical projection before the complete crash records are available. The estimate can change as records are added or revised, including information about people who die after a crash. Compare the same data release if you want to distinguish actual year-to-year change from revisions.",
		stableCore: ["Early totals can be projections rather than finalized counts.", "Later records can change published values for the same period."],
		openQuestions: ["Is each figure an early estimate or from a finalized file?", "Were the same date ranges and definitions used?"],
		whatWouldChangeMinds: ["Record the source version and check the final file before treating small differences as settled."],
		misconceptions: ["A later number for the same year is usually an update, not a new set of crashes."],
		editorSummary: "Early totals can be projections rather than finalized counts.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Is each figure an early estimate or from a finalized file?",
		uncertainty: "Publication schedules and the size of revisions differ by year.",
		sources: [
			reference("Early Estimate of Motor Vehicle Traffic Fatalities and Fatality Rate in 2025", "National Highway Traffic Safety Administration", "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813800", "Explains that the early fatality projection is revised with later files."),
			reference("Early Estimates of Motor Vehicle Traffic Fatalities by Subcategory in 2025", "National Highway Traffic Safety Administration", "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813829#page=10", "Explains that estimates can change as information and cases are added.")
		]
	}),
	crashReportingEntry({
		slug: "-does-the-critical-reason-code-in-a-crash-study-assign-fault",
		title: "Does the “critical reason” code in a crash study assign fault?",
		bottomLine: "No. In the cited federal crash causation survey, the critical reason describes the immediate reason for a key event just before the crash. NHTSA explicitly cautions against interpreting it as either the full cause or an assignment of fault. Several earlier factors can still have contributed.",
		stableCore: ["The code describes a limited part of the sequence before impact.", "It does not assign legal fault or comprehensive causation."],
		openQuestions: ["Which study definition is the statistic using?", "What earlier influences were measured or excluded?"],
		whatWouldChangeMinds: ["Read the limitations before turning critical-reason categories into causal percentages."],
		misconceptions: ["A driver-related critical reason is not a complete explanation of why the crash occurred."],
		editorSummary: "The code describes a limited part of the sequence before impact.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Which study definition is the statistic using?",
		uncertainty: "The result reflects cases within the study's sample and observation rules.",
		sources: [
			reference("Critical Reasons for Crashes Investigated in the National Motor Vehicle Crash Causation Survey", "National Highway Traffic Safety Administration", "https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/812115.pdf", "Defines critical reason and explains why it should not be interpreted as cause or fault."),
			reference("Motor Vehicle Safety: Issues for Congress", "Congressional Research Service", "https://www.everycrsreport.com/files/2021-01-22_R46398_f5ec529493274881f3985323dd007109126f0378.pdf#page=9", "Discusses the interpretation limits of the causation survey.")
		]
	}),
	crashReportingEntry({
		slug: "-does-a-higher-count-of-automated-driving-crash-reports-mean-a-higher-crash-rate",
		title: "Does a higher count of automated-driving crash reports mean a higher crash rate?",
		bottomLine: "Not by itself. Public federal incident counts are not adjusted for how far comparable vehicles traveled or when the systems were used. One company can report more crashes and also operate more vehicles over more miles. A rate comparison needs exposure denominators and consistent incident definitions.",
		stableCore: ["The public report total counts reported incidents.", "The rate also needs a denominator for comparable exposure."],
		openQuestions: ["How much distance or operating time is represented in each group?", "Did the same reporting criteria and operating conditions apply?"],
		whatWouldChangeMinds: ["Compare like exposure and like incidents before ranking performance."],
		misconceptions: ["A higher report count alone does not establish a higher risk per mile."],
		editorSummary: "The public report total counts reported incidents.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "How much distance or operating time is represented in each group?",
		uncertainty: "Differences in detection and reporting can also affect totals.",
		sources: [
			reference("Standing General Order on Crash Reporting", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting", "Describes coverage and the absence of exposure adjustment in public incident counts."),
			reference("Initial Data Release: Advanced Vehicle Technologies", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/press-releases/initial-data-release-advanced-vehicle-technologies", "Explains how reported counts differ from exposure-normalized rates.")
		]
	}),
	crashReportingEntry({
		slug: "-does-an-alcohol-impaired-driving-fatality-count-only-drivers-who-had-been-drinking",
		title: "Does an alcohol-impaired driving fatality count include only the impaired drivers?",
		bottomLine: "No. NHTSA's category counts deaths in crashes involving at least one driver meeting its blood-alcohol threshold. People killed can include passengers, pedestrians and occupants of other vehicles. The label says an impaired driver was involved; it does not assign the entire cause of every crash in the category.",
		stableCore: ["The impairment criterion applies to at least one driver.", "The fatalities can include any road user killed in the qualifying crash."],
		openQuestions: ["Is the table counting crashes, drivers or everyone killed?", "Does the report describe involvement or a causal estimate?"],
		whatWouldChangeMinds: ["Use the breakdown by person type before claiming which people died."],
		misconceptions: ["The number killed is not the number of impaired drivers killed."],
		editorSummary: "The impairment criterion applies to at least one driver.",
		population: "Crashes and road users represented by the cited U.S. traffic injury and mortality data.",
		scope: "Is the table counting crashes, drivers or everyone killed?",
		uncertainty: "The reported national total can use estimates where tests are missing.",
		sources: [
			reference("Traffic Safety Facts: Alcohol-Impaired Driving, 2024 Data", "National Highway Traffic Safety Administration", "https://crashstats.nhtsa.dot.gov/Api/Public/Publication/813815", "Defines driver involvement, the fatalities counted, and imputation of missing values."),
			reference("Glossary of Highway Safety Terms and Definitions", "National Highway Traffic Safety Administration", "https://www.nhtsa.gov/resources-guide/glossary-highway-safety-terms-and-definitions", "Defines recorded injury severity and impaired driving safety measures.")
		]
	})
];
