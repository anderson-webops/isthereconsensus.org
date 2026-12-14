import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:16:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function tourismEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["UN tourism statistics recommendations, Eurostat tourism metadata and U.S. satellite accounts"],
		excludedEvidence: ["Exclude claims about particular destinations without comparable coverage, periods and statistical units."]
	}, checkedAt);
}

export const tourismStatisticsClaims = [
	tourismEntry({
		slug: "do-tourist-arrivals-count-unique-people",
		title: "Do tourist arrivals count unique people?",
		bottomLine: "Usually not. An arrivals series counts qualifying entries or check-ins during a period. One traveler can visit twice and be counted twice. In accommodation data, a guest who switches hotels on the same trip can also generate a new arrival record at each property.",
		stableCore: ["Arrivals are events rather than a count of distinct people.", "Border arrivals and accommodation arrivals use different counting points."],
		openQuestions: ["Is this a border or an accommodation series?", "Does the agency separately report unique people who traveled?"],
		whatWouldChangeMinds: ["Check the observation unit before comparing arrivals with a count of people who took at least one trip."],
		misconceptions: ["Two arrival records do not require two different travelers."],
		editorSummary: "Arrivals are events rather than a count of distinct people.",
		population: "Published tourism arrivals and accommodation check-ins.",
		scope: "Arrivals versus unique travelers.",
		uncertainty: "Repeated trips and property changes are not separately identifiable from the headline total.",
		sources: [
			reference("International Recommendations for Tourism Statistics 2008", "United Nations Statistics Division", "https://unstats.un.org/unsd/tradeserv/tourism/08-40120%20irts%202008_web_final%20version%20_22%20february%202010.pdf", "Defines visitors, tourism trips, usual environment and residence for international comparisons."),
			reference("Occupancy of Tourist Accommodation Establishments: Metadata", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/tour_occ_or_esms.htm", "Defines residence, accommodation arrivals, guest-nights and net occupancy denominators.")
		]
	}),
	tourismEntry({
		slug: "do-hotel-arrivals-cover-every-visitor-to-a-destination",
		title: "Do hotel arrivals cover every visitor to a destination?",
		bottomLine: "No. They cover guests arriving at hotels in the reporting system. Visitors can stay in other types of accommodation, stay with friends or family, or leave without spending the night. Accommodation data help measure use of the covered businesses, not everyone who visited.",
		stableCore: ["The accommodation series depends on which establishments take part or are in scope.", "Tourism survey data can include private stays outside hotel records."],
		openQuestions: ["Does the table include short-term rentals, campsites or small properties?", "Does the question require including visitors who stay no nights?"],
		whatWouldChangeMinds: ["Compare accommodation arrivals with travel surveys that explicitly include unrecorded lodging or day visits."],
		misconceptions: ["The absence of a hotel stay does not show that no trip took place."],
		editorSummary: "The accommodation series depends on which establishments take part or are in scope.",
		population: "Destination-level tourism and accommodation statistics.",
		scope: "Separate establishment coverage from the full visiting population.",
		uncertainty: "Thresholds and treatment of platform rentals differ across collections.",
		sources: [
			reference("Tourism: Information on Data", "Eurostat", "https://ec.europa.eu/eurostat/web/tourism/information-data", "Distinguishes accommodation capacity and arrivals from trip statistics for residents."),
			reference("Tourism Statistics: Characteristics of Tourism Trips", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Tourism_statistics_-_characteristics_of_tourism_trips", "Separates nights and trips by duration and distinguishes rented from private accommodation.")
		]
	}),
	tourismEntry({
		slug: "is-a-day-tripper-a-tourist-in-official-tourism-statistics",
		title: "Is a day-tripper a tourist in official tourism statistics?",
		bottomLine: "Under the usual international definitions, a qualifying day-tripper is a visitor but not an overnight tourist. The tourist category requires the trip to include an overnight stay. A same-day museum trip can therefore appear in a count of visitors without contributing a night to accommodation statistics.",
		stableCore: ["Visitor is the broader category.", "Same-day visits can have tourism expenditure without generating a guest-night."],
		openQuestions: ["Does the publication use visitors or overnight tourists?", "Does the reporting system capture same-day visits?"],
		whatWouldChangeMinds: ["Check how the source classifies a trip that did not include an overnight stay."],
		misconceptions: ["An overnight-tourist table need not cover every tourism visit."],
		editorSummary: "The visitor category includes both day trips and overnight travel.",
		population: "Tourism statistics following international visitor definitions.",
		scope: "Distinguish overnight tourists from same-day visitors.",
		uncertainty: "Collections differ in how well they observe same-day trips and in how they handle unusual overnight timing.",
		sources: [
			reference("International Recommendations for Tourism Statistics 2008", "United Nations Statistics Division", "https://unstats.un.org/unsd/tradeserv/tourism/08-40120%20irts%202008_web_final%20version%20_22%20february%202010.pdf", "Defines visitors, tourism trips, usual environment and residence for international comparisons."),
			reference("International Recommendations for Tourism Statistics: Compilation Guide", "United Nations Statistics Division", "https://unstats.un.org/unsd/tourism/publications/E-IRTS-Comp-Guide%202008%20For%20Web.pdf", "Describes recording same-day and overnight trips and how to treat unusual timing.")
		]
	}),
	tourismEntry({
		slug: "is-a-regular-cross-border-commute-counted-as-tourism",
		title: "Is a regular cross-border commute counted as tourism?",
		bottomLine: "Generally not. Tourism normally involves travel outside a person's usual environment, and a regular commute is part of that routine even when it crosses a border. Border crossings can therefore be more numerous than tourism trips. The same route taken for a separate, nonroutine visit can be classified differently.",
		stableCore: ["The statistical concept considers routine travel as well as geography.", "Crossing a border alone does not establish eligibility as a tourism visitor."],
		openQuestions: ["How does the source define the usual environment?", "Is the crossing for a regular workplace or a trip outside that routine?"],
		whatWouldChangeMinds: ["Compare the scope of a border traffic count with the survey's tourism classification."],
		misconceptions: ["A border entry count is not automatically a tourist count."],
		editorSummary: "The statistical concept considers routine travel as well as geography.",
		population: "International tourism definitions for recurring travel.",
		scope: "Why routine commuting and qualifying tourism are counted differently.",
		uncertainty: "Implementation of usual-environment rules can differ by country and survey.",
		sources: [
			reference("International Recommendations for Tourism Statistics 2008", "United Nations Statistics Division", "https://unstats.un.org/unsd/tradeserv/tourism/08-40120%20irts%202008_web_final%20version%20_22%20february%202010.pdf", "Defines visitors, tourism trips, usual environment and residence for international comparisons."),
			reference("Tourism Statistics", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Tourism_statistics", "Describes visitors outside their usual environment and includes qualifying business travel.")
		]
	}),
	tourismEntry({
		slug: "do-inbound-tourism-totals-classify-visitors-by-passport-or-residence",
		title: "Do inbound tourism totals classify visitors by passport or residence?",
		bottomLine: "The usual tourism classification uses residence. A citizen returning for a qualifying visit from the country where they normally live can count as an inbound visitor. A foreign citizen who normally lives in the destination is a resident for those statistics. Some border data products publish nationality instead, so the field name matters.",
		stableCore: ["Residence and citizenship are different classifications.", "Inbound tourism is defined from the destination's perspective."],
		openQuestions: ["Does the table report country of usual residence or citizenship?", "How does the source handle someone who has just moved?"],
		whatWouldChangeMinds: ["Check the field definition and the destination used to classify the trip."],
		misconceptions: ["A foreign passport does not automatically identify a visitor as a nonresident."],
		editorSummary: "Residence and citizenship are different classifications.",
		population: "Inbound tourism statistics classified by the visitor's residence.",
		scope: "Residence versus nationality in tourism measurement.",
		uncertainty: "In some administrative sources residence may have to be estimated or collected separately.",
		sources: [
			reference("International Recommendations for Tourism Statistics 2008", "United Nations Statistics Division", "https://unstats.un.org/unsd/tradeserv/tourism/08-40120%20irts%202008_web_final%20version%20_22%20february%202010.pdf", "Defines visitors, tourism trips, usual environment and residence for international comparisons."),
			reference("Occupancy of Tourist Accommodation Establishments: Metadata", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/tour_occ_or_esms.htm", "Defines residence, accommodation arrivals, guest-nights and net occupancy denominators.")
		]
	}),
	tourismEntry({
		slug: "can-hotel-room-occupancy-be-high-while-bed-occupancy-is-low",
		title: "Can hotel room occupancy be high while bed occupancy is low?",
		bottomLine: "Yes. If 10 double rooms are all occupied by one guest each, the rooms are fully occupied but only half of the 20 bed places are used. Room occupancy uses rooms as its unit; bed occupancy uses guest-nights relative to the bed places available.",
		stableCore: ["Selling one room does not mean all its beds are occupied.", "The two rates have different capacity denominators."],
		openQuestions: ["Is bed capacity measured as places for individual guests?", "Are the rooms and beds available for the same dates?"],
		whatWouldChangeMinds: ["Calculate both rates from room-nights, guest-nights and their respective capacities."],
		misconceptions: ["A fully occupied hotel by rooms does not necessarily have every bed filled."],
		editorSummary: "Selling one room does not mean all its beds are occupied.",
		population: "Hotel room and bed-place occupancy measures.",
		scope: "Why occupancy rates can diverge at the same property.",
		uncertainty: "Extra beds, closed rooms and changing room configurations can affect reporting.",
		sources: [
			reference("Occupancy of Tourist Accommodation Establishments: Metadata", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/tour_occ_or_esms.htm", "Defines residence, accommodation arrivals, guest-nights and net occupancy denominators."),
			reference("Tourism: Information on Data", "Eurostat", "https://ec.europa.eu/eurostat/web/tourism/information-data", "Distinguishes accommodation capacity and arrivals from trip statistics for residents.")
		]
	}),
	tourismEntry({
		slug: "can-hotel-occupancy-rise-even-when-there-are-fewer-guest-nights",
		title: "Can hotel occupancy rise even when there are fewer guest-nights?",
		bottomLine: "Yes. A net occupancy rate uses the capacity actually available, so temporary closures can shrink the denominator. If guest-nights fall from 60 to 50 while available bed-nights fall from 100 to 60, net bed occupancy rises from 60% to about 83%.",
		stableCore: ["Net occupancy excludes capacity that is not available for use.", "An occupancy rate can rise because supply falls faster than usage."],
		openQuestions: ["Is the series net of seasonal or temporary closures?", "Are the available beds and guest-nights drawn from the same establishments?"],
		whatWouldChangeMinds: ["Recalculate using guest-nights and actual available bed-nights for both periods."],
		misconceptions: ["A rising occupancy percentage is not proof that more guest-nights were sold."],
		editorSummary: "Net occupancy excludes capacity that is not available for use.",
		population: "Net bed occupancy in covered accommodation establishments.",
		scope: "How changing available capacity affects the rate.",
		uncertainty: "Gross rates and differing closure rules can yield another comparison.",
		sources: [
			reference("Occupancy of Tourist Accommodation Establishments: Metadata", "Eurostat", "https://ec.europa.eu/eurostat/cache/metadata/en/tour_occ_or_esms.htm", "Defines residence, accommodation arrivals, guest-nights and net occupancy denominators."),
			reference("Tourism Statistics: Annual Results for the Accommodation Sector", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Tourism_statistics_-_annual_results_for_the_accommodation_sector", "Presents accommodation occupancy, capacity and the ratio of guest-nights to residents.")
		]
	}),
	tourismEntry({
		slug: "can-tourism-nights-rise-while-the-number-of-trips-falls",
		title: "Can tourism nights rise while the number of trips falls?",
		bottomLine: "Yes. If the remaining trips last longer, there can be more nights away on fewer trips. For example, 100 trips of two nights give 200 nights; 80 trips of three nights give 240. Trip counts and total nights describe different aspects of travel.",
		stableCore: ["Total nights are the number of trips multiplied by average trip length.", "Average stays should be calculated from matching totals."],
		openQuestions: ["Do the trips and nights refer to the same traveling population?", "Are same-day trips excluded from both calculations?"],
		whatWouldChangeMinds: ["Divide total nights by total trips for each period and compare the changes."],
		misconceptions: ["Fewer trips does not necessarily mean less time away in total."],
		editorSummary: "Total nights are the number of trips multiplied by average trip length.",
		population: "Tourism trip counts and nights from a common data source.",
		scope: "How length of stay can change the relationship between nights and trips.",
		uncertainty: "Accommodation arrivals are not interchangeable with whole-trip counts.",
		sources: [
			reference("Tourism Trip Length", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3ATourism_trip_length", "Defines average duration as total nights divided by total trips."),
			reference("Tourism Statistics: Characteristics of Tourism Trips", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Tourism_statistics_-_characteristics_of_tourism_trips", "Separates nights and trips by duration and distinguishes rented from private accommodation.")
		]
	}),
	tourismEntry({
		slug: "can-a-trip-cost-more-overall-but-less-per-night",
		title: "Can a trip cost more overall but less per night?",
		bottomLine: "Yes. A long trip can spread one-off costs, such as a train ticket, over more nights. A two-night trip costing 300 averages 150 per night, while a six-night trip costing 600 averages 100 per night. Total per trip and average per night answer different questions.",
		stableCore: ["Per-trip and per-night spending use different denominators.", "Per-night tourism spending can include more than the room charge."],
		openQuestions: ["Do both figures include the same types of spending?", "Are prices per person, party or booking?"],
		whatWouldChangeMinds: ["Use the reported spending and night totals to check the per-night comparison."],
		misconceptions: ["A lower average per night does not necessarily make the trip cheaper overall."],
		editorSummary: "Per-trip and per-night spending use different denominators.",
		population: "Eurostat-style tourism spending data for overnight trips.",
		scope: "Compare trip spending with spending per night.",
		uncertainty: "Spending and duration vary across destinations and travelers, so aggregate results need not predict an individual trip.",
		sources: [
			reference("Tourism Trips: Introduction and Key Figures", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Tourism_trips_-_introduction_and_key_figures", "Publishes counts, nights, duration and expenditure per trip and per night."),
			reference("Expenditure by Duration, Purpose, Main Destination and Expenditure Category", "Eurostat", "https://ec.europa.eu/eurostat/databrowser/view/tour_dem_extot%24defaultview/default/table?lang=en", "Documents spending measures and their duration, destination and expense dimensions.")
		]
	}),
	tourismEntry({
		slug: "does-seven-tourist-nights-per-resident-mean-seven-tourists-per-local",
		title: "Does seven tourist nights per resident mean seven tourists per local?",
		bottomLine: "No. This tourism intensity measure divides guest-nights over a period by the local resident population. One visitor staying seven nights contributes as many guest-nights as seven visitors staying one night each. It is also not a count of how many visitors were present on any one date.",
		stableCore: ["Tourism intensity normalizes annual or period guest-nights by the resident population.", "It differs from the number of visitors and from daily crowding."],
		openQuestions: ["Does the source include every type of accommodation?", "How concentrated are those guest-nights by season?"],
		whatWouldChangeMinds: ["Compare monthly guest-nights or daily counts to study crowding at particular times."],
		misconceptions: ["A yearly intensity rate does not say that each resident encountered that many visitors."],
		editorSummary: "Tourism intensity normalizes annual or period guest-nights by the resident population.",
		population: "Accommodation nights per resident in Eurostat regional tourism indicators.",
		scope: "Interpret the denominator and time period of tourism intensity.",
		uncertainty: "The measure can omit day visitors and private stays, and a high annual figure can hide strong seasonality.",
		sources: [
			reference("Tourism Statistics: Annual Results for the Accommodation Sector", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Tourism_statistics_-_annual_results_for_the_accommodation_sector", "Presents accommodation occupancy, capacity and the ratio of guest-nights to residents."),
			reference("Nights Spent in Tourist Accommodations in 2025", "Eurostat", "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261016-1", "Defines tourism intensity through guest-nights relative to the permanent resident population.")
		]
	}),
	tourismEntry({
		slug: "can-a-business-trip-count-as-tourism",
		title: "Can a business trip count as tourism?",
		bottomLine: "Yes. The statistical definition is broader than vacations. It can include a trip outside someone's usual environment to attend a conference or meet a client. Routine commuting and trips whose main purpose is employment by an entity in the place visited fall outside the usual visitor definition.",
		stableCore: ["Business and leisure are recognized trip purposes.", "Whether there is a qualifying visit depends on the travel setting and purpose."],
		openQuestions: ["Was the destination outside the traveler's usual environment?", "Is the table for all tourism or only personal trips?"],
		whatWouldChangeMinds: ["Check which business purposes are included in the source's coverage."],
		misconceptions: ["The tourism label is not restricted to holiday travel."],
		editorSummary: "Business and leisure are recognized trip purposes.",
		population: "Trips classified using international tourism statistics.",
		scope: "Why qualifying business travel can be included.",
		uncertainty: "Some particular sources use broader or narrower business-visit definitions.",
		sources: [
			reference("Tourism Statistics", "Eurostat", "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Tourism_statistics", "Describes visitors outside their usual environment and includes qualifying business travel."),
			reference("International Recommendations for Tourism Statistics 2008", "United Nations Statistics Division", "https://unstats.un.org/unsd/tradeserv/tourism/08-40120%20irts%202008_web_final%20version%20_22%20february%202010.pdf", "Defines visitors, tourism trips, usual environment and residence for international comparisons.")
		]
	}),
	tourismEntry({
		slug: "is-tourism-spending-the-same-as-tourisms-contribution-to-gdp",
		title: "Is tourism spending the same as tourism’s contribution to GDP?",
		bottomLine: "No. A visitor's hotel bill is a sale. To measure the hotel's direct value added, accountants subtract purchased inputs used to provide the service, such as cleaning supplies. The supplier's production may contribute elsewhere, but adding its sale to the full hotel bill and calling the total GDP would count inputs twice.",
		stableCore: ["Spending and gross output differ from value added.", "Direct tourism value added is the part of production attributable directly to serving visitors after intermediate inputs."],
		openQuestions: ["Does the estimate describe gross sales, direct value added or wider modeled effects?", "Does the destination's account count spending from residents as well as inbound visitors?"],
		whatWouldChangeMinds: ["Check which totals are value added before comparing them with GDP."],
		misconceptions: ["A tourism receipts headline is not automatically tourism GDP."],
		editorSummary: "Spending and gross output differ from value added.",
		population: "Travel and tourism satellite accounts.",
		scope: "Distinguish visitor spending from the direct value counted in GDP.",
		uncertainty: "Indirect and induced impact estimates can use different models and boundaries.",
		sources: [
			reference("Travel and Tourism Product Guide", "U.S. Bureau of Economic Analysis", "https://www.bea.gov/products/travel-and-tourism/guide", "Explains the scope of the travel and tourism satellite accounts."),
			reference("U.S. Travel and Tourism Satellite Account for 2018–2023", "U.S. Bureau of Economic Analysis", "https://apps.bea.gov/scb/issues/2025/02-february/0225-travel-tourism-satellite-account.htm", "Distinguishes direct output, real output, prices, value added and indirect tourism production.")
		]
	}),
	tourismEntry({
		slug: "can-tourism-output-in-dollars-rise-while-real-tourism-output-falls",
		title: "Can tourism output in dollars rise while real tourism output falls?",
		bottomLine: "Yes. If prices for rooms, fares and other travel services rise enough, the dollar total can increase even while the volume of services goes down. A real tourism output series removes estimated price changes so it can better separate price movements from output growth.",
		stableCore: ["Current-dollar output reflects prices and quantities.", "Real output is constructed to account for price changes across travel goods and services."],
		openQuestions: ["Is the reported series current-dollar, real or a price index?", "Are the same tourism products and periods included in the comparison?"],
		whatWouldChangeMinds: ["Compare the report's output and price indexes rather than inferring volume from dollar spending alone."],
		misconceptions: ["More dollars spent does not necessarily mean more trips or service volume."],
		editorSummary: "Current-dollar output reflects prices and quantities.",
		population: "Current-dollar and real output in U.S. tourism satellite accounts.",
		scope: "Separate price growth from output growth.",
		uncertainty: "A volume index covers more than trip counts, and depends on the available price data.",
		sources: [
			reference("U.S. Travel and Tourism Satellite Account for 2018–2023", "U.S. Bureau of Economic Analysis", "https://apps.bea.gov/scb/issues/2025/02-february/0225-travel-tourism-satellite-account.htm", "Distinguishes direct output, real output, prices, value added and indirect tourism production."),
			reference("Tourism Satellite Accounts Data", "U.S. Bureau of Economic Analysis", "https://www.bea.gov/data/special-topics/travel-and-tourism/tourism-satellite-accounts-data-sheets", "Provides satellite account workbooks with current-dollar and volume measures.")
		]
	})
];
