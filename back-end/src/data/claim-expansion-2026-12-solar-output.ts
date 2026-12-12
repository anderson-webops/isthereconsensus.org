import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T21:53:00.000Z";
const referencesCheckedAt = "2026-12-12T21:56:00.000Z";
const topicSlug = "energy-and-infrastructure";

export const solarOutputClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-do-grids-sometimes-curtail-wind-and-solar-power",
		title: "Why do grids sometimes curtail wind and solar power?",
		bottomLine: "A grid can have more energy available than it can use or move at a given moment. A sunny midday may bring more solar power than customers need, or a transmission line may already be full. In those cases, wind or solar plants may generate less than the weather would allow. That is called curtailment.",
		stableCore: [
			"An international review documented curtailment due to both transmission congestion and limits on how quickly other generation could reduce output. Reporting and operating rules differed across grids.",
			"A study of Chile, China, Germany and the United States estimated that about 6.5 million megawatt-hours of available solar output went unused in those four countries in 2018. The authors identified both limited transmission and times of relatively low demand."
		],
		openQuestions: [
			"In a given region, how much unused output could new transmission, storage or more flexible demand each recover?",
			"How much reported curtailment would remain if more generators could reduce their output during low-demand hours?"
		],
		whatWouldChangeMinds: ["Comparable hourly reporting that separates congestion from wider oversupply before and after grid changes."],
		misconceptions: ["Curtailment during a sunny hour does not establish that the grid has enough power for the evening."],
		editorSummary: "A plant can have energy available when the grid has nowhere to send it. The limit can be local or system-wide.",
		population: "Electricity systems that connect utility-scale wind and solar generation.",
		scope: "Examine foregone available output caused by grid and dispatch conditions. Separate congestion from oversupply.",
		excludedEvidence: ["Exclude output lost because of poor weather, equipment outages or an individual inverter's power limit."],
		uncertainty: "Reported amounts are sensitive to how operators estimate available output and classify causes. Historical totals are not current rates.",
		searchDatabases: ["Consensus.app targeted paper search", "Publisher and university article records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Electricity Grids and Secure Energy Transitions",
				"International Energy Agency",
				2023,
				"https://iea.blob.core.windows.net/assets/70f2de45-6d84-4e07-bfd0-93833e205c81/ElectricityGridsandSecureEnergyTransitions.pdf#page=50",
				"",
				"The grid assessment compares technical curtailment across selected markets and separates network and system constraints from economic reasons for reducing output.",
				"technical_reference",
				"supports",
				referencesCheckedAt
			),
			researchSource(
				"Too much of a good thing? Global trends in the curtailment of solar PV",
				"Solar Energy",
				2020,
				"https://doi.org/10.1016/j.solener.2020.08.075",
				"10.1016/j.solener.2020.08.075",
				"Four-country synthesis identified limits on transmitting output from solar-rich areas and hours when grids could not absorb available solar production.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Wind and solar energy curtailment: A review of international experience",
				"Renewable and Sustainable Energy Reviews",
				2016,
				"https://doi.org/10.1016/j.rser.2016.06.082",
				"10.1016/j.rser.2016.06.082",
				"The international review documents how reasons for curtailment and the responses available to operators differed across power systems.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-east-and-west-facing-solar-panels-better-match-home-electricity-use",
		title: "Can east- and west-facing solar panels better match home electricity use?",
		bottomLine: "Sometimes. East-facing panels collect more of their energy in the morning and west-facing panels shift more of their output toward the afternoon. Splitting an array between the two directions can spread out production. That can help a home use a larger share of its own solar power even if the panels generate fewer kilowatt-hours over the year.",
		stableCore: [
			"One Dutch study combined measured consumption from 48 homes and 42 commercial buildings with modeled solar output. The best direction for using electricity on site depended on when each building used power, rather than just on which direction yielded the most electricity.",
			"Another study used measured household demand with modeled solar output and found a better match for certain large consumers with east-west arrays. How much that improves the bill also depends on what the household pays to buy power and earns from selling extra power."
		],
		openQuestions: [
			"How much does the preferred orientation change in homes that can shift charging or heating to midday?",
			"How does seasonal shading change the tradeoff between morning and afternoon production?"
		],
		whatWouldChangeMinds: ["Multi-season measurements of otherwise comparable arrays paired with actual household usage and time-specific prices."],
		misconceptions: ["Using a larger share of your solar generation does not necessarily mean meeting a larger share of your total daily demand."],
		editorSummary: "The direction that makes the most electricity may differ from the direction that makes it when the home needs it.",
		population: "Rooftop photovoltaic systems on buildings represented by European electricity-demand studies.",
		scope: "Compare panel directions for the timing of production and on-site use, separating both from yearly energy yield and bill savings.",
		excludedEvidence: ["Exclude comparisons that credit orientation for the effects of adding more panels or battery capacity without separating those changes."],
		uncertainty: "The studies modeled production. Shading, roof slope, latitude and the home's demand profile can change the result.",
		searchDatabases: ["Consensus.app targeted paper search", "Publisher and university article records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Interconnecting PV on New York City’s Secondary Network Distribution System",
				"National Renewable Energy Laboratory",
				2009,
				"https://www.nrel.gov/docs/fy10osti/46902.pdf#page=112",
				"",
				"Section 3.2.9 explains how fixed arrays facing east shift production toward morning, while arrays facing west shift it toward afternoon.",
				"technical_reference",
				"supports",
				referencesCheckedAt
			),
			researchSource(
				"Influence of demand patterns on the optimal orientation of photovoltaic systems",
				"Solar Energy",
				2017,
				"https://doi.org/10.1016/j.solener.2017.07.006",
				"10.1016/j.solener.2017.07.006",
				"Dutch demand measurements were paired with generation estimates for different panel directions. The best orientation varied by building and objective.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Benefit Evaluation of PV Orientation for Individual Residential Consumers",
				"Energies",
				2020,
				"https://doi.org/10.3390/en13195122",
				"10.3390/en13195122",
				"Using household electricity records and estimated solar production, the study found that some high-use households could consume a larger share of their generation with east-west layouts.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt),
	reviewedEntry({
		topicSlug,
		slug: "how-much-does-snow-cover-reduce-solar-panel-output",
		title: "How much does snow cover reduce solar panel output?",
		bottomLine: "Snow can cut output sharply while it covers the panels. The loss over a whole year depends on how often they are covered, how long the snow stays, and how much electricity they would otherwise make during those hours. A very poor winter month need not mean a similarly poor year.",
		stableCore: [
			"At measured systems in Colorado and Wisconsin, snow-related losses reached 90% in some months. Losses over a full year ranged from 1% to 12% at the sites studied.",
			"A one-year test in snowy northern Michigan found estimated losses of 5% to 12% for elevated modules that could shed snow and 29% to 34% for modules installed at ground level in the same test, where snow could accumulate against them. The steepest elevated panel lost the least energy in that setup."
		],
		openQuestions: [
			"How well do measurements from one winter predict average losses after several winters with different snowfall and melt patterns?",
			"How accurately do estimates account for the snow that remains on only part of a panel?"
		],
		whatWouldChangeMinds: ["Multi-year measurements using the same panel designs across sites with different snowfall and mounting clearances."],
		misconceptions: ["Cold air and snow covering the panel are different conditions. A sunny, cold day with clear panels is not comparable to a day when the panels are buried."],
		editorSummary: "Snow matters most when it remains on the panels during hours that would otherwise produce useful electricity.",
		population: "Photovoltaic installations and test panels in snowy regions of the United States.",
		scope: "Assess output lost to snow covering panels over monthly and annual periods, including whether snow can slide off.",
		excludedEvidence: ["Separate measured snow losses from losses attributed to short daylight, shade, clouds or equipment outages."],
		uncertainty: "The Michigan estimates came from seven modules and one year. Their range should not be applied to every roof or climate.",
		searchDatabases: ["Consensus.app targeted paper search", "Publisher and university article records", "Crossref publication and update records"],
		sources: [
			researchSource(
				"Soiling Losses – Impact on the Performance of Photovoltaic Power Plants",
				"IEA Photovoltaic Power Systems Programme",
				2022,
				"https://iea-pvps.org/key-topics/soiling-losses-impact-on-the-performance-of-photovoltaic-power-plants/",
				"",
				"Chapter 7 reviews snow shading, measurement and performance modeling, including why losses depend on local conditions and array design.",
				"technical_reference",
				"supports",
				referencesCheckedAt
			),
			researchSource(
				"Measured and modeled photovoltaic system energy losses from snow for Colorado and Wisconsin locations",
				"Solar Energy",
				2013,
				"https://doi.org/10.1016/j.solener.2013.07.029",
				"10.1016/j.solener.2013.07.029",
				"Measured losses were much larger in some individual months than as a share of annual generation.",
				"context",
				"supports",
				checkedAt
			),
			researchSource(
				"Impact of Snow and Ground Interference on Photovoltaic Electric System Performance",
				"IEEE Journal of Photovoltaics",
				2015,
				"https://doi.org/10.1109/jphotov.2015.2466448",
				"10.1109/jphotov.2015.2466448",
				"The field experiment compared panel tilts and ground interference. Elevated panels lost less energy than panels whose lower edges met accumulated snow.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, referencesCheckedAt)
];
