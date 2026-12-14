import { researchSource, reviewedEntry } from "./claim-expansion-2026-11-shared.js";

const checkedAt = "2026-12-14T07:09:09.000Z";
function source(title: string, publisher: string, url: string, note: string) {
	return researchSource(title, publisher, undefined, url, "", note, "technical_reference", "supports", checkedAt);
}
const meters = (note: string) => source("Electrical Measuring Instruments", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments", note);
const probes = (note: string) => source("ABCs of Probes Primer", "Tektronix", "https://www.tek.com/en/documents/whitepaper/abcs-probes-primer", note);

function circuitEntry(entry: Omit<Parameters<typeof reviewedEntry>[0], "topicSlug" | "excludedEvidence" | "searchDatabases">) {
	return reviewedEntry({
		...entry,
		topicSlug: "physics-and-chemistry",
		excludedEvidence: ["Exclude mains wiring, power-supply repair, and equipment safety assessment."],
		searchDatabases: ["University physics references and instrument and component technical literature"]
	}, checkedAt);
}

export const circuitMeasurementsClaims = [
	circuitEntry({
		slug: "can-a-voltmeter-change-the-voltage-it-measures",
		title: "Can a voltmeter change the voltage it measures?",
		bottomLine: "Yes. A real voltmeter draws a little current from the circuit. In many circuits the effect is tiny, but a source that supplies very little current can show a lower voltage with the meter connected. This is called loading.",
		stableCore: ["A voltmeter's input resistance is finite.", "Loading matters when that resistance is not large compared with the source resistance."],
		openQuestions: ["What is the input resistance on the selected meter range?", "How much does the source voltage change as it supplies more current?"],
		whatWouldChangeMinds: ["Compare readings from instruments with known and different input resistances against the circuit model."],
		misconceptions: ["Many digits on the display do not show that the circuit was undisturbed."],
		editorSummary: "A voltmeter can draw enough current to lower the voltage it reads.",
		population: "Direct-current voltage measurements in ordinary low-voltage circuits.",
		scope: "Explain changes the instrument causes at the point where it measures.",
		uncertainty: "The size of the effect depends on the meter and the circuit it measures.",
		sources: [
			meters("Explains why a voltmeter needs a high input resistance to limit the current it draws."),
			probes("Shows how the source and a measuring input interact when their impedances are comparable.")
		]
	}),
	circuitEntry({
		slug: "can-a-current-meter-reduce-the-current-it-measures",
		title: "Can a current meter reduce the current it measures?",
		bottomLine: "Yes. An ordinary meter placed in series can add a small resistance and a voltage drop. In a simple circuit with a fixed supply voltage, that extra resistance lowers the current. The effect matters most when the voltage drop in the meter is large compared with the circuit's available voltage.",
		stableCore: ["The current through the branch passes through an in-line meter.", "Burden voltage is the drop across the meter in its current-measurement mode."],
		openQuestions: ["What burden voltage does the instrument specify at this current?", "Does the source regulate voltage or current?"],
		whatWouldChangeMinds: ["Compare the instrument's specified burden with a reference measurement that has a smaller effect on the branch."],
		misconceptions: ["The ideal circuit symbol for an ammeter does not describe the resistance of every real meter."],
		editorSummary: "An in-line ammeter can add a voltage drop to the measured branch.",
		population: "Direct-current measurements with conventional in-line ammeters.",
		scope: "Describe ammeter loading in voltage-supplied circuits.",
		uncertainty: "The change depends on the instrument range and how the source and load respond.",
		sources: [
			meters("Describes the added series resistance of a conventional ammeter."),
			source("DC Voltmeters and Ammeters", "OpenStax College Physics for AP Courses", "https://openstax.org/books/college-physics-ap-courses/pages/21-4-dc-voltmeters-and-ammeters", "Illustrates when an ammeter's added resistance significantly reduces branch current.")
		]
	}),
	circuitEntry({
		slug: "why-use-four-wires-to-measure-a-small-resistance",
		title: "Why use four wires to measure a small resistance?",
		bottomLine: "Two wires carry the test current, and two separate wires measure the voltage just across the part. Almost no current flows through the voltage-sensing wires. That keeps most of the drop in the current-carrying leads out of the reading, which matters when their resistance is comparable to what you want to measure.",
		stableCore: ["A two-wire reading ordinarily includes part of the resistance in the leads and contacts.", "Four-wire sensing measures voltage between the points where the sense leads meet the part."],
		openQuestions: ["Where do the voltage-sensing contacts touch?", "Is the lead resistance large relative to the component resistance?"],
		whatWouldChangeMinds: ["Compare two-wire and four-wire readings on a known low-resistance standard with different lead resistances."],
		misconceptions: ["Four wires do not eliminate errors from all contact placement, heating or instrument offsets."],
		editorSummary: "Separate voltage leads keep the drop in the current leads out of the reading.",
		population: "Low-resistance measurements by a digital meter.",
		scope: "Explain the measurement principle behind four-wire, or Kelvin, sensing.",
		uncertainty: "Finite sense current and poor contact placement can still affect the result.",
		sources: [
			source("How to Measure Resistance Using Four-Wire Measurement", "Keysight", "https://www.keysight.com/us/en/use-cases/measure-resistance-using-four-wire-measurement.html", "Describes independent current and sensing leads for a small test resistance."),
			source("4-Wire Resistance Measurements", "NI", "https://www.ni.com/docs/en-US/bundle/ni-dmm/page/4-wire-resistance-measurements_2.html", "Shows how sensing directly across the part removes the drop along the current leads from the reading.")
		]
	}),
	circuitEntry({
		slug: "will-a-100-mhz-oscilloscope-read-a-100-mhz-signal-at-full-amplitude",
		title: "Will a 100 MHz oscilloscope read a 100 MHz signal at full amplitude?",
		bottomLine: "Usually not. If 100 MHz is the instrument's standard minus-three-decibel bandwidth, a sine wave at that frequency displays at roughly 71 percent of its low-frequency amplitude for the same input. A probe can further change the response.",
		stableCore: ["The usual bandwidth label marks a specified amount of attenuation.", "The scope and probe together determine the measured response."],
		openQuestions: ["Is the rating specified at the input connector or at the probe tip?", "Does the signal contain higher frequencies that matter to its shape?"],
		whatWouldChangeMinds: ["Compare a calibrated sine-wave input across frequency with the amplitude response specified for the complete measurement setup."],
		misconceptions: ["Bandwidth is neither a sharp cutoff nor a guarantee of full amplitude below the named frequency."],
		editorSummary: "The usual bandwidth rating already allows some loss of displayed amplitude.",
		population: "Oscilloscopes specified at the conventional minus-three-decibel point.",
		scope: "Interpret an analog bandwidth rating for a sinusoidal input.",
		uncertainty: "Accessories, settings and model-specific frequency response affect the actual reading.",
		sources: [
			source("What are Bandwidth Limits in Oscilloscopes?", "Keysight", "https://www.keysight.com/used/us/en/knowledge/glossary/oscilloscopes/what-are-bandwidth-limits", "Defines oscilloscope bandwidth through the minus-three-decibel point."),
			probes("Describes the approximately 70 percent amplitude at the rated point and the importance of the full probe and instrument response.")
		]
	}),
	circuitEntry({
		slug: "what-does-ac-coupling-hide-on-an-oscilloscope",
		title: "What does AC coupling hide on an oscilloscope?",
		bottomLine: "It hides the steady part of the voltage and can shrink slow changes. That can make a small ripple on top of a steady supply easier to see. A trace centered near zero in this mode does not tell you that the actual signal is centered at zero volts.",
		stableCore: ["AC coupling blocks a constant offset.", "An AC-coupled input can attenuate changes near or below its low-frequency cutoff."],
		openQuestions: ["Are slow changes part of the signal of interest?", "What low-frequency response is specified in this mode?"],
		whatWouldChangeMinds: ["Compare the same signal using DC and AC coupling, within the instrument's specified input range."],
		misconceptions: ["A trace displayed near zero does not establish the absolute voltage of the source."],
		editorSummary: "AC coupling can hide a steady offset and slow variation.",
		population: "Ordinary oscilloscope inputs equipped with AC and DC coupling modes.",
		scope: "Explain how coupling changes the information shown by a trace.",
		uncertainty: "Different input designs attenuate a given slow waveform by different amounts.",
		sources: [
			source("Oscilloscope Systems and Controls", "Tektronix", "https://www.tek.com/en/documents/primer/oscilloscope-systems-and-controls", "Contrasts the input signal content shown with AC and DC coupling."),
			source("Getting Started with Power Rail Measurements", "Tektronix", "https://www.tek.com/en/documents/application-note/getting-started-power-rail-measurements-application-note", "Explains how AC coupling can hide slow changes in a supply voltage.")
		]
	}),
	circuitEntry({
		slug: "does-a-bridge-rectifier-alone-produce-a-steady-dc-voltage",
		title: "Does a bridge rectifier alone produce a steady DC voltage?",
		bottomLine: "No. A diode bridge makes both halves of an alternating input drive current through the load in the same direction. Its output still rises and falls. Filtering can reduce those swings, and regulation can keep the output closer to a set voltage.",
		stableCore: ["Rectification makes the output keep one polarity under ordinary conditions.", "A full-wave bridge gives two pulses per cycle of a sine-wave input."],
		openQuestions: ["What load is connected to the output?", "Is the waveform measured before or after filtering or regulation?"],
		whatWouldChangeMinds: ["Compare the input and output waveforms of a bridge in an isolated low-voltage demonstration."],
		misconceptions: ["Current flowing one way does not mean its strength stays constant."],
		editorSummary: "Rectification changes polarity behavior without removing the pulses.",
		population: "Single-phase diode bridges with resistive loads.",
		scope: "Separate rectification from filtering and regulation.",
		uncertainty: "The actual voltage waveform depends on input shape, diode drops and the load.",
		sources: [
			source("Rectification", "Engineering LibreTexts", "https://eng.libretexts.org/Workbench/Electronics_%28Final%29/02%3A_Diode_Circuits/2.02%3A_Rectification", "Illustrates bridge waveforms with and without a smoothing capacitor."),
			source("Rectifier Circuits", "All About Circuits", "https://www.allaboutcircuits.com/textbook/semiconductors/chpt-3/rectifier-circuits/", "Explains why full-wave rectification produces two pulses per input cycle.")
		]
	}),
	circuitEntry({
		slug: "is-the-color-of-a-colored-led-set-by-its-plastic-cover",
		title: "Is the color of a colored LED set by its plastic cover?",
		bottomLine: "Usually no. In a simple red or green LED, the semiconductor chip emits light in a band of wavelengths set mainly by its materials. The cover can tint, filter or spread the light. Some devices, including many white LEDs, use a phosphor that absorbs some emitted light and gives off other wavelengths.",
		stableCore: ["The semiconductor's energy levels help set the photon energies it emits.", "Packaging and wavelength-converting materials can change the light leaving the device."],
		openQuestions: ["Does the LED emit its final color directly or use a phosphor?", "Do several chips contribute to its spectrum?"],
		whatWouldChangeMinds: ["Compare the spectrum leaving the package with the chip and phosphor specifications."],
		misconceptions: ["A clear LED package can contain a chip that emits a distinct color."],
		editorSummary: "In a simple colored LED, the chip emits the color.",
		population: "Visible semiconductor light-emitting diodes and their packages.",
		scope: "Distinguish direct emission from filters and wavelength conversion.",
		uncertainty: "Temperature, drive conditions, packaging and converter materials can affect the measured spectrum.",
		sources: [
			source("Introduction to Light Emitting Diodes", "Florida State University", "https://micro.magnet.fsu.edu/primer/lightandcolor/ledsintro.html", "Describes how semiconductor materials and packaging affect the emitted spectrum."),
			source("LED Basics", "U.S. Department of Energy", "https://www.energy.gov/cmei/ssl/led-basics", "Distinguishes colored LED emission, phosphor conversion and mixing multiple sources.")
		]
	}),
	circuitEntry({
		slug: "can-one-press-of-a-mechanical-button-produce-multiple-electrical-pulses",
		title: "Can one press of a mechanical button produce multiple electrical pulses?",
		bottomLine: "Yes. Metal contacts can bounce when they first meet or separate. The circuit can therefore see several quick changes before the button settles. Hardware or software can reject those extra changes; this is called debouncing.",
		stableCore: ["One physical action can create several electrical transitions.", "A digital input can register changes too brief for a person to notice."],
		openQuestions: ["How long can this switch bounce?", "How quickly does the device need to recognize a genuine second press?"],
		whatWouldChangeMinds: ["Record the raw signal over multiple presses and distinguish physical bounce from interference elsewhere in the circuit."],
		misconceptions: ["Many rapid transitions in a raw trace do not necessarily mean many deliberate presses."],
		editorSummary: "A mechanical contact can close and reopen before it settles.",
		population: "Mechanical push buttons and switches read by digital circuits.",
		scope: "Explain contact bounce without prescribing one debounce time.",
		uncertainty: "Bounce varies with switch construction, wear and how the switch is actuated.",
		sources: [
			source("Debounce a Switch", "Texas Instruments", "https://www.ti.com/zh-tw/video/5840441551001", "Illustrates multiple electrical transitions during one physical press."),
			source("Low Pin Count Demo Board User's Guide", "Microchip Technology", "https://ww1.microchip.com/downloads/aemDocuments/documents/OTH/ProductDocuments/UserGuides/LowPinCountUserGuide51556a.pdf", "Uses switch bounce to explain missed or extra counts in digital controls.")
		]
	}),
	circuitEntry({
		slug: "does-adding-a-capacitor-in-series-increase-total-capacitance",
		title: "Does adding a capacitor in series increase total capacitance?",
		bottomLine: "No. An ideal series chain has less capacitance than its smallest capacitor. The same amount of charge creates a voltage across each capacitor, and those voltages add. Two identical capacitors in series have half the capacitance of one; in parallel they have twice as much.",
		stableCore: ["In series, the individual voltage changes add for a given charge change.", "In parallel, the charge changes add for a given voltage change."],
		openQuestions: ["Are the capacitors connected end to end or across the same two points?", "Do the parts behave approximately like fixed capacitors over the range considered?"],
		whatWouldChangeMinds: ["Check the connection and compare the measured effective capacitance with the ideal series or parallel model."],
		misconceptions: ["Using more capacitors does not automatically increase capacitance."],
		editorSummary: "A series chain stores less charge for the same overall voltage.",
		population: "Networks of ideal, positive fixed-capacitance components.",
		scope: "Compare effective capacitance for series and parallel connections.",
		uncertainty: "Leakage, frequency, tolerances and voltage dependence can change a real measurement.",
		sources: [
			source("Capacitors in Series and in Parallel", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/8-2-capacitors-in-series-and-in-parallel", "Derives the series and parallel capacitance rules and explains charge and voltage sharing."),
			source("Capacitance", "Georgia State University HyperPhysics", "https://hyperphysics.phy-astr.gsu.edu/hbase/electric/capac.html", "Compares capacitor combinations and shows why the series chain holds less charge for the same overall voltage.")
		]
	}),
	circuitEntry({
		slug: "is-a-capacitor-fully-charged-after-one-rc-time-constant",
		title: "Is a capacitor fully charged after one RC time constant?",
		bottomLine: "No. In a simple resistor-capacitor circuit, one time constant takes the capacitor voltage about 63 percent of the way from its starting value to its new steady value. After five time constants, it has covered a little more than 99 percent of that change.",
		stableCore: ["The time constant equals resistance times capacitance in the simple circuit.", "The same fraction of the remaining difference disappears during each equal interval."],
		openQuestions: ["What voltage did the capacitor start at?", "Are there other parts that add another charging path or time scale?"],
		whatWouldChangeMinds: ["Compare a recorded voltage rise with the predicted exponential over several time constants."],
		misconceptions: ["A time constant is a measure of the rate of approach, not an exact finish time."],
		editorSummary: "One time constant completes about 63 percent of the voltage change.",
		population: "Single-resistor, single-capacitor circuits driven by a voltage step.",
		scope: "Interpret a first-order charging time constant from the voltage curve.",
		uncertainty: "Other circuit paths or changing component values can make the response depart from a single exponential.",
		sources: [
			source("RC Circuits", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits", "Derives the exponential charging response and identifies the resistance-capacitance time constant."),
			source("Ch. 10 Summary", "OpenStax", "https://openstax.org/books/university-physics-volume-2/pages/10-summary", "Summarizes the simple circuit equations used to calculate the remaining difference after several time constants.")
		]
	}),
	circuitEntry({
		slug: "why-put-a-small-capacitor-near-a-chips-power-pin",
		title: "Why put a small capacitor near a chip's power pin?",
		bottomLine: "A nearby capacitor can briefly supply extra current when the chip's demand jumps, limiting the change in voltage at its power pin. A short connection helps because long traces hinder rapid changes in current. A large capacitor farther away can still help with slower changes.",
		stableCore: ["A decoupling capacitor acts as a local charge supply.", "The path to the capacitor affects how well it helps at high frequencies."],
		openQuestions: ["Which speeds of voltage change need to be reduced?", "How long is the current path through the capacitor and back?"],
		whatWouldChangeMinds: ["Compare local supply voltage during the same load change with different placements and the same measurement setup."],
		misconceptions: ["Capacitance alone does not determine how well a part can handle a fast current change."],
		editorSummary: "Short connections help a capacitor respond to fast changes in demand.",
		population: "Low-voltage circuit boards with varying current demand at integrated circuits.",
		scope: "Explain local power-supply decoupling and the significance of placement.",
		uncertainty: "Board layout, capacitor characteristics and the supply network determine the improvement.",
		sources: [
			source("MT-101: Decoupling Techniques", "Analog Devices", "https://www.analog.com/media/en/training-seminars/tutorials/MT-101.pdf", "Explains local charge storage and how connection length affects high-frequency decoupling."),
			source("Grounding and Decoupling, Part 2: Decoupling", "Analog Devices University Program", "https://ez.analog.com/adiacademy/university-program/a/studentzone-articles/c/grounding-decoupling/SA1022/grounding-and-decoupling-learn-basics-now-and-save-yourself-much-grief-later-part-2-decoupling", "Connects rapid changes in load to local supply voltage and illustrates short capacitor connections.")
		]
	}),
	circuitEntry({
		slug: "does-the-relay-coil-supply-current-to-the-load",
		title: "Does the relay coil supply current to the load?",
		bottomLine: "In a typical mechanical relay, no. Current in the coil creates a magnetic field that moves the switch contacts. Closing those contacts completes the load's own circuit. Its current comes from its power source, which can be separate from the coil supply.",
		stableCore: ["The coil moves a separate set of contacts.", "The contacts control a path for load current without providing the load's power."],
		openQuestions: ["Which terminals belong to the coil and which belong to the contacts?", "Do the circuits share an external power source or return?"],
		whatWouldChangeMinds: ["Check the relay's internal diagram against the coil and load connections in the actual low-voltage circuit."],
		misconceptions: ["Coil voltage does not by itself determine the voltage across the load."],
		editorSummary: "The coil moves the switch; the load's own circuit supplies its current.",
		population: "Conventional electromechanical relays with distinct coil and contact terminals.",
		scope: "Separate the control circuit from the switched load circuit.",
		uncertainty: "External wiring can connect the two circuits; isolation also has device-specific ratings.",
		sources: [
			source("Technical Guide for General-purpose Relays: Principles", "Omron", "https://www.ia.omron.com/data_pdf/guide/36/generalrelay_tg_e_3_1_1%28principles%29.pdf", "Shows how an electromagnet operates contacts in a separate lamp circuit."),
			source("Relay Construction", "All About Circuits", "https://www.allaboutcircuits.com/textbook/digital/chpt-5/relay-construction/", "Describes the separate roles of the coil and mechanical contacts.")
		]
	}),
	circuitEntry({
		slug: "can-measuring-a-thermistor-warm-it-enough-to-change-the-reading",
		title: "Can measuring a thermistor warm it enough to change the reading?",
		bottomLine: "Yes. A thermistor senses temperature through changes in its resistance. The current used to measure that resistance also gives off heat in the sensor. If the sensor cannot shed the heat quickly, it can read warmer than its surroundings.",
		stableCore: ["A thermistor indicates its own temperature.", "The reading depends on both electrical heating and how readily the sensor loses heat."],
		openQuestions: ["How much power does the measurement put into the sensor?", "Is the thermistor in still air, moving fluid or contact with a surface?"],
		whatWouldChangeMinds: ["Compare indicated temperature at different measurement powers against a reference under the same thermal conditions."],
		misconceptions: ["Stable surroundings do not guarantee that the energized sensor stays at ambient temperature."],
		editorSummary: "The measurement current can warm the sensor itself.",
		population: "Resistive thermistors used to estimate surrounding temperature.",
		scope: "Explain measurement bias caused by the thermistor's own electrical heating.",
		uncertainty: "Device size, mounting, flow and applied power affect the size and speed of the temperature increase.",
		sources: [
			source("Measurement error caused by self-heating in NTC and PTC thermistors", "Texas Instruments", "https://www.ti.com/lit/an/slyt774/slyt774.pdf", "Explains power dissipation and resulting temperature measurement bias."),
			source("Thermistor Data Sheet", "Texas Instruments", "https://education.ti.com/html/webhelp/EG_Innovator/EN/content/eg_innovsys/m_bb-datasheets/bb_ds_thermistor.HTML", "Documents temperature dependence of the sensor's electrical resistance.")
		]
	})
];
