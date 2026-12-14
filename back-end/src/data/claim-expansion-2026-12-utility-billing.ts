import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:58:23.000Z";
const topicSlug = "energy-and-infrastructure";

export const utilityBillingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "is-the-number-on-an-electric-meter-usually-the-amount-used-this-month",
		title: "Is the number on an electric meter usually the amount used this month?",
		bottomLine: "Not if it’s a cumulative register. That number is a running total. If a simple meter shows 12,450 kilowatt-hours at the start of a period and 12,700 at the end, the difference is 250 kilowatt-hours. Some digital meters cycle through several registers, so the reading’s label matters.",
		stableCore: [
			"A cumulative register and a report of energy used during one interval are different data.",
			"A meter replacement, rollover or multiplier can affect how a simple difference should be read."
		],
		openQuestions: [
			"Which register is displayed, and is it labeled in kilowatt-hours?",
			"Do the two readings belong to the same meter and register?"
		],
		whatWouldChangeMinds: ["Check the meter identifiers and billing-period readings before comparing the total with billed energy."],
		misconceptions: ["The latest cumulative number is not a monthly usage reading by itself."],
		editorSummary: "Subtract matching cumulative readings to find energy use over a period.",
		population: "Cumulative household electricity registers.",
		scope: "Explain a simple difference between two comparable readings.",
		excludedEvidence: ["Exclude guessing how to combine separate import, export or rate registers."],
		uncertainty: "Utility displays and billing rules differ by meter and service.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Metering and Billing: Final Rule Determination", "Australian Energy Market Commission", 2019, "https://www.aemc.gov.au/sites/default/files/2019-07/RRC0026%20-%20Final%20determination.pdf#page=11", "", "Explains how utilities use current and previous cumulative readings for accumulation meters.", "technical_reference", "supports", checkedAt),
			researchSource("About Our Meters", "Southern Maryland Electric Cooperative", undefined, "https://www.smeco.coop/my-account/general-information/about-our-meters/", "", "Describes residential meter readings, billing dates and kilowatt-hour measurements.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-hourly-smart-meter-report-show-the-largest-instantaneous-power-spike",
		title: "Can an hourly smart-meter report show the largest instantaneous power spike?",
		bottomLine: "No. If a report shows one kilowatt-hour used during an hour, that means the average power was one kilowatt during that hour. A short spike and steady use can produce the same total. The report needs finer-grained measurements to show the difference.",
		stableCore: [
			"The recording interval and the frequency with which data is uploaded are different.",
			"Some meters record separately defined demand measurements, but they are not implied by an hourly energy total."
		],
		openQuestions: [
			"What is the report’s interval and is the value energy or power?",
			"Does the meter publish an additional peak measurement?"
		],
		whatWouldChangeMinds: ["Use a suitable finer time series before identifying short power peaks."],
		misconceptions: ["One kilowatt-hour in an hour does not mean the draw stayed at one kilowatt."],
		editorSummary: "Hourly energy tells you the average draw but can hide brief peaks.",
		population: "Smart-meter reports aggregated into hourly energy intervals.",
		scope: "Explain time averaging without instructions for electrical measurements.",
		excludedEvidence: ["Exclude inferring appliance or circuit activity from the total alone."],
		uncertainty: "The detail available varies with meter, utility and report.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Smart Electricity Metering: Frequently Asked Questions", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/tools/FAQs/faq.php?id=108&t=1", "", "Distinguishes hourly or other interval meters from real-time metering capabilities.", "technical_reference", "supports", checkedAt),
			researchSource("Glossary: Demand Interval", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/tools/glossary/index.php?id=d", "", "Defines demand intervals over which electricity flow is measured.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-estimated-electricity-reading-make-a-later-bill-look-unusually-high",
		title: "Can an estimated electricity reading make a later bill look unusually high?",
		bottomLine: "Yes. If earlier bills used readings that were too low, the next actual reading can bring some previously unbilled use into a later bill. A high total on that bill does not necessarily mean all of that electricity was used during its current billing period.",
		stableCore: [
			"An estimate can also be too high, so reconciliation can go the other way.",
			"The billing statement or account history may identify actual versus estimated readings."
		],
		openQuestions: [
			"Were the previous readings marked estimated?",
			"What is the usage between the two most recent actual readings?"
		],
		whatWouldChangeMinds: ["Compare the cumulative actual readings and the utility’s adjustment across the affected bills."],
		misconceptions: ["A catch-up charge should not be read as proof that use suddenly jumped that month."],
		editorSummary: "An actual reading can correct earlier estimates and shift when usage appears on a bill.",
		population: "Household utility accounts with estimated and actual electricity readings.",
		scope: "Distinguish billing adjustments from changes in measured use.",
		excludedEvidence: ["Exclude deciding whether a specific bill or adjustment is lawful or correct."],
		uncertainty: "Reconciliation procedures vary by provider.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Understanding Your Electric Bill", "Public Utilities Commission of Ohio", undefined, "https://puco.ohio.gov/utilities/electricity/resources/understanding-your-electric-bill", "", "Identifies estimated and actual readings as separate line items in bill interpretation.", "technical_reference", "supports", checkedAt),
			researchSource("Seattle City Light Utility Billing Audit", "Seattle Office of City Auditor", 2020, "https://www.seattle.gov/documents/Departments/CityAuditor/auditreports/2019-04.pdf", "", "Documents catch-up bills when successive estimated meter reads were below actual use.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-electricity-use-on-a-bill-rise-just-because-the-billing-period-is-longer",
		title: "Can electricity use on a bill rise just because the billing period is longer?",
		bottomLine: "Yes. At 15 kilowatt-hours a day, a 28-day bill shows 420 kilowatt-hours and a 32-day bill shows 480. The total rose even though the daily average stayed the same. Check the number of days covered before comparing monthly totals.",
		stableCore: [
			"An average per day helps compare periods of unequal length.",
			"It does not control for differences in weather, occupancy or other causes of daily use."
		],
		openQuestions: [
			"How many days did each bill cover?",
			"Are both usage totals based on actual readings?"
		],
		whatWouldChangeMinds: ["Divide matched billing-period use by the number of days and verify that both readings are comparable."],
		misconceptions: ["A larger billing-period total does not by itself show a higher rate of daily use."],
		editorSummary: "Daily averages distinguish higher use from simply having more billed days.",
		population: "Electricity bills with different reading-to-reading periods.",
		scope: "Explain a fair comparison of average daily use.",
		excludedEvidence: ["Exclude treating daily normalization as a weather adjustment."],
		uncertainty: "Some bills include estimated readings or earlier usage adjustments.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("About Our Meters", "Southern Maryland Electric Cooperative", undefined, "https://www.smeco.coop/my-account/general-information/about-our-meters/", "", "Explains where the bill shows the number of days in its billing period.", "technical_reference", "supports", checkedAt),
			researchSource("Seattle City Light Utility Billing Audit", "Seattle Office of City Auditor", 2020, "https://www.seattle.gov/documents/Departments/CityAuditor/auditreports/2019-04.pdf", "", "Shows average kilowatt-hours per day as a field in an example electricity bill.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-electricity-bill-have-charges-with-zero-kilowatt-hours-used",
		title: "Can an electricity bill have charges with zero kilowatt-hours used?",
		bottomLine: "Yes. Some plans charge a fixed amount for keeping the account connected. That charge can apply even in a period with no billed electricity use. Other bill items depend on how much energy was used, so the entire bill does not necessarily fall in proportion to usage.",
		stableCore: [
			"A customer or service charge is separate from many usage-based charges.",
			"The exact set of fixed items depends on the tariff and account."
		],
		openQuestions: [
			"Which line items are fixed and which depend on usage?",
			"Does the bill include earlier balances, adjustments or a minimum bill?"
		],
		whatWouldChangeMinds: ["Check the applicable tariff and line items before estimating which costs disappear at zero use."],
		misconceptions: ["Zero energy use does not automatically imply a zero-dollar bill."],
		editorSummary: "Fixed charges can remain even when the bill records no kilowatt-hours.",
		population: "Household electric bills containing a fixed customer charge.",
		scope: "Explain fixed fees without estimating a specific customer’s costs.",
		excludedEvidence: ["Exclude interpreting a particular utility’s legal obligations or only using the total bill to identify a charge."],
		uncertainty: "Rate plans and account terms vary.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Common Term Guide", "Michigan Public Service Commission", undefined, "https://www.michigan.gov/mpsc/faqs/energy-bill-terms/common-term-guide", "", "Defines the customer charge as fixed even with little or no use.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding Your Electric Bill", "Public Utilities Commission of Ohio", undefined, "https://puco.ohio.gov/utilities/electricity/resources/understanding-your-electric-bill", "", "Distinguishes the fixed distribution customer charge from energy and supply charges.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-electricity-supply-and-delivery-charges-for-the-same-service",
		title: "Are electricity supply and delivery charges for the same service?",
		bottomLine: "They are different parts of providing electricity. Supply generally covers the energy the company produces or buys. Delivery covers getting it to the customer through the network. Some bills list them separately, while others package or label components differently.",
		stableCore: [
			"A delivery line can include a fixed amount, a usage-based charge or both.",
			"A quoted price for supply does not automatically include every charge on the bill."
		],
		openQuestions: [
			"Is a quoted price for energy supply alone or for the delivered bill?",
			"Where does the applicable bill list network and meter charges?"
		],
		whatWouldChangeMinds: ["Compare the tariff descriptions rather than judging from the names alone."],
		misconceptions: ["A supply price per kilowatt-hour is not necessarily the full price paid per kilowatt-hour."],
		editorSummary: "Supply pays for procuring energy; delivery pays for moving and supplying it through the network.",
		population: "Retail electricity bills with separate or identifiable supply and delivery components.",
		scope: "Explain commonly used bill categories without assuming every utility separates them in the same way.",
		excludedEvidence: ["Exclude estimating a contract price or advising a supplier switch."],
		uncertainty: "Labels and allocations vary by provider and local rules.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Understanding Your Electric Bill", "Public Utilities Commission of Ohio", undefined, "https://puco.ohio.gov/utilities/electricity/resources/understanding-your-electric-bill", "", "Defines generation supply and the service charges used for delivery.", "technical_reference", "supports", checkedAt),
			researchSource("Common Term Guide", "Michigan Public Service Commission", undefined, "https://www.michigan.gov/mpsc/faqs/energy-bill-terms/common-term-guide", "", "Gives examples of delivery and power supply bill line items.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-same-electricity-use-cost-different-amounts-at-different-times",
		title: "Can the same electricity use cost different amounts at different times?",
		bottomLine: "Yes. Under a time-of-use plan, the price per kilowatt-hour depends on when the energy is used. Two homes can use the same total amount in one month and pay different energy charges if one uses more of it during expensive hours.",
		stableCore: [
			"The price schedule may also vary by day type or season.",
			"Moving use between rate periods can change what it costs without changing the total energy used."
		],
		openQuestions: [
			"Is the customer on a time-of-use plan?",
			"Which hours and days does the plan classify as peak or off-peak?"
		],
		whatWouldChangeMinds: ["Use interval readings and the actual time bands before comparing energy charges."],
		misconceptions: ["The number of kilowatt-hours is not enough to predict a bill under a time-based plan."],
		editorSummary: "Under time-of-use pricing, charges depend on both the total energy used and when it was used.",
		population: "Electricity plans with time-dependent energy rates.",
		scope: "Explain the role of timing without claiming that a program changes demand or lowers every bill.",
		excludedEvidence: ["Exclude recommendations about switching plans or projected savings."],
		uncertainty: "Effects depend on the tariff and how usage falls into the rate windows.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Time of Use Rate", "Seattle City Light", undefined, "https://www.seattle.gov/city-light/residential-services/billing-information/time-of-use", "", "Explains how charges depend on when customers use electricity and why interval metering is relevant.", "technical_reference", "supports", checkedAt),
			researchSource("Time-of-Use Rates", "City of Palo Alto Utilities", undefined, "https://www.paloalto.gov/Departments/Utilities/Customer-Service/Utilities-Rates/Residential-Rates/Time-of-Use-Rates", "", "Contrasts electricity prices by time of day with plans that do not vary by hour.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-crossing-an-electricity-price-tier-reprice-all-the-energy-you-already-used",
		title: "Does crossing an electricity price tier reprice all the energy you already used?",
		bottomLine: "Not under a standard block rate. If the first 100 kilowatt-hours cost one rate and the next block costs more, using 110 means only the extra ten are charged in the higher block. The exact rules depend on the plan, so the example is not a rule for all electricity bills.",
		stableCore: [
			"An increasing block rate applies different per-unit prices to different quantities of usage.",
			"Time-of-use rates classify consumption by time rather than by how much has already been used."
		],
		openQuestions: [
			"Does the tariff say the charge applies separately to each block?",
			"What quantity defines the block for this billing period?"
		],
		whatWouldChangeMinds: ["Check the tariff and reproduce the line-item arithmetic before interpreting the price change."],
		misconceptions: ["Higher-priced units do not automatically cause earlier blocks to be repriced."],
		editorSummary: "In a block tariff, usually only the units in the next block face its price.",
		population: "Retail electricity plans that explicitly price successive usage blocks.",
		scope: "Explain how a typical increasing block rate works.",
		excludedEvidence: ["Exclude substituting fictional block sizes for a utility’s published schedule."],
		uncertainty: "Actual tiers may vary by season, billing period and customer class.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("How to Read Your Utility Bill", "California Public Utilities Commission", undefined, "https://docs.cpuc.ca.gov/published/Report/8526.htm", "", "Shows lower-priced baseline usage followed by higher-priced usage above the baseline.", "technical_reference", "supports", checkedAt),
			researchSource("Time-of-Use Rates", "City of Palo Alto Utilities", undefined, "https://www.paloalto.gov/Departments/Utilities/Customer-Service/Utilities-Rates/Residential-Rates/Time-of-Use-Rates", "", "Distinguishes threshold-based tiered rates from time-of-day pricing.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-budget-billing-make-electricity-cost-the-same-amount-every-month",
		title: "Does budget billing make electricity cost the same amount every month?",
		bottomLine: "It can make the payment similar each month, even when the charges for actual use vary. Budget billing spreads payments over time. The utility can adjust the amount or reconcile the difference between what was charged and what was paid, depending on the plan.",
		stableCore: [
			"A regular payment does not show whether actual usage fell or rose.",
			"Plans may carry forward a balance or settle it at a specified time."
		],
		openQuestions: [
			"Is the figure the budget payment or the charge for actual electricity use?",
			"When and how does the utility review any balance?"
		],
		whatWouldChangeMinds: ["Compare actual charges and payments separately across the plan period."],
		misconceptions: ["A lower payment in a high-use month is not necessarily a discount on that month’s electricity."],
		editorSummary: "Budget billing smooths payments rather than freezing underlying charges.",
		population: "Electric utility customers enrolled in budget payment programs.",
		scope: "Separate payment timing from actual service charges.",
		excludedEvidence: ["Exclude implying every plan reconciles on the same date or offers the same terms."],
		uncertainty: "Programs differ in how often payments and balances are adjusted.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Budget Billing for Natural Gas and Electric Service", "Public Utilities Commission of Ohio", undefined, "https://puco.ohio.gov/utilities/electricity/resources/budget-billing-for-natural-gas-and-electric-service", "", "Describes smoothing seasonal costs and adjusting payments based on actual use.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding Electric Rates", "Indiana Office of Utility Consumer Counselor", undefined, "https://secure.in.gov/oucc/electric/tips-and-publications/understanding-electric-rates", "", "Explains that payment-plan terms vary and describes how level payments are calculated.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-electricity-exported-to-the-grid-equal-a-homes-total-solar-output",
		title: "Does electricity exported to the grid equal a home’s total solar output?",
		bottomLine: "Not necessarily. A home can use some of its solar power as it is produced. An export reading shows what crossed the meter into the grid, not what the panels produced in total. Storage can also change how much energy crosses that boundary and when.",
		stableCore: [
			"A grid meter can measure imports and exports while missing energy used directly behind the meter.",
			"To measure total production, a separate generation reading may be needed."
		],
		openQuestions: [
			"Is the reading from the inverter, a solar production meter or the utility meter?",
			"Does a battery store or release some of the energy during the period?"
		],
		whatWouldChangeMinds: ["Compare generation and import/export readings for matching periods before interpreting home use."],
		misconceptions: ["A home can produce solar power even when its meter records no export."],
		editorSummary: "An export register measures energy sent to the grid, not all solar generation.",
		population: "Grid-connected buildings with behind-the-meter solar.",
		scope: "Distinguish production, onsite use and grid exports.",
		excludedEvidence: ["Exclude assuming simple flows when battery readings or meter placement are unknown."],
		uncertainty: "Measurement coverage depends on the system and reporting boundary.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Commercial Buildings and Onsite Renewable Energy", "ENERGY STAR", undefined, "https://www.energystar.gov/buildings/about-us/datatrends-research/renewable-report", "", "Distinguishes utility import/export metering from on-site renewable generation measurement.", "technical_reference", "supports", checkedAt),
			researchSource("Distributed Photovoltaic Economic Impact Analysis in Indonesia", "National Renewable Energy Laboratory", 2020, "https://www.nrel.gov/docs/fy20osti/75281.pdf#page=11", "", "Separates onsite solar self-consumption from electricity injected into the grid.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-solar-export-always-earn-the-same-price-as-a-kilowatt-hour-bought-from-the-grid",
		title: "Does a solar export always earn the same price as a kilowatt-hour bought from the grid?",
		bottomLine: "No. Some net-metering programs offset imported energy with export credits. Under some net-billing arrangements, exports are valued at a separate rate while imports are charged at the retail rate. The meter can record equal amounts while the bill assigns different dollar values.",
		stableCore: [
			"Export compensation can be a bill credit rather than a direct payment.",
			"The netting period and the way unused credits are treated can also affect the bill."
		],
		openQuestions: [
			"Does the applicable plan net energy quantities or credit exports at a separate rate?",
			"What time period and credit rules apply to the account?"
		],
		whatWouldChangeMinds: ["Use the written import charges and export credit schedule for the applicable plan."],
		misconceptions: ["Equal energy in and out does not guarantee equal dollar charges and credits."],
		editorSummary: "A tariff, rather than the meter, determines the dollar value of solar exports.",
		population: "Retail electricity tariffs for grid-connected distributed solar.",
		scope: "Explain differences between energy netting and separate export compensation.",
		excludedEvidence: ["Exclude estimating solar savings or assuming a current tariff applies in every area."],
		uncertainty: "Rates and credit rules vary across service areas and installation dates.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Net Energy Metering and Net Billing", "California Public Utilities Commission", undefined, "https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/demand-side-management/customer-generation/net-energy-metering-and-net-billing", "", "Compares California tariff categories in which export compensation can differ from the import rate.", "technical_reference", "supports", checkedAt),
			researchSource("Distributed Photovoltaic Economic Impact Analysis in Indonesia", "National Renewable Energy Laboratory", 2020, "https://www.nrel.gov/docs/fy20osti/75281.pdf#page=11", "", "Separates the metering arrangement, export rate and netting period in solar compensation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-matching-annual-solar-generation-to-use-mean-a-house-never-draws-grid-power",
		title: "Does matching annual solar generation to use mean a house never draws grid power?",
		bottomLine: "No. Equal annual totals say nothing about whether production and use happen at the same time. A home can export excess solar power in the afternoon and draw power at night. Storage can reduce some of that mismatch without changing the arithmetic of equal yearly totals.",
		stableCore: [
			"Net energy over a period can be zero while both imports and exports are positive.",
			"An annual balance does not establish that a site can work without the grid."
		],
		openQuestions: [
			"Is the figure annual net energy or a record of actual imports and exports?",
			"How much can the system shift between hours or seasons through storage?"
		],
		whatWouldChangeMinds: ["Review separate import and export data over shorter intervals before claiming independence from the grid."],
		misconceptions: ["Net-zero annual energy does not necessarily mean zero grid consumption at every moment."],
		editorSummary: "Annual energy balance is compatible with substantial two-way grid exchange.",
		population: "Grid-connected buildings with variable onsite solar generation.",
		scope: "Separate annual totals from the timing of grid exchange.",
		excludedEvidence: ["Exclude sizing storage or predicting backup operation from an annual balance."],
		uncertainty: "Import and export patterns depend on load, weather and equipment.",
		searchDatabases: ["Public energy statistics, utility commission guidance, municipal utility documentation and national laboratory reports"],
		sources: [
			researchSource("Commercial Buildings and Onsite Renewable Energy", "ENERGY STAR", undefined, "https://www.energystar.gov/buildings/about-us/datatrends-research/renewable-report", "", "Separates net grid energy from total imports, exports and onsite use.", "technical_reference", "supports", checkedAt),
			researchSource("Glossary: Net Metering", "U.S. Energy Information Administration", undefined, "https://www.eia.gov/tools/glossary/index.php?id=net", "", "Explains that exports can offset net billed imports over a defined period.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
