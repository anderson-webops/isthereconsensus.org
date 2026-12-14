import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:35:08.000Z";
const topicSlug = "oceans-and-marine-science";

export const oceanMappingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-do-depth-sounders-halve-the-distance-a-sound-pulse-traveled",
		title: "Why do depth sounders halve the distance a sound pulse traveled?",
		bottomLine: "The clock runs while sound travels down to the bottom and back up to the instrument. For an echo straight below the instrument, the bottom is roughly half the total distance the sound traveled. Converting the time to a distance also requires the speed of sound in the water.",
		stableCore: [
			"An angled beam measures distance along its path, which is not the same as vertical depth.",
			"The instrument’s position below the water surface also matters when reporting a depth from the surface."
		],
		openQuestions: [
			"Is the echo nearly vertical or from an angled beam?",
			"Does the quoted depth refer to the instrument or to a water-level reference?"
		],
		whatWouldChangeMinds: ["Check the echo timing, beam geometry and reference used to compute the reported depth."],
		misconceptions: ["The measured time is not the time for just the downward leg."],
		editorSummary: "One depth reading starts with the round trip of a sound pulse.",
		population: "Conventional acoustic bathymetric measurements.",
		scope: "Explain the round-trip calculation in the simple vertical case.",
		excludedEvidence: ["Exclude using a straight-line approximation to interpret all beams or survey conditions."],
		uncertainty: "Water variation and echo identification affect the conversion to depth.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("Multibeam Sonar", "NOAA Ocean Exploration", 2020, "https://oceanexplorer.noaa.gov/technology/sonar-multibeam/", "", "Describes converting the two-way travel time and sound speed into a depth measurement.", "technical_reference", "supports", checkedAt),
			researchSource("What Is Bathymetry?", "NOAA Ocean Exploration", undefined, "https://oceanexplorer.noaa.gov/ocean-fact/bathymetry/", "", "Explains how modern echo sounders obtain bathymetric measurements.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-does-water-temperature-matter-when-sonar-measures-depth",
		title: "Why does water temperature matter when sonar measures depth?",
		bottomLine: "Sound travels at different speeds in different water conditions. A layer with a different temperature can change both the travel time and the path of an angled pulse. Salt content and pressure also matter, so surveyors account for how sound speed varies with depth.",
		stableCore: [
			"The same echo time can imply different distances depending on the water.",
			"A pulse can bend when it crosses layers in which sound moves at different speeds."
		],
		openQuestions: [
			"Did conditions change between the surface and bottom?",
			"Was the water-column profile appropriate for the area and time of the survey?"
		],
		whatWouldChangeMinds: ["Compare the depths with and without corrections based on measured water-column conditions."],
		misconceptions: ["A single sound speed is not a universal conversion factor for all seawater."],
		editorSummary: "Depth estimates depend on the speed and path of sound through the water column.",
		population: "Acoustic depth surveys in water with varying temperature, salinity and pressure.",
		scope: "Explain why water-column corrections matter.",
		excludedEvidence: ["Exclude prescribing survey procedures or instrument settings."],
		uncertainty: "The effect depends on local conditions and beam geometry.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("Hydrographic Survey Equipment", "NOAA Office of Coast Survey", undefined, "https://nauticalcharts.noaa.gov/learn/hydrographic-survey-equipment.html", "", "Describes sound refraction and surveys that account for conductivity, pressure and temperature.", "technical_reference", "supports", checkedAt),
			researchSource("Nautical Charts Tutorial: Tools of the Hydrographer", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/education/tutorial_nautical_charts/nautical_charts06_tools_6b.html", "", "Shows how a sharp temperature change can distort acoustic mapping results.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-multibeam-sonar-only-measure-depth-directly-below-the-ship",
		title: "Does multibeam sonar only measure depth directly below the ship?",
		bottomLine: "No. The beams fan out to either side as well as downward, giving a strip of depth measurements. A single-beam survey generally samples a narrower track. The wider strip still covers only part of the seafloor on each pass.",
		stableCore: [
			"Depth samples in the strip come from different beam angles.",
			"A survey map can combine many successive strips and passes."
		],
		openQuestions: [
			"Was the area measured with a single beam or a multibeam system?",
			"Does the published coverage show gaps between passes?"
		],
		whatWouldChangeMinds: ["Check the survey footprint rather than inferring coverage from the position of the ship alone."],
		misconceptions: ["The track of a ship does not show the full width of its multibeam coverage."],
		editorSummary: "A multibeam pass samples a swath, not just a line.",
		population: "Shipboard echo sounding used for bathymetric mapping.",
		scope: "Describe the footprint of single- and multibeam methods.",
		excludedEvidence: ["Exclude predicting the coverage width for a specific survey."],
		uncertainty: "Coverage depends on water depth, equipment and settings.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("Multibeam Sonar", "NOAA Ocean Exploration", 2020, "https://oceanexplorer.noaa.gov/technology/sonar-multibeam/", "", "Explains how simultaneously emitted beams form a fan-shaped swath.", "technical_reference", "supports", checkedAt),
			researchSource("Hydrographic Survey Equipment", "NOAA Office of Coast Survey", undefined, "https://nauticalcharts.noaa.gov/learn/hydrographic-survey-equipment.html", "", "Describes the use of multibeam echosounders for broad seafloor coverage.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-one-sonar-map-show-different-detail-in-shallow-and-deep-water",
		title: "Can one sonar map show different detail in shallow and deep water?",
		bottomLine: "Yes. The farther a beam travels, the larger the patch of bottom it usually covers. From the same shipboard instrument, readings can therefore show finer features in shallow water than in deep water, even if both areas are drawn with equally small pixels.",
		stableCore: [
			"A larger footprint makes it harder to distinguish nearby small features.",
			"The map’s pixel spacing can be chosen during processing and need not equal the instrument’s resolving power."
		],
		openQuestions: [
			"How far was the instrument from the bottom in each area?",
			"Does the product document the spacing or footprint of the original measurements?"
		],
		whatWouldChangeMinds: ["Compare the survey methods and the size of measured features before interpreting differences in detail."],
		misconceptions: ["Equally small map pixels do not ensure equally fine data."],
		editorSummary: "A sonar’s distance from the bottom affects the detail it can resolve.",
		population: "Shipboard multibeam bathymetry over varying depths.",
		scope: "Explain why spatial detail can vary within one survey.",
		excludedEvidence: ["Exclude assigning a universal resolution by depth."],
		uncertainty: "Processing, beam geometry and seafloor slope also affect the detail visible.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("Multibeam Sonar", "NOAA Ocean Exploration", 2020, "https://oceanexplorer.noaa.gov/technology/sonar-multibeam/", "", "Explains the usual loss of resolution as depth increases for a surface survey.", "technical_reference", "supports", checkedAt),
			researchSource("The GEBCO_2024 Grid", "General Bathymetric Chart of the Oceans", 2024, "https://www.gebco.net/data-products-gridded-bathymetry-data/gebco2024-grid", "", "Warns that grid spacing can differ substantially from source measurement resolution.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-bright-sonar-backscatter-image-show-shallower-water",
		title: "Does a bright sonar backscatter image show shallower water?",
		bottomLine: "Not necessarily. Backscatter represents the strength of the returned echo. A depth map uses the echo’s travel time and geometry. Hard or rough material often gives a strong return, but echo strength also depends on factors such as the viewing angle.",
		stableCore: [
			"One survey can produce both depth and backscatter maps.",
			"A strong echo can help identify changes in the bottom, but it cannot uniquely identify the material."
		],
		openQuestions: [
			"Is the image showing depth, relief shading or echo intensity?",
			"Have viewing geometry or direct observations been used to check the interpretation?"
		],
		whatWouldChangeMinds: ["Compare the backscatter with the depth layer and, where available, images or samples of the bottom."],
		misconceptions: ["A brighter patch in a backscatter layer is not a depth reading."],
		editorSummary: "Echo strength describes how sound returns; travel time helps determine depth.",
		population: "Acoustic depth and backscatter images of the seafloor.",
		scope: "Distinguish two map products derived from sonar returns.",
		excludedEvidence: ["Exclude identifying specific sediments from brightness alone."],
		uncertainty: "Instrument settings, beam angle and bottom properties can all affect intensity.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("Multibeam Sonar", "NOAA Ocean Exploration", 2020, "https://oceanexplorer.noaa.gov/technology/sonar-multibeam/", "", "Distinguishes travel-time bathymetry from backscatter intensity and describes visual corroboration.", "technical_reference", "supports", checkedAt),
			researchSource("How Does Backscatter Help Us Understand the Sea Floor?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/backscatter.html", "", "Explains how materials can give stronger or weaker echo returns.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-laser-from-an-aircraft-measure-depth-underwater",
		title: "Can a laser from an aircraft measure depth underwater?",
		bottomLine: "Yes, in suitable shallow water. Bathymetric lidar uses green light that can pass through the water and return from the bottom. Murky water or greater depth can weaken the return until the bottom can no longer be measured reliably.",
		stableCore: [
			"A system may use a separate return to locate the water surface.",
			"Conventional land-mapping lidar does not necessarily provide an underwater depth."
		],
		openQuestions: [
			"Was the sensor designed for bathymetry?",
			"Was there enough light returning from the bottom to distinguish it from the water surface?"
		],
		whatWouldChangeMinds: ["Check the sensor type, local conditions and documented survey coverage."],
		misconceptions: ["A lidar survey of the coast does not automatically include depth measurements offshore."],
		editorSummary: "Green-light bathymetric lidar can map the bottom in shallow water when the return is usable.",
		population: "Airborne lidar for nearshore and inland-water bathymetry.",
		scope: "Explain why green light is used and why records can have gaps.",
		excludedEvidence: ["Exclude assuming a fixed maximum depth across water conditions."],
		uncertainty: "Turbidity, surface conditions and bottom reflectivity affect usable coverage.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("What Is Lidar?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/facts/lidar.html", "", "Distinguishes topographic near-infrared lidar from green-light bathymetric lidar.", "technical_reference", "supports", checkedAt),
			researchSource("Surveying and Mapping Projects in U.S. Waters: Description of the Proposed Action", "NOAA National Ocean Service", 2025, "https://cdn.oceanservice.noaa.gov/oceanserviceprod/about/environmental-compliance/final-peis/Chapter%202%20Description%20of%20the%20Proposed%20Action%20and%20the%20Alternatives.pdf", "", "Describes separate returns and the effects of water clarity and surface conditions.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-satellites-measure-deep-seafloor-depth-by-seeing-through-the-ocean",
		title: "Do satellites measure deep seafloor depth by seeing through the ocean?",
		bottomLine: "No. A radar altimeter measures the height of the sea surface. Scientists can use small variations in that height to infer gravity variations, which can help estimate broad seafloor shapes. A ship’s sonar, in contrast, records a return that has reached the bottom.",
		stableCore: [
			"Large underwater features can leave clues in the gravity field that shapes the sea surface.",
			"Global grids can blend those clues with direct depth measurements where surveys exist."
		],
		openQuestions: [
			"Does the dataset use satellite-derived gravity or a direct sonar sounding in this area?",
			"Is the feature large enough for the underlying data to resolve?"
		],
		whatWouldChangeMinds: ["Use available direct surveys to check the shape and detail of features predicted from gravity."],
		misconceptions: ["A bathymetry product described as satellite-derived is not necessarily a picture of the bottom."],
		editorSummary: "Satellite gravity helps estimate broad bottom shapes; sonar measures depth more directly.",
		population: "Deep-ocean bathymetry inferred from satellite radar altimetry.",
		scope: "Distinguish indirect gravity estimates from direct depth sounding.",
		excludedEvidence: ["Exclude optically estimating bottom depth in clear shallow water."],
		uncertainty: "The reliability of individual predictions depends on feature scale and available soundings.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("Frequently Asked Questions", "General Bathymetric Chart of the Oceans", undefined, "https://www.gebco.net/about-us/faq", "", "Explains predicted bathymetry from satellite-derived gravity in areas with sparse soundings.", "technical_reference", "supports", checkedAt),
			researchSource("Multibeam Sonar", "NOAA Ocean Exploration", 2020, "https://oceanexplorer.noaa.gov/technology/sonar-multibeam/", "", "Describes the separate direct acoustic measurement of seafloor depth.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-complete-seafloor-map-mean-every-place-was-surveyed",
		title: "Does a complete seafloor map mean every place was surveyed?",
		bottomLine: "No. A global grid can show a depth value everywhere by filling gaps between measurements with estimates. The smooth colors of the finished map do not show which values came from a survey and which were predicted.",
		stableCore: [
			"Some maps provide a separate layer that identifies the source behind each cell.",
			"A mapped area can contain a mixture of direct measurements, earlier grids and estimates."
		],
		openQuestions: [
			"Does the map include a source-type or measured-only layer?",
			"Do the cells in question have a nearby direct observation?"
		],
		whatWouldChangeMinds: ["Check the source grid and available surveys before treating a mapped value as measured."],
		misconceptions: ["A seamless map is not proof of seamless survey coverage."],
		editorSummary: "Global map coverage and direct measurement coverage are different.",
		population: "Global seafloor elevation grids that blend observations and predictions.",
		scope: "Explain how unsurveyed areas can still appear on maps.",
		excludedEvidence: ["Exclude estimating current global survey coverage from the presence of colors alone."],
		uncertainty: "Source classifications can differ across grid editions.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("The GEBCO_2024 Grid", "General Bathymetric Chart of the Oceans", 2024, "https://www.gebco.net/data-products-gridded-bathymetry-data/gebco2024-grid", "", "Documents the separate Type Identifier grid and the codes for measured and predicted inputs.", "technical_reference", "supports", checkedAt),
			researchSource("GEBCO Web Map Service", "General Bathymetric Chart of the Oceans", undefined, "https://www.gebco.net/data-products/gebco-web-services/web-map-service", "", "Describes the measured-only display and the layers available alongside the global map.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-smaller-seafloor-map-cell-automatically-mean-a-better-depth-measurement",
		title: "Does a smaller seafloor map cell automatically mean a better depth measurement?",
		bottomLine: "No. Cell size is how closely spaced the values are in the published grid. A mapmaker can place estimates in more cells without collecting better measurements. Small pixels do not tell you how precisely the depth was observed.",
		stableCore: [
			"A grid may have finer or coarser spacing than the data used to make it.",
			"Spatial detail and accuracy of the depth value are separate questions."
		],
		openQuestions: [
			"How closely spaced were the underlying measurements?",
			"How were cells without direct measurements filled?"
		],
		whatWouldChangeMinds: ["Compare source survey coverage and reported uncertainty rather than just grid dimensions."],
		misconceptions: ["A high-resolution display can still portray poorly constrained depth estimates."],
		editorSummary: "Grid spacing is a property of the published product, not a grade for its measurements.",
		population: "Gridded seafloor datasets at different cell spacings.",
		scope: "Distinguish source resolution, grid spacing and depth accuracy.",
		excludedEvidence: ["Exclude assuming a specific error from pixel dimensions alone."],
		uncertainty: "Input sources and uncertainty can vary substantially within a single grid.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("The GEBCO_2024 Grid", "General Bathymetric Chart of the Oceans", 2024, "https://www.gebco.net/data-products-gridded-bathymetry-data/gebco2024-grid", "", "Explicitly distinguishes resolution of the interpolated grid from underlying measured data.", "technical_reference", "supports", checkedAt),
			researchSource("Frequently Asked Questions", "General Bathymetric Chart of the Oceans", undefined, "https://www.gebco.net/about-us/faq", "", "Explains why an evenly spaced grid contains estimated values between observations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-new-nautical-chart-mean-all-the-depths-were-recently-measured",
		title: "Does a new nautical chart mean all the depths were recently measured?",
		bottomLine: "No. A new chart can combine measurements from many surveys, some much older than the chart itself. The publication date tells you when the chart was issued, not when the bottom was measured at each spot.",
		stableCore: [
			"Older and newer surveys can differ in positioning, coverage and equipment.",
			"One chart may incorporate updates in some places without replacing the entire underlying depth record."
		],
		openQuestions: [
			"What is the source survey date for the area being viewed?",
			"Does the chart or its metadata describe the quality or age of the depth data?"
		],
		whatWouldChangeMinds: ["Consult the chart’s survey source information to distinguish updated areas from retained soundings."],
		misconceptions: ["A newly issued map does not imply a newly surveyed bottom."],
		editorSummary: "Chart publication dates and survey dates describe separate events.",
		population: "U.S. nautical charts compiled from hydrographic surveys.",
		scope: "Explain publication and survey dates without advising on a voyage.",
		excludedEvidence: ["Exclude determining real-world safe clearance from this general explanation."],
		uncertainty: "Survey age alone is not a complete assessment of measurement quality.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("What Does the Age of the Survey Mean for Nautical Charts?", "NOAA Office of Coast Survey", 2015, "https://nauticalcharts.noaa.gov/updates/what-does-the-age-of-the-survey-mean-for-nautical-charts/", "", "Gives examples of different survey ages and methods within the same current chart.", "technical_reference", "supports", checkedAt),
			researchSource("How Do We Make Nautical Charts?", "NOAA National Ocean Service", undefined, "https://oceanservice.noaa.gov/navigation/making-nautical-charts.html", "", "Describes how agencies combine hydrographic and other data to produce charts.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-ocean-ctd-count-how-much-salt-is-in-a-water-sample",
		title: "Does an ocean CTD count how much salt is in a water sample?",
		bottomLine: "No. The instrument measures how readily the water conducts electricity, along with temperature and pressure. Oceanographers use those readings to calculate salinity. Temperature matters because water with the same salt content can conduct electricity differently when it warms or cools.",
		stableCore: [
			"The salinity reading is derived from multiple measurements.",
			"A profile records conditions through the water column and need not collect a bottle at each depth."
		],
		openQuestions: [
			"Were conductivity, temperature and pressure measured together?",
			"Which salinity convention does the dataset use?"
		],
		whatWouldChangeMinds: ["Check instrument calibration and compare with suitable reference samples if needed."],
		misconceptions: ["A salinity value is not obtained by weighing salt removed from each profile reading."],
		editorSummary: "A CTD derives salinity from electrical conductivity, temperature and pressure.",
		population: "Shipboard conductivity-temperature-depth profiling.",
		scope: "Distinguish measured signals from calculated salinity.",
		excludedEvidence: ["Exclude using an ocean salinity conversion for arbitrary mixtures without checking applicability."],
		uncertainty: "Sensor calibration and conversion conventions affect comparisons.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("What Does CTD Stand For?", "NOAA Ocean Exploration", undefined, "https://oceanexplorer.noaa.gov/ocean-fact/ctd/", "", "Explains how the three sensor readings are used to derive salinity and depth.", "technical_reference", "supports", checkedAt),
			researchSource("Hydrographic Survey Equipment", "NOAA Office of Coast Survey", undefined, "https://nauticalcharts.noaa.gov/learn/hydrographic-survey-equipment.html", "", "Describes the integrated conductivity, pressure and temperature sensors.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-satellite-salinity-maps-show-how-salty-the-ocean-is-at-depth",
		title: "Do satellite salinity maps show how salty the ocean is at depth?",
		bottomLine: "No. Microwave sensors such as the instrument on NASA’s Aquarius mission infer salinity near the surface from radiation emitted by the water. To see how saltiness changes much farther down, scientists use instruments that sample through the water column.",
		stableCore: [
			"Satellite retrievals account for how water temperature affects the signal.",
			"Signals from land can interfere with nearby ocean estimates."
		],
		openQuestions: [
			"Does the map specify sea surface salinity or a particular depth?",
			"Are there direct water-column measurements near the satellite observation?"
		],
		whatWouldChangeMinds: ["Compare a surface estimate with a depth profile before describing subsurface salinity."],
		misconceptions: ["A map of the sea surface is not a map of the whole water column."],
		editorSummary: "Satellite microwave salinity describes near-surface water; profiling instruments measure deeper variations.",
		population: "Microwave satellite estimates of surface ocean salinity and in-water profiles.",
		scope: "Distinguish the near-surface remote estimate from a profile at depth.",
		excludedEvidence: ["Exclude assuming that surface conditions continue to the seafloor."],
		uncertainty: "Land, sampling footprint and retrieval conditions can affect surface estimates.",
		searchDatabases: ["Public NOAA ocean exploration and hydrographic documentation, NASA Earth observations, and GEBCO technical references"],
		sources: [
			researchSource("A Measure of Salt", "NASA Earth Observatory", 2012, "https://science.nasa.gov/earth/earth-observatory/a-measure-of-salt-78250/", "", "Explains how Aquarius estimates near-surface salinity and why nearby land can distort readings.", "technical_reference", "supports", checkedAt),
			researchSource("What Does CTD Stand For?", "NOAA Ocean Exploration", undefined, "https://oceanexplorer.noaa.gov/ocean-fact/ctd/", "", "Describes the complementary measurements taken through the water column.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
