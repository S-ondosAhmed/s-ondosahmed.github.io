type Note = [question: string, concept: string, example: string, check: string];

export const notes: Record<string, Note> = {
  "analog-ic": [
    "Which transistors set the input voltage range?",
    "In the illustrated OTA, lowering both inputs together leaves less voltage across the tail source M5. Raising them can leave too little drain-to-source voltage across M1 and M2. Either limit can push a device out of saturation even if the differential input stays constant.",
    "For a first estimate with a long-channel NMOS in strong inversion, compare VDS with VGS − VTH. Below that boundary, the transistor enters the triode region. Its output resistance can fall, reducing the gain available from the stage.",
    "Sweep the input common-mode voltage at a fixed differential input. Compare each device’s operating region with the gain at the same bias. Use the device model’s saturation voltage for the simulation check."
  ],
  "audio-amplifier": [
    "Why add a buffer after the gain stage?",
    "An unloaded voltage measurement leaves out the current demand. A 1 V peak sine wave across an ideal 8 Ω resistor requires 125 mA peak. The same voltage across 10 kΩ requires only 0.1 mA.",
    "A common-emitter stage provides voltage gain. A common-collector stage follows the preceding voltage with a gain near unity and can deliver more current to a low-impedance load. The buffer also needs enough voltage headroom to avoid clipping.",
    "Compare the unloaded and loaded waveforms at the same input level. A smaller peak suggests loading. Flattened peaks call for a closer look at bias, current limits and the supply rails."
  ],
  "soda-controller": [
    "What if the last coin exceeds the price?",
    "The coin accepted on the current clock edge may take the balance past the price. A decision based only on the previous balance would miss that event until the next cycle.",
    "With a price of three credits, 1 + 2 and 2 + 2 both authorize a drink. Only the second sequence produces change. The balance before the last coin matters even though both paths end in Dispense.",
    "Try both sequences in the model, resetting between runs. Then reset after the first coin and check that the next transaction starts at zero."
  ],
  "radar": [
    "How does a long radar pulse produce a narrow peak?",
    "A chirp sweeps across a band of frequencies during transmission. At reception, a matched filter compares the echo with a reference chirp at successive delays.",
    "At the matching delay the phases align, so the contributions add coherently. Away from that delay they partly cancel. The peak marks the echo delay, while the signal bandwidth sets the scale of range resolution.",
    "For an ideal linear chirp, doubling bandwidth roughly halves the compressed pulse width. Keep range compression separate from azimuth processing, which uses observations along the flight path."
  ],
  "solar": [
    "Does greater efficiency guarantee more energy?",
    "Efficiency is the fraction of incident solar power converted to electrical power. Energy yield accumulates electrical power over time. A larger panel can produce more total energy even when its efficiency is lower.",
    "Area, irradiance, temperature and observation period affect the comparison. Dividing energy by area helps compare panels of different sizes, but it does not remove differences in sunlight.",
    "Compare records from matching time periods and similar irradiance. Report energy per unit area alongside conversion efficiency before ranking panels."
  ],
  "quantum": [
    "How do vectors and the Bloch sphere describe the same state?",
    "A state vector gives the algebraic description of a qubit. For a pure state, a point on the Bloch sphere gives a geometric view of that same state.",
    "Matrix multiplication describes a gate acting on the vector. The corresponding motion on the sphere helps connect the calculation to a change in orientation.",
    "Compare the initial and final state in both representations. This is a way to interpret the classroom model."
  ],
  "exam-scheduling": [
    "How can a schedule reveal a dropped course?",
    "A current enrollment list shows who is enrolled today. Detecting a drop requires a second reference, such as an earlier list of registrations.",
    "Consider a student registered for two courses who later leaves one. A hall assignment alone cannot identify which registration changed. Comparing student and course identifiers keeps the two records distinct.",
    "On paper, remove one enrollment and leave the hall allocation unchanged. Check which student reports should change and which course records should remain intact."
  ],
  "aleef": [
    "What makes a pet-care directory useful for a repeat visit?",
    "Finding a nearby veterinarian and booking regular grooming involve different decisions. The first may depend on availability and location, while the second may depend on returning to a familiar provider.",
    "A service plan needs to account for both the owner looking for help and the provider maintaining accurate information. Each additional service category also adds information that needs upkeep.",
    "Trace one first-time visit and one repeat visit. Identify what the owner needs at each step and which assumptions would require user research."
  ],
  "acoustic-modem": [
    "What does a zero on a bit error plot mean?",
    "BER is the number of incorrect bits divided by the number tested. An error-free recording gives an observed BER of zero, but the next recording could still contain errors.",
    "A logarithmic axis cannot display zero. The MATLAB plotting script places zero-error observations at 2.5 × 10⁻⁴ so the marker stays visible. That position is a plotting convention.",
    "Read the marker labels alongside the legend. Compare the trend over all four recordings before drawing conclusions about the channel."
  ],
  "smart-home": [
    "Why can a fan switch repeatedly near 35°C?",
    "With a single threshold, a reading of 35°C starts the fan and the next reading of 34°C stops it. Small fluctuations can repeatedly reverse the decision.",
    "A possible improvement is hysteresis. For example, turn on at 35°C and turn off at or below 33°C. Between those thresholds the controller retains its previous state. This is a proposed change to the prototype.",
    "Starting with the fan off, trace 34, 35, 34, 35 and 33°C. A single threshold gives four transitions. The proposed rule gives two."
  ],
  "udp-reliability": [
    "When does recovering a packet make the data less useful?",
    "A sender waiting for an acknowledgment timeout can lose time that would otherwise carry new readings. The cost depends on the application’s deadline.",
    "At 15% configured loss, the retry experiment recovered 85 more original messages than the baseline across three trials. The extra transmissions also increased first-delivery delay.",
    "Compare the two modes at each loss setting. For a live display, consider the age of a reading when it arrives. For a file transfer, consider how many records are still missing."
  ],
  "protecto": [
    "Can one acceleration spike identify a fall?",
    "Sitting down abruptly and falling can both create a sharp peak. A threshold can flag a candidate event, but it cannot tell the whole story.",
    "The Protecto proposal uses posture as a second clue. A sudden change in acceleration followed by a change in orientation deserves closer attention. A wrist and a pendant can move differently during the same activity.",
    "Compare a fast sit, a dropped pendant and a fall in a simulated trace. Which signals look alike? A validation plan would need to count both missed falls and false alarms, then test SMS delivery separately."
  ]
};

export const formulas:Record<string,[string,string]>={
 "analog-ic":["VDS ≥ VGS − VTH","Long-channel saturation condition for an NMOS above threshold."],
 "audio-amplifier":["Ipeak = Vpeak / R","For a purely resistive load. A speaker’s impedance varies with frequency."],
 "radar":["ΔR ≈ c / (2B)","Ideal slant-range resolution for bandwidth B and wave speed c."],
 "soda-controller":["change = max(0, credit − price)","Use the credit after accepting the current coin."],
 "acoustic-modem":["BER = bit errors / bits tested","Count errors over the same aligned bit sequence."],
 "udp-reliability":["Delivery = received / sent","Count unique original messages on both sides. Retries do not increase the denominator."],
 "solar":["P = V × I","At each operating point, multiply terminal voltage by current."]
};
