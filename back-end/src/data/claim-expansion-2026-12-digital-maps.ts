import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:16:07.000Z";

function source(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

const geojson = (note: string) => source("RFC 7946: The GeoJSON Format", "Internet Engineering Task Force", "https://www.rfc-editor.org/info/rfc7946/", note);

function mapEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "excludedEvidence" | "searchDatabases">) {
	return reviewedEntry({
		...entry,
		topicSlug: "earth-and-geoscience",
		excludedEvidence: ["Exclude property boundary determinations, emergency route guidance and conclusions about particular addresses."],
		searchDatabases: ["National mapping and census references, geographic information system documentation, and spatial analysis research"]
	}, checkedAt);
}

export const digitalMapsClaims = [
	mapEntry({
		slug: "is-a-census-zip-code-area-the-same-as-a-postal-zip-code",
		title: "Is a Census ZIP Code area the same as a postal ZIP Code?",
		bottomLine: "No. The Postal Service assigns ZIP Codes to help deliver mail. The Census Bureau groups blocks into ZIP Code Tabulation Areas so it can publish statistics for mapped areas. The two often share a five-digit label, but some ZIP Codes have no matching Census area and individual addresses can differ from the code assigned to their block.",
		stableCore: ["A postal ZIP Code is attached to delivery addresses or points.", "A Census ZIP Code Tabulation Area is built from Census blocks."],
		openQuestions: ["Is the task mail delivery or analysis of Census statistics?", "Which Census year and ZIP Code vintage are involved?"],
		whatWouldChangeMinds: ["Compare official postal lookup results with the published Census area and its boundary documentation."],
		misconceptions: ["An address inside a Census ZIP Code area does not necessarily use that postal code."],
		editorSummary: "Census areas approximate the geographic pattern of postal addresses.",
		population: "United States postal ZIP Codes and Census ZIP Code Tabulation Areas.",
		scope: "Distinguish a mailing identifier from a Census statistical geography.",
		uncertainty: "A given code may be handled differently depending on its delivery use and the Census vintage.",
		sources: [
			source("ZIP Code Tabulation Areas", "U.S. Census Bureau", "https://www.census.gov/programs-surveys/geography/guidance/geo-areas/zctas.html", "Explains the relationship between block-based areas and delivery point ZIP Codes."),
			source("ZIP Code Lookup", "U.S. Postal Service", "https://tools.usps.com/zip-code-lookup.htm", "Provides a distinct address-based postal ZIP Code lookup.")
		]
	}),
	mapEntry({
		slug: "does-a-pin-from-an-address-search-show-the-exact-building-location",
		title: "Does a pin from an address search show the exact building location?",
		bottomLine: "Not always. A map service can estimate a pin from a range of house numbers along a road. For example, it might put an address near the middle of a block because its number is near the middle of the listed range. Other services may have a point for the building, parcel or entrance.",
		stableCore: ["An address match is distinct from a surveyed building or entrance point.", "The type of match can reveal whether the location was estimated from a road segment."],
		openQuestions: ["Does the service report a point match or a street-range match?", "Do house numbers change evenly along the relevant segment?"],
		whatWouldChangeMinds: ["Compare the geocoder's match details with a verified reference point at the same address."],
		misconceptions: ["A pin displayed as a single sharp point does not show the uncertainty of its location."],
		editorSummary: "Some address pins are estimated from numbers along a road.",
		population: "Address-based geocoding services, including the United States Census Geocoder.",
		scope: "Separate road-range interpolation from an independently located address point.",
		uncertainty: "The location error varies with the match method, data age, road layout and address numbering.",
		sources: [
			source("Census Geocoding Services", "U.S. Census Bureau", "https://www.census.gov/data/developers/data-sets/Geocoding-services.html", "Describes geocoding outputs and the source data used to determine coordinates."),
			source("Census Geocoder User Guide", "U.S. Census Bureau", "https://www2.census.gov/geo/pdfs/maps-data/data/Census_Geocoder_User_Guide.pdf", "Identifies the latitude and longitude from address range matching as interpolated.")
		]
	}),
	mapEntry({
		slug: "can-the-geometric-center-of-a-mapped-area-fall-outside-it",
		title: "Can the geometric center of a mapped area fall outside it?",
		bottomLine: "Yes. The centroid is the balance point of a shape treated as a flat sheet with uniform density. For a horseshoe-shaped area, that point can lie in the open gap. For a group of islands, it can be in the water between them.",
		stableCore: ["A centroid balances the entire area, including parts separated by gaps.", "A point required to lie inside the shape serves a different purpose from the centroid."],
		openQuestions: ["Does the mapped area have holes or separated parts?", "Is the point meant to represent balance, locate a label or mark a place someone can visit?"],
		whatWouldChangeMinds: ["Check how the point was computed and test whether it lies in the polygon for the intended use."],
		misconceptions: ["A center marker need not identify a place within the area or near where most people live."],
		editorSummary: "A centroid can lie between islands or in the gap of a concave area.",
		population: "Planar polygons and groups of polygons on maps.",
		scope: "Distinguish a geometric balance point from an interior label point.",
		uncertainty: "Different projections and choices about which parts to include can shift the computed balance point.",
		sources: [
			source("ST_Centroid", "PostGIS", "https://www.postgis.net/docs/manual-3.7/en/ST_Centroid.html", "Defines centroid weighting and explains that a polygon centroid may lie outside that polygon."),
			source("ST_PointOnSurface", "PostGIS", "https://www.postgis.net/docs/ST_PointOnSurface.html", "Illustrates the difference between a centroid and a point constrained to the interior.")
		]
	}),
	mapEntry({
		slug: "can-two-maps-use-the-same-data-but-show-different-color-patterns",
		title: "Can two maps use the same data but show different color patterns?",
		bottomLine: "Yes. One map can use equal-width number ranges, while another may put about the same number of places in each color group. That changes which places share a shade. When comparing maps, check the numbers in each legend instead of assuming the same color means the same thing.",
		stableCore: ["Map classifications group numbers into bins before assigning colors.", "Quantiles aim for similar counts of areas per class, subject to ties."],
		openQuestions: ["Where are the boundaries between color groups?", "Do both maps use the same number of classes and cutoff values?"],
		whatWouldChangeMinds: ["Compare the same data under common fixed breaks and account for how each legend treats tied values."],
		misconceptions: ["Matching colors do not guarantee matching values when the maps have different legends."],
		editorSummary: "Different legend cutoffs can change a map without changing its numbers.",
		population: "Maps that color geographic areas by grouped numeric values.",
		scope: "Separate changes in color classification from changes in the underlying measurement.",
		uncertainty: "The visible effect depends on the distribution, repeated values and chosen breaks.",
		sources: [
			source("Data classification methods", "Esri ArcGIS Pro", "https://pro.arcgis.com/en/pro-app/3.4/help/mapping/layer-properties/data-classification-methods.htm", "Contrasts equal interval and quantile classification and explains their consequences for the map."),
			source("Map classification", "Esri ArcGIS Insights", "https://doc.arcgis.com/en/insights/2024.2/create/map-classification.htm", "Illustrates how class methods can group similar values together or pull them apart.")
		]
	}),
	mapEntry({
		slug: "can-redrawing-neighborhood-boundaries-change-the-pattern-in-the-same-data",
		title: "Can redrawing neighborhood boundaries change the pattern in the same data?",
		bottomLine: "Yes. Redrawing the areas changes which observations are averaged or counted together, even when every observation stays in the same place. One set of boundaries can reveal a cluster that another smooths over. This is part of what researchers call the modifiable areal unit problem.",
		stableCore: ["Summaries depend on which observations are combined.", "Both the size of areas and where their boundaries fall can change a geographic comparison."],
		openQuestions: ["Were the same observations assigned to different zones?", "Does the pattern persist when the data are grouped using other reasonable boundaries?"],
		whatWouldChangeMinds: ["Recompute the comparison with alternate zones and report how much the result varies."],
		misconceptions: ["A visible pattern on one aggregation does not establish the same pattern at every geographic scale."],
		editorSummary: "Averages and clusters can shift when their geographic units change.",
		population: "Geographic statistics aggregated from finer observations into neighborhood-sized areas.",
		scope: "Explain changes caused by aggregation boundaries while holding observations fixed.",
		uncertainty: "The size and direction of the change depend on the data and the comparison being made.",
		sources: [
			source("The Modifiable Areal Unit Problem", "Wiley", "https://onlinelibrary.wiley.com/doi/10.1002/9781118526729.ch3", "Explains distinct effects from changing the scale and zoning of geographic data."),
			source("The Modifiable Areal Unit Problem in Political Science", "Political Analysis", "https://www.cambridge.org/core/journals/political-analysis/article/modifiable-areal-unit-problem-in-political-science/00960110D72C627020C8C7CD42B054E5", "Demonstrates sensitivity to redrawn boundaries through simulations and reanalysis.")
		]
	}),
	mapEntry({
		slug: "does-a-circle-on-a-map-show-everywhere-you-can-walk-within-that-distance",
		title: "Does a circle on a map show everywhere you can walk within that distance?",
		bottomLine: "No. A circle shows places within a straight-line distance, when distance is measured correctly on the map. A walk follows connected streets and paths. A place inside the circle may be too far to reach on foot if a river or railway forces a detour.",
		stableCore: ["Straight-line distance and route distance answer different questions.", "A walking service area depends on the network of paths people can actually use."],
		openQuestions: ["Does the network include shortcuts and pedestrian crossings?", "Is the cutoff measured in distance or estimated minutes?"],
		whatWouldChangeMinds: ["Compare available walking routes and current access constraints with places shown in the circle."],
		misconceptions: ["Two places equally far away as the crow flies need not be equally easy to reach on foot."],
		editorSummary: "Walkable distance follows paths rather than a radius on the map.",
		population: "Distance comparisons using mapped urban or rural pedestrian networks.",
		scope: "Distinguish a distance-radius map from a route-based walking area.",
		uncertainty: "Network maps can miss informal paths, temporary closures or accessibility constraints.",
		sources: [
			source("Service area analysis layer", "Esri ArcGIS Pro", "https://pro.arcgis.com/en/pro-app/3.5/help/analysis/networks/service-area-analysis-layer.htm", "Describes a service area as measured along the network."),
			source("Make Service Area Analysis Layer", "Esri ArcGIS Pro", "https://pro.arcgis.com/en/pro-app/3.5/tool-reference/network-analyst/make-service-area-analysis-layer.htm", "Explains inputs and travel restrictions that determine which locations can be reached.")
		]
	}),
	mapEntry({
		slug: "does-zooming-a-web-map-always-reveal-new-source-detail",
		title: "Does zooming a web map always reveal new source detail?",
		bottomLine: "No. Once a map has loaded its most detailed tiles, further zooming can just enlarge what is already there. A photo may get blurrier, while lines in a vector map can stay crisp even when their coordinates and shapes have not gained detail.",
		stableCore: ["Display zoom and maximum source zoom can differ.", "Vector lines can be drawn sharply at larger scales without adding new survey information."],
		openQuestions: ["Are more detailed tiles supplied at the new zoom?", "Did the map switch to a different layer or enlarge the same source?"],
		whatWouldChangeMinds: ["Check the source's zoom coverage and compare the geometry or image information before and after zooming."],
		misconceptions: ["A smooth-looking line at high zoom is not evidence of a more accurate survey."],
		editorSummary: "A map can enlarge its existing tiles without loading finer data.",
		population: "Tiled interactive maps using raster or vector sources.",
		scope: "Distinguish visual magnification from the availability of finer source tiles.",
		uncertainty: "Apps can switch sources or layers independently, so behavior varies across maps and zoom levels.",
		sources: [
			source("Overzoom", "Mapbox", "https://docs.mapbox.com/help/glossary/overzoom/", "Describes display beyond available tile levels and why it looks different for raster and vector sources."),
			source("Adjust the zoom extent of your tileset", "Mapbox", "https://docs.mapbox.com/help/troubleshooting/adjust-tileset-zoom-extent/", "Shows how the source zoom range and data simplification limit underlying detail.")
		]
	}),
	mapEntry({
		slug: "do-more-decimal-places-make-a-map-coordinate-more-accurate",
		title: "Do more decimal places make a map coordinate more accurate?",
		bottomLine: "No. Extra digits let a file represent a finer position. They do not improve the measurement used to get that position. A location estimated from a road or copied from an old map can still appear with many decimal places.",
		stableCore: ["Numeric precision determines the spacing between positions the file can store.", "Accuracy depends on the underlying measurement and processing."],
		openQuestions: ["How was the point located?", "Does the dataset give a separate positional accuracy estimate?"],
		whatWouldChangeMinds: ["Compare coordinates with independent reference points and check whether rounding was material to the observed error."],
		misconceptions: ["A long decimal coordinate does not report the size of the uncertainty."],
		editorSummary: "Coordinate digits describe the representation, not the quality of the measurement.",
		population: "Digital geographic coordinates stored or displayed as decimal degrees.",
		scope: "Separate numerical precision from positional accuracy.",
		uncertainty: "Excessive rounding can lose useful information even though adding digits cannot recover it.",
		sources: [
			geojson("States that the number of digits is not an indication of measurement uncertainty."),
			source("FAQs about NCN", "NOAA National Geodetic Survey", "https://geodesy.noaa.gov/CORS/cors_faqs.shtml", "Discusses practical positioning accuracy and explains that reference system choice can affect reported coordinates.")
		]
	}),
	mapEntry({
		slug: "why-can-the-same-place-have-different-latitude-and-longitude-in-two-datums",
		title: "Why can the same place have different coordinates in two map datums?",
		bottomLine: "Latitude and longitude are measured relative to a model of Earth and a reference system tied to it. Two datums can use different models or fit their coordinates to Earth in different ways. The numbers can therefore change when you convert between datums, even though the point on the ground stays put.",
		stableCore: ["A horizontal datum supplies a reference for latitude and longitude.", "Converting between datums aims to preserve the physical position while changing how it is expressed."],
		openQuestions: ["Which reference datum and version apply to each set of coordinates?", "Were the coordinates transformed, or was only the label changed?"],
		whatWouldChangeMinds: ["Compare both coordinates after applying a supported transformation with the original reference systems identified."],
		misconceptions: ["Assigning a new datum name to unchanged numbers is not the same as converting them."],
		editorSummary: "Different reference systems can give different numbers for one physical point.",
		population: "Horizontal geographic coordinates expressed in distinct datums or reference frames.",
		scope: "Explain why datum changes can shift latitude and longitude without physical motion.",
		uncertainty: "The amount and direction of the difference depend on the location and reference systems.",
		sources: [
			source("Frequently Asked Questions: Datums", "NOAA National Geodetic Survey", "https://geodesy.noaa.gov/datums/faq.shtml", "Explains how the origins, reference shapes and measurements differ between example North American datums."),
			source("NGS Coordinate Conversion and Transformation Tool", "NOAA National Geodetic Survey", "https://geodesy.noaa.gov/NCAT/", "Distinguishes coordinate conversions and datum transformations and documents supported reference systems.")
		]
	}),
	mapEntry({
		slug: "why-can-a-short-map-line-cross-the-whole-screen-at-180-degrees-longitude",
		title: "Why can a short map line cross the whole screen at 180 degrees longitude?",
		bottomLine: "Longitude wraps around, so 179 degrees east and 179 degrees west are only two degrees apart across the 180-degree meridian. But a flat world map can put them on opposite edges. If software draws a line straight between those screen positions without handling the wrap, it can show a long line where a short crossing was intended.",
		stableCore: ["Positive and negative 180 degrees refer to the same meridian.", "A map can split a crossing into pieces that meet at the two sides of its seam."],
		openQuestions: ["Where does the map place its seam?", "Is the source line intended to take the short path across the meridian?"],
		whatWouldChangeMinds: ["Compare the feature's coordinates and intended route with rendering that explicitly handles wraparound."],
		misconceptions: ["A jump from a large positive longitude to a large negative one does not necessarily mean a long trip."],
		editorSummary: "The seam of a flat map can turn a short crossing into a long drawn line.",
		population: "World maps and digital vector geometry that cross the 180-degree longitude seam.",
		scope: "Explain wraparound and rendering independently of political time-zone boundaries.",
		uncertainty: "Some viewers handle wrap automatically and others depend on split source geometry.",
		sources: [
			geojson("Recommends cutting geometry at the antimeridian and gives an example for a line."),
			source("RFC 65: RFC 7946 GeoJSON", "GDAL", "https://gdal.org/en/stable/development/rfc/rfc65_rfc7946_geojson.html", "Documents an implementation that splits geographic features at the antimeridian.")
		]
	}),
	mapEntry({
		slug: "why-is-averaging-pixel-values-a-problem-on-a-land-cover-map",
		title: "Why is averaging pixel values a problem on a land-cover map?",
		bottomLine: "A land-cover pixel often stores a code for a category. If water is coded 1 and forest is coded 3, their average, 2, could be a completely different category. A resampling method that copies an existing code or counts the most common category nearby preserves the kind of information these maps contain.",
		stableCore: ["A numeric category code is a label rather than a measured quantity.", "A method suitable for continuous elevation can give meaningless averages for land-cover classes."],
		openQuestions: ["Does each pixel contain a category label or a measured quantity?", "Is it more important to retain individual labels or show the dominant category in a larger cell?"],
		whatWouldChangeMinds: ["Compare output labels and class areas with the original grid and the chosen resampling rule."],
		misconceptions: ["Being stored as a number does not make a class code suitable for arithmetic averaging."],
		editorSummary: "The average of two label codes need not describe either land type.",
		population: "Raster maps with discrete land-cover codes.",
		scope: "Explain how resampling differs for category labels and continuous measurements.",
		uncertainty: "Copying a nearby label or using a majority rule can still remove small features and move class boundaries.",
		sources: [
			source("Resampling Method", "Esri ArcGIS Pro", "https://pro.arcgis.com/en/pro-app/3.4/tool-reference/environment-settings/resampling-method.htm", "Distinguishes nearest-neighbor, majority and interpolation methods and their use with categories."),
			source("Cell size and resampling in analysis", "Esri ArcGIS Pro", "https://pro.arcgis.com/en/pro-app/3.4/help/analysis/spatial-analyst/performing-analysis/cell-size-and-resampling-in-analysis.htm", "Contrasts cells representing categories with cells representing continuous quantities.")
		]
	}),
	mapEntry({
		slug: "does-an-unshaded-region-on-a-statistical-map-mean-zero",
		title: "Does an unshaded region on a statistical map mean zero?",
		bottomLine: "Not necessarily. A blank region can mean the value was not measured, did not apply, or was withheld. Some maps also use no fill for a measured zero. The legend and source table are what tell you which meaning applies.",
		stableCore: ["A recorded zero and a missing value mean different things.", "The map style can make different data states look alike when the legend does not distinguish them."],
		openQuestions: ["Does the legend show a separate symbol for missing data?", "Does the source table say why the region has no reported value?"],
		whatWouldChangeMinds: ["Compare the map style with the original value and notes for the unshaded region."],
		misconceptions: ["The absence of color is not itself evidence that the underlying count was measured as zero."],
		editorSummary: "Blank, withheld and zero values can look the same unless the map distinguishes them.",
		population: "Statistical maps with geographic areas that may lack reported values.",
		scope: "Distinguish missing values, not-applicable entries and measured zeros.",
		uncertainty: "Publishers may use different missing value codes or display rules.",
		sources: [
			source("How to deal with missing data in tooltips", "Datawrapper", "https://www.datawrapper.de/docs/my-empty-cells-get-displayed-as-zeros-in-tooltips", "Explains how null and zero can appear alike and why the data states should be kept distinct."),
			source("Eurostat Map Reference", "Eurostat", "https://github.com/eurostat/eurostat-map/blob/master/docs/reference.md", "Documents 'no data' as a separate legend category from numeric ranges.")
		]
	}),
	mapEntry({
		slug: "is-grid-north-always-the-direction-to-the-north-pole",
		title: "Is grid north always the direction to the North Pole?",
		bottomLine: "No. Grid north is the direction of the north-running lines in a flat map's coordinate grid. True north follows a meridian toward the geographic North Pole. On a projected map, those directions can be at an angle to each other even without a magnetic compass.",
		stableCore: ["Grid north comes from the map projection and its grid.", "The difference between grid and true north is separate from magnetic declination."],
		openQuestions: ["What grid and projection does the map use?", "At what location is the angle between the directions given?"],
		whatWouldChangeMinds: ["Compare the grid lines with local meridians or the map's diagram of north directions."],
		misconceptions: ["A north-running grid line and a meridian need not point the same way."],
		editorSummary: "A rectangular map grid can point at an angle to the local meridian.",
		population: "Projected topographic maps that show a rectangular grid.",
		scope: "Distinguish grid north from true north without treating the difference as magnetic.",
		uncertainty: "The angle varies with the map projection and the location.",
		sources: [
			source("What do the different north arrows on a USGS topographic map mean?", "U.S. Geological Survey", "https://www.usgs.gov/faqs/what-do-different-north-arrows-a-usgs-topographic-map-mean", "Defines grid, true and magnetic north and explains why grid north varies with the projection."),
			source("Map projections: A working manual", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/pp1395", "Describes projected grids and the geometry of the Transverse Mercator projection used for UTM.")
		]
	})
];
