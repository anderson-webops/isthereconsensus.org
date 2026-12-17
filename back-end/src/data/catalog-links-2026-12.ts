interface UpdatedReference {
	url: string;
	title: string;
	publisher?: string;
	year?: number | null;
	note?: string;
	kind?: "context";
	stance?: "context";
}

export const updatedReferences: Record<string, UpdatedReference> = {
	"https://www.cdc.gov/antimicrobial-resistance/data-research/facts-stats/index.html": {
		url: "https://www.cdc.gov/antimicrobial-resistance/media/pdfs/2019-ar-threats-report-508.pdf",
		title: "Antibiotic Resistance Threats in the United States, 2019",
		note: "CDC estimates the U.S. burden of resistant infections using the surveillance data available for this report.",
		year: 2019
	},
	"https://www.fao.org/pest-and-pesticide-management/about/understanding-the-context/en/": {
		url: "https://www.epa.gov/safepestcontrol/integrated-pest-management-ipm-principles",
		title: "Integrated Pest Management (IPM) Principles",
		note: "The EPA describes monitoring, action thresholds, prevention and control. Yield outcomes require evidence from field studies.",
		publisher: "U.S. Environmental Protection Agency",
		year: null
	},
	"https://www.acog.org/advocacy/facts-are-important/identifying-combating-abortion-myths-misinformation": {
		url: "https://www.apa.org/monitor/2022/09/news-facts-abortion-mental-health",
		title: "The facts about abortion and mental health",
		note: "This summary discusses the importance of prior mental health and the comparison with people denied a wanted abortion. It covers research also cited here.",
		publisher: "American Psychological Association",
		year: 2022,
		kind: "context",
		stance: "context"
	},
	"https://www.esa.int/ESA_Multimedia/Images/2013/06/Measuring_stellar_distances_by_parallax": {
		url: "https://www.esa.int/articles/about-us/directorates/science/gaia/parallax",
		title: "Parallax",
		note: "Gaia measures apparent shifts against more distant stars as Earth orbits the Sun. The angle and baseline give the distance."
	},
	"https://www.aisc.org/globalassets/nsba/design-resources/steel-bridge-design-handbook/b904_sbdh_chapter4.pdf": {
		url: "https://www.aisc.org/bridges/bridge-resource-center/sbdh-chapter-4-strength-behavior-and-design-of-steel/",
		title: "Steel Bridge Design Handbook, Chapter 4: Strength Behavior and Design of Steel",
		publisher: "American Institute of Steel Construction",
		year: null
	},
	"https://ens.dk/sites/ens.dk/files/Analyser/version_02_-_technology_data_catalogue_for_energy_storage.pdf": {
		url: "https://ens.dk/en/analyses-and-statistics/technology-data-energy-storage",
		title: "Technology Data for Energy Storage"
	},
	"https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title26-section1": {
		url: "https://uscode.house.gov/us/usc/119-118/t26/s1/",
		title: "26 U.S.C. § 1: Tax imposed",
		note: "The U.S. federal income tax schedules apply different rates to portions of taxable income. Bracket thresholds depend on the tax year and filing status."
	},
	"https://science.nrao.edu/opportunities/courses/era/lecture-summaries": {
		url: "https://arxiv.org/abs/1707.02272",
		title: "Fourier Plane Image Combination by Feathering",
		note: "Cotton describes how combining images from different instruments can recover spatial scales missing from an interferometer image.",
		publisher: "arXiv",
		year: 2017
	},
	"https://www.nist.gov/document/2025-nist-handbook-130-iv-b": {
		url: "https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.130-2025.pdf#page=131",
		title: "NIST Handbook 130 (2025): Uniform Laws and Regulations in the Areas of Legal Metrology and Fuel Quality"
	},
	"https://puco.ohio.gov/utilities/electricity/resources/understanding-your-electric-bill": {
		url: "https://www.occ.ohio.gov/factsheet/electric-bill-made-easy",
		title: "Electric Bill Made Easy",
		note: "Generation supplies electricity. Distribution and transmission charges pay for delivery.",
		publisher: "Office of the Ohio Consumers’ Counsel"
	},
	"https://puco.ohio.gov/utilities/electricity/resources/budget-billing-for-natural-gas-and-electric-service": {
		url: "https://www.occ.ohio.gov/factsheet/utility-bill-payment-plans",
		title: "Need Help with Your Utility Bills? Payment Plans are Available",
		note: "Ohio’s budget plan spreads costs across months using average usage. That changes the timing of payments.",
		publisher: "Office of the Ohio Consumers’ Counsel"
	},
	"https://www.uwyo.edu/4-h/projects/_files/fabric-fashion/fabric-and-fashion-lesson-2.pdf": {
		url: "https://lancaster.unl.edu/sites/unl.edu.ianr.extension.lancaster/files/media/file/Sewing-for-Fun-Manual.pdf#page=14",
		title: "Sewing for Fun: Fabric Terms",
		note: "The fabric diagrams show the diagonal direction of the bias and describe its stretch.",
		publisher: "University of Nebraska–Lincoln Extension"
	},
	"https://www.iloencyclopaedia.org/part-vi-16255/heat-and-cold/item/685-heat-exchange-through-clothing": {
		url: "https://www.ccohs.ca/oshanswers/phys_agents/cold/cold_working.html",
		title: "Cold Environments: Control Measures",
		note: "The guidance describes the roles of air between layers and protection against wind.",
		publisher: "Canadian Centre for Occupational Health and Safety"
	},
	"https://download.support.xerox.com/pub/docs/DocuPrint_100_100MX/userdocs/any-os/en/HelpfulFactsAboutPaper.pdf": {
		url: "https://www.papersizes.org/stock-types.htm",
		title: "US & North American Paper Stock Types With Uncut Sizes",
		note: "The table gives different uncut sizes for bond and offset papers.",
		publisher: "PaperSizes.org"
	},
	"https://download.support.xerox.com/pub/docs/NV_EA_DPS/userdocs/any-os/en/PaperGuide8": {
		url: "https://www.printing.org/library/glossary/12",
		title: "Printing Glossary: Basis weight",
		note: "Basis weight refers to a ream cut to the grade’s basic sheet size. The choice of basic size matters.",
		publisher: "PRINTING United Alliance"
	},
	"https://www.stle.org/files/TLTArchives/2025/12_December/Lubrication_Fundamentals.aspx": {
		url: "https://math.berkeley.edu/sites/default/files/bulk_6/Math53.Berkeley.pdf#page=17",
		title: "Math 53 Worksheets: Cross Products",
		note: "The pedal example relates torque to the crank length and the component of force perpendicular to the crank.",
		publisher: "University of California, Berkeley",
		year: null
	},
	"https://www.bis.org/statistics/tables_i_eer.pdf": {
		url: "https://www.bis.org/publications/qr/r-qt0603e.pdf",
		title: "The new BIS effective exchange rate indices",
		note: "The paper explains how trade weights combine bilateral rates and how relative prices enter real exchange rates. The historical weights are not current.",
		year: 2006
	},
	"https://extension.uga.edu/content/dam/extension-county-offices/fayette-county/4h/competitions/wildlife-judging-materials/FayetteWildlifeJudgingManual.pdf#page=91": {
		url: "https://extension.oregonstate.edu/catalog/em-9058-measuring-your-trees",
		title: "Measuring your trees",
		note: "The guide describes how to calculate basal area from stem cross sections and express it per acre.",
		publisher: "Oregon State University Extension Service"
	},
	"https://www.ipcc-nggip.iges.or.jp/faq/faq": {
		url: "https://www.ipcc.ch/site/assets/uploads/sites/4/2022/11/SRCCL_Annex-I-Glossary.pdf",
		title: "Climate Change and Land: Annex I, Glossary",
		note: "The glossary distinguishes carbon stored in a pool from the removal of carbon over time.",
		year: 2019
	},
	"https://gmn.imo.org/wp-content/uploads/2019/02/PP1-Guidelines-printed-version.pdf#page=72": {
		url: "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.194%2880%29.pdf#page=12",
		title: "Resolution MSC.194(80): Amendments to the International Convention for the Safety of Life at Sea",
		note: "The definition of deadweight uses displacement at a specified draft and water density, less the ship’s lightweight.",
		year: 2005
	},
	"https://www.census.gov/about/policies/quality/standards/appendixe2.html": {
		url: "https://www.census.gov/construction/c30/pdf/pr202504.pdf#page=2",
		title: "Monthly Construction Spending, April 2025",
		note: "A historical release illustrates the notation for a change whose confidence interval includes zero.",
		year: 2025
	},
	"https://www.hec.usace.army.mil/confluence/cwmsdocs/rsum/reservoir-operations/reservoir-operations-the-rules-58631745.html": {
		url: "https://www.hec.usace.army.mil/confluence/ResSimDocs/rs4um/reservoir-operations/reservoir-operations-the-rules",
		title: "Reservoir Operations: The Rules",
		note: "The water balance ties the change in storage to the difference between inflow and outflow."
	}
};
