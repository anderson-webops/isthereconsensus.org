import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:55:00.000Z";

function reference(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}

function oscillationEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "searchDatabases" | "excludedEvidence">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		searchDatabases: ["University mechanics textbooks, laboratory demonstrations and museum references"],
		excludedEvidence: ["Exclude predictions for particular apparatus without measurements of its geometry or resistance."]
	}, checkedAt);
}

export const mechanicalOscillationClaims = [
	oscillationEntry({
		slug: "why-do-longer-pendulums-swing-more-slowly",
		title: "Why do longer pendulums swing more slowly?",
		bottomLine: "A longer pendulum takes more time to swing back and forth. For small swings at the same location, four times the length gives twice the period. Measure length from the pivot to the center of the bob when the bob is small enough to act like a point.",
		stableCore: ["The small-angle period scales with the square root of length.", "Local gravity also enters the period."],
		openQuestions: ["Are the two swings small enough for the approximation?", "Is length measured to the center of the bob?"],
		whatWouldChangeMinds: ["Time several full swings at two lengths while keeping the initial angle small."],
		misconceptions: ["Doubling the length does not double the period."],
		editorSummary: "The time for a small swing grows with the square root of the pendulum's length.",
		population: "Small swings of a compact bob on a light support.",
		scope: "The simple-pendulum length rule.",
		uncertainty: "Large swings and a heavy support can change the result.",
		sources: [
			reference("Pendulums", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums", "Derives the simple-pendulum force and the period in the small-angle approximation."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "does-a-heavier-pendulum-bob-swing-faster",
		title: "Does a heavier pendulum bob swing faster?",
		bottomLine: "For an ideal pendulum, no. A heavier bob feels a stronger gravitational pull, but it also takes more force to change its motion. These two effects cancel when the bobs swing at the same length and angle in the same gravity.",
		stableCore: ["Ideal simple-pendulum motion does not depend on the bob's mass.", "The comparison assumes the same length, gravity and starting angle."],
		openQuestions: ["Do the bobs have the same size and shape?", "Is the distance from the pivot to each bob's center the same?"],
		whatWouldChangeMinds: ["Time compact bobs of equal shape and different mass on the same support."],
		misconceptions: ["A heavier bob's stronger gravitational pull does not by itself shorten the swing."],
		editorSummary: "A change in bob mass alone leaves the ideal swing rate unchanged.",
		population: "Bobs modeled as point masses.",
		scope: "Mass independence for the ideal gravity pendulum.",
		uncertainty: "Air drag and a heavy rod or string can affect real comparisons.",
		sources: [
			reference("Pendulums", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums", "Derives the simple-pendulum force and the period in the small-angle approximation."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "does-a-wide-swing-change-a-pendulums-period",
		title: "Does a wide swing change a pendulum’s period?",
		bottomLine: "Yes. When the swing is small, changing the release angle makes very little difference. At larger angles, the pendulum takes longer per swing than the small-angle formula predicts, because the pull along the path grows less quickly than the angle.",
		stableCore: ["The component of gravity along the path depends on the sine of the angle.", "The small-angle formula gives a nearly constant period only over a limited range."],
		openQuestions: ["How wide is the swing compared with the range of the approximation?", "How much did the angle decay during the measurement?"],
		whatWouldChangeMinds: ["Compare the period at several release angles with length and bob held fixed."],
		misconceptions: ["The nearly constant period of a clock pendulum does not hold for all release angles."],
		editorSummary: "A large release angle lengthens a pendulum's swing.",
		population: "Gravity pendulums released from different angles.",
		scope: "Effect of swing amplitude on a pendulum rather than on a linear spring.",
		uncertainty: "The error tolerated in the measurement determines how small a swing must be.",
		sources: [
			reference("Pendulums", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums", "Derives the simple-pendulum force and the period in the small-angle approximation."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "does-hanging-a-spring-vertically-change-its-oscillation-period",
		title: "Does hanging a spring vertically change its oscillation period?",
		bottomLine: "Uniform gravity shifts where a hanging mass comes to rest. For an ideal linear spring, it does not change the period of the bounce about that resting point: the period still depends on the mass and the spring's stiffness.",
		stableCore: ["Gravity adds a constant force and moves the balance point.", "For a linear spring, equal displacements from the new balance point produce the same restoring force changes."],
		openQuestions: ["Does the spring stay linear over the new range of motion?", "Was horizontal friction controlled in the comparison?"],
		whatWouldChangeMinds: ["Compare periods while using the same mass and spring in the linear range."],
		misconceptions: ["Stretching farther at rest does not by itself produce a longer period."],
		editorSummary: "Gravity shifts the resting height of a linear spring without changing its period.",
		population: "Ideal mass and linear spring in uniform gravity.",
		scope: "Effect of rotating the oscillator relative to gravity.",
		uncertainty: "A real spring can change stiffness near its travel limits.",
		sources: [
			reference("Simple Harmonic Motion", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion", "Derives the linear spring oscillator and relates motion to stiffness and mass."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "where-is-a-spring-oscillator-moving-fastest",
		title: "Where is a spring oscillator moving fastest?",
		bottomLine: "For an ideal mass on a spring, speed is highest as the mass passes its resting position. At each turning point it stops for an instant before moving the other way. The spring's force is largest at those turning points, when the speed is zero.",
		stableCore: ["The ideal oscillator trades stored spring energy for motion and back.", "Maximum speed and maximum restoring force occur at different points."],
		openQuestions: ["Is there strong damping or an external drive?", "Is the motion measured relative to the spring's resting position?"],
		whatWouldChangeMinds: ["Compare measured speed and spring extension over a full cycle."],
		misconceptions: ["The greatest force does not occur at the point of greatest speed."],
		editorSummary: "A spring oscillator reaches its maximum speed at equilibrium in the undamped model.",
		population: "Undamped linear spring oscillators.",
		scope: "Location of maximum speed within one cycle.",
		uncertainty: "A drive or strong damping can change the timing of the maxima.",
		sources: [
			reference("Energy in Simple Harmonic Motion", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion", "Tracks kinetic and stored spring energy throughout an oscillation."),
			reference("Simple Harmonic Motion", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion", "Derives the linear spring oscillator and relates motion to stiffness and mass.")
		]
	}),
	oscillationEntry({
		slug: "does-a-stiffer-spring-make-the-same-mass-bounce-faster",
		title: "Does a stiffer spring make the same mass bounce faster?",
		bottomLine: "Yes. With the same mass, a stiffer linear spring makes each bounce take less time. A spring four times as stiff doubles the number of cycles per second. Here, faster means more cycles each second rather than a specific speed at any one point.",
		stableCore: ["Frequency scales with the square root of stiffness when mass is fixed.", "The ratio applies to an ideal linear oscillator."],
		openQuestions: ["Was the moving mass the same in both tests?", "Do the springs behave linearly at the tested amplitudes?"],
		whatWouldChangeMinds: ["Measure both stiffness and bounce frequency using the same moving mass."],
		misconceptions: ["Doubling stiffness does not double the frequency."],
		editorSummary: "Increasing stiffness raises the number of bounces per second for the same mass.",
		population: "Mass bouncing on a linear spring.",
		scope: "How spring stiffness changes frequency at fixed mass.",
		uncertainty: "Coil mass, friction and travel limits can shift measurements.",
		sources: [
			reference("Simple Harmonic Motion", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion", "Derives the linear spring oscillator and relates motion to stiffness and mass."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "does-doubling-spring-oscillation-amplitude-double-its-energy",
		title: "Does doubling a spring’s oscillation amplitude double its energy?",
		bottomLine: "It quadruples the energy for an ideal linear spring. Pulling twice as far takes more work partly because the spring pulls back harder as it stretches. Stored spring energy at a turning point is proportional to the square of the distance from the resting position.",
		stableCore: ["At a turning point all oscillation energy is stored rather than kinetic.", "The square relation assumes constant stiffness."],
		openQuestions: ["Was amplitude measured from equilibrium?", "Did the spring stay in its linear range?"],
		whatWouldChangeMinds: ["Compare the work to stretch the spring to each amplitude using its force-distance curve."],
		misconceptions: ["Twice the displacement does not mean twice the stored energy."],
		editorSummary: "At fixed stiffness, twice the amplitude stores four times as much oscillation energy.",
		population: "Linear mass-spring oscillators.",
		scope: "Amplitude versus total oscillation energy.",
		uncertainty: "Friction during setup or nonlinear stiffness can change measured work.",
		sources: [
			reference("Energy in Simple Harmonic Motion", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion", "Tracks kinetic and stored spring energy throughout an oscillation."),
			reference("Simple Harmonic Motion", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion", "Derives the linear spring oscillator and relates motion to stiffness and mass.")
		]
	}),
	oscillationEntry({
		slug: "where-does-the-energy-of-a-damped-oscillation-go",
		title: "Where does the energy of a damped oscillation go?",
		bottomLine: "Damping transfers energy out of the back-and-forth motion. With air drag or internal friction, much of it ends up as tiny amounts of heat in the moving object or its surroundings. Some systems also carry energy away as sound.",
		stableCore: ["The energy available for repeated motion falls as a passive oscillator settles.", "Lost mechanical energy can be tracked as transfer or conversion."],
		openQuestions: ["Which object or material receives most of the energy?", "Is another device adding energy while the oscillation is measured?"],
		whatWouldChangeMinds: ["Compare the falling mechanical energy with measured energy transfers in the setup."],
		misconceptions: ["A fading swing does not violate conservation of energy."],
		editorSummary: "Damping transfers energy out of the organized swing or bounce.",
		population: "Passive mechanical oscillators with damping.",
		scope: "Distinguish mechanical energy loss from loss of total energy.",
		uncertainty: "The receiving form depends on how the system is damped.",
		sources: [
			reference("Damped Oscillations", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations", "Explains energy dissipation and distinguishes the three linear damping regimes."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "can-too-much-damping-make-a-system-return-to-rest-more-slowly",
		title: "Can too much damping make a system return to rest more slowly?",
		bottomLine: "Yes. A lightly damped system may cross its resting position many times. With just enough damping to avoid that back-and-forth motion, it can settle quickly. Adding even more resistance can make it creep back more slowly instead.",
		stableCore: ["Critical damping separates oscillatory and nonoscillatory motion in the linear model.", "A strongly overdamped return can have a long slow decay."],
		openQuestions: ["What starting displacement and velocity are being compared?", "How close to the resting position counts as settled?"],
		whatWouldChangeMinds: ["Release from rest and compare time to the same small tolerance without overshoot."],
		misconceptions: ["More resistance does not always give a quicker return."],
		editorSummary: "Resistance above the critical level can slow a return from rest.",
		population: "Unforced linear oscillators with velocity-proportional resistance.",
		scope: "Compare critical and higher damping for release from rest.",
		uncertainty: "The fastest practical setting depends on the settling criterion and starting conditions.",
		sources: [
			reference("Damped Oscillations", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations", "Explains energy dissipation and distinguishes the three linear damping regimes."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "why-do-small-repeated-pushes-make-a-swing-go-higher",
		title: "Why do small repeated pushes make a swing go higher?",
		bottomLine: "A push in the direction of motion adds energy. Time repeated pushes to the swing and each one can build on the last. When the rate of pushing is close to the swing's natural rate, a repeated drive can give a large response. Friction limits how large the motion gets.",
		stableCore: ["Repeated forcing near the natural frequency can build a large response.", "Damping and the timing of pushes affect energy added per cycle."],
		openQuestions: ["Are pushes adding energy at the chosen point in each swing?", "How much energy is lost between pushes?"],
		whatWouldChangeMinds: ["Compare the response at different repetition rates with similar push strength."],
		misconceptions: ["Large motion does not require every push to be large."],
		editorSummary: "Well-timed repeated pushes add energy across swings.",
		population: "Driven swings and comparable weakly damped oscillators.",
		scope: "Mechanical resonance and energy added by a drive.",
		uncertainty: "Large swings can change the natural rate, so timing may need adjustment.",
		sources: [
			reference("Forced Oscillations", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations", "Explains the response of a damped oscillator to a periodic force and the resonance peak."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "does-a-driven-oscillator-keep-moving-at-its-own-frequency",
		title: "Does a driven oscillator keep moving at its own frequency?",
		bottomLine: "After the startup motion fades, a damped linear oscillator driven at a steady rate moves at the drive's frequency. Its own natural frequency still matters: it helps determine how large the response is and how the motion lines up in time with the drive.",
		stableCore: ["The initial response can include free motion that decays with damping.", "A single-frequency drive sets the long-run frequency in the linear model."],
		openQuestions: ["Has the response been observed long enough for startup effects to fade?", "Is the drive sinusoidal and the oscillator operating in its linear range?"],
		whatWouldChangeMinds: ["Measure the motion after the initial transient and compare it with the driving frequency."],
		misconceptions: ["A peak response near the natural frequency does not mean the response always oscillates at that frequency."],
		editorSummary: "After startup, a damped linear oscillator follows the drive's frequency.",
		population: "Damped linear oscillators under a steady sinusoidal drive.",
		scope: "Distinguish startup motion from steady forced motion.",
		uncertainty: "Nonlinear systems can show harmonics and other responses outside the linear model.",
		sources: [
			reference("Forced Oscillations", "OpenStax", "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations", "Explains the response of a damped oscillator to a periodic force and the resonance peak."),
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion.")
		]
	}),
	oscillationEntry({
		slug: "can-one-pendulum-set-another-in-motion-through-a-shared-support",
		title: "Can one pendulum set another in motion through a shared support?",
		bottomLine: "Yes. If the support can move or flex, the first pendulum can transmit a small force to the other. With similar swing rates and little friction, the motion can build in the second pendulum as it fades in the first, then pass back again.",
		stableCore: ["A mechanical link allows energy to move between oscillators.", "Repeated transfer can arise from combining two collective vibration patterns with close frequencies."],
		openQuestions: ["Can the shared support move enough to couple the pendulums?", "Are their separate swing rates close enough for appreciable transfer?"],
		whatWouldChangeMinds: ["Compare the motion with the support free to move and with the coupling reduced."],
		misconceptions: ["The second pendulum does not need direct contact with the first bob."],
		editorSummary: "A flexible connection lets two pendulums exchange energy.",
		population: "Weakly coupled pendulums with comparable natural rates.",
		scope: "Mechanical transfer of motion through a common support.",
		uncertainty: "Unequal frequencies, strong damping or a stiff support can reduce the transfer.",
		sources: [
			reference("Physics III: Vibrations and Waves Resource Index", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/resource-index/", "Links course notes and demonstrations on free, driven, damped and coupled motion."),
			reference("Coupled Oscillators without Damping", "MIT OpenCourseWare", "https://www.youtube.com/watch?v=Usm7cWtAbRY", "Shows how combined modes can transfer motion between mechanical oscillators.")
		]
	}),
	oscillationEntry({
		slug: "will-a-foucault-pendulum-turn-at-the-same-rate-everywhere",
		title: "Will a Foucault pendulum turn at the same rate everywhere?",
		bottomLine: "No. Relative to the floor, the swing direction of an ideal Foucault pendulum turns fastest at the poles. It turns more slowly toward the equator, where there is no steady turning from this effect. The direction of turning reverses between the hemispheres.",
		stableCore: ["The observed change in swing direction depends on latitude.", "The floor is part of the rotating Earth, which provides the local reference for the measurement."],
		openQuestions: ["What is the latitude and hemisphere of the display?", "Could the suspension or its drive also steer the plane of swing?"],
		whatWouldChangeMinds: ["Compare observed direction changes at different latitudes after controlling for apparatus effects."],
		misconceptions: ["A Foucault pendulum does not make the same daily turn relative to every floor."],
		editorSummary: "Earth's rotation changes the swing direction relative to the floor at a rate set by latitude.",
		population: "Foucault pendulums on Earth.",
		scope: "Latitude dependence of the ideal rotation relative to the floor.",
		uncertainty: "Real displays require care to limit motion introduced by the mount or drive.",
		sources: [
			reference("Foucault Pendulum", "Smithsonian Institution", "https://www.si.edu/spotlight/foucault-pendulum", "Explains pendulum motion relative to the floor and its dependence on latitude."),
			reference("The Foucault Pendulum", "Smithsonian National Museum of American History", "https://amhistory.si.edu/documentsgallery/exhibitions/50th/8.html", "Documents the museum demonstration of Earth’s rotation using the pendulum.")
		]
	})
];
