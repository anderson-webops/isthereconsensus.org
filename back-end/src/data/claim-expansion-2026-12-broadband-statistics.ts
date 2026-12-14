import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:08:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function broadbandEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["Federal Communications Commission Broadband Data Collection, Measuring Broadband America, and Census internet subscription data"],
		excludedEvidence: ["Exclude address-specific guarantees and performance or adoption conclusions based solely on a coverage map."]
	}, checkedAt);
}

export const broadbandStatisticsClaims = [
	broadbandEntry({
		slug: "does-a-dot-on-the-fcc-broadband-map-mean-internet-is-already-installed",
		title: "Does a dot on the FCC broadband map mean internet service is already installed?",
		bottomLine: "No. The point identifies a location where mass-market fixed internet service is or could be installed. Service availability is reported separately by providers and can include an address that can be connected with a standard installation. A point alone does not show that a customer is already connected.",
		stableCore: ["The location dataset and provider availability are separate layers.", "A location can be eligible for service before anyone orders it."],
		openQuestions: ["Does this point have any provider entries?", "Is the question about an installed connection or an offer?"],
		whatWouldChangeMinds: ["Read the service listings separately from the location dot."],
		misconceptions: ["A mapped building is not automatically connected."],
		editorSummary: "The location dataset and provider availability are separate layers.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Does this point have any provider entries?",
		uncertainty: "Locations and provider records may both be corrected over time.",
		sources: [
			reference("What Is the Location Fabric?", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/5375384069659-What-is-the-Location-Fabric", "Explains the common dataset of locations where fixed service is or can be installed."),
			reference("What a Broadband Serviceable Location Is and Is Not", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/16842264428059-About-the-Fabric-What-a-Broadband-Serviceable-Location-BSL-Is-and-Is-Not", "Defines a mapped location and explains how individual apartments are represented.")
		]
	}),
	broadbandEntry({
		slug: "-does-fcc-broadband-availability-show-how-many-households-subscribe",
		title: "Does FCC broadband availability show how many households subscribe?",
		bottomLine: "No. The National Broadband Map shows where providers report that they can offer service. A household can live at a served location and choose not to subscribe. Census subscription tables and provider connection reports measure different things from map availability.",
		stableCore: ["Availability describes an offer of service.", "Adoption or subscription describes take-up by customers."],
		openQuestions: ["Is the statistic based on locations, connections or households?", "Did the households report subscriptions or were offers mapped?"],
		whatWouldChangeMinds: ["Use a household subscription measure when the question is how many households take service."],
		misconceptions: ["Near-universal reported availability does not establish near-universal subscriptions."],
		editorSummary: "Availability describes an offer of service.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Is the statistic based on locations, connections or households?",
		uncertainty: "The data products use different units and may refer to different dates.",
		sources: [
			reference("How to Submit an Availability Challenge", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/10476040597787-How-to-Submit-an-Availability-Challenge", "Distinguishes availability from adoption, cost and performance."),
			reference("American Community Survey: Presence and Types of Internet Subscriptions in Household", "U.S. Census Bureau", "https://data.census.gov/table/ACSDT5Y2024.B28002", "Reports household internet access and subscription types.")
		]
	}),
	broadbandEntry({
		slug: "-is-every-apartment-a-separate-dot-on-the-fcc-broadband-map",
		title: "Is every apartment a separate dot on the FCC broadband map?",
		bottomLine: "No. The FCC location dataset does not treat each apartment or condo unit as its own broadband serviceable location. Units are reflected in a unit count for the building's mapped location. A single point can therefore represent a building with many homes.",
		stableCore: ["A location can represent a multi-unit building.", "Unit counts are distinct from point counts."],
		openQuestions: ["What unit count is associated with the building?", "Is the reported total based on locations or units?"],
		whatWouldChangeMinds: ["Use the unit-count field when estimates need to account for multiple homes in one building."],
		misconceptions: ["One point in a dense area does not necessarily represent one household."],
		editorSummary: "A location can represent a multi-unit building.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "What unit count is associated with the building?",
		uncertainty: "A multi-unit record can itself need correction.",
		sources: [
			reference("What a Broadband Serviceable Location Is and Is Not", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/16842264428059-About-the-Fabric-What-a-Broadband-Serviceable-Location-BSL-Is-and-Is-Not", "Defines a mapped location and explains how individual apartments are represented."),
			reference("What Is the Location Fabric?", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/5375384069659-What-is-the-Location-Fabric", "Explains the common dataset of locations where fixed service is or can be installed.")
		]
	}),
	broadbandEntry({
		slug: "-does-the-fcc-broadband-map-show-new-service-as-soon-as-it-opens",
		title: "Does the FCC broadband map show new service as soon as it opens?",
		bottomLine: "No. Providers submit information for specified reporting dates. A service may begin after the snapshot used by the map, and a later map release can still represent an earlier as-of date. The snapshot can help compare coverage over time but does not guarantee the status of an address today.",
		stableCore: ["The reporting date and publication date serve different purposes.", "The dataset is updated periodically rather than continuously for each address."],
		openQuestions: ["What as-of date does the displayed layer use?", "Did the provider offer the service before that date?"],
		whatWouldChangeMinds: ["Use the map vintage when comparing coverage and check with the provider for the current offer."],
		misconceptions: ["A recently loaded map page does not imply newly gathered coverage data."],
		editorSummary: "The reporting date and publication date serve different purposes.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "What as-of date does the displayed layer use?",
		uncertainty: "Corrections may also change a vintage after its initial publication.",
		sources: [
			reference("What’s on the National Broadband Map", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/13532984820379-What-s-on-the-National-Broadband-Map", "Describes the fixed and mobile layers and their reporting dates."),
			reference("How to Download Mobile Broadband Coverage Data", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/43909220634651-How-to-Download-Mobile-Broadband-Coverage-Data-from-the-FCC-s-National-Broadband-Map-Step-by-Step-Instructions", "Explains the use of the availability date in selecting data.")
		]
	}),
	broadbandEntry({
		slug: "-does-fcc-mobile-coverage-guarantee-a-signal-indoors",
		title: "Does FCC mobile coverage guarantee a signal indoors?",
		bottomLine: "No. The National Broadband Map's mobile layer represents modeled outdoor and in-vehicle service under specified assumptions. It does not show indoor coverage. Building materials and the user's device can also affect whether a connection works inside a particular structure.",
		stableCore: ["The FCC mobile map distinguishes outdoor and vehicle conditions.", "Indoor service is outside that coverage definition."],
		openQuestions: ["Which environment does the displayed layer represent?", "Is the question about a particular device and room?"],
		whatWouldChangeMinds: ["Use a relevant indoor measurement to assess a specific place."],
		misconceptions: ["A colored mobile coverage area does not establish indoor reception."],
		editorSummary: "The FCC mobile map distinguishes outdoor and vehicle conditions.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Which environment does the displayed layer represent?",
		uncertainty: "Actual conditions vary with building materials, devices and network loads.",
		sources: [
			reference("What to Expect After Filing a Mobile Challenge", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/10472720221211-What-to-Expect-after-Filing-a-Mobile-Challenge", "Explains why the mobile map does not describe indoor service."),
			reference("Formatting Mobile Broadband Availability Coverage Maps", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/6047425308187-Formatting-Mobile-Broadband-Availability-Coverage-Maps", "Specifies outdoor and in-vehicle modeling conditions for the separate mobile layers.")
		]
	}),
	broadbandEntry({
		slug: "-does-a-shaded-area-on-a-broadband-map-count-people-the-same-way-for-fixed-and-mobile",
		title: "Do the FCC’s fixed and mobile summary maps use the same coverage denominator?",
		bottomLine: "No. The FCC map shades fixed broadband summaries by the percentage of served units and mobile summaries by the percentage of land area served. A large sparsely populated area can affect the mobile map without representing many households. The two colors cannot be read as directly comparable shares of people served.",
		stableCore: ["Fixed summary shading refers to units.", "Mobile summary shading refers to area, not population."],
		openQuestions: ["Which coverage layer and denominator are shown?", "How are people distributed within the area?"],
		whatWouldChangeMinds: ["Use a population-based estimate when the question concerns how many people live within coverage."],
		misconceptions: ["An area coverage percentage is not necessarily a population coverage percentage."],
		editorSummary: "Fixed and mobile summary maps use served units and land area respectively.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Which coverage layer and denominator are shown?",
		uncertainty: "Filters and geography can change the shown coverage.",
		sources: [
			reference("How to Use the FCC’s National Broadband Map", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/10467446103579-How-to-Use-the-FCC-s-National-Broadband-Map", "Distinguishes shading by served units from shading by served area."),
			reference("What’s on the National Broadband Map", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/13532984820379-What-s-on-the-National-Broadband-Map", "Describes the fixed and mobile layers and their reporting dates.")
		]
	}),
	broadbandEntry({
		slug: "-is-the-speed-on-the-national-broadband-map-your-measured-speed",
		title: "Is the speed on the National Broadband Map your measured speed?",
		bottomLine: "No. The FCC fixed map reports speeds providers advertise and say they offer at a location. It does not report the performance a customer actually gets. A measured connection speed can vary by service tier, time of day and how the test was performed.",
		stableCore: ["The fixed map represents offered speed categories.", "Performance measurements are collected separately from availability."],
		openQuestions: ["Is the listed speed available to order for that technology?", "How, when and on which plan was performance measured?"],
		whatWouldChangeMinds: ["Compare service offers using the map and performance using appropriately scoped measurements."],
		misconceptions: ["A maximum advertised speed does not promise the same speed in every test."],
		editorSummary: "The fixed map represents offered speed categories.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Is the listed speed available to order for that technology?",
		uncertainty: "Actual performance depends on factors beyond the map's reporting scope.",
		sources: [
			reference("How to Submit an Availability Challenge", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/10476040597787-How-to-Submit-an-Availability-Challenge", "Distinguishes availability from adoption, cost and performance."),
			reference("2022 Communications Marketplace Report: Broadband Performance", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/FCC-22-103A1_Rcd.pdf#page=38", "Defines throughput and latency and describes performance measurement.")
		]
	}),
	broadbandEntry({
		slug: "-does-the-download-speed-on-a-broadband-label-also-give-the-upload-speed",
		title: "Does the download speed on a broadband label also give the upload speed?",
		bottomLine: "No. Download describes receiving data and upload describes sending it. An internet plan can offer very different speeds in the two directions. Broadband labels list them separately, which matters if a household sends large files or relies on video calls.",
		stableCore: ["Download and upload are throughput in opposite directions.", "Each direction can have its own typical speed."],
		openQuestions: ["What speed does the label list for each direction?", "Which direction is most important for the intended use?"],
		whatWouldChangeMinds: ["Compare the upload line separately rather than assuming a symmetric connection."],
		misconceptions: ["A high download rate does not imply the same upload rate."],
		editorSummary: "Download and upload are throughput in opposite directions.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "What speed does the label list for each direction?",
		uncertainty: "Typical speeds are not predictions for every session or device.",
		sources: [
			reference("Broadband Facts Consumer Label Template", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/DOC-389271A1.pdf#page=3", "Shows separate plan prices, fees, typical upload and download speeds, and latency."),
			reference("2022 Communications Marketplace Report: Broadband Performance", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/FCC-22-103A1_Rcd.pdf#page=38", "Defines throughput and latency and describes performance measurement.")
		]
	}),
	broadbandEntry({
		slug: "-does-higher-broadband-throughput-guarantee-lower-latency",
		title: "Does higher broadband throughput guarantee lower latency?",
		bottomLine: "No. Throughput measures how much data moves per second, while latency measures delay. One connection can transmit a large file faster but take longer to get a response to each message. Compare both figures when the task depends on prompt back-and-forth communication.",
		stableCore: ["Throughput describes data rate.", "Latency describes delay, often measured as a round trip."],
		openQuestions: ["Was the latency measured over a comparable path?", "Is the task limited by sending volume or waiting for responses?"],
		whatWouldChangeMinds: ["Use separate throughput and latency measurements for the application."],
		misconceptions: ["Fast transfers are not proof of short response times."],
		editorSummary: "Throughput measures how much data moves per second; latency measures delay.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Was the latency measured over a comparable path?",
		uncertainty: "Latency can change with congestion and the destination tested.",
		sources: [
			reference("2022 Communications Marketplace Report: Broadband Performance", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/FCC-22-103A1_Rcd.pdf#page=38", "Defines throughput and latency and describes performance measurement."),
			reference("Broadband Facts Consumer Label Template", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/DOC-389271A1.pdf#page=3", "Shows separate plan prices, fees, typical upload and download speeds, and latency.")
		]
	}),
	broadbandEntry({
		slug: "-is-a-broadband-labels-base-monthly-price-always-the-entire-bill",
		title: "Is a broadband label’s base monthly price always the entire bill?",
		bottomLine: "No. The base number can be an introductory price, and the label can show a later monthly price, fees or limits separately. The amount paid depends on the plan terms and charges that apply. Compare prices over the same period rather than assuming that the first monthly figure covers everything.",
		stableCore: ["A label can identify an introductory price and when it ends.", "Some fees and plan terms appear outside the base price field."],
		openQuestions: ["What will the price be after any promotion?", "Which additional charges would apply to this plan?"],
		whatWouldChangeMinds: ["Read the term and fee lines alongside the monthly amount before comparing offers."],
		misconceptions: ["The introductory base price is not necessarily the long-run cost."],
		editorSummary: "A label can identify an introductory price and when it ends.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "What will the price be after any promotion?",
		uncertainty: "Taxes, fees and discounts can vary by provider and customer.",
		sources: [
			reference("Broadband Facts Consumer Label Template", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/DOC-389271A1.pdf#page=3", "Shows separate plan prices, fees, typical upload and download speeds, and latency."),
			reference("Broadband Consumer Label Compliance Guide", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/DA-24-459A1.pdf#page=6", "Explains introductory rates, associated terms and fees.")
		]
	}),
	broadbandEntry({
		slug: "-do-several-technologies-on-the-fcc-broadband-map-mean-several-different-providers",
		title: "Do several technologies on the FCC broadband map mean several different providers?",
		bottomLine: "No. Fixed availability can be reported separately by provider and technology. If the same provider lists two technologies at an address, the list can show two offers from one provider. Count the providers separately if the question is how many provider choices appear.",
		stableCore: ["Provider and technology are separate reporting attributes.", "Several offer rows can refer to one provider."],
		openQuestions: ["Are the names or provider identifiers actually different?", "Does this comparison count providers, technologies or offers?"],
		whatWouldChangeMinds: ["Group by provider when counting providers and use the technology fields for service comparisons."],
		misconceptions: ["Two technology entries are not proof of two independent providers."],
		editorSummary: "Provider and technology are separate reporting attributes.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Are the names or provider identifiers actually different?",
		uncertainty: "A public provider count does not necessarily describe corporate ownership or competition.",
		sources: [
			reference("How to Format Fixed Broadband Availability Location Lists", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/5291539645339-How-to-Format-Fixed-Broadband-Availability-Location-Lists", "Identifies location, provider, technology and speed attributes for availability records."),
			reference("What’s on the National Broadband Map", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/13532984820379-What-s-on-the-National-Broadband-Map", "Describes the fixed and mobile layers and their reporting dates.")
		]
	}),
	broadbandEntry({
		slug: "-does-one-fcc-broadband-performance-average-describe-every-household",
		title: "Does one FCC broadband performance average describe every household?",
		bottomLine: "No. The FCC's Measuring Broadband America reports summarize measurements for participating customers and selected service tiers. Averages can differ by provider, tier or time of day. A study average is evidence about the covered sample and period, not a measurement of every address.",
		stableCore: ["The study observes a panel and selected service tiers.", "Performance can differ between peak periods and other hours."],
		openQuestions: ["Does the report cover the technology and tier in question?", "Which time window and population does the average represent?"],
		whatWouldChangeMinds: ["Use a comparable local measurement to assess a particular connection."],
		misconceptions: ["A national study average is not a guaranteed result for one household."],
		editorSummary: "The study observes a panel and selected service tiers.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Does the report cover the technology and tier in question?",
		uncertainty: "Coverage depends on participation, test conditions and report period.",
		sources: [
			reference("Eleventh Measuring Broadband America Fixed Broadband Report", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/FCC-22-103A2_Rcd.pdf#page=25", "Documents tested service tiers, metrics and measurement periods."),
			reference("2022 Communications Marketplace Report: Broadband Performance", "Federal Communications Commission", "https://docs.fcc.gov/public/attachments/FCC-22-103A1_Rcd.pdf#page=38", "Defines throughput and latency and describes performance measurement.")
		]
	}),
	broadbandEntry({
		slug: "-is-fixed-wireless-home-broadband-the-same-coverage-map-as-mobile-service",
		title: "Is fixed wireless home broadband shown on the same coverage layer as mobile service?",
		bottomLine: "No. Fixed wireless is a way to offer internet to a specific location, such as a building. Mobile coverage describes expected connectivity for a device in an area under defined conditions. A phone getting service in the area does not mean a fixed wireless home plan is listed at that address.",
		stableCore: ["Fixed availability is associated with an address or location.", "Mobile availability summarizes a modeled coverage area."],
		openQuestions: ["Is the map set to fixed or mobile coverage?", "Is the provider offering a home plan at the actual location?"],
		whatWouldChangeMinds: ["Check the fixed service listing for the home and the mobile layer for device coverage."],
		misconceptions: ["Using radio signals does not make fixed wireless and mobile coverage equivalent."],
		editorSummary: "Fixed availability is associated with an address or location.",
		population: "U.S. broadband map users and subscribers represented in the cited coverage and performance datasets.",
		scope: "Is the map set to fixed or mobile coverage?",
		uncertainty: "The underlying technology alone does not determine the available plans.",
		sources: [
			reference("Fixed Broadband Availability Data Overview", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/5290946484763-Fixed-Broadband-Availability-Data-Overview", "Describes fixed availability and the treatment of fixed wireless service."),
			reference("What’s on the National Broadband Map", "Federal Communications Commission", "https://help.bdc.fcc.gov/hc/en-us/articles/13532984820379-What-s-on-the-National-Broadband-Map", "Describes the fixed and mobile layers and their reporting dates.")
		]
	})
];
