import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T06:04:05.000Z";
const topicSlug = "arts-and-creativity";

export const digitalImagingClaims = [
	reviewedEntry({
		topicSlug,
		slug: "does-changing-an-images-ppi-setting-add-pixels",
		title: "Does changing an image’s PPI setting add pixels?",
		bottomLine: "No, not by itself. Without resampling, changing pixels per inch changes the intended print size, not the pixel data. A 3,000-pixel-wide image spans 10 inches at 300 pixels per inch and 20 inches at 150 pixels per inch.",
		stableCore: [
			"Changing the stored PPI value and resampling the image are separate operations.",
			"An app or printer can override the stored print-size suggestion."
		],
		openQuestions: [
			"Did the pixel dimensions actually change?",
			"What physical width was used for the output?"
		],
		whatWouldChangeMinds: ["Compare pixel dimensions before and after changing the resolution setting."],
		misconceptions: ["A higher PPI label is not a new higher-detail capture."],
		editorSummary: "Without resampling, PPI sets how densely existing pixels are placed in a print.",
		population: "Raster photos and images prepared for print.",
		scope: "Distinguish changing the print scale from changing the sampled image.",
		excludedEvidence: ["Exclude claiming a universal print density for all viewing distances or uses."],
		uncertainty: "The printed result also depends on source detail and output settings.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Image Size, Resolution, and Resampling", "Adobe", 2026, "https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html", "", "Explains the fixed relationship between pixels, resolution and physical size without resampling.", "technical_reference", "supports", checkedAt),
			researchSource("Printed Image Resolution", "Adobe", 2026, "https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/printed-image-resolution.html", "", "Distinguishes printed image density from the number of pixels.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "are-printer-dots-per-inch-and-image-pixels-per-inch-the-same",
		title: "Are printer dots per inch and image pixels per inch the same?",
		bottomLine: "No. Pixels per inch describes how densely the image’s pixels are placed on the print. Printer dots per inch describes the printer’s marking resolution. A printer may use several small ink dots to represent the color and tone associated with one image pixel.",
		stableCore: [
			"Different printing systems turn image values into marks in different ways.",
			"A printer’s advertised DPI does not tell you how many pixels the original image contains."
		],
		openQuestions: [
			"Does the number describe the image placed on the page or the printer’s output capability?",
			"At what physical size is the picture being printed?"
		],
		whatWouldChangeMinds: ["Compare the image’s effective PPI and the printer’s specifications separately."],
		misconceptions: ["A 1,200 dpi printer does not necessarily need an image with 1,200 pixels per inch."],
		editorSummary: "Image sampling density and printer marking density are distinct.",
		population: "Digital photos and graphics sent to a printing system.",
		scope: "Clarify PPI versus DPI without recommending one output resolution.",
		excludedEvidence: ["Exclude treating halftone screen frequency as image PPI."],
		uncertainty: "Different printers, papers and viewing conditions affect visible detail.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Printed Image Resolution", "Adobe", 2026, "https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/printed-image-resolution.html", "", "Defines pixels assigned per printed inch of the image.", "technical_reference", "supports", checkedAt),
			researchSource("Printer Resolution and Screen Frequency", "Adobe", undefined, "https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/printer-resolution.html", "", "Distinguishes printer dot resolution from image resolution and screen frequency.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-saving-a-jpeg-as-png-bring-back-detail-jpeg-compression-removed",
		title: "Does saving a JPEG as PNG bring back detail JPEG compression removed?",
		bottomLine: "No. PNG can preserve the pixels decoded from the JPEG without adding another round of lossy compression. It cannot recover the image data that was discarded when the JPEG was originally made.",
		stableCore: [
			"The new file may be larger while containing no more original captured detail.",
			"If you still have a higher-quality original, it is a different starting point from the JPEG."
		],
		openQuestions: [
			"Is the original image available before lossy compression?",
			"Were there any other changes during the format conversion?"
		],
		whatWouldChangeMinds: ["Compare the output with the highest-quality available original, not just with the file sizes."],
		misconceptions: ["Lossless describes how the new file stores its input, not how that input was captured."],
		editorSummary: "A PNG copy cannot reverse earlier JPEG loss.",
		population: "Conversion of normally lossy photographic JPEGs to PNG.",
		scope: "Distinguish preserving decoded pixels from restoring discarded data.",
		excludedEvidence: ["Exclude exceptional lossless variants when describing common photographic JPEGs."],
		uncertainty: "A conversion can make other changes, such as color conversion or resizing.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("JPEG Image Encoding Family", "Library of Congress", undefined, "https://www.loc.gov/preservation/digital/formats/fdd/fdd000017.shtml", "", "Identifies common sequential and progressive JPEG encodings as lossy.", "technical_reference", "supports", checkedAt),
			researchSource("Portable Network Graphics Specification, Third Edition", "World Wide Web Consortium", 2025, "https://www.w3.org/TR/2025/REC-png-3-20250624/", "", "Defines PNG’s lossless storage for the raster data supplied to its encoder.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-larger-image-file-always-contain-more-visible-detail",
		title: "Does a larger image file always contain more visible detail?",
		bottomLine: "No. Two files containing the same decoded pixels can use different amounts of storage because of how they are encoded or what metadata they carry. Even at the same dimensions and bit depth, a flat-color graphic can compress differently from a photograph with lots of small variations.",
		stableCore: [
			"Pixel count and file size measure different things.",
			"Compression method, metadata and image content influence storage independently of captured detail."
		],
		openQuestions: [
			"Are the images encoded with the same compression and settings?",
			"Do the decoded dimensions and source quality actually differ?"
		],
		whatWouldChangeMinds: ["Compare the decoded images and their production history before ranking them by file size."],
		misconceptions: ["More bytes do not automatically imply more information about a photographed scene."],
		editorSummary: "File size can change without adding visible detail.",
		population: "Raster image files stored using comparable or different formats.",
		scope: "Explain why file size is an unreliable detail proxy.",
		excludedEvidence: ["Exclude using a file size alone to identify whether an image was altered."],
		uncertainty: "How easily a picture compresses depends on both content and encoder.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Portable Network Graphics Specification, Third Edition", "World Wide Web Consortium", 2025, "https://www.w3.org/TR/2025/REC-png-3-20250624/", "", "Describes lossless filtering, compression and ancillary data that can affect size.", "technical_reference", "supports", checkedAt),
			researchSource("Aspects of Collection Analysis for Preservation Digitization", "Library of Congress", undefined, "https://www.loc.gov/preservation/resources/rt/guide/guid_asp.html", "", "Distinguishes image encoding and file formats when evaluating preservation quality.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-higher-color-bit-depth-add-more-pixels",
		title: "Does a higher color bit depth add more pixels?",
		bottomLine: "No. Bit depth tells you how many values each pixel channel can store. For example, an 8-bit channel can represent 256 values, while a 16-bit integer channel can represent 65,536. The image can have the same width and height either way.",
		stableCore: [
			"Extra levels can help preserve smooth tonal changes during editing.",
			"Converting an existing 8-bit image to a higher bit depth does not recover values already rounded away."
		],
		openQuestions: [
			"Are the reported bits per channel or per pixel?",
			"Was the source captured at that depth or converted afterward?"
		],
		whatWouldChangeMinds: ["Check the dimensions and channel bit depth separately and trace the original capture."],
		misconceptions: ["A higher bit depth does not make the image physically wider in pixels."],
		editorSummary: "Bit depth governs tonal steps per channel, not spatial sampling.",
		population: "Integer-channel digital raster images.",
		scope: "Distinguish tonal representation from pixel dimensions.",
		excludedEvidence: ["Exclude assuming every HDR or floating-point format uses the same encoding."],
		uncertainty: "Visible benefit depends on the source, edits and final display.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Bit Depth in Photoshop", "Adobe", 2026, "https://helpx.adobe.com/photoshop/desktop/adjust-color/color-modes/bit-depth-in-photoshop.html", "", "Explains channel depth, representable values and editing latitude.", "technical_reference", "supports", checkedAt),
			researchSource("Portable Network Graphics Specification, Third Edition", "World Wide Web Consortium", 2025, "https://www.w3.org/TR/2025/REC-png-3-20250624/", "", "Defines image dimensions and sample bit depths as distinct fields.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "do-identical-rgb-values-always-represent-the-same-color",
		title: "Do identical RGB values always represent the same color?",
		bottomLine: "No. RGB numbers only specify a color once you know the color space. The same red, green and blue numbers can refer to different colors in sRGB and Display P3. Managed software uses the profile or an agreed default to interpret them.",
		stableCore: [
			"A profile describes how to interpret the numbers rather than increasing the number of pixels.",
			"A display may not be able to reproduce all colors defined by the source space."
		],
		openQuestions: [
			"Is the file tagged with a profile or relying on a default?",
			"Is the viewer applying color management?"
		],
		whatWouldChangeMinds: ["Compare the values after interpreting both files in their stated color spaces."],
		misconceptions: ["Matching channel numbers alone do not guarantee matching colors."],
		editorSummary: "RGB numbers need a color-space definition to specify a color.",
		population: "RGB imagery in common defined display color spaces.",
		scope: "Explain why numerical values depend on color-space interpretation.",
		excludedEvidence: ["Exclude assuming all screens show the same physical color."],
		uncertainty: "Default interpretation and display capabilities vary.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("CSS Color Module Level 4", "World Wide Web Consortium", 2026, "https://www.w3.org/TR/2026/CRD-css-color-4-20260825/", "", "Defines sRGB and Display P3 as distinct spaces, each with RGB components.", "technical_reference", "supports", checkedAt),
			researchSource("Portable Network Graphics Specification, Third Edition", "World Wide Web Consortium", 2025, "https://www.w3.org/TR/2025/REC-png-3-20250624/", "", "Specifies how an embedded ICC profile defines interpretation of PNG color samples.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "is-assigning-an-image-color-profile-the-same-as-converting-to-it",
		title: "Is assigning an image color profile the same as converting to it?",
		bottomLine: "No. Assigning a profile changes how existing color numbers are interpreted and can make an image look different. Converting to a profile usually changes the numbers to preserve the appearance as closely as the destination space allows.",
		stableCore: [
			"Assignment can be appropriate when the image’s correct original interpretation is known but missing.",
			"Conversion can change colors the destination cannot reproduce exactly."
		],
		openQuestions: [
			"Was the original profile missing or wrong, or is the image being prepared for another output space?",
			"Does the destination reproduce the source’s full range of colors?"
		],
		whatWouldChangeMinds: ["Check both pixel values and the source and destination profiles before assessing a color shift."],
		misconceptions: ["Two files with different channel numbers can be intended to look alike."],
		editorSummary: "Assignment changes interpretation; conversion maps colors into a new space.",
		population: "Color-managed RGB image workflows.",
		scope: "Distinguish two operations on image profiles.",
		excludedEvidence: ["Exclude recommending a specific printing profile or conversion setting."],
		uncertainty: "Exact appearance depends on gamut and transformation choices.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Change Color Profiles in Photoshop", "Adobe", undefined, "https://helpx.adobe.com/photoshop/desktop/adjust-color/color-profiles/change-color-profile-for-documents.html", "", "Directly distinguishes leaving values unchanged from converting them for a new profile.", "technical_reference", "supports", checkedAt),
			researchSource("CSS Color Module Level 4", "World Wide Web Consortium", 2026, "https://www.w3.org/TR/2026/CRD-css-color-4-20260825/", "", "Explains predefined color spaces and transformations between their coordinates.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-putting-a-photo-in-an-svg-make-it-scale-like-vector-art",
		title: "Does putting a photo in an SVG make it scale like vector art?",
		bottomLine: "No. SVG can store shapes as paths and can also contain a raster image. The paths can be drawn at different sizes from their geometry. A photo inside the SVG still has its original pixels and can look soft or blocky when enlarged.",
		stableCore: [
			"One design can combine vector outlines and pixel-based pictures.",
			"The format of the outer file does not tell you that all its contents are vector shapes."
		],
		openQuestions: [
			"Is the element a path or a raster picture?",
			"How many original pixels does the embedded image contain?"
		],
		whatWouldChangeMinds: ["Inspect what the SVG actually contains before choosing a size for print or display."],
		misconceptions: ["A filename ending in SVG does not give every element unlimited detail when scaled."],
		editorSummary: "Embedded raster images retain their pixel limits inside an SVG.",
		population: "Scalable Vector Graphics with embedded or referenced photos.",
		scope: "Distinguish scalable paths from raster elements.",
		excludedEvidence: ["Exclude assuming all viewers reproduce all SVG content identically."],
		uncertainty: "Rendering depends on the raster resolution, enlargement and software.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("SVG 2: Embedded Content", "World Wide Web Consortium", undefined, "https://www.w3.org/TR/SVG2/embedded.html", "", "Specifies how an SVG image element can display raster formats such as JPEG or PNG.", "technical_reference", "supports", checkedAt),
			researchSource("Scalable Vector Graphics 1.1, Second Edition", "World Wide Web Consortium", 2011, "https://www.w3.org/TR/SVG11/intro.html", "", "Defines SVG graphics as capable of combining vector shapes, images and text.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-white-background-in-a-png-have-to-be-transparent",
		title: "Does a white background in a PNG have to be transparent?",
		bottomLine: "No. PNG can store opacity separately from color. White pixels can be fully opaque, partly transparent or invisible depending on their transparency information. An image with no transparency can still be a PNG.",
		stableCore: [
			"A preview on white can hide the difference between an opaque white area and a transparent area.",
			"Transparency can apply to an image channel or be represented with format-specific color or palette information."
		],
		openQuestions: [
			"Does the file contain transparency information?",
			"What happens when the image is shown against a different background?"
		],
		whatWouldChangeMinds: ["View the image on a contrasting background or inspect its opacity data."],
		misconceptions: ["The PNG format supports transparency but does not give every saved image transparent pixels."],
		editorSummary: "White is a color; transparency describes whether the background shows through.",
		population: "PNG graphics composited over different backgrounds.",
		scope: "Explain the distinction between color and opacity.",
		excludedEvidence: ["Exclude assuming identical treatment in all viewers or print workflows."],
		uncertainty: "The visible result depends on both opacity and the background.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Portable Network Graphics Specification, Third Edition", "World Wide Web Consortium", 2025, "https://www.w3.org/TR/2025/REC-png-3-20250624/", "", "Defines optional alpha and transparency, including values for partially opaque pixels.", "technical_reference", "supports", checkedAt),
			researchSource("SVG 2: Embedded Content", "World Wide Web Consortium", undefined, "https://www.w3.org/TR/SVG2/embedded.html", "", "Explains how raster images without an alpha channel are rendered as fully opaque.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "can-an-indexed-png-lose-colors-even-though-png-is-lossless",
		title: "Can an indexed PNG lose colors even though PNG is lossless?",
		bottomLine: "Yes, if the image is reduced to a smaller set of colors before it is stored. PNG can preserve an indexed palette exactly. But converting a photo with thousands of colors to a palette of at most 256 colors can replace some colors before compression even begins.",
		stableCore: [
			"When all original pixel colors fit in the palette and can be represented, indexing need not change their colors.",
			"Color reduction is a step in preparing the image, separate from lossless encoding."
		],
		openQuestions: [
			"How many different colors did the source contain?",
			"Did the exporter reduce colors or did it preserve them exactly in a palette?"
		],
		whatWouldChangeMinds: ["Compare decoded pixel values before and after palette conversion rather than relying on the extension."],
		misconceptions: ["A lossless encoder does not undo changes made before encoding."],
		editorSummary: "An indexed PNG preserves its palette, which can be a reduced version of the source colors.",
		population: "Images prepared for indexed-color PNG.",
		scope: "Distinguish palette reduction from lossless file compression.",
		excludedEvidence: ["Exclude implying all indexed PNG files lose color information."],
		uncertainty: "Color loss depends on original color count, palette and transparency handling.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Portable Network Graphics Specification, Third Edition", "World Wide Web Consortium", 2025, "https://www.w3.org/TR/2025/REC-png-3-20250624/", "", "Explains when indexed representation preserves PNG samples and limits palette entries.", "technical_reference", "supports", checkedAt),
			researchSource("Color Modes in Photoshop", "Adobe", undefined, "https://helpx.adobe.com/photoshop/desktop/adjust-color/choose-colors/color-modes-in-photoshop.html", "", "Explains indexed color and how converting to a limited palette can change color values.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-a-tiff-file-extension-guarantee-lossless-image-storage",
		title: "Does a TIFF file extension guarantee lossless image storage?",
		bottomLine: "No. TIFF can store pixel data using different encodings, including ones that preserve all pixels and ones that can discard detail. To know how a particular file was stored, check its compression information and how the file was created.",
		stableCore: [
			"A TIFF with no compression or lossless compression can still come from a previously compressed source.",
			"Preservation guidance can specify TIFF together with separate constraints on compression and image quality."
		],
		openQuestions: [
			"What scheme is recorded for the image data?",
			"Is this file a direct scan or a later copy of another image?"
		],
		whatWouldChangeMinds: ["Inspect the encoding and compare with the best available source."],
		misconceptions: ["The extension is not proof of a preservation master or a lossless history."],
		editorSummary: "TIFF supports multiple encodings; its extension alone does not identify compression.",
		population: "TIFF raster files used in photography, scanning or preservation.",
		scope: "Distinguish the container from its pixel compression.",
		excludedEvidence: ["Exclude determining effective quality from format alone."],
		uncertainty: "Applications may use different TIFF options and support different subsets.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("TIFF, Revision 6.0", "Library of Congress", undefined, "https://www.loc.gov/preservation/digital/formats/fdd/fdd000022.shtml", "", "Describes TIFF as a flexible wrapper with different image encodings.", "technical_reference", "supports", checkedAt),
			researchSource("TIFF Tags", "Library of Congress", undefined, "https://www.loc.gov/preservation/digital/formats/content/tiff_tags.shtml", "", "Identifies the TIFF compression tag used to describe the image data.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-the-same-raw-photograph-look-different-in-two-programs",
		title: "Why can the same raw photograph look different in two programs?",
		bottomLine: "A camera raw file preserves sensor data for software to interpret. Two programs can choose different default white balance, color rendering and contrast. They can therefore show different pictures from the same capture without either starting from a different scene.",
		stableCore: [
			"Some previews show a camera-generated rendition rather than a new rendering of the sensor data.",
			"The output image depends on both the recorded data and the processing selected."
		],
		openQuestions: [
			"Are the programs showing embedded previews or rendering the raw data?",
			"Do they apply comparable color profiles and defaults?"
		],
		whatWouldChangeMinds: ["Compare outputs after aligning interpretation settings rather than assuming any default is the only correct appearance."],
		misconceptions: ["Raw capture does not define a single finished image."],
		editorSummary: "Raw renderers can turn the same sensor data into visibly different pictures.",
		population: "Digital camera raw photographs and their software renderings.",
		scope: "Explain the role of rendering rather than ranking editors.",
		excludedEvidence: ["Exclude assuming all camera raw formats store identical types of samples."],
		uncertainty: "Camera support, lens corrections and previews can differ.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("Introduction to Camera Raw", "Adobe", 2026, "https://helpx.adobe.com/camera-raw/desktop/get-started/overview-and-setup/introduction-camera-raw.html", "", "Explains interpreting raw sensor data and applying settings such as white balance and tone.", "technical_reference", "supports", checkedAt),
			researchSource("Understanding Digital Raw Capture", "Adobe", undefined, "https://www.adobe.com/digitalimag/pdfs/understanding_digitalrawcapture.pdf", "", "Describes why converters can render the same capture differently.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "does-the-timestamp-in-a-photo-prove-when-it-was-taken",
		title: "Does the timestamp in a photo prove when it was taken?",
		bottomLine: "No. An EXIF timestamp is a clue about the time recorded for a file, but it is not independent proof of the scene’s date. The camera clock may have been wrong, and a copy may lose or change metadata. Stronger evidence comes from the original file and independent context that agrees with it.",
		stableCore: [
			"Different fields can refer to original capture or digital storage.",
			"A file’s arrival or modification time can describe handling rather than when the scene happened."
		],
		openQuestions: [
			"Is the timestamp from the original file or a copy?",
			"Is it consistent with reliable independent records or other images of the event?"
		],
		whatWouldChangeMinds: ["Corroborate the time with the original file’s provenance and other records."],
		misconceptions: ["A precise-looking date and time is not itself proof of capture time."],
		editorSummary: "Image timestamps can help verification, but they need corroboration.",
		population: "Digital still images with date and time metadata.",
		scope: "Explain evidence limits without describing alteration methods.",
		excludedEvidence: ["Exclude identifying whether any particular image is authentic from metadata alone."],
		uncertainty: "Clock settings, time zones and file handling can be unclear.",
		searchDatabases: ["W3C image specifications, Library of Congress format descriptions, and public imaging and preservation technical references"],
		sources: [
			researchSource("TIFF Tags", "Library of Congress", undefined, "https://www.loc.gov/preservation/digital/formats/content/tiff_tags.shtml", "", "Distinguishes original image generation and digitization date and time fields.", "technical_reference", "supports", checkedAt),
			researchSource("Best Practices for Image Authentication", "Scientific Working Group on Digital Evidence", 2025, "https://www.swgde.org/documents/published-complete-listing/18-i-001-best-practices-for-image-authentication/", "", "Describes why image metadata may be missing, altered or insufficient for authentication.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt)
];
