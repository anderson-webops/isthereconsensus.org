import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:34:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function solutionEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		searchDatabases: ["IUPAC chemical terminology, introductory chemistry teaching references, NOAA, and U.S. Geological Survey documentation"],
		excludedEvidence: ["Exclude extrapolation to reactive or concentrated mixtures where the cited introductory models do not apply."]
	}, checkedAt);
}

export const solutionChemistryClaims = [
	solutionEntry({
		slug: "does-stirring-let-more-sugar-dissolve-in-the-end",
		title: "Does stirring let more sugar dissolve in the end?",
		bottomLine: "At the same temperature and with the same amount of water, stirring generally helps sugar dissolve faster. It does not raise the equilibrium limit. An unstirred cup may have sugar left at the bottom simply because it has not had time to reach that limit.",
		stableCore: ["Stirring moves fresh liquid past the surface of the sugar.", "The equilibrium amount is distinct from the amount dissolved after a short time."],
		openQuestions: ["Were the cups at the same temperature throughout?", "Were both cups allowed to reach a steady dissolved concentration?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["The equilibrium amount is distinct from the amount dissolved after a short time."],
		editorSummary: "Stirring moves fresh liquid past the surface of the sugar.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Were the cups at the same temperature throughout?",
		uncertainty: "A comparison changes if heating, evaporation, or different ingredients alter the mixture.",
		sources: [
			reference("Rate of Dissolution", "Chemistry LibreTexts", "https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_%28CK-12%29/16%3A_Solutions/16.02%3A_Rate_of_Dissolving", "Distinguishes how fast a substance dissolves from how much dissolves at equilibrium."),
			reference("Solubility", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", "Explains equilibrium solubility, supersaturation, and the effects of temperature and gas partial pressure.")
		]
	}),
	solutionEntry({
		slug: "can-a-clear-solution-contain-more-dissolved-solid-than-its-equilibrium-limit",
		title: "Can a clear solution contain more dissolved solid than its equilibrium limit?",
		bottomLine: "Yes. Some solutions stay clear after cooling even when they hold more dissolved material than is stable at that temperature. This is called supersaturation. Crystals can appear once a suitable surface or seed crystal gives them a place to start growing.",
		stableCore: ["Supersaturation is possible even without visible particles.", "Crystal formation brings the dissolved concentration back toward its equilibrium limit."],
		openQuestions: ["Was the sample cooled after the solid dissolved?", "Does crystallization change the amount still dissolved?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Crystal formation brings the dissolved concentration back toward its equilibrium limit."],
		editorSummary: "Supersaturation is possible even without visible particles.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Was the sample cooled after the solid dissolved?",
		uncertainty: "Whether crystals appear quickly depends on conditions for nucleation and growth.",
		sources: [
			reference("Solubility", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", "Explains equilibrium solubility, supersaturation, and the effects of temperature and gas partial pressure."),
			reference("Precipitation and Dissolution", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution", "Describes equilibrium between a dissolved substance and a solid phase.")
		]
	}),
	solutionEntry({
		slug: "does-heating-water-increase-the-solubility-of-every-solid",
		title: "Does heating water increase the solubility of every solid?",
		bottomLine: "No. Many familiar solids, including sugar, become more soluble in warmer water, but that trend is not universal. Some solids become less soluble or show little change. A temperature curve for the specific substance tells you more than a general rule.",
		stableCore: ["Temperature can change the equilibrium amount dissolved.", "Different solids can have different solubility curves in the same solvent."],
		openQuestions: ["Which solid and solvent are involved?", "What temperature range does the reference curve cover?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Different solids can have different solubility curves in the same solvent."],
		editorSummary: "Temperature can change the equilibrium amount dissolved.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Which solid and solvent are involved?",
		uncertainty: "Some compounds change their solid form or undergo other changes as conditions vary.",
		sources: [
			reference("Solubility", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", "Explains equilibrium solubility, supersaturation, and the effects of temperature and gas partial pressure."),
			reference("Precipitation and Dissolution", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution", "Describes equilibrium between a dissolved substance and a solid phase.")
		]
	}),
	solutionEntry({
		slug: "why-does-sparkling-water-release-bubbles-when-you-open-it",
		title: "Why does sparkling water release bubbles when you open it?",
		bottomLine: "Opening the container lowers the carbon dioxide pressure above the water. At the new pressure, the water can hold less dissolved carbon dioxide at equilibrium. Some excess gas forms bubbles, and some leaves directly through the surface. The drink gradually goes flat.",
		stableCore: ["At a fixed temperature, higher carbon dioxide partial pressure favors greater dissolved concentration.", "Bubbling can continue while the dissolved gas approaches its new equilibrium."],
		openQuestions: ["Did pressure change while temperature remained steady?", "Are particles or rough surfaces providing places for bubbles to start?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Bubbling can continue while the dissolved gas approaches its new equilibrium."],
		editorSummary: "At a fixed temperature, higher carbon dioxide partial pressure favors greater dissolved concentration.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Did pressure change while temperature remained steady?",
		uncertainty: "How quickly the gas leaves depends on temperature, agitation, and available nucleation sites.",
		sources: [
			reference("Solubility", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", "Explains equilibrium solubility, supersaturation, and the effects of temperature and gas partial pressure."),
			reference("Compilation of Henry's Law Constants for Water as Solvent", "Atmospheric Chemistry and Physics", "https://acp.copernicus.org/articles/23/10901/2023/", "Describes the equilibrium between gas partial pressure and dissolved concentration.")
		]
	}),
	solutionEntry({
		slug: "why-is-ice-made-from-seawater-usually-less-salty-than-the-water",
		title: "Why is ice made from seawater usually less salty than the water?",
		bottomLine: "As ice crystals grow, their structure excludes most dissolved salt. Much of the salt stays in the liquid, which can become a stronger brine. Newly formed sea ice can still contain salty pockets between crystals, so melting it does not necessarily yield fresh water.",
		stableCore: ["The growing crystals reject most dissolved salt.", "Bulk sea ice can still contain trapped brine."],
		openQuestions: ["Does the measurement refer to the crystals alone or to a whole ice sample?", "How much trapped liquid or brine drainage has occurred?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Bulk sea ice can still contain trapped brine."],
		editorSummary: "The growing crystals reject most dissolved salt.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Does the measurement refer to the crystals alone or to a whole ice sample?",
		uncertainty: "Sea ice salinity varies with age, temperature, and brine entrapment.",
		sources: [
			reference("Sea Water", "National Oceanic and Atmospheric Administration", "https://www.noaa.gov/jetstream/ocean/sea-water", "Explains salt rejection into brine and its effects during sea ice formation."),
			reference("How Does Arctic Sea Ice Form and Decay?", "NOAA Pacific Marine Environmental Laboratory", "https://www.pmel.noaa.gov/arctic-zone/essay_wadhams.html", "Describes salt exclusion from growing ice and entrapment of brine pockets.")
		]
	}),
	solutionEntry({
		slug: "does-molarity-use-the-volume-of-the-water-or-the-final-solution",
		title: "Does molarity use the volume of the water or the final solution?",
		bottomLine: "It uses the final solution volume. One mole of dissolved material in a final volume of one liter is a one-molar solution. Starting with one liter of water and then adding material does not establish that the final volume stayed at one liter.",
		stableCore: ["Molarity divides moles of solute by liters of final solution.", "Solvent volume alone does not define molarity."],
		openQuestions: ["Did the measurement use the total volume after mixing?", "Was the volume recorded at the temperature used for the comparison?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Solvent volume alone does not define molarity."],
		editorSummary: "Molarity divides moles of solute by liters of final solution.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Did the measurement use the total volume after mixing?",
		uncertainty: "Solution volume can change with composition and temperature.",
		sources: [
			reference("Molarity", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/3-3-molarity", "Defines concentration per volume of final solution and describes dilution."),
			reference("Amount Concentration", "IUPAC Gold Book", "https://goldbook.iupac.org/terms/view/A00295", "Defines amount concentration as amount of a constituent per volume of mixture.")
		]
	}),
	solutionEntry({
		slug: "can-warming-a-closed-solution-change-molarity-without-changing-molality",
		title: "Can warming a closed solution change molarity without changing molality?",
		bottomLine: "Yes, if the liquid changes volume and its composition stays the same. Molarity uses volume, which can change on warming. Molality uses the mass of the solvent, so an unchanged amount of dissolved material and an unchanged solvent mass give the same molality.",
		stableCore: ["Molarity and molality use different denominators.", "A volume change can affect molarity even when the relevant masses stay fixed."],
		openQuestions: ["Could the liquid expand in the container?", "Did the solute and solvent both remain in the liquid phase?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["A volume change can affect molarity even when the relevant masses stay fixed."],
		editorSummary: "Molarity and molality use different denominators.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Could the liquid expand in the container?",
		uncertainty: "This comparison assumes no evaporation into a headspace, reaction, or phase change that alters the liquid composition.",
		sources: [
			reference("Molality", "IUPAC Gold Book", "https://goldbook.iupac.org/terms/view/M03970", "Defines molality using the mass of the solvent."),
			reference("Colligative Properties", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", "Explains the effect of dissolved particle concentration on freezing and osmosis.")
		]
	}),
	solutionEntry({
		slug: "does-ten-percent-sugar-by-mass-mean-ten-grams-per-hundred-grams-of-water",
		title: "Does 10% sugar by mass mean 10 grams per 100 grams of water?",
		bottomLine: "No. Ten percent by mass means 10 grams of sugar per 100 grams of the finished mixture. In a mixture made of sugar and water alone, the remaining 90 grams is water. Adding 10 grams of sugar to 100 grams of water instead gives about 9.1% by mass.",
		stableCore: ["Mass percent uses the mass of the whole mixture.", "The solvent-only denominator gives a different measure."],
		openQuestions: ["Does the label say mass percent, volume percent, or another measure?", "Are other ingredients included in the finished mass?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["The solvent-only denominator gives a different measure."],
		editorSummary: "Mass percent uses the mass of the whole mixture.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Does the label say mass percent, volume percent, or another measure?",
		uncertainty: "The simple example assumes all the weighed material stays in the mixture.",
		sources: [
			reference("Other Units for Solution Concentrations", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/3-4-other-units-for-solution-concentrations", "Distinguishes mass-, volume-, and ratio-based concentration measures."),
			reference("Concentrations of Solutions", "Purdue University", "https://www.chem.purdue.edu/gchelp/howtosolveit/Solutions/concentrations.html", "Worked examples define mass percentages, amount concentration, and molality.")
		]
	}),
	solutionEntry({
		slug: "are-parts-per-million-and-milligrams-per-liter-always-equivalent",
		title: "Are parts per million and milligrams per liter always equivalent?",
		bottomLine: "No. When parts per million is mass-based, one ppm is one milligram per kilogram. Milligrams per liter uses a volume. The numbers are close for dilute freshwater because a liter weighs about a kilogram, but a precise conversion for a different liquid uses its density.",
		stableCore: ["Mass-based ppm and milligrams per liter use different denominators.", "Their numerical agreement depends on the mass of a liter of the liquid."],
		openQuestions: ["Does ppm describe mass, volume, or particle counts in this report?", "What is the density at the measurement temperature?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Their numerical agreement depends on the mass of a liter of the liquid."],
		editorSummary: "Mass-based ppm and milligrams per liter use different denominators.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Does ppm describe mass, volume, or particle counts in this report?",
		uncertainty: "The approximation becomes less reliable as density departs from one kilogram per liter.",
		sources: [
			reference("Other Units for Solution Concentrations", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/3-4-other-units-for-solution-concentrations", "Distinguishes mass-, volume-, and ratio-based concentration measures."),
			reference("Water-Quality Unit Conversions", "U.S. Geological Survey", "https://pubs.usgs.gov/circ/2003/circ1262/htdocs/conversions.html", "Explains the density conversion between mass-based ppm and milligrams per liter.")
		]
	}),
	solutionEntry({
		slug: "does-diluting-sugar-water-remove-any-of-the-sugar",
		title: "Does diluting sugar water remove any of the sugar?",
		bottomLine: "No, if all you do is add water and keep the mixture. The sugar spreads through a larger volume, so each equal-sized sip contains less sugar once it is mixed. Drinking the whole mixture still gives the same total amount of sugar as before dilution.",
		stableCore: ["Dilution lowers concentration without removing solute.", "The total dissolved amount and the amount in one portion can move differently."],
		openQuestions: ["Was anything poured out or removed before the comparison?", "Were the solution and its portions fully mixed?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["The total dissolved amount and the amount in one portion can move differently."],
		editorSummary: "Dilution lowers concentration without removing solute.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Was anything poured out or removed before the comparison?",
		uncertainty: "The simple balance assumes no reaction and no material lost in transfer.",
		sources: [
			reference("Molarity", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/3-3-molarity", "Defines concentration per volume of final solution and describes dilution."),
			reference("Concentrations of Solutions", "Purdue University", "https://www.chem.purdue.edu/gchelp/howtosolveit/Solutions/concentrations.html", "Worked examples define mass percentages, amount concentration, and molality.")
		]
	}),
	solutionEntry({
		slug: "is-a-weak-acid-the-same-thing-as-a-dilute-acid",
		title: "Is a weak acid the same thing as a dilute acid?",
		bottomLine: "No. Weak describes how readily the acid transfers a proton to water at equilibrium. Dilute describes how little of the acid was added relative to the amount of solution. The acetic acid in vinegar is weak in this chemical sense, and solutions of it can be prepared at different concentrations.",
		stableCore: ["Chemical acid strength describes an equilibrium.", "Concentration describes the amount of material in a solution."],
		openQuestions: ["Is the description about acid identity or the concentration of a sample?", "Do the samples share the same solvent and conditions?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Concentration describes the amount of material in a solution."],
		editorSummary: "Chemical acid strength describes an equilibrium.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Is the description about acid identity or the concentration of a sample?",
		uncertainty: "For a given weak acid, its percent ionization also changes with concentration.",
		sources: [
			reference("Relative Strengths of Acids and Bases", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases", "Distinguishes acid ionization equilibria, concentration, and percentage dissociation."),
			reference("Molarity", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/3-3-molarity", "Defines concentration per volume of final solution and describes dilution.")
		]
	}),
	solutionEntry({
		slug: "do-equal-molal-solutions-of-salt-and-sugar-lower-freezing-by-the-same-amount",
		title: "Do equal-molal solutions of table salt and sugar lower the freezing point by the same amount?",
		bottomLine: "Usually not. In dilute water, table salt separates into sodium and chloride ions, while ordinary sugar stays mostly as intact molecules. With equal moles of starting solute per kilogram of water, salt therefore produces more dissolved particles and generally lowers the freezing point more.",
		stableCore: ["For dilute solutions, freezing-point change depends on dissolved particle concentration.", "Moles of starting material are not always moles of dissolved particles."],
		openQuestions: ["Are the solutions dilute enough for a simple particle-count comparison?", "Does the dissolved material dissociate into ions?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["Moles of starting material are not always moles of dissolved particles."],
		editorSummary: "For dilute solutions, freezing-point change depends on dissolved particle concentration.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Are the solutions dilute enough for a simple particle-count comparison?",
		uncertainty: "Real solutions depart from the ideal calculation, especially at higher concentrations.",
		sources: [
			reference("Colligative Properties", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", "Explains the effect of dissolved particle concentration on freezing and osmosis."),
			reference("Electrolytes", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes", "Describes how dissolved salts can separate into ions while nonelectrolytes remain as molecules.")
		]
	}),
	solutionEntry({
		slug: "in-osmosis-does-the-dissolved-sugar-have-to-cross-the-membrane",
		title: "In osmosis, does the dissolved sugar have to cross the membrane?",
		bottomLine: "No. Consider a membrane that passes water but blocks sugar. If the pressure starts the same on both sides, water can move net toward the side with more dissolved sugar. The movement of water changes the concentrations even while the sugar stays on its original side.",
		stableCore: ["Osmosis is net solvent movement across a selectively permeable barrier.", "The membrane can block the dissolved particles while allowing water through."],
		openQuestions: ["Which substances can actually cross the membrane?", "Are the pressures on the two sides initially equal?"],
		whatWouldChangeMinds: ["Compare observations under the same temperature, composition, and measurement convention where relevant."],
		misconceptions: ["The membrane can block the dissolved particles while allowing water through."],
		editorSummary: "Osmosis is net solvent movement across a selectively permeable barrier.",
		population: "Everyday aqueous solutions and the introductory physical chemistry models described in the cited references.",
		scope: "Which substances can actually cross the membrane?",
		uncertainty: "If the membrane also passes the solute or if pressure differs, the outcome can change.",
		sources: [
			reference("Colligative Properties", "OpenStax Chemistry 2e", "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", "Explains the effect of dissolved particle concentration on freezing and osmosis."),
			reference("Osmotic Pressure", "IUPAC Gold Book", "https://goldbook.iupac.org/terms/view/O04344", "Defines osmotic equilibrium and pressure with a membrane that passes only the solvent.")
		]
	})
];
