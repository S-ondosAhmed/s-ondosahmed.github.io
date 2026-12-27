export const github = "https://github.com/S-ondosAhmed";
export const email = "sondosahmed1424@gmail.com";
export const linkedin = "https://linkedin.com/in/sondos-ahmed-162baa2a5";
export const name = "Sondos Ahmed Abdullah Ali";
export const degree = "Electronics & Communication Engineering";
export const education = {
  school: "Egypt University of Informatics",
  location: "New Administrative Capital, Egypt",
  period: "October 2023 – June 2028 (expected)",
  cgpa: "3.44",
};
export const categories = [
  "All",
  "Electronics",
  "Digital Design",
  "Signal Processing",
  "Computing",
  "Embedded Systems",
  "Communications",
  "Other",
] as const;
export type Project = {
  slug: string;
  title: string;
  category: Exclude<(typeof categories)[number], "All">;
  tools: string;
  summary: string;
  objective: string;
  role: string;
  approach: string;
  analysis: string;
  result: string;
  figure: string;
  lesson: string;
  related: string[];
};
export const projects: Project[] = [
  {
    slug: "analog-ic",
    lesson:
      "A meaningful AC comparison starts with the DC operating point. If a device leaves saturation, the small-signal parameters used in the calculation change.",
    related: ["audio-amplifier", "solar"],
    title: "Analog IC Design & Simulation",
    category: "Electronics",
    tools: "Cadence Virtuoso · CMOS",
    summary:
      "I designed a CMOS operational transconductance amplifier (OTA) and compared its simulated response with hand calculations.",
    objective:
      "Find the input range over which the OTA can amplify small differential signals while keeping its transistors in saturation.",
    role: "I built the schematic in Cadence Virtuoso, set the bias conditions and ran DC and AC simulations.",
    approach:
      "At DC, I checked transistor saturation, power consumption and the input common-mode range (ICMR).",
    analysis:
      "I then used the AC response to evaluate gain, gain-bandwidth product and phase margin.",
    result:
      "I verified saturation at the operating point and compared the simulated gain, bandwidth, stability and power consumption with theoretical predictions.",
    figure: "Integrated circuit package and signal connections",
  },
  {
    slug: "audio-amplifier",
    lesson:
      "Voltage gain alone cannot tell me whether a stage can drive a speaker. The load impedance also determines how much current the output must supply.",
    related: ["analog-ic", "radar"],
    title: "High-Gain Audio Amplifier",
    category: "Electronics",
    tools: "BJT · LTspice · Proteus",
    summary:
      "I designed a multistage BJT amplifier with a regulated 12 V supply to drive a speaker from a low-level voice signal.",
    objective:
      "Combine voltage amplification with sufficient output current for a speaker.",
    role: "I designed the amplifier stages, analyzed voltage and current gain, and developed a regulated 12 V DC supply.",
    approach:
      "I studied common-emitter stages for voltage gain, then examined how a common-collector buffer could supply current to the speaker.",
    analysis: "I simulated the multistage circuit in LTspice and Proteus.",
    result:
      "I checked simulated voltage and current gain against my calculations. The common-collector stage supplies current to the speaker load.",
    figure:
      "BJT amplification stage and speaker, with bias and supply details omitted",
  },
  {
    slug: "soda-controller",
    lesson:
      "Two coin sequences can reach the same credit in different numbers of clock cycles. Checking intermediate states helps catch errors that a final balance can hide.",
    related: ["smart-home", "exam-scheduling"],
    title: "Soda Machine Controller",
    category: "Digital Design",
    tools: "Verilog · FSM · ModelSim · Quartus",
    summary:
      "I implemented and tested a synchronous controller for coin recognition, change return and dispensing.",
    objective:
      "Coordinate the vending sequence as coins arrive, including the case where payment exceeds the price.",
    role: "I wrote the Verilog controller and a testbench to exercise multiple coin sequences.",
    approach:
      "I represented the transaction as a finite-state machine. The current state and coin input determine the next state and the conditions for dispensing or returning change.",
    analysis:
      "I implemented clocked state transitions, conditional outputs and reset logic to return the controller to its starting state.",
    result:
      "I used the testbench in ModelSim to check when the controller dispensed a drink and returned change for different coin sequences.",
    figure: "Transaction states from idle through payment to dispensing",
  },
  {
    slug: "radar",
    lesson:
      "Range and azimuth resolution come from different processing steps. Pulse compression separates echoes in delay, while coherent processing along the flight path resolves targets in azimuth.",
    related: ["acoustic-modem", "audio-amplifier"],
    title: "Synthetic Aperture Radar Signal Processing",
    category: "Signal Processing",
    tools: "MATLAB · Fourier transform · Convolution · Matched filtering",
    summary:
      "I simulated radar pulse compression in MATLAB and presented Sentinel-1 as an example of synthetic aperture imaging.",
    objective:
      "Explain how synthetic aperture radar uses observations along a moving platform’s path to resolve features on the ground.",
    role: "I generated the chirp and its Fourier spectrum, modeled three noisy echoes and used convolution to illustrate range compression.",
    approach:
      "The simulation uses a 10 μs chirp with 50 MHz bandwidth and echo delays of 1, 2.5 and 4 μs. These are model inputs.",
    analysis:
      "I examined how convolving an echo with a time-reversed, complex-conjugated copy of the transmitted waveform produces a narrow peak at the matching delay.",
    result:
      "My presentation used Sentinel-1 to explain how the timing of compressed echoes maps to target range in an Earth observation image.",
    figure: "Radar satellite and illuminated ground swath",
  },
  {
    "slug": "acoustic-modem",
    "title": "Acoustic Modem in MATLAB",
    "category": "Signal Processing",
    "tools": "MATLAB · Manchester coding · QPSK · DQPSK",
    "summary": "I implemented line coding and passband modulation for a team acoustic modem and compared bit errors across four playback levels.",
    "objective": "Transmit digital symbols over an audio channel and relate the measured bit error rate (BER) to the estimated energy per bit relative to noise density (Eb/N₀).",
    "role": "I wrote the Manchester encoder and passband modulator, estimated Eb/N₀, and plotted measured BER against theory. I also implemented live DQPSK playback, recording and BER measurement on one laptop.",
    "approach": "For Manchester coding, a one starts high and switches low at mid-bit. A zero reverses that order.",
    "analysis": "In the passband path, I upsampled the symbols, applied a root-raised-cosine pulse and translated the complex waveform to a real carrier signal.",
    "result": "The four Manchester recordings show a lower measured BER at higher estimated Eb/N₀. The plotted theoretical curve assumes additive white Gaussian noise. The live DQPSK experiment is a separate test.",
    "lesson": "When no errors appear in a finite recording, the observation is limited by the number of bits tested. A logarithmic plot needs an explicit convention for zero.",
    "figure": "Manchester transitions for the four bits 1, 0, 1, 1",
    "related": [
      "radar",
      "audio-amplifier"
    ]
  },
  {
    "slug": "smart-home",
    "title": "Smart Home Management & Security",
    "category": "Embedded Systems",
    "tools": "Arduino Uno · ESP32 · UART · Blynk",
    "summary": "I integrated environmental and motion sensors and developed automation logic for a team-built smart home prototype.",
    "objective": "Combine local sensing, access control and remote monitoring in a working scale model.",
    "role": "I worked on sensor integration and automation logic. I joined the team for integration testing and presentation preparation.",
    "approach": "The Arduino reads two gas sensors, a PIR motion detector and a DHT11. It sends five comma-separated values over serial at roughly two-second intervals.",
    "analysis": "The ESP32 uses these readings to control ventilation and alarms. It also connects to Blynk for monitoring. The team’s access-control subsystem supports fingerprint and keypad entry.",
    "result": "During the team’s heat test, the fan switched on and the window opened at a reported 36°C. Both returned to their initial states near 34°C. The firmware uses a single 35°C threshold in automatic mode.",
    "lesson": "A sensor value needs units and context. Rescaling the gas sensor readings to 0–4095 preserves the input resolution and does not calibrate them in parts per million.",
    "figure": "Arduino sensor readings sent over UART to an ESP32 controlling a fan and window",
    "related": [
      "soda-controller",
      "udp-reliability"
    ]
  },
  {
    "slug": "udp-reliability",
    "title": "UDP Reliability Under Packet Loss",
    "category": "Communications",
    "tools": "Python · UDP · Wireshark · CSV analysis",
    "summary": "I measured how acknowledgments and retries changed message delivery, traffic and delay under controlled packet loss.",
    "objective": "Determine when recovering a lost message is worth the delay for a real-time application.",
    "role": "I ran sender, relay and receiver experiments, compared sequence numbers in CSV logs and checked traffic against Wireshark captures.",
    "approach": "I varied packet size and sending rate, then compared baseline UDP with an acknowledgment scheme allowing up to three retries.",
    "analysis": "Each loss setting used three trials of 200 original messages per mode. Running on loopback kept timestamps on a shared clock and excluded physical network links.",
    "result": "At 15% configured loss, baseline UDP delivered 515 of 600 messages. Retries delivered all 600, at the cost of 104 additional data attempts and 600 acknowledgments. Mean first-delivery time rose from 0.377 to 35.699 ms.",
    "lesson": "At 50 updates per second, a 200 ms timeout spans ten updates. For a live sensor display, the newest value may be more useful than a late copy of an older one.",
    "figure": "UDP data passing through a relay with an acknowledgment returning to the sender",
    "related": [
      "smart-home",
      "acoustic-modem"
    ]
  },
{
  "slug": "protecto",
  "title": "Protecto · Wearable Fall Detection",
  "category": "Embedded Systems",
  "tools": "C/C++ · Arduino IDE · Tinkercad · Inertial sensing",
  "summary": "During my NAID biomedical internship, I led a student team proposing a wearable that could alert caregivers after a suspected fall.",
  "objective": "Design a pendant or wrist-worn device that could request help even when the wearer cannot reach a phone or press a button.",
  "role": "As the team lead, I coordinated the project and helped develop the business case for a subscription-free design. We presented Protecto to NAID mentors and guests at the close of the internship.",
  "approach": "Our team simulated threshold-based detection in C/C++ using Tinkercad. The design combines acceleration with posture information to distinguish possible falls from everyday motion.",
  "analysis": "The proposed controller would evaluate accelerometer and gyroscope readings, then use a GSM module to send a predefined SMS to up to three contacts.",
  "result": "We delivered a software simulation and a business proposal. Hardware prototyping, user trials and clinical validation remain future steps. The simulation did not establish a real-world detection rate.",
  "lesson": "A reliable alert depends on both detection and delivery. A correct decision on the wearable would still leave the caregiver uninformed if the message failed to arrive.",
  "figure": "a wearable sensing movement, evaluating posture and sending a proposed caregiver alert",
  "related": [
    "smart-home",
    "udp-reliability"
  ]
},
  {
    slug: "solar",
    lesson:
      "Energy yield and conversion efficiency answer different questions. A fair comparison needs comparable operating conditions and a clear definition of the metric.",
    related: ["radar", "analog-ic"],
    title: "Solar Panel Performance Analysis",
    category: "Computing",
    tools: "MATLAB · Correlation analysis",
    summary:
      "I cleaned and visualized solar performance data to compare panel efficiency and energy output.",
    objective:
      "Identify trends that could inform the selection of efficient, cost-effective solar panels.",
    role: "I prepared large performance datasets, analyzed correlations and created MATLAB visualizations.",
    approach:
      "I cleaned the records and plotted panel efficiency alongside energy output.",
    analysis:
      "I then used correlation analysis to examine how other variables tracked efficiency.",
    result:
      "The MATLAB visualizations helped identify high-performing panels. Correlation showed which variables moved together, without establishing causation.",
    figure: "Solar cells arranged in a photovoltaic module",
  },
  {
    slug: "quantum",
    lesson:
      "The Bloch sphere gave me a geometric interpretation of the state vectors in the matrix calculations.",
    related: ["radar", "exam-scheduling"],
    title: "Quantum Computing & BB84",
    category: "Computing",
    tools: "Linear algebra · Bloch sphere · BB84",
    summary:
      "I used linear algebra to model qubit transformations and studied quantum key distribution in an academic project.",
    objective:
      "Connect the mathematical representation of qubits to a quantum communication example.",
    role: "I represented states as vectors and gates as matrices, and implemented an academic demonstration of BB84.",
    approach:
      "I used matrix–vector multiplication to describe how a gate changes a qubit state.",
    analysis:
      "I visualized the resulting states on the Bloch sphere and examined the role of measurement in quantum communication.",
    result:
      "The demonstration illustrated how disturbance can indicate eavesdropping during key distribution.",
    figure: "Bloch sphere representation of a qubit state",
  },
  {
    slug: "exam-scheduling",
    lesson:
      "Separating record updates from reporting made it possible to use the same enrollment data for both scheduling and dropped-course checks.",
    related: ["soda-controller", "aleef"],
    title: "Exam Scheduling & Student Management",
    category: "Computing",
    tools: "C · Arrays · Modular programming",
    summary:
      "I built a C program to manage student records, enrollment and university exam schedules.",
    objective:
      "Connect course and hall assignments to enrollment records and exam periods.",
    role: "I designed the array-based data structures and wrote the input, record management and reporting functions.",
    approach:
      "I separated parsing from data operations so the same records could support several reports.",
    analysis:
      "I implemented enrollment tracking, exam period calculation, course and hall assignments, and dropped-course detection.",
    result:
      "The program calculated exam periods, associated courses with halls and reported changes in student enrollment.",
    figure: "Student and course records feeding a shared schedule",
  },
  {
    slug: "aleef",
    lesson:
      "Planning the service meant considering both the needs of pet owners and the feasibility of connecting them with local providers.",
    related: ["exam-scheduling", "solar"],
    title: "Aleef Pet-Care Application",
    category: "Other",
    tools: "Market research · Business Model Canvas",
    summary:
      "I co-developed a pet-care app for Egypt and prepared a business plan for the service.",
    objective:
      "Help pet owners find veterinarians, grooming services and supplies in one place.",
    role: "I worked on the app with a team and developed the business plan and marketing strategies.",
    approach:
      "I used market research and a Business Model Canvas to organize the proposed services and customer needs.",
    analysis:
      "I assessed feasibility, prepared financial projections and explored ways to build awareness and encourage repeat use.",
    result:
      "The project paired the app with a feasibility study and marketing plan. Financial projections were planning estimates.",
    figure: "Pet care services connected through Aleef",
  },
];
export const interests = [
  [
    "Analog electronics",
    "Analog IC design, CMOS, MOSFETs, BJT amplifiers, circuit analysis and DC/AC analysis",
  ],
  [
    "Digital design",
    "Verilog, finite-state machines, digital logic and testbenches",
  ],
  [
    "Engineering tools",
    "Cadence Virtuoso, LTspice, Proteus, ModelSim, Quartus and MATLAB",
  ],
  ["Programming", "C, C++, Python, MATLAB and Verilog"],
  [
    "Communications",
    "Signal processing, Fourier transform, convolution, networking fundamentals and satellite communications",
  ],
];
export const experience = [
  [
    "Nilesat",
    "Satellite Communications and Digital Video Broadcasting Systems",
    "I followed a TV signal from the uplink station through a satellite transponder to the receiver. I also studied VSAT networks and the RF equipment used at ground stations.",
  ],
  [
    "NAID",
    "Assistive Technologies · Biomedical Track",
    "I worked with ECG, EMG and inertial sensors, studied medical imaging and led the Protecto team’s fall detection proposal.",
  ],
];
export const credentials = [
  {id:"eui", issuer:"Egypt University of Informatics", title:"Top Achievers · Fall 2024", date:"26 May 2025", detail:"Recognition for outstanding academic performance at EUI’s Top Achievers Ceremony."},
  {id:"transistors", issuer:"Siemens", title:"Explore Next-Generation Transistor Technologies", date:"27 Jul – 31 Aug 2026", detail:"Program project on multi-gate FETs, quantum transport, tunneling and behavioral models for tunnel transistors."},
  {id:"mosfets", issuer:"Siemens", title:"MOSFETs: Physical Effects and Models", date:"Jan – Feb 2026", detail:"MOS capacitor physics, current–voltage characteristics, short-channel effects and device reliability."},
  {id:"nilesat", issuer:"Nilesat", title:"Satellite Communications and Digital Video Broadcasting Systems", date:"Summer internship · 120 hours", detail:"Satellite links, DVB, VSAT networks, radio frequency technologies and ground stations."},
  {id:"cisco", issuer:"Cisco Networking Academy", title:"Networking Essentials", date:"15 Sep 2024", detail:"Course completion in networking fundamentals and connectivity."},
  {id:"nti", issuer:"National Telecommunication Institute", title:"Network Essentials", date:"13 Aug – 7 Sep 2024 · 60 hours · 98%", detail:"Training in network infrastructure, IP addressing, subnetting and troubleshooting. The student ID is hidden for privacy."},
] as const;
