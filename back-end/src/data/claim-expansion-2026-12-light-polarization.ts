import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T08:12:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function polarizationEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		searchDatabases: ["Optics textbooks, university demonstrations, atmospheric measurements and camera documentation"],
		excludedEvidence: ["Exclude device-specific performance claims without comparable optics and viewing conditions."]
	}, checkedAt);
}

export const lightPolarizationClaims = [
	polarizationEntry({
		slug: "how-much-unpolarized-light-passes-through-an-ideal-polarizer",
		title: "How much unpolarized light passes through an ideal polarizer?",
		bottomLine: "An ideal linear polarizer lets half the intensity of unpolarized light through. Unpolarized light has equal average intensity along any two perpendicular directions. The filter passes one direction. Real filters can absorb some of the light they are meant to pass, so they can transmit less than half.",
		stableCore: ["The one-half rule applies to unpolarized input and an ideal linear polarizer.", "Rotating one ideal polarizer does not change the transmitted intensity for unpolarized input."],
		openQuestions: ["Is the input already partly polarized?", "Does the filter have appreciable loss along its passing direction?"],
		whatWouldChangeMinds: ["Measure the transmitted intensity as the polarizer rotates in front of a stable source."],
		misconceptions: ["Half of the incident light is not a general rule for already polarized input."],
		editorSummary: "The one-half rule applies to unpolarized input and an ideal linear polarizer.",
		population: "Unpolarized light incident on a single linear polarizer.",
		scope: "Distinguish the ideal one-half rule from transmission by real filters.",
		uncertainty: "Wavelength and filter quality affect measured transmission.",
		sources: [
			reference("Polarization", "OpenStax", "https://openstax.org/books/college-physics/pages/27-8-polarization", "Explains projection through linear filters, reflected polarization and optical stress analysis."),
			reference("Polarizers", "University of California, Santa Barbara", "https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/84.36.html", "Compares single, crossed and intermediate-angle polarizers in a classroom demonstration.")
		]
	}),
	polarizationEntry({
		slug: "can-adding-a-third-polarizer-let-light-through-two-crossed-filters",
		title: "Can adding a third polarizer let light through two crossed filters?",
		bottomLine: "Yes, if it goes between the pair and its direction is between theirs. Each filter passes the part of the incoming wave pointing along its own axis. A middle filter set at 45 degrees passes some light from the first and leaves some aligned with the last. An ideal stack passes one eighth of the original unpolarized intensity at those angles.",
		stableCore: ["Two ideal linear polarizers at right angles block direct transmission.", "A middle polarizer changes the polarization presented to the last one."],
		openQuestions: ["Is the extra filter between the crossed pair?", "How close are the angles to 0, 45 and 90 degrees?"],
		whatWouldChangeMinds: ["Compare the light with the middle filter inserted, removed and rotated."],
		misconceptions: ["The extra filter does not generate light or increase transmission above that of a single ideal filter."],
		editorSummary: "Two ideal linear polarizers at right angles block direct transmission.",
		population: "Three ideal or nearly ideal linear polarizers.",
		scope: "Sequential polarization and intensity projection.",
		uncertainty: "Real filters leak some unwanted polarization and transmit less along the chosen axis.",
		sources: [
			reference("Polarizers", "University of California, Santa Barbara", "https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/84.36.html", "Compares single, crossed and intermediate-angle polarizers in a classroom demonstration."),
			reference("Three Polarizers: Worked Example", "University of Washington", "https://archive.int.washington.edu/users/mjs5/Class_123/Assigns_123_99/ass_99_9/soln99_9/node6.html", "Derives one-eighth transmission for crossed end filters and a middle filter at 45 degrees.")
		]
	}),
	polarizationEntry({
		slug: "can-a-glass-reflection-be-fully-linearly-polarized",
		title: "Can a glass reflection be fully linearly polarized?",
		bottomLine: "Yes, in the ideal case of a smooth boundary between air and clear glass. At a particular angle, called Brewster's angle, the surface reflects only one of the two perpendicular polarization components. At other angles, both can reflect, so ordinary unpolarized light often gives a partly polarized reflection.",
		stableCore: ["Brewster's angle depends on the refractive indices of the two materials.", "No reflection from one component does not mean that component is absorbed."],
		openQuestions: ["Is the reflection from one smooth, uncoated surface?", "How close is the viewing geometry to Brewster's angle?"],
		whatWouldChangeMinds: ["Rotate a linear analyzer while measuring a single glass reflection at several angles."],
		misconceptions: ["All reflected light is not equally polarized."],
		editorSummary: "Brewster's angle depends on the refractive indices of the two materials.",
		population: "Reflection at a smooth dielectric interface such as air to glass.",
		scope: "Polarization at Brewster's angle rather than glare from a rough or layered surface.",
		uncertainty: "Coatings, multiple reflections and broadband light can prevent a fully dark analyzer setting.",
		sources: [
			reference("Polarization", "OpenStax", "https://openstax.org/books/college-physics/pages/27-8-polarization", "Explains projection through linear filters, reflected polarization and optical stress analysis."),
			reference("Polarization Mechanisms", "University of Tennessee, Knoxville", "https://labs.phys.utk.edu/mbreinig/phys421/modules/m10/Polarization%20mechanisms.html", "Explains reflection, wave plates and the conversion between polarization states.")
		]
	}),
	polarizationEntry({
		slug: "where-is-clear-skylight-most-strongly-polarized",
		title: "Where is clear skylight most strongly polarized?",
		bottomLine: "In the simple clear-sky model, the strongest polarization is a band about 90 degrees from the Sun. Air molecules scatter sunlight sideways in a way that favors one direction of vibration. The actual sky is usually only partly polarized because some light scatters more than once or comes from other paths.",
		stableCore: ["Single scattering by molecules gives the strongest polarization at right angles to incoming sunlight.", "Clouds, dust and multiple scattering change the real pattern."],
		openQuestions: ["Is the sky clear or hazy?", "What angular distance separates the observed patch from the Sun?"],
		whatWouldChangeMinds: ["Compare polarization readings in different sky directions at the same time."],
		misconceptions: ["A strongly polarized patch does not have to be the brightest or bluest patch."],
		editorSummary: "Single scattering by molecules gives the strongest polarization at right angles to incoming sunlight.",
		population: "Daytime skylight in mostly clear conditions.",
		scope: "Spatial pattern of linear polarization from atmospheric scattering.",
		uncertainty: "The strength and exact pattern depend on atmosphere, reflections and wavelength.",
		sources: [
			reference("A Study of Atmospheric Polarization in Unique Scattering Conditions", "Montana State University", "https://scholarworks.montana.edu/items/1c2915d5-707d-47b8-af8a-3be1f77205dd", "Reports sky polarization patterns and environmental effects on measurements."),
			reference("Generalized Sky-LOSA Method", "Aerosol Science and Technology", "https://vibe.cira.colostate.edu/ogec/docs/Johnson-GeneralizedSkyLOSAMethod-AST-2013-InclSuppInfo.pdf", "Discusses the ideal Rayleigh maximum and departures from fully polarized skylight.")
		]
	}),
	polarizationEntry({
		slug: "why-can-a-wide-angle-photo-have-an-uneven-sky-with-a-polarizing-filter",
		title: "Why can a wide-angle photo have an uneven sky with a polarizing filter?",
		bottomLine: "A wide view can include both strongly and weakly polarized parts of the sky. A filter set to darken one part may do much less in another, leaving a dark band or patch in the photo. The effect depends on where the camera points relative to the Sun and how the filter is turned.",
		stableCore: ["Skylight polarization changes across the field of view.", "A polarizer acts differently on already polarized light depending on its orientation."],
		openQuestions: ["How wide is the field of view?", "Is the patch already there with the filter removed?"],
		whatWouldChangeMinds: ["Compare photos with fixed exposure and framing, with and without the polarizer."],
		misconceptions: ["Uneven darkening from polarization does not by itself show uneven lighting or lens damage."],
		editorSummary: "Skylight polarization changes across the field of view.",
		population: "Wide-angle scenes containing a large expanse of sky.",
		scope: "Uneven photographic filtering rather than ordinary lens vignetting.",
		uncertainty: "Clouds, sun angle and exposure processing can also change sky tones.",
		sources: [
			reference("Polarizing Filters Add POW to Pictures", "Nikon", "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/polarizing-filters-add-pow-to-pictures", "Describes photographic control of reflected light and the use of circular polarizers."),
			reference("A Study of Atmospheric Polarization in Unique Scattering Conditions", "Montana State University", "https://scholarworks.montana.edu/items/1c2915d5-707d-47b8-af8a-3be1f77205dd", "Reports sky polarization patterns and environmental effects on measurements.")
		]
	}),
	polarizationEntry({
		slug: "why-can-an-lcd-screen-go-dark-through-polarized-sunglasses",
		title: "Why can an LCD screen go dark through polarized sunglasses?",
		bottomLine: "Many LCD screens send out light polarized in a particular direction. If the sunglasses pass a direction nearly at right angles to it, they block much of the display light. Rotating the screen or the glasses changes the relative angle and can make the image readable again.",
		stableCore: ["An LCD's outgoing light can be substantially linearly polarized.", "An added polarizer can dim the whole image without changing the display's electronics."],
		openQuestions: ["Does the device have an extra optical layer above the panel?", "How do the glasses and screen line up in each orientation?"],
		whatWouldChangeMinds: ["Rotate the glasses in front of the same lit display and look for a repeatable brightness change."],
		misconceptions: ["A dark view through sunglasses does not show that the display lost power."],
		editorSummary: "An LCD's outgoing light can be substantially linearly polarized.",
		population: "LCDs viewed through linear-polarizing eyewear.",
		scope: "Why display readability can depend on orientation.",
		uncertainty: "The depth of darkening varies with panel, viewing angle and coatings.",
		sources: [
			reference("Magic Glasses", "University of Memphis", "https://www.memphis.edu/physics/demonstrations/magic_glasses.php", "Explains display polarizers, electrically controlled pixels and viewing through polarized glasses."),
			reference("Liquid Crystal Display", "Georgia State University", "https://hyperphysics.gsu.edu/hbase/phyopt/liquidc.html", "Shows how an extra crossed filter can block the light coming out of an LCD.")
		]
	}),
	polarizationEntry({
		slug: "how-does-an-lcd-pixel-switch-from-bright-to-dark",
		title: "How does an LCD pixel switch from bright to dark?",
		bottomLine: "In a common twisted-nematic LCD, voltage changes how liquid-crystal molecules line up. That changes the polarization of the light coming through the cell. A second polarizer then passes more or less of that light. Transmissive LCDs use a backlight; the pixels regulate it.",
		stableCore: ["The liquid crystal changes polarization when its alignment changes.", "The front polarizer turns that change into a brightness difference."],
		openQuestions: ["Is the display a twisted-nematic, vertical-alignment or in-plane switching panel?", "Does it use a backlight or reflected ambient light?"],
		whatWouldChangeMinds: ["Compare the transmitted light across applied voltages and analyzer orientations."],
		misconceptions: ["A liquid-crystal pixel does not need to glow to produce a bright image."],
		editorSummary: "The liquid crystal changes polarization when its alignment changes.",
		population: "Liquid-crystal panels, especially transmissive twisted-nematic displays.",
		scope: "Electrical control of transmitted light through a pixel.",
		uncertainty: "Other LCD designs control polarization differently and need not be bright at the same voltage.",
		sources: [
			reference("Magic Glasses", "University of Memphis", "https://www.memphis.edu/physics/demonstrations/magic_glasses.php", "Explains display polarizers, electrically controlled pixels and viewing through polarized glasses."),
			reference("Get Your Science On: Polarized Privacy", "Colorado State University", "https://www.lsop.colostate.edu/2016/09/23/get-your-science-on-polarized-privacy/", "Illustrates how liquid crystals between polarizers control the displayed image.")
		]
	}),
	polarizationEntry({
		slug: "why-does-clear-calcite-show-a-double-image",
		title: "Why does clear calcite show a double image?",
		bottomLine: "Calcite can bend two perpendicular polarization components of light by different amounts. They take different paths through the crystal, so a mark behind it can appear twice. Turning a polarizer over the crystal can dim the two images in turn.",
		stableCore: ["Calcite has different refractive behavior for the two light components.", "The doubled images carry perpendicular linear polarizations in the demonstration geometry."],
		openQuestions: ["How is the crystal's optical axis oriented?", "Is the crystal clear enough to resolve both images?"],
		whatWouldChangeMinds: ["Compare the two image intensities while rotating a linear analyzer."],
		misconceptions: ["The double image is not caused by a second printed mark or an ordinary mirror reflection."],
		editorSummary: "Calcite has different refractive behavior for the two light components.",
		population: "Transparent calcite viewed away from its optic axis.",
		scope: "Polarization-dependent refraction in a crystal.",
		uncertainty: "The separation depends on crystal shape and viewing direction, and can vanish along the optic axis.",
		sources: [
			reference("Double Refraction", "Harvard University", "https://sciencedemonstrations.fas.harvard.edu/presentations/double-refraction", "Demonstrates how calcite gives double images that alternately dim as an analyzer rotates."),
			reference("Polarization: Calcite and Iceland Spar", "University of Iowa", "https://instructional-resources.physics.uiowa.edu/6h3515-polarization-calcite-iceland-spar", "Shows separate polarized images of text through calcite.")
		]
	}),
	polarizationEntry({
		slug: "why-does-stressed-clear-plastic-show-patterns-between-polarizers",
		title: "Why does stressed clear plastic show patterns between polarizers?",
		bottomLine: "Stress can make a transparent plastic carry two directions of light polarization at slightly different speeds. When the light meets a second polarizer, some wavelengths pass more easily than others. That gives a visible pattern that can change as you bend or press the plastic.",
		stableCore: ["Stress can introduce direction-dependent refraction in a clear material.", "A crossed analyzer makes the resulting wavelength-dependent changes visible."],
		openQuestions: ["Were patterns visible before the force was applied?", "Does the piece have uniform thickness?"],
		whatWouldChangeMinds: ["Compare the same specimen before, during and after a small reversible load."],
		misconceptions: ["A bright color alone is not a universal numerical stress reading."],
		editorSummary: "Stress can introduce direction-dependent refraction in a clear material.",
		population: "Clear photoelastic plastics under load.",
		scope: "Qualitative visualization of stress patterns.",
		uncertainty: "Color also depends on thickness, viewing orientation, material and residual stress.",
		sources: [
			reference("Bone Stress", "Exploratorium", "https://www.exploratorium.edu/snacks/bone-stress", "Uses clear plastic and polarized light to reveal changing stress patterns."),
			reference("Polarization", "OpenStax", "https://openstax.org/books/college-physics/pages/27-8-polarization", "Explains projection through linear filters, reflected polarization and optical stress analysis.")
		]
	}),
	polarizationEntry({
		slug: "why-do-different-layers-of-clear-tape-show-different-colors-between-polarizers",
		title: "Why do different layers of clear tape show different colors between polarizers?",
		bottomLine: "Some clear tapes make two perpendicular components of polarized light travel at different speeds. As you add layers, those components fall further out of step, by different amounts for different colors. A second polarizer then passes a different mix of colors for each thickness.",
		stableCore: ["Direction-dependent delay can build up across aligned tape layers.", "The second polarizer converts those delays into a pattern of transmitted colors."],
		openQuestions: ["Is the tape a material that shows birefringence?", "Are the layers lined up the same way?"],
		whatWouldChangeMinds: ["Compare stacks of several thicknesses with the tape angle and lighting held fixed."],
		misconceptions: ["The tape does not need colored dye to produce the pattern."],
		editorSummary: "Direction-dependent delay can build up across aligned tape layers.",
		population: "Birefringent clear tape viewed between polarizers.",
		scope: "How layer thickness changes colors in a polarization demonstration.",
		uncertainty: "Rotating the tape or using a different film can change the colors.",
		sources: [
			reference("Polarized Images", "University of Colorado Boulder", "https://physicslabs.colorado.edu/demos/optics/polarization/birefringence/polarized-images/", "Shows colors and images from layered transparent tape between polarizers."),
			reference("Anisotropic Materials: Birefringence and Polarization", "Stanford University", "https://web.stanford.edu/~rpam/dropoff/Demos/45demos.pdf#page=30", "Describes observing different colors with different thicknesses of cellulose tape.")
		]
	}),
	polarizationEntry({
		slug: "how-can-a-clear-plate-change-linear-polarization-to-circular",
		title: "How can a clear plate change linear polarization to circular?",
		bottomLine: "A quarter-wave plate delays one component of the light by one quarter of a cycle relative to the perpendicular component. With the incoming linear direction at 45 degrees to the plate's axes, both components start equally strong. Their combination makes the electric field's direction rotate as the light travels.",
		stableCore: ["A quarter-cycle phase difference and equal components give circular polarization.", "The plate changes the relation between field components rather than spinning as an object."],
		openQuestions: ["Is the plate designed for the wavelength in use?", "Is the input direction 45 degrees to the axes?"],
		whatWouldChangeMinds: ["Compare transmission through a rotating analyzer after the plate and check for equal intensity at every angle with a known polarized input."],
		misconceptions: ["A quarter-wave plate does not turn all incoming polarization states into circular polarization."],
		editorSummary: "A quarter-cycle phase difference and equal components give circular polarization.",
		population: "Linear light incident on a quarter-wave plate.",
		scope: "Conditions for converting linear to circular polarization.",
		uncertainty: "Off-design wavelengths and unequal components usually give an elliptical state instead.",
		sources: [
			reference("Circular Polarization", "Harvard University", "https://sciencedemonstrations.fas.harvard.edu/presentations/circular-polarization", "Demonstrates the polarization created by combining a linear polarizer with a quarter-wave plate."),
			reference("Polarization Mechanisms", "University of Tennessee, Knoxville", "https://labs.phys.utk.edu/mbreinig/phys421/modules/m10/Polarization%20mechanisms.html", "Explains reflection, wave plates and the conversion between polarization states.")
		]
	}),
	polarizationEntry({
		slug: "why-do-some-3d-movie-glasses-still-work-when-you-tilt-your-head",
		title: "Why do some 3D movie glasses still work when you tilt your head?",
		bottomLine: "Some theaters encode the left- and right-eye images with opposite circular polarizations. A head tilt rotates the glasses but does not turn one circular polarization into the other, so each eye can still receive its own image. With linearly polarized systems, a tilt changes how the lenses line up with the projected light.",
		stableCore: ["Opposite circular polarizations can separate two projected images.", "Head rotation affects linear alignment more directly than circular handedness."],
		openQuestions: ["Does the theater use a polarized system at all?", "Does the screen preserve the polarization on reflection?"],
		whatWouldChangeMinds: ["Compare unwanted image leakage as the same glasses are turned relative to a known projection system."],
		misconceptions: ["Head-tilt tolerance does not mean every pair of 3D glasses works at every theater."],
		editorSummary: "Opposite circular polarizations can separate two projected images.",
		population: "Polarization-based stereoscopic projection.",
		scope: "Role of circular polarization in tolerance of head tilt.",
		uncertainty: "Real screens and filters can leak some of the other eye's image even with circular separation.",
		sources: [
			reference("Circular Polarization and 3-D Movie Glasses", "University of Iowa", "https://instructional-resources.physics.uiowa.edu/6h3020-circular-polarization-quarter-wave-plate-polaroid-mirror-and-3-d-movie-glasses", "Connects quarter-wave plates and polarization selection to stereoscopic glasses."),
			reference("Circular Polarization", "Harvard University", "https://sciencedemonstrations.fas.harvard.edu/presentations/circular-polarization", "Demonstrates the polarization created by combining a linear polarizer with a quarter-wave plate.")
		]
	}),
	polarizationEntry({
		slug: "why-does-a-circular-camera-polarizer-still-turn-to-adjust-reflections",
		title: "Why does a circular camera polarizer still turn to adjust reflections?",
		bottomLine: "The front layer is a linear polarizer, so turning it selects which direction of polarization enters from the scene. The light that passes then goes through a quarter-wave layer. That gives the outgoing light its circular polarization near the design wavelength and can help avoid interference with polarization-sensitive camera optics.",
		stableCore: ["The front filter controls which reflected light reaches the camera.", "A later layer changes the polarization state reaching internal optics."],
		openQuestions: ["Is the camera's metering or focus system sensitive to input polarization?", "Is the reflection substantially polarized at this viewing angle?"],
		whatWouldChangeMinds: ["Rotate the filter while keeping the view fixed and compare reflected brightness and camera response."],
		misconceptions: ["A circular polarizer does not remove reflections equally at every rotation."],
		editorSummary: "The front filter controls which reflected light reaches the camera.",
		population: "Photography with a standard circular polarizing filter.",
		scope: "Distinguish scene-side selection from camera-side polarization.",
		uncertainty: "Conversion is approximate across wavelengths, and camera designs differ.",
		sources: [
			reference("Polarizing Filters Add POW to Pictures", "Nikon", "https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/polarizing-filters-add-pow-to-pictures", "Describes photographic control of reflected light and the use of circular polarizers."),
			reference("Circular Polarization", "Harvard University", "https://sciencedemonstrations.fas.harvard.edu/presentations/circular-polarization", "Demonstrates the polarization created by combining a linear polarizer with a quarter-wave plate.")
		]
	})
];
