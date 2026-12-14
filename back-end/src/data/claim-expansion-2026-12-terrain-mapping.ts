import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:22:17.000Z";
const topicSlug = "earth-and-geoscience";

export const terrainMappingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-every-closed-contour-line-show-a-hill",
		title: "Does every closed contour line show a hill?",
		bottomLine: "No. A closed loop can circle high ground or a depression. On USGS maps, short tick marks on a depression contour point toward the lower ground inside the loop. Elevation labels and the map legend help confirm which landform is shown.",
		stableCore: [
			"A contour joins locations of equal elevation.",
			"On a hill, successive contours usually rise toward the center."
		],
		openQuestions: [
			"Does the loop have inward tick marks?",
			"Do the labeled elevations rise or fall toward the center?"
		],
		whatWouldChangeMinds: ["Check the contour symbols and nearby elevations together."],
		misconceptions: ["A closed loop alone does not establish that the enclosed ground is higher."],
		editorSummary: "A contour joins locations of equal elevation.",
		population: "Topographic maps using elevation contours.",
		scope: "Distinguish hills from depressions by map symbols and elevation labels.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "Symbol conventions can differ across map series.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("US Topo Map Symbol Guide", "U.S. Geological Survey", undefined, "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide", "", "Describes elevation contours and the meanings of map symbols.", "technical_reference", "supports", checkedAt),
			researchSource("FGDC Digital Cartographic Standard for Geologic Map Symbolization: Topographic and Bathymetric Contours", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/tm/2006/11A02/FGDCgeostdTM11A2web_Sec30.pdf", "", "Defines hachures as ticks used to identify closed areas of lower elevation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-contour-lines-often-make-a-v-where-they-cross-a-stream",
		title: "Why do contour lines often make a V where they cross a stream?",
		bottomLine: "On a sloping valley floor, you have to move upstream to find the same elevation as the contour on the valley sides. That bends the contour into a V or U pointing upstream. Water flows the other way, toward lower elevations.",
		stableCore: [
			"The contour follows a level, not the course of the stream.",
			"The V can be rounded or hard to see in low-relief terrain."
		],
		openQuestions: [
			"Do the shapes cross a mapped stream or valley?",
			"Do contour elevations drop in the inferred downstream direction?"
		],
		whatWouldChangeMinds: ["Use the shape with elevation labels and the stream network to check the direction."],
		misconceptions: ["The tip of a contour V crossing a stream generally points upstream, not downstream."],
		editorSummary: "The contour follows a level, not the course of the stream.",
		population: "Topographic contours crossing stream valleys.",
		scope: "Explain the shape of equal-height lines across a sloping valley.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "A coarse contour interval can hide a small or shallow valley.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("Geologic Map and Topographic Profile Basics", "Wenatchee Valley College", undefined, "https://geol.wvc.edu/G101OCL/Basics/mapkey.html", "", "States that contours bend upstream when crossing a valley.", "technical_reference", "supports", checkedAt),
			researchSource("US Topo Map Symbol Guide", "U.S. Geological Survey", undefined, "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide", "", "Explains that contour lines connect points at equal elevation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-highest-contour-line-give-the-exact-height-of-a-summit",
		title: "Does the highest contour line give the exact height of a summit?",
		bottomLine: "Usually no. The highest closed contour marks one elevation around the summit. The top may rise above that line without reaching the elevation of the next contour. A labeled summit elevation or a suitable survey can provide a more specific value.",
		stableCore: [
			"A contour interval describes the elevation step between lines.",
			"A narrow peak can be missed or simplified on a map."
		],
		openQuestions: [
			"Is there a separate spot height at the summit?",
			"What is the map’s contour interval?"
		],
		whatWouldChangeMinds: ["Use a labeled spot elevation or survey instead of treating the highest line as the summit height."],
		misconceptions: ["The highest contour’s label is an elevation on the contour, not automatically the elevation of the peak."],
		editorSummary: "A contour interval describes the elevation step between lines.",
		population: "Topographic maps showing summits and closed contours.",
		scope: "Distinguish a summit elevation from the highest mapped contour.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "Map scale and the source survey affect how well a small summit is represented.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("Finding Your Way With Map and Compass", "U.S. Geological Survey", 2001, "https://pubs.usgs.gov/fs/2001/0035/", "", "Defines the contour interval and where to find it on a map.", "technical_reference", "supports", checkedAt),
			researchSource("Geologic Map and Topographic Profile Basics", "Wenatchee Valley College", undefined, "https://geol.wvc.edu/G101OCL/Basics/mapkey.html", "", "Explains why a topographic profile’s high point can lie between contour elevations.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-one-meter-elevation-grid-mean-each-height-is-accurate-to-one-meter",
		title: "Does a one-meter elevation grid mean each height is accurate to one meter?",
		bottomLine: "No. One meter describes the horizontal spacing of the grid. Height accuracy is evaluated separately by comparing mapped heights with reliable reference elevations. Even when a dataset reports a typical vertical error, individual locations can differ more.",
		stableCore: [
			"Grid spacing describes how closely the height estimates are laid out.",
			"Vertical accuracy depends on the original data and how the surface was made."
		],
		openQuestions: [
			"Does the specification give spacing, vertical error, or both?",
			"What terrain and land cover were included in the accuracy checks?"
		],
		whatWouldChangeMinds: ["Read the vertical accuracy statement separately from the grid cell size."],
		misconceptions: ["A one-meter grid is not a guarantee that every height is within one meter of the ground."],
		editorSummary: "Grid spacing describes how closely the height estimates are laid out.",
		population: "Digital elevation models published as regular grids.",
		scope: "Distinguish horizontal resolution from vertical accuracy.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "Error can vary across terrain, collection dates and data sources.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("The National Map Seamless Digital Elevation Model Specifications", "U.S. Geological Survey", 2017, "https://pubs.usgs.gov/tm/11b9/tm11B9.pdf", "", "Lists horizontal resolution separately from vertical accuracy of source elevation data.", "technical_reference", "supports", checkedAt),
			researchSource("Vertical Accuracy of 3DEP Digital Elevation Models", "U.S. Geological Survey", undefined, "https://www.usgs.gov/faqs/what-vertical-accuracy-3d-elevation-program-3dep-dems", "", "Reports vertical error based on independent survey control points.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-the-same-terrain-look-different-if-you-change-a-hillshades-light-direction",
		title: "Can the same terrain look different if you change a hillshade’s light direction?",
		bottomLine: "Yes. Hillshade simulates light falling on terrain. Slopes facing the chosen light direction look brighter while slopes facing away look darker. Changing the light can reveal a ridge or valley that was hard to see, even though the elevations stay the same.",
		stableCore: [
			"Hillshade is a rendering of terrain, not a photograph of its real lighting.",
			"The same gray value can occur at different elevations."
		],
		openQuestions: [
			"Which light direction and angle were used?",
			"Does a different view emphasize the same landform?"
		],
		whatWouldChangeMinds: ["Compare shades from more than one direction and check the elevation data if the shape is unclear."],
		misconceptions: ["A darker area is not necessarily lower than a brighter one."],
		editorSummary: "Hillshade is a rendering of terrain, not a photograph of its real lighting.",
		population: "Maps that use artificial terrain lighting.",
		scope: "Explain how hillshade appearance changes without an elevation change.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "The visibility of small features also depends on the resolution of the elevation data.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("Analytical Hill-Shading", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/bul/b2016/chapb/ch_b.html", "", "Explains how simulated brightness depends on surface direction and the light position.", "technical_reference", "supports", checkedAt),
			researchSource("USGS Open-File Report 2012–1171: Shaded Relief Methods", "U.S. Geological Survey", 2012, "https://pubs.usgs.gov/of/2012/1171/pdf/usgs_of2012-1171.pdf", "", "Describes using multiple light directions to reveal features in shadows.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-100-percent-slope-mean-the-ground-is-vertical",
		title: "Does a 100 percent slope mean the ground is vertical?",
		bottomLine: "No. A 100 percent slope means the height changes by one unit for every horizontal unit traveled. That is a 45-degree slope. A vertical face has no horizontal run, so this percentage has no finite value.",
		stableCore: [
			"Percent slope is rise divided by horizontal run, multiplied by 100.",
			"A slope steeper than 45 degrees can therefore exceed 100 percent."
		],
		openQuestions: [
			"Does the map report percent slope or degrees?",
			"Is the distance measured horizontally or along the surface?"
		],
		whatWouldChangeMinds: ["Check which units the source uses before comparing slope values."],
		misconceptions: ["Percent slope is not limited to the range from zero to 100."],
		editorSummary: "Percent slope is rise divided by horizontal run, multiplied by 100.",
		population: "Slopes measured as an angle or percentage rise.",
		scope: "Explain the conversion at 45 degrees and what horizontal run means.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "A grid may smooth steep or nearly vertical faces.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("ArcGIS Pro: Slope Function", "Esri", undefined, "https://pro.arcgis.com/en/pro-app/3.2/help/analysis/raster-functions/slope-function.htm", "", "Gives the equivalence between 45 degrees and 100 percent rise.", "technical_reference", "supports", checkedAt),
			researchSource("ArcGIS Pro: How Surface Parameters Works", "Esri", undefined, "https://pro.arcgis.com/en/pro-app/3.3/tool-reference/spatial-analyst/how-surface-parameters-works.htm", "", "Explains output slope units in degrees and percentage rise.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-completely-flat-ground-have-a-downslope-direction",
		title: "Does completely flat ground have a downslope direction?",
		bottomLine: "No. The downslope direction, or aspect, describes where the ground falls away most steeply. On a flat surface there is no downhill direction. A terrain tool may use a special number for flat ground, so that number needs to be read using the tool’s convention.",
		stableCore: [
			"Aspect is a direction, while slope is a measure of steepness.",
			"Different tools can encode flat areas with different values."
		],
		openQuestions: [
			"What value does the tool use for flat areas?",
			"How does the tool handle very small slopes?"
		],
		whatWouldChangeMinds: ["Check the tool’s definition before interpreting an aspect value as a compass bearing."],
		misconceptions: ["A numeric value on an aspect map does not always indicate a direction."],
		editorSummary: "Aspect is a direction, while slope is a measure of steepness.",
		population: "Terrain grids with slope and aspect values.",
		scope: "Explain why a flat area lacks a downslope direction.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "Small elevation differences and noise can make nearly flat aspects unstable.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("GRASS GIS Manual: r.slope.aspect", "Open Source Geospatial Foundation", undefined, "https://grass.osgeo.org/grass-stable/manuals/r.slope.aspect.html", "", "Documents dedicated values for flat areas under different output settings.", "technical_reference", "supports", checkedAt),
			researchSource("ArcGIS Pro: How Surface Parameters Works", "Esri", undefined, "https://pro.arcgis.com/en/pro-app/3.3/tool-reference/spatial-analyst/how-surface-parameters-works.htm", "", "Defines downslope direction and the flat-area flag.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-two-slope-maps-disagree-even-if-they-use-the-same-elevation-data",
		title: "Can two slope maps disagree even if they use the same elevation data?",
		bottomLine: "Yes. A slope can be estimated over a few meters or over a wider patch of ground. A short, steep bank may stand out at the smaller scale but be averaged with gentler ground at the larger scale. Methods also differ in how they use nearby elevations.",
		stableCore: [
			"The neighborhood used by the calculation affects the landform it represents.",
			"A slope estimate can change after the grid is made coarser."
		],
		openQuestions: [
			"What cell spacing and calculation neighborhood were used?",
			"Did both calculations use the same units and elevation grid?"
		],
		whatWouldChangeMinds: ["Compare outputs at the same neighborhood size and grid spacing before treating the difference as an error."],
		misconceptions: ["Slope derived from a grid is not independent of the scale of calculation."],
		editorSummary: "The neighborhood used by the calculation affects the landform it represents.",
		population: "Slope maps derived from digital elevation grids.",
		scope: "Explain why different calculation scales yield different slopes.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "How much the estimate changes depends on the size and shape of nearby features.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("ArcGIS Pro: How Surface Parameters Works", "Esri", undefined, "https://pro.arcgis.com/en/pro-app/3.3/tool-reference/spatial-analyst/how-surface-parameters-works.htm", "", "Describes choosing a neighborhood distance to calculate terrain characteristics.", "technical_reference", "supports", checkedAt),
			researchSource("ArcGIS Pro: Slope Function", "Esri", undefined, "https://pro.arcgis.com/en/pro-app/3.2/help/analysis/raster-functions/slope-function.htm", "", "Explains how pixel size and scale affect the slope calculation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-bare-earth-viewshed-show-everything-you-can-actually-see",
		title: "Does a bare-earth viewshed show everything you can actually see?",
		bottomLine: "No. It shows lines of sight over the ground represented in the model. Trees or buildings left out of that surface can block the real view. The assumed eye height also affects whether a nearby ridge hides what is behind it.",
		stableCore: [
			"A viewshed is a calculation from a chosen observer location and surface.",
			"A model can include vegetation or structures if those heights are available."
		],
		openQuestions: [
			"Was the input bare ground or a surface with objects on it?",
			"What observer height was assumed?"
		],
		whatWouldChangeMinds: ["Compare the terrain-only map with a model that includes obstacles or check the view from the site."],
		misconceptions: ["A location marked visible on a bare-earth model may be blocked in person."],
		editorSummary: "A viewshed is a calculation from a chosen observer location and surface.",
		population: "Map-based viewsheds used to estimate lines of sight.",
		scope: "Distinguish predicted terrain visibility from the observed view.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "Grid detail, season and obstacles can change the result.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("GRASS GIS Manual: r.viewshed", "Open Source Geospatial Foundation", undefined, "https://grass.osgeo.org/grass-stable/manuals/r.viewshed.html", "", "Describes line-of-sight calculation using a terrain grid and observer height.", "technical_reference", "supports", checkedAt),
			researchSource("ArcGIS Pro: Using Viewshed and Observer Points for Visibility Analysis", "Esri", undefined, "https://pro.arcgis.com/en/pro-app/3.4/tool-reference/spatial-analyst/using-viewshed-and-observer-points-for-visibility.htm", "", "Shows how adding vegetation heights changes the input surface for visibility analysis.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-lidar-terrain-map-have-direct-measurements-of-the-ground-everywhere",
		title: "Does a lidar terrain map have direct measurements of the ground everywhere?",
		bottomLine: "No. A laser pulse can return from leaves or other objects rather than from the ground. If too few pulses reach the ground in a patch, the model may estimate the surface using nearby points. Dense vegetation can therefore reduce confidence in the mapped height.",
		stableCore: [
			"A cell with a height value does not prove that the point beneath its center was directly measured.",
			"How well lidar captures the ground can vary with vegetation cover."
		],
		openQuestions: [
			"Was the area marked as low confidence?",
			"Are enough ground-classified measurements available near the location?"
		],
		whatWouldChangeMinds: ["Inspect the point classifications, confidence areas or independent ground surveys for that patch."],
		misconceptions: ["Bare-earth lidar describes the intended surface and does not imply direct ground observations in every cell."],
		editorSummary: "A cell with a height value does not prove that the point beneath its center was directly measured.",
		population: "Ground elevation grids made from airborne lidar.",
		scope: "Explain the difference between estimated cells and direct ground returns.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "Uncertainty can vary substantially under dense vegetation.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("Lidar Base Specification", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/tm/11b4/pdf/tm11-B4.pdf", "", "Describes low-confidence areas where ground penetration is insufficient.", "technical_reference", "supports", checkedAt),
			researchSource("Statistical Correction of Lidar-Derived Digital Elevation Models in Tidal Marshes", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/70177783", "", "Documents difficulty measuring true ground beneath dense vegetation.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-might-a-bridge-disappear-from-a-bare-earth-elevation-model",
		title: "Why might a bridge disappear from a bare-earth elevation model?",
		bottomLine: "The bridge deck is above the ground, so some terrain datasets deliberately remove it. The model may estimate the ground or channel surface beneath the bridge from its surroundings. A surface model intended to show structures can retain the deck instead.",
		stableCore: [
			"A bridge can appear in a lidar point cloud even when excluded from the delivered ground model.",
			"The intended surface determines how the feature is treated."
		],
		openQuestions: [
			"Does the product depict bare earth or structures above it?",
			"Does its specification describe how bridge decks were handled?"
		],
		whatWouldChangeMinds: ["Compare the terrain grid with the point cloud or a surface model before assuming the bridge was never recorded."],
		misconceptions: ["A missing deck does not by itself mean the bridge was absent when the data were collected."],
		editorSummary: "A bridge can appear in a lidar point cloud even when excluded from the delivered ground model.",
		population: "Elevation maps in places with bridges.",
		scope: "Explain a deliberate choice about which surface the model represents.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "The ground under the removed deck may be estimated rather than directly measured.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("Lidar Base Specification: Digital Elevation Model Surface Treatments", "U.S. Geological Survey", undefined, "https://www.usgs.gov/ngp-standards-and-specifications/lidar-base-specification-digital-elevation-model-surface", "", "Specifies removing bridge decks and estimating the underlying surface in USGS bare-earth products.", "technical_reference", "supports", checkedAt),
			researchSource("3D Elevation Program: Frequently Asked Questions", "U.S. Geological Survey", undefined, "https://www.usgs.gov/3d-elevation-program/science/faqs", "", "Distinguishes the full lidar point cloud from a bare-ground elevation model.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-subtracting-two-elevation-maps-prove-that-the-ground-moved",
		title: "Does subtracting two elevation maps prove that the ground moved?",
		bottomLine: "No. Real erosion or deposition can change elevations, but the maps can also differ because they use different height references or are slightly offset. On a slope, comparing the wrong points can look like a change in height even if the ground stayed put.",
		stableCore: [
			"A small horizontal shift produces larger false height differences on steeper ground.",
			"Each elevation survey contributes uncertainty to the difference."
		],
		openQuestions: [
			"Were both maps aligned in position and height reference?",
			"Is the measured difference larger than the error expected from both maps?"
		],
		whatWouldChangeMinds: ["Align the elevation grids and evaluate their errors before interpreting apparent change."],
		misconceptions: ["A nonzero difference between grids is not by itself a detected change."],
		editorSummary: "A small horizontal shift produces larger false height differences on steeper ground.",
		population: "Repeat elevation maps used to estimate terrain change.",
		scope: "Separate actual surface change from misalignment and measurement uncertainty.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "A real change can be too small to distinguish from survey error.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("SRTM NED Vertical Differencing", "U.S. Geological Survey", undefined, "https://www.usgs.gov/special-topics/significant-topographic-changes-in-the-united-states/science/srtm-ned-vertical", "", "Shows how horizontal offset and differing vertical references can affect elevation differences.", "technical_reference", "supports", checkedAt),
			researchSource("Accuracy Assessment of Elevation Data", "U.S. Geological Survey", undefined, "https://www.usgs.gov/special-topics/significant-topographic-changes-in-the-united-states/science/accuracy-assessment", "", "Explains why both datasets’ vertical accuracy matter for change detection.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-drainage-models-sometimes-fill-low-spots-on-an-elevation-map",
		title: "Why do drainage models sometimes fill low spots on an elevation map?",
		bottomLine: "Some low spots in an elevation grid are artifacts or places where a culvert is missing from the model. A model can raise selected cells so computed water routes continue downstream. Real depressions also exist, so filling every low spot can erase actual water storage.",
		stableCore: [
			"A model adjusted for drainage is not always suitable as a map of ground height.",
			"A road can look like a barrier where water actually flows through a culvert."
		],
		openQuestions: [
			"Did the workflow preserve known natural depressions?",
			"Were culverts or other crossings represented?"
		],
		whatWouldChangeMinds: ["Compare the adjusted surface with the original data and observations of actual drainage."],
		misconceptions: ["A depression removed during processing was not necessarily false."],
		editorSummary: "A model adjusted for drainage is not always suitable as a map of ground height.",
		population: "Elevation grids used for drainage-network calculations.",
		scope: "Explain why filling depressions can help route water and why it has limits.",
		excludedEvidence: ["Exclude site-specific conclusions without suitable local map data or field observations."],
		uncertainty: "Field verification may be needed to distinguish real and artificial depressions.",
		searchDatabases: ["U.S. Geological Survey standards and studies, university teaching materials and public geospatial software references"],
		sources: [
			researchSource("Assessment and Validation of Depressions in Digital Elevation Models", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/sir20245134/full", "", "Explains why modeled depressions can be real or artificial.", "technical_reference", "supports", checkedAt),
			researchSource("User’s Guide for the National Hydrography Dataset Plus High Resolution", "U.S. Geological Survey", undefined, "https://pubs.usgs.gov/publication/sir20255031/full", "", "Distinguishes a conditioned routing surface from a product intended to report terrain heights.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
