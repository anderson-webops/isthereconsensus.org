import type { CompleteSeedClaim } from "./claims.js";

type Source = CompleteSeedClaim["sources"][number];

type ReviewField = "title" | "bottomLine" | "editorSummary" | "uncertaintySummary" | "agreementLevel" | "stableCore";

export interface CatalogCorrection extends Partial<Pick<CompleteSeedClaim, ReviewField>> {
	sources?: Record<string, Partial<Source> | null>;
	add?: Source[];
}

export const catalogCorrections: Record<string, CatalogCorrection> = {
	"health-and-medicine/how-big-is-the-myocarditis-risk-after-mrna-covid-19-vaccination": {
		bottomLine: "Myocarditis is rare. Risk has been higher in teenage boys and young men, especially after the second dose in early programs. For the 2023–24 mRNA vaccines, the FDA estimated about 27 cases of myocarditis or pericarditis combined per million doses in males aged 12 to 24, in the first seven days. That figure includes both conditions and does not measure excess cases caused by vaccination.",
		uncertaintySummary: "Rates vary with age, dose and vaccine formulation. Many patients feel better before heart scans return to normal. Researchers are still studying what those changes mean over time.",
		sources: {
			"https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/fda-approves-required-updated-warning-labeling-mrna-covid-19-vaccines-regarding-myocarditis-and": {
				note: "FDA estimates for days 1 through 7 combine myocarditis and pericarditis. The follow-up scans discussed in the same notice concern people who received earlier formulations."
			}
		}
	},
	"health-and-medicine/does-fluoride-in-community-drinking-water-prevent-tooth-decay-and-is-it-safe": {
		bottomLine: "Fluoridating water may prevent a small amount of tooth decay in children beyond the benefit of fluoride toothpaste. Modern studies leave the size of that extra benefit uncertain. The studies of tooth decay do not answer questions about safety at different exposure levels."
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
				pmid: "33730866"
			}
		}
	},
	"media-misinformation/are-preprints-the-same-as-peer-reviewed-studies": {
		uncertaintySummary: "Peer review can change the analysis, the size of an effect or the conclusion. Check the published version before relying on a preprint’s results.",
		sources: {
			"10.1371/journal.pone.0264661": {
				pmid: "35947594"
			}
		}
	},
	"health-and-medicine/are-intensive-behavioral-interventions-effective-for-children-with-obesity-and-does-dose-matter": {
		sources: {
			"10.1001/jama.2024.6739": {
				pmid: "38888913"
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
	"health-and-medicine/does-positive-airway-pressure-help-adults-with-obstructive-sleep-apnea": {
		sources: {
			"10.1016/j.sleep.2018.11.013": {
				doi: "10.1016/j.sleep.2018.09.030",
				pmid: "30529774",
				note: "These trials looked at cardiovascular events in adults with sleep apnea and cardiovascular disease. Symptom relief alone does not establish that CPAP prevents heart attacks or strokes."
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
			"10.1007/s10940-014-9236-3": {
				note: "The trial measured use of force and complaints. A correction fixed two upper confidence limits. The authors reported that this did not change their interpretation."
			}
		}
	},
	"active-debates/does-ultra-processing-harm-health-beyond-a-foods-nutrient-profile": {
		sources: {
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
