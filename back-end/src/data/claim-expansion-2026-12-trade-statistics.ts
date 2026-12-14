import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T04:57:00.000Z";
const topicSlug = "economics-and-social-policy";

export const tradeStatisticsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "can-a-country-have-a-goods-trade-deficit-and-a-services-surplus",
		title: "Can a country have a goods trade deficit and a services surplus?",
		bottomLine: "Yes. The goods balance subtracts goods imports from goods exports. The services balance does the same for services. One can be negative and the other positive; the balance for goods and services combined is their sum.",
		stableCore: [
			"Goods tables cover merchandise. Services tables include items such as travel, transport and business services.",
			"If the goods deficit is 70 and the services surplus is 30, the combined deficit is 40 when the figures use the same units, period and accounting basis."
		],
		openQuestions: [
			"Does the headline give goods only or goods and services together?",
			"Are the component figures measured on the same basis and over the same period?"
		],
		whatWouldChangeMinds: ["Check separate goods and services tables and reconcile their balances against the reported total."],
		misconceptions: ["A goods-only deficit does not determine the sign or size of the combined balance."],
		editorSummary: "Goods and services balances can have opposite signs.",
		population: "National reports of exports and imports by account category.",
		scope: "Distinguish goods, services and their combined balance.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "Coverage, valuation and adjustments can differ between statistical tables.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("A Primer on the U.S. International Economic Accounts", "U.S. Bureau of Economic Analysis", 2021, "https://apps.bea.gov/scb/issues/2021/07-july/0721-IEA-primer.htm", "", "Describes goods and services entries in the international accounts.", "technical_reference", "supports", checkedAt),
			researchSource("International Services: Expanded Detail", "U.S. Bureau of Economic Analysis", undefined, "https://bea.gov/data/intl-trade-investment/international-services-expanded", "", "Provides separate U.S. services imports and exports and explains their scope.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-foreign-tourists-hotel-stay-count-as-an-export",
		title: "Can a foreign tourist's hotel stay count as an export?",
		bottomLine: "Yes. When a nonresident visitor pays for a hotel stay in the United States, the transaction generally counts as a U.S. travel export. The traveler crosses the border; the hotel service is delivered where the visitor stays.",
		stableCore: [
			"Travel is a category of international services trade. It can also include purchases connected with education or medical travel.",
			"The accounts classify people by economic residence. A passport alone is not enough to classify each transaction."
		],
		openQuestions: [
			"Where are the buyer and the provider resident for statistical purposes?",
			"Does the payment cover travel spending or a separately recorded service such as international passenger transport?"
		],
		whatWouldChangeMinds: ["Use the national services methodology to classify the buyer and the type of expense."],
		misconceptions: ["An exported service does not require a product to ship across a border."],
		editorSummary: "Travel spending can create a service export in the country visited.",
		population: "Resident and nonresident transactions recorded in U.S. travel services.",
		scope: "Explain travel exports without inferring residence from citizenship.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "Residence and reporting rules depend on the kind of stay and transaction.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("Definition of International Services", "U.S. Bureau of Economic Analysis", undefined, "https://www.bea.gov/international/international-services-definition", "", "Identifies travel, including education, as a category of U.S. international services trade.", "technical_reference", "supports", checkedAt),
			researchSource("U.S. International Economic Accounts: Concepts and Methods", "U.S. Bureau of Economic Analysis", 2026, "https://bea.gov/sites/default/files/2026-09/BEA-International-Economic-Accounts-Concepts-and-Methods.pdf", "", "Explains travel expenditures by nonresidents and their treatment in the U.S. accounts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-trade-balance-include-interest-and-dividends-from-overseas",
		title: "Does a trade balance include interest and dividends from overseas?",
		bottomLine: "The goods-and-services trade balance does not include those investment earnings. The current account is broader: it adds net income such as interest and dividends and net current transfers to the trade balance.",
		stableCore: [
			"Primary income includes earnings from labor and investment across borders.",
			"Secondary income records current transfers, such as certain remittances and grants, rather than sales of goods or services."
		],
		openQuestions: [
			"Is the figure labeled goods and services or current account?",
			"What are the separate net primary and secondary income balances?"
		],
		whatWouldChangeMinds: ["Reconcile the current account figure with the published goods, services and income components."],
		misconceptions: ["The trade balance and current account balance can differ even for the same quarter and country."],
		editorSummary: "Investment income goes in the current account, outside trade in goods and services.",
		population: "National balance-of-payments accounts.",
		scope: "Distinguish goods and services, primary income and secondary income.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "Specific transaction classifications and published estimates can be revised.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("A Primer on the U.S. International Economic Accounts", "U.S. Bureau of Economic Analysis", 2021, "https://apps.bea.gov/scb/issues/2021/07-july/0721-IEA-primer.htm", "", "Identifies the trade and income components of the U.S. current account.", "technical_reference", "supports", checkedAt),
			researchSource("Balance of Payments", "International Monetary Fund", undefined, "https://data.imf.org/Datasets/BOP", "", "Defines the international balance-of-payments account categories.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-us-imports-for-consumption-only-count-products-sold-to-households",
		title: "Do U.S. imports for consumption only count products sold to households?",
		bottomLine: "No. In U.S. customs statistics, imports for consumption are goods cleared into the domestic market. They can include factory parts and machinery. The term does not say who buys the goods or when they are used.",
		stableCore: [
			"General imports include goods physically arriving from abroad, including those placed in certain bonded facilities.",
			"A good released later from a bonded warehouse can appear in imports for consumption in a different month from its arrival."
		],
		openQuestions: [
			"Does the table use general imports or imports for consumption?",
			"Did the goods enter the domestic market on arrival or after storage?"
		],
		whatWouldChangeMinds: ["Compare the series labels and the dates of entry into and release from customs custody when available."],
		misconceptions: ["The word consumption in this series is not shorthand for household spending."],
		editorSummary: "Imports for consumption describe customs clearance rather than final use.",
		population: "U.S. customs merchandise import series.",
		scope: "Distinguish physical arrival and release to the domestic market.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "The size of differences between the series varies with the goods and timing.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("Foreign Trade: Definitions", "U.S. Census Bureau", undefined, "https://www2.census.gov/programs-surveys/trade/reference/definitions/index.html", "", "Defines arrival-based and consumption-entry measures in the merchandise trade statistics.", "technical_reference", "supports", checkedAt),
			researchSource("Merchandise Trade Imports", "U.S. Census Bureau", undefined, "https://www.census.gov/foreign-trade/data/IMDB.html", "", "Lists both import series and identifies their available data fields.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-us-merchandise-exports-all-have-to-be-manufactured-in-the-us",
		title: "Do U.S. merchandise exports all have to be manufactured in the U.S.?",
		bottomLine: "No. Total merchandise exports include both domestic exports and re-exports. Goods made abroad can enter the United States and later ship out in substantially the same condition. Those are re-exports rather than exports of domestic production.",
		stableCore: [
			"Domestic exports also include goods grown or extracted in the United States, as well as goods eligible under the statistical definition after transformation.",
			"Subtracting re-exports from a total does not measure domestic value added. Domestic exports can still contain imported inputs."
		],
		openQuestions: [
			"Does the table give total, domestic or foreign merchandise exports?",
			"Was the imported good materially changed before leaving again?"
		],
		whatWouldChangeMinds: ["Check the reporting definition and compare the domestic and re-export components of the total."],
		misconceptions: ["A good counted as an export from the United States need not have been made there."],
		editorSummary: "Total merchandise exports can include goods of foreign origin shipped out again.",
		population: "U.S. merchandise export tables.",
		scope: "Distinguish domestic exports and re-exports without confusing either with value added.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "The treatment of particular goods depends on the reporting rules and documented transformation.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("Foreign Trade: Definitions", "U.S. Census Bureau", undefined, "https://www2.census.gov/programs-surveys/trade/reference/definitions/index.html", "", "Defines domestic and foreign exports and the treatment of previously imported merchandise.", "technical_reference", "supports", checkedAt),
			researchSource("Quick Start Guide to USA Trade Online", "U.S. Census Bureau", undefined, "https://www.census.gov/foreign-trade/statistics/dataproducts/uto-help/uto-help.html", "", "Lists total, domestic and foreign export values as separate trade measures.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-country-a-package-ships-from-have-to-match-its-import-origin",
		title: "Does the country a package ships from have to match its import origin?",
		bottomLine: "No. A product can be made in one country, stored in another and shipped from there. U.S. merchandise import statistics generally assign the import to the country of origin under the applicable rules, not the last place it was shipped from.",
		stableCore: [
			"Country of origin may depend on where a product was made or substantially transformed.",
			"The origin label does not identify the source of every component. It also does not describe the full shipping route."
		],
		openQuestions: [
			"Does the dataset classify imports by origin or by shipment?",
			"What origin rule applies to the particular product?"
		],
		whatWouldChangeMinds: ["Compare the statistical field definition with the origin and shipping information for the goods."],
		misconceptions: ["A warehouse or transit hub is not automatically the assigned country of origin."],
		editorSummary: "Country of shipment and country of origin describe different things.",
		population: "Country reporting in U.S. customs merchandise trade data.",
		scope: "Explain the distinction without deciding product-specific origin or customs treatment.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "Origin criteria vary across products and legal regimes.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("Foreign Trade: Definitions", "U.S. Census Bureau", undefined, "https://www2.census.gov/programs-surveys/trade/reference/definitions/index.html", "", "Defines country of origin and country of shipment as distinct customs concepts.", "technical_reference", "supports", checkedAt),
			researchSource("Merchandise Trade Imports", "U.S. Census Bureau", undefined, "https://www.census.gov/foreign-trade/data/IMDB.html", "", "Identifies country of origin as a field in published U.S. merchandise import data.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "should-one-countrys-reported-exports-exactly-match-its-partners-imports",
		title: "Should one country's reported exports exactly match its partner's imports?",
		bottomLine: "Not necessarily. One country may count a shipment when it leaves, while the other counts it after arrival. The reported values can also differ if one includes international freight and insurance and the other does not.",
		stableCore: [
			"The two statistical offices may assign partners differently, especially when goods move through a hub or are re-exported.",
			"An export in December could appear as an import in January even when both records describe the same shipment."
		],
		openQuestions: [
			"Do both series use comparable valuation and country assignments?",
			"Could shipping or reporting delays move the transaction across the comparison period?"
		],
		whatWouldChangeMinds: ["Compare definitions, freight treatment and timing before investigating the remaining gap."],
		misconceptions: ["A mismatch does not by itself show that either shipment record is wrong."],
		editorSummary: "Reported mirror flows can differ for documented statistical reasons.",
		population: "Bilateral merchandise exports and the partner's corresponding imports.",
		scope: "Explain timing, valuation and attribution discrepancies in reported trade.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "The relative size of each source of discrepancy varies by route and product.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("Presentation of Trade Statistics and Method Applied", "World Trade Organization", undefined, "https://www.wto.org/english/tratop_e/region_e/technical_note.pdf", "", "Explains differences between bilateral statistics generated by different customs reporting and valuation methods.", "technical_reference", "supports", checkedAt),
			researchSource("Reference Guide to Canadian International Merchandise Trade Statistics", "Statistics Canada", undefined, "https://www150.statcan.gc.ca/n1/pub/13-605-x/2025001/article/00003-eng.htm", "", "Describes customs trade concepts, partner attribution and freight treatment.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-us-import-price-indexes-include-the-tariff-paid-at-customs",
		title: "Do U.S. import price indexes include the tariff paid at customs?",
		bottomLine: "No. The U.S. Bureau of Labor Statistics excludes import duties from its import price indexes. A new duty can raise the amount an importer pays even if the price measured by the index stays the same.",
		stableCore: [
			"An exporter might change its pre-duty price in response to a tariff. That price change can show up even though the index excludes the duty itself.",
			"The index does not directly measure either the full cost to the importer or the checkout price paid by shoppers."
		],
		openQuestions: [
			"Is the comparison between the BLS index, duty-inclusive cost or a retail price?",
			"Did the underlying transaction price change as well as the tariff?"
		],
		whatWouldChangeMinds: ["Compare the duty-exclusive price with separately recorded duties and any subsequent retail price changes."],
		misconceptions: ["A steady import price index does not establish that total import costs stayed flat."],
		editorSummary: "The BLS import price series excludes duties while allowing pre-duty price changes to appear.",
		population: "U.S. Bureau of Labor Statistics import price indexes.",
		scope: "Distinguish index construction from who ultimately bears the duty.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "Price responses vary across products, contracts and time periods.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("How Tariffs Relate to BLS Import and Export Price Indexes", "U.S. Bureau of Labor Statistics", 2020, "https://www.bls.gov/opub/btn/volume-9/how-tariffs-relate-to-bls-import-and-export-price-indexes.htm", "", "Explains why the indexes exclude tariffs and how pre-duty prices can still respond.", "technical_reference", "supports", checkedAt),
			researchSource("International Price Program: Concepts", "U.S. Bureau of Labor Statistics", undefined, "https://www.bls.gov/opub/hom/ipp/concepts.htm", "", "Defines what is included in the price measures and gives an example of tariff pass-through.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-export-revenue-rise-even-when-export-volume-falls",
		title: "Can export revenue rise even when export volume falls?",
		bottomLine: "Yes. If the average price received rises enough, the value of exports can increase while the amount shipped falls. A volume measure attempts to separate changes in quantities from changes in prices.",
		stableCore: [
			"If a seller ships 100 units at $2 and later ships 90 at $3, volume falls by 10% while revenue rises from $200 to $270.",
			"For a market with many products, official volume indexes combine different goods after adjusting the reported values for price changes."
		],
		openQuestions: [
			"Is the number a current-dollar value or a price-adjusted volume index?",
			"Did the mix of products or reporting currency change as well?"
		],
		whatWouldChangeMinds: ["Use matching value and volume indexes and check their product coverage before drawing a conclusion."],
		misconceptions: ["A larger export value is not evidence by itself that exporters shipped more goods."],
		editorSummary: "Price gains can offset lower quantities in export-value statistics.",
		population: "Merchandise trade values and volume measures.",
		scope: "Separate nominal value changes from price-adjusted changes.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "Index comparisons depend on the method and the quality of its price and coverage adjustments.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("Statistics on Merchandise Trade", "World Trade Organization", undefined, "https://data.wto.org/dataset/commerchandise", "", "Offers separate merchandise series for value, volume and unit value.", "technical_reference", "supports", checkedAt),
			researchSource("WTO Statistics: Technical Notes", "World Trade Organization", undefined, "https://www.wto.org/English/res_e/statis_e/technotes_e.htm", "", "Explains how trade values are deflated to estimate volume changes.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-full-price-of-an-export-count-as-value-created-in-the-exporting-country",
		title: "Does the full price of an export count as value created in the exporting country?",
		bottomLine: "Not always. The price can include imported parts and services whose value was created abroad. A gross export figure records the trade value, while a value-added estimate traces which economies contributed to it.",
		stableCore: [
			"If an exported item sells for $100 and $40 of its value comes from foreign inputs, attributing the full $100 to domestic value added would overstate the contribution of the exporting country.",
			"A component can be counted again in gross trade when it is incorporated into a product that crosses another border. Gross and value-added figures answer different questions."
		],
		openQuestions: [
			"Does the table report gross exports or domestic value added embodied in exports?",
			"How are inputs attributed across borders in the estimates?"
		],
		whatWouldChangeMinds: ["Compare gross trade data with value-added estimates for the same country, sector and period."],
		misconceptions: ["Country of export does not imply that the whole shipment's value was created there."],
		editorSummary: "Gross exports and domestic value added matter for different questions about supply chains.",
		population: "Exports produced using inputs from multiple economies.",
		scope: "Distinguish recorded transaction value from where production value was added.",
		excludedEvidence: ["Exclude inferring a policy's causal effect from accounting definitions or a single aggregate value."],
		uncertainty: "Value-added estimates rely on linked industry accounts and are not direct audits of individual shipments.",
		searchDatabases: ["National trade statistics, international accounting manuals and trade measurement documentation"],
		sources: [
			researchSource("Trade in Value-Added", "OECD", undefined, "https://www.oecd.org/en/topics/sub-issues/trade-in-value-added.html", "", "Explains trade in value added and the contribution of foreign inputs to gross exports.", "technical_reference", "supports", checkedAt),
			researchSource("Statistics on Merchandise Trade", "World Trade Organization", undefined, "https://data.wto.org/dataset/commerchandise", "", "Describes merchandise trade values by country and product as a separate kind of measure.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
