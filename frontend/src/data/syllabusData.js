export const syllabusData = [
  { 
    subject: "Engineering Mathematics", 
    weight: 13,
    topics: [
      "Linear algebra: vector space, basis, linear dependence/independence",
      "Linear algebra: matrix algebra, eigenvalues and eigenvectors, rank",
      "Linear algebra: solution of linear equations - existence and uniqueness",
      "Calculus: mean value theorems, theorems of integral calculus",
      "Calculus: definite and improper integrals, partial derivatives",
      "Calculus: maxima and minima, multiple integrals",
      "Calculus: line, surface and volume integrals, Taylor series",
      "Differential equations: linear DEs, Euler-Cauchy equation",
      "Differential equations: nonhomogeneous eqns, variation of parameters",
      "Differential equations: complementary function and particular integral",
      "Differential equations: partial DEs, variable separable method",
      "Differential equations: initial and boundary value problems",
      "Vector analysis: vector operations, gradient, divergence, curl",
      "Vector analysis: Gauss's, Green's and Stokes' theorems",
      "Complex analysis: analytic functions, Cauchy's integral theorem/formula",
      "Complex analysis: sequences, series, convergence tests",
      "Complex analysis: Taylor and Laurent series, residue theorem",
      "Probability and statistics: mean, median, mode, standard deviation",
      "Probability and statistics: combinatorial probability, distributions",
      "Probability and statistics: joint and conditional probability",
      "Correlation and regression analysis (GATE 2027 named addition)"
    ]
  },
  {
    subject: "Networks, Signals and Systems",
    weight: 16,
    topics: [
      "Circuit analysis: node and mesh analysis, superposition",
      "Circuit analysis: Thevenin's theorem, Norton's theorem, reciprocity",
      "Sinusoidal steady state: phasors, complex power, max power transfer",
      "Time/frequency domain analysis: RL, RC, RLC circuits",
      "Solution of network equations using Laplace transform",
      "Linear 2-port network parameters, wye-delta transformation",
      "LTI systems: definition and properties, causality, stability",
      "LTI systems: impulse response, convolution",
      "LTI systems: poles and zeroes, frequency response, group/phase delay",
      "Continuous-time signals: Fourier series and Fourier transform",
      "Continuous-time signals: Nyquist sampling theorem, reconstruction",
      "Discrete-time signals: DTFT, DFT, z-transform",
      "Discrete-time signals: FIR and IIR filter design"
    ]
  },
  {
    subject: "Electronic Devices",
    weight: 7,
    topics: [
      "Formation of energy bands in solids",
      "Energy bands in intrinsic and extrinsic semiconductors",
      "Equilibrium carrier concentration, direct/indirect bandgap",
      "Carrier transport: diffusion current, drift current",
      "Carrier transport: mobility and resistivity",
      "Generation and recombination of carriers, Poisson/continuity equations",
      "P-N junction, Zener diode",
      "BJT device physics",
      "MOS capacitor, MOSFET, scaling in MOSFETs",
      "LED, photo diode and solar cell"
    ]
  },
  {
    subject: "Analog Circuits",
    weight: 10,
    topics: [
      "Diode circuits: clipping, clamping and rectifiers",
      "BJT and MOSFET amplifiers: biasing, AC coupling",
      "BJT and MOSFET amplifiers: small signal analysis, frequency response",
      "Current mirrors and differential amplifiers",
      "Op-amp circuits: amplifiers, summers, differentiators, integrators",
      "Op-amp circuits: active filters, Schmitt trigger and oscillators",
      "Dominant-pole (Miller) compensation, phase margin"
    ]
  },
  {
    subject: "Digital Circuits",
    weight: 8,
    topics: [
      "Number representations: binary, integer and floating-point numbers",
      "Combinational circuits: Boolean algebra, minimization, K-map",
      "Logic gates and their static CMOS implementations",
      "Arithmetic circuits, code converters, multiplexers, decoders",
      "Sequential circuits: latches and flip-flops, counters, shift-registers",
      "Sequential circuits: finite state machines, propagation delay",
      "Sequential circuits: setup and hold time, critical path delay",
      "Data converters: sample and hold circuits, ADCs and DACs",
      "Semiconductor memories: ROM, SRAM, DRAM",
      "Computer organization: machine instructions and addressing modes",
      "Computer organization: ALU, data-path and control unit, pipelining"
    ]
  },
  {
    subject: "Control Systems",
    weight: 7,
    topics: [
      "Basic control system components, feedback principle",
      "Transfer function, block diagram representation, signal flow graph",
      "Transient and steady-state analysis of LTI systems",
      "Frequency response, Routh-Hurwitz and Nyquist stability criteria",
      "Bode and root-locus plots",
      "Compensators, PID controller",
      "State variable model and solution of state equation of LTI systems"
    ]
  },
  {
    subject: "Communications",
    weight: 8,
    topics: [
      "Random processes: autocorrelation and power spectral density",
      "Random processes: properties of white noise, filtering through LTI",
      "Analog communications: AM and angle modulation/demodulation",
      "Analog communications: spectra of AM and FM, superheterodyne receivers",
      "Information theory: entropy, source coding",
      "Information theory: mutual information and channel capacity theorem",
      "Digital communications: PCM, DPCM",
      "Digital communications: digital modulation (ASK, PSK, FSK, QAM)",
      "Digital communications: bandwidth, inter-symbol interference",
      "Digital communications: MAP, ML detection, matched filter receiver",
      "Digital communications: SNR and BER",
      "Fundamentals of error correction, Hamming codes, CRC"
    ]
  },
  {
    subject: "Electromagnetics",
    weight: 7,
    topics: [
      "Maxwell's equations: differential and integral forms, interpretation",
      "Boundary conditions, wave equation, Poynting vector",
      "Plane waves: reflection and refraction, polarization",
      "Plane waves: phase and group velocity, propagation through media, skin depth",
      "Transmission lines: equations, characteristic impedance",
      "Transmission lines: impedance matching/transformation, S-parameters, Smith chart",
      "Rectangular and circular waveguides",
      "Light propagation in optical fibers",
      "Dipole and monopole antennas, linear antenna arrays"
    ]
  },
  {
    subject: "General Aptitude",
    weight: 15,
    topics: [
      "Verbal: reading comprehension",
      "Verbal: English grammar (subject-verb agreement, tenses, articles, prepositions)",
      "Verbal: vocabulary, synonyms/antonyms, word usage in context",
      "Verbal: sentence completion and verbal analogies",
      "Verbal: instructions and critical reasoning",
      "Quantitative: arithmetic (percentages, ratios, profit-loss, simple/compound interest)",
      "Quantitative: time-speed-distance, time and work",
      "Quantitative: permutations, combinations, probability basics",
      "Quantitative: mensuration and basic geometry",
      "Quantitative: algebra (linear/quadratic equations, series)",
      "Quantitative: data interpretation (tables, bar/line/pie charts)",
      "Analytical: logical reasoning, syllogisms, statement-conclusion",
      "Analytical: number and letter series, coding-decoding",
      "Analytical: blood relations, direction sense, ordering/ranking",
      "Spatial: visual puzzles, pattern folding/unfolding, figure series"
    ]
  }
];

export const SYLLABUS_TOTAL_TOPICS = syllabusData.reduce(
  (total, subject) => total + subject.topics.length,
  0,
);
