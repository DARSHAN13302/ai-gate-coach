import React, { useState, useEffect, useRef } from 'react';
import { recordMockTest } from '../utils/progressStore.mjs';

// Complete GATE EC Mock Test Data - ALL Subjects, ALL Years
const MOCK_QUESTIONS = {
  "Engineering Mathematics": [
    { q: "The eigenvalues of a triangular matrix are:", options: ["Diagonal entries", "Row sums", "Column sums", "Determinant"], answer: 0, marks: 1, hint: "For triangular matrices, what is special about the diagonal?", shortcut: "Just read the diagonal entries!" },
    { q: "Rank-nullity theorem: rank(A) + nullity(A) = ?", options: ["Rows", "Columns", "m", "n"], answer: 1, marks: 1, hint: "Think about the dimension theorem", shortcut: "nullity = n - rank" },
    { q: "The Cauchy-Riemann equations are:", options: ["du/dx = dv/dy, du/dy = -dv/dx", "du/dx = -dv/dy, du/dy = dv/dx", "du/dx = dv/dy, du/dy = dv/dx", "du/dx = -dv/dy, du/dy = -dv/dx"], answer: 0, marks: 2, hint: "What are the CR equations?", shortcut: "CR: u_x = v_y, u_y = -v_x" },
    { q: "The determinant of a 3x3 matrix with two identical rows is:", options: ["0", "1", "-1", "2"], answer: 0, marks: 1, hint: "What happens to determinant when rows are linearly dependent?", shortcut: "Identical rows → det = 0" },
    { q: "The inverse of a 2x2 matrix [[a,b],[c,d]] exists if:", options: ["ad-bc≠0", "ad-bc=0", "a+d≠0", "a+d=0"], answer: 0, marks: 1, hint: "What condition makes a matrix invertible?", shortcut: "det ≠ 0" },
    { q: "The Taylor series expansion of e^x around x=0 is:", options: ["1 + x + x²/2! + ...", "1 - x + x²/2! - ...", "x + x²/2 + ...", "1 + x²/2 + ..."], answer: 0, marks: 1, hint: "What is the series for exponential function?", shortcut: "e^x = Σ xⁿ/n!" },
    { q: "The Laplace transform of unit step function is:", options: ["1/s", "1/s²", "s", "1"], answer: 0, marks: 1, hint: "What is L{u(t)}?", shortcut: "L{u(t)} = 1/s" },
    { q: "The eigenvalues of a symmetric matrix are:", options: ["Always real", "Always complex", "Always imaginary", "Always zero"], answer: 0, marks: 1, hint: "What are the properties of symmetric matrix eigenvalues?", shortcut: "Symmetric → Real eigenvalues" },
    { q: "The gradient of a scalar function is:", options: ["Vector", "Scalar", "Matrix", "Tensor"], answer: 0, marks: 1, hint: "What type of quantity is gradient?", shortcut: "∇f = vector" },
    { q: "The residue theorem is used to evaluate:", options: ["Contour integrals", "Line integrals", "Surface integrals", "Volume integrals"], answer: 0, marks: 1, hint: "What type of integrals are solved using residues?", shortcut: "Residue → Contour integrals" }
  ],
  "Networks, Signals and Systems": [
    { q: "Ohm's law states: V = ?", options: ["I×R", "I/R", "R/I", "I+R"], answer: 0, marks: 1, hint: "What is Ohm's law?", shortcut: "V = I×R" },
    { q: "Resonant frequency of series RLC is:", options: ["1/(2π√LC)", "√LC", "2π√LC", "1/√LC"], answer: 0, marks: 1, hint: "What is the resonant frequency formula?", shortcut: "f₀ = 1/(2π√LC)" },
    { q: "Thevenin equivalent consists of:", options: ["Vth in series with Rth", "Ith in parallel with Rth", "Vth in parallel with Rth", "Ith in series with Rth"], answer: 0, marks: 2, hint: "What is Thevenin's theorem?", shortcut: "Vth in series with Rth" },
    { q: "Maximum power transfer occurs when:", options: ["RL = Rth", "RL = 2Rth", "RL = Rth/2", "RL = 0"], answer: 0, marks: 1, hint: "What is the max power transfer condition?", shortcut: "RL = Rth" },
    { q: "The Laplace transform of e^(-at)u(t) is:", options: ["1/(s+a)", "1/(s-a)", "s/(s+a)", "s/(s-a)"], answer: 0, marks: 1, hint: "What is L{e^(-at)u(t)}?", shortcut: "L{e^(-at)u(t)} = 1/(s+a)" },
    { q: "The Nyquist sampling rate requires:", options: ["fs ≥ 2×fmax", "fs ≥ fmax", "fs ≥ 4×fmax", "fs ≥ fmax/2"], answer: 0, marks: 2, hint: "What is the Nyquist criterion?", shortcut: "fs ≥ 2×fmax" },
    { q: "The convolution property states:", options: ["x(t)*h(t) ↔ X(s)H(s)", "x(t)h(t) ↔ X(s)*H(s)", "x(t)*h(t) ↔ X(s)+H(s)", "x(t)h(t) ↔ X(s)H(s)"], answer: 0, marks: 2, hint: "What is the convolution property?", shortcut: "Convolution → Multiplication in s-domain" },
    { q: "The Z-transform of unit step is:", options: ["z/(z-1)", "1/(z-1)", "z/(z+1)", "1/(z+1)"], answer: 0, marks: 1, hint: "What is Z{u[n]}?", shortcut: "Z{u[n]} = z/(z-1)" },
    { q: "The Fourier series represents:", options: ["Periodic signals", "Aperiodic signals", "Random signals", "Digital signals"], answer: 0, marks: 1, hint: "What type of signals have Fourier series?", shortcut: "Fourier series → Periodic signals" },
    { q: "The LTI system is causal if:", options: ["h(t)=0 for t<0", "h(t)=0 for t>0", "h(t)=0 for t=0", "h(t)≠0 for all t"], answer: 0, marks: 1, hint: "What is the condition for causality?", shortcut: "h(t) = 0 for t < 0" }
  ],
  "Electronic Devices": [
    { q: "BJT current relation: IC = ?", options: ["β×IB", "α×IE", "Both", "IE"], answer: 0, marks: 1, hint: "What is the BJT current relationship?", shortcut: "IC = β×IB" },
    { q: "MOSFET saturation current: ID = ?", options: ["½×k×(VGS-VTH)²", "k×(VGS-VTH)", "½×k×VDS²", "k×VDS"], answer: 0, marks: 2, hint: "What is MOSFET saturation current formula?", shortcut: "ID = ½×k×(VGS-VTH)²" },
    { q: "Depletion region forms due to:", options: ["Diffusion", "Drift", "Both", "Thermal"], answer: 0, marks: 1, hint: "What causes depletion region?", shortcut: "Diffusion of majority carriers" },
    { q: "The energy bandgap of silicon is:", options: ["1.12 eV", "0.67 eV", "1.43 eV", "0.5 eV"], answer: 0, marks: 1, hint: "What is Si bandgap?", shortcut: "Eg(Si) = 1.12 eV" },
    { q: "The diode current equation is:", options: ["I = Is(e^(V/nVT)-1)", "I = Is(e^(V/nVT)+1)", "I = Is(1-e^(V/nVT))", "I = Is(e^(V/nVT))"], answer: 0, marks: 2, hint: "What is the diode equation?", shortcut: "I = Is(e^(V/nVT)-1)" },
    { q: "The drift current is due to:", options: ["Electric field", "Concentration gradient", "Temperature", "Light"], answer: 0, marks: 1, hint: "What causes drift current?", shortcut: "Drift = electric field" },
    { q: "The diffusion current is due to:", options: ["Concentration gradient", "Electric field", "Temperature", "Light"], answer: 0, marks: 1, hint: "What causes diffusion current?", shortcut: "Diffusion = concentration gradient" },
    { q: "The MOSFET threshold voltage VTH is:", options: ["Minimum VGS for conduction", "Maximum VGS", "VDS value", "VGS value"], answer: 0, marks: 1, hint: "What is threshold voltage?", shortcut: "VTH = min VGS for ON" },
    { q: "The BJT has how many junctions?", options: ["2", "1", "3", "4"], answer: 0, marks: 1, hint: "How many pn junctions in BJT?", shortcut: "BJT has 2 junctions" },
    { q: "The intrinsic carrier concentration of Si is:", options: ["1.5×10¹⁰ cm⁻³", "1.0×10¹⁰ cm⁻³", "2.5×10¹⁰ cm⁻³", "0.5×10¹⁰ cm⁻³"], answer: 0, marks: 1, hint: "What is nᵢ for Si?", shortcut: "nᵢ(Si) = 1.5×10¹⁰ cm⁻³" }
  ],
  "Analog Circuits": [
    { q: "Ideal op-amp has:", options: ["Zin=∞, Zout=0", "Zin=0, Zout=∞", "Zin=∞, Zout=∞", "Zin=0, Zout=0"], answer: 0, marks: 1, hint: "What are ideal op-amp characteristics?", shortcut: "Zin=∞, Zout=0" },
    { q: "Inverting gain formula:", options: ["-Rf/Rin", "1+Rf/Rin", "Rf/Rin", "-Rin/Rf"], answer: 0, marks: 1, hint: "What is inverting gain?", shortcut: "Av = -Rf/Rin" },
    { q: "Non-inverting gain formula:", options: ["1+Rf/Rin", "-Rf/Rin", "Rf/Rin", "-Rin/Rf"], answer: 0, marks: 1, hint: "What is non-inverting gain?", shortcut: "Av = 1+Rf/Rin" },
    { q: "Negative feedback in op-amp:", options: ["Reduces gain, improves stability", "Increases gain, improves stability", "Reduces gain, reduces stability", "Increases gain, reduces stability"], answer: 0, marks: 2, hint: "What does negative feedback do?", shortcut: "Negative feedback = stable" },
    { q: "The slew rate of op-amp is:", options: ["Max rate of voltage change", "Max current output", "Max power output", "Max frequency"], answer: 0, marks: 1, hint: "What is slew rate?", shortcut: "SR = max dv/dt" },
    { q: "The Schmitt trigger is a:", options: ["Comparator with hysteresis", "Amplifier", "Filter", "Oscillator"], answer: 0, marks: 2, hint: "What is Schmitt trigger?", shortcut: "Schmitt = comparator with hysteresis" },
    { q: "The oscillator uses:", options: ["Positive feedback", "Negative feedback", "No feedback", "Neutral feedback"], answer: 0, marks: 1, hint: "What feedback is used in oscillator?", shortcut: "Oscillator = positive feedback" },
    { q: "The gain-bandwidth product is:", options: ["Constant for op-amp", "Varies with gain", "Zero for op-amp", "Infinite"], answer: 0, marks: 1, hint: "What is GBW?", shortcut: "GBW = constant" },
    { q: "The voltage follower has gain:", options: ["1", "0", "∞", "-1"], answer: 0, marks: 1, hint: "What is gain of voltage follower?", shortcut: "Voltage follower = gain 1" },
    { q: "The clipping circuit uses:", options: ["Diodes", "Transistors", "Op-amps", "Resistors"], answer: 0, marks: 1, hint: "What components in clipper?", shortcut: "Clipper = diodes" }
  ],
  "Digital Circuits": [
    { q: "de Morgan's theorem: (A+B)' = ?", options: ["A'·B'", "A'+B'", "A·B", "A+B"], answer: 0, marks: 1, hint: "What is de Morgan's first theorem?", shortcut: "(A+B)' = A'·B'" },
    { q: "n flip-flops can count up to:", options: ["2ⁿ", "n²", "2n", "n"], answer: 0, marks: 1, hint: "How many states with n flip-flops?", shortcut: "2ⁿ states" },
    { q: "K-map is used for:", options: ["Boolean expression minimization", "Timing analysis", "Power calculation", "Frequency analysis"], answer: 0, marks: 1, hint: "What is K-map used for?", shortcut: "K-map = minimize logic" },
    { q: "CMOS logic uses:", options: ["PMOS and NMOS", "Only PMOS", "Only NMOS", "BJT and MOSFET"], answer: 0, marks: 1, hint: "What transistors in CMOS?", shortcut: "CMOS = PMOS + NMOS" },
    { q: "The SRAM is:", options: ["Static RAM", "Dynamic RAM", "Synchronous RAM", "Serial RAM"], answer: 0, marks: 1, hint: "What is SRAM?", shortcut: "SRAM = Static RAM" },
    { q: "The ALU performs:", options: ["Arithmetic and logic operations", "Only arithmetic", "Only logic", "Only comparison"], answer: 0, marks: 1, hint: "What does ALU do?", shortcut: "ALU = arithmetic + logic" },
    { q: "The pipelining improves:", options: ["Throughput", "Latency", "Power", "Area"], answer: 0, marks: 1, hint: "What does pipelining improve?", shortcut: "Pipelining = increases throughput" },
    { q: "The FSM has:", options: ["States and transitions", "Only states", "Only transitions", "No states"], answer: 0, marks: 1, hint: "What does FSM consist of?", shortcut: "FSM = states + transitions" },
    { q: "The setup time is:", options: ["Time before clock edge", "Time after clock edge", "Clock period", "Propagation delay"], answer: 0, marks: 1, hint: "What is setup time?", shortcut: "Setup time = before clock" },
    { q: "The ADC converts:", options: ["Analog to digital", "Digital to analog", "Analog to analog", "Digital to digital"], answer: 0, marks: 1, hint: "What does ADC do?", shortcut: "ADC = analog to digital" }
  ],
  "Control Systems": [
    { q: "Routh-Hurwitz determines:", options: ["Stability", "Steady-state error", "Bandwidth", "Gain margin"], answer: 0, marks: 1, hint: "What does Routh-Hurwitz criterion determine?", shortcut: "Routh-Hurwitz = stability" },
    { q: "PID stands for:", options: ["Proportional-Integral-Derivative", "Proportional-Integral-Differential", "Proportional-Integral-Digital", "Proportional-Integral-Delay"], answer: 0, marks: 1, hint: "What is PID?", shortcut: "PID = Proportional-Integral-Derivative" },
    { q: "Type-0 system error for step input:", options: ["1/(1+Kp)", "1/Kp", "0", "∞"], answer: 0, marks: 1, hint: "What is Type-0 steady state error?", shortcut: "ess = 1/(1+Kp)" },
    { q: "The root locus shows:", options: ["Pole movement with gain", "Zero movement with gain", "Pole-zero map", "Frequency response"], answer: 0, marks: 2, hint: "What does root locus show?", shortcut: "Root locus = pole movement" },
    { q: "The Bode plot shows:", options: ["Frequency response", "Time response", "Root locus", "State variables"], answer: 0, marks: 1, hint: "What does Bode plot show?", shortcut: "Bode = frequency response" },
    { q: "The transfer function is:", options: ["Output/Input in s-domain", "Input/Output in s-domain", "Output/Input in t-domain", "Input/Output in t-domain"], answer: 0, marks: 1, hint: "What is transfer function?", shortcut: "TF = Output/Input" },
    { q: "The feedback improves:", options: ["Stability and bandwidth", "Gain only", "Phase only", "Power"], answer: 0, marks: 1, hint: "What does feedback improve?", shortcut: "Feedback = stability + bandwidth" },
    { q: "The gain margin is:", options: ["1/|G(jω)H(jω)| at phase crossover", "|G(jω)H(jω)| at phase crossover", "Phase at gain crossover", "Gain at phase crossover"], answer: 0, marks: 1, hint: "What is gain margin?", shortcut: "GM = 1/|GH| at phase crossover" },
    { q: "The lead compensator provides:", options: ["Phase lead", "Phase lag", "Both", "No phase change"], answer: 0, marks: 1, hint: "What does lead compensator provide?", shortcut: "Lead = phase lead" },
    { q: "The state variable representation is:", options: ["In time domain", "In frequency domain", "In both", "In neither"], answer: 0, marks: 1, hint: "What is state variable representation?", shortcut: "State = time domain" }
  ],
  "Communications": [
    { q: "AM bandwidth is:", options: ["2×fm", "fm", "4×fm", "fm/2"], answer: 0, marks: 1, hint: "What is AM bandwidth?", shortcut: "BW = 2×fm" },
    { q: "Shannon capacity: C = ?", options: ["B×log₂(1+S/N)", "B×log₁₀(1+S/N)", "2B×log₂(1+S/N)", "B×ln(1+S/N)"], answer: 0, marks: 2, hint: "What is Shannon capacity formula?", shortcut: "C = B×log₂(1+S/N)" },
    { q: "FM bandwidth by Carson's rule:", options: ["2(Δf+fm)", "2Δf", "2fm", "Δf+fm"], answer: 0, marks: 1, hint: "What is Carson's rule?", shortcut: "BW = 2(Δf+fm)" },
    { q: "PCM bit rate is:", options: ["fs×n", "fs/n", "n/fs", "2×fs×n"], answer: 0, marks: 1, hint: "What is PCM bit rate?", shortcut: "R = fs×n" },
    { q: "ASK bandwidth is:", options: ["2×Rb", "Rb", "4×Rb", "Rb/2"], answer: 0, marks: 1, hint: "What is ASK bandwidth?", shortcut: "BW = 2×Rb" },
    { q: "PSK bandwidth is:", options: ["Rb", "2×Rb", "4×Rb", "Rb/2"], answer: 0, marks: 1, hint: "What is PSK bandwidth?", shortcut: "BW = Rb" },
    { q: "The entropy is maximum when:", options: ["All outcomes equally likely", "One outcome certain", "Two outcomes likely", "No outcomes"], answer: 0, marks: 1, hint: "When is entropy maximum?", shortcut: "Max entropy = equal probabilities" },
    { q: "The source coding reduces:", options: ["Redundancy", "Information", "Entropy", "Bandwidth"], answer: 0, marks: 1, hint: "What does source coding reduce?", shortcut: "Source coding = reduces redundancy" },
    { q: "The SNR in dB is:", options: ["10log₁₀(S/N)", "20log₁₀(S/N)", "10ln(S/N)", "20ln(S/N)"], answer: 0, marks: 1, hint: "What is SNR in dB?", shortcut: "SNR(dB) = 10log₁₀(S/N)" },
    { q: "The matched filter maximizes:", options: ["SNR", "Bandwidth", "Power", "Amplitude"], answer: 0, marks: 2, hint: "What does matched filter maximize?", shortcut: "Matched filter = maximizes SNR" }
  ],
  "Electromagnetics": [
    { q: "Free space impedance is:", options: ["377Ω", "50Ω", "75Ω", "120πΩ"], answer: 0, marks: 1, hint: "What is η₀ in free space?", shortcut: "η₀ = 377Ω" },
    { q: "Skin depth formula:", options: ["√(2/(ωμσ))", "√(ωμσ)", "2/(ωμσ)", "ωμσ"], answer: 0, marks: 1, hint: "What is skin depth?", shortcut: "δ = √(2/(ωμσ))" },
    { q: "Reflection coefficient formula:", options: ["(ZL-Z0)/(ZL+Z0)", "(ZL+Z0)/(ZL-Z0)", "(Z0-ZL)/(Z0+ZL)", "(Z0+ZL)/(Z0-ZL)"], answer: 0, marks: 1, hint: "What is reflection coefficient?", shortcut: "Γ = (ZL-Z0)/(ZL+Z0)" },
    { q: "Maxwell's equation: ∇×E = ?", options: ["-∂B/∂t", "∂B/∂t", "J", "ρ/ε₀"], answer: 0, marks: 2, hint: "What is Faraday's law?", shortcut: "∇×E = -∂B/∂t" },
    { q: "The wave equation is:", options: ["∇²E = μ×ε×∂²E/∂t²", "∇²E = μ×∂²E/∂t²", "∇²E = ε×∂²E/∂t²", "∇²E = ∂²E/∂t²"], answer: 0, marks: 2, hint: "What is wave equation?", shortcut: "∇²E = με∂²E/∂t²" },
    { q: "The speed of light is:", options: ["1/√(μ₀ε₀)", "√(μ₀ε₀)", "1/(μ₀ε₀)", "μ₀ε₀"], answer: 0, marks: 1, hint: "What is c?", shortcut: "c = 1/√(μ₀ε₀)" },
    { q: "The transmission line impedance is:", options: ["Z₀ = √(L/C)", "Z₀ = √(C/L)", "Z₀ = L/C", "Z₀ = C/L"], answer: 0, marks: 1, hint: "What is characteristic impedance?", shortcut: "Z₀ = √(L/C)" },
    { q: "The Smith chart center represents:", options: ["Matched load", "Open circuit", "Short circuit", "Infinite impedance"], answer: 0, marks: 1, hint: "What is center of Smith chart?", shortcut: "Center = matched load" },
    { q: "The waveguide cutoff frequency is:", options: ["fc = c/2×√((m/a)²+(n/b)²)", "fc = c×√((m/a)²+(n/b)²)", "fc = c/(2×√((m/a)²+(n/b)²))", "fc = c×√((m/a)²+(n/b)²)"], answer: 0, marks: 2, hint: "What is waveguide cutoff?", shortcut: "fc = c/2×√((m/a)²+(n/b)²)" },
    { q: "The Poynting vector represents:", options: ["Power flow", "Energy density", "Field intensity", "Charge density"], answer: 0, marks: 1, hint: "What does Poynting vector represent?", shortcut: "Poynting = power flow" }
  ],
  "General Aptitude": [
    { q: "12.5% = ?", options: ["1/8", "1/4", "1/6", "1/16"], answer: 0, marks: 1, hint: "What is 12.5% as fraction?", shortcut: "12.5% = 1/8" },
    { q: "Simple interest formula:", options: ["P×R×T/100", "P×R×T", "P×R/100", "P×T/100"], answer: 0, marks: 1, hint: "What is SI formula?", shortcut: "SI = P×R×T/100" },
    { q: "16.67% = ?", options: ["1/6", "1/8", "1/4", "1/16"], answer: 0, marks: 1, hint: "What is 16.67% as fraction?", shortcut: "16.67% = 1/6" },
    { q: "Compound interest formula:", options: ["A = P(1+r/n)^(nt)", "A = P(1+r×t)", "A = P(1+r/n)", "A = P(1+r×t/n)"], answer: 0, marks: 1, hint: "What is CI formula?", shortcut: "A = P(1+r/n)^(nt)" },
    { q: "6.25% = ?", options: ["1/16", "1/8", "1/6", "1/4"], answer: 0, marks: 1, hint: "What is 6.25% as fraction?", shortcut: "6.25% = 1/16" },
    { q: "Profit percentage formula:", options: ["(Profit/CP)×100", "(Profit/SP)×100", "(CP/Profit)×100", "(SP/Profit)×100"], answer: 0, marks: 1, hint: "What is profit percentage?", shortcut: "Profit% = (Profit/CP)×100" },
    { q: "37.5% = ?", options: ["3/8", "1/8", "1/4", "1/16"], answer: 0, marks: 1, hint: "What is 37.5% as fraction?", shortcut: "37.5% = 3/8" },
    { q: "Speed formula:", options: ["Distance/Time", "Distance×Time", "Time/Distance", "1/(Distance×Time)"], answer: 0, marks: 1, hint: "What is speed formula?", shortcut: "Speed = Distance/Time" },
    { q: "The average formula:", options: ["Sum/Count", "Count/Sum", "Sum×Count", "1/(Sum/Count)"], answer: 0, marks: 1, hint: "What is average?", shortcut: "Average = Sum/Count" },
    { q: "Permutation formula:", options: ["n!/(n-r)!", "n!/(r!(n-r)!)", "r!/(n-r)!", "n!/(r!)"], answer: 0, marks: 1, hint: "What is permutation?", shortcut: "P(n,r) = n!/(n-r)!" }
  ]
};

const MockTest = () => {
  const [setup, setSetup] = useState({ numQ: 10, minutes: 15 });
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showHint, setShowHint] = useState({});
  const [flagged, setFlagged] = useState({});
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [progressSaveWarning, setProgressSaveWarning] = useState(false);
  const submissionStarted = useRef(false);

  useEffect(() => {
    let timer;
    if (started && !submitted && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && started && !submitted) {
      submitTest();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, started, submitted]);

  const startTest = () => {
    let allQuestions = [];
    const subjects = subjectFilter === 'All' 
      ? Object.keys(MOCK_QUESTIONS)
      : [subjectFilter];

    subjects.forEach(subject => {
      MOCK_QUESTIONS[subject].forEach(q => {
        allQuestions.push({ ...q, subject });
      });
    });

    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, setup.numQ);
    setQuestions(selected);
    setAnswers({});
    setCurrent(0);
    setSubmitted(false);
    setScore(null);
    setProgressSaveWarning(false);
    submissionStarted.current = false;
    setTimeLeft(setup.minutes * 60);
    setShowHint({});
    setFlagged({});
    setStarted(true);
  };

  const selectAnswer = (idx) => {
    if (submitted) return;
    setAnswers({ ...answers, [current]: idx });
  };

  const toggleFlag = () => {
    setFlagged({ ...flagged, [current]: !flagged[current] });
  };

  const toggleHint = () => {
    setShowHint({ ...showHint, [current]: !showHint[current] });
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const prevQuestion = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const goToQuestion = (index) => {
    setCurrent(index);
  };

  const submitTest = () => {
    if (submitted || submissionStarted.current) return;
    submissionStarted.current = true;
    let correct = 0, wrong = 0, unattempted = 0;
    const subjectStats = {};
    
    questions.forEach((q, i) => {
      if (!subjectStats[q.subject]) {
        subjectStats[q.subject] = { correct: 0, total: 0 };
      }
      subjectStats[q.subject].total += 1;
      
      if (answers[i] === undefined) { 
        unattempted++; 
        return; 
      }
      if (answers[i] === q.answer) {
        correct++;
        subjectStats[q.subject].correct += 1;
      } else {
        wrong++;
      }
    });
    
    const totalMarks = questions.reduce(
      (sum, question) => sum + (Number.isFinite(question.marks) ? question.marks : 1),
      0,
    );
    const marksScored = Math.max(0, questions.reduce((sum, question, index) => {
      if (answers[index] === undefined) return sum;
      const marks = Number.isFinite(question.marks) ? question.marks : 1;
      return sum + (answers[index] === question.answer ? marks : -(marks / 3));
    }, 0));
    const saved = recordMockTest(marksScored, totalMarks, subjectStats);
    setProgressSaveWarning(!saved.saved);
    setScore({ 
      correct, 
      wrong, 
      unattempted, 
      totalMarks, 
      marksScored,
      subjectStats,
      totalQuestions: questions.length
    });
    setSubmitted(true);
  };

  if (!started) {
    return (
      <div style={{ padding: 40, maxWidth: 700, margin: '0 auto' }}>
        <h2 style={{ color: '#E7F2EC', marginBottom: 8 }}>⏱️ GATE EC Mock Test</h2>
        <p style={{ color: '#94A3B8', marginBottom: 24 }}>
          ALL Subjects • ALL Topics • GATE 2016-2026 Pattern
        </p>

        <div style={{ background: '#101E19', border: '1px solid #1F3830', borderRadius: 10, padding: 24 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ color: '#7FA898', fontSize: 12, marginBottom: 6 }}>📚 Subject Filter</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['All', ...Object.keys(MOCK_QUESTIONS)].map(s => (
                <button
                  key={s}
                  onClick={() => setSubjectFilter(s)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: 4,
                    border: subjectFilter === s ? '2px solid #6FE8A8' : '1px solid #1F3830',
                    background: subjectFilter === s ? 'rgba(111,232,168,0.12)' : 'transparent',
                    color: subjectFilter === s ? '#6FE8A8' : '#94A3B8',
                    cursor: 'pointer',
                    fontSize: 11
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ color: '#7FA898', fontSize: 12, marginBottom: 6 }}>📝 Number of Questions</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[5, 10, 15, 20, 25, 30].map(n => (
                <button
                  key={n}
                  onClick={() => setSetup({ ...setup, numQ: n })}
                  style={{
                    padding: '6px 16px',
                    borderRadius: 6,
                    border: setup.numQ === n ? '2px solid #6FE8A8' : '1px solid #1F3830',
                    background: setup.numQ === n ? 'rgba(111,232,168,0.12)' : 'transparent',
                    color: setup.numQ === n ? '#6FE8A8' : '#94A3B8',
                    cursor: 'pointer',
                    fontSize: 13
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ color: '#7FA898', fontSize: 12, marginBottom: 6 }}>⏱️ Time Limit (minutes)</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[10, 15, 20, 30, 45, 60].map(m => (
                <button
                  key={m}
                  onClick={() => setSetup({ ...setup, minutes: m })}
                  style={{
                    padding: '6px 16px',
                    borderRadius: 6,
                    border: setup.minutes === m ? '2px solid #6FE8A8' : '1px solid #1F3830',
                    background: setup.minutes === m ? 'rgba(111,232,168,0.12)' : 'transparent',
                    color: setup.minutes === m ? '#6FE8A8' : '#94A3B8',
                    cursor: 'pointer',
                    fontSize: 13
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div style={{ 
            padding: 12, 
            background: 'rgba(255,180,84,0.08)', 
            borderRadius: 6, 
            marginBottom: 16,
            border: '1px solid rgba(255,180,84,0.2)'
          }}>
            <div style={{ color: '#FFB454', fontSize: 12 }}>
              ⚠️ Negative marking: -1/3 per wrong answer • Questions from ALL subjects
            </div>
            <div style={{ color: '#7FA898', fontSize: 11, marginTop: 4 }}>
              📊 {subjectFilter === 'All' ? 'All subjects' : subjectFilter} • {setup.numQ} questions • {setup.minutes} minutes
            </div>
          </div>

          <button
            onClick={startTest}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #6FE8A8, #6FB8FF)',
              color: '#0B1512',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: 18,
              fontWeight: 700
            }}
          >
            🚀 Start Mock Test
          </button>
        </div>
      </div>
    );
  }

  if (submitted && score) {
    const pct = Math.round((score.marksScored / score.totalMarks) * 100);
    
    return (
      <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ color: '#E7F2EC', marginBottom: 16 }}>📊 Mock Test Results</h2>
        <div role={progressSaveWarning ? 'alert' : 'note'} style={{ marginBottom: 16, padding: '10px 14px', borderRadius: 8, border: progressSaveWarning ? '1px solid #765338' : '1px solid #2C4A3C', background: progressSaveWarning ? '#241D18' : '#101E19', color: progressSaveWarning ? '#F4C18B' : '#A9C7B9', fontSize: 13 }}>
          {progressSaveWarning
            ? 'This result could not be saved by your browser. Keep this page open or export your result before leaving.'
            : 'This mock-test result is saved in this browser only and is not synced to an account or across devices.'}
        </div>

        <div style={{ 
          background: '#101E19', 
          border: '1px solid #1F3830', 
          borderRadius: 10, 
          padding: 24,
          marginBottom: 24
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, color: pct >= 70 ? '#6FE8A8' : '#FFB454', fontWeight: 700 }}>
                {score.marksScored.toFixed(1)}
              </div>
              <div style={{ color: '#7FA898', fontSize: 12 }}>Marks Scored</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, color: '#6FE8A8', fontWeight: 700 }}>{score.correct}</div>
              <div style={{ color: '#7FA898', fontSize: 12 }}>Correct</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, color: '#FF6B6B', fontWeight: 700 }}>{score.wrong}</div>
              <div style={{ color: '#7FA898', fontSize: 12 }}>Wrong</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, color: '#FFB454', fontWeight: 700 }}>{score.unattempted}</div>
              <div style={{ color: '#7FA898', fontSize: 12 }}>Skipped</div>
            </div>
          </div>
          <div style={{ 
            marginTop: 16, 
            padding: 12, 
            background: '#0B1512', 
            borderRadius: 6,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap'
          }}>
            <span style={{ color: '#94A3B8', fontSize: 13 }}>Total Questions: {score.totalQuestions}</span>
            <span style={{ color: '#94A3B8', fontSize: 13 }}>Total Marks: {score.totalMarks}</span>
            <span style={{ color: '#94A3B8', fontSize: 13 }}>Percentage: {pct}%</span>
          </div>
        </div>

        {/* Subject-wise breakdown */}
        <h3 style={{ color: '#E7F2EC', marginBottom: 12 }}>📚 Subject-wise Performance</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginBottom: 24 }}>
          {Object.entries(score.subjectStats).map(([subject, stats]) => {
            const subPct = Math.round((stats.correct / stats.total) * 100);
            return (
              <div key={subject} style={{ background: '#101E19', border: '1px solid #1F3830', borderRadius: 8, padding: 12 }}>
                <div style={{ color: '#C9DDD3', fontSize: 13, fontWeight: 600 }}>{subject}</div>
                <div style={{ color: '#94A3B8', fontSize: 11 }}>{stats.correct}/{stats.total}</div>
                <div style={{ height: 4, background: '#1F3830', borderRadius: 2, marginTop: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${subPct}%`, height: '100%', background: subPct >= 60 ? '#6FE8A8' : '#FFB454' }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <button
            onClick={() => setStarted(false)}
            style={{
              padding: '10px 24px',
              background: '#6FE8A8',
              color: '#0B1512',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            🔄 Take Another Test
          </button>
          <button
            onClick={() => window.print()}
            style={{
              padding: '10px 24px',
              background: 'transparent',
              border: '1px solid #2C4A3C',
              color: '#94A3B8',
              borderRadius: 6,
              cursor: 'pointer'
            }}
          >
            🖨️ Print Results
          </button>
        </div>

        <h3 style={{ color: '#E7F2EC', marginBottom: 12 }}>📝 Question Review</h3>
        {questions.map((q, i) => (
          <div key={i} style={{
            background: answers[i] === q.answer ? 'rgba(111,232,168,0.05)' : 'rgba(255,107,107,0.05)',
            border: answers[i] === q.answer ? '1px solid rgba(111,232,168,0.2)' : '1px solid rgba(255,107,107,0.2)',
            borderRadius: 8,
            padding: 16,
            marginBottom: 8
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#7FA898' }}>
              <span>Q{i+1}: {q.subject}</span>
              <span style={{ 
                color: answers[i] === undefined ? '#FFB454' : 
                       answers[i] === q.answer ? '#6FE8A8' : '#FF6B6B'
              }}>
                {answers[i] === undefined ? '⚠️ Skipped' : 
                 answers[i] === q.answer ? '✅ Correct' : '❌ Wrong'}
              </span>
            </div>
            <div style={{ color: '#E7F2EC', fontSize: 14, marginTop: 4 }}>{q.q}</div>
            <div style={{ color: '#94A3B8', fontSize: 12, marginTop: 4 }}>
              ✅ Correct: {q.options[q.answer]}
              {answers[i] !== undefined && answers[i] !== q.answer && (
                <span style={{ color: '#FF6B6B', marginLeft: 8 }}>
                  ❌ Your: {q.options[answers[i]]}
                </span>
              )}
            </div>
            {q.hint && (
              <div style={{ color: '#FFB454', fontSize: 11, marginTop: 4 }}>
                💡 Hint: {q.hint}
              </div>
            )}
            {q.shortcut && (
              <div style={{ color: '#7EE787', fontSize: 11, marginTop: 2 }}>
                ⚡ Shortcut: {q.shortcut}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  const q = questions[current];
  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ 
        background: '#101E19', 
        border: '1px solid #1F3830', 
        borderRadius: 10, 
        padding: 16,
        marginBottom: 16,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 10
      }}>
        <div>
          <div style={{ color: '#E7F2EC', fontSize: 16, fontWeight: 600 }}>
            ⏱️ Mock Test • {q.subject}
          </div>
          <div style={{ color: '#7FA898', fontSize: 12 }}>
            Question {current + 1} of {questions.length}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ 
            color: timeLeft < 60 ? '#FF6B6B' : '#FFB454',
            fontSize: 20,
            fontWeight: 700,
            fontFamily: 'monospace'
          }}>
            ⏱️ {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </div>
          <button
            onClick={toggleFlag}
            style={{
              padding: '6px 12px',
              borderRadius: 4,
              border: '1px solid #2C4A3C',
              background: flagged[current] ? 'rgba(255,180,84,0.2)' : 'transparent',
              color: flagged[current] ? '#FFB454' : '#94A3B8',
              cursor: 'pointer',
              fontSize: 12
            }}
          >
            {flagged[current] ? '⭐ Flagged' : '🚩 Flag'}
          </button>
          <button
            onClick={toggleHint}
            style={{
              padding: '6px 12px',
              borderRadius: 4,
              border: '1px solid #2C4A3C',
              background: 'transparent',
              color: '#FFB454',
              cursor: 'pointer',
              fontSize: 12
            }}
          >
            💡 Hint
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ width: '100%', height: 6, background: '#1F3830', borderRadius: 3, marginBottom: 16 }}>
        <div style={{ width: `${progress}%`, height: '100%', background: '#6FE8A8', borderRadius: 3 }} />
      </div>

      {/* Question */}
      <div style={{ 
        background: '#101E19', 
        border: '1px solid #1F3830', 
        borderRadius: 10, 
        padding: 24,
        marginBottom: 16,
        minHeight: 200
      }}>
        <div style={{ 
          color: '#E7F2EC', 
          fontSize: 17, 
          lineHeight: 1.8,
          marginBottom: 20
        }}>
          {q.q}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => selectAnswer(i)}
              style={{
                textAlign: 'left',
                padding: '12px 16px',
                borderRadius: 8,
                border: answers[current] === i ? '2px solid #6FE8A8' : '1px solid #1F3830',
                background: answers[current] === i ? 'rgba(111,232,168,0.08)' : 'transparent',
                color: '#C9DDD3',
                cursor: 'pointer',
                fontSize: 15,
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (!answers[current]) {
                  e.currentTarget.style.borderColor = '#2C4A3C';
                  e.currentTarget.style.background = 'rgba(111,232,168,0.03)';
                }
              }}
              onMouseLeave={(e) => {
                if (!answers[current]) {
                  e.currentTarget.style.borderColor = '#1F3830';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {String.fromCharCode(65 + i)}. {opt}
            </button>
          ))}
        </div>

        {showHint[current] && q.hint && (
          <div style={{
            marginTop: 16,
            padding: 12,
            background: '#0B1512',
            borderRadius: 6,
            color: '#FFB454',
            fontSize: 13,
            borderLeft: '3px solid #FFB454'
          }}>
            💡 {q.hint}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <button
          onClick={prevQuestion}
          disabled={current === 0}
          style={{
            padding: '10px 20px',
            borderRadius: 6,
            border: '1px solid #1F3830',
            background: 'transparent',
            color: current === 0 ? '#3A4A5A' : '#94A3B8',
            cursor: current === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          ← Previous
        </button>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => goToQuestion(i)}
              style={{
                width: 32,
                height: 32,
                borderRadius: 4,
                border: current === i ? '2px solid #6FE8A8' : '1px solid #1F3830',
                background: answers[i] !== undefined ? 'rgba(111,232,168,0.15)' : 'transparent',
                color: current === i ? '#6FE8A8' : '#94A3B8',
                cursor: 'pointer',
                fontSize: 11,
                fontWeight: current === i ? 700 : 400
              }}
            >
              {i + 1}
              {flagged[i] && <span style={{ color: '#FFB454', fontSize: 8 }}>⭐</span>}
            </button>
          ))}
        </div>

        {current === questions.length - 1 ? (
          <button
            onClick={submitTest}
            style={{
              padding: '10px 24px',
              borderRadius: 6,
              border: 'none',
              background: 'linear-gradient(135deg, #6FE8A8, #6FB8FF)',
              color: '#0B1512',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 14
            }}
          >
            📤 Submit Test
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            style={{
              padding: '10px 20px',
              borderRadius: 6,
              border: '1px solid #6FE8A8',
              background: 'transparent',
              color: '#6FE8A8',
              cursor: 'pointer'
            }}
          >
            Next →
          </button>
        )}
      </div>

      {/* Question Status */}
      <div style={{ 
        marginTop: 16, 
        padding: 10, 
        background: '#0B1512', 
        borderRadius: 6,
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        fontSize: 12,
        color: '#7FA898'
      }}>
        <span>Answered: {Object.keys(answers).length}</span>
        <span>Flagged: {Object.values(flagged).filter(Boolean).length}</span>
        <span>Remaining: {questions.length - Object.keys(answers).length}</span>
      </div>
    </div>
  );
};

export default MockTest;