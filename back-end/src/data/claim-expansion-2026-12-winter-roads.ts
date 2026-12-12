import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:04:21.000Z";
const topicSlug = "public-policy-and-safety";

export const winterRoadClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-can-bridges-ice-over-before-the-roads-next-to-them",
		title: "Why can bridges ice over before the roads next to them?",
		bottomLine: "A bridge deck is exposed to the air on both sides, while a road at ground level can receive heat from the ground below. The deck can cool enough for water to freeze while nearby pavement is still clear.",
		stableCore: [
			"Water still has to be present. It can come from precipitation or condensation, and frost can form when water vapor deposits as ice.",
			"A bridge frost model tracks changing conditions above and below the deck. The timing depends on the deck, the weather and the moisture available, so there is no fixed delay between bridge icing and road icing."
		],
		openQuestions: [
			"How much do local shelter and bridge materials affect the difference?",
			"How well can a sensor on the approach road identify ice on the bridge itself?"
		],
		whatWouldChangeMinds: ["Paired measurements of nearby pavement and bridge decks through different weather events, recording when ice first appears."],
		misconceptions: ["Air temperature alone does not establish whether a road surface is above freezing."],
		editorSummary: "An exposed deck can reach freezing conditions even when the road next to it has not.",
		population: "Elevated bridge decks and nearby ground-supported roads during cold, moist conditions.",
		scope: "Explain differences in surface cooling and the conditions necessary for ice or frost to form.",
		excludedEvidence: ["Exclude cases in which the bridge and approach received different treatments when comparing their untreated cooling."],
		uncertainty: "Wind, shade, moisture and deck construction can all change surface temperature and icing time.",
		searchDatabases: [
			"Transportation agency and publisher records",
			"Crossref citation and update records",
			"Consensus.app targeted paper search"
		],
		sources: [
			researchSource(
				"Social Media: Cold and Winter Hazards",
				"National Weather Service",
				undefined,
				"https://www.weather.gov/wrn/winter-sm",
				"",
				"The bridge guidance explains that cold air can reach both the top and bottom of a bridge.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Bridge Frost Prediction by Heat and Mass Transfer Methods",
				"Journal of Applied Meteorology and Climatology",
				2006,
				"https://doi.org/10.1175/jam2356.1",
				"10.1175/jam2356.1",
				"The model represents changing conditions at both surfaces of the deck and simulates frost deposition and disappearance.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-brine-reduce-the-amount-of-salt-used-on-winter-roads",
		title: "Can brine reduce the amount of salt used on winter roads?",
		bottomLine: "Yes, on some routes and in some storms. Brine distributes dissolved salt across the pavement. Used as part of a winter maintenance program, it can help prevent snow or ice from bonding to the road and reduce the total mass of salt used.",
		stableCore: [
			"A Wisconsin comparison across 70 storms found that routes using mostly brine used 34% less salt overall and reached bare or wet pavement about five hours sooner than comparison routes that used solid salt.",
			"The routes differed in how crews treated them, so the study compares two maintenance approaches. It does not isolate what happens if a crew simply swaps liquid for granular salt and changes nothing else."
		],
		openQuestions: [
			"Does the reduction hold during heavy precipitation that can wash off or dilute the brine?",
			"How much of the difference is due to when crews apply the treatment rather than the form of the salt?"
		],
		whatWouldChangeMinds: ["Comparisons under similar weather, plowing schedules and pavement conditions that record salt mass and road clearance."],
		misconceptions: ["Brine contains salt. It can lower the amount applied without eliminating chloride in runoff."],
		editorSummary: "Compare the amount of salt delivered, not the volume of liquid sprayed.",
		population: "Public road crews treating routes during frost and winter storms.",
		scope: "Compare total salt mass and time to bare or wet pavement under salt brine and solid-salt programs.",
		excludedEvidence: ["Exclude comparisons reporting gallons of liquid and pounds of solid without converting both to salt mass."],
		uncertainty: "Weather, traffic, equipment and plowing all affect how the findings apply to other places.",
		searchDatabases: [
			"Transportation agency and publisher records",
			"Crossref citation and update records",
			"Consensus.app targeted paper search"
		],
		sources: [
			researchSource(
				"Manual of Practice for An Effective Anti-Icing Program",
				"Federal Highway Administration",
				1996,
				"https://www.fhwa.dot.gov/publications/research/safety/95202/003.cfm",
				"",
				"The manual uses field experience to describe anti-icing treatments that aim to prevent a pavement bond before it forms.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Environmental, Economic, and Operational Impacts of Roadway Winter Maintenance: Salt Brine Field Evaluation",
				"Journal of Cold Regions Engineering",
				2021,
				"https://doi.org/10.1061/%28ASCE%29CR.1943-5495.0000259",
				"10.1061/(asce)cr.1943-5495.0000259",
				"Paired routes in four Wisconsin counties compared mostly liquid treatment against solid salt. The outcomes included salt mass and time to reach bare or wet pavement.",
				"context",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-road-refreeze-after-it-has-been-salted",
		title: "Why can a road refreeze after it has been salted?",
		bottomLine: "Salt lowers the temperature at which water freezes, but it does not keep treated pavement ice-free at every temperature. When rain or melting snow dilutes the remaining salt solution, it can freeze again. A drop in pavement temperature can do the same.",
		stableCore: [
			"The freezing point depends on the amount of salt dissolved in the water. For common road salt mixed with water, the lowest freezing temperature is about minus 21 degrees Celsius (minus 6 degrees Fahrenheit), at a particular concentration.",
			"That temperature is a limit for a laboratory mixture, not a promise of useful road treatment at that temperature. Real roads have uneven coverage, changing concentrations and limited time for salt to dissolve and melt ice."
		],
		openQuestions: [
			"How quickly does the concentration on the pavement change during rain or wet snow?",
			"Where are shaded sections cold enough to refreeze before a nearby pavement sensor shows a problem?"
		],
		whatWouldChangeMinds: ["Direct measurements of pavement temperature and brine concentration through a storm and the following hours."],
		misconceptions: ["Treated pavement can still ice over even if no new salt has washed completely off it."],
		editorSummary: "Refreezing depends on how cold the pavement is and how diluted the remaining salt solution has become.",
		population: "Pavement treated with sodium chloride during cold or changing weather.",
		scope: "Explain how dilution and pavement temperature affect refreezing, without prescribing treatment rates.",
		excludedEvidence: ["Exclude other salts and commercial mixtures when quoting the sodium chloride and water limit."],
		uncertainty: "A weather forecast does not measure the salt concentration or surface temperature on a particular part of a road.",
		searchDatabases: [
			"Transportation agency and publisher records",
			"Crossref citation and update records"
		],
		sources: [
			researchSource(
				"Manual of Practice for An Effective Anti-Icing Program",
				"Federal Highway Administration",
				1996,
				"https://www.fhwa.dot.gov/publications/research/safety/95202/005.cfm",
				"",
				"Appendix A describes how the freezing point of sodium chloride brine changes with concentration, including the lowest point on the freezing curve.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Maintenance Manual, Chapter 2: Clear Roads",
				"Minnesota Department of Transportation",
				2023,
				"https://www.dot.mn.gov/maintenance/pdf/manual/CHAPTER%202%2011-15-23.pdf",
				"",
				"The manual distinguishes preventing a pavement bond from treating ice that is already present and discusses selecting treatments for actual pavement conditions.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-winter-tires-shorten-braking-distance-on-snow",
		title: "Do winter tires shorten braking distance on snow?",
		bottomLine: "Often, yes. On packed snow, dedicated winter tires generally stopped sooner than the all-season tires in controlled tests. The difference depends on the tire models and the snow, and a ranking on snow need not hold on wet pavement.",
		stableCore: [
			"The Swedish National Road and Transport Research Institute tested 14 all-season designs across snow, ice and bare asphalt. On packed snow the all-season group generally needed more distance than the tested non-studded winter tires, although some all-season designs came close to some winter designs.",
			"Transport Canada compared braking with winter and all-season tires on otherwise identical vehicles in a demonstration. A controlled stop measures the effect of tire and surface conditions in the test, rather than the probability of a crash in traffic."
		],
		openQuestions: [
			"How does the difference change when both sets of tires have substantial tread wear?",
			"How well does a packed-snow result transfer to fresh snow and slush?"
		],
		whatWouldChangeMinds: ["Comparable independent tests spanning more tire models, weather and tread wear, with ice, snow and bare pavement reported separately."],
		misconceptions: ["Braking distance after applying the brakes excludes the distance covered before the driver reacts."],
		editorSummary: "The snow-braking advantage is a pattern across tested groups, not a guarantee for every pair of tire models.",
		population: "Passenger vehicles tested on snow with winter and all-season tires.",
		scope: "Compare braking distance on snow separately from ice, bare pavement and crash risk.",
		excludedEvidence: ["Exclude performance on bare pavement as the basis for a claim about braking on snow."],
		uncertainty: "Model, tread depth, temperature and snow surface can change both stopping distances and rankings.",
		searchDatabases: [
			"Transportation agency and publisher records",
			"Crossref citation and update records"
		],
		sources: [
			researchSource(
				"Test av åretruntdäck: väggrepp på is och snö samt barmark",
				"Swedish National Road and Transport Research Institute",
				2023,
				"https://vti.diva-portal.org/smash/get/diva2%3A1806748/FULLTEXT01.pdf#page=10",
				"",
				"VTI report 1183 compares all-season and reference tires on packed snow, ice, and dry and wet asphalt. The snow results varied across models.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Using winter tires",
				"Transport Canada",
				2025,
				"https://tc.canada.ca/en/road-transportation/stay-safe-when-driving/winter-driving/using-winter-tires",
				"",
				"The agency describes its braking demonstration using otherwise identical vehicles and different tire types. The webpage was updated in 2025.",
				"technical_reference",
				"supports",
				checkedAt
			)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-studded-winter-tires-grip-better-on-ice-than-studless-tires",
		title: "Do studded winter tires grip better on ice than studless tires?",
		bottomLine: "They can, especially on smooth ice near freezing. The advantage varies with the kind of ice, the tire and the condition of the studs. A benefit on smooth ice does not show that studded tires work better across all winter surfaces.",
		stableCore: [
			"A Washington State review found traction benefits for new studded tires on some ice surfaces, especially near freezing. It also found narrower advantages over improved studless designs and possible tradeoffs on bare pavement.",
			"A Finnish analysis of fatal crashes did not find a clear overall difference by winter tire type. It found an advantage for studs on bare ice in a later part of its study period. That comparison was observational, and the drivers and vehicles differed by tire choice."
		],
		openQuestions: [
			"How large is the difference between current tire models on rough ice and on smooth ice near freezing?",
			"How quickly does any extra ice grip change as studs wear?"
		],
		whatWouldChangeMinds: ["Independent traction tests comparing modern tires at similar levels of wear, plus crash analyses that better account for roads, vehicles and drivers."],
		misconceptions: ["Extra grip on one kind of ice is not the same as a measured reduction in fatal crashes over a whole winter."],
		editorSummary: "Studs can help on smooth ice without being the better choice on every winter surface.",
		population: "Passenger vehicles using studded or studless winter tires.",
		scope: "Compare grip on specific ice surfaces and keep it separate from all-winter crash outcomes.",
		excludedEvidence: ["Exclude results for summer tires as evidence of the added benefit of studs over studless winter tires."],
		uncertainty: "The traction synthesis is older and the Finnish crash estimates may reflect unmeasured differences in road exposure and drivers.",
		searchDatabases: [
			"Transportation agency and publisher records",
			"Crossref citation and update records",
			"Consensus.app targeted paper search"
		],
		sources: [
			researchSource(
				"An Overview of Studded and Studless Tire Traction and Safety",
				"Washington State Department of Transportation",
				2002,
				"https://www.wsdot.wa.gov/research/reports/fullreports/551.1.pdf",
				"",
				"The review compares test conditions, including ice temperature and roughness, and identifies limits on generalizing traction results.",
				"technical_reference",
				"supports",
				checkedAt
			),
			researchSource(
				"Studded and unstudded winter tires in fatal road accidents in Finland",
				"Traffic Injury Prevention",
				2017,
				"https://doi.org/10.1080/15389588.2016.1243239",
				"10.1080/15389588.2016.1243239",
				"The analysis included 958 fatal road accidents and found no clear overall difference; an apparent benefit was limited to bare ice in a subset.",
				"context",
				"context",
				checkedAt
			)
		]
	}, checkedAt)
];
