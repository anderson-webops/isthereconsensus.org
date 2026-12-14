import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:31:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function reservoirEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "energy-and-infrastructure",
		searchDatabases: ["U.S. Geological Survey water reports, Bureau of Reclamation operations reports, and U.S. Army Corps of Engineers hydrologic references"],
		excludedEvidence: ["Exclude site-specific operating instructions, current forecasts, and generalizations from one project's rules to another."]
	}, checkedAt);
}

export const reservoirReportingClaims = [
	reservoirEntry({
		slug: "what-does-percent-full-mean-in-a-reservoir-report",
		title: "What does percent full mean in a reservoir report?",
		bottomLine: "It is the reported stored volume divided by a reference capacity. Reports can use the space counted as live storage rather than all the space behind the dam. A reservoir at 100% of the capacity named in the report can still have water below that zone or space above it reserved for a different purpose.",
		stableCore: ["Percent full is a ratio of volumes.", "The named capacity determines what 100% means."],
		openQuestions: ["Which storage and capacity are paired in the table?", "Has the agency updated the capacity estimate?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["The named capacity determines what 100% means."],
		editorSummary: "Percent full is a ratio of volumes. The named capacity determines what 100% means.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Which storage and capacity are paired in the table?",
		uncertainty: "The same water level can yield different percentages under different reporting conventions.",
		sources: [
			reference("Water and Power Glossary", "Bureau of Reclamation", "https://www.usbr.gov/library/glossary/", "Defines storage allocations, pool elevations, and standard water-volume units."),
			reference("2026 Annual Operating Plan for Colorado River Reservoirs", "Bureau of Reclamation", "https://www.usbr.gov/lc/region/g4000/aop/AOP26.pdf#page=16", "Reports live storage, storage capacity, and water elevation as distinct quantities.")
		]
	}),
	reservoirEntry({
		slug: "is-a-reservoirs-minimum-power-pool-the-same-as-its-dead-pool",
		title: "Is a reservoir's minimum power pool the same as its dead pool?",
		bottomLine: "No. Minimum power pool is the lower water level used for generating power under the project's operating criteria. Dead pool concerns the lower limit for releasing water by gravity through the available structures. Some projects can still release water after the level drops too low to generate power.",
		stableCore: ["Power generation and gravity release can have different lower limits.", "A reservoir can still hold water below its dead-pool threshold."],
		openQuestions: ["Does the report refer to generation, gravity release, or stored volume?", "Does the project documentation identify different elevations for those limits?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["A reservoir can still hold water below its dead-pool threshold."],
		editorSummary: "Power generation and gravity release can have different lower limits.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Does the report refer to generation, gravity release, or stored volume?",
		uncertainty: "Actual thresholds and release options depend on the project.",
		sources: [
			reference("Water and Power Glossary", "Bureau of Reclamation", "https://www.usbr.gov/library/glossary/", "Defines storage allocations, pool elevations, and standard water-volume units."),
			reference("Near-Term Colorado River Operations Public Webinar", "Bureau of Reclamation", "https://www.usbr.gov/ColoradoRiverBasin/documents/NearTermColoradoRiverOperations/Near-termColoradoRiverOperations-DSEIS%20Public%20Webinar%20Presentation-05042023-508.pdf#page=36", "Charts separate minimum power pool and dead pool elevations for Colorado River reservoirs.")
		]
	}),
	reservoirEntry({
		slug: "why-can-a-reservoirs-target-water-level-change-with-the-season",
		title: "Why can a reservoir's target water level change with the season?",
		bottomLine: "A reservoir may aim for a lower level during part of the year to leave space for expected runoff, then aim to store more water when that need falls. A guide curve gives the target by date. The observed water level can be above or below it.",
		stableCore: ["A guide curve is a time-varying target at many multipurpose reservoirs.", "The observed level is separate from the target level."],
		openQuestions: ["Which curve and time of year does the report use?", "Does an operating plan identify exceptions to the target?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["The observed level is separate from the target level."],
		editorSummary: "A guide curve is a time-varying target at many multipurpose reservoirs.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Which curve and time of year does the report use?",
		uncertainty: "Seasonal goals and actual conditions vary by location and year.",
		sources: [
			reference("Reservoir Operations: The Basics", "U.S. Army Corps of Engineers", "https://www.hec.usace.army.mil/confluence/ResSimDocs/rsum/reservoir-operations/reservoir-operations-the-basics", "Describes seasonal target elevations and the purposes of different reservoir zones."),
			reference("Hydrologic Engineering Requirements for Reservoirs", "U.S. Army Corps of Engineers", "https://www.publications.usace.army.mil/Portals/76/Users/182/86/2486/EM_1110-2-1420.pdf#page=42", "Explains how changing target elevations relate to flood storage and conservation needs.")
		]
	}),
	reservoirEntry({
		slug: "does-a-flood-storage-pool-have-to-be-full-to-protect-downstream-areas",
		title: "Does a flood storage pool have to be full to protect downstream areas?",
		bottomLine: "No. The useful feature before a flood is usually room to store water, not water already in that space. During runoff a reservoir can use part of that room and let the stored water out later. Other zones can still hold water while the flood storage space remains available.",
		stableCore: ["Available storage gives the reservoir room to take in runoff temporarily.", "A reservoir can retain conservation water alongside available flood storage."],
		openQuestions: ["Is the report describing allocated flood space or how much of it is occupied?", "Does the operating plan define a separate conservation zone?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["A reservoir can retain conservation water alongside available flood storage."],
		editorSummary: "Available storage gives the reservoir room to take in runoff temporarily.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Is the report describing allocated flood space or how much of it is occupied?",
		uncertainty: "How much space remains available depends on the starting level and current inflows.",
		sources: [
			reference("Reservoir Operations: The Basics", "U.S. Army Corps of Engineers", "https://www.hec.usace.army.mil/confluence/ResSimDocs/rsum/reservoir-operations/reservoir-operations-the-basics", "Describes seasonal target elevations and the purposes of different reservoir zones."),
			reference("Risk Assessment for Flood Risk Management and Coastal Storm Risk Management Studies", "U.S. Army Corps of Engineers", "https://publibrary.sec.usace.army.mil/api/download?filename=EM+1110-2-1619_Risk+Assessment+for+Flood+Risk+Management_20250915+-+Final.pdf&id=74790e78-c9ed-4734-ae11-6c2ebc5b1266&preview=true#page=95", "Describes maintaining room to store runoff and releasing it over a longer period.")
		]
	}),
	reservoirEntry({
		slug: "can-reservoir-storage-rise-while-water-is-being-released",
		title: "Can reservoir storage rise while water is being released?",
		bottomLine: "Yes. Storage rises whenever more water enters than leaves over the same period. For example, a reservoir receiving 100 acre-feet and losing 60 acre-feet over a day gains 40 acre-feet. The accounting can also include rainfall, evaporation, and pumping when relevant.",
		stableCore: ["An outlet can be flowing while the reservoir gains water.", "Net inflow over a common time interval determines storage change."],
		openQuestions: ["Do the volumes cover the same interval?", "Which inflows and losses does the water balance include?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["Net inflow over a common time interval determines storage change."],
		editorSummary: "An outlet can be flowing while the reservoir gains water.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Do the volumes cover the same interval?",
		uncertainty: "Observed changes can differ from a simple example when other flows matter.",
		sources: [
			reference("Reservoir Operations: The Rules", "U.S. Army Corps of Engineers", "https://www.hec.usace.army.mil/confluence/cwmsdocs/rsum/reservoir-operations/reservoir-operations-the-rules-58631745.html", "Shows how inflow, outflow, and change in storage are linked by conservation of mass."),
			reference("Scientific Investigations Report 2019–5137: Reservoir Inflow Calculations", "U.S. Geological Survey", "https://pubs.usgs.gov/sir/2019/5137/sir20195137_v1.1.pdf#page=23", "Documents a daily water-balance method for estimating inflow and explains changes in the influence of releases downstream.")
		]
	}),
	reservoirEntry({
		slug: "can-a-reservoir-lower-a-flood-peak-without-reducing-total-runoff-volume",
		title: "Can a reservoir lower a flood peak without reducing total runoff volume?",
		bottomLine: "Yes. If it temporarily stores part of the inflow and releases it later, the same total volume can pass downstream over a longer time. The peak is the highest flow rate, while the total volume counts all the water that passed. Compare totals over the full inflow and release period.",
		stableCore: ["Spreading out a release can reduce its maximum flow rate.", "Peak flow rate and total runoff volume are separate quantities."],
		openQuestions: ["Does the comparison include the falling flow after the peak?", "Was storage back to its starting level by the end of the interval?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["Peak flow rate and total runoff volume are separate quantities."],
		editorSummary: "Spreading out a release can reduce its maximum flow rate.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Does the comparison include the falling flow after the peak?",
		uncertainty: "Equal volumes describe a simplified water balance without net losses or lingering storage.",
		sources: [
			reference("Reservoir Modeling", "U.S. Army Corps of Engineers", "https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/reservoir-modeling", "Illustrates how storage can alter the timing and peak of outflow."),
			reference("Risk Assessment for Flood Risk Management and Coastal Storm Risk Management Studies", "U.S. Army Corps of Engineers", "https://publibrary.sec.usace.army.mil/api/download?filename=EM+1110-2-1619_Risk+Assessment+for+Flood+Risk+Management_20250915+-+Final.pdf&id=74790e78-c9ed-4734-ae11-6c2ebc5b1266&preview=true#page=95", "Describes maintaining room to store runoff and releasing it over a longer period.")
		]
	}),
	reservoirEntry({
		slug: "is-flow-at-a-downstream-river-gauge-the-same-as-the-dam-release",
		title: "Is flow at a downstream river gauge the same as the dam release?",
		bottomLine: "Not necessarily. Water takes time to reach the gauge. Tributaries and local runoff can add flow on the way, and diversions can remove some. A release record and a downstream gauge can describe different flows even when they use the same units and timestamp.",
		stableCore: ["A release is measured or estimated at the reservoir outlet.", "Downstream flow reflects what happens along the river between the outlet and the gauge."],
		openQuestions: ["How far apart are the gauge and the outlet?", "Are there tributaries or diversions between them?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["Downstream flow reflects what happens along the river between the outlet and the gauge."],
		editorSummary: "A release is measured or estimated at the reservoir outlet.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "How far apart are the gauge and the outlet?",
		uncertainty: "The importance of local inflows and travel time varies by site and event.",
		sources: [
			reference("Scientific Investigations Report 2019–5137: Reservoir Inflow Calculations", "U.S. Geological Survey", "https://pubs.usgs.gov/sir/2019/5137/sir20195137_v1.1.pdf#page=23", "Documents a daily water-balance method for estimating inflow and explains changes in the influence of releases downstream."),
			reference("Management of Water Control Systems: Reservoir Systems", "U.S. Army Corps of Engineers", "https://www.publications.usace.army.mil/Portals/76/Publications/EngineerManuals/EM_1110-2-3600.pdf#page=19", "Discusses timing and intervening drainage when relating reservoir releases to downstream river flow.")
		]
	}),
	reservoirEntry({
		slug: "are-cubic-feet-per-second-and-acre-feet-interchangeable-in-water-reports",
		title: "Are cubic feet per second and acre-feet interchangeable in water reports?",
		bottomLine: "No. Cubic feet per second measures how fast water passes a point. Acre-feet measures a total volume. A steady flow of one cubic foot per second for a full day passes 86,400 cubic feet, or about 1.98 acre-feet. Without the duration, the rate alone does not give a volume.",
		stableCore: ["Discharge is a rate; stored or delivered water is a volume.", "To convert a rate into a volume, account for time and changing flow."],
		openQuestions: ["Is the reported flow an instantaneous reading or an average?", "Does the averaging interval match the volume being compared?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["To convert a rate into a volume, account for time and changing flow."],
		editorSummary: "Discharge is a rate; stored or delivered water is a volume.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Is the reported flow an instantaneous reading or an average?",
		uncertainty: "An instantaneous reading cannot represent a full day if flow changes.",
		sources: [
			reference("Water Data Report: Definition of Terms", "U.S. Geological Survey", "https://pubs.usgs.gov/wdr/wdr-sc-04/wy04/Intro.html", "Defines discharge in cubic feet per second and the associated volume over one day."),
			reference("Water and Power Glossary", "Bureau of Reclamation", "https://www.usbr.gov/library/glossary/", "Defines storage allocations, pool elevations, and standard water-volume units.")
		]
	}),
	reservoirEntry({
		slug: "what-is-bank-storage-around-a-reservoir",
		title: "What is bank storage around a reservoir?",
		bottomLine: "It is water held temporarily in permeable material beside the reservoir. As the water level rises, some water can move into the banks; when the level falls, some can return. A report can track bank storage separately from water held in the open reservoir.",
		stableCore: ["Stored water can move between the reservoir and nearby sediments or rock.", "Water in the banks can return after the surface level falls."],
		openQuestions: ["Does the reporting system list bank storage separately?", "Do local materials and water levels allow appreciable exchange?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["Water in the banks can return after the surface level falls."],
		editorSummary: "Stored water can move between the reservoir and nearby sediments or rock.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Does the reporting system list bank storage separately?",
		uncertainty: "Its amount and timing depend on the geology and recent changes in water level.",
		sources: [
			reference("Bank Storage near Reservoirs", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/circ1139/htdocs/boxq.htm", "Documents temporary water storage in material adjacent to a reservoir and return flow as the level declines."),
			reference("Colorado River Reservoir Monthly Summaries", "Bureau of Reclamation", "https://www.usbr.gov/uc/water/rsvrs/ops/monthly_summaries/index.html", "Reports live storage, bank storage, measured operating quantities, and distinct inflow series.")
		]
	}),
	reservoirEntry({
		slug: "can-reservoir-inflow-be-estimated-without-a-gauge-on-every-tributary",
		title: "Can reservoir inflow be estimated without a gauge on every tributary?",
		bottomLine: "Yes. A water balance can work backward from the change in reservoir storage and terms such as releases, pumping, and evaporation. The result is an estimate of incoming water, not an independent reading at every inlet. Errors in the measured or estimated terms affect the result.",
		stableCore: ["A water balance can infer inflow from observed storage change and other flows.", "Inferred inflow inherits uncertainty from the inputs used to calculate it."],
		openQuestions: ["Does the series use gauges, a water balance, or both?", "How was change in storage derived from water level?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["Inferred inflow inherits uncertainty from the inputs used to calculate it."],
		editorSummary: "A water balance can infer inflow from observed storage change and other flows.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Does the series use gauges, a water balance, or both?",
		uncertainty: "Rapid changes or uncertain storage and release measurements can affect inferred inflow.",
		sources: [
			reference("Scientific Investigations Report 2019–5137: Reservoir Inflow Calculations", "U.S. Geological Survey", "https://pubs.usgs.gov/sir/2019/5137/sir20195137_v1.1.pdf#page=23", "Documents a daily water-balance method for estimating inflow and explains changes in the influence of releases downstream."),
			reference("Reservoir Operations: The Rules", "U.S. Army Corps of Engineers", "https://www.hec.usace.army.mil/confluence/cwmsdocs/rsum/reservoir-operations/reservoir-operations-the-rules-58631745.html", "Shows how inflow, outflow, and change in storage are linked by conservation of mass.")
		]
	}),
	reservoirEntry({
		slug: "can-you-average-two-reservoir-fill-percentages-to-get-the-system-total",
		title: "Can you average two reservoir fill percentages to get the system total?",
		bottomLine: "An ordinary average can mislead when reference capacities differ. Suppose a small reservoir holds 10 of its 10 acre-feet and a larger one holds 0 of its 90. Their two percentages average to 50%, but together the reservoirs are only 10% full. Add the volumes and capacities before calculating the system ratio.",
		stableCore: ["System storage sums volumes across included reservoirs.", "A system percentage weights reservoirs by their reference capacities."],
		openQuestions: ["Are the same kinds of storage used for both reservoirs?", "Do the numerator and denominator include the same reservoirs?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["A system percentage weights reservoirs by their reference capacities."],
		editorSummary: "System storage sums volumes across included reservoirs.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Are the same kinds of storage used for both reservoirs?",
		uncertainty: "Results differ if the reporting series covers different reservoirs or capacity definitions.",
		sources: [
			reference("2026 Annual Operating Plan for Colorado River Reservoirs", "Bureau of Reclamation", "https://www.usbr.gov/lc/region/g4000/aop/AOP26.pdf#page=16", "Reports live storage, storage capacity, and water elevation as distinct quantities."),
			reference("Reservoir Conditions", "Bureau of Reclamation", "https://data.usbr.gov/visualizations/reservoir-conditions/", "Explains summing the daily storage of individual reservoirs to report system conditions.")
		]
	}),
	reservoirEntry({
		slug: "what-does-carryover-water-mean-in-reservoir-accounts",
		title: "What does carryover water mean in reservoir accounts?",
		bottomLine: "It is water kept for use in a later year. In California's State Water Project, some allocated but undelivered water can be carried into the following year if storage space is available. That can supplement a future allocation, but the amount available depends on the project's rules and storage conditions.",
		stableCore: ["Carryover can preserve a portion of an unused allocation for a later period.", "Reservoir capacity and accounting rules limit what can be carried over."],
		openQuestions: ["What kind of carryover does the project's report describe?", "What conditions govern storage and later use?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["Reservoir capacity and accounting rules limit what can be carried over."],
		editorSummary: "Carryover can preserve a portion of an unused allocation for a later period.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "What kind of carryover does the project's report describe?",
		uncertainty: "Definitions and rights to later delivery vary across projects.",
		sources: [
			reference("Long-Term Operations of the State Water Project: Project Description", "California Department of Water Resources", "https://water.ca.gov/-/media/DWR-Website/Web-Pages/Programs/State-Water-Project/Endangered-Species-Protection/2024-FEIR-Long-Term-Ops/Chapters/02_FEIR_Project-Description_508.pdf#page=13", "Explains how some allocated water can remain in storage for the next year if space is available."),
			reference("State Water Project Water Supply Contract Amendments for Water Management", "California Department of Water Resources", "https://water.ca.gov/-/media/DWR-Website/Web-Pages/Programs/State-Water-Project/Management/Water-Supply-Contract-Extension/Files/SWPWater-Supply-Contract-AmendmentsPRDEIRFeb2020.pdf#page=69", "Describes how storage availability and allocation rules shape carryover.")
		]
	}),
	reservoirEntry({
		slug: "is-unregulated-inflow-the-same-as-water-observed-entering-a-reservoir",
		title: "Is unregulated inflow the same as water observed entering a reservoir?",
		bottomLine: "No. In Colorado River reporting, unregulated inflow adjusts flow to remove the effects of certain upstream reservoir operations. It is useful for comparing runoff across years, but is distinct from observed inflow and from a fully naturalized estimate that also removes other human effects.",
		stableCore: ["The unregulated series is adjusted for upstream reservoir operations.", "Other human effects can remain in that series."],
		openQuestions: ["Which upstream effects did the publisher remove?", "Is the intended comparison with observed delivery or with runoff conditions?"],
		whatWouldChangeMinds: ["Compare the data definitions and measurements from the relevant reservoir report."],
		misconceptions: ["Other human effects can remain in that series."],
		editorSummary: "The unregulated series is adjusted for upstream reservoir operations.",
		population: "Managed U.S. reservoirs and water reports covered by the cited agency material.",
		scope: "Which upstream effects did the publisher remove?",
		uncertainty: "The precise adjustment depends on the agency and the series.",
		sources: [
			reference("Colorado River General Modeling Information", "Bureau of Reclamation", "https://www.usbr.gov/lc/region/g4000/riverops/model-info.html", "Defines the reservoir-operation adjustments used in the Colorado River unregulated inflow series."),
			reference("Colorado River Basin Climate and Hydrology: State of the Science", "Western Water Assessment", "https://wwa.colorado.edu/sites/default/files/2021-06/ColoRiver_StateOfScience_WWA_2020_FullReport_low-res.pdf#page=209", "Distinguishes observed, unregulated, and fully naturalized flows.")
		]
	})
];
