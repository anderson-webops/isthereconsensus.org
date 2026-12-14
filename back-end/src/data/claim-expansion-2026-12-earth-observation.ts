import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T05:06:30.000Z";
const topicSlug = "earth-and-geoscience";

export const earthObservationClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-can-healthy-vegetation-look-red-in-a-satellite-image",
		title: "Why can healthy vegetation look red in a satellite image?",
		bottomLine: "The image may assign near-infrared measurements to red on the screen. Green leaves often reflect near-infrared strongly. This makes vegetation stand out even though it would not look red to your eyes.",
		stableCore: [
			"The same satellite measurements can be displayed with different band combinations.",
			"A color only has meaning in relation to the chosen bands, image scaling and scene conditions."
		],
		openQuestions: [
			"Which measurements were assigned to the red, green and blue channels?",
			"Was the image contrast adjusted across the whole scene or by band?"
		],
		whatWouldChangeMinds: ["Check the legend or recreate the display from the documented band combination."],
		misconceptions: ["Red can represent reflected near-infrared rather than actual red light or heat."],
		editorSummary: "False color can make invisible wavelengths visible as ordinary screen colors.",
		population: "Multispectral land images displayed with near-infrared in the red channel.",
		scope: "Explain the color convention without treating a hue as a universal land-cover label.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Appearance depends on the mapping, color balance and amount of vegetation in each pixel.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("How to Interpret a False-Color Satellite Image", "NASA Earth Observatory", undefined, "https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/", "", "Explains the assignment of measured wavelength bands to screen colors.", "technical_reference", "supports", checkedAt),
			researchSource("Why Is the Amazon Forest Red?", "NASA Earth Observatory", undefined, "https://science.nasa.gov/earth/earth-observatory/why-is-the-amazon-forest-red-83207/", "", "Shows an example in which near-infrared reflectance makes Amazon vegetation appear red.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-resampling-a-satellite-image-to-smaller-pixels-add-new-observed-detail",
		title: "Does resampling a satellite image to smaller pixels add new observed detail?",
		bottomLine: "No. Resampling places existing measurements on a different grid. A file can have 30-meter cells even if the sensor collected that band at 100-meter resolution. The smaller cells do not provide independent measurements of everything inside the original footprint.",
		stableCore: [
			"A change in grid can help align images from different bands or instruments.",
			"Interpolation can make an image appear smoother. A separate finer-resolution band can add information through fusion, but merely resampling one band cannot."
		],
		openQuestions: [
			"What native resolution did the instrument have in this band?",
			"Was the product resampled or combined with higher-resolution observations?"
		],
		whatWouldChangeMinds: ["Check native resolution and processing history before interpreting fine detail."],
		misconceptions: ["The output pixel size is not always the size of an independent observation."],
		editorSummary: "A smaller output grid can change representation without adding measured detail.",
		population: "Satellite rasters that have been resampled to a finer grid.",
		scope: "Distinguish grid spacing from the original band's resolving capability.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "The effective resolution also depends on the sensor footprint and processing.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("Landsat Band Designations", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/what-are-band-designations-landsat-satellites", "", "Identifies thermal bands acquired at 100 meters and distributed on a 30-meter grid.", "technical_reference", "supports", checkedAt),
			researchSource("Landsat 8", "U.S. Geological Survey", undefined, "https://www.usgs.gov/landsat-missions/landsat-8", "", "Documents different spatial resolutions for Landsat 8 sensors and bands.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-eight-day-satellite-revisit-mean-a-clear-image-every-eight-days",
		title: "Does an eight-day satellite revisit mean a clear image every eight days?",
		bottomLine: "No. It means the satellites have another opportunity to observe the area on their repeat schedule. An optical image can still be obscured by cloud or haze, and usable observations of a specific spot may be farther apart.",
		stableCore: [
			"Landsat 8 and 9 each repeat their main orbital paths every 16 days with their schedules offset.",
			"Coverage from overlapping paths can add opportunities at some locations. Image quality still depends on the conditions during the pass."
		],
		openQuestions: [
			"Did the satellite actually acquire an image of the location on the planned date?",
			"Was the area of interest clear, even if other parts of the image were cloudy?"
		],
		whatWouldChangeMinds: ["Check the scene dates and quality indicators over the exact location."],
		misconceptions: ["A revisit interval is not a guarantee of an unobstructed observation."],
		editorSummary: "Orbital opportunities and usable observations have different frequencies.",
		population: "Repeat-pass optical satellite imagery.",
		scope: "Distinguish orbital revisit from the effective series of clear observations.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Cloudiness, overlap and acquisition plans change the usable interval.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("Landsat 8 and 9 Revisit Time", "U.S. Geological Survey", undefined, "https://www.usgs.gov/media/images/landsat-8-and-9-revisit-time", "", "Shows the Landsat 8 and 9 repeat cycles and their offset.", "technical_reference", "supports", checkedAt),
			researchSource("Satellite Imagery", "U.S. Geological Survey", undefined, "https://www.usgs.gov/centers/eros/satellite-imagery", "", "Describes how repeat coverage helps work around cloud cover in practice.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "was-every-pixel-in-a-cloud-free-satellite-composite-taken-on-the-same-day",
		title: "Was every pixel in a cloud-free satellite composite taken on the same day?",
		bottomLine: "Often no. A cloud-free composite can combine clear measurements collected on different dates. One part of the map may come from a pass in June and another from a pass in July. Other methods summarize several clear observations per pixel.",
		stableCore: [
			"A composite's date label may describe the entire period it represents rather than one instant.",
			"A map made this way can be useful for seasonal patterns but may hide changes that happened between the contributing passes."
		],
		openQuestions: [
			"What date window and pixel-selection rule did the product use?",
			"Can the date or number of observations contributing to a location be checked?"
		],
		whatWouldChangeMinds: ["Read the product metadata and inspect individual scenes when event timing matters."],
		misconceptions: ["A seamless image is not necessarily a snapshot."],
		editorSummary: "A composite can assemble or summarize pixels gathered at different times.",
		population: "Optical satellite composites built from repeated passes.",
		scope: "Distinguish dated observations and period-wide image composites.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Cloud masks, missing pixels and the choice of date window influence what can be shown.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("Landscape Change Monitoring System Methods", "U.S. Forest Service", undefined, "https://data.fs.usda.gov/geodata/rastergateway/LCMS/LCMS_v2022-8_Methods.pdf", "", "Documents selecting representative unmasked observations within a period for each pixel.", "technical_reference", "supports", checkedAt),
			researchSource("Landsat Collection 2 Quality Assessment Bands", "U.S. Geological Survey", undefined, "https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands", "", "Describes quality flags for clouds and shadows used to identify potentially unsuitable pixels.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-satellite-surface-reflectance-the-same-as-the-signal-measured-above-the-atmosphere",
		title: "Is satellite surface reflectance the same as the signal measured above the atmosphere?",
		bottomLine: "No. The sensor observes light after it has traveled through the atmosphere. A surface reflectance product estimates what the surface contributed by accounting for effects such as scattering and absorption.",
		stableCore: [
			"Top-of-atmosphere and surface reflectance are separate processing levels even for the same pass.",
			"Correction makes observations more comparable, but cloud, aerosols or unusual surfaces can still leave unreliable pixels."
		],
		openQuestions: [
			"Does the product report at-sensor radiance, top-of-atmosphere reflectance or estimated surface reflectance?",
			"What quality flags apply at the location?"
		],
		whatWouldChangeMinds: ["Compare the actual processing level and quality metadata before interpreting changes across dates."],
		misconceptions: ["Atmospheric correction is an estimate, not a direct measurement from the ground."],
		editorSummary: "Surface reflectance estimates account for atmospheric effects present in the satellite signal.",
		population: "Optical satellite reflectance products at different processing levels.",
		scope: "Separate top-of-atmosphere quantities from estimated surface reflectance.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Accuracy depends on the atmospheric correction and observation quality.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("Landsat Collection 2 Surface Reflectance", "U.S. Geological Survey", undefined, "https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-reflectance", "", "Explains the correction of atmospheric effects in Landsat surface reflectance.", "technical_reference", "supports", checkedAt),
			researchSource("Landsat Collection 2 Level-2 Science Products", "U.S. Geological Survey", undefined, "https://www.usgs.gov/landsat-missions/landsat-collection-2-level-2-science-products", "", "Shows the same scene as separate top-of-atmosphere and surface reflectance products.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-high-ndvi-number-directly-measure-how-much-plant-mass-is-there",
		title: "Does a high NDVI number directly measure how much plant mass is there?",
		bottomLine: "No. NDVI compares reflected red and near-infrared light. It is useful for describing vegetation greenness, but it does not weigh plants. In very dense vegetation the index can change little even if biomass still varies.",
		stableCore: [
			"The index can respond to the amount of green vegetation, its condition and the exposed soil within a pixel.",
			"A biomass estimate requires additional evidence or a model calibrated for the vegetation and setting of interest."
		],
		openQuestions: [
			"Are the sites dominated by similar vegetation types and soil backgrounds?",
			"Has the index been calibrated against actual biomass measurements for this purpose?"
		],
		whatWouldChangeMinds: ["Compare NDVI with field biomass or another suitable independent measure in the same setting."],
		misconceptions: ["Doubling an NDVI value does not mean doubling biomass."],
		editorSummary: "NDVI is a spectral greenness indicator, not a direct biomass measurement.",
		population: "Vegetation observations based on reflected red and near-infrared light.",
		scope: "Distinguish NDVI from field measurements of vegetation mass.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Soil differences, season and saturation under dense cover can weaken comparisons.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("Landsat Normalized Difference Vegetation Index", "U.S. Geological Survey", undefined, "https://www.usgs.gov/landsat-missions/landsat-normalized-difference-vegetation-index", "", "Defines the Landsat NDVI calculation from red and near-infrared reflectance.", "technical_reference", "supports", checkedAt),
			researchSource("NDVI, the Foundation for Remote Sensing Phenology", "U.S. Geological Survey", undefined, "https://www.usgs.gov/special-topics/remote-sensing-phenology/science/ndvi-foundation-remote-sensing-phenology", "", "Describes saturation in dense vegetation and sensitivity to background soil color.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-a-radar-satellite-image-land-at-night-and-through-clouds",
		title: "Can a radar satellite image land at night and through clouds?",
		bottomLine: "Yes. Synthetic aperture radar sends microwave pulses and records their echoes, so it does not require sunlight. At common radar wavelengths, ordinary clouds usually do not block the observation the way they block a visible-light image.",
		stableCore: [
			"Radar and optical instruments record different things. Radar brightness describes the strength of microwave returns rather than visible color.",
			"Radar still has limits. Wavelength, rain and viewing geometry can affect which features are detectable."
		],
		openQuestions: [
			"What radar band and acquisition mode were used?",
			"Did the instrument actually collect data over the site at that time?"
		],
		whatWouldChangeMinds: ["Check the sensor and pass metadata rather than assuming coverage just because the technology can observe in darkness."],
		misconceptions: ["Radar does not need moonlight or a flash of visible light to collect an image."],
		editorSummary: "Active microwave imaging can work in darkness and through many clouds.",
		population: "Earth-observing synthetic aperture radar imagery.",
		scope: "Explain typical cloud and nighttime capability without implying unlimited visibility.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Some atmospheric conditions and terrain geometry can impair the resulting image.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("SAR 101", "NOAA Center for Satellite Applications and Research", undefined, "https://star.nesdis.noaa.gov/socd/mecb/sar/SAR101.php", "", "Describes active microwave illumination and operation at night and through cloud.", "technical_reference", "supports", checkedAt),
			researchSource("Get to Know SAR", "NASA", undefined, "https://science.nasa.gov/mission/nisar/get-to-know-sar/", "", "Explains pulse transmission and reception to generate radar imagery.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-bright-spot-in-a-radar-image-mean-the-surface-was-bright-in-sunlight",
		title: "Does a bright spot in a radar image mean the surface was bright in sunlight?",
		bottomLine: "No. It means a relatively strong radar echo returned to the sensor. Rough surfaces or some building shapes can send a strong echo back. Smooth water can look dark because much of the signal reflects away from the radar.",
		stableCore: [
			"The return depends on wavelength, angle, roughness and the material's electrical properties.",
			"The same object can change brightness between radar images taken from different viewing directions."
		],
		openQuestions: [
			"Are the images using the same viewing direction, wavelength and scale?",
			"What surfaces or shapes might reflect radar toward the sensor?"
		],
		whatWouldChangeMinds: ["Compare radar observations from several angles and check optical imagery or field observations if the surface type matters."],
		misconceptions: ["Radar intensity is not the same as optical brightness or temperature."],
		editorSummary: "A bright radar pixel represents a strong microwave return under a particular viewing setup.",
		population: "Radar backscatter images of land and water surfaces.",
		scope: "Distinguish electromagnetic backscatter from visual appearance.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Several different surface properties can produce similar radar brightness.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("Get to Know SAR", "NASA", undefined, "https://science.nasa.gov/mission/nisar/get-to-know-sar/", "", "Describes the dependence of radar brightness on surface geometry, roughness and electrical properties.", "technical_reference", "supports", checkedAt),
			researchSource("SAR 101", "NOAA Center for Satellite Applications and Research", undefined, "https://star.nesdis.noaa.gov/socd/mecb/sar/SAR101.php", "", "Explains reflectivity in spaceborne SAR imagery.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-an-insar-displacement-map-show-only-vertical-ground-movement",
		title: "Does an InSAR displacement map show only vertical ground movement?",
		bottomLine: "No. A single viewing direction measures the part of the movement toward or away from the satellite. Vertical and horizontal motion can both contribute. Motion mostly across that line of sight can be hard to see.",
		stableCore: [
			"Radar images collected at different times can be compared to identify a change in distance between the ground and the sensor.",
			"A second viewing direction or a ground-based position measurement can help separate components of motion."
		],
		openQuestions: [
			"What viewing direction and dates were used?",
			"Do other observations constrain motion in directions a single view cannot resolve?"
		],
		whatWouldChangeMinds: ["Compare the projected displacement with independent measurements or another orbit direction before describing it as uplift or subsidence."],
		misconceptions: ["An apparent low signal can occur even where substantial motion is mostly perpendicular to the view."],
		editorSummary: "Single-view InSAR measures projected displacement, not the full motion vector.",
		population: "Satellite radar interferograms used to study ground motion.",
		scope: "Explain line-of-sight measurement rather than assuming purely vertical movement.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Atmospheric artifacts and loss of a coherent radar signal can also limit interpretation.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("How to Interpret an Interferogram", "U.S. Geological Survey", undefined, "https://www.usgs.gov/observatories/hvo/news/volcano-watch-its-all-about-perspective-how-interpret-interferogram", "", "Explains why a sideways-looking satellite sees only part of ground motion and how different views compare.", "technical_reference", "supports", checkedAt),
			researchSource("InSAR: Satellite-Based Technique Captures Overall Deformation Picture", "U.S. Geological Survey", undefined, "https://www.usgs.gov/programs/VHP/insar-satellite-based-technique-captures-overall-deformation-picture", "", "Describes how repeated measurements reveal movement toward or away from the satellite.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-every-lidar-elevation-raster-show-the-tops-of-trees-and-buildings",
		title: "Does every lidar elevation raster show the tops of trees and buildings?",
		bottomLine: "No. Lidar returns can include trees, rooftops and ground. A bare-earth model keeps the estimated ground surface and removes above-ground objects. A surface model can instead represent the upper surface including trees and structures.",
		stableCore: [
			"A lidar point cloud may contain more than one return from a laser pulse. A raster is a separately processed product.",
			"The product name and metadata matter because an elevation value can represent different surfaces."
		],
		openQuestions: [
			"Is the file labeled as a surface model or a bare-earth model?",
			"How were classified returns and areas with few ground points handled?"
		],
		whatWouldChangeMinds: ["Compare the raster's documentation and classified point cloud to identify the surface represented."],
		misconceptions: ["A lidar-derived map is not necessarily a map of the highest visible surface."],
		editorSummary: "Lidar returns support different elevation products for distinct purposes.",
		population: "Elevation rasters made from airborne lidar.",
		scope: "Distinguish above-ground features, bare terrain and raw observations.",
		excludedEvidence: ["Exclude interpretations that treat a processed map or proxy as direct evidence of conditions the sensor does not measure."],
		uncertainty: "Dense vegetation or sparse ground returns can reduce confidence in terrain estimates.",
		searchDatabases: ["Earth observation mission documentation, sensor methods and public product specifications"],
		sources: [
			researchSource("What Is the Difference Between Lidar Data and a Digital Elevation Model?", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/what-difference-between-lidar-data-and-a-digital-elevation-model-dem", "", "Explains that a point cloud contains multiple kinds of features and can be filtered to make a bare-earth model.", "technical_reference", "supports", checkedAt),
			researchSource("Lidar Base Specification Version 1.0", "U.S. Geological Survey", 2012, "https://pubs.usgs.gov/tm/11b4/Version1.0/TM11-B4.pdf", "", "Defines digital surface models and bare-earth elevation products.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
