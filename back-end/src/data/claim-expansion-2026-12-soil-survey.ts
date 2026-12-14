import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T09:02:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function soilSurveyEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "agriculture-and-food-systems",
		searchDatabases: ["USDA Natural Resources Conservation Service soil survey manuals, Web Soil Survey documentation and technical guidance"],
		excludedEvidence: ["Exclude property-specific approval, engineering conclusions and present soil conditions inferred solely from map ratings."]
	}, checkedAt);
}

export const soilSurveyClaims = [
	soilSurveyEntry({
		slug: "does-one-color-on-a-soil-map-mean-the-same-soil-everywhere-inside-it",
		title: "Does one color on a soil map mean the same soil everywhere inside it?",
		bottomLine: "No. A USDA soil map polygon outlines a map unit that can contain several soil components and sometimes nonsoil areas. The map unit may be named for its dominant soils even when smaller patches of other soils are present. The component table describes the mixture without locating every patch.",
		stableCore: ["Map units can contain several soil and nonsoil components.", "The main label need not list every minor soil."],
		openQuestions: ["What are the major and minor components in the mapped unit?", "Which parts of the site have been examined directly?"],
		whatWouldChangeMinds: ["Use the component descriptions and local observations to check a particular location."],
		misconceptions: ["A uniform map fill does not establish uniform soil."],
		editorSummary: "Map units can contain several soil and nonsoil components.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "What are the major and minor components in the mapped unit?",
		uncertainty: "The locations of smaller component patches are generally not shown.",
		sources: [
			reference("Soil Survey Manual: Mapping Soils", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2022-09/SSM-ch4.pdf#page=14", "Describes major and minor components within a mapped area."),
			reference("Soil Survey Geographic Database", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/resources/data-and-reports/soil-survey-geographic-database-ssurgo", "Explains detailed soil mapping, component information and scale.")
		]
	}),
	soilSurveyEntry({
		slug: "-is-dominant-condition-the-same-as-dominant-component-in-a-soil-map",
		title: "Is dominant condition the same as dominant component on a soil map?",
		bottomLine: "No. Dominant component uses the largest individual soil component. Dominant condition combines components with the same rating before finding the largest group. If one component covers 40% and is rated differently from two components covering 35% and 25%, the dominant condition is the rating shared by the latter two.",
		stableCore: ["Dominant component selects a single component.", "Dominant condition groups the percentages by rating."],
		openQuestions: ["Which method produced this thematic map?", "Do several different components have the same rating?"],
		whatWouldChangeMinds: ["Read the aggregation method and component percentages when two views disagree."],
		misconceptions: ["The largest named soil component need not determine the largest rating group."],
		editorSummary: "Dominant component selects a single component.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "Which method produced this thematic map?",
		uncertainty: "Tie-breaking and treatment of missing values depend on the report settings.",
		sources: [
			reference("Web Soil Survey Rules and Report Manager: Aggregation Methods", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2022-08/Chapter_27__Web_Soil_Survey_Rules_and_Report_Manager_User_Guide.pdf#page=65", "Defines the dominant component and dominant condition methods."),
			reference("Soil Survey Manual: Soil Reports and Thematic Maps", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2022-09/The-Soil-Survey-Manual.pdf#page=610", "Explains how soil component data are summarized into map unit ratings.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-the-same-soil-map-symbol-identify-the-same-unit-in-different-counties",
		title: "Does the same soil map symbol identify the same unit in different counties?",
		bottomLine: "Not necessarily. A short USDA soil map symbol identifies a unit within its survey area. Another survey area can use the same symbol for a different unit. Use the map unit key or the combination of survey-area and unit symbols to match units across area boundaries.",
		stableCore: ["The short symbol is local to its survey area.", "A map unit key identifies the table record across survey areas."],
		openQuestions: ["Are both maps from the same survey area?", "Do the underlying unit keys actually match?"],
		whatWouldChangeMinds: ["Join cross-area records by the documented key rather than the short symbol alone."],
		misconceptions: ["Matching short symbols are not sufficient to establish matching soils."],
		editorSummary: "The short symbol is local to its survey area.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "Are both maps from the same survey area?",
		uncertainty: "Survey areas do not always line up exactly with county boundaries.",
		sources: [
			reference("Soil Data Access: Fundamental Query", "USDA Natural Resources Conservation Service", "https://sdmdataaccess.nrcs.usda.gov/documents/FundamentalQuery.pdf#page=4", "Distinguishes local map unit symbols from keys valid across areas."),
			reference("Ecological Site Extent Data Fields", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/publications/Ecological%20Site%20Extent%20-%20Query%20by%20MLRA%20and%20Ecological%20Site%20.html", "Defines survey-area, local and national symbols, and the map unit key.")
		]
	}),
	soilSurveyEntry({
		slug: "-can-one-soil-series-appear-in-several-mapped-slope-classes",
		title: "Can one soil series appear in several mapped slope classes?",
		bottomLine: "Yes. A survey can distinguish phases of the same soil series by slope or another property that matters for land use. For example, the same series can occur on nearly level land and on a slope. The mapped phases can have different interpretations even though the series name is the same.",
		stableCore: ["A phase can describe a slope class or another property relevant to a use.", "Different map units can share the same soil series."],
		openQuestions: ["What phase terms follow the series name?", "Which interpretation is affected by the phase distinction?"],
		whatWouldChangeMinds: ["Compare the entire map unit name and its description, not just the series."],
		misconceptions: ["Two units with the same series name do not necessarily have the same slope."],
		editorSummary: "A phase can describe a slope class or another property relevant to a use.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "What phase terms follow the series name?",
		uncertainty: "Phase categories vary with survey purpose and mapping conventions.",
		sources: [
			reference("Soil Survey Manual: Phases Used in Naming Map Units", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2022-09/The-Soil-Survey-Manual.pdf#page=301", "Explains slope, wetness and other phases used in map names."),
			reference("Soil Taxonomy", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/resources/guides-and-instructions/soil-taxonomy", "Describes the classification system used for soil survey components.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-a-twelve-percent-soil-slope-mean-twelve-degrees",
		title: "Does a 12% slope on a soil map mean 12 degrees?",
		bottomLine: "No. Percent slope is vertical rise divided by horizontal run, multiplied by 100. A slope that rises 12 feet over 100 horizontal feet is 12%, or about 6.8 degrees. A range in the soil map unit name is a slope class, not an exact measurement of every point inside the unit.",
		stableCore: ["Percent slope and degrees use different units.", "A slope range in the unit name is a class description."],
		openQuestions: ["Is the value expressed as a percentage or in degrees?", "Does the label specify a range rather than a point value?"],
		whatWouldChangeMinds: ["Use the stated units and local measurements when an exact grade matters."],
		misconceptions: ["A 12% slope is not a 12-degree angle."],
		editorSummary: "Percent slope and degrees use different units.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "Is the value expressed as a percentage or in degrees?",
		uncertainty: "Local slope can vary within a map unit.",
		sources: [
			reference("National Engineering Handbook: Measurement of Vertical Distance", "USDA Natural Resources Conservation Service", "https://directives.nrcs.usda.gov/sites/default/files2/1712930814/33252.pdf#page=40", "Defines slope as vertical rise relative to horizontal distance."),
			reference("Soil Survey Manual: Phases Used in Naming Map Units", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2022-09/The-Soil-Survey-Manual.pdf#page=301", "Explains slope, wetness and other phases used in map names.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-depth-to-a-restrictive-soil-layer-always-mean-depth-to-bedrock",
		title: "Does depth to a restrictive soil layer always mean depth to bedrock?",
		bottomLine: "No. Bedrock can restrict roots or water movement, but a dense, cemented or frozen layer can also be restrictive. A report specifically for depth to bedrock filters for that kind of layer. A more general restriction depth can refer to a shallower layer of a different kind.",
		stableCore: ["Several kinds of layers can restrict root growth or movement of water.", "Depth and kind are separate data fields."],
		openQuestions: ["What kind of restrictive layer did the report select?", "Is the depth a representative value or the stated range?"],
		whatWouldChangeMinds: ["Read both the restriction kind and the depth before interpreting the number."],
		misconceptions: ["A restrictive layer is not necessarily solid bedrock."],
		editorSummary: "Several kinds of layers can restrict root growth or movement of water.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "What kind of restrictive layer did the report select?",
		uncertainty: "A mapped representative value does not fix the depth at a particular point.",
		sources: [
			reference("Restrictive Layer Depth", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2023-05/BedrockDepth_Minimum.pdf", "Distinguishes restrictive layer types and describes representative depths."),
			reference("National Soil Survey Handbook: Soil Interpretations", "USDA Natural Resources Conservation Service", "https://directives.nrcs.usda.gov/sites/default/files2/1725389663/National%20Soil%20Survey%20Handbook%20%28entire%20handbook%29.pdf#page=299", "Describes how depth and layer type are used to report bedrock depth.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-available-water-capacity-tell-you-how-wet-the-soil-is-today",
		title: "Does a soil’s available water capacity tell you how wet it is today?",
		bottomLine: "No. Available water capacity estimates the water held between field capacity, after excess water has drained, and the point at which plants can no longer extract enough to recover from wilting. It describes storage capacity, not how much of that capacity is filled now. The same soil can be dry after a rainless period and wetter after rain.",
		stableCore: ["The measure concerns plant-available storage between reference moisture levels.", "Current moisture depends on recent weather and water use."],
		openQuestions: ["What depth does the capacity estimate cover?", "What do recent measurements show about current water content?"],
		whatWouldChangeMinds: ["Use a current soil moisture measurement to assess today's wetness."],
		misconceptions: ["High storage capacity does not mean the soil is currently wet."],
		editorSummary: "The measure concerns plant-available storage between reference moisture levels.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "What depth does the capacity estimate cover?",
		uncertainty: "Rock fragments and rooting depth can change the usable storage.",
		sources: [
			reference("Soil Quality Indicators: Available Water Capacity", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2022-10/nrcs142p2_051590.pdf", "Defines available water capacity and the effects of texture, fragments and soil depth."),
			reference("Soil Health Glossary", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/state-offices/north-dakota/soil-health-glossary", "Explains plant-available water between field capacity and wilting.")
		]
	}),
	soilSurveyEntry({
		slug: "-what-does-a-over-d-mean-in-a-hydrologic-soil-group",
		title: "What does A/D mean in a hydrologic soil group?",
		bottomLine: "A/D gives two ratings for the same soil: A if adequately drained and D in the undrained condition. The first letter is not an average or intermediate group. The applicable class depends on the drainage condition assumed for the runoff estimate.",
		stableCore: ["The first letter in the dual group is for drained conditions.", "The second letter is for undrained conditions."],
		openQuestions: ["What drainage condition does the estimate assume?", "Is existing drainage actually functioning at the site?"],
		whatWouldChangeMinds: ["Match the scenario to the appropriate letter before interpreting runoff potential."],
		misconceptions: ["A/D does not mean a class halfway between A and D."],
		editorSummary: "The first letter in the dual group is for drained conditions.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "What drainage condition does the estimate assume?",
		uncertainty: "A survey rating does not confirm current operation of a local drain.",
		sources: [
			reference("National Engineering Handbook: Hydrologic Soil Groups", "USDA Natural Resources Conservation Service", "https://directives.nrcs.usda.gov/sites/default/files2/1712930597/11905.pdf#page=11", "Explains paired hydrologic soil groups for drained and undrained conditions."),
			reference("New Hampshire Soil Data Dictionary", "USDA Natural Resources Conservation Service", "https://nrcs.usda.gov/sites/default/files/2022-11/NH%20Soil%20Data%20Dictionary-2013.pdf#page=8", "Explains what natural drainage classes describe and when alteration matters.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-a-hydric-component-mean-an-entire-soil-map-unit-is-hydric",
		title: "Does a hydric component mean an entire soil map unit is hydric?",
		bottomLine: "No. A map unit can contain hydric and nonhydric soils. The hydric component may be a small share of that unit, and the component table does not locate every hydric patch. The map is useful for screening; it cannot establish the soil status of each point inside the boundary.",
		stableCore: ["Hydric lists can include both major and minor components.", "A component's presence is different from the area it occupies."],
		openQuestions: ["What share of the mapped unit is assigned to hydric components?", "Where are the field observations relative to the mapped boundary?"],
		whatWouldChangeMinds: ["Use local soil evidence when the status of a specific location matters."],
		misconceptions: ["The presence of a hydric component does not classify the entire polygon."],
		editorSummary: "Hydric lists can include both major and minor components.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "What share of the mapped unit is assigned to hydric components?",
		uncertainty: "Some component descriptions themselves cover a range of hydric and nonhydric characteristics.",
		sources: [
			reference("National Technical Committee for Hydric Soils", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/conservation-basics/soil/national-technical-committee-for-hydric-soils-ntchs", "Explains that a mapped unit can contain only a small percentage of hydric soils."),
			reference("Soil Survey Manual: Mapping Soils", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2022-09/SSM-ch4.pdf#page=14", "Describes major and minor components within a mapped area.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-prime-farmland-if-drained-show-that-a-field-is-currently-drained",
		title: "Does “prime farmland if drained” show that a field is currently drained?",
		bottomLine: "No. The phrase is conditional. It says the mapped soil can meet that farmland classification if the drainage condition is satisfied. It does not establish that drains are installed or functioning, or that the field is currently used to grow crops.",
		stableCore: ["The soil map label includes an explicit condition.", "Current drainage is an on-site fact distinct from the conditional rating."],
		openQuestions: ["Which qualification is listed in the report?", "Is there evidence the condition is met in the area being assessed?"],
		whatWouldChangeMinds: ["Verify the field condition separately from reading the soil rating."],
		misconceptions: ["A conditional capability rating is not a record of work already completed."],
		editorSummary: "The soil map label includes an explicit condition.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "Which qualification is listed in the report?",
		uncertainty: "The qualifier and its application can vary by category and assessment purpose.",
		sources: [
			reference("Instructions for Calculating and Mapping Soils With Qualified Farmland Class", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/sites/default/files/2025-08/FY26%20ID%20NRCS%20ACEP-ALE%20Entity%20Parcel%20Application%20Packet%20General.pdf#page=44", "Explains why conditional farmland ratings and their actual field conditions are assessed separately."),
			reference("New Jersey Soils", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/state-offices/new-jersey/new-jersey-soils", "Describes available soil attributes and conditional farmland classifications.")
		]
	}),
	soilSurveyEntry({
		slug: "-are-statsgo2-and-ssurgo-just-different-formats-for-the-same-soil-map",
		title: "Are STATSGO2 and SSURGO just different formats for the same soil map?",
		bottomLine: "No. STATSGO2 is a generalized USDA inventory designed for broad regional planning. SSURGO generally offers finer soil mapping where available. Zooming in on the generalized layer cannot reveal boundaries or smaller soil units that were never included in it.",
		stableCore: ["STATSGO2 represents soils at a broader scale.", "More detailed SSURGO products retain smaller mapping units."],
		openQuestions: ["Which dataset underlies the display?", "What scale and coverage are appropriate for the question?"],
		whatWouldChangeMinds: ["Use the relevant detailed survey when the generalized units hide a difference that matters."],
		misconceptions: ["Different data resolution is not just a download format choice."],
		editorSummary: "STATSGO2 represents soils at a broader scale.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "Which dataset underlies the display?",
		uncertainty: "Availability and mapping intensity depend on the area.",
		sources: [
			reference("Description of the STATSGO2 Database", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/resources/data-and-reports/description-of-statsgo2-database", "Describes the broad regional planning purpose and scale of the generalized map."),
			reference("Soil Survey Geographic Database", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/resources/data-and-reports/soil-survey-geographic-database-ssurgo", "Explains detailed soil mapping, component information and scale.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-a-ten-meter-soil-grid-mean-the-soil-was-measured-every-ten-meters",
		title: "Does a 10-meter soil grid mean soil was measured every 10 meters?",
		bottomLine: "No. A USDA gridded soil product can put mapped polygons onto a regular grid. A cell then records the mapped unit assigned at that location rather than a new soil observation. The cell spacing describes the digital representation, not the sampling density or certainty at each cell.",
		stableCore: ["Grid cells can represent existing map-unit polygons.", "Cell size does not specify spacing between soil field observations."],
		openQuestions: ["Which survey source was turned into the grid?", "Does the original map distinguish features at this scale?"],
		whatWouldChangeMinds: ["Check the source mapping and support before making fine-scale interpretations."],
		misconceptions: ["A 10-meter grid does not prove one measurement per 10-meter cell."],
		editorSummary: "Grid cells can represent existing map-unit polygons.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "Which survey source was turned into the grid?",
		uncertainty: "Rasterizing a boundary can alter how it appears without increasing source detail.",
		sources: [
			reference("SSURGO Portal", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/resources/data-and-reports/ssurgo-portal", "Describes rasterizing vector soil map polygons into 10-meter or 30-meter cells."),
			reference("National Soil Survey Handbook: Soil Map Raster Attributes", "USDA Natural Resources Conservation Service", "https://directives.nrcs.usda.gov/sites/default/files2/1719847021/National%20Soil%20Survey%20Handbook%20%28entire%20handbook%29.pdf#page=1109", "Explains that raster values reflect map unit keys derived from polygon delineations.")
		]
	}),
	soilSurveyEntry({
		slug: "-does-a-favorable-soil-rating-for-one-use-apply-to-every-use",
		title: "Does a favorable soil rating for one use apply to every use?",
		bottomLine: "No. Soil survey interpretations are prepared for particular uses and assumptions. Properties that matter for a recreational trail can differ from the properties relevant to crop production or building foundations. The rating is a screening tool for that use, and consequential decisions can require a site investigation.",
		stableCore: ["Interpretations identify properties relevant to a particular purpose.", "An interpretation is not a universal soil quality label."],
		openQuestions: ["Which specific use and assumptions produced the rating?", "What local information was not available to the survey?"],
		whatWouldChangeMinds: ["Read the use-specific criteria and check the site for decisions that depend on exact conditions."],
		misconceptions: ["A favorable soil rating is not a general approval for any project."],
		editorSummary: "Interpretations identify properties relevant to a particular purpose.",
		population: "U.S. soil survey units, property ratings and use-specific interpretations.",
		scope: "Which specific use and assumptions produced the rating?",
		uncertainty: "Mapping units and interpretations cannot capture all local design constraints.",
		sources: [
			reference("Soil Surveys Can Help You", "USDA Natural Resources Conservation Service", "https://www.nrcs.usda.gov/conservation-basics/soil/soil-surveys-can-help-you", "Lists use-specific soil information and planning applications."),
			reference("Minnesota NRCS Guidance for Subsurface Investigations", "USDA Natural Resources Conservation Service", "https://directives.nrcs.usda.gov/sites/default/files2/1768226830/Minnesota%20NRCS%20Guidance%20for%20Subsurface%20Investigations.pdf#page=4", "Separates review of survey maps from on-site subsurface investigation.")
		]
	})
];
