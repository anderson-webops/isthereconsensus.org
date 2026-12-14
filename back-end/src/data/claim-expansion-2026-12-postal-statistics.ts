import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:47:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function postalEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "economics-and-social-policy",
		searchDatabases: ["U.S. Postal Service public service and financial documentation and Postal Regulatory Commission performance reports"],
		excludedEvidence: ["Exclude package-specific delivery predictions and direct comparisons with differently defined carrier statistics."]
	}, checkedAt);
}

export const postalStatisticsClaims = [
	postalEntry({
		slug: "does-postal-mail-volume-measure-how-much-mail-weighs",
		title: "Does postal mail volume measure how much the mail weighs?",
		bottomLine: "No. The U.S. Postal Service reports pieces and pounds in separate columns. A year with fewer pieces can still have more total weight if the pieces are heavier on average. Use piece counts to compare how many items were handled and pounds to compare their combined weight.",
		stableCore: ["Pieces count individual units while pounds measure weight.", "A changing mixture of mail can move the two series in different directions."],
		openQuestions: ["Is the report showing pieces or pounds?", "Which types of mail account for the change?"],
		whatWouldChangeMinds: ["Compare the same categories by both measures to see whether item weight changed."],
		misconceptions: ["A smaller piece count does not imply a lighter load in total."],
		editorSummary: "Pieces count individual units while pounds measure weight.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: Pieces count individual units while pounds measure weight.",
		uncertainty: "The categories and displayed precision depend on the table.",
		sources: [
			reference("Revenue, Pieces, and Weight, FY 2026", "U.S. Postal Service", "https://about.usps.com/what/financials/revenue-pieces-weight-reports/fy2026.pdf", "Reports pieces, pounds, and revenue separately for each service category."),
			reference("Postal Financial Reports", "U.S. Postal Service", "https://about.usps.com/who-we-are/financials/pop-up-financial-reports-modal.htm", "Describes the official volume, weight, revenue, and cost reports.")
		]
	}),
	postalEntry({
		slug: "can-postal-revenue-rise-while-mail-volume-falls",
		title: "Can postal revenue rise while mail volume falls?",
		bottomLine: "Yes. Postal revenue depends on what was mailed and the amount earned per piece, as well as the number of pieces. Higher prices or a shift toward higher-revenue products can outweigh a drop in volume. USPS reported higher First-Class Mail revenue with fewer pieces in its FY 2026 results.",
		stableCore: ["Revenue and physical volume describe different quantities.", "Price and product mix can affect revenue per piece."],
		openQuestions: ["Which product categories saw changes in volume and revenue?", "Did the published categories change between periods?"],
		whatWouldChangeMinds: ["Look at same-category revenue and pieces before attributing growth to volume."],
		misconceptions: ["Rising dollar revenue does not establish that more pieces were mailed."],
		editorSummary: "Revenue and physical volume describe different quantities.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: Revenue and physical volume describe different quantities.",
		uncertainty: "A category total alone cannot decompose all price and mix effects.",
		sources: [
			reference("Fiscal Year 2026 Form 10-K", "U.S. Postal Service", "https://about.usps.com/what/financials/10k-reports/fy2026.pdf", "Reports financial year results, volumes, and operating revenue by service category."),
			reference("U.S. Postal Service Reports Fiscal Year 2026 Results", "U.S. Postal Service", "https://about.usps.com/newsroom/national-releases/2026/1110-usps-reports-fiscal-year-2026-results.htm", "Describes changes in revenue and volume by service category.")
		]
	}),
	postalEntry({
		slug: "does-one-building-equal-one-postal-delivery-point",
		title: "Does one building equal one postal delivery point?",
		bottomLine: "No. A delivery point represents an individual address where mail is received. An apartment building can have several delivery points even when the building has one street number. A count of points in a neighborhood therefore does not tell you how many separate buildings it has.",
		stableCore: ["An apartment building can account for multiple points.", "The delivery-point series covers business and residential addresses."],
		openQuestions: ["Which types of delivery points does the report include?", "Is the comparison really about addresses or buildings?"],
		whatWouldChangeMinds: ["Use building or parcel data when the desired unit is a physical building."],
		misconceptions: ["The number of delivery points is not the number of customers or buildings."],
		editorSummary: "An apartment building can account for multiple points.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: An apartment building can account for multiple points.",
		uncertainty: "The point count is a network measure and does not describe the number of people at each location.",
		sources: [
			reference("FY 2025 Annual Compliance Determination: Delivery Points", "Postal Regulatory Commission", "https://www.prc.gov/sites/default/files/reports/Annual%20Compliance%20determination.pdf#page=114", "Defines delivery points and explains mail volume per point."),
			reference("Fiscal Year 2025 Annual Report to Congress: Post Offices and Delivery Points", "U.S. Postal Service", "https://about.usps.com/what/financials/annual-reports/fy2025.pdf#page=32", "Separates retail facility categories and reports residential and business delivery points.")
		]
	}),
	postalEntry({
		slug: "can-postal-delivery-points-grow-while-mail-per-address-falls",
		title: "Can postal delivery points grow while mail per address falls?",
		bottomLine: "Yes. Average mail volume per delivery point is the number of pieces spread over all delivery points. If the network gains addresses while the piece count stays flat or declines, the average falls. A broader delivery network can therefore handle fewer pieces per address.",
		stableCore: ["Delivery points describe the network's reach.", "Pieces per delivery point describe average use of that network."],
		openQuestions: ["Did the number of delivery points change?", "Did the total pieces or the mix of products change?"],
		whatWouldChangeMinds: ["Look at both counts before explaining a change in mail density."],
		misconceptions: ["A lower average does not mean every address received less mail."],
		editorSummary: "Delivery points describe the network's reach.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: Delivery points describe the network's reach.",
		uncertainty: "A national average hides differences among routes and access points.",
		sources: [
			reference("FY 2025 Annual Compliance Determination: Delivery Points", "Postal Regulatory Commission", "https://www.prc.gov/sites/default/files/reports/Annual%20Compliance%20determination.pdf#page=114", "Defines delivery points and explains mail volume per point."),
			reference("FY 2025 Annual Compliance Determination Highlights", "Postal Regulatory Commission", "https://www.prc.gov/fy-2025-acd-highlights", "Summarizes performance against service standards and network use measures.")
		]
	}),
	postalEntry({
		slug: "is-every-place-offering-postal-services-a-usps-operated-post-office",
		title: "Is every place offering postal services a USPS-operated post office?",
		bottomLine: "No. A Contract Postal Unit can be operated by an outside supplier that sells USPS products under contract. The postal network's tables can distinguish those units from post offices operated by USPS. An office count and a count of places that provide retail postal services can therefore differ.",
		stableCore: ["Some service locations are operated by contractors.", "A list of access points can cover more than one facility type."],
		openQuestions: ["What facilities does the published count include?", "Which services does the location offer?"],
		whatWouldChangeMinds: ["Check the network table and the type of unit before comparing location counts."],
		misconceptions: ["A place offering postal products is not necessarily staffed or operated by USPS."],
		editorSummary: "Some service locations are operated by contractors.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: Some service locations are operated by contractors.",
		uncertainty: "Location services and coverage can vary.",
		sources: [
			reference("Contract Postal Units", "U.S. Postal Service", "https://about.usps.com/suppliers/becoming/contract-postal-unit.htm", "Defines the contract-operated postal retail location."),
			reference("Fiscal Year 2025 Annual Report to Congress: Post Offices and Delivery Points", "U.S. Postal Service", "https://about.usps.com/what/financials/annual-reports/fy2025.pdf#page=32", "Separates retail facility categories and reports residential and business delivery points.")
		]
	}),
	postalEntry({
		slug: "does-the-usps-fiscal-year-match-the-calendar-year",
		title: "Does the USPS fiscal year match the calendar year?",
		bottomLine: "No. USPS fiscal years end on September 30. For example, FY 2026 covers October 2025 through September 2026. Comparing the fiscal-year count with January through December data can put months from different years on opposite sides of the comparison.",
		stableCore: ["The postal fiscal year begins on October 1.", "The named year identifies the end of the fiscal period."],
		openQuestions: ["Which months are included in each total?", "Are seasonally busy months matched across the data sources?"],
		whatWouldChangeMinds: ["Align the start and end dates of both periods before comparing."],
		misconceptions: ["FY 2026 does not include October through December 2026."],
		editorSummary: "The postal fiscal year begins on October 1.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: The postal fiscal year begins on October 1.",
		uncertainty: "A particular table may present quarters or other periods as well as annual totals.",
		sources: [
			reference("Revenue, Pieces, and Weight, FY 2026", "U.S. Postal Service", "https://about.usps.com/what/financials/revenue-pieces-weight-reports/fy2026.pdf", "Reports pieces, pounds, and revenue separately for each service category."),
			reference("Fiscal Year 2026 Form 10-K", "U.S. Postal Service", "https://about.usps.com/what/financials/10k-reports/fy2026.pdf", "Reports financial year results, volumes, and operating revenue by service category.")
		]
	}),
	postalEntry({
		slug: "is-a-postal-service-standard-the-same-as-an-on-time-performance-target",
		title: "Is a postal service standard the same as an on-time performance target?",
		bottomLine: "No. A service standard describes the expected time for a type of mail on an applicable route. A performance target describes the share USPS aims to deliver within the standard. For example, a two-day standard and a target of 95% answer different questions about the same group of mail.",
		stableCore: ["The standard is expressed as a time allowance.", "The target is expressed as a percentage meeting the standard."],
		openQuestions: ["Which mail category and route does the standard cover?", "What percentage target applies to the reported period?"],
		whatWouldChangeMinds: ["Compare the observed on-time share with the target for the same standard."],
		misconceptions: ["A two-day standard does not mean every piece took two days."],
		editorSummary: "The standard is expressed as a time allowance.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: The standard is expressed as a time allowance.",
		uncertainty: "Standards and targets can differ across services and reporting periods.",
		sources: [
			reference("State of the Postal Service", "Postal Regulatory Commission", "https://prc.gov/state-of-the-postal-service", "Distinguishes a delivery service standard from its performance target."),
			reference("FY 2025 Annual Compliance Determination Highlights", "Postal Regulatory Commission", "https://www.prc.gov/fy-2025-acd-highlights", "Summarizes performance against service standards and network use measures.")
		]
	}),
	postalEntry({
		slug: "can-a-postal-on-time-score-rise-without-faster-deliveries",
		title: "Can a postal on-time score rise without faster deliveries?",
		bottomLine: "Yes. The score depends on how many measured items meet the applicable standard. If the allowed time expands or the scoring rule counts fewer days, the same trip can be classified as on time. The Postal Regulatory Commission identified this effect when examining changes to the FY 2025 scoring rules.",
		stableCore: ["The score compares elapsed transit against a defined threshold.", "Changes in counting certain transit days can affect the score."],
		openQuestions: ["Did delivery times actually change?", "Did the definition of on time change across the periods?"],
		whatWouldChangeMinds: ["Compare the same time rule or actual delivery-time data before attributing improvement."],
		misconceptions: ["A larger on-time share does not by itself show shorter transit times."],
		editorSummary: "The score compares elapsed transit against a defined threshold.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: The score compares elapsed transit against a defined threshold.",
		uncertainty: "The effect of a rule change can differ by product or cohort.",
		sources: [
			reference("Analysis of FY 2025 Performance Report and FY 2026 Performance Plan", "Postal Regulatory Commission", "https://prc.gov/sites/default/files/reports/2803.04%20Report.pdf#page=39", "Explains how changing rules can affect on-time results for the same mail."),
			reference("FY 2025 Annual Compliance Determination: Service Performance", "Postal Regulatory Commission", "https://www.prc.gov/sites/default/files/reports/Annual%20Compliance%20determination.pdf#page=80", "Analyzes measured on-time service and the effect of changes to excluded days.")
		]
	}),
	postalEntry({
		slug: "does-within-one-day-of-the-postal-standard-mean-delivered-in-one-day",
		title: "Does within one day of the postal standard mean delivered in one day?",
		bottomLine: "No. This cumulative measure includes mail delivered by the standard and mail delivered up to a day beyond it. If the standard for a group is two days, the measure can include three-day deliveries. It is not the share of pieces that arrived the day after mailing.",
		stableCore: ["This measure uses the applicable standard as the baseline.", "It includes mail that already met that standard."],
		openQuestions: ["What is the applicable delivery standard?", "Is the reported value on time or on time plus one day?"],
		whatWouldChangeMinds: ["Compare the same threshold and product when comparing percentages."],
		misconceptions: ["A high standard-plus-one score is not an overnight delivery rate."],
		editorSummary: "This measure uses the applicable standard as the baseline.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: This measure uses the applicable standard as the baseline.",
		uncertainty: "The elapsed time allowed can differ among products and routes.",
		sources: [
			reference("Periodicals Service Variance, FY 2026 Quarter 1", "U.S. Postal Service", "https://about.usps.com/what/performance/service-performance/fy2026-q1-periodicals-service-variance.html", "Reports on-time performance and cumulative service variance after the standard."),
			reference("Statement of the Postmaster General to the House Committee on Oversight and Government Reform", "U.S. Postal Service", "https://about.usps.com/newsroom/testimony-speeches/pdf/031726-statement-of-postmaster-general-and-ceo-david-steiner-before-house-committee.pdf#page=15", "Distinguishes early, on-time, and within-one-day figures.")
		]
	}),
	postalEntry({
		slug: "does-shipping-label-created-mean-usps-has-the-package",
		title: "Does “shipping label created” mean USPS has the package?",
		bottomLine: "No. A USPS tracking number can appear when a sender creates a label and sends information electronically. The label event alone does not show that USPS physically received the package. An acceptance or possession update provides different evidence.",
		stableCore: ["The sender can transmit label information before handing over the item.", "USPS tracking distinguishes preshipment from possession."],
		openQuestions: ["Does the tracking history show an acceptance or possession event?", "Has a shipping partner handled the package before USPS?"],
		whatWouldChangeMinds: ["Use the tracking history rather than the label timestamp alone to establish sequence."],
		misconceptions: ["A label timestamp is not proof of physical handoff."],
		editorSummary: "The sender can transmit label information before handing over the item.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: The sender can transmit label information before handing over the item.",
		uncertainty: "A public scan history may not show every handling event.",
		sources: [
			reference("USPS Tracking: The Basics", "U.S. Postal Service", "https://faq.usps.com/articles/FAQ/USPS-Tracking-The-Basics", "Explains that tracking can start on electronic notification."),
			reference("Where Is My Package?", "U.S. Postal Service", "https://faq.usps.com/articles/FAQ/Where-is-my-package", "Defines tracking statuses from preshipment to delivery.")
		]
	}),
	postalEntry({
		slug: "does-presorted-first-class-mail-count-a-bundle-as-one-piece",
		title: "Does presorted First-Class Mail count a bundle as one piece?",
		bottomLine: "No. Presorting prepares individual pieces together before they enter the postal network. A tray or bundle can hold many letters. The USPS revenue, pieces and weight report lists the volume of presorted letters as pieces, so one bulk mailing can contribute many pieces to the total.",
		stableCore: ["Presort describes how the mailer prepares the items.", "Pieces and grouped mailings are different counting units."],
		openQuestions: ["Does the table count pieces, containers or mailings?", "Does the series separate single-piece from presorted letters?"],
		whatWouldChangeMinds: ["Read the volume column in its defined units before comparing mail categories."],
		misconceptions: ["A tray full of letters is not one letter in the pieces column."],
		editorSummary: "Presort describes how the mailer prepares the items.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: Presort describes how the mailer prepares the items.",
		uncertainty: "Different postal operational reports may count different handling units.",
		sources: [
			reference("Domestic Mail Manual: First-Class Mail Preparation", "U.S. Postal Service", "https://pe.usps.com/TEXT/DMM300/235.htm", "Defines presort and distinguishes mailings from pieces."),
			reference("Revenue, Pieces, and Weight, FY 2026", "U.S. Postal Service", "https://about.usps.com/what/financials/revenue-pieces-weight-reports/fy2026.pdf", "Reports pieces, pounds, and revenue separately for each service category.")
		]
	}),
	postalEntry({
		slug: "does-a-postal-product-covering-its-costs-mean-usps-has-an-overall-profit",
		title: "Does a postal product covering its costs mean USPS made an overall profit?",
		bottomLine: "No. A product's cost coverage compares its revenue with costs attributed to that product. Revenue left after those costs can help pay shared institutional costs. Whether USPS made money overall depends on results across products and the organization's other costs and accounting items.",
		stableCore: ["Cost coverage is measured for a defined product or group.", "Shared institutional costs are distinct from attributable product costs."],
		openQuestions: ["Which product and cost base does the percentage describe?", "Does the comparison concern cost coverage or organization-wide net income?"],
		whatWouldChangeMinds: ["Check both the product cost report and the overall financial statements."],
		misconceptions: ["Cost coverage above 100% is not an organization-wide profit margin."],
		editorSummary: "Cost coverage is measured for a defined product or group.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: Cost coverage is measured for a defined product or group.",
		uncertainty: "Published accounting measures use different cost allocations and scopes.",
		sources: [
			reference("Postal Regulatory Commission Cost Coverage Analysis", "Postal Regulatory Commission", "https://www.prc.gov/docs/26/26350/Chapter4.html", "Defines cost coverage as revenue relative to attributable cost and distinguishes institutional costs."),
			reference("Fiscal Year 2026 Form 10-K", "U.S. Postal Service", "https://about.usps.com/what/financials/10k-reports/fy2026.pdf", "Reports financial year results, volumes, and operating revenue by service category.")
		]
	}),
	postalEntry({
		slug: "is-an-annual-postal-on-time-score-a-simple-average-of-quarterly-scores",
		title: "Is an annual postal on-time score a simple average of quarterly scores?",
		bottomLine: "No. In the FY 2025 calculation reviewed by the Postal Regulatory Commission, USPS divided the fiscal year's measured on-time volume by the year's total measured volume. A quarter with more measured mail therefore has more influence. Averaging four percentages without volume weights can give a different result.",
		stableCore: ["The annual ratio uses pieces over the full year.", "Unequal quarterly volumes make equal quarter weighting misleading."],
		openQuestions: ["How much measured volume is in each quarter?", "Did the reporting rule stay consistent across quarters?"],
		whatWouldChangeMinds: ["Combine the matching on-time and total volumes before dividing."],
		misconceptions: ["Four quarterly rates alone do not necessarily establish the annual rate."],
		editorSummary: "The annual ratio uses pieces over the full year.",
		population: "U.S. Postal Service products, mail and delivery networks.",
		scope: "Interpret the published measure: The annual ratio uses pieces over the full year.",
		uncertainty: "Public rounded percentages may not reproduce the published annual figure exactly.",
		sources: [
			reference("Analysis of FY 2025 Performance Report: Annual Aggregation", "Postal Regulatory Commission", "https://prc.gov/sites/default/files/reports/2803.04%20Report.pdf#page=37", "Documents the fiscal-year on-time volume divided by total measured volume."),
			reference("FY 2025 Annual Compliance Determination: Service Performance", "Postal Regulatory Commission", "https://www.prc.gov/sites/default/files/reports/Annual%20Compliance%20determination.pdf#page=80", "Analyzes measured on-time service and the effect of changes to excluded days.")
		]
	})
];
