import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:17:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function demographyEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["Official Census Bureau, IRS, United Nations and vital statistics methods and tabulations"],
		excludedEvidence: ["Exclude causal conclusions based only on summary counts or rates and comparisons with incompatible definitions."]
	}, checkedAt);
}

export const demographicStatisticsClaims = [
	demographyEntry({
		slug: "does-zero-net-migration-mean-nobody-moved",
		title: "Does zero net migration mean nobody moved?",
		bottomLine: "No. Net migration subtracts departures from arrivals. A town with 500 arrivals and 500 departures has zero net migration, although many people moved. Another town with neither arrivals nor departures has the same net figure but very different movement.",
		stableCore: ["Net migration measures the balance of two flows.", "Arrival and departure totals show movement hidden by the balance."],
		openQuestions: ["Are arrivals and departures counted over the same period?", "Do both totals cover the same boundary and population?"],
		whatWouldChangeMinds: ["Check the two flows separately before comparing places with the same net figure."],
		misconceptions: ["A net figure is not a count of all moves."],
		editorSummary: "Net migration measures the balance of two flows.",
		population: "Migration tables for a defined geographic area.",
		scope: "Net balance versus gross movement.",
		uncertainty: "Counts can refer to people or events, depending on the source.",
		sources: [
			reference("Population and Housing Unit Estimates Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/popest/about/glossary.html", "Defines components of change, net migration and the population estimates residual."),
			reference("International Migration Flows", "United Nations Population Division", "https://www.un.org/development/desa/pd/data/international-migration-flows", "Separates recorded inflows and outflows and describes comparability limitations.")
		]
	}),
	demographyEntry({
		slug: "does-the-number-of-international-migrants-show-how-many-arrived-this-year",
		title: "Does the international migrant stock show how many people arrived this year?",
		bottomLine: "No. Migrant stock counts people in a place at a point in time under the dataset's definition. It can include people who have lived there for decades. Annual arrivals are a flow measured over a year. Even a change in the stock is not the same as arrivals: people can also leave or die.",
		stableCore: ["Stock is a snapshot; arrivals are measured over a period.", "Stocks and flows can use different definitions of who counts as a migrant."],
		openQuestions: ["Does this dataset classify by birthplace, citizenship or residence history?", "Is the number a same-day snapshot or a count across a year?"],
		whatWouldChangeMinds: ["Match the published stock and flow measures and check the components needed to reconcile them."],
		misconceptions: ["An unchanged stock can coexist with arrivals."],
		editorSummary: "Stock is a snapshot; arrivals are measured over a period.",
		population: "International migration statistics.",
		scope: "Migrant stock as distinct from annual inflow.",
		uncertainty: "Data availability, timing and coverage affect cross-country comparisons.",
		sources: [
			reference("International Migrant Stock", "United Nations Population Division", "https://www.un.org/development/desa/pd/content/international-migrant-stock/", "Provides estimates of migrant populations at specified dates."),
			reference("International Migration Flows", "United Nations Population Division", "https://www.un.org/development/desa/pd/data/international-migration-flows", "Separates recorded inflows and outflows and describes comparability limitations.")
		]
	}),
	demographyEntry({
		slug: "does-the-acs-count-every-time-someone-moved-in-a-year",
		title: "Does the American Community Survey count every move someone made in a year?",
		bottomLine: "No. The survey compares where a person lives now with where they lived one year earlier. It cannot tell from those two addresses whether the person also lived somewhere else in between. Someone who moved away and returned could have the same address at both dates.",
		stableCore: ["The question compares two reference points.", "Multiple moves between those points can go unrecorded."],
		openQuestions: ["Does the table count people or reported moves?", "Are both addresses within the geographic area being analyzed?"],
		whatWouldChangeMinds: ["Compare survey answers with a source recording a full address history."],
		misconceptions: ["A same-address response does not prove the person never moved during the year."],
		editorSummary: "The question compares two reference points.",
		population: "U.S. American Community Survey geographic mobility estimates.",
		scope: "What an endpoint comparison can measure.",
		uncertainty: "The result also depends on who the survey covers and whether respondents report addresses accurately.",
		sources: [
			reference("Residence 1 Year Ago and Migration", "U.S. Census Bureau", "https://www.census.gov/acs/www/about/why-we-ask-each-question/migration/", "Describes the question asking where a respondent lived one year before the survey."),
			reference("Frequently Asked Questions About Migration and Geographic Mobility", "U.S. Census Bureau", "https://www.census.gov/topics/population/migration/about/faqs.html", "Distinguishes survey definitions and reference periods used for domestic mobility.")
		]
	}),
	demographyEntry({
		slug: "do-irs-migration-statistics-count-everyone-who-moves",
		title: "Do IRS migration statistics count everyone who moves?",
		bottomLine: "No. The IRS estimates movement from address changes on tax returns it can match across filing years. Returns stand in for households and people recorded on returns stand in for individuals. People without matching filings can be missed, and a tax mailing address can differ from where someone lives.",
		stableCore: ["A matched change in address is used as a signal of movement.", "The data are based on tax records rather than a full population register."],
		openQuestions: ["Did the period span a change in the IRS matching method?", "Are the tabulated units returns or people represented on returns?"],
		whatWouldChangeMinds: ["Compare the direction and size of flows with survey estimates for the same geography."],
		misconceptions: ["IRS counts are not a census of all movers."],
		editorSummary: "A matched change in address is used as a signal of movement.",
		population: "U.S. IRS Statistics of Income state and county migration tables.",
		scope: "Coverage and measurement limits of tax-return address changes.",
		uncertainty: "Filing, matching and mailing-address differences can affect comparisons.",
		sources: [
			reference("Migration Data", "Internal Revenue Service", "https://www.irs.gov/statistics/soi-tax-stats-migration-data", "Describes matched return addresses and the published proxies for households and individuals."),
			reference("2022–2023 Migration Data Users Guide", "Internal Revenue Service", "https://www.irs.gov/pub/irs-soi/2324inpublicmigdoc.pdf", "Documents coverage and explains that a return address may be a mailing address rather than a residence.")
		]
	}),
	demographyEntry({
		slug: "why-can-counties-have-domestic-migration-when-it-nets-to-zero-nationally",
		title: "Why can counties have domestic migration when it nets to zero nationally?",
		bottomLine: "A move between two counties inside the country is a departure for one county and an arrival for the other. Those effects cancel when you combine both counties. Moving within the country changes where people live, while international migration can also change how many people live in the country overall.",
		stableCore: ["A move within a larger area can cross one of its local boundaries.", "Net internal flows cancel when all included origins and destinations are combined consistently."],
		openQuestions: ["Does the larger area contain both ends of the move?", "Is the analysis combining balances or adding all arrivals?"],
		whatWouldChangeMinds: ["Compare both sides of each flow using common county and national boundaries."],
		misconceptions: ["Adding local arrivals alone is not the population change caused by domestic migration nationally."],
		editorSummary: "A move within a larger area can cross one of its local boundaries.",
		population: "U.S. domestic migration across county boundaries.",
		scope: "Why an internal move redistributes people without adding to the national total.",
		uncertainty: "Coverage differences, rounding or separate statistical adjustments can prevent exact cancellation in published tables.",
		sources: [
			reference("Population and Housing Unit Estimates Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/popest/about/glossary.html", "Defines components of change, net migration and the population estimates residual."),
			reference("State and County Terms and Definitions", "U.S. Census Bureau", "https://cdn.www.census.gov/programs-surveys/popest/about/glossary/state-and-county.html", "Explains state and county components and the population estimates model.")
		]
	}),
	demographyEntry({
		slug: "can-a-citys-median-age-rise-because-younger-people-move-away",
		title: "Can a city’s median age rise because younger people move away?",
		bottomLine: "Yes. Median age is the midpoint of the age distribution. If enough younger residents leave, the midpoint can shift upward even without much change to the oldest age groups. Births, deaths and people of different ages moving in can also shift the midpoint.",
		stableCore: ["The median depends on the whole ordering of residents by age.", "A rising median does not identify which part of the age distribution changed."],
		openQuestions: ["Which age groups grew or shrank?", "Did city boundaries stay the same?"],
		whatWouldChangeMinds: ["Compare age distributions and age-specific movement instead of relying on the median alone."],
		misconceptions: ["Median age is not the average age or a direct count of older people."],
		editorSummary: "The median depends on the whole ordering of residents by age.",
		population: "Places tracked across population estimates.",
		scope: "Separating a change in the age distribution from aging in place.",
		uncertainty: "Several factors can change the median at once, and grouped tables can obscure detail.",
		sources: [
			reference("2024 ACS Subject Definitions", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/acs/tech_docs/subject_definitions/2024_ACSSubjectDefinitions.pdf", "Defines the survey's age measures, median age and age dependency ratios."),
			reference("America’s History Through the Ages", "U.S. Census Bureau", "https://www.census.gov/library/stories/2026/11/americas-history-through-the-ages.html", "Uses age pyramids to track the changing shape of historical U.S. cohorts.")
		]
	}),
	demographyEntry({
		slug: "what-does-a-bulge-in-a-population-pyramid-show",
		title: "What does a bulge in a population pyramid show?",
		bottomLine: "A bulge means the chart shows more people at certain ages than in the age groups directly beside them. A large birth cohort can produce one that moves up the chart as its members age. Migration and survival can also shape it, so the chart alone does not tell you the cause.",
		stableCore: ["A population pyramid displays the size or share of age groups.", "The same birth cohort appears at older ages in later cross-sections."],
		openQuestions: ["Does the chart show counts or shares?", "Do the age bins have equal widths?"],
		whatWouldChangeMinds: ["Follow the same cohort across years and compare it with birth and migration records."],
		misconceptions: ["A bulge does not prove there was a baby boom."],
		editorSummary: "A population pyramid displays the size or share of age groups.",
		population: "Population age distributions shown in pyramids.",
		scope: "Read a feature of the chart without treating it as a causal explanation.",
		uncertainty: "Grouped ages, survey error and age rounding can alter the apparent shape.",
		sources: [
			reference("America’s History Through the Ages", "U.S. Census Bureau", "https://www.census.gov/library/stories/2026/11/americas-history-through-the-ages.html", "Uses age pyramids to track the changing shape of historical U.S. cohorts."),
			reference("2024 ACS Subject Definitions", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/acs/tech_docs/subject_definitions/2024_ACSSubjectDefinitions.pdf", "Defines the survey's age measures, median age and age dependency ratios.")
		]
	}),
	demographyEntry({
		slug: "does-the-age-dependency-ratio-count-people-who-dont-work",
		title: "Does the age dependency ratio count people who don’t work?",
		bottomLine: "No. It groups people by age. In one U.S. Census Bureau definition, it compares people under 18 and people 65 or older with those aged 18 to 64. It treats everyone in an age group alike, even though some older adults work and some adults in the middle group do not.",
		stableCore: ["The ratio uses age cutoffs rather than employment or income.", "Different publishers can use different cutoffs for the working-age group."],
		openQuestions: ["Which ages are in the numerator and denominator?", "Would actual labor-force participation answer the question better?"],
		whatWouldChangeMinds: ["Compare the age ratio with employment rates for those same age groups."],
		misconceptions: ["The ratio does not count how many people one worker actually supports."],
		editorSummary: "The ratio uses age cutoffs rather than employment or income.",
		population: "Age-based dependency indicators.",
		scope: "Scope of a demographic ratio rather than actual financial dependence.",
		uncertainty: "Published ratios can differ because of age cutoffs, even for the same population.",
		sources: [
			reference("2024 ACS Subject Definitions", "U.S. Census Bureau", "https://www2.census.gov/programs-surveys/acs/tech_docs/subject_definitions/2024_ACSSubjectDefinitions.pdf", "Defines the survey's age measures, median age and age dependency ratios."),
			reference("Local Data Portal Methodology", "OECD", "https://localdataportal.oecd.org/methodology.html?lang=en&view=general", "Defines an age dependency ratio with different working-age cutoffs.")
		]
	}),
	demographyEntry({
		slug: "how-can-a-place-have-a-higher-death-rate-without-higher-rates-at-each-age",
		title: "How can a place have a higher death rate without higher rates at each age?",
		bottomLine: "A place with more older residents can have more deaths per person overall, even if people of the same age die at the same rates in both places. A crude rate uses each place's actual age mix. An age-adjusted rate compares what the rates would look like under a shared age mix.",
		stableCore: ["A crude rate reflects both age-specific rates and population composition.", "Age adjustment applies the same set of age weights to the populations being compared."],
		openQuestions: ["Were the same standard population and age bands used?", "Is the comparison about actual local burden or about rates with age held comparable?"],
		whatWouldChangeMinds: ["Inspect age-specific death rates and recalculate the standardized comparison."],
		misconceptions: ["Age adjustment does not control for factors other than age."],
		editorSummary: "A crude rate reflects both age-specific rates and population composition.",
		population: "Comparisons of mortality rates between populations.",
		scope: "Illustrate how age composition affects a crude death rate.",
		uncertainty: "Age-adjusted summaries can still hide differences within age groups.",
		sources: [
			reference("Age Adjustment", "National Center for Health Statistics", "https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm", "Explains how applying common age weights changes the interpretation of comparison rates."),
			reference("Civil Registration and Vital Statistics Training Manual", "National Center for Health Statistics", "https://www.cdc.gov/nchs/data/isp/Participants_Manual.pdf#page=133", "Presents crude and age-adjusted rates alongside age-specific rates and standard weights.")
		]
	}),
	demographyEntry({
		slug: "can-births-rise-while-the-general-fertility-rate-falls",
		title: "Can births rise while the general fertility rate falls?",
		bottomLine: "Yes. The birth count can rise while the population used to calculate the rate rises faster. In U.S. reporting, the general fertility rate expresses births per 1,000 females ages 15 to 44. A place can therefore record more births but fewer births per 1,000 people in that denominator.",
		stableCore: ["A count and a rate have different units.", "The U.S. general fertility rate uses a narrower denominator than the crude birth rate."],
		openQuestions: ["Which year and age range does the denominator cover?", "Does the headline refer to total fertility, general fertility or the crude birth rate?"],
		whatWouldChangeMinds: ["Check the birth count and the matching population denominator in the same release."],
		misconceptions: ["A higher birth count does not by itself show higher fertility."],
		editorSummary: "A count and a rate have different units.",
		population: "U.S. natality counts and general fertility rates.",
		scope: "Identify how denominators permit opposite changes in counts and rates.",
		uncertainty: "Provisional and final statistics can use different counts and population estimates.",
		sources: [
			reference("Births and Natality", "National Center for Health Statistics", "https://www.cdc.gov/nchs/fastats/births.htm", "Reports counts, birth rates and general fertility rates with distinct units and denominators."),
			reference("Births: Final Data for 2024", "National Center for Health Statistics", "https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-02.pdf", "Documents final U.S. birth counts and age-based rate calculations.")
		]
	}),
	demographyEntry({
		slug: "how-can-two-places-with-the-same-population-density-feel-different",
		title: "How can two places with the same population density feel different?",
		bottomLine: "Overall density divides all residents by all land area. It can be the same in a place where people live close together in a small center and a place where they are spread evenly across the land. Population-weighted density gives areas with more residents more weight, so it can distinguish those patterns at the scale used.",
		stableCore: ["Area-wide density loses information about where people live inside the boundary.", "Population-weighted density averages local densities with more weight on populated areas."],
		openQuestions: ["What geographic units are used to measure local density?", "Do comparisons use matching land-area definitions?"],
		whatWouldChangeMinds: ["Calculate both whole-area density and population-weighted density from the same local units."],
		misconceptions: ["Population-weighted density is not a direct measure of street crowding or congestion."],
		editorSummary: "Area-wide density loses information about where people live inside the boundary.",
		population: "Population density measures for metropolitan and other geographic areas.",
		scope: "Difference between density of land and density around residents.",
		uncertainty: "Population-weighted results depend on the size and shape of the local units.",
		sources: [
			reference("Patterns of Metropolitan and Micropolitan Population Change: 2000 to 2010", "U.S. Census Bureau", "https://www.census.gov/content/dam/Census/library/publications/2012/dec/c2010sr-01.pdf#page=33", "Defines population-weighted density from the distribution of people across census tracts."),
			reference("World Urbanization Prospects: Glossary of Demographic Terms", "United Nations Population Division", "https://population.un.org/wup/glossary-demographic-terms", "Defines demographic and geographic indicators used in urban population comparisons.")
		]
	}),
	demographyEntry({
		slug: "can-the-urban-population-grow-while-the-urban-share-shrinks",
		title: "Can the urban population grow while the urban share shrinks?",
		bottomLine: "Yes. If the urban population rises from 60 to 66 while the total rises from 100 to 120, the urban share falls from 60% to 55%. The number of urban residents and the share living in urban areas answer different questions.",
		stableCore: ["Urban population counts can grow more slowly than the total population.", "Urban share divides the urban count by the full population."],
		openQuestions: ["Did the same definition of urban apply at both dates?", "Do reported changes refer to a count or percentage?"],
		whatWouldChangeMinds: ["Calculate both the urban count and its share from the same series."],
		misconceptions: ["Urban head-count growth alone does not show that a country became more urban by share."],
		editorSummary: "Urban population counts can grow more slowly than the total population.",
		population: "Urban and total population time series.",
		scope: "Urban population growth versus an increasing urban share.",
		uncertainty: "Reclassification can change the measured count even if people remain at the same addresses.",
		sources: [
			reference("World Urbanization Prospects: Glossary of Demographic Terms", "United Nations Population Division", "https://population.un.org/wup/glossary-demographic-terms", "Defines demographic and geographic indicators used in urban population comparisons."),
			reference("World Urbanization Prospects 2025: Summary of Results", "United Nations Population Division", "https://population.un.org/wup/assets/Publications/undesa_pd_2025_wup2025_summary_of_results_final.pdf", "Separates growth of population in urban places from the increasing share of people living in them.")
		]
	}),
	demographyEntry({
		slug: "what-does-a-population-change-residual-mean",
		title: "What does a residual mean in U.S. population estimates?",
		bottomLine: "It is a separately reported adjustment or remainder, not a category of births, deaths or moves. The Census Bureau explains that it can reflect the geographic and methodological reconciliation needed to make estimates agree across levels. Check the release notes before treating it as evidence of any one kind of change.",
		stableCore: ["Some releases report a residual in addition to the named components of population change.", "The residual cannot be interpreted automatically as uncounted migration."],
		openQuestions: ["Which estimate year or vintage is being used?", "Does the particular table document what went into its residual?"],
		whatWouldChangeMinds: ["Compare change and reported components and read the explanations for that vintage."],
		misconceptions: ["A residual is not a direct measure of people moving."],
		editorSummary: "Some releases report a residual in addition to the named components of population change.",
		population: "U.S. Census Bureau Population Estimates Program tables.",
		scope: "Interpret a residual shown alongside population components.",
		uncertainty: "The mix of adjustments behind a residual can vary by series and release.",
		sources: [
			reference("Population and Housing Unit Estimates Glossary", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/popest/about/glossary.html", "Defines components of change, net migration and the population estimates residual."),
			reference("State and County Terms and Definitions", "U.S. Census Bureau", "https://cdn.www.census.gov/programs-surveys/popest/about/glossary/state-and-county.html", "Explains state and county components and the population estimates model.")
		]
	})
];
