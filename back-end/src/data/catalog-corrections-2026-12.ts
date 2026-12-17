import type { CompleteSeedClaim } from "./claims.js";

type Source = CompleteSeedClaim["sources"][number];

type ReviewField = "title" | "bottomLine" | "editorSummary" | "uncertaintySummary" | "agreementLevel" | "stableCore" | "whatWouldChangeMinds";

export interface CatalogCorrection extends Partial<Pick<CompleteSeedClaim, ReviewField>> {
	sources?: Record<string, Partial<Source> | null>;
	add?: Source[];
}

export const catalogCorrections: Record<string, CatalogCorrection> = {
	"health-and-medicine/does-prep-prevent-hiv-infection-when-taken-as-prescribed": {
		sources: {
			"10.1136/bmjopen-2020-048478": {
				year: 2022,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			}
		}
	},
	"neuroscience-and-psychology/do-probiotics-reliably-treat-depression-or-anxiety": {
		sources: {
			"https://www.nice.org.uk/guidance/ng222/chapter/recommendations": {
				year: 2022,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			}
		}
	},
	"active-debates/is-psilocybin-assisted-therapy-an-established-treatment-for-depression": {
		sources: {
			"https://www.nice.org.uk/guidance/ng222/chapter/recommendations": {
				year: 2022,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			}
		}
	},
	"neuroscience-and-psychology/do-violent-video-games-cause-serious-real-world-violence": {
		sources: {
			"https://www.apa.org/news/press/releases/2015/08/violent-video-games": {
				kind: "context",
				isAnchor: false
			},
			"10.1177/1745691619850104": {
				year: 2019,
				citationCheckedAt: "2026-12-17T23:34:00.000Z",
				kind: "meta_analysis",
				isAnchor: true,
				note: "This reanalysis of published meta-analyses found that estimated effects on aggressive behavior were usually small. It did not establish that games cause violent crime."
			}
		}
	},
	"education-and-learning/does-matching-instruction-to-a-students-learning-style-improve-achievement": {
		sources: {
			"10.1111/j.1539-6053.2009.01038.x": {
				year: 2008,
				citationCheckedAt: "2026-12-17T23:34:00.000Z",
				kind: "context",
				isAnchor: false
			},
			"10.1002/ase.1777": {
				isAnchor: true
			},
			"10.3389/feduc.2020.602451": {
				stance: "context"
			}
		},
		uncertaintySummary: "Many studies were of low quality. A small gain across a group does not tell teachers which students would learn more from a diagram than from a spoken explanation.",
		add: [
			{
				order: 4,
				isAnchor: true,
				appraisal: "not_appraised",
				stance: "debate",
				kind: "meta_analysis",
				publisher: "Frontiers in Psychology",
				title: "Is it really a neuromyth? A meta-analysis of the learning styles matching hypothesis",
				year: 2024,
				doi: "10.3389/fpsyg.2024.1428732",
				pmid: "39055994",
				citationCheckedAt: "2026-12-17T23:34:00.000Z",
				note: "The pooled results favored matching by a small amount. Only about a quarter of the outcome measures showed the pattern predicted for two or more learning styles."
			}
		]
	},
	"astronomy-and-space/is-the-universe-expanding": {
		sources: {
			"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/": {
				kind: "technical_reference"
			},
			"10.1051/0004-6361/201833910": {
				kind: "landmark_study"
			}
		}
	},
	"astronomy-and-space/is-the-hot-big-bang-the-best-supported-broad-model-of-cosmic-history": {
		sources: {
			"https://science.nasa.gov/mission/cobe/science/": {
				kind: "technical_reference"
			},
			"10.1051/0004-6361/201833910": {
				kind: "landmark_study"
			}
		}
	},
	"earth-and-geoscience/can-volcano-monitoring-forecast-elevated-eruption-risk": {
		sources: {
			"https://www.usgs.gov/programs/VHP/vhp-uses-monitoring-data-and-volcanic-history-forecast-eruptions": {
				kind: "technical_reference"
			},
			"https://www.usgs.gov/faqs/how-can-we-tell-when-a-volcano-will-erupt": {
				kind: "technical_reference",
				isAnchor: false
			},
			"10.4401/ag-7655": {
				year: 2019,
				citationCheckedAt: "2026-12-17T23:34:00.000Z",
				kind: "technical_reference"
			}
		}
	},
	"media-misinformation/can-press-releases-and-headlines-turn-association-into-causation": {
		sources: {
			"10.12688/f1000research.52894.2": {
				year: 2022,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			}
		}
	},
	"science-communication/can-unexplained-scientific-jargon-reduce-understanding-and-engagement": {
		sources: {
			"10.1177/0963662519865687": {
				year: 2019,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			}
		}
	},
	"public-policy-and-safety/do-lower-legal-blood-alcohol-limits-reduce-alcohol-related-crashes": {
		sources: {
			"10.1016/j.aap.2004.02.006": {
				year: 2005,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			}
		}
	},
	"cancer-prevention-and-care/does-quitting-smoking-after-a-cancer-diagnosis-improve-survival": {
		sources: {
			"https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/cessation-fact-sheet": {
				year: 2017,
				citationCheckedAt: "2026-12-17T23:34:00.000Z",
				kind: "technical_reference",
				isAnchor: false
			},
			"10.1136/tc-2024-058873": {
				isAnchor: true
			}
		}
	},
	"cardiovascular-metabolic-and-kidney-health/does-home-blood-pressure-monitoring-help-control-hypertension": {
		sources: {
			"https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home": {
				year: 2025,
				citationCheckedAt: "2026-12-17T23:34:00.000Z",
				kind: "technical_reference"
			}
		}
	},
	"exercise-and-sports-science/can-post-exercise-readings-establish-long-term-blood-pressure-control": {
		sources: {
			"https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home": {
				kind: "technical_reference"
			}
		}
	},
	"astronomy-and-space/does-faster-than-light-cosmic-recession-violate-relativity": {
		sources: {
			"10.1071/AS03040": {
				kind: "technical_reference"
			},
			"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/": {
				year: 2024,
				citationCheckedAt: "2026-12-17T23:34:00.000Z",
				kind: "technical_reference"
			},
			"10.1051/0004-6361/201833910": {
				kind: "landmark_study",
				stance: "context"
			}
		}
	},
	"astronomy-and-space/is-the-observable-universe-necessarily-the-entire-universe": {
		sources: {
			"10.1051/0004-6361/201833910": {
				kind: "landmark_study",
				isAnchor: false,
				stance: "context"
			},
			"10.1071/AS03040": {
				kind: "technical_reference",
				isAnchor: true
			},
			"https://science.nasa.gov/universe/overview/": {
				kind: "technical_reference"
			}
		}
	},
	"astronomy-and-space/do-distant-galaxy-images-show-the-galaxies-as-they-are-now": {
		sources: {
			"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/": {
				year: 2024,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			}
		}
	},
	"historical-case-studies/can-a-checksum-repair-a-corrupted-archive-file": {
		whatWouldChangeMinds: [
			"Compare the replacement file's checksum with the one recorded before the damage, using the same algorithm."
		]
	},
	"historical-case-studies/does-preserving-every-byte-guarantee-a-file-will-open-in-the-future": {
		whatWouldChangeMinds: [
			"Open a working copy with the documented software. For a video, check both the picture and the sound."
		]
	},
	"historical-case-studies/does-moving-an-archive-from-tape-to-disk-change-the-file-format": {
		whatWouldChangeMinds: [
			"Compare the file checksums before and after the move. Look for a separate conversion step in the transfer log."
		]
	},
	"historical-case-studies/how-can-an-archive-run-software-from-an-obsolete-computer": {
		whatWouldChangeMinds: [
			"Repeat an action from the original program, such as saving and reopening a game, and compare the results."
		]
	},
	"historical-case-studies/how-do-archives-check-that-a-file-conversion-kept-what-matters": {
		whatWouldChangeMinds: [
			"On a test copy of a converted spreadsheet, change an input and see whether the cells that depend on it recalculate."
		]
	},
	"historical-case-studies/is-there-one-best-file-format-for-all-digital-archives": {
		whatWouldChangeMinds: [
			"Look up the archive's current recommendation for this kind of item. Check whether the format preserves the features you need."
		]
	},
	"historical-case-studies/why-keep-archive-copies-in-different-locations": {
		whatWouldChangeMinds: [
			"Check the date and outcome of the last restore test using only the off-site copy."
		]
	},
	"historical-case-studies/what-does-a-digital-archives-preservation-event-record": {
		whatWouldChangeMinds: [
			"Match the file identifier in the event record to the version you have. Check the time, action and outcome together."
		]
	},
	"historical-case-studies/is-the-image-on-an-archives-website-always-the-preservation-copy": {
		whatWouldChangeMinds: [
			"Compare the pixel dimensions of the download with those listed for the original scan."
		]
	},
	"historical-case-studies/what-does-a-warc-file-hold-in-a-web-archive": {
		whatWouldChangeMinds: [
			"Look for a capture record for each resource you need, such as the image file linked from a page."
		]
	},
	"historical-case-studies/why-can-an-archived-web-page-load-while-its-chart-is-blank": {
		whatWouldChangeMinds: [
			"Check whether the archive captured the chart's data request as well as the page. Try a nearby capture date for comparison."
		]
	},
	"historical-case-studies/can-following-a-link-in-a-web-archive-change-the-capture-date": {
		whatWouldChangeMinds: [
			"Read the date in the archive banner again after following a link. Cite each page with its own capture date."
		]
	},
	"energy-and-infrastructure/what-does-percent-full-mean-in-a-reservoir-report": {
		whatWouldChangeMinds: [
			"Find the capacity named in the table heading. Divide storage in that same zone by its capacity and multiply by 100."
		]
	},
	"energy-and-infrastructure/is-a-reservoirs-minimum-power-pool-the-same-as-its-dead-pool": {
		whatWouldChangeMinds: [
			"Locate the power and gravity outlet limits on the same elevation chart. See whether the reported water level lies between them."
		]
	},
	"energy-and-infrastructure/why-can-a-reservoirs-target-water-level-change-with-the-season": {
		whatWouldChangeMinds: [
			"Read the target for the observation date on the guide curve, then compare it with the actual level on that date."
		]
	},
	"energy-and-infrastructure/does-a-flood-storage-pool-have-to-be-full-to-protect-downstream-areas": {
		whatWouldChangeMinds: [
			"Subtract the occupied part of the flood pool from its allocated volume to find how much room remains."
		]
	},
	"energy-and-infrastructure/can-reservoir-storage-rise-while-water-is-being-released": {
		whatWouldChangeMinds: [
			"Total all gains and losses over one day. Compare the difference with the change between the two storage readings."
		]
	},
	"energy-and-infrastructure/can-a-reservoir-lower-a-flood-peak-without-reducing-total-runoff-volume": {
		whatWouldChangeMinds: [
			"Compare the highest points on the flow graphs, then compare the areas under the curves through the end of the release."
		]
	},
	"energy-and-infrastructure/is-flow-at-a-downstream-river-gauge-the-same-as-the-dam-release": {
		whatWouldChangeMinds: [
			"Allow for travel time from the dam to the gauge and look for streams or diversions along that reach."
		]
	},
	"energy-and-infrastructure/are-cubic-feet-per-second-and-acre-feet-interchangeable-in-water-reports": {
		whatWouldChangeMinds: [
			"Multiply the mean flow in cubic feet per second by the number of seconds in the interval. Divide by 43,560 to get acre-feet."
		]
	},
	"energy-and-infrastructure/what-is-bank-storage-around-a-reservoir": {
		whatWouldChangeMinds: [
			"Look for a separate line for water entering or leaving the banks before adding it to a storage total."
		]
	},
	"energy-and-infrastructure/can-reservoir-inflow-be-estimated-without-a-gauge-on-every-tributary": {
		whatWouldChangeMinds: [
			"Trace the inflow figure back to its source. A calculation that uses the change in storage can inherit errors in the water level readings."
		]
	},
	"energy-and-infrastructure/can-you-average-two-reservoir-fill-percentages-to-get-the-system-total": {
		whatWouldChangeMinds: [
			"Weight each percentage by that reservoir's share of total capacity. In the example, the smaller reservoir gets a weight of one tenth."
		]
	},
	"energy-and-infrastructure/what-does-carryover-water-mean-in-reservoir-accounts": {
		whatWouldChangeMinds: [
			"Match the previous year's closing balance to the amount credited as carryover in the new allocation report."
		]
	},
	"energy-and-infrastructure/is-unregulated-inflow-the-same-as-water-observed-entering-a-reservoir": {
		whatWouldChangeMinds: [
			"Read the adjustment notes for the inflow series. Identify which upstream reservoirs they cover and whether diversions are still reflected."
		]
	},
	"physics-and-chemistry/does-stirring-let-more-sugar-dissolve-in-the-end": {
		whatWouldChangeMinds: [
			"Compare how long each cup takes to reach its final concentration, then compare those concentrations at the same temperature."
		]
	},
	"physics-and-chemistry/can-a-clear-solution-contain-more-dissolved-solid-than-its-equilibrium-limit": {
		whatWouldChangeMinds: [
			"Compare the measured concentration after cooling with the solubility limit at the new temperature. Clarity alone cannot settle the question."
		]
	},
	"physics-and-chemistry/does-heating-water-increase-the-solubility-of-every-solid": {
		whatWouldChangeMinds: [
			"Find the two temperatures on the solubility curve for that solid in water. See whether the line rises, falls or stays level between them."
		]
	},
	"physics-and-chemistry/why-does-sparkling-water-release-bubbles-when-you-open-it": {
		whatWouldChangeMinds: [
			"Compare the carbon dioxide pressure above the drink just before and after opening. Keep temperature differences in mind."
		]
	},
	"physics-and-chemistry/why-is-ice-made-from-seawater-usually-less-salty-than-the-water": {
		whatWouldChangeMinds: [
			"Check whether the salinity result came from a single crystal or a melted piece of sea ice that included trapped brine."
		]
	},
	"physics-and-chemistry/does-molarity-use-the-volume-of-the-water-or-the-final-solution": {
		whatWouldChangeMinds: [
			"Look for the volume marked on the finished solution. Use that value in liters when dividing the number of moles by volume."
		]
	},
	"physics-and-chemistry/can-warming-a-closed-solution-change-molarity-without-changing-molality": {
		whatWouldChangeMinds: [
			"Track liters of solution and kilograms of solvent separately. If only the liters change, only the concentration per liter changes."
		]
	},
	"physics-and-chemistry/does-ten-percent-sugar-by-mass-mean-ten-grams-per-hundred-grams-of-water": {
		whatWouldChangeMinds: [
			"Add up the masses of all the ingredients. For 10 grams of sugar and 100 grams of water, divide 10 by 110 before multiplying by 100."
		]
	},
	"physics-and-chemistry/are-parts-per-million-and-milligrams-per-liter-always-equivalent": {
		whatWouldChangeMinds: [
			"For ppm by mass, multiply the milligrams per kilogram by the liquid's density in kilograms per liter to get milligrams per liter."
		]
	},
	"physics-and-chemistry/does-diluting-sugar-water-remove-any-of-the-sugar": {
		whatWouldChangeMinds: [
			"Multiply the sugar per serving by the number of servings in the whole container, both before and after adding water."
		]
	},
	"physics-and-chemistry/is-a-weak-acid-the-same-thing-as-a-dilute-acid": {
		whatWouldChangeMinds: [
			"Look for the acid's dissociation constant to compare strength and the amount per liter to compare concentration."
		]
	},
	"physics-and-chemistry/do-equal-molal-solutions-of-salt-and-sugar-lower-freezing-by-the-same-amount": {
		whatWouldChangeMinds: [
			"For each mole of starting material, count the particles expected in dilute water. Count separated ions individually."
		]
	},
	"physics-and-chemistry/in-osmosis-does-the-dissolved-sugar-have-to-cross-the-membrane": {
		whatWouldChangeMinds: [
			"Trace water and sugar separately on the diagram. Check whether a change in water volume alone explains the new concentrations."
		]
	},
	"health-and-medicine/is-the-underlying-cause-of-death-the-final-condition-on-a-death-certificate": {
		whatWouldChangeMinds: [
			"Trace the sequence on the certificate from the final event back to the condition that started it. Check which cause the table counts."
		]
	},
	"health-and-medicine/can-one-death-appear-under-two-conditions-in-a-multiple-cause-table": {
		whatWouldChangeMinds: [
			"For two rows from the same population, subtract the number of distinct deaths mentioning either condition from the sum of the rows. The difference is the overlap."
		]
	},
	"health-and-medicine/does-a-count-of-deaths-by-county-always-mean-the-deaths-happened-there": {
		whatWouldChangeMinds: [
			"Find the table's geographic label. For a resident who died away from home, see which county would receive the record."
		]
	},
	"health-and-medicine/why-can-last-months-provisional-death-count-rise-in-a-new-release": {
		whatWouldChangeMinds: [
			"Compare the same month of death across two release dates. Note how much the count changed as more records arrived."
		]
	},
	"health-and-medicine/does-suppressed-mean-zero-in-a-mortality-table": {
		whatWouldChangeMinds: [
			"Read the legend for the cell symbol. Keep withheld values separate from published zeros and rates flagged for low precision."
		]
	},
	"health-and-medicine/can-a-leading-cause-of-death-move-up-even-if-its-own-rate-is-unchanged": {
		whatWouldChangeMinds: [
			"Compare the counts for the causes just above and below it in each year's ranking. Check the rate separately."
		]
	},
	"health-and-medicine/are-period-and-birth-cohort-infant-mortality-rates-based-on-the-same-deaths": {
		whatWouldChangeMinds: [
			"Consider a baby born in December who dies the following January. The birth cohort and the period file assign that death to different years."
		]
	},
	"health-and-medicine/do-infant-and-fetal-mortality-rates-use-the-same-denominator": {
		whatWouldChangeMinds: [
			"Read the formula below the table. If fetal deaths enter the denominator, note which gestational ages qualify."
		]
	},
	"health-and-medicine/do-all-us-pregnancy-related-death-statistics-use-a-42-day-cutoff": {
		whatWouldChangeMinds: [
			"Check how the program treats a pregnancy-related death 60 days after pregnancy ends. That date falls outside 42 days but within one year."
		]
	},
	"health-and-medicine/is-injury-mechanism-the-same-as-intent-in-mortality-data": {
		whatWouldChangeMinds: [
			"Read across the row for a single mechanism, such as falls, to see how deaths are split among the intent categories."
		]
	},
	"health-and-medicine/can-a-change-in-cause-of-death-coding-affect-a-mortality-trend": {
		whatWouldChangeMinds: [
			"Find the comparability ratio for that cause. A ratio near one suggests little net change in the count from recoding the same records."
		]
	},
	"health-and-medicine/does-an-excess-death-estimate-depend-on-the-baseline": {
		whatWouldChangeMinds: [
			"Keep the observed count fixed and recalculate the difference using a second plausible baseline. Report both estimates."
		]
	},
	"health-and-medicine/is-a-causes-share-of-deaths-the-same-as-its-population-death-rate": {
		whatWouldChangeMinds: [
			"Look at the axis label. Does the figure count deaths from this cause per 100,000 residents or per 100 deaths from all causes?"
		]
	},
	"health-and-medicine/do-functional-disability-surveys-count-only-people-with-a-medical-diagnosis": {
		whatWouldChangeMinds: [
			"Read the actual survey item. Could someone answer it by describing difficulty walking without knowing the medical cause?"
		]
	},
	"health-and-medicine/why-can-two-us-surveys-give-different-disability-estimates-with-similar-questions": {
		whatWouldChangeMinds: [
			"Compare the same age range and area first. Then check how each survey reached participants and weighted their responses."
		]
	},
	"health-and-medicine/does-the-acs-ask-every-age-group-all-six-disability-questions": {
		whatWouldChangeMinds: [
			"Look up which questions apply at age five. Mobility enters the survey at that age, while independent living enters at 15."
		]
	},
	"health-and-medicine/can-you-add-disability-type-percentages-to-get-the-any-disability-percent": {
		whatWouldChangeMinds: [
			"Count a person who reports both hearing and mobility difficulties once in the combined total and once in each separate row."
		]
	},
	"health-and-medicine/why-does-changing-the-severity-cutoff-change-a-disability-estimate": {
		whatWouldChangeMinds: [
			"Consider someone who reports 'some difficulty' in just one activity. Would that response count under the published cutoff?"
		]
	},
	"health-and-medicine/do-vision-difficulty-survey-questions-count-everyone-who-wears-glasses": {
		whatWouldChangeMinds: [
			"Try the example of someone who sees clearly with glasses. Check which response fits the question as worded."
		]
	},
	"health-and-medicine/are-disability-survey-answers-always-reported-by-the-person-they-describe": {
		whatWouldChangeMinds: [
			"Look for a field identifying who answered. If available, compare the share of proxy responses across the groups."
		]
	},
	"health-and-medicine/why-do-child-functioning-surveys-use-different-questions-at-different-ages": {
		whatWouldChangeMinds: [
			"Find the activity on both age forms. If one form omits it, a blank tells you nothing about difficulty with that activity."
		]
	},
	"health-and-medicine/is-an-acs-functional-disability-estimate-the-same-as-veterans-service-connected-disability": {
		whatWouldChangeMinds: [
			"Compare the two measures within the same group of veterans. Look for separate counts of those meeting one definition and those meeting both."
		]
	},
	"health-and-medicine/does-the-standard-labor-survey-disability-measure-capture-every-work-limiting-condition": {
		whatWouldChangeMinds: [
			"Find the exact work limitation question in the supplement. Check whether the table also requires a positive answer to a functional question."
		]
	},
	"health-and-medicine/is-a-neighborhood-disability-map-always-a-direct-count-of-residents": {
		whatWouldChangeMinds: [
			"Read the map's methods and the uncertainty interval for the selected tract before comparing its estimate with a neighboring tract."
		]
	},
	"health-and-medicine/can-acs-disability-estimates-before-and-after-2008-be-compared-directly": {
		whatWouldChangeMinds: [
			"Mark the questionnaire change between 2007 and 2008 on the chart. Compare years on the same side of that break."
		]
	},
	"climate-and-environment/is-recent-global-warming-mainly-caused-by-human-activity": {
		bottomLine: "Yes. Human activities account for essentially all global warming over recent decades. Greenhouse gases trap heat. Other human influences, such as particles that reflect sunlight, offset some of that warming. Natural factors still affect individual years and regions.",
		sources: {
			"https://www.ipcc.ch/report/ar6/syr/": {
				isAnchor: true
			}
		}
	},
	"biology-and-evolution/is-evolution-just-a-theory": {
		bottomLine: "No. In science, a theory explains evidence. Evolution explains how populations change over time and how species share ancestors. Scientists test those ideas against changes they observe today and records of the past. Details about particular species can still change as new evidence comes in.",
		sources: {
			"10.17226/11876": {
				isAnchor: true
			}
		}
	},
	"neuroscience-and-psychology/does-regular-cannabis-use-increase-the-risk-of-psychosis-and-schizophrenia-especially-for-adolescents-and-heavy-or-high-thc-users": {
		title: "How is frequent cannabis use linked to psychosis and schizophrenia?"
	},
	"physics-and-chemistry/must-electrons-move-all-the-way-from-an-ac-source-to-a-load-in-each-cycle-to-transfer-energy": {
		title: "Must electrons travel from source to load each cycle to deliver AC power?",
		bottomLine: "No. In a wire carrying a symmetric alternating current (AC), electrons drift back and forth. The electric and magnetic fields transfer energy. In a resistor, voltage and current reverse together. It can receive energy in both halves of the cycle even when the net charge that passes through is zero.",
		whatWouldChangeMinds: [
			"Check the current over a full cycle. If it has a direct-current component, the net charge passing a point need not be zero."
		]
	},
	"physics-and-chemistry/does-adding-energy-as-heat-always-raise-a-substances-temperature": {
		title: "Does adding heat always raise the temperature?",
		bottomLine: "No. When pure ice and water are in balance at a fixed pressure, heat can melt more ice without raising the temperature. This energy is called latent heat. In other situations, energy can also leave the sample or go into work.",
		whatWouldChangeMinds: [
			"Check that both phases are present and the pressure stays fixed. Once the last ice melts, adding more heat can warm the water."
		]
	},
	"nutrition-and-diet/does-it-matter-what-replaces-saturated-fat": {
		sources: {
			"10.1161/CIR.0000000000000510": {
				note: "The advisory favors replacing saturated fats with unsaturated fats, especially polyunsaturated fats. A correction updated one author's affiliation and disclosed research support from Unilever."
			}
		}
	},
	"nutrition-and-diet/is-coconut-oil-a-heart-healthy-replacement-for-unsaturated-vegetable-oils": {
		sources: {
			"10.1161/CIR.0000000000000510": {
				note: "The advisory recommends replacing saturated fats with polyunsaturated fats and advises against coconut oil for heart health. A correction updated one author's affiliation and disclosed research support from Unilever."
			}
		}
	},
	"science-communication/can-prebunking-and-corrections-reduce-misinformation": {
		sources: {
			"10.2196/49255": {
				note: "The review of 42 studies included a controlled study without random assignment. Leaving it out gave similar results. People got better at telling true from false claims, but their overall intent to share false claims did not clearly fall."
			}
		}
	},
	"nutrition-and-diet/are-ultra-processed-foods-linked-to-worse-health-outcomes-and-how-much-is-causation-versus-confounding": {
		sources: {
			"10.1016/j.cmet.2019.05.008": {
				note: "In a crossover trial of 20 adults, participants ate about 508 more calories per day on the ultra-processed diet and gained weight. A correction changed the breakdown by meal, but the daily total stood."
			}
		}
	},
	"education-and-learning/does-formative-assessment-improve-k12-learning": {
		sources: {
			"10.1111/j.1745-3992.2011.00220.x": {
				note: "The corrected analysis found a small average gain. Revising the science results changed their confidence interval. Differences in study design and in what counted as formative assessment limit the estimate."
			}
		}
	},
	"exercise-and-sports-science/are-10000-daily-steps-necessary-for-health-benefits": {
		sources: {
			"10.1093/eurjpc/zwad229": {
				note: "Higher step counts were linked to fewer deaths even well below 10,000 steps a day. The corrected analysis reports 3,867 steps for its all-cause mortality comparison. That value is specific to the analysis, not a minimum needed for benefit."
			}
		}
	},
	"active-debates/can-direct-air-capture-deliver-affordable-large-scale-carbon-removal": {
		sources: {
			"10.1016/j.joule.2018.05.006": {
				note: "The study models the cost of a proposed plant and a later, more mature design. The authors corrected engineering costs in Table 3. The estimates depend on assumptions about commercial operation."
			}
		}
	},
	"aging-and-longevity/are-senolytic-drugs-established-anti-aging-treatments": {
		sources: {
			"10.1016/j.ebiom.2019.08.069": {
				appraisal: "not_appraised",
				note: "In this small early study, the corrected analysis found changes in fat tissue and in a combined measure of blood markers. It did not show the same effect in skin. The study did not test whether people lived longer or had better health."
			}
		}
	},
	"oceans-and-marine-science/is-aquaculture-always-more-sustainable-than-catching-wild-seafood": {
		sources: {
			"10.1038/s41586-021-03308-6": {
				note: "The review compares feed, environmental impacts and farming practices across regions. The corrected disclosures list advisory roles with industry and conservation groups and foundation funding for staff and visiting scholars."
			}
		}
	},
	"health-and-medicine/do-masks-and-respirators-reduce-the-spread-of-respiratory-viruses": {
		sources: {
			"10.1371/journal.pone.0271517": {
				note: "This review of randomized trials found no clear overall effect in the unadjusted analysis. The authors excluded an ineligible study from one analysis. The revised comparison across studies was exploratory, so apparent differences among groups need caution."
			}
		}
	},
	"nutrition-and-diet/does-protein-supplementation-improve-muscle-and-strength-gains-during-resistance-training": {
		sources: {
			"10.1136/bjsports-2017-097608": {
				note: "Across 49 studies, extra protein modestly improved strength and lean mass during resistance training. The estimated plateau near 1.62 g/kg/day is an average, not an individual cutoff. One author disclosed an advisory role with a sports supplement company."
			}
		}
	},
	"public-policy-and-safety/does-secure-firearm-storage-reduce-youth-firearm-injury-and-suicide": {
		sources: {
			"10.1001/jamapediatrics.2019.1078": {
				note: "This U.S. model estimated how youth deaths might change if more households locked their firearms. It did not test how well any particular program changes storage habits. Evidence on those programs is mixed."
			}
		}
	},
	"oceans-and-marine-science/is-an-abrupt-amoc-collapse-this-century-certain": {
		sources: {
			"10.1038/s41467-023-39810-w": {
				note: "This analysis uses indirect measurements to estimate when a major shift could occur. A correction to the calculation moved its estimate by eight years. The result depends on the model and is not a deadline for collapse."
			}
		}
	},
	"substance-use-and-addiction/is-moderate-alcohol-consumption-proven-to-protect-heart-health": {
		sources: {
			"10.1001/jamanetworkopen.2022.3849": {
				note: "People who drank modest amounts also tended to have other habits linked to better health. Accounting for those habits weakened the apparent heart benefit. The study’s genetic analysis also found evidence of risk across intake levels."
			}
		}
	},
	"health-and-medicine/do-medications-for-opioid-use-disorder-reduce-overdose-deaths": {
		sources: {
			"https://www.cdc.gov/mmwr/volumes/73/wr/mm7325a1.htm": {
				isAnchor: false
			},
			"10.1136/bmj.j1550": {
				isAnchor: true
			},
			"10.1001/jamapsychiatry.2021.0976": {
				isAnchor: true
			}
		}
	},
	"biology-and-evolution/have-modern-humans-stopped-evolving": {
		sources: {
			"10.1038/nrg2831": {
				isAnchor: false
			},
			"10.1073/pnas.0906199106": {
				isAnchor: true
			}
		}
	},
	"neuroscience-and-psychology/do-learning-styles-improve-educational-outcomes": {
		sources: {
			"10.1111/j.1539-6053.2009.01038.x": {
				isAnchor: false
			},
			"10.3389/fpsyg.2020.00164": {
				isAnchor: true
			}
		}
	},
	"nutrition-and-diet/do-dietary-supplements-usually-improve-health-in-healthy-adults": {
		sources: {
			"https://ods.od.nih.gov/factsheets/WYNTK-Consumer/": {
				isAnchor: false
			},
			"10.1001/jama.2021.15650": {
				isAnchor: true
			}
		}
	},
	"genetics-and-biotechnology/are-commercial-gmo-foods-unsafe-to-eat": {
		sources: {
			"https://www.who.int/news-room/questions-and-answers/item/food-genetically-modified": {
				isAnchor: false
			},
			"10.17226/23395": {
				kind: "consensus_statement"
			},
			"https://www.efsa.europa.eu/en/topics/genetically-modified-organisms": {
				isAnchor: false
			}
		}
	},
	"consensus-foundations/how-does-scientific-consensus-form": {
		sources: {
			"https://plato.stanford.edu/entries/scientific-progress/": {
				isAnchor: false
			},
			"10.17226/25303": {
				kind: "consensus_statement"
			},
			"10.1016/j.jclinepi.2013.12.002": {
				isAnchor: true
			}
		}
	},
	"bias-incentives/does-preregistration-guarantee-a-study-is-trustworthy": {
		sources: {
			"10.1038/s41562-022-01497-2": {
				isAnchor: false
			},
			"10.1177/25152459231187988": {
				isAnchor: true
			},
			"10.1007/s10869-020-09695-3": {
				isAnchor: true
			}
		}
	},
	"neuroscience-and-psychology/does-bright-light-therapy-help-seasonal-affective-disorder": {
		bottomLine: "Yes. Bright white light can help many people with seasonal depression, especially in winter. Timing, brightness and regular use matter. Eye conditions and the risk of mania in bipolar disorder make safety screening important. Light therapy does not replace diagnosis or other needed care.",
		sources: {
			"https://www.psychiatry.org/patients-families/seasonal-affective-disorder": {
				isAnchor: false
			},
			"https://pubmed.ncbi.nlm.nih.gov/31574513/": {
				isAnchor: true
			}
		},
		add: [
			{
				order: 5,
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "supports",
				kind: "guideline",
				publisher: "Mayo Clinic",
				title: "Seasonal affective disorder treatment: Choosing a light box",
				url: "https://www.mayoclinic.org/diseases-conditions/seasonal-affective-disorder/in-depth/seasonal-affective-disorder-treatment/art-20048298",
				note: "The guidance covers timing and brightness, eye conditions and precautions for people with bipolar disorder."
			}
		]
	},
	"genetics-and-biotechnology/does-tumor-genomic-sequencing-guarantee-an-effective-matched-cancer-therapy": {
		sources: {
			"https://www.cancer.gov/about-cancer/treatment/types/biomarker-testing-cancer-treatment": {
				stance: "supports"
			},
			"10.1016/j.clon.2025.103943": {
				isAnchor: true,
				stance: "supports"
			},
			"10.1093/annonc/mdy263": {
				isAnchor: false
			}
		}
	},
	"genetics-and-biotechnology/do-polygenic-risk-scores-work-equally-well-across-ancestry-groups": {
		sources: {
			"10.1038/s41588-019-0379-x": {
				title: "Clinical use of current polygenic risk scores may exacerbate health disparities",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"genetics-and-biotechnology/can-blood-based-tumor-dna-testing-replace-tissue-biopsy-for-most-cancers": {
		sources: {
			"https://www.iaslc.org/iaslc-news/press-release/iaslc-issues-consensus-updated-report-liquid-biopsies": {
				isAnchor: false
			},
			"10.1016/j.jtho.2021.06.017": {
				title: "Liquid Biopsy for Advanced NSCLC: A Consensus Statement From the International Association for the Study of Lung Cancer",
				pmid: "34246791",
				citationCheckedAt: "2026-12-17T23:06:38.000Z",
				kind: "consensus_statement",
				stance: "supports"
			},
			"10.1200/JCO.2017.76.8671": {
				isAnchor: true,
				stance: "supports"
			}
		}
	},
	"education-and-learning/do-smaller-classes-substantially-improve-student-achievement": {
		sources: {
			"https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/reducing-class-size": {
				stance: "supports"
			},
			"10.4073/csr.2018.10": {
				isAnchor: true,
				stance: "supports"
			}
		}
	},
	"bias-incentives/do-retraction-counts-reveal-how-much-research-misconduct-exists": {
		bottomLine: "No. Studies of retractions count papers that journals withdrew. They miss misconduct that went undetected or did not lead to a retraction. Some papers are withdrawn for honest mistakes. Better detection can also raise the count.",
		sources: {
			"10.1073/pnas.1212247109": {
				pmid: "23027971",
				note: "The researchers examined biomedical and life-science papers indexed as retracted in PubMed on May 3, 2012. Their findings describe those papers, not the share of all published research affected by misconduct."
			},
			"10.1136/jme.2010.040964": {
				pmid: "21486985",
				kind: "landmark_study",
				note: "This analysis examined retractions in MEDLINE from 1988 through 2008, including cases of error and unreported reasons. The sample excludes papers that were never retracted."
			}
		}
	},
	"sleep-and-circadian-health/does-delaying-morning-caffeine-prevent-an-afternoon-crash": {
		bottomLine: "The evidence reviewed here does not show that waiting 90 to 120 minutes after waking prevents an afternoon crash. The studies did not directly compare the same dose at both times. They cannot tell us that having caffeine right away is better, either.",
		sources: {
			"10.1080/15502783.2024.2323919": {
				isAnchor: false
			}
		}
	},
	"health-and-medicine/can-you-add-earplug-and-earmuff-ratings-for-double-hearing-protection": {
		sources: {
			"https://stacks.cdc.gov/view/cdc/226371/cdc_226371_DS1.pdf": {
				isAnchor: false
			}
		}
	},
	"agriculture-and-food-systems/does-reheating-make-improperly-stored-food-safe": {
		sources: {
			"10.3390/foods12040833": {
				isAnchor: false
			}
		}
	},
	"digital-security-and-privacy/does-private-or-incognito-browsing-make-you-anonymous": {
		sources: {
			"https://support.google.com/chrome/answer/95464?hl=en": {
				kind: "technical_reference"
			},
			"https://support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history": {
				kind: "technical_reference",
				isAnchor: true,
				stance: "supports"
			}
		}
	},
	"digital-security-and-privacy/does-https-or-a-padlock-mean-a-website-is-trustworthy": {
		sources: {
			"https://blog.chromium.org/2023/05/an-update-on-lock-icon.html": {
				isAnchor: false
			},
			"https://www.rfc-editor.org/rfc/rfc8446.html": {
				isAnchor: true
			},
			"https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know": {
				isAnchor: true
			}
		}
	},
	"human-origins-and-paleontology/did-upright-walking-evolve-before-large-human-brains": {
		sources: {
			"https://humanorigins.si.edu/human-characteristics/walking-upright": {
				isAnchor: false
			},
			"10.1126/sciadv.aaz4729": {
				isAnchor: true
			}
		}
	},
	"human-origins-and-paleontology/can-radiocarbon-dating-date-million-year-old-fossils": {
		sources: {
			"https://humanorigins.si.edu/evidence/dating": {
				isAnchor: false
			},
			"10.1017/RDC.2020.41": {
				isAnchor: true
			}
		}
	},
	"astronomy-and-space/does-being-in-the-habitable-zone-guarantee-a-habitable-planet": {
		sources: {
			"https://science.nasa.gov/blogs/webb/2024/06/05/reconnaissance-of-potentially-habitable-worlds-with-nasas-webb/": {
				isAnchor: false
			},
			"10.1088/2041-8205/787/2/L29": {
				isAnchor: true
			}
		}
	},
	"astronomy-and-space/does-dark-energy-mean-scientists-have-identified-the-cause-of-cosmic-acceleration": {
		sources: {
			"https://science.nasa.gov/astrophysics/programs/physics-of-the-cosmos/expand-our-knowledge-of-dark-energy/": {
				kind: "technical_reference"
			}
		}
	},
	"climate-and-environment/can-an-indoor-co2-monitor-tell-you-how-well-a-room-is-ventilated": {
		sources: {
			"10.1111/ina.13059": {
				isAnchor: false
			},
			"10.1038/s41370-024-00694-7": {
				isAnchor: true
			}
		}
	},
	"reproductive-and-sexual-health/does-bed-rest-prevent-preterm-birth": {
		sources: {
			"10.1002/14651858.cd003581.pub3": {
				stance: "supports"
			},
			"10.1016/j.ajog.2020.04.031": {
				isAnchor: true,
				stance: "supports"
			}
		}
	},
	"work-and-organizations/does-job-autonomy-improve-employee-wellbeing": {
		sources: {
			"10.1080/1359432x.2021.1972973": {
				kind: "landmark_study"
			},
			"10.1037/0021-9010.92.5.1332": {
				isAnchor: true,
				stance: "supports"
			},
			"10.1111/joop.70087": {
				kind: "landmark_study"
			}
		}
	},
	"work-and-organizations/does-workplace-diversity-training-reduce-discrimination": {
		sources: {
			"10.1073/pnas.1816076116": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			},
			"10.1080/01419870.2025.2478268": {
				kind: "landmark_study"
			}
		}
	},
	"neuroscience-and-psychology/can-an-apology-help-repair-trust": {
		sources: {
			"10.5334/irsp.479": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			},
			"10.3389/fpsyg.2019.00758": {
				kind: "landmark_study"
			}
		}
	},
	"language-and-communication/how-does-age-affect-learning-a-second-language": {
		sources: {
			"10.1016/j.cognition.2018.04.007": {
				stance: "supports"
			},
			"10.18823/asiatefl.2021.18.2.5.451": {
				isAnchor: true,
				stance: "supports"
			}
		}
	},
	"language-and-communication/how-do-dual-language-school-programs-affect-achievement": {
		sources: {
			"10.1177/01614681241244934": {
				isAnchor: false
			},
			"10.3102/0002831216634463": {
				isAnchor: true
			}
		}
	},
	"arts-and-creativity/can-adults-learn-absolute-pitch": {
		sources: {
			"10.3758/s13423-024-02620-2": {
				kind: "landmark_study"
			},
			"10.1371/journal.pone.0223047": {
				isAnchor: true
			}
		}
	},
	"arts-and-creativity/do-art-museum-visits-improve-critical-thinking": {
		sources: {
			"10.1080/19345747.2015.1086915": {
				isAnchor: false
			},
			"10.3102/0013189x13512675": {
				isAnchor: true
			}
		}
	},
	"education-and-learning/does-school-chess-instruction-improve-academic-achievement": {
		sources: {
			"10.1007/s10648-022-09670-9": {
				isAnchor: false
			},
			"10.1016/j.jdeveco.2020.102615": {
				isAnchor: true
			}
		}
	},
	"weather-and-forecasting/do-flood-warnings-reduce-property-damage": {
		sources: {
			"10.1175/bams-d-20-0262.1": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			}
		}
	},
	"digestive-health/do-late-evening-meals-make-nighttime-reflux-worse": {
		sources: {
			"10.1111/j.1572-0241.2007.01348.x": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			},
			"10.14309/ajg.0000000000001538": {
				isAnchor: true
			}
		}
	},
	"digestive-health/does-gut-directed-hypnotherapy-improve-irritable-bowel-syndrome-symptoms": {
		bottomLine: "It may help some adults with IBS, especially with pain. Results for symptoms overall are less clear. Studies used different programs and comparison groups, so they cannot tell us which approach works best for everyone.",
		sources: {
			"10.1111/nmo.70037": {
				isAnchor: true,
				stance: "supports"
			}
		}
	},
	"digestive-health/does-senna-help-chronic-constipation-in-adults": {
		sources: {
			"10.14309/ajg.0000000000000942": {
				kind: "landmark_study"
			},
			"10.14309/ajg.0000000000002227": {
				isAnchor: true
			}
		}
	},
	"arts-and-creativity/does-ai-help-people-write-more-creative-stories": {
		sources: {
			"10.1126/sciadv.adn5290": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			}
		}
	},
	"vision-and-hearing/can-tactile-maps-help-blind-people-learn-an-unfamiliar-layout": {
		sources: {
			"https://www.brailleauthority.org/sites/default/files/tg/Tactile%20Graphics%20Standards%20and%20Guidelines%202022_a11y.pdf#page=333": {
				isAnchor: false
			},
			"10.1038/s41598-022-15858-4": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			},
			"10.1016/j.chb.2017.04.057": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			}
		}
	},
	"arts-and-creativity/do-explanatory-museum-labels-change-how-people-look-at-art": {
		sources: {
			"https://www.getty.edu/education/museum_educators/downloads/aaim_completeguide.pdf#page=4": {
				isAnchor: false
			},
			"10.1371/journal.pone.0284149": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			},
			"10.1007/s41809-026-00203-2": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			}
		}
	},
	"arts-and-creativity/does-gallery-layout-change-which-artworks-visitors-notice": {
		sources: {
			"https://www.sifacilities.si.edu/sites/default/files/Files/Accessibility/accessible-exhibition-design1.pdf#page=7": {
				isAnchor: false
			},
			"10.3389/fpsyg.2020.00350": {
				kind: "landmark_study",
				stance: "supports",
				isAnchor: true
			},
			"10.16910/jemr.13.2.6": {
				kind: "landmark_study"
			}
		}
	},
	"language-and-communication/does-seeing-a-speakers-face-help-you-hear-in-noise": {
		sources: {
			"10.1044/JSLHR-H-13-0076": {
				kind: "landmark_study"
			}
		}
	},
	"oceans-and-marine-science/can-waves-travel-beneath-the-ocean-surface": {
		sources: {
			"10.1146/annurev.fluid.39.050905.110227": {
				isAnchor: false
			},
			"https://science.nasa.gov/earth/earth-observatory/internal-waves-in-the-indian-ocean-44567/": {
				isAnchor: true
			}
		}
	},
	"consensus-foundations/do-overlapping-confidence-intervals-rule-out-a-difference": {
		sources: {
			"10.1198/000313001317097960": {
				kind: "technical_reference"
			},
			"https://www.psychologicalscience.org/observer/understanding-confidence-intervals-cis-and-effect-size-estimation": {
				isAnchor: true
			}
		}
	},
	"nutrition-and-diet/are-seed-oils-uniquely-toxic-or-inflammatory": {
		bottomLine: "No. Studies in adults do not show that seed oils as a group are unusually harmful or consistently raise signs of inflammation. The type of oil, what it replaces and the rest of the diet matter. Long-term studies of individual oils are limited.",
		editorSummary: "Studies of a single nutrient or a blood marker cannot tell us how every oil affects health.",
		add: [
			{
				order: 4,
				isAnchor: true,
				appraisal: "not_appraised",
				stance: "supports",
				title: "Seed Oils, Dietary Linoleic Acid, and Omega-6 Biomarkers in Adult Health: An Umbrella Review of Systematic Reviews and Meta-Analyses",
				publisher: "Nutrients",
				year: 2026,
				doi: "10.3390/nu18223802",
				pmid: "43092919",
				kind: "systematic_review",
				note: "The review separated specific oils from linoleic acid intake and blood or tissue levels. Much of the evidence concerned markers rather than illness, and certainty was generally low."
			}
		]
	},
	"sleep-and-circadian-health/are-sedating-antihistamines-good-regular-treatments-for-chronic-insomnia": {
		bottomLine: "No. Diphenhydramine can make you sleepy, but there is little evidence it helps with ongoing insomnia. Its effect may wear off with repeated use. Next-day drowsiness and other side effects are a particular concern for older adults. Guidelines favor cognitive behavioral therapy for insomnia (CBT-I).",
		add: [
			{
				order: 4,
				isAnchor: true,
				appraisal: "not_appraised",
				stance: "supports",
				title: "Management of Chronic Insomnia Disorder and Obstructive Sleep Apnea: Provider Summary",
				publisher: "U.S. Department of Veterans Affairs and Department of Defense",
				url: "https://healthquality.va.gov/HEALTHQUALITY/guidelines/CD/insomnia/I-OSA-CPG_2025-Provider-Summary_final_20250422.pdf#page=15",
				year: 2025,
				kind: "guideline",
				note: "The guideline advises against using diphenhydramine to treat chronic insomnia. This recommendation concerns ongoing insomnia, not treatment for allergies."
			}
		]
	},
	"reproductive-and-sexual-health/is-menopausal-hormone-therapy-effective-for-hot-flashes-with-risks-that-should-be-individualized": {
		bottomLine: "Yes. Hormones that act throughout the body are the most effective treatment for hot flashes and night sweats. They also slow bone loss during use. Benefits and risks vary with age, time since menopause, symptoms, whether a person has a uterus and how treatment is given. Breast cancer, clot, stroke and heart disease risks matter when choosing a drug and dose.",
		sources: {
			"10.1001/jama.2022.24140": {
				title: "Management of Menopausal Symptoms: A Review",
				pmid: "36749328",
				kind: "context",
				isAnchor: false
			},
			"10.1371/journal.pmed.1003731": {
				pmid: "34339416",
				isAnchor: true,
				note: "In randomized trials, hormone therapy reduced the frequency and severity of hot flashes. Evidence on other outcomes includes observational studies, which cannot establish cause on their own."
			}
		}
	},
	"nutrition-and-diet/are-frozen-fruits-and-vegetables-substantially-less-nutritious-than-fresh-produce": {
		bottomLine: "Usually no. Frozen produce often keeps its nutrients well. Heat used before freezing can lower levels of some vitamins, while fresh produce can lose nutrients in transit or in the fridge. Which has more depends on the food, the nutrient and how it is stored and cooked.",
		add: [
			{
				order: 4,
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "supports",
				title: "Fresh, Frozen or Canned Fruit and Vegetables: All Can Be Healthy Choices",
				publisher: "American Heart Association",
				year: 2025,
				url: "https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/nutrition-basics/fresh-frozen-or-canned-fruits-and-vegetables-all-can-be-healthy-choices/",
				kind: "guideline",
				note: "The guidance includes frozen produce as a nutritious choice. It does not claim that fresh and frozen foods contain identical amounts of every vitamin."
			}
		]
	},
	"sleep-and-circadian-health/does-treating-obstructive-sleep-apnea-reduce-motor-vehicle-crash-risk": {
		bottomLine: "Treatment can lower crash risk. Many studies found fewer crashes after drivers began using continuous positive airway pressure (CPAP) for sleep apnea. One long-term study found no clear change. How sleepy a driver feels, how often they use CPAP and how well it works all matter.",
		editorSummary: "The clearest guidance concerns drivers at high risk because of sleepiness. Starting CPAP alone does not establish that someone can drive safely.",
		uncertaintySummary: "Most studies compared crash rates before and after treatment. They cannot fully separate the effect of CPAP from changes in driving habits or other risks. The size of the benefit for any one driver is uncertain.",
		add: [
			{
				order: 4,
				isAnchor: true,
				appraisal: "not_appraised",
				stance: "supports",
				title: "Sleep apnea, sleepiness, and driving risk in noncommercial drivers: an official American Thoracic Society clinical practice guideline",
				publisher: "American Journal of Respiratory and Critical Care Medicine",
				year: 2013,
				doi: "10.1164/rccm.201304-0726ST",
				pmid: "23725615",
				kind: "guideline",
				note: "The guideline recommends CPAP for high-risk drivers with confirmed obstructive sleep apnea to reduce driving risk. Its scope is noncommercial drivers."
			},
			{
				order: 5,
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "debate",
				title: "Motor vehicle accidents in CPAP-compliant obstructive sleep apnea patients: a long-term observational study",
				publisher: "Sleep and Breathing",
				year: 2020,
				doi: "10.1007/s11325-020-02023-2",
				pmid: "32060778",
				kind: "landmark_study",
				note: "The study found no statistically clear difference in recorded crashes before and after CPAP in 1,030 treated patients or compared with 1,030 matched controls. Crashes were infrequent."
			}
		]
	},
	"oral-and-dental-health/do-xylitol-products-help-prevent-cavities": {
		bottomLine: "It depends on the product. Daily xylitol gum may help children who already have moderate to high levels of tooth decay. Evidence for toothpaste in children is weaker. In adults, a large lozenge trial found no clear benefit, while a smaller gum trial found fewer new cavities. Swallowed xylitol can cause digestive symptoms.",
		add: [
			{
				order: 4,
				isAnchor: true,
				appraisal: "not_appraised",
				stance: "supports",
				title: "The effect of xylitol chewing gums and candies on caries occurrence in children: a systematic review with special reference to caries level at study baseline",
				publisher: "European Archives of Paediatric Dentistry",
				doi: "10.1007/s40368-024-00875-w",
				pmid: "38430364",
				year: 2024,
				kind: "systematic_review",
				note: "The clearest signal for daily gum was in children and adolescents who started with more tooth decay. The result does not apply to every xylitol product."
			}
		]
	},
	"oral-and-dental-health/do-routine-scale-and-polish-cleanings-improve-gum-health-in-regular-dental-attenders": {
		bottomLine: "Regular cleanings remove hardened deposits and can make teeth feel cleaner. But over two to three years they did little to reduce gum inflammation in adults who already saw a dentist regularly and had no severe gum disease. The studies did not test whether people can skip checkups or treatment for gum disease.",
		add: [
			{
				order: 5,
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "supports",
				title: "Benefits of Dental Scaling and Polishing in Adults: A Rapid Review and Evidence Synthesis",
				year: 2025,
				publisher: "JDR Clinical & Translational Research",
				doi: "10.1177/23800844241271684",
				pmid: "39382084",
				kind: "systematic_review",
				note: "The rapid review separates routine care in regular dental attenders from ongoing care after treatment for periodontitis. The two groups have different needs."
			}
		]
	},
	"digestive-health/can-people-with-lactose-intolerance-still-eat-dairy": {
		bottomLine: "Yes, many adults can eat some dairy without symptoms. The amount varies from person to person. Trouble absorbing lactose does not always cause symptoms, and many trials studied poor absorption rather than confirmed intolerance. Other health conditions and nutrition needs also matter.",
		add: [
			{
				order: 4,
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "supports",
				title: "Dietary advice for lactose intolerance (adults)",
				publisher: "University Hospitals of Leicester NHS Trust",
				year: 2026,
				url: "https://yourhealth.leicestershospitals.nhs.uk/library/csi/dietetics/4916-dietary-advice-for-following-a-low-lactose-diet-adults/file",
				kind: "guideline",
				note: "The guidance describes tolerance of small amounts of lactose in adults. This differs from an allergy to milk proteins."
			}
		]
	},
	"digestive-health/does-fiber-improve-hemorrhoid-symptoms": {
		add: [
			{
				order: 3,
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "supports",
				title: "The American Society of Colon and Rectal Surgeons Clinical Practice Guidelines for the Management of Hemorrhoids",
				publisher: "Diseases of the Colon & Rectum",
				year: 2024,
				doi: "10.1097/DCR.0000000000003276",
				pmid: "38294832",
				kind: "guideline",
				note: "The guideline includes fiber and fluids in first-line care. The evidence for fiber is clearer for bleeding and persistent symptoms than for pain or prolapse."
			}
		]
	},
	"health-and-medicine/are-nicotine-e-cigarettes-less-harmful-than-smoking-and-do-they-help-people-quit": {
		sources: {
			"10.1002/14651858.CD010216.pub11": {
				citationStatus: "current",
				statusSources: [
					"Crossref",
					"PubMed",
					"Europe PMC",
					"https://www.cochrane.org/evidence/CD010216_can-electronic-cigarettes-help-people-stop-smoking-and-do-they-have-any-unwanted-effects-when-used"
				]
			},
			"https://www.nhs.uk/better-health/quit-smoking/ready-to-quit-smoking/vaping-to-quit-smoking/": {
				citationStatus: "current",
				statusSources: [
					"https://www.nhs.uk/better-health/quit-smoking/ready-to-quit-smoking/vaping-to-quit-smoking/"
				]
			}
		}
	},
	"health-and-medicine/does-radon-in-homes-cause-lung-cancer": {
		sources: {
			"https://www.who.int/news-room/fact-sheets/detail/radon-and-health": {
				citationStatus: "current",
				statusSources: [
					"https://www.who.int/news-room/fact-sheets/detail/radon-and-health"
				]
			}
		}
	},
	"climate-and-environment/is-nuclear-power-more-dangerous-than-fossil-fuel-energy": {
		sources: {
			"https://www.ipcc.ch/report/ar6/wg3/": {
				isAnchor: true
			},
			"10.1038/s41560-023-01241-8": {
				isAnchor: true
			},
			"https://www.unscear.org/unscear/en/areas-of-work/chernobyl.html": {
				citationStatus: "current",
				statusSources: [
					"https://www.unscear.org/unscear/en/areas-of-work/chernobyl.html"
				]
			}
		}
	},
	"historical-case-studies/did-smoking-cause-lung-cancer": {
		sources: {
			"https://www.govinfo.gov/content/pkg/GPO-SMOKINGANDHEALTH/pdf/GPO-SMOKINGANDHEALTH.pdf": {
				isAnchor: true
			},
			"https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/cessation-fact-sheet": {
				kind: "technical_reference",
				citationStatus: "current",
				statusSources: [
					"https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/cessation-fact-sheet"
				]
			}
		}
	},
	"consensus-foundations/does-scientific-consensus-mean-every-scientist-agrees": {
		sources: {
			"10.1086/718273": {
				year: 2025
			}
		}
	},
	"science-communication/do-corrections-to-misinformation-usually-backfire": {
		sources: {
			"https://consensus.app/papers/factual-corrections-concerns-and-current-evidence-porter-wood/5e0fb506460e5d938d2d571005a8b68f/": {
				doi: "10.1016/j.copsyc.2023.101715",
				isAnchor: false,
				pmid: "37988954"
			},
			"https://consensus.app/papers/why-the-backfire-effect-does-not-explain-the-durability-of-nyhan/3901a7be594c5ea7b056d917880a308f/": {
				doi: "10.1073/pnas.1912440117"
			},
			"https://consensus.app/papers/a-metaanalytic-examination-of-the-continued-influence-of-walter-tukachinsky/84d2ddd6b1475f1ba8161a278ad3204c/": {
				doi: "10.1177/0093650219854600",
				year: 2020,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			},
			"https://consensus.app/papers/the-backfire-effect-after-correcting-misinformation-is-swirethompson-miklaucic/e17092d8d13e5259a8062434bbda6ff9/": {
				doi: "10.1037/xge0001131",
				isAnchor: true,
				pmid: "35130012"
			},
			"https://consensus.app/papers/can-corrections-spread-misinformation-to-new-audiences-ecker-lewandowsky/9fde0ce99b0853728488ba40e408e0e4/": {
				doi: "10.1186/s41235-020-00241-6",
				isAnchor: true
			},
			"https://consensus.app/papers/a-metaanalysis-of-correction-effects-in-sciencerelevant-chan-albarracn/649a3a8b1c955ebdba723f0cee3cc8c4/": {
				doi: "10.1038/s41562-023-01623-8",
				pmid: "37322236",
				note: "The corrected analysis included 245 effect sizes from 75 reports. For science misinformation, the average effect of a correction was small and uncertain (d = 0.11, 95% CI −0.04 to 0.26). That uncertainty does not show that corrections usually backfire."
			}
		}
	},
	"science-communication/does-communicating-uncertainty-destroy-public-trust-in-science": {
		sources: {
			"https://consensus.app/papers/how-communication-of-scientific-uncertainty-affects-schuster-scheu/e9c39ed915db57c780c95165c940e5c0/": {
				doi: "10.1111/risa.70233"
			},
			"https://consensus.app/papers/the-impact-of-uncertainty-communication-on-trust-in-its-dries-schneider/74b8c3f387d1570e83d88b1df9c42612/": {
				doi: "10.1098/rsos.251896"
			},
			"https://consensus.app/papers/a-metaanalysis-synthesizing-the-effects-of-three-guo-liu/866c2359099e5514a7a5077e0d29fca2/": {
				doi: "10.1177/10755470251314129"
			},
			"https://consensus.app/papers/the-effects-of-communicating-uncertainty-on-public-trust-bles-linden/ea014a4798f2566085340c5dc1c14a1b/": {
				doi: "10.1073/pnas.1913678117"
			},
			"https://consensus.app/papers/a-review-of-the-effects-of-uncertainty-in-public-science-gustafson-rice/e1d4bda6eed856b28a95e6e301a90c48/": {
				doi: "10.1177/0963662520942122"
			},
			"https://consensus.app/papers/the-effects-of-communicating-uncertainty-around-kerr-bles/c0a6ccdaa0d25e628349917f3b6a8124/": {
				doi: "10.1098/rsos.230604"
			},
			"https://consensus.app/papers/transparent-communication-of-evidence-does-not-undermine-kerr-schneider/f066900a77f75892b86d1bc84231abf8/": {
				doi: "10.1093/pnasnexus/pgac280"
			}
		}
	},
	"other-questions/do-working-smoke-alarms-reduce-deaths-in-home-fires": {
		sources: {
			"https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/smoke-alarms-in-us-home-fires": {
				isAnchor: false
			},
			"https://consensus.app/papers/the-association-between-smoke-alarm-presence-and-injury-rohde-corcoran/6b1edccb86cc5cfc8bbf5aebdcc40c67/": {
				doi: "10.1016/j.firesaf.2016.01.008",
				isAnchor: true,
				note: "Meta-analysis finding household fire death rates about half as high with working alarms; injury evidence was less clear."
			},
			"https://consensus.app/papers/surveillance-and-prevention-of-residentialfire-injuries-mallonee-istre/f43508b7c4e7591b852f3d2c66381b64/": {
				doi: "10.1056/NEJM199607043350106",
				note: "Oklahoma City field study finding an 80% decline in residential fire-injury rates after smoke-alarm distribution."
			},
			"https://consensus.app/papers/preventing-deaths-and-injuries-from-house-fires-an-outcome-istre-mccoy/bf26b5c575035779aa60875a964db917/": {
				doi: "10.1136/injuryprev-2013-040823",
				note: "Dallas installation-program study finding fewer house-fire deaths and injuries in homes receiving lithium-powered smoke alarms."
			},
			"https://consensus.app/papers/systematic-review-of-controlled-trials-of-interventions-diguiseppi-higgins/85f07aaa32e7562e9b3f9365f5c7ab3d/": {
				doi: "10.1136/adc.82.5.341",
				note: "Intervention review showing education alone had modest effects and giveaway programs need installation and maintenance follow-up."
			}
		}
	},
	"nutrition-and-diet/does-the-dash-eating-plan-lower-blood-pressure": {
		sources: {
			"https://www.nhlbi.nih.gov/health/dash-eating-plan": {
				citationStatus: "current",
				statusSources: [
					"https://www.nhlbi.nih.gov/health/dash-eating-plan"
				]
			}
		}
	},
	"neuroscience-and-psychology/does-single-session-psychological-debriefing-prevent-ptsd-after-trauma": {
		bottomLine: "No. A single session that asks everyone to recount a trauma and their feelings does not prevent PTSD. It may slow recovery for some people. Offering practical help, checking in over time and treating lasting symptoms are different forms of support.",
		sources: {
			"10.1002/14651858.CD000560": {
				pmid: "12076399"
			}
		}
	},
	"crime-and-justice/do-focused-deterrence-strategies-reduce-serious-crime": {
		bottomLine: "Serious crime fell in many places that tried focused deterrence. These programs reach out to groups at high risk of violence and combine clear warnings with services and targeted enforcement. Few studies assigned programs at random, so the size of the effect is less certain. Local trust and how the program runs also matter."
	},
	"sports-nutrition-and-supplements/are-electrolyte-sports-drinks-necessary-for-ordinary-short-workouts": {
		sources: {
			"10.4085/1062-6050-0682.22": {
				year: 2025,
				pmid: "38116803"
			}
		}
	},
	"economics-and-social-policy/does-housing-first-improve-housing-stability-for-people-experiencing-homelessness": {
		sources: {
			"10.1002/cl2.1165": {
				pmid: "37131929"
			}
		}
	},
	"education-and-learning/does-a-flipped-classroom-improve-learning": {
		sources: {
			"10.1016/j.edurev.2020.100314": {
				url: "https://doi.org/10.1016/j.edurev.2020.100314"
			},
			"10.1016/j.edurev.2019.05.003": {
				url: "https://doi.org/10.1016/j.edurev.2019.05.003"
			},
			"10.3102/00346543241261732": {
				url: "https://doi.org/10.3102/00346543241261732"
			}
		}
	},
	"education-and-learning/does-gamification-improve-learning": {
		sources: {
			"10.1007/s10648-019-09498-w": {
				url: "https://doi.org/10.1007/s10648-019-09498-w"
			},
			"10.1007/s11423-020-09807-z": {
				url: "https://doi.org/10.1007/s11423-020-09807-z"
			},
			"10.1007/s11423-023-10337-7": {
				url: "https://doi.org/10.1007/s11423-023-10337-7"
			}
		}
	},
	"vision-and-hearing/does-sleeping-in-contact-lenses-increase-infection-risk": {
		add: [
			{
				order: 4,
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "supports",
				title: "About Contact Lens Types",
				year: 2025,
				publisher: "Centers for Disease Control and Prevention",
				url: "https://www.cdc.gov/contact-lenses/about/about-contact-lens-types.html",
				kind: "guideline",
				note: "Daily wear lenses are for daytime use. Even lenses approved for overnight wear carry an infection risk. The appropriate wear schedule depends on the lens and the eye care provider’s assessment."
			}
		]
	},
	"energy-and-infrastructure/how-much-does-snow-cover-reduce-solar-panel-output": {
		bottomLine: "Snow cut yearly solar output by 1% to 12% at sites in Colorado and Wisconsin. In a single month, losses reached 90%. The yearly loss depends on when snow covers the panels, how long it stays and how much power the panels would otherwise produce."
	},
	"energy-and-infrastructure/why-can-a-navigation-app-put-you-on-a-parallel-road": {
		bottomLine: "An app uses a process called map matching to fit your estimated position to nearby roads. When two roads run close together, small errors or long gaps between readings can make the wrong road look like a better fit."
	},
	"energy-and-infrastructure/does-the-epa-range-label-give-the-distance-for-every-ev-trip": {
		title: "Does the U.S. EPA range label give the distance for every EV trip?"
	},
	"historical-case-studies/can-the-chemistry-of-volcanic-ash-link-different-dig-sites": {
		bottomLine: "Yes. Glass fragments from an eruption can have a distinctive mix of elements. If the chemistry and other clues match, two ash layers may mark the same eruption. Using ash layers to link the timelines of different sites is called tephrochronology."
	},
	"historical-case-studies/does-a-matching-checksum-prove-who-created-a-file": {
		whatWouldChangeMinds: [
			"A dated record of the file’s creation and a documented chain of custody could help tie it to a creator. A matching checksum alone cannot establish authorship."
		]
	},
	"health-and-medicine/how-big-is-the-myocarditis-risk-after-mrna-covid-19-vaccination": {
		bottomLine: "Myocarditis is rare. Risk has been higher in teenage boys and young men, especially after the second dose in early programs. For the 2023–24 mRNA vaccines, the FDA estimated about 27 cases of myocarditis or pericarditis combined per million doses in males aged 12 to 24, in the first seven days. That figure includes both conditions and does not measure excess cases caused by vaccination.",
		uncertaintySummary: "Rates vary with age, dose and vaccine formulation. Many patients feel better before heart scans return to normal. Researchers are still studying what those changes mean over time.",
		sources: {
			"https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/fda-approves-required-updated-warning-labeling-mrna-covid-19-vaccines-regarding-myocarditis-and": {
				isAnchor: true,
				note: "FDA estimates for days 1 through 7 combine myocarditis and pericarditis. The follow-up scans discussed in the same notice concern people who received earlier formulations."
			}
		}
	},
	"health-and-medicine/does-fluoride-in-community-drinking-water-prevent-tooth-decay-and-is-it-safe": {
		bottomLine: "Fluoridating water may prevent a small amount of tooth decay in children beyond the benefit of fluoride toothpaste. Modern studies leave the size of that extra benefit uncertain. The studies of tooth decay do not answer questions about safety at different exposure levels.",
		sources: {
			"10.1001/jamapediatrics.2024.5542": {
				pmid: "39761023",
				pmcid: "PMC11877182",
				citationStatus: "current",
				citationCheckedAt: "2026-12-17T04:37:11.000Z",
				statusSources: [
					"https://jamanetwork.com/journals/jamapediatrics/fullarticle/2828425",
					"https://api.crossref.org/works?filter=updates%3A10.1001%2Fjamapediatrics.2024.5542&rows=10"
				]
			}
		}
	},
	"nutrition-and-diet/can-dietary-supplements-legally-claim-to-treat-or-cure-diseases": {
		bottomLine: "No. In the United States, a dietary supplement cannot claim to treat or cure a disease. Some labels may describe a link between a nutrient and a lower risk of disease under FDA rules. That is different from claiming that the product treats or prevents the disease.",
		uncertaintySummary: "The exact wording matters. A claim about normal body function can imply treatment when read alongside the rest of the label."
	},
	"nutrition-and-diet/does-a-mediterranean-style-diet-reduce-cardiovascular-events-in-high-risk-adults": {
		bottomLine: "Yes, for adults at high risk of heart disease. In the PREDIMED trial, people assigned a Mediterranean diet with olive oil or nuts had fewer major cardiovascular events than those advised to cut dietary fat. The study tested whole eating patterns.",
		uncertaintySummary: "Some PREDIMED participants did not receive a randomly assigned diet. The 2018 reanalysis addressed the problem. The size of the benefit in lower-risk groups is less clear.",
		sources: {
			"https://pubmed.ncbi.nlm.nih.gov/29897866/": {
				doi: "10.1056/NEJMoa1800389",
				url: "https://pubmed.ncbi.nlm.nih.gov/29897866/",
				pmid: "29897866",
				note: "The authors republished the analysis in 2018 after finding that some participants had not been assigned at random. The revised analysis accounted for these departures from the trial plan."
			}
		}
	},
	"nutrition-and-diet/do-vitamin-d-supplements-prevent-fractures-or-falls-in-generally-healthy-adults": {
		sources: {
			"10.1016/S2213-8587(18)30265-1": {
				note: "This review pooled trials with falls and fractures as separate outcomes. It found no meaningful reduction in either outcome from routine supplementation."
			},
			"10.1007/s11606-024-08933-1": {
				title: "Vitamin D Supplementation and the Incidence of Fractures in the Elderly Healthy Population: A Meta-analysis of Randomized Controlled Trials",
				note: "The review studied fractures in generally healthy older adults. It does not supply the estimate for falls."
			}
		}
	},
	"crime-and-justice/does-pretrial-detention-influence-later-case-and-life-outcomes": {
		sources: {
			"10.1080/07418825.2023.2193624": {
				title: "The Pretrial Detention Penalty: A Systematic Review and Meta-Analysis of Pretrial Detention and Case Outcomes",
				note: "The review examines case outcomes such as convictions and sentences. It does not establish later employment effects or citywide crime trends."
			},
			"10.1257/aer.20161503": {
				isAnchor: true
			}
		}
	},
	"crime-and-justice/does-reducing-cash-bail-clearly-increase-crime": {
		bottomLine: "Not consistently. Some studies find little change in crime after bail reform. Results vary with who is released, local supervision and changes in policing. A study of detained defendants alone cannot show what a change in bail rules does to crime across a city.",
		sources: {
			"10.1080/07418825.2023.2193624": {
				title: "The Pretrial Detention Penalty: A Systematic Review and Meta-Analysis of Pretrial Detention and Case Outcomes",
				note: "The review examines case outcomes such as convictions and sentences. It does not establish later employment effects or citywide crime trends.",
				isAnchor: false,
				stance: "context"
			},
			"10.1080/07418825.2023.2209145": {
				isAnchor: true
			}
		}
	},
	"agriculture-and-food-systems/does-organic-farming-generally-trade-lower-yields-for-higher-on-farm-biodiversity": {
		bottomLine: "Often. Organic farms tend to support more kinds of plants and animals per hectare. They also tend to produce less food per hectare. The size of each difference depends on the crop, the way it is grown and the surrounding landscape.",
		sources: {
			"10.1038/s44185-023-00034-2": {
				title: "Farming practices to enhance biodiversity across biomes: a systematic review",
				publisher: "npj Biodiversity",
				pmid: "39242701",
				note: "Across 331 studies, the benefits of farming practices differed among groups of plants and animals. The yield estimates come from separate reviews."
			},
			"10.1098/rspb.2014.1396": {
				isAnchor: true
			}
		}
	},
	"historical-case-studies/did-the-1952-great-smog-demonstrate-that-severe-air-pollution-can-rapidly-kill": {
		bottomLine: "Yes. In December 1952, still air trapped coal smoke over London. Deaths and breathing problems rose sharply. Deaths stayed above expected levels after the fog lifted.",
		sources: {
			"10.1289/ehp.110-a734": {
				kind: "context",
				stance: "context",
				isAnchor: false,
				pmid: "12501843",
				note: "This anniversary editorial describes the event and the history of air pollution research."
			},
			"10.1289/ehp.01109s3389": {
				isAnchor: true,
				pmid: "11427388",
				note: "The authors estimated about 12,000 excess deaths from December 1952 through February 1953. That period extends well beyond the days of visible fog."
			}
		}
	},
	"education-and-learning/do-universal-free-school-meals-increase-meal-participation": {
		bottomLine: "Participation was generally higher in schools that offered free meals to everyone. The studies give a clearer picture of who ate school meals than of changes in attendance, grades or long-term health."
	},
	"vision-and-hearing/how-does-caption-speed-affect-video-comprehension": {
		sources: {
			"https://dcmp.org/learn/601-captioning-key---presentation-rate": {
				isAnchor: false
			},
			"10.1179/146431509790559606": {
				isAnchor: true,
				kind: "landmark_study",
				stance: "supports"
			},
			"10.1093/deafed/enn003": {
				isAnchor: true,
				kind: "landmark_study",
				stance: "supports"
			}
		}
	},
	"vision-and-hearing/does-audio-description-help-blind-viewers-follow-video": {
		bottomLine: "Yes, in a study of two science programs. Blind viewers learned and remembered more with audio description. The gain was larger when the original program had less narration. Other kinds of programs may differ.",
		sources: {
			"https://www.w3.org/WAI/media/av/description/": {
				isAnchor: false
			},
			"10.1177/0145482x0109500402": {
				isAnchor: true,
				kind: "landmark_study",
				stance: "supports"
			}
		}
	},
	"public-policy-and-safety/do-dedicated-bus-lanes-make-bus-trips-more-reliable": {
		bottomLine: "They can. On rush-hour routes in Santiago, Chile, travel times varied less on routes with dedicated bus infrastructure. A separate study found less variation in how far buses ran behind schedule on some priority lanes. Faster trips alone would not show that service was more reliable.",
		sources: {
			"10.17226/29526": {
				isAnchor: false
			},
			"10.1080/00036846.2019.1644441": {
				isAnchor: true,
				kind: "landmark_study",
				stance: "supports"
			},
			"10.1016/j.trip.2025.101473": {
				isAnchor: true,
				kind: "landmark_study",
				stance: "supports"
			}
		}
	},
	"public-policy-and-safety/can-traffic-lights-that-give-buses-priority-reduce-delays": {
		bottomLine: "Yes. In the Portland, Oregon, area, some buses spent less time waiting at signals when they got priority. Results varied by route and intersection. Saving seconds at a light does not guarantee the same time saving for a passenger’s whole trip.",
		sources: {
			"https://www.transit.dot.gov/research-innovation/signal-priority": {
				isAnchor: false
			},
			"10.1177/03611981251337467": {
				isAnchor: true,
				kind: "landmark_study",
				stance: "supports"
			}
		}
	},
	"public-policy-and-safety/does-boarding-through-every-door-cut-time-at-bus-stops": {
		sources: {
			"10.17226/29448": {
				isAnchor: false
			},
			"10.3141/2538-08": {
				kind: "landmark_study",
				isAnchor: true
			},
			"10.17610/t6nc8s": {
				kind: "landmark_study"
			}
		}
	},
	"energy-and-infrastructure/can-a-gps-position-show-which-way-youre-facing": {
		bottomLine: "No. A single GPS fix gives a position. A series of fixes can show which way you are moving, even if you are facing sideways. A compass or a receiver with two antennas can measure which way the device points.",
		sources: {
			"https://docs.novatel.com/OEM7/Content/PDFs/CPT7_Installation_Operation_Manual.pdf#page=120": {
				url: "https://docs.novatel.com/OEM7/Content/SPAN_Operation/Azimuth_Sources_on_SPAN.htm",
				title: "SPAN system definition of azimuth",
				note: "The manual distinguishes track over ground from the direction of the line between two antennas."
			}
		}
	},
	"exercise-and-sports-science/is-there-a-narrow-post-workout-anabolic-window-for-protein": {
		sources: {
			"10.1136/bjsports-2017-097608": {
				note: "The analysis concerns total protein intake during resistance training. It cannot establish a precise deadline for eating after a workout. One author disclosed an advisory role with a sports supplement company."
			}
		},
		title: "Does eating protein before a workout affect how soon you need it afterward?",
		bottomLine: "It can. If you ate a protein-rich meal shortly before training, there is less reason to rush another serving. If you trained after a long fast, eating sooner may be useful. Total daily protein and enough energy matter more than hitting an exact time.",
		editorSummary: "The timing of the previous meal affects how useful an immediate post-workout meal may be."
	},
	"economics-and-social-policy/does-a-pay-rise-guarantee-increased-purchasing-power": {
		title: "How do you calculate a pay raise after inflation?",
		bottomLine: "Use pay and prices from the same period. Suppose your pay rises 5% while prices rise 6%. Divide 1.05 by 1.06 to get about 0.9906. Your new pay buys about 0.94% less of that basket.",
		editorSummary: "Comparing pay with the price of the same basket shows the change in buying power.",
		stableCore: [
			"Subtracting the inflation rate from the pay raise gives a rough estimate. Dividing the growth factors gives the exact change for that price index.",
			"An index tracks an average basket. Your spending, taxes, benefits and hours may also change. A rise in total pay need not mean a rise in your hourly wage."
		],
		uncertaintySummary: "The calculation depends on which prices and earnings you compare. It does not tell you how much income your household has left after taxes."
	},
	"oceans-and-marine-science/why-can-a-lakes-water-level-keep-rising-and-falling-after-a-storm": {
		title: "Can the water rise at one end of a lake while it falls at the other?",
		bottomLine: "Yes. After a storm, water can rock from end to end in a standing wave called a seiche. As one shore gains water, the opposite shore loses it. A gauge on one shore can miss what is happening across the lake.",
		editorSummary: "In a simple seiche the two ends of a lake move in opposite directions."
	},
	"economics-and-social-policy/why-is-a-house-purchase-price-not-used-as-us-cpi-shelter-cost": {
		title: "How does the U.S. CPI estimate rent for a home its owner lives in?",
		bottomLine: "The Bureau of Labor Statistics uses changes in rents for similar homes to estimate the change in the cost of living in an owner’s home. This measure is called owners’ equivalent rent. It can rise even when a homeowner’s mortgage payment stays the same.",
		editorSummary: "Rents on similar homes help track changes in the value of shelter for homeowners."
	},
	"economics-and-social-policy/can-new-lease-rents-fall-while-the-official-rent-index-is-still-rising": {
		title: "Does the U.S. New Tenant Rent Index track prices in rental ads?",
		bottomLine: "No. It uses rents paid by tenants who move into sampled homes. The asking rent in an ad can differ from the rent a tenant agrees to pay. The broader CPI rent measure also includes renewals and leases already in progress.",
		editorSummary: "The index measures rents paid by new occupants, which can differ from advertised rents."
	},
	"weather-and-forecasting/does-a-river-gauge-reading-of-10-feet-mean-the-river-is-10-feet-deep": {
		title: "Do two river gauges reading 10 feet show the same water level?",
		bottomLine: "Not necessarily. Each gauge can have a different zero. If one starts five feet higher than the other, the same reading puts the water surface five feet higher there. Compare elevations using a shared reference. To find depth, you also need the height of the riverbed.",
		editorSummary: "The height of each gauge’s zero determines whether water levels can be compared directly."
	},
	"astronomy-and-space/does-an-antenna-array-collect-as-much-light-as-a-solid-dish-its-full-width": {
		sources: {
			"https://science.nrao.edu/opportunities/courses/era/lecture-summaries": {
				url: "https://www.cv.nrao.edu/~sransom/web/Ch3.html",
				title: "Essential Radio Astronomy: Radio Telescopes and Radiometers",
				note: "The chapter explains effective collecting area and the angular resolution of a telescope."
			}
		}
	},
	"energy-and-infrastructure/can-an-estimated-electricity-reading-make-a-later-bill-look-unusually-high": {
		sources: {
			"https://puco.ohio.gov/utilities/electricity/resources/understanding-your-electric-bill": {
				url: "https://www.occ.ohio.gov/factsheet/watts-driving-your-electric-bill",
				title: "“Watts” Driving Up Your Electric Bill?",
				publisher: "Office of the Ohio Consumers’ Counsel",
				note: "Estimated readings can be higher or lower than actual use. A later reading can reveal the difference."
			}
		}
	},
	"astronomy-and-space/has-the-particle-identity-of-dark-matter-been-directly-detected": {
		sources: {
			"10.1103/4dyc-z8zf": {
				note: "The experiment found no WIMP signal and set stronger limits on interactions. The publisher corrected a typesetting error in an equation after Table I."
			}
		}
	},
	"health-and-medicine/does-the-hpv-vaccine-cause-fertility-problems": {
		sources: {
			"10.1001/jamanetworkopen.2021.20391": {
				pmid: "34436612"
			}
		}
	},
	"health-and-medicine/does-sunscreen-use-prevent-skin-cancer": {
		sources: {
			"10.1002/14651858.CD011161.pub2": {
				pmid: "27455163",
				title: "Sun protection for preventing basal cell and squamous cell skin cancers",
				url: "https://pubmed.ncbi.nlm.nih.gov/27455163/"
			}
		}
	},
	"historical-case-studies/did-removing-lead-from-gasoline-lower-childrens-lead-exposure": {
		sources: {
			"10.1289/EHP7932": {
				pmid: "33730866",
				pmcid: "PMC7969125",
				citationCheckedAt: "2026-12-17T06:38:16.000Z"
			}
		}
	},
	"historical-case-studies/did-oral-rehydration-therapy-save-lives-from-diarrheal-disease": {
		sources: {
			"10.1136/bmj.323.7304.81": {
				pmid: "11451782",
				pmcid: "PMC34542",
				citationCheckedAt: "2026-12-17T06:38:16.000Z"
			}
		}
	},
	"media-misinformation/are-preprints-the-same-as-peer-reviewed-studies": {
		uncertaintySummary: "Peer review can change the analysis, the size of an effect or the conclusion. Check the published version before relying on a preprint’s results.",
		sources: {
			"10.1371/journal.pone.0264661": {
				pmid: "35947594",
				pmcid: "PMC9365132",
				citationCheckedAt: "2026-12-17T06:38:16.000Z"
			}
		}
	},
	"health-and-medicine/are-intensive-behavioral-interventions-effective-for-children-with-obesity-and-does-dose-matter": {
		sources: {
			"10.1001/jama.2024.6739": {
				pmid: "38888913",
				note: "The full review included 58 trials. The corrected six- to twelve-month BMI analysis included 28 trials and 4,494 participants. Programs with more contact time or physical activity sessions generally had larger effects."
			},
			"10.1001/jama.2023.8061": {
				note: "In this primary care trial of 452 children, family-based treatment improved weight outcomes over two years compared with usual care. The journal corrected the conflict-of-interest disclosures."
			}
		}
	},
	"health-and-medicine/is-obesity-a-major-health-risk-condition-at-the-population-level": {
		sources: {
			"10.1093/eurheartj/ehab454": {
				pmid: "34333589"
			}
		}
	},
	"health-and-medicine/does-fluoride-toothpaste-prevent-cavities": {
		sources: {
			"10.1111/idj.12469": {
				title: "Promoting oral health through fluoride toothpaste",
				pmid: "30697711",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"health-and-medicine/does-positive-airway-pressure-help-adults-with-obstructive-sleep-apnea": {
		sources: {
			"10.3389/fneur.2022.911996": {
				title: "Predictors of the Efficacy for Daytime Sleepiness in Patients With Obstructive Sleep Apnea With Continual Positive Airway Pressure Therapy: A Meta-Analysis of Randomized Controlled Trials",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			},
			"10.1016/j.sleep.2018.11.013": {
				doi: "10.1016/j.sleep.2018.09.030",
				pmid: "30529774",
				note: "These trials looked at cardiovascular events in adults with sleep apnea and cardiovascular disease. Symptom relief alone does not establish that CPAP prevents heart attacks or strokes."
			}
		}
	},
	"health-and-medicine/do-structured-lifestyle-programs-prevent-or-delay-type-2-diabetes-in-adults-with-prediabetes": {
		sources: {
			"10.1016/S2213-8587(15)00291-0": {
				title: "Long-term effects of lifestyle intervention or metformin on diabetes development and microvascular complications over 15-year follow-up: the Diabetes Prevention Program Outcomes Study",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"climate-and-environment/does-fine-particulate-air-pollution-cause-cardiovascular-disease-and-lung-cancer": {
		sources: {
			"10.1289/ehp.1307494": {
				doi: "10.1289/ehp.1408092",
				pmid: "24911630",
				note: "The pooled studies link long-term outdoor particle exposure to lung cancer. They address a different outcome from cardiovascular mortality."
			}
		}
	},
	"media-misinformation/can-correlation-alone-prove-causation": {
		sources: {
			"https://www.healthknowledge.org.uk/e-learning/epidemiology/practitioners/causation-epidemiology-association-causation": {
				kind: "technical_reference",
				note: "This epidemiology guide explains how chance, bias and confounding can produce an association."
			},
			"10.1002/jrsm.1568": null
		}
	},
	"other-questions/do-speed-cameras-reduce-speeding-crashes-injuries-and-deaths": {
		agreementLevel: "broad_qualified",
		bottomLine: "Yes. Drivers usually slow down near speed cameras. Many studies also find fewer crashes and injuries. Deaths are rarer, so the effect on deaths alone is harder to estimate. Results depend on where cameras are placed and how the rules are enforced."
	},
	"neuroscience-and-psychology/does-melatonin-reliably-treat-chronic-insomnia-in-adults": {
		bottomLine: "Results are mixed. Some adults with insomnia fall asleep a few minutes sooner with prolonged-release melatonin. Long-term benefits are less clear. Cognitive behavioral therapy for insomnia remains the first choice for chronic insomnia. Melatonin may help with jet lag, a different problem.",
		sources: {
			"10.1111/jsr.13739": {
				doi: "10.1111/jsr.13939",
				pmid: "37434463",
				title: "Efficacy of melatonin and ramelteon for the acute and long-term management of insomnia disorder in adults: A systematic review and meta-analysis",
				note: "Most melatonin trials studied short-term use of prolonged-release products. Participants reported falling asleep about six minutes sooner than with placebo. Ramelteon is a separate treatment."
			}
		}
	},
	"climate-and-environment/does-deforestation-significantly-contribute-to-climate-change-and-biodiversity-loss": {
		sources: {
			"10.1098/rstb.2006.1876": {
				doi: "10.1098/rstb.2005.1711",
				pmid: "16553317",
				kind: "context",
				stance: "context",
				note: "Lewis reviews how tropical forests interact with the climate and carbon cycle. The more recent assessments cover wider regions and policy options."
			}
		}
	},
	"neuroscience-and-psychology/is-sexual-orientation-conversion-therapy-effective-and-safe": {
		sources: {
			"10.1111/cpsp.12377": {
				title: "A systematic review of the efficacy, harmful effects, and ethical issues related to sexual orientation change efforts"
			}
		}
	},
	"public-policy-and-safety/do-school-based-anti-bullying-programs-reduce-bullying": {
		sources: {
			"10.15620/cdc/168632": {
				title: "Violence Prevention: School-based Anti-Bullying Interventions",
				year: 2021,
				publisher: "Community Preventive Services Task Force",
				kind: "guideline",
				note: "The task force recommends school-based anti-bullying programs based on evidence about bullying and mental health outcomes."
			}
		}
	},
	"exercise-and-sports-science/can-regular-ice-baths-after-lifting-blunt-muscle-growth": {
		sources: {
			"10.1519/JSC.0000000000000434": {
				kind: "landmark_study",
				pmid: "24552795",
				note: "This individual training experiment compared recovery conditions after strength training. The separate systematic review pools evidence across studies."
			}
		}
	},
	"crime-and-justice/do-police-body-worn-cameras-consistently-reduce-use-of-force-and-complaints": {
		sources: {
			"10.1002/cl2.1112": {
				year: 2020,
				citationCheckedAt: "2026-12-17T23:34:00.000Z"
			},
			"10.1007/s10940-014-9236-3": {
				note: "The trial measured use of force and complaints. A correction fixed two upper confidence limits. The authors reported that this did not change their interpretation."
			}
		}
	},
	"active-debates/does-ultra-processing-harm-health-beyond-a-foods-nutrient-profile": {
		sources: {
			"10.1016/j.cmet.2019.05.008": {
				note: "Adults ate more calories and gained weight on the ultra-processed diet. A correction changed estimates for individual meals, but the difference in daily intake held. The trial did not isolate processing from other features of the food."
			},
			"10.1093/ajcn/nqac123": {
				kind: "context",
				stance: "debate",
				pmid: "35670128",
				note: "The opposing argument in a debate about how food processing should inform dietary guidance. It raises classification questions rather than pooling health outcomes."
			}
		}
	},
	"active-debates/is-cultivated-meat-clearly-lower-impact-at-commercial-scale": {
		sources: {
			"10.1007/s11367-022-02128-8": {
				kind: "technical_reference",
				note: "This model estimates impacts under assumptions about future production. The corrected analysis removes a duplicated wastewater treatment process, changing the water footprint comparison."
			}
		}
	},
	"agriculture-and-food-systems/does-no-till-farming-reliably-store-large-amounts-of-additional-soil-carbon": {
		sources: {
			"10.1016/j.agee.2017.03.001": {
				doi: "10.1080/07352680902776358",
				year: 2009,
				publisher: "Critical Reviews in Plant Sciences",
				kind: "context",
				stance: "context",
				note: "The review considers how farm conditions and management affect soil carbon. Carbon gains near the surface need not mean a gain across the full soil profile."
			}
		}
	},
	"agriculture-and-food-systems/do-cover-crops-improve-soil-and-reduce-nitrate-losses-without-always-increasing-yields": {
		sources: {
			"10.1016/j.agee.2005.10.003": {
				doi: "10.1016/j.agee.2005.07.003",
				year: 2006,
				note: "The authors assessed nitrate leaching and the yield of the next cash crop separately. Results depended on cover crop type and nitrogen inputs."
			}
		}
	},
	"agriculture-and-food-systems/is-regenerative-agriculture-one-standardized-uniformly-proven-farming-system": {
		sources: {
			"10.1088/2515-7620/acd6dc": {
				title: "What climate and environmental benefits of regenerative agriculture practices? An evidence review",
				note: "The review evaluates individual practices and their environmental effects. Farms using the same label can follow different practices."
			}
		}
	},
	"agriculture-and-food-systems/does-excess-fertilizer-runoff-cause-eutrophication-and-coastal-dead-zones": {
		sources: {
			"10.1021/acs.est.8b02448": {
				doi: "10.1093/plankt/fbx042",
				year: 2017,
				publisher: "Journal of Plankton Research",
				kind: "context",
				stance: "context",
				note: "The authors discuss nutrient inputs and the control of cyanobacterial blooms. The coastal studies address oxygen loss directly."
			}
		}
	},
	"oceans-and-marine-science/does-most-ocean-plastic-come-from-land-while-fishing-gear-remains-important": {
		sources: {
			"10.1111/faf.12362": {
				doi: "10.1126/sciadv.abq0135",
				pmid: "36223462",
				year: 2022,
				publisher: "Science Advances",
				kind: "landmark_study",
				title: "Global estimates of fishing gear lost to the ocean each year",
				note: "The authors used interviews with fishers and fishing effort data to estimate annual gear loss. This does not establish the share of all marine plastic or the harm per item."
			}
		}
	},
	"oceans-and-marine-science/do-mangroves-salt-marshes-and-seagrasses-store-carbon-and-protect-coasts": {
		sources: {
			"10.25923/v5fx-r089": {
				title: "NOAA Blue Carbon White Paper",
				year: 2022,
				kind: "technical_reference",
				note: "NOAA describes carbon storage in coastal ecosystems and how this carbon is measured and accounted for."
			}
		}
	},
	"public-policy-and-safety/do-smoke-free-indoor-laws-reduce-heart-attacks-and-other-cardiovascular-events": {
		sources: {
			"10.1007/s40572-014-0020-1": {
				title: "Cardiovascular Events Following Smoke-Free Legislations: An Updated Systematic Review and Meta-Analysis",
				pmid: "25328861",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"exercise-and-sports-science/does-physical-activity-below-the-weekly-guideline-still-improve-health": {
		sources: {
			"10.1136/bmj.l4570": {
				title: "Dose-response associations between accelerometry measured physical activity and sedentary time and all cause mortality: systematic review and harmonised meta-analysis",
				pmid: "31434697",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"physics-and-chemistry/does-quantum-entanglement-allow-faster-than-light-messaging": {
		sources: {
			"https://www.nobelprize.org/prizes/physics/2022/advanced-information/": {
				kind: "technical_reference"
			},
			"10.1103/RevModPhys.81.865": {
				kind: "technical_reference"
			},
			"10.1007/s10701-016-9987-9": {
				title: "Nonlocal Quantum Information Transfer Without Superluminal Signalling and Communication",
				kind: "technical_reference",
				note: "The authors explain why correlations between distant measurements cannot carry a message chosen by the sender.",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"physics-and-chemistry/is-old-window-glass-slowly-flowing-downward-at-room-temperature": {
		sources: {
			"10.1021/ed077p846": {
				title: "Glass Doesn't Flow and Doesn't Crystallize and It Isn't a Liquid",
				kind: "technical_reference",
				note: "Hawkes explains why uneven thickness in old windows does not show that glass has flowed at room temperature."
			},
			"https://www.cmog.org/article/does-glass-flow": {
				doi: "10.1119/1.19026",
				publisher: "American Journal of Physics",
				kind: "technical_reference",
				note: "Zanotto estimates how long glass would take to relax at room temperature and compares that timescale with the age of the windows."
			},
			"10.1111/jace.15092": {
				title: "Viscous flow of medieval cathedral glass"
			}
		}
	},
	"physics-and-chemistry/has-room-temperature-superconductivity-at-ordinary-pressure-been-independently-confirmed": {
		sources: {
			"10.1093/nsr/nwae047": {
				kind: "technical_reference",
				pmid: "38883300",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			},
			"10.1038/s41567-023-02225-x": {
				doi: "10.1007/s11433-023-2201-9",
				publisher: "Science China Physics, Mechanics & Astronomy",
				note: "The researchers found that magnetism could explain why one end of a fragment lifted. They found no evidence of zero electrical resistance in their samples.",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"physics-and-chemistry/has-cold-fusion-become-a-reproducible-energy-source": {
		sources: {
			"10.1038/d41586-019-01675-9": {
				title: "A Google programme failed to detect cold fusion but is still a success",
				kind: "context",
				stance: "context",
				note: "Nature’s editorial discusses the value of publishing negative results. The accompanying research article reports the experiments."
			}
		}
	},
	"economics-and-social-policy/do-modest-minimum-wage-increases-always-cause-large-job-losses": {
		sources: {
			"10.1093/qje/qjz014": {
				title: "The Effect of Minimum Wages on Low-Wage Jobs",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"economics-and-social-policy/do-cash-transfers-make-low-income-recipients-spend-more-on-alcohol-or-tobacco": {
		sources: {
			"10.1093/wbro/lky005": null,
			"10.1086/689575": {
				title: "Cash Transfers and Temptation Goods",
				publisher: "Economic Development and Cultural Change",
				isAnchor: true,
				note: "Evans and Popova review alcohol and tobacco spending after cash transfers. Most estimates show no increase or a decrease. Their review counts as one synthesis."
			}
		}
	},
	"economics-and-social-policy/does-international-trade-create-broad-gains-while-imposing-concentrated-local-losses": {
		sources: {
			"10.1093/restud/rdac020": {
				doi: "10.3386/w29401",
				year: 2021,
				publisher: "National Bureau of Economic Research",
				note: "This working paper by Autor, Dorn and Hanson tracks persistent effects on employment and income in U.S. regions exposed to import competition. It does not measure the total national benefit of trade."
			}
		}
	},
	"bias-incentives/can-spin-make-a-statistically-non-significant-trial-sound-positive": {
		sources: {
			"10.1016/S0140-6736(07)61835-2": {
				title: "CONSORT for reporting randomised trials in journal and conference abstracts",
				pmid: "18221781",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"cardiovascular-metabolic-and-kidney-health/do-sglt2-inhibitors-slow-chronic-kidney-disease-even-without-diabetes": {
		sources: {
			"10.2215/CJN.0000000000000568": {
				title: "Sodium-Glucose Cotransporter 2 Inhibitors and Kidney Outcomes across the Spectrum of Kidney Disease: A Systematic Review and Meta-Analysis",
				pmid: "39792537",
				citationCheckedAt: "2026-12-17T23:06:38.000Z"
			}
		}
	},
	"cardiovascular-metabolic-and-kidney-health/does-cardiac-rehabilitation-improve-outcomes-after-coronary-heart-disease": {
		bottomLine: "Yes. For people with coronary heart disease, exercise-based cardiac rehab reduces heart attacks and probably cuts hospital stays over the first 6 to 12 months. It can also improve quality of life. The size of any survival benefit is less certain.",
		uncertaintySummary: "The trials show fewer heart attacks. The evidence is less clear for deaths from heart disease and for hospital stays specifically due to heart problems. The length of follow-up matters.",
		sources: {
			"10.1002/14651858.CD001800.pub3": {
				doi: "10.1002/14651858.CD001800.pub5",
				pmid: "42754260",
				year: 2026,
				note: "The 2026 Cochrane update found fewer heart attacks and probably fewer hospital admissions overall at 6 to 12 months. Estimates for cardiovascular deaths were less precise."
			},
			"10.1016/j.jacc.2015.10.044": {
				stance: "context",
				note: "An earlier synthesis from the same review series. Its trials overlap with the updated Cochrane review and do not count as a second independent body of evidence."
			}
		},
		editorSummary: "For people with coronary heart disease, structured exercise as part of cardiac rehab can help prevent another heart attack. Benefits vary by outcome and follow-up."
	},
	"substance-use-and-addiction/are-supervised-consumption-sites-proven-to-reduce-population-overdose-mortality": {
		sources: {
			"10.1007/s11904-017-0363-y": {
				title: "Public Health and Public Order Outcomes Associated with Supervised Drug Consumption Facilities: a Systematic Review",
				pmid: "28875422",
				note: "The review covers health and public order near supervised facilities. Outcomes among visitors alone cannot establish a change in overdose deaths across a whole population."
			}
		}
	},
	"substance-use-and-addiction/are-fentanyl-test-strips-proven-to-prevent-overdose-deaths": {
		sources: {
			"10.1186/s12954-018-0252-8": {
				doi: "10.1016/j.drugpo.2018.09.009",
				pmid: "30344005",
				title: "Use of rapid fentanyl test strips among young adults who use drugs",
				publisher: "International Journal of Drug Policy",
				note: "Young adults in Rhode Island reported changes in behavior after receiving their results. This pilot study could not establish whether the strips reduced deaths."
			}
		}
	},
	"ecology-and-conservation/can-a-newly-planted-forest-quickly-replace-an-old-growth-forest": {
		bottomLine: "No. A new forest can recover some functions in a few years. But it can take more than a century for the mix of tree species and the mass of living trees to approach those of an old forest. Recovery depends on the region and how the land was used.",
		sources: {
			"10.1038/s41559-022-01806-y": {
				kind: "context",
				stance: "context",
				note: "Commentary on protecting old forests. The study of tropical forest recovery provides estimates of how long different features take to return."
			},
			"10.1126/science.adj6598": {
				stance: "context",
				note: "This synthesis compares conservation actions with no action. It does not measure how quickly a new forest replaces an old one."
			}
		},
		add: [
			{
				kind: "landmark_study",
				title: "Multidimensional tropical forest recovery",
				publisher: "Science",
				year: 2021,
				doi: "10.1126/science.abh3629",
				pmid: "34882461",
				stance: "supports",
				isAnchor: true,
				appraisal: "not_appraised",
				note: "Across tropical sites, soil properties recovered faster than biomass or the mix of species. The estimates are specific to the sites and prior land use studied.",
				order: 4
			}
		]
	},
	"ecology-and-conservation/are-all-insect-populations-collapsing-at-the-same-rate-everywhere": {
		bottomLine: "No. Many insect populations have declined sharply, but the rates vary by species and place. Even within one group, some species have increased while others have fallen. Long-term records cover only part of the world.",
		editorSummary: "Long-term surveys show large losses in some groups, but no single rate describes all insects.",
		uncertaintySummary: "Many regions and insect groups lack long-term counts. Science issued an expression of concern about a widely cited analysis, so its estimate of an increase in freshwater insects is excluded here.",
		sources: {
			"10.1126/science.aax9931": {
				citationStatus: "expression_of_concern",
				statusSources: [
					"https://doi.org/10.1126/science.aax9931",
					"https://pubmed.ncbi.nlm.nih.gov/33093114/",
					"https://doi.org/10.1126/science.abf1915",
					"https://doi.org/10.1126/science.aee6983",
					"https://pubmed.ncbi.nlm.nih.gov/41570158/"
				],
				isAnchor: false,
				appraisal: "not_appraised",
				stance: "context",
				note: "Science published an erratum in 2020 and an expression of concern in January 2026. This review does not rely on the paper’s trend estimates.",
				kind: "context"
			},
			"10.1073/pnas.2023989118": {
				kind: "context",
				stance: "context",
				pmid: "33431573",
				note: "This introduction to a collection of articles describes several possible causes of insect declines. It is not a systematic review."
			},
			"10.1126/science.adj6598": {
				stance: "context",
				note: "This study compares conservation interventions with no action across many species. It does not estimate global insect trends."
			}
		},
		add: [
			{
				kind: "landmark_study",
				title: "Rapid butterfly declines across the United States during the 21st century",
				publisher: "Science",
				year: 2025,
				doi: "10.1126/science.adp4671",
				pmid: "40048533",
				stance: "supports",
				isAnchor: true,
				appraisal: "not_appraised",
				note: "Surveys across the contiguous United States found a 22% drop in butterfly abundance from 2000 to 2020. Species trends varied. This does not estimate a global rate for all insects.",
				order: 4
			}
		]
	},
	"weather-and-forecasting/can-wildfires-create-thunderstorms": {
		agreementLevel: "strong"
	},
	"digestive-health/does-a-gluten-free-diet-help-people-with-celiac-disease": {
		agreementLevel: "strong"
	}
};
