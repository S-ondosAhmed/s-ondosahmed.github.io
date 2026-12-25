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
      "I compared a CMOS operational transconductance amplifier’s DC operating point and AC response with theoretical predictions.",
    objective:
      "Evaluate how an OTA converts a differential input voltage into an output current, and check the conditions under which it operates as intended.",
    role: "I designed the operational transconductance amplifier (OTA) in Cadence Virtuoso, established its bias conditions and simulated its small-signal response.",
    approach:
      "I separated the operating-point checks from the frequency response. Small-signal analysis depends on the bias conditions established at DC.",
    analysis:
      "I checked transistor saturation and the input common-mode range, then evaluated gain, gain-bandwidth product, phase margin and power consumption.",
    result:
      "I compared calculated and simulated performance, verified transistor saturation and checked the input common-mode range (ICMR). The comparison covered gain, bandwidth, stability and power consumption.",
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
      "I studied common-emitter stages for voltage gain and a common-emitter / common-collector combination for driving the load. A common collector buffers the signal while providing current gain.",
    analysis:
      "I calculated the gains and simulated the circuit in LTspice and Proteus. The power supply provided a regulated DC source for the amplifier.",
    result:
      "I compared the voltage and current gains in LTspice and Proteus with my calculations. The amplifier drove a speaker with stable amplification.",
    figure:
      "BJT amplification stage and speaker, with bias and supply details omitted",
  },
  {
    slug: "soda-controller",
    lesson:
      "Two coin sequences can reach the same credit in different numbers of clock cycles. Checking intermediate states helps catch errors that a final balance can hide.",
    related: ["exam-scheduling", "analog-ic"],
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
      "I used ModelSim and Quartus to verify the controller against different coin sequences. The testbench made it possible to inspect the order of state changes and outputs.",
    figure: "Transaction states from idle through payment to dispensing",
  },
  {
    slug: "radar",
    lesson:
      "Range and azimuth resolution come from different processing steps. Pulse compression separates echoes in delay, while coherent processing along the flight path resolves targets in azimuth.",
    related: ["solar", "audio-amplifier"],
    title: "Synthetic Aperture Radar Signal Processing",
    category: "Signal Processing",
    tools: "Fourier transform · Convolution · Matched filtering",
    summary:
      "I analyzed how matched filtering and Fourier transforms support SAR imaging, using Sentinel-1 as a case study.",
    objective:
      "Explain how synthetic aperture radar uses observations along a moving platform’s path to resolve features on the ground.",
    role: "I analyzed the signal-processing methods and presented their role in satellite imaging.",
    approach:
      "I connected two views of the received signal. Convolution describes filtering in time, while the Fourier transform reveals frequency content.",
    analysis:
      "I examined how convolving an echo with a time-reversed, complex-conjugated copy of the transmitted waveform produces a narrow peak at the matching delay.",
    result:
      "The presentation linked pulse compression and frequency analysis to Earth observation. Sentinel-1 illustrated the application of these methods to satellite imaging.",
    figure: "Radar satellite and illuminated ground swath",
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
      "I cleaned the performance records before comparing trends in energy output and panel efficiency.",
    analysis:
      "I examined associations between performance variables and panel efficiency and visualized the comparisons in MATLAB.",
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
    "Satellite Communication & Digital Video Broadcasting Internship",
    "During 120 hours of summer training, I studied satellite communications, digital video broadcasting, VSAT networks, RF technologies and ground station infrastructure.",
  ],
  [
    "NAID",
    "Biomedical Internship",
    "I worked with biosignals and medical imaging, explored assistive device development and collaborated on a fall detection system.",
  ],
];
export const credentials: [
  title: string,
  details: string,
  verificationUrl?: string,
][] = [
  [
    "Top Achiever Certificate",
    "Recognition for outstanding academic performance and consistent dedication to coursework.",
  ],
  [
    "Siemens · MOSFETs: Physical Effects and Models",
    "Device modeling, CMOS technology, nanoscale effects and MOSFET performance analysis.",
  ],
  [
    "Cisco · Networking Essentials",
    "Hands-on practice with protocols and network configuration through NTI training.",
  ],
  [
    "NTI · Networking Fundamentals",
    "National Telecommunications Institute training in infrastructure, IP addressing, subnetting and troubleshooting.",
  ],
  [
    "NAID · Biomedical Internship",
    "Certificate of completion for the biomedical track at NAID.",
  ],
  [
    "Nilesat · Satellite Communication & DVB Internship",
    "Certificate of completion for the 120-hour summer internship.",
  ],
];
