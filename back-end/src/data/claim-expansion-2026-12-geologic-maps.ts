import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:59:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function geologicMapEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "earth-and-geoscience",
		searchDatabases: ["USGS geologic map standards, National Geologic Map Database, stratigraphic code and structural geology teaching references"],
		excludedEvidence: ["Exclude site-specific hazard, engineering or land-use determinations inferred solely from regional map symbols."]
	}, checkedAt);
}

export const geologicMapsClaims = [
	geologicMapEntry({
		slug: "does-bedrock-geology-show-the-material-at-the-ground-surface",
		title: "Does a bedrock geologic map show what is at the ground surface?",
		bottomLine: "Not everywhere. A bedrock map can show the rock inferred beneath soil or loose deposits. A surficial geology map instead emphasizes materials at or near the surface, such as river sediment. The maps can show different units at the same point because they describe different layers.",
		stableCore: ["Bedrock can be mapped beneath surficial cover.", "A surficial map describes a different part of the ground."],
		openQuestions: ["Is the map a bedrock or surficial product?", "What evidence was used where the bedrock is hidden?"],
		whatWouldChangeMinds: ["Use a map of the layer that answers the question."],
		misconceptions: ["A bedrock map's color does not prove that the named rock is exposed there."],
		editorSummary: "Bedrock can be mapped beneath surficial cover.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "Is the map a bedrock or surficial product?",
		uncertainty: "Confidence depends on outcrops, boreholes and other subsurface evidence.",
		sources: [
			reference("Explanatory Text for the Geologic Map of the United States", "U.S. Geological Survey", "https://pubs.usgs.gov/dds/dds11/pp901_html/3_PP901.HTML", "Explains bedrock mapping beneath surficial cover."),
			reference("Map Database for Surficial Materials in the Conterminous United States", "U.S. Geological Survey", "https://pubs.usgs.gov/ds/425/", "Describes surficial mapping and limits on the intended scale.")
		]
	}),
	geologicMapEntry({
		slug: "does-the-same-color-on-two-geologic-maps-mean-the-same-rock",
		title: "Does the same color on two geologic maps mean the same rock?",
		bottomLine: "No. Geologic map colors often reflect age, rock type or a combination specific to the map. The same shade may represent different units on maps with different legends. Use the printed unit label and legend description to identify what each map shows.",
		stableCore: ["Colors help separate units but are not universal identifiers.", "Legends describe unit names, rock types and age relations."],
		openQuestions: ["What unit label belongs to the colored area?", "Do both products follow the same coloring convention?"],
		whatWouldChangeMinds: ["Compare labels and unit descriptions before matching regions across maps."],
		misconceptions: ["Color alone does not identify a geologic unit across maps."],
		editorSummary: "Colors help separate units but are not universal identifiers.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "What unit label belongs to the colored area?",
		uncertainty: "Different producers and map layouts can use different colors.",
		sources: [
			reference("Selection of Colors and Patterns for Geologic Maps", "U.S. Geological Survey", "https://pubs.usgs.gov/tm/2005/11B01/05tm11b01.html", "Describes USGS conventions and where other publishers use different ones."),
			reference("Geologic Map of New Mexico: Legend", "New Mexico Bureau of Geology and Mineral Resources", "https://store.usgs.gov/assets/MOD/StoreFiles/PDF/32378_NM_GEO_Legend.pdf", "Shows relationships among unit color, name, age and rock type.")
		]
	}),
	geologicMapEntry({
		slug: "is-a-geologic-formation-always-made-of-one-rock-type",
		title: "Is a geologic formation always made of one rock type?",
		bottomLine: "No. A formation is a recognizable body of rock that can be mapped or traced. It may contain alternating beds of several rock types, such as sandstone and shale. What matters is whether its rock characteristics and place in the sequence let geologists distinguish it from adjacent units.",
		stableCore: ["Formations are defined by rock characteristics and stratigraphic position.", "A recognizable package can contain more than one lithology."],
		openQuestions: ["Do the mapped members differ in rock type?", "What separates the formation from its neighbors?"],
		whatWouldChangeMinds: ["Read the unit and member descriptions before assigning a single rock type."],
		misconceptions: ["A formation name does not guarantee uniform rock from top to bottom."],
		editorSummary: "Formations are defined by rock characteristics and stratigraphic position.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "Do the mapped members differ in rock type?",
		uncertainty: "A mappable unit can be grouped or subdivided differently at another scale.",
		sources: [
			reference("North American Stratigraphic Code", "North American Commission on Stratigraphic Nomenclature", "https://ngmdb.usgs.gov/Info/NACSN/", "Defines lithostratigraphic formations and members."),
			reference("Map Unit Descriptions and the North American Data Model", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2001/of01-223/weisenfluh.html", "Shows how multi-member formations and component lithologies are documented.")
		]
	}),
	geologicMapEntry({
		slug: "is-every-boundary-between-rock-units-on-a-map-a-fault",
		title: "Is every geologic map boundary between rock units a fault?",
		bottomLine: "No. A contact marks where mapped rock units meet. Some contacts follow faults, but others separate layers deposited one above another or mark where magma intruded into older rock. The map's line symbol and legend tell you which type is shown.",
		stableCore: ["A contact is a boundary between rock units.", "A fault can coincide with a contact but is a separate feature type."],
		openQuestions: ["What line style identifies the boundary in the legend?", "What evidence supports structural displacement there?"],
		whatWouldChangeMinds: ["Check the boundary type before interpreting it as a fault."],
		misconceptions: ["A change in map-unit color does not prove the rocks moved along a fault."],
		editorSummary: "A contact is a boundary between rock units.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "What line style identifies the boundary in the legend?",
		uncertainty: "Some contacts and faults coincide at the map scale without being separately visible.",
		sources: [
			reference("Ensuring Data Quality Using Topology and Attribute Validation in the Geodatabase", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2005/1428/stanton/", "Distinguishes geologic contacts from faults and documents when they coincide."),
			reference("Geologic Map Symbols", "U.S. Geological Survey", "https://pubs.usgs.gov/gp/0916/report.pdf#page=2", "Shows symbols for contacts, faults and structural orientations.")
		]
	}),
	geologicMapEntry({
		slug: "what-do-dashed-and-dotted-lines-mean-on-a-geologic-map",
		title: "What do dashed and dotted lines mean on a geologic map?",
		bottomLine: "They can mark uncertainty about the position of a feature or indicate that it is hidden. On many U.S. maps, long dashes mark an approximate trace, shorter dashes mark an inferred one, and dots indicate cover. Check the map's own legend because styles and explanations can differ.",
		stableCore: ["A feature's mapped location can have varying confidence.", "A concealed feature may be inferred beneath overlying material."],
		openQuestions: ["Does the legend call this line approximate, inferred or concealed?", "How much direct evidence supports the trace?"],
		whatWouldChangeMinds: ["Use the map explanation and metadata to interpret the line's location."],
		misconceptions: ["A dotted feature is not necessarily absent."],
		editorSummary: "A feature's mapped location can have varying confidence.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "Does the legend call this line approximate, inferred or concealed?",
		uncertainty: "Older maps and different publishers can use different conventions.",
		sources: [
			reference("Digital Cartographic Standard for Geologic Map Symbolization", "Federal Geographic Data Committee", "https://ngmdb.usgs.gov/fgdc_gds/geolsymstd.php", "Documents the national standard for geologic symbols and their meaning."),
			reference("Field Description of the Scientific and Locational Accuracy of Geologic Features", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2002/of02-370/soller1.html", "Distinguishes confidence in a feature from the precision of its location.")
		]
	}),
	geologicMapEntry({
		slug: "does-a-fault-line-on-a-geologic-map-show-how-recently-it-moved",
		title: "Does a fault line on a geologic map show how recently it moved?",
		bottomLine: "Not by itself. A general geologic map can mark the location of a fault without supplying its most recent movement date. A fault database or geologic study may separately report evidence for the age of the last movement. Different segments of a named fault can even have different movement histories.",
		stableCore: ["Trace location and movement age are separate attributes.", "Different sections of a fault can have different evidence of recent movement."],
		openQuestions: ["Does the map actually date a movement event?", "Is the date for the whole fault or a particular segment?"],
		whatWouldChangeMinds: ["Use segment-level age evidence and a separate hazard assessment for hazard questions."],
		misconceptions: ["A fault symbol alone does not say that the fault moved recently."],
		editorSummary: "Trace location and movement age are separate attributes.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "Does the map actually date a movement event?",
		uncertainty: "Evidence of earlier movements may be incomplete or concealed.",
		sources: [
			reference("Quaternary Fault and Fold Database for the Nation", "U.S. Geological Survey", "https://pubs.usgs.gov/fs/2004/3033/fs-2004-3033.html", "Explains separate attributes for fault location, geometry and timing of movement."),
			reference("Why Are There So Many Faults in the Quaternary Faults Database With the Same Name?", "U.S. Geological Survey", "https://www.usgs.gov/faqs/why-are-there-so-many-faults-quaternary-faults-database-same-name", "Describes how segments can differ in age of last movement and other attributes.")
		]
	}),
	geologicMapEntry({
		slug: "does-zooming-in-on-a-geologic-map-reveal-more-geologic-detail",
		title: "Does zooming in on a geologic map reveal more geologic detail?",
		bottomLine: "Only if the service switches to a more detailed dataset. Enlarging the same map makes the symbols bigger without reducing uncertainty or adding units that were too small to show at its source scale. For a local question, look for mapping compiled at a suitable scale.",
		stableCore: ["A source map has a limit on useful detail.", "Digital zoom can enlarge the display without changing the underlying observations."],
		openQuestions: ["What scale was the geologic layer compiled at?", "Does the service actually switch layers as you zoom?"],
		whatWouldChangeMinds: ["Use higher-detail mapping or new observations when available."],
		misconceptions: ["A line displayed to more decimal places does not become more accurate."],
		editorSummary: "A source map has a limit on useful detail.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "What scale was the geologic layer compiled at?",
		uncertainty: "Maps compiled for regional use can omit features important locally.",
		sources: [
			reference("Locational Accuracy and Resolution in Geologic Mapping", "U.S. Geological Survey", "https://pubs.usgs.gov/of/1998/of98-487/haug1.html", "Relates map scale and symbol precision to observations and mapping practice."),
			reference("Map Database for Surficial Materials in the Conterminous United States", "U.S. Geological Survey", "https://pubs.usgs.gov/ds/425/", "Describes surficial mapping and limits on the intended scale.")
		]
	}),
	geologicMapEntry({
		slug: "is-a-geologic-cross-section-a-direct-picture-of-underground-rock",
		title: "Is a geologic cross-section a direct picture of underground rock?",
		bottomLine: "No. A cross-section is an interpretation of the geology along a line on the map. Rock exposed at the surface, measurements of layer orientation and boreholes can constrain the drawing. Between observations, the geologist has to infer how layers and faults continue beneath the ground.",
		stableCore: ["A cross-section combines observations with interpretation.", "Direct evidence can be much sparser below the surface than at outcrops."],
		openQuestions: ["Which features are supported by holes or other subsurface data?", "How much of the section is an interpolation between measurements?"],
		whatWouldChangeMinds: ["Use explanatory notes and independent observations to assess uncertain geometry."],
		misconceptions: ["A sharp drawn boundary does not mean someone observed it along its full length."],
		editorSummary: "A cross-section combines observations with interpretation.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "Which features are supported by holes or other subsurface data?",
		uncertainty: "Several interpretations may fit sparse observations.",
		sources: [
			reference("Creating and Managing Digital Geologic Cross Sections", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2005/1428/thoms/index.html", "Explains the evidence and geometry used to construct a cross-section."),
			reference("Digital Geologic Map Standards: Cross-section Description", "U.S. Geological Survey", "https://pubs.usgs.gov/of/1995/0525c/report.pdf#page=28", "Describes a geologic cross-section as the author's interpretation from the surface downward.")
		]
	}),
	geologicMapEntry({
		slug: "can-a-geologic-cross-section-make-rock-layers-look-steeper",
		title: "Can a geologic cross-section make rock layers look steeper than they are?",
		bottomLine: "Yes. If the drafter stretches the vertical scale relative to the horizontal scale, inclined beds can appear steeper. A section drawn in a direction other than the true dip can also show a different apparent angle. Check both scales and the section direction before reading a slope from the page.",
		stableCore: ["Vertical exaggeration changes displayed angles.", "Section direction affects apparent dip."],
		openQuestions: ["Do the horizontal and vertical scales match?", "Is the section aligned with the true dip direction?"],
		whatWouldChangeMinds: ["Use the actual scales and orientation when interpreting an angle."],
		misconceptions: ["A steep angle on an exaggerated drawing is not automatically a steep true dip."],
		editorSummary: "Vertical exaggeration changes displayed angles.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "Do the horizontal and vertical scales match?",
		uncertainty: "Sections may use exaggeration to show features that would otherwise be hard to see.",
		sources: [
			reference("Creating and Managing Digital Geologic Cross Sections", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2005/1428/thoms/index.html", "Explains the evidence and geometry used to construct a cross-section."),
			reference("Overview of Relative Age and Orientation of Geologic Layers", "BCcampus", "https://pressbooks.bccampus.ca/geolmanualed2/chapter/overview-of-strike-dip-and-structural-cross-sections/", "Explains apparent dip and how to infer true thickness from maps or sections.")
		]
	}),
	geologicMapEntry({
		slug: "do-strike-and-dip-symbols-show-the-slope-of-the-ground",
		title: "Do strike and dip symbols show the slope of the ground?",
		bottomLine: "Usually they describe the orientation of a geologic surface, such as bedding, rather than the terrain. Strike is the direction of a horizontal line on that plane. Dip is how steeply the plane descends and in which direction. A tilted layer can run beneath flat ground, and a level layer can cross a steep hillside.",
		stableCore: ["Strike gives a horizontal direction on the mapped plane.", "Dip describes the plane's steepest downward angle and direction."],
		openQuestions: ["Is the symbol for bedding, foliation or another surface?", "Does the number describe the geologic surface or terrain slope?"],
		whatWouldChangeMinds: ["Use topographic contours for terrain and the symbol legend for rock orientation."],
		misconceptions: ["A 30-degree bedding dip does not establish a 30-degree hillside."],
		editorSummary: "Strike gives a horizontal direction on the mapped plane.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "Is the symbol for bedding, foliation or another surface?",
		uncertainty: "A point measurement may not represent an entire map unit.",
		sources: [
			reference("Orientation of Structures", "Geosciences LibreTexts", "https://geo.libretexts.org/Bookshelves/Geology/Geological_Structures_-_A_Practical_Introduction_%28Waldron_and_Snyder%29/01%253A_Topics/1.02%253A_Orientation_of_Structures", "Defines strike and dip and distinguishes geologic planes from topography."),
			reference("Geologic Map Symbols", "U.S. Geological Survey", "https://pubs.usgs.gov/gp/0916/report.pdf#page=2", "Shows symbols for contacts, faults and structural orientations.")
		]
	}),
	geologicMapEntry({
		slug: "does-the-width-of-a-rock-band-on-a-map-give-its-true-thickness",
		title: "Does the width of a rock band on a map give its true thickness?",
		bottomLine: "Not generally. A map shows how much ground the layer occupies at the mapped surface. True thickness is measured perpendicular to the layer's boundaries. A gently dipping thin bed can occupy a wide band on flat ground, while a vertical bed measured across its strike can show its true thickness in map view.",
		stableCore: ["Outcrop width depends on dip and the shape of the ground.", "True thickness is measured at right angles to the boundaries."],
		openQuestions: ["In what direction was the width measured?", "Does the cross-section show both boundaries without vertical exaggeration?"],
		whatWouldChangeMinds: ["Use geometry or measured sections to estimate true thickness."],
		misconceptions: ["A broad band on the map need not represent a thick rock layer."],
		editorSummary: "Outcrop width depends on dip and the shape of the ground.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "In what direction was the width measured?",
		uncertainty: "Irregular boundaries and uneven ground make the relationship less simple.",
		sources: [
			reference("Overview of Relative Age and Orientation of Geologic Layers", "BCcampus", "https://pressbooks.bccampus.ca/geolmanualed2/chapter/overview-of-strike-dip-and-structural-cross-sections/", "Explains apparent dip and how to infer true thickness from maps or sections."),
			reference("Structural Geology and Map Interpretation: Planes, Topography and Map Patterns", "Delft University of Technology", "https://ocw.tudelft.nl/wp-content/uploads/Structural_Geology___Map_Interpretation_Ch3.pdf#page=10", "Shows the relation between dip, map width and true thickness.")
		]
	}),
	geologicMapEntry({
		slug: "does-the-age-on-a-geologic-map-give-the-exact-age-of-every-rock",
		title: "Does a geologic map’s age label give the exact age of every rock in a unit?",
		bottomLine: "No. A map unit's label often gives an age range or a period rather than a date for every specimen. Geologists can combine fossils, dated samples and relationships between units to assign the range. A label is not a guarantee that all the rocks formed at the same time.",
		stableCore: ["Age labels are properties of the interpreted map unit.", "A unit can include layers formed at different times within a range."],
		openQuestions: ["What kind of evidence supports the assigned age?", "Does the label date original formation or a later event?"],
		whatWouldChangeMinds: ["Use sample-level evidence and its uncertainty for an exact dating question."],
		misconceptions: ["A period name is not an exact date for each rock."],
		editorSummary: "Age labels are properties of the interpreted map unit.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "What kind of evidence supports the assigned age?",
		uncertainty: "Coverage and precision vary with the unit and available evidence.",
		sources: [
			reference("Action Plan for a Geologic Database", "U.S. Geological Survey", "https://pubs.usgs.gov/of/2001/0435/pdf/of01-435.pdf#page=17", "Describes map generalization and different kinds of evidence about rock age."),
			reference("Cooperative National Geologic Map", "U.S. Geological Survey", "https://ngmdb.usgs.gov/nationalgeology/", "Distinguishes source geologic units, generalized views and unit age ranges.")
		]
	}),
	geologicMapEntry({
		slug: "can-one-national-geologic-map-match-the-detail-of-all-its-local-source-maps",
		title: "Can one national geologic map preserve the detail of every local source map?",
		bottomLine: "Not generally. A map designed for comparison across a large area can group detailed local units into broader classes by rock type and age. It may leave out some small areas or features that local maps show. A national layer helps explain regional patterns; local sources are better for resolving those details.",
		stableCore: ["A synthesis can combine multiple local units into fewer groups.", "The intended scale and grouping affect the detail shown."],
		openQuestions: ["What scale and classification does the national layer use?", "Can the source unit descriptions be retrieved?"],
		whatWouldChangeMinds: ["Consult the local source map when a broader group hides a distinction that matters."],
		misconceptions: ["A more uniform map is not necessarily a more detailed map."],
		editorSummary: "A synthesis can combine multiple local units into fewer groups.",
		population: "Geologic maps, legends and companion cross-sections, with examples from North American mapping.",
		scope: "What scale and classification does the national layer use?",
		uncertainty: "National maps can offer different views of the underlying source records.",
		sources: [
			reference("A Synthesis Engine for Constructing Geologic Maps of the United States", "U.S. Geological Survey", "https://pubs.usgs.gov/publication/dr1210/full", "Explains how source units are grouped by age and rock properties."),
			reference("Cooperative National Geologic Map", "U.S. Geological Survey", "https://ngmdb.usgs.gov/nationalgeology/", "Distinguishes source geologic units, generalized views and unit age ranges.")
		]
	})
];
