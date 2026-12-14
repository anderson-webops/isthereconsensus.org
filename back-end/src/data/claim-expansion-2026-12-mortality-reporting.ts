import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:39:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function mortalityEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "health-and-medicine",
		searchDatabases: ["National Vital Statistics System definitions and methods, CDC WONDER documentation, and national mortality surveillance reports"],
		excludedEvidence: ["Exclude personal medical interpretation, attribution of individual deaths, and causal claims based only on aggregate statistics."]
	}, checkedAt);
}

export const mortalityReportingClaims = [
	mortalityEntry({
		slug: "is-the-underlying-cause-of-death-the-final-condition-on-a-death-certificate",
		title: "Is the underlying cause of death the same as the immediate cause?",
		bottomLine: "Not necessarily. The immediate cause is the final disease or injury that led directly to death. The underlying cause is the disease, injury, or circumstance that started that chain. If the certificate reports several steps, official statistics use coding rules to select the underlying cause.",
		stableCore: ["An immediate cause and an initiating cause can describe different steps.", "U.S. national underlying-cause tables assign one underlying cause to each death."],
		openQuestions: ["Does the table use the underlying cause or all mentions?", "How does the source describe the sequence on the certificate?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["U.S. national underlying-cause tables assign one underlying cause to each death."],
		editorSummary: "An immediate cause and an initiating cause can describe different steps.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Does the table use the underlying cause or all mentions?",
		uncertainty: "Coding follows published rules and depends on the available record.",
		sources: [
			reference("Physician's Handbook on Medical Certification of Death", "National Center for Health Statistics", "https://www.cdc.gov/nchs/data/nvss/handbook/2023-physicians-mcod-handbook.pdf#page=17", "Explains the immediate cause, upstream conditions and other contributing conditions on the death certificate."),
			reference("Cause of Death", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/cause-of-death.htm", "Defines the underlying cause and distinguishes other reported conditions.")
		]
	}),
	mortalityEntry({
		slug: "can-one-death-appear-under-two-conditions-in-a-multiple-cause-table",
		title: "Can one death appear under two conditions in a multiple-cause table?",
		bottomLine: "Yes. A certificate can mention more than one condition. In a table that counts any mention, a death with two listed conditions can appear in both rows. Adding those rows can count the same person twice; it does not give the number of distinct deaths.",
		stableCore: ["Multiple-cause rows can overlap.", "A total of distinct records requires an unduplicated selection."],
		openQuestions: ["Are rows based on any mention or one underlying classification?", "Can the query select either condition and count each death once?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["A total of distinct records requires an unduplicated selection."],
		editorSummary: "Multiple-cause rows can overlap. A total of distinct records requires an unduplicated selection.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Are rows based on any mention or one underlying classification?",
		uncertainty: "The extent of overlap depends on the conditions and the table.",
		sources: [
			reference("Cause of Death", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/cause-of-death.htm", "Defines the underlying cause and distinguishes other reported conditions."),
			reference("Provisional Mortality by Multiple Cause of Death", "Centers for Disease Control and Prevention", "https://wonder.cdc.gov/wonder/help/mcd-provisional.html", "Defines residence-based reporting, multiple mentions, privacy suppression, and rates.")
		]
	}),
	mortalityEntry({
		slug: "does-a-count-of-deaths-by-county-always-mean-the-deaths-happened-there",
		title: "Does a county death count always mean the deaths happened in that county?",
		bottomLine: "No. A residence-based table groups deaths by where people lived. An occurrence-based table groups them by where they died. For example, a resident who dies in a hospital in another county can be assigned to their home county in a resident mortality table.",
		stableCore: ["Usual residence and place of death are separate fields.", "The geography in a mortality table depends on its reporting definition."],
		openQuestions: ["Does the table say residence or occurrence?", "Does the population denominator cover the same places as the numerator?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["The geography in a mortality table depends on its reporting definition."],
		editorSummary: "Usual residence and place of death are separate fields.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Does the table say residence or occurrence?",
		uncertainty: "Exact definitions and geographic coverage depend on the series.",
		sources: [
			reference("U.S. Standard Certificate of Death", "National Center for Health Statistics", "https://www.cdc.gov/nchs/data/dvs/std-dcrt.pdf", "Shows separate fields for usual residence and place of death."),
			reference("Provisional Mortality by Multiple Cause of Death", "Centers for Disease Control and Prevention", "https://wonder.cdc.gov/wonder/help/mcd-provisional.html", "Defines residence-based reporting, multiple mentions, privacy suppression, and rates.")
		]
	}),
	mortalityEntry({
		slug: "why-can-last-months-provisional-death-count-rise-in-a-new-release",
		title: "Why can last month's provisional death count rise in a new release?",
		bottomLine: "Death certificates arrive and are processed after the death occurred. A later release can therefore add deaths to a month that has already ended. A drop at the right edge of a provisional chart may reflect incomplete reporting rather than a real decline.",
		stableCore: ["Provisional counts may be revised as more records arrive.", "Completeness can differ across periods, places, and causes."],
		openQuestions: ["How long after the end of the month was the estimate released?", "Is a later data snapshot or a completeness estimate available?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["Completeness can differ across periods, places, and causes."],
		editorSummary: "Provisional counts may be revised as more records arrive.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "How long after the end of the month was the estimate released?",
		uncertainty: "The pace of reporting varies across jurisdictions and groups.",
		sources: [
			reference("Quarterly Provisional Mortality Estimates: Technical Notes", "National Center for Health Statistics", "https://www.cdc.gov/nchs/nvss/vsrr/mortality-technical-notes.htm", "Explains delay and completeness of provisional mortality data."),
			reference("Timeliness of Death Certificate Data", "National Center for Health Statistics", "https://www.cdc.gov/nchs/data/vsrr/vsrr040.pdf", "Compares the availability of provisional records over time with final counts.")
		]
	}),
	mortalityEntry({
		slug: "does-suppressed-mean-zero-in-a-mortality-table",
		title: "Does 'suppressed' mean zero in a mortality table?",
		bottomLine: "No. Suppression means the source withheld a value, often to protect privacy for a small group. The source may also flag a rate as unreliable for a different reason, such as limited precision. Keep those labels distinct from a published zero.",
		stableCore: ["A suppressed cell does not report a numerical count.", "A confidentiality rule and a statistical reliability flag serve different purposes."],
		openQuestions: ["What rule does the specific release use for suppression?", "Has the agency shown an unsuppressed estimate at a broader level?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["A confidentiality rule and a statistical reliability flag serve different purposes."],
		editorSummary: "A suppressed cell does not report a numerical count.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "What rule does the specific release use for suppression?",
		uncertainty: "Policies differ across releases and data products.",
		sources: [
			reference("Provisional Mortality by Multiple Cause of Death", "Centers for Disease Control and Prevention", "https://wonder.cdc.gov/wonder/help/mcd-provisional.html", "Defines residence-based reporting, multiple mentions, privacy suppression, and rates."),
			reference("Multiple Cause of Death, 1999–2020", "Centers for Disease Control and Prevention", "https://wonder.cdc.gov/wonder/help/mcd.html", "Documents the distinction between suppression for confidentiality and flags for statistical reliability.")
		]
	}),
	mortalityEntry({
		slug: "can-a-leading-cause-of-death-move-up-even-if-its-own-rate-is-unchanged",
		title: "Can a leading cause of death move up even if its own rate is unchanged?",
		bottomLine: "Yes. Rank depends on how a cause compares with others. If another cause falls below it, the first cause can move up even with no increase in its own rate. U.S. national rankings also use a designated list of eligible causes and are ordered by number of deaths.",
		stableCore: ["A rank is relative to other eligible causes.", "A rate tracks a cause using a population denominator."],
		openQuestions: ["Did the set of ranked causes stay the same?", "What happened to the cause's own count and rate?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["A rate tracks a cause using a population denominator."],
		editorSummary: "A rank is relative to other eligible causes.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Did the set of ranked causes stay the same?",
		uncertainty: "Changes in rankings alone do not identify the size or direction of a rate change.",
		sources: [
			reference("Cause-of-Death Ranking", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/cause-of-death-ranking.htm", "Describes ranking by number of deaths within a selected list of causes."),
			reference("Leading Causes of Death", "National Center for Health Statistics", "https://www.cdc.gov/nchs/nvss/leading-causes-of-death.htm", "Explains why rank and mortality rate can change independently.")
		]
	}),
	mortalityEntry({
		slug: "are-period-and-birth-cohort-infant-mortality-rates-based-on-the-same-deaths",
		title: "Are period and birth-cohort infant mortality rates based on the same deaths?",
		bottomLine: "Not exactly. The period file counts infant deaths that occurred in the year, including some babies born the previous year. The birth-cohort file follows babies born in the named year and includes deaths before age one even if they occurred the following year. Both use live births from the named year as their denominator.",
		stableCore: ["Period and birth-cohort files assign deaths to a year differently.", "A birth-cohort file needs follow-up beyond the end of the birth year."],
		openQuestions: ["Does the table label the year by death or by birth?", "Was there enough follow-up to observe deaths before age one?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["A birth-cohort file needs follow-up beyond the end of the birth year."],
		editorSummary: "Period and birth-cohort files assign deaths to a year differently.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Does the table label the year by death or by birth?",
		uncertainty: "The difference depends on the timing of births and deaths near year boundaries.",
		sources: [
			reference("Linked Birth and Infant Death Data", "National Center for Health Statistics", "https://www.cdc.gov/nchs/nvss/linked-birth.htm", "Defines the period and birth-cohort files, including their respective numerators."),
			reference("Rate: Death and Related Rates", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/rate.htm", "Gives numerators and denominators for population, infant, and fetal death rates.")
		]
	}),
	mortalityEntry({
		slug: "do-infant-and-fetal-mortality-rates-use-the-same-denominator",
		title: "Do infant and fetal mortality rates use the same denominator?",
		bottomLine: "No. In U.S. national reporting, infant mortality is measured per 1,000 live births. A fetal mortality measure for a specified gestational threshold uses the sum of live births and fetal deaths that meet the threshold. The two rates therefore describe different events and populations.",
		stableCore: ["Infant deaths occur after live birth.", "The fetal death rate denominator includes qualifying fetal deaths as well as live births."],
		openQuestions: ["Which gestational threshold does the table use?", "Does the rate refer to fetal, infant, or perinatal deaths?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["The fetal death rate denominator includes qualifying fetal deaths as well as live births."],
		editorSummary: "Infant deaths occur after live birth. The fetal death rate denominator includes qualifying fetal deaths as well as live births.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Which gestational threshold does the table use?",
		uncertainty: "Local reporting thresholds and published measures can differ.",
		sources: [
			reference("Rate: Death and Related Rates", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/rate.htm", "Gives numerators and denominators for population, infant, and fetal death rates."),
			reference("Fetal Death", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/fetal-death.htm", "Defines fetal death and explains that reporting requirements can vary by gestational age.")
		]
	}),
	mortalityEntry({
		slug: "do-all-us-pregnancy-related-death-statistics-use-a-42-day-cutoff",
		title: "Do all U.S. pregnancy-related death statistics use a 42-day cutoff?",
		bottomLine: "No. The National Center for Health Statistics maternal mortality measure includes related deaths during pregnancy or within 42 days after it ends, subject to its coding definition. CDC's Pregnancy Mortality Surveillance System can count a pregnancy-related death through one year after the pregnancy ends. Timing alone does not establish that a death was related to pregnancy.",
		stableCore: ["The maternal mortality and pregnancy-related surveillance measures are distinct.", "The eligible time window is one reason their totals can differ."],
		openQuestions: ["Which program and definition produced the estimate?", "Which time window and cause rules were used?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["The eligible time window is one reason their totals can differ."],
		editorSummary: "The maternal mortality and pregnancy-related surveillance measures are distinct.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Which program and definition produced the estimate?",
		uncertainty: "Neither measure can be inferred from the date of a death alone.",
		sources: [
			reference("Maternal Mortality Frequently Asked Questions", "National Center for Health Statistics", "https://www.cdc.gov/nchs/maternal-mortality/faq.htm", "Defines the national maternal mortality measure and its time window."),
			reference("About the Pregnancy Mortality Surveillance System Data", "Centers for Disease Control and Prevention", "https://www.cdc.gov/maternal-mortality/php/pregnancy-mortality-surveillance-data/about.html", "Explains surveillance for pregnancy-related deaths through one year after a pregnancy ends.")
		]
	}),
	mortalityEntry({
		slug: "is-injury-mechanism-the-same-as-intent-in-mortality-data",
		title: "Is injury mechanism the same as intent in mortality data?",
		bottomLine: "No. Mechanism describes how the injury occurred, such as a fall. Intent describes how it is classified, for example as unintentional or undetermined. Reports can group by one, by the other, or by both. The mechanism label by itself does not tell you the intent.",
		stableCore: ["Mechanism and intent are different dimensions of injury coding.", "A table for one mechanism can include more than one intent category."],
		openQuestions: ["Is the table filtered by mechanism, intent, or both?", "How does the source treat undetermined intent?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["A table for one mechanism can include more than one intent category."],
		editorSummary: "Mechanism and intent are different dimensions of injury coding.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Is the table filtered by mechanism, intent, or both?",
		uncertainty: "The available data and coding framework affect classification.",
		sources: [
			reference("Injury Mortality Data", "National Center for Health Statistics", "https://www.cdc.gov/nchs/injury/injury_mortality.htm", "Distinguishes mechanism, intent, and the nature of an injury."),
			reference("Injury Mortality: United States", "National Center for Health Statistics", "https://data.cdc.gov/National-Center-for-Health-Statistics/NCHS-Injury-Mortality-United-States/nt65-c7a7", "Provides definitions and tabulation categories for injury mechanism and intent.")
		]
	}),
	mortalityEntry({
		slug: "can-a-change-in-cause-of-death-coding-affect-a-mortality-trend",
		title: "Can a change in cause-of-death coding affect a mortality trend?",
		bottomLine: "Yes. A revision can change which category receives an otherwise similar record. Analysts can compare the same records under both coding systems to estimate how much of a break is due to classification. Look for that comparison when a mortality series crosses a revision.",
		stableCore: ["Coding revisions can shift deaths between categories.", "A comparability ratio measures the effect of the coding change on a category."],
		openQuestions: ["Did the classification change between the years compared?", "Are results from dual coding available for the category?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["A comparability ratio measures the effect of the coding change on a category."],
		editorSummary: "Coding revisions can shift deaths between categories.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Did the classification change between the years compared?",
		uncertainty: "Effects differ by cause; a ratio for one category cannot be reused for another.",
		sources: [
			reference("Comparability Ratio", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/comparability-ratio.htm", "Shows how a change to the mortality classification can move deaths between categories."),
			reference("Comparability Between ICD Revisions", "National Center for Health Statistics", "https://www.cdc.gov/nchs/nvss/mortality/comparability_icd.htm", "Explains how comparability studies measure the impact of a revision on trends.")
		]
	}),
	mortalityEntry({
		slug: "does-an-excess-death-estimate-depend-on-the-baseline",
		title: "Does an excess death estimate depend on the baseline?",
		bottomLine: "Yes. It compares observed deaths with an expected count or other stated reference. For example, 120 observed deaths are 20 above a baseline of 100 but only 5 above a baseline of 115. The estimate describes a difference; by itself it does not identify what caused it.",
		stableCore: ["An excess estimate requires a defined expectation.", "Different reasonable reference periods or models can produce different estimates."],
		openQuestions: ["What model, period, and threshold define the baseline?", "How does the analysis handle reporting delays or missing counts?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["Different reasonable reference periods or models can produce different estimates."],
		editorSummary: "An excess estimate requires a defined expectation.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "What model, period, and threshold define the baseline?",
		uncertainty: "The baseline has its own assumptions and statistical uncertainty.",
		sources: [
			reference("Excess Deaths Associated with COVID-19: Methods", "National Center for Health Statistics", "https://www.cdc.gov/nchs/nvss/vsrr/covid19/excess_deaths.htm", "Illustrates estimating excess deaths relative to modeled expected values or a threshold."),
			reference("Potentially Excess Deaths", "National Center for Health Statistics", "https://www.cdc.gov/nchs/nvss/potentially_excess_deaths.htm", "Illustrates a different definition of expected deaths and the need to identify the specific baseline.")
		]
	}),
	mortalityEntry({
		slug: "is-a-causes-share-of-deaths-the-same-as-its-population-death-rate",
		title: "Is a cause's share of deaths the same as its population death rate?",
		bottomLine: "No. A cause's share divides its deaths by deaths from all causes. A crude cause-specific rate divides its deaths by the population. If other causes of death increase while this cause's deaths and the population stay the same, its share falls even though its rate stays steady.",
		stableCore: ["The share uses all deaths as its denominator.", "A population death rate can stay steady when the share changes."],
		openQuestions: ["Does the chart describe the share of all deaths or deaths per population?", "Is the population rate crude or age-adjusted?"],
		whatWouldChangeMinds: ["Compare the published numerator, denominator, and reporting rules before interpreting the result."],
		misconceptions: ["A population death rate can stay steady when the share changes."],
		editorSummary: "The share uses all deaths as its denominator.",
		population: "U.S. mortality statistics in the cited National Center for Health Statistics and CDC reporting systems.",
		scope: "Does the chart describe the share of all deaths or deaths per population?",
		uncertainty: "Use matching geography and time periods when comparing rates.",
		sources: [
			reference("Mortality in the United States, 2024", "National Center for Health Statistics", "https://www.cdc.gov/nchs/data/databriefs/db548.pdf#page=12", "Shows counts, shares of all deaths, and population-based rates side by side."),
			reference("Rate: Death and Related Rates", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/rate.htm", "Gives numerators and denominators for population, infant, and fetal death rates.")
		]
	})
];
