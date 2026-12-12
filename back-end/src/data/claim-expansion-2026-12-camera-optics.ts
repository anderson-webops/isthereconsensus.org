import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-12T22:47:00.000Z";
const topicSlug = "physics-and-chemistry";
const opticalReferences = ["Optics textbooks and imaging technical references"];
const shutterReference = researchSource("Global shutter vs rolling shutter", "Axis Communications", undefined, "https://whitepapers.axis.com/en-us/global-shutter-vs-rolling-shutter", "", "The technical comparison separates blur from the duration of exposure and shape distortion from different rows being recorded at different times.", "technical_reference", "supports", checkedAt);
const selfieModel = researchSource("Nasal Distortion in Short-Distance Photographs: The Selfie Effect", "JAMA Facial Plastic Surgery", 2018, "https://doi.org/10.1001/jamafacial.2018.0009", "10.1001/jamafacial.2018.0009", "The model describes changes in measured facial proportions in the image. The publisher registered a comment as a correction; the comment and reply distinguish the geometry in the image from how it looks at different viewing distances.", "context", "supports", checkedAt);

export const cameraOpticsClaims = [
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-close-up-selfie-make-a-nose-look-larger",
		title: "Why can a close-up selfie make a nose look larger?",
		bottomLine: "When a camera is very close, the nose is noticeably closer to the lens than the sides of the face. The nearer features look larger by comparison. Stepping back reduces the difference; zooming or cropping from the same spot does not change that perspective.",
		stableCore: [
			"A camera records nearer objects as larger than equally sized farther ones. When the camera is close to a face, the extra distance from the nose to the sides of the face matters more.",
			"A wide-angle lens lets the camera frame a face from closer up, but the change in viewpoint causes the change in perspective. Two pictures from the same viewpoint can be cropped to compare the same proportions."
		],
		openQuestions: [
			"How much do apparent proportions change for people with different face shapes?",
			"How much of the difference in a particular phone's photographs comes from its software rather than its viewpoint?"
		],
		whatWouldChangeMinds: ["Compare photographs taken at known distances and matched framing, with face pose and lens distortion held as constant as possible."],
		misconceptions: ["A focal length does not dictate facial proportions independently of where the camera is positioned."],
		editorSummary: "Close viewpoints make nearby facial features appear larger relative to features farther from the camera.",
		population: "Portraits of the same face taken from different camera distances.",
		scope: "Explain the effect of viewpoint on relative apparent size in an ordinary perspective photograph.",
		excludedEvidence: ["Exclude digital face reshaping and geometric distortion from unusual lens designs."],
		uncertainty: "The measured size depends on camera distance, pose and facial geometry. How pronounced it looks also depends on how far away the viewer is from the displayed photograph.",
		searchDatabases: ["Consensus.app targeted paper search", ...opticalReferences, "Crossref publication and update records"],
		sources: [
			researchSource("Photographic optics", "IOP Publishing", 2020, "https://iopscience.iop.org/book/mono/978-0-7503-2558-5/chapter/bk978-0-7503-2558-5ch1", "", "The optics chapter distinguishes the effect of working distance on perspective from the effect of focal length on framing.", "technical_reference", "supports", checkedAt),
			{
				...selfieModel,
				citationStatus: "corrected",
				statusSources: [
					...selfieModel.statusSources ?? [],
					"https://doi.org/10.1001/jamafacial.2018.0649",
					"https://doi.org/10.1001/jamafacial.2018.0652"
				]
			}
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-very-small-aperture-make-a-photo-softer",
		title: "Why can a very small aperture make a photo softer?",
		bottomLine: "A smaller aperture can make more distances look in focus. But when the opening is very small, light spreads as it passes through it. This spreading, called diffraction, can blur fine details even where the camera is focused.",
		stableCore: [
			"Narrowing the aperture often reduces blur from objects in front of or behind the focus distance. This increases the range of distances that look acceptably sharp.",
			"Diffraction spreads the image of a point into a small pattern rather than a perfect dot. With a very narrow opening, the patterns from close details can overlap more and reduce contrast."
		],
		openQuestions: [
			"Which aperture gives the best balance of fine detail and depth of field for a particular subject?",
			"At what output size does diffraction become noticeable on a given camera?"
		],
		whatWouldChangeMinds: ["Compare images of the same fine pattern and targets at several distances while keeping focus and camera movement fixed."],
		misconceptions: ["A greater range of acceptable focus does not mean that the finest details at the focus distance become sharper."],
		editorSummary: "A small opening broadens the range of acceptable focus but can soften fine detail through diffraction.",
		population: "Cameras with lenses that allow the aperture opening to change.",
		scope: "Distinguish depth of field from the finest detail the lens can resolve at its focus distance.",
		excludedEvidence: ["Exclude focus stacking and blur caused by the longer exposure sometimes used with a small aperture."],
		uncertainty: "The visible trade-off also depends on wavelength, lens design, sensor sampling and how large the image is displayed.",
		searchDatabases: opticalReferences,
		sources: [
			researchSource("Diffraction-Limited Imaging", "Georgia State University HyperPhysics", undefined, "https://www.hyperphysics.phy-astr.gsu.edu/hbase/phyopt/diflim.html", "", "The physics reference explains why depth of field can increase while diffraction limits fine detail at very small apertures.", "technical_reference", "supports", checkedAt),
			researchSource("The Airy Disk and Diffraction Limit", "Edmund Optics", undefined, "https://www.edmundoptics.com/knowledge-center/application-notes/imaging/limitations-on-resolution-and-contrast-the-airy-disk/", "", "The technical reference relates the spread of a point image to the aperture and wavelength.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "what-does-white-balance-change-in-a-photo",
		title: "What does white balance change in a photo?",
		bottomLine: "White balance adjusts how the camera renders color under different lighting. A white card may look orange in a photo under a warm lamp. The camera can adjust its color channels to make the card appear neutral and reduce the same tint elsewhere in the image.",
		stableCore: [
			"Light reaching the camera depends on both the color of the light and what the object reflects. A change in the lamp can change the recorded colors even if the objects stay the same.",
			"A known white or gray object can give the camera a reference. If one part of the scene is lit by a warm lamp and another by cool daylight, one adjustment may not make both areas look neutral."
		],
		openQuestions: [
			"How well does an automatic setting estimate the light color when no neutral object is in the scene?",
			"How much does the adjustment vary across cameras under an unusual or mixed light source?"
		],
		whatWouldChangeMinds: ["Photograph a known neutral target and a color chart under different lamps, then compare their recorded colors before and after adjustment."],
		misconceptions: ["Changing white balance affects the rendering of the whole image, not just objects that are white."],
		editorSummary: "White balance adjusts the image's colors to account for the color cast of its lighting.",
		population: "Digital color photographs under a single light source or mixed lighting.",
		scope: "Explain how a neutral reference can guide color adjustment.",
		excludedEvidence: ["Exclude monitor calibration, exact color matching and artistic grading choices."],
		uncertainty: "A single adjustment may be a compromise when different lamps light different parts of the image.",
		searchDatabases: opticalReferences,
		sources: [
			researchSource("White Balance Options", "Nikon D850 Online Manual", undefined, "https://onlinemanual.nikonimglib.com/d850/en/12_white_balance_01.html", "", "The camera manual explains the relationship between the light source and the color adjustment.", "technical_reference", "supports", checkedAt),
			researchSource("Surprising looks with white balance", "Adobe Photography", undefined, "https://www.adobe.com/creativecloud/photography/technique/white-balance.html", "", "The guide explains color casts and using a neutral area in the frame to set a white balance.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-eyes-look-red-in-flash-photos",
		title: "Why do eyes look red in flash photos?",
		bottomLine: "Some light from the flash enters the pupil and reflects back from inside the eye. When the flash is close to the camera lens, the lens can capture that reddish reflection. It is easier to see when the pupil is large, such as in a dim room.",
		stableCore: [
			"The pupil is an opening. The reflected light comes from the back of the eye and exits through the pupil, which is why the red color appears in the center.",
			"A flash that fires shortly before the photograph can make the pupil smaller for the main flash. Moving the flash farther from the lens can also reduce how much reflected light comes straight back to the camera."
		],
		openQuestions: [
			"How much does increasing the distance between the flash and lens reduce the effect?",
			"How do room lighting and viewing angle change the brightness of the reflection?"
		],
		whatWouldChangeMinds: ["Compare images of the same scene with different flash positions and measured room lighting."],
		misconceptions: ["The flash does not turn the pupil red; it makes light returning from inside the eye visible in the image."],
		editorSummary: "A flash near the lens can send light into the pupil that reflects straight back into the camera.",
		population: "Ordinary reddish reflections in human flash photography.",
		scope: "Explain the optical origin of familiar photographic red-eye.",
		excludedEvidence: ["Exclude clinical screening, interpretation of unusual pupil colors and eye shine in other species."],
		uncertainty: "Pupil size, gaze direction, flash placement and individual eye pigmentation affect the appearance.",
		searchDatabases: [...opticalReferences, "Ophthalmology education references"],
		sources: [
			researchSource("Experiment: Seeing Red", "American Academy of Ophthalmology", 2017, "https://www.aao.org/eye-health/drugs/experiment-seeing-red", "", "The educational exercise describes the reflection that produces red-eye and how a pre-flash can reduce it.", "technical_reference", "supports", checkedAt),
			researchSource("Camera Systems", "University of Arizona College of Optical Sciences", undefined, "https://wp.optics.arizona.edu/jgreivenkamp/wp-content/uploads/sites/11/2019/08/502-23-Camera-Systems.pdf", "", "The optics slides explain why changing the flash's position relative to the lens changes the amount of light that returns to it.", "technical_reference", "supports", checkedAt)
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-do-moving-subjects-blur-during-long-exposures",
		title: "Why do moving subjects blur during long exposures?",
		bottomLine: "A camera collects light throughout the exposure. If the subject’s image moves during that time, the photo combines light from the positions it passed through. A shorter exposure usually records less of that movement.",
		stableCore: [
			"A subject can blur even when the camera is steady and focused. A moving subject takes time to cross the frame, and the sensor combines light from its changing position.",
			"Camera movement can blur a stationary scene for the same reason. The important movement is how far the subject's image travels across the sensor during the exposure."
		],
		openQuestions: [
			"How short would an exposure need to be for a particular amount of motion to look sharp at the intended display size?",
			"How much does tracking a moving subject reduce its blur while adding blur to the background?"
		],
		whatWouldChangeMinds: ["Photograph an object moving at a fixed speed with several exposure durations and compare the length of its streak."],
		misconceptions: ["A blurred subject does not necessarily mean the camera focused at the wrong distance."],
		editorSummary: "Motion during the exposure spreads a subject's image across the sensor.",
		population: "Single photographs of moving subjects or scenes recorded from a moving camera.",
		scope: "Explain blur from motion during light collection.",
		excludedEvidence: ["Exclude blur caused by poor focus and shape distortion from different rows starting their exposures at different times."],
		uncertainty: "Blur visibility depends on exposure duration, movement across the sensor and final image size.",
		searchDatabases: opticalReferences,
		sources: [
			researchSource("Capturing or Freezing Motion in Photos", "Nikon USA", undefined, "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/capturing-or-freezing-motion-in-photos", "", "The guide compares how short and long exposures record moving subjects, including using a steady camera.", "technical_reference", "supports", checkedAt),
			shutterReference
		]
	}, checkedAt),
	reviewedEntry({
		topicSlug,
		slug: "why-can-a-straight-object-look-bent-in-phone-video",
		title: "Why can a straight object look bent in phone video?",
		bottomLine: "Some cameras record the rows of each frame at slightly different times. If the camera or the object moves quickly, the top of the frame can capture the object in a different position from the bottom. This rolling shutter effect can make a straight object look slanted or bent.",
		stableCore: [
			"With a rolling shutter, neighboring rows start collecting light at slightly different times. The shape can be distorted even when each row's own exposure is short and sharp.",
			"A global shutter captures all rows at the same time, avoiding that timing difference. It can still show motion blur if the camera collects light for long enough."
		],
		openQuestions: [
			"How much time passes between the first and last rows on a particular camera?",
			"How does the direction of motion change the shape seen in the finished frame?"
		],
		whatWouldChangeMinds: ["Film the same straight feature moving at a known speed with both shutter types and compare its shape."],
		misconceptions: ["A crooked-looking object in a frame was not necessarily bent in the scene or smeared by a long exposure."],
		editorSummary: "When rows record different moments, they can disagree about where a fast-moving object was.",
		population: "Video frames and still images from cameras using row-by-row exposure.",
		scope: "Explain shape distortion from different exposure times across a frame.",
		excludedEvidence: ["Exclude optical lens distortion and the smearing that occurs within a single row's exposure."],
		uncertainty: "The effect depends on the row timing and the direction and speed of movement.",
		searchDatabases: opticalReferences,
		sources: [
			researchSource("CMOS Rolling Shutter Cameras", "Basler", undefined, "https://www.baslerweb.com/en/learning/cmos-rolling-shutter-cameras/", "", "The technical reference explains sequential row exposure and how it can distort moving objects.", "technical_reference", "supports", checkedAt),
			shutterReference
		]
	}, checkedAt)
];
