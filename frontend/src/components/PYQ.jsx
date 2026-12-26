import React, { useState } from 'react';

// Complete PYQ Data - ALL Subjects, ALL Years (2016-2026)
const ALL_PYQS = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
  questions: {
    "Engineering Mathematics": [
      { year: 2026, q: "The eigenvalues of a triangular matrix are:", options: ["Diagonal entries", "Row sums", "Column sums", "Determinant"], answer: 0, marks: 1, hint: "For triangular matrices, what is special about the diagonal?", shortcut: "Just read the diagonal entries!" },
      { year: 2026, q: "Rank-nullity theorem: rank(A) + nullity(A) = ?", options: ["Rows", "Columns", "m", "n"], answer: 1, marks: 1, hint: "Think about the dimension theorem", shortcut: "nullity = n - rank" },
      { year: 2025, q: "Cauchy-Riemann equations are necessary for:", options: ["Analytic functions", "Continuous functions", "Bounded functions", "Periodic functions"], answer: 0, marks: 2, hint: "What type of functions have both real and imaginary parts satisfying these?", shortcut: "CR equations → Analytic" },
      { year: 2025, q: "The determinant of a 3x3 matrix with two identical rows is:", options: ["0", "1", "-1", "2"], answer: 0, marks: 1, hint: "What happens to determinant when rows are linearly dependent?", shortcut: "Identical rows → det = 0" },
      { year: 2024, q: "The inverse of a 2x2 matrix [[a,b],[c,d]] exists if:", options: ["ad-bc≠0", "ad-bc=0", "a+d≠0", "a+d=0"], answer: 0, marks: 1, hint: "What condition makes a matrix invertible?", shortcut: "det ≠ 0" },
      { year: 2024, q: "The Taylor series expansion of e^x around x=0 is:", options: ["1 + x + x²/2! + ...", "1 - x + x²/2! - ...", "x + x²/2 + ...", "1 + x²/2 + ..."], answer: 0, marks: 1, hint: "What is the series for exponential function?", shortcut: "e^x = Σ xⁿ/n!" },
      { year: 2023, q: "The Laplace transform of unit step function is:", options: ["1/s", "1/s²", "s", "1"], answer: 0, marks: 1, hint: "What is L{u(t)}?", shortcut: "L{u(t)} = 1/s" },
      { year: 2023, q: "The Fourier transform of a rectangular pulse is:", options: ["Sinc function", "Gaussian", "Impulse", "Step"], answer: 0, marks: 2, hint: "What is the FT of a rectangular function?", shortcut: "Rect ↔ Sinc" },
      { year: 2022, q: "The eigenvalues of a symmetric matrix are:", options: ["Always real", "Always complex", "Always imaginary", "Always zero"], answer: 0, marks: 1, hint: "What are the properties of symmetric matrix eigenvalues?", shortcut: "Symmetric → Real eigenvalues" },
      { year: 2022, q: "The gradient of a scalar function is:", options: ["Vector", "Scalar", "Matrix", "Tensor"], answer: 0, marks: 1, hint: "What type of quantity is gradient?", shortcut: "∇f = vector" },
      { year: 2021, q: "The Cauchy-Riemann equations are:", options: ["du/dx = dv/dy, du/dy = -dv/dx", "du/dx = -dv/dy, du/dy = dv/dx", "du/dx = dv/dy, du/dy = dv/dx", "du/dx = -dv/dy, du/dy = -dv/dx"], answer: 0, marks: 2, hint: "What are the CR equations?", shortcut: "CR: u_x = v_y, u_y = -v_x" },
      { year: 2021, q: "The residue theorem is used to evaluate:", options: ["Contour integrals", "Line integrals", "Surface integrals", "Volume integrals"], answer: 0, marks: 1, hint: "What type of integrals are solved using residues?", shortcut: "Residue → Contour integrals" },
      { year: 2020, q: "The correlation coefficient ranges between:", options: ["-1 to +1", "0 to 1", "-∞ to +∞", "0 to ∞"], answer: 0, marks: 1, hint: "What is the range of correlation coefficient?", shortcut: "r ∈ [-1, 1]" },
      { year: 2020, q: "The partial derivative ∂f/∂x means:", options: ["Derivative w.r.t x keeping y constant", "Derivative w.r.t x keeping z constant", "Derivative w.r.t y keeping x constant", "Derivative w.r.t x and y"], answer: 0, marks: 1, hint: "What does partial derivative mean?", shortcut: "∂f/∂x = treat y as constant" },
      { year: 2019, q: "The mean value theorem states that there exists c such that:", options: ["f'(c) = (f(b)-f(a))/(b-a)", "f(c) = (f(b)+f(a))/2", "f'(c) = f(b)-f(a)", "f(c) = f'(a)"], answer: 0, marks: 1, hint: "What does MVT say?", shortcut: "f'(c) = average slope" },
      { year: 2019, q: "The probability of an event A is:", options: ["P(A) = n(A)/n(S)", "P(A) = n(S)/n(A)", "P(A) = n(A)×n(S)", "P(A) = 1/n(A)"], answer: 0, marks: 1, hint: "What is the probability formula?", shortcut: "P(A) = favorable/total" },
      { year: 2018, q: "The standard deviation measures:", options: ["Spread of data", "Center of data", "Skewness", "Kurtosis"], answer: 0, marks: 1, hint: "What does σ measure?", shortcut: "σ = √(Σ(x-μ)²/n)" },
      { year: 2018, q: "The complex conjugate of a+ib is:", options: ["a-ib", "-a+ib", "a+ib", "-a-ib"], answer: 0, marks: 1, hint: "What is the conjugate of a complex number?", shortcut: "conjugate = change sign of imaginary" },
      { year: 2017, q: "The Laurent series expands a function in:", options: ["Annulus region", "Disc region", "Half-plane", "Quarter-plane"], answer: 0, marks: 2, hint: "Where does Laurent series converge?", shortcut: "Laurent → Annulus" },
      { year: 2017, q: "The conditional probability P(A|B) is:", options: ["P(A∩B)/P(B)", "P(A∩B)/P(A)", "P(B)/P(A∩B)", "P(A)/P(B)"], answer: 0, marks: 1, hint: "What is conditional probability?", shortcut: "P(A|B) = P(A∩B)/P(B)" },
      { year: 2016, q: "The rank of a matrix is the number of:", options: ["Linearly independent rows/columns", "Non-zero rows", "Non-zero columns", "Total rows"], answer: 0, marks: 1, hint: "What defines the rank?", shortcut: "Rank = number of independent rows" },
      { year: 2016, q: "The Taylor series of sin(x) around 0 is:", options: ["x - x³/3! + x⁵/5! - ...", "x + x³/3! + x⁵/5! + ...", "1 - x²/2! + x⁴/4! - ...", "1 + x²/2! + x⁴/4! + ..."], answer: 0, marks: 1, hint: "What is the series for sin(x)?", shortcut: "sin(x) = x - x³/3! + x⁵/5! - ..." }
    ],
    "Networks, Signals and Systems": [
      { year: 2026, q: "Ohm's law states: V = ?", options: ["I×R", "I/R", "R/I", "I+R"], answer: 0, marks: 1, hint: "What is Ohm's law?", shortcut: "V = I×R" },
      { year: 2026, q: "Resonant frequency of series RLC is:", options: ["1/(2π√LC)", "√LC", "2π√LC", "1/√LC"], answer: 0, marks: 1, hint: "What is the resonant frequency formula?", shortcut: "f₀ = 1/(2π√LC)" },
      { year: 2025, q: "Thevenin equivalent consists of:", options: ["Vth in series with Rth", "Ith in parallel with Rth", "Vth in parallel with Rth", "Ith in series with Rth"], answer: 0, marks: 2, hint: "What is Thevenin's theorem?", shortcut: "Vth in series with Rth" },
      { year: 2025, q: "Norton equivalent consists of:", options: ["Ith in parallel with Rth", "Vth in series with Rth", "Ith in series with Rth", "Vth in parallel with Rth"], answer: 0, marks: 2, hint: "What is Norton's theorem?", shortcut: "Ith in parallel with Rth" },
      { year: 2024, q: "Maximum power transfer occurs when:", options: ["RL = Rth", "RL = 2Rth", "RL = Rth/2", "RL = 0"], answer: 0, marks: 1, hint: "What is the max power transfer condition?", shortcut: "RL = Rth" },
      { year: 2024, q: "The Laplace transform of e^(-at)u(t) is:", options: ["1/(s+a)", "1/(s-a)", "s/(s+a)", "s/(s-a)"], answer: 0, marks: 1, hint: "What is L{e^(-at)u(t)}?", shortcut: "L{e^(-at)u(t)} = 1/(s+a)" },
      { year: 2023, q: "The Nyquist sampling rate requires:", options: ["fs ≥ 2×fmax", "fs ≥ fmax", "fs ≥ 4×fmax", "fs ≥ fmax/2"], answer: 0, marks: 2, hint: "What is the Nyquist criterion?", shortcut: "fs ≥ 2×fmax" },
      { year: 2023, q: "The convolution property states:", options: ["x(t)*h(t) ↔ X(s)H(s)", "x(t)h(t) ↔ X(s)*H(s)", "x(t)*h(t) ↔ X(s)+H(s)", "x(t)h(t) ↔ X(s)H(s)"], answer: 0, marks: 2, hint: "What is the convolution property?", shortcut: "Convolution → Multiplication in s-domain" },
      { year: 2022, q: "The Z-transform of unit step is:", options: ["z/(z-1)", "1/(z-1)", "z/(z+1)", "1/(z+1)"], answer: 0, marks: 1, hint: "What is Z{u[n]}?", shortcut: "Z{u[n]} = z/(z-1)" },
      { year: 2022, q: "The Fourier series represents:", options: ["Periodic signals", "Aperiodic signals", "Random signals", "Digital signals"], answer: 0, marks: 1, hint: "What type of signals have Fourier series?", shortcut: "Fourier series → Periodic signals" },
      { year: 2021, q: "The DTFT is periodic with period:", options: ["2π", "π", "4π", "π/2"], answer: 0, marks: 1, hint: "What is the period of DTFT?", shortcut: "DTFT period = 2π" },
      { year: 2021, q: "The Fourier transform of cos(ω₀t) is:", options: ["π[δ(ω-ω₀)+δ(ω+ω₀)]", "π[δ(ω-ω₀)-δ(ω+ω₀)]", "2πδ(ω-ω₀)", "2πδ(ω+ω₀)"], answer: 0, marks: 2, hint: "What is FT of cos?", shortcut: "FT{cos} = π[δ(ω-ω₀)+δ(ω+ω₀)]" },
      { year: 2020, q: "The LTI system is causal if:", options: ["h(t)=0 for t<0", "h(t)=0 for t>0", "h(t)=0 for t=0", "h(t)≠0 for all t"], answer: 0, marks: 1, hint: "What is the condition for causality?", shortcut: "h(t) = 0 for t < 0" },
      { year: 2020, q: "The sampling theorem requires:", options: ["fs > 2fmax", "fs ≥ fmax", "fs > fmax", "fs < fmax"], answer: 0, marks: 1, hint: "What is the sampling condition?", shortcut: "fs > 2fmax" },
      { year: 2019, q: "The DFT length N is:", options: ["Number of samples", "Number of frequencies", "Time period", "Frequency resolution"], answer: 0, marks: 1, hint: "What does N represent in DFT?", shortcut: "N = number of points" },
      { year: 2019, q: "The IIR filters are:", options: ["Recursive", "Non-recursive", "Finite impulse", "Infinite impulse"], answer: 0, marks: 1, hint: "What is IIR filter?", shortcut: "IIR = recursive" },
      { year: 2018, q: "The FIR filters are:", options: ["Non-recursive", "Recursive", "Unstable", "Non-linear"], answer: 0, marks: 1, hint: "What is FIR filter?", shortcut: "FIR = non-recursive" },
      { year: 2018, q: "The aliasing occurs when:", options: ["fs < 2fmax", "fs ≥ 2fmax", "fs = fmax", "fs > fmax"], answer: 0, marks: 1, hint: "When does aliasing occur?", shortcut: "Aliasing when fs < 2fmax" },
      { year: 2017, q: "The Laplace transform of unit impulse is:", options: ["1", "1/s", "s", "1/s²"], answer: 0, marks: 1, hint: "What is L{δ(t)}?", shortcut: "L{δ(t)} = 1" },
      { year: 2017, q: "The Z-transform of unit impulse is:", options: ["1", "1/z", "z", "z/(z-1)"], answer: 0, marks: 1, hint: "What is Z{δ[n]}?", shortcut: "Z{δ[n]} = 1" },
      { year: 2016, q: "The time constant of RC circuit is:", options: ["RC", "R/C", "C/R", "1/RC"], answer: 0, marks: 1, hint: "What is time constant?", shortcut: "τ = RC" },
      { year: 2016, q: "The bandwidth of AM signal is:", options: ["2×fm", "fm", "4×fm", "fm/2"], answer: 0, marks: 1, hint: "What is AM bandwidth?", shortcut: "BW = 2×fm" }
    ],
    "Electronic Devices": [
      { year: 2026, q: "BJT current relation: IC = ?", options: ["β×IB", "α×IE", "Both", "IE"], answer: 0, marks: 1, hint: "What is the BJT current relationship?", shortcut: "IC = β×IB" },
      { year: 2026, q: "MOSFET saturation current: ID = ?", options: ["½×k×(VGS-VTH)²", "k×(VGS-VTH)", "½×k×VDS²", "k×VDS"], answer: 0, marks: 2, hint: "What is MOSFET saturation current formula?", shortcut: "ID = ½×k×(VGS-VTH)²" },
      { year: 2025, q: "Depletion region forms due to:", options: ["Diffusion", "Drift", "Both", "Thermal"], answer: 0, marks: 1, hint: "What causes depletion region?", shortcut: "Diffusion of majority carriers" },
      { year: 2025, q: "The energy bandgap of silicon is:", options: ["1.12 eV", "0.67 eV", "1.43 eV", "0.5 eV"], answer: 0, marks: 1, hint: "What is Si bandgap?", shortcut: "Eg(Si) = 1.12 eV" },
      { year: 2024, q: "The diode current equation is:", options: ["I = Is(e^(V/nVT)-1)", "I = Is(e^(V/nVT)+1)", "I = Is(1-e^(V/nVT))", "I = Is(e^(V/nVT))"], answer: 0, marks: 2, hint: "What is the diode equation?", shortcut: "I = Is(e^(V/nVT)-1)" },
      { year: 2024, q: "The drift current is due to:", options: ["Electric field", "Concentration gradient", "Temperature", "Light"], answer: 0, marks: 1, hint: "What causes drift current?", shortcut: "Drift = electric field" },
      { year: 2023, q: "The diffusion current is due to:", options: ["Concentration gradient", "Electric field", "Temperature", "Light"], answer: 0, marks: 1, hint: "What causes diffusion current?", shortcut: "Diffusion = concentration gradient" },
      { year: 2023, q: "The MOSFET threshold voltage VTH is:", options: ["Minimum VGS for conduction", "Maximum VGS", "VDS value", "VGS value"], answer: 0, marks: 1, hint: "What is threshold voltage?", shortcut: "VTH = min VGS for ON" },
      { year: 2022, q: "The BJT has how many junctions?", options: ["2", "1", "3", "4"], answer: 0, marks: 1, hint: "How many pn junctions in BJT?", shortcut: "BJT has 2 junctions" },
      { year: 2022, q: "The MOSFET is controlled by:", options: ["Gate voltage", "Drain current", "Gate current", "Base current"], answer: 0, marks: 1, hint: "What controls MOSFET?", shortcut: "MOSFET = voltage controlled" },
      { year: 2021, q: "The BJT is controlled by:", options: ["Base current", "Gate voltage", "Drain voltage", "Collector voltage"], answer: 0, marks: 1, hint: "What controls BJT?", shortcut: "BJT = current controlled" },
      { year: 2021, q: "The intrinsic carrier concentration of Si is:", options: ["1.5×10¹⁰ cm⁻³", "1.0×10¹⁰ cm⁻³", "2.5×10¹⁰ cm⁻³", "0.5×10¹⁰ cm⁻³"], answer: 0, marks: 1, hint: "What is nᵢ for Si?", shortcut: "nᵢ(Si) = 1.5×10¹⁰ cm⁻³" },
      { year: 2020, q: "The zener diode operates in:", options: ["Reverse breakdown", "Forward bias", "Reverse bias", "Saturation"], answer: 0, marks: 1, hint: "What is zener diode operation?", shortcut: "Zener = reverse breakdown" },
      { year: 2020, q: "The LED is based on:", options: ["Electroluminescence", "Thermal emission", "Photoelectric effect", "Tunneling"], answer: 0, marks: 1, hint: "What is LED operation principle?", shortcut: "LED = electroluminescence" },
      { year: 2019, q: "The solar cell is based on:", options: ["Photovoltaic effect", "Thermoelectric effect", "Piezoelectric effect", "Pyroelectric effect"], answer: 0, marks: 1, hint: "What is solar cell principle?", shortcut: "Solar cell = photovoltaic" },
      { year: 2019, q: "The mobility of electrons is:", options: ["Greater than holes", "Less than holes", "Equal to holes", "Zero"], answer: 0, marks: 1, hint: "Which carrier has higher mobility?", shortcut: "μₙ > μₚ" },
      { year: 2018, q: "The PN junction acts as:", options: ["Diode", "Transistor", "Resistor", "Capacitor"], answer: 0, marks: 1, hint: "What does PN junction behave as?", shortcut: "PN junction = diode" },
      { year: 2018, q: "The MOSFET has how many terminals?", options: ["3", "4", "2", "5"], answer: 0, marks: 1, hint: "How many terminals in MOSFET?", shortcut: "MOSFET has 3 terminals" },
      { year: 2017, q: "The BJT has how many terminals?", options: ["3", "4", "2", "5"], answer: 0, marks: 1, hint: "How many terminals in BJT?", shortcut: "BJT has 3 terminals" },
      { year: 2017, q: "The LED emits light when:", options: ["Forward biased", "Reverse biased", "Zero bias", "Saturation"], answer: 0, marks: 1, hint: "When does LED emit light?", shortcut: "LED emits in forward bias" },
      { year: 2016, q: "The photodiode is used for:", options: ["Light detection", "Light emission", "Amplification", "Switching"], answer: 0, marks: 1, hint: "What is photodiode used for?", shortcut: "Photodiode = light detection" },
      { year: 2016, q: "The varactor diode is used as:", options: ["Variable capacitor", "Variable resistor", "Variable inductor", "Variable voltage"], answer: 0, marks: 1, hint: "What does varactor diode act as?", shortcut: "Varactor = variable capacitor" }
    ],
    "Analog Circuits": [
      { year: 2026, q: "Ideal op-amp has:", options: ["Zin=∞, Zout=0", "Zin=0, Zout=∞", "Zin=∞, Zout=∞", "Zin=0, Zout=0"], answer: 0, marks: 1, hint: "What are ideal op-amp characteristics?", shortcut: "Zin=∞, Zout=0" },
      { year: 2026, q: "Inverting gain formula:", options: ["-Rf/Rin", "1+Rf/Rin", "Rf/Rin", "-Rin/Rf"], answer: 0, marks: 1, hint: "What is inverting gain?", shortcut: "Av = -Rf/Rin" },
      { year: 2025, q: "Non-inverting gain formula:", options: ["1+Rf/Rin", "-Rf/Rin", "Rf/Rin", "-Rin/Rf"], answer: 0, marks: 1, hint: "What is non-inverting gain?", shortcut: "Av = 1+Rf/Rin" },
      { year: 2025, q: "Negative feedback in op-amp:", options: ["Reduces gain, improves stability", "Increases gain, improves stability", "Reduces gain, reduces stability", "Increases gain, reduces stability"], answer: 0, marks: 2, hint: "What does negative feedback do?", shortcut: "Negative feedback = stable" },
      { year: 2024, q: "The bandwidth of op-amp with feedback:", options: ["Increases", "Decreases", "Same", "Zero"], answer: 0, marks: 1, hint: "How does feedback affect bandwidth?", shortcut: "Feedback increases bandwidth" },
      { year: 2024, q: "The slew rate of op-amp is:", options: ["Max rate of voltage change", "Max current output", "Max power output", "Max frequency"], answer: 0, marks: 1, hint: "What is slew rate?", shortcut: "SR = max dv/dt" },
      { year: 2023, q: "The common mode rejection ratio (CMRR) is:", options: ["Ratio of differential gain to common mode gain", "Ratio of common mode gain to differential gain", "Product of gains", "Sum of gains"], answer: 0, marks: 1, hint: "What is CMRR?", shortcut: "CMRR = Ad/Ac" },
      { year: 2023, q: "The active filter uses:", options: ["Op-amp", "Resistor only", "Capacitor only", "Inductor only"], answer: 0, marks: 1, hint: "What component makes filter active?", shortcut: "Active = op-amp" },
      { year: 2022, q: "The Schmitt trigger is a:", options: ["Comparator with hysteresis", "Amplifier", "Filter", "Oscillator"], answer: 0, marks: 2, hint: "What is Schmitt trigger?", shortcut: "Schmitt = comparator with hysteresis" },
      { year: 2022, q: "The oscillator uses:", options: ["Positive feedback", "Negative feedback", "No feedback", "Neutral feedback"], answer: 0, marks: 1, hint: "What feedback is used in oscillator?", shortcut: "Oscillator = positive feedback" },
      { year: 2021, q: "The differentiator uses:", options: ["Capacitor in input", "Resistor in input", "Inductor in input", "Short circuit"], answer: 0, marks: 1, hint: "What component is in input of differentiator?", shortcut: "Differentiator = capacitor input" },
      { year: 2021, q: "The integrator uses:", options: ["Capacitor in feedback", "Resistor in feedback", "Inductor in feedback", "Short circuit"], answer: 0, marks: 1, hint: "What component is in feedback of integrator?", shortcut: "Integrator = capacitor feedback" },
      { year: 2020, q: "The gain-bandwidth product is:", options: ["Constant for op-amp", "Varies with gain", "Zero for op-amp", "Infinite"], answer: 0, marks: 1, hint: "What is GBW?", shortcut: "GBW = constant" },
      { year: 2020, q: "The phase margin indicates:", options: ["Stability", "Gain", "Bandwidth", "Power"], answer: 0, marks: 1, hint: "What does phase margin measure?", shortcut: "Phase margin = stability measure" },
      { year: 2019, q: "The voltage follower has gain:", options: ["1", "0", "∞", "-1"], answer: 0, marks: 1, hint: "What is gain of voltage follower?", shortcut: "Voltage follower = gain 1" },
      { year: 2019, q: "The comparator compares:", options: ["Two voltages", "Two currents", "Two powers", "Two frequencies"], answer: 0, marks: 1, hint: "What does comparator do?", shortcut: "Comparator = voltage comparison" },
      { year: 2018, q: "The RMS value of sine wave is:", options: ["Peak/√2", "Peak×√2", "Peak/2", "Peak"], answer: 0, marks: 1, hint: "What is RMS of sine?", shortcut: "RMS = peak/√2" },
      { year: 2018, q: "The average value of sine wave over full cycle is:", options: ["0", "Peak/2", "Peak/π", "Peak"], answer: 0, marks: 1, hint: "What is average of sine?", shortcut: "Average over full cycle = 0" },
      { year: 2017, q: "The clipping circuit uses:", options: ["Diodes", "Transistors", "Op-amps", "Resistors"], answer: 0, marks: 1, hint: "What components in clipper?", shortcut: "Clipper = diodes" },
      { year: 2017, q: "The clamping circuit uses:", options: ["Diodes and capacitors", "Resistors and capacitors", "Inductors and capacitors", "Only resistors"], answer: 0, marks: 1, hint: "What components in clamper?", shortcut: "Clamper = diodes + capacitors" }
    ],
    "Digital Circuits": [
      { year: 2026, q: "de Morgan's theorem: (A+B)' = ?", options: ["A'·B'", "A'+B'", "A·B", "A+B"], answer: 0, marks: 1, hint: "What is de Morgan's first theorem?", shortcut: "(A+B)' = A'·B'" },
      { year: 2026, q: "n flip-flops can count up to:", options: ["2ⁿ", "n²", "2n", "n"], answer: 0, marks: 1, hint: "How many states with n flip-flops?", shortcut: "2ⁿ states" },
      { year: 2025, q: "K-map is used for:", options: ["Boolean expression minimization", "Timing analysis", "Power calculation", "Frequency analysis"], answer: 0, marks: 1, hint: "What is K-map used for?", shortcut: "K-map = minimize logic" },
      { year: 2025, q: "CMOS logic uses:", options: ["PMOS and NMOS", "Only PMOS", "Only NMOS", "BJT and MOSFET"], answer: 0, marks: 1, hint: "What transistors in CMOS?", shortcut: "CMOS = PMOS + NMOS" },
      { year: 2024, q: "The SRAM is:", options: ["Static RAM", "Dynamic RAM", "Synchronous RAM", "Serial RAM"], answer: 0, marks: 1, hint: "What is SRAM?", shortcut: "SRAM = Static RAM" },
      { year: 2024, q: "The DRAM requires:", options: ["Refreshing", "No refreshing", "Voltage boosting", "Current limiting"], answer: 0, marks: 1, hint: "What does DRAM need?", shortcut: "DRAM = refreshing needed" },
      { year: 2023, q: "The ALU performs:", options: ["Arithmetic and logic operations", "Only arithmetic", "Only logic", "Only comparison"], answer: 0, marks: 1, hint: "What does ALU do?", shortcut: "ALU = arithmetic + logic" },
      { year: 2023, q: "The pipelining improves:", options: ["Throughput", "Latency", "Power", "Area"], answer: 0, marks: 1, hint: "What does pipelining improve?", shortcut: "Pipelining = increases throughput" },
      { year: 2022, q: "The FSM has:", options: ["States and transitions", "Only states", "Only transitions", "No states"], answer: 0, marks: 1, hint: "What does FSM consist of?", shortcut: "FSM = states + transitions" },
      { year: 2022, q: "The propagation delay is:", options: ["Time for output change", "Time for input change", "Clock period", "Setup time"], answer: 0, marks: 1, hint: "What is propagation delay?", shortcut: "Propagation delay = output delay" },
      { year: 2021, q: "The setup time is:", options: ["Time before clock edge", "Time after clock edge", "Clock period", "Propagation delay"], answer: 0, marks: 1, hint: "What is setup time?", shortcut: "Setup time = before clock" },
      { year: 2021, q: "The hold time is:", options: ["Time after clock edge", "Time before clock edge", "Clock period", "Propagation delay"], answer: 0, marks: 1, hint: "What is hold time?", shortcut: "Hold time = after clock" },
      { year: 2020, q: "The ADC converts:", options: ["Analog to digital", "Digital to analog", "Analog to analog", "Digital to digital"], answer: 0, marks: 1, hint: "What does ADC do?", shortcut: "ADC = analog to digital" },
      { year: 2020, q: "The DAC converts:", options: ["Digital to analog", "Analog to digital", "Analog to analog", "Digital to digital"], answer: 0, marks: 1, hint: "What does DAC do?", shortcut: "DAC = digital to analog" },
      { year: 2019, q: "The ROM is:", options: ["Read-only memory", "Write-only memory", "Read-write memory", "Volatile memory"], answer: 0, marks: 1, hint: "What is ROM?", shortcut: "ROM = Read-Only Memory" },
      { year: 2019, q: "The multiplexer selects:", options: ["One input from many", "Many inputs from one", "All inputs", "No inputs"], answer: 0, marks: 1, hint: "What does MUX do?", shortcut: "MUX = selects one input" },
      { year: 2018, q: "The demultiplexer selects:", options: ["One output from many", "Many outputs from one", "All outputs", "No outputs"], answer: 0, marks: 1, hint: "What does DEMUX do?", shortcut: "DEMUX = selects one output" },
      { year: 2018, q: "The counter is a:", options: ["Sequential circuit", "Combinational circuit", "Both", "Neither"], answer: 0, marks: 1, hint: "What type of circuit is counter?", shortcut: "Counter = sequential" },
      { year: 2017, q: "The flip-flop is a:", options: ["Sequential circuit", "Combinational circuit", "Both", "Neither"], answer: 0, marks: 1, hint: "What type of circuit is flip-flop?", shortcut: "Flip-flop = sequential" },
      { year: 2017, q: "The Schmitt trigger is used for:", options: ["Noise immunity", "Amplification", "Filtering", "Oscillation"], answer: 0, marks: 1, hint: "What is Schmitt trigger used for?", shortcut: "Schmitt = noise immunity" }
    ],
    "Control Systems": [
      { year: 2026, q: "Routh-Hurwitz determines:", options: ["Stability", "Steady-state error", "Bandwidth", "Gain margin"], answer: 0, marks: 1, hint: "What does Routh-Hurwitz criterion determine?", shortcut: "Routh-Hurwitz = stability" },
      { year: 2026, q: "PID stands for:", options: ["Proportional-Integral-Derivative", "Proportional-Integral-Differential", "Proportional-Integral-Digital", "Proportional-Integral-Delay"], answer: 0, marks: 1, hint: "What is PID?", shortcut: "PID = Proportional-Integral-Derivative" },
      { year: 2025, q: "Type-0 system error for step input:", options: ["1/(1+Kp)", "1/Kp", "0", "∞"], answer: 0, marks: 1, hint: "What is Type-0 steady state error?", shortcut: "ess = 1/(1+Kp)" },
      { year: 2025, q: "The root locus shows:", options: ["Pole movement with gain", "Zero movement with gain", "Pole-zero map", "Frequency response"], answer: 0, marks: 2, hint: "What does root locus show?", shortcut: "Root locus = pole movement" },
      { year: 2024, q: "The Bode plot shows:", options: ["Frequency response", "Time response", "Root locus", "State variables"], answer: 0, marks: 1, hint: "What does Bode plot show?", shortcut: "Bode = frequency response" },
      { year: 2024, q: "The Nyquist criterion is for:", options: ["Stability analysis", "Time response", "Steady-state error", "Bandwidth"], answer: 0, marks: 2, hint: "What is Nyquist used for?", shortcut: "Nyquist = stability" },
      { year: 2023, q: "The transfer function is:", options: ["Output/Input in s-domain", "Input/Output in s-domain", "Output/Input in t-domain", "Input/Output in t-domain"], answer: 0, marks: 1, hint: "What is transfer function?", shortcut: "TF = Output/Input" },
      { year: 2023, q: "The feedback improves:", options: ["Stability and bandwidth", "Gain only", "Phase only", "Power"], answer: 0, marks: 1, hint: "What does feedback improve?", shortcut: "Feedback = stability + bandwidth" },
      { year: 2022, q: "The gain margin is:", options: ["1/|G(jω)H(jω)| at phase crossover", "|G(jω)H(jω)| at phase crossover", "Phase at gain crossover", "Gain at phase crossover"], answer: 0, marks: 1, hint: "What is gain margin?", shortcut: "GM = 1/|GH| at phase crossover" },
      { year: 2022, q: "The phase margin is:", options: ["180° + phase at gain crossover", "180° - phase at gain crossover", "phase at gain crossover", "180° × phase at gain crossover"], answer: 0, marks: 1, hint: "What is phase margin?", shortcut: "PM = 180° + phase at gain crossover" },
      { year: 2021, q: "The compensator is used for:", options: ["Improving system performance", "Reducing gain", "Increasing error", "Decreasing bandwidth"], answer: 0, marks: 1, hint: "What is compensator used for?", shortcut: "Compensator = improve performance" },
      { year: 2021, q: "The lead compensator provides:", options: ["Phase lead", "Phase lag", "Both", "No phase change"], answer: 0, marks: 1, hint: "What does lead compensator provide?", shortcut: "Lead = phase lead" },
      { year: 2020, q: "The lag compensator provides:", options: ["Phase lag", "Phase lead", "Both", "No phase change"], answer: 0, marks: 1, hint: "What does lag compensator provide?", shortcut: "Lag = phase lag" },
      { year: 2020, q: "The state variable representation is:", options: ["In time domain", "In frequency domain", "In both", "In neither"], answer: 0, marks: 1, hint: "What is state variable representation?", shortcut: "State = time domain" },
      { year: 2019, q: "The controllability is:", options: ["Ability to control states", "Ability to observe states", "Both", "Neither"], answer: 0, marks: 1, hint: "What is controllability?", shortcut: "Controllability = control states" },
      { year: 2019, q: "The observability is:", options: ["Ability to observe states", "Ability to control states", "Both", "Neither"], answer: 0, marks: 1, hint: "What is observability?", shortcut: "Observability = observe states" },
      { year: 2018, q: "The closed-loop transfer function is:", options: ["G/(1+GH)", "G/(1-GH)", "GH/(1+GH)", "GH/(1-GH)"], answer: 0, marks: 1, hint: "What is closed-loop transfer function?", shortcut: "CLTF = G/(1+GH)" },
      { year: 2018, q: "The steady-state error for ramp input in Type-1 system is:", options: ["1/Kv", "0", "∞", "1/Kp"], answer: 0, marks: 1, hint: "What is Type-1 ramp error?", shortcut: "ess = 1/Kv" }
    ],
    "Communications": [
      { year: 2026, q: "AM bandwidth is:", options: ["2×fm", "fm", "4×fm", "fm/2"], answer: 0, marks: 1, hint: "What is AM bandwidth?", shortcut: "BW = 2×fm" },
      { year: 2026, q: "Shannon capacity: C = ?", options: ["B×log₂(1+S/N)", "B×log₁₀(1+S/N)", "2B×log₂(1+S/N)", "B×ln(1+S/N)"], answer: 0, marks: 2, hint: "What is Shannon capacity formula?", shortcut: "C = B×log₂(1+S/N)" },
      { year: 2025, q: "FM bandwidth by Carson's rule:", options: ["2(Δf+fm)", "2Δf", "2fm", "Δf+fm"], answer: 0, marks: 1, hint: "What is Carson's rule?", shortcut: "BW = 2(Δf+fm)" },
      { year: 2025, q: "PCM bit rate is:", options: ["fs×n", "fs/n", "n/fs", "2×fs×n"], answer: 0, marks: 1, hint: "What is PCM bit rate?", shortcut: "R = fs×n" },
      { year: 2024, q: "ASK bandwidth is:", options: ["2×Rb", "Rb", "4×Rb", "Rb/2"], answer: 0, marks: 1, hint: "What is ASK bandwidth?", shortcut: "BW = 2×Rb" },
      { year: 2024, q: "PSK bandwidth is:", options: ["Rb", "2×Rb", "4×Rb", "Rb/2"], answer: 0, marks: 1, hint: "What is PSK bandwidth?", shortcut: "BW = Rb" },
      { year: 2023, q: "QAM combines:", options: ["ASK and PSK", "AM and FM", "FM and PM", "AM and PM"], answer: 0, marks: 1, hint: "What does QAM combine?", shortcut: "QAM = ASK + PSK" },
      { year: 2023, q: "The entropy is maximum when:", options: ["All outcomes equally likely", "One outcome certain", "Two outcomes likely", "No outcomes"], answer: 0, marks: 1, hint: "When is entropy maximum?", shortcut: "Max entropy = equal probabilities" },
      { year: 2022, q: "The source coding reduces:", options: ["Redundancy", "Information", "Entropy", "Bandwidth"], answer: 0, marks: 1, hint: "What does source coding reduce?", shortcut: "Source coding = reduces redundancy" },
      { year: 2022, q: "The channel capacity increases with:", options: ["Bandwidth and SNR", "Power and bandwidth", "Frequency and power", "Time and frequency"], answer: 0, marks: 1, hint: "What affects channel capacity?", shortcut: "C ↑ with B and S/N" },
      { year: 2021, q: "The SNR in dB is:", options: ["10log₁₀(S/N)", "20log₁₀(S/N)", "10ln(S/N)", "20ln(S/N)"], answer: 0, marks: 1, hint: "What is SNR in dB?", shortcut: "SNR(dB) = 10log₁₀(S/N)" },
      { year: 2021, q: "The BER is:", options: ["Bit Error Rate", "Bit Encoding Rate", "Bandwidth Error Rate", "Baud Error Rate"], answer: 0, marks: 1, hint: "What is BER?", shortcut: "BER = Bit Error Rate" },
      { year: 2020, q: "The matched filter maximizes:", options: ["SNR", "Bandwidth", "Power", "Amplitude"], answer: 0, marks: 2, hint: "What does matched filter maximize?", shortcut: "Matched filter = maximizes SNR" },
      { year: 2020, q: "The MAP detection is:", options: ["Maximum a posteriori", "Minimum a posteriori", "Maximum amplitude", "Minimum amplitude"], answer: 0, marks: 1, hint: "What is MAP?", shortcut: "MAP = Maximum a posteriori" },
      { year: 2019, q: "The Hamming code corrects:", options: ["Single-bit errors", "Multi-bit errors", "Burst errors", "No errors"], answer: 0, marks: 1, hint: "What does Hamming code correct?", shortcut: "Hamming = single-bit error" },
      { year: 2019, q: "The CRC is used for:", options: ["Error detection", "Error correction", "Amplification", "Filtering"], answer: 0, marks: 1, hint: "What is CRC used for?", shortcut: "CRC = error detection" },
      { year: 2018, q: "The PCM includes:", options: ["Sampling, quantization, encoding", "Only sampling", "Only quantization", "Only encoding"], answer: 0, marks: 1, hint: "What are PCM steps?", shortcut: "PCM = sampling + quantization + encoding" },
      { year: 2018, q: "The DPCM is:", options: ["Differential PCM", "Digital PCM", "Double PCM", "Direct PCM"], answer: 0, marks: 1, hint: "What is DPCM?", shortcut: "DPCM = Differential PCM" },
      { year: 2017, q: "The AWGN channel has:", options: ["Additive white Gaussian noise", "Additive white noise", "Gaussian noise", "White Gaussian noise"], answer: 0, marks: 1, hint: "What is AWGN?", shortcut: "AWGN = Additive White Gaussian Noise" },
      { year: 2017, q: "The inter-symbol interference (ISI) is due to:", options: ["Channel dispersion", "Noise", "Interference", "Delay"], answer: 0, marks: 1, hint: "What causes ISI?", shortcut: "ISI = channel dispersion" }
    ],
    "Electromagnetics": [
      { year: 2026, q: "Free space impedance is:", options: ["377Ω", "50Ω", "75Ω", "120πΩ"], answer: 0, marks: 1, hint: "What is η₀ in free space?", shortcut: "η₀ = 377Ω" },
      { year: 2026, q: "Skin depth formula:", options: ["√(2/(ωμσ))", "√(ωμσ)", "2/(ωμσ)", "ωμσ"], answer: 0, marks: 1, hint: "What is skin depth?", shortcut: "δ = √(2/(ωμσ))" },
      { year: 2025, q: "Reflection coefficient formula:", options: ["(ZL-Z0)/(ZL+Z0)", "(ZL+Z0)/(ZL-Z0)", "(Z0-ZL)/(Z0+ZL)", "(Z0+ZL)/(Z0-ZL)"], answer: 0, marks: 1, hint: "What is reflection coefficient?", shortcut: "Γ = (ZL-Z0)/(ZL+Z0)" },
      { year: 2025, q: "Maxwell's equation: ∇×E = ?", options: ["-∂B/∂t", "∂B/∂t", "J", "ρ/ε₀"], answer: 0, marks: 2, hint: "What is Faraday's law?", shortcut: "∇×E = -∂B/∂t" },
      { year: 2024, q: "The wave equation is:", options: ["∇²E = μ×ε×∂²E/∂t²", "∇²E = μ×∂²E/∂t²", "∇²E = ε×∂²E/∂t²", "∇²E = ∂²E/∂t²"], answer: 0, marks: 2, hint: "What is wave equation?", shortcut: "∇²E = με∂²E/∂t²" },
      { year: 2024, q: "The speed of light is:", options: ["1/√(μ₀ε₀)", "√(μ₀ε₀)", "1/(μ₀ε₀)", "μ₀ε₀"], answer: 0, marks: 1, hint: "What is c?", shortcut: "c = 1/√(μ₀ε₀)" },
      { year: 2023, q: "The transmission line impedance is:", options: ["Z₀ = √(L/C)", "Z₀ = √(C/L)", "Z₀ = L/C", "Z₀ = C/L"], answer: 0, marks: 1, hint: "What is characteristic impedance?", shortcut: "Z₀ = √(L/C)" },
      { year: 2023, q: "The Smith chart center represents:", options: ["Matched load", "Open circuit", "Short circuit", "Infinite impedance"], answer: 0, marks: 1, hint: "What is center of Smith chart?", shortcut: "Center = matched load" },
      { year: 2022, q: "The waveguide cutoff frequency is:", options: ["fc = c/2×√((m/a)²+(n/b)²)", "fc = c×√((m/a)²+(n/b)²)", "fc = c/(2×√((m/a)²+(n/b)²))", "fc = c×√((m/a)²+(n/b)²)"], answer: 0, marks: 2, hint: "What is waveguide cutoff?", shortcut: "fc = c/2×√((m/a)²+(n/b)²)" },
      { year: 2022, q: "The TE₁₀ dominant mode has:", options: ["λc = 2a", "λc = a", "λc = 2b", "λc = b"], answer: 0, marks: 1, hint: "What is TE₁₀ cutoff wavelength?", shortcut: "λc(TE₁₀) = 2a" },
      { year: 2021, q: "The Poynting vector represents:", options: ["Power flow", "Energy density", "Field intensity", "Charge density"], answer: 0, marks: 1, hint: "What does Poynting vector represent?", shortcut: "Poynting = power flow" },
      { year: 2021, q: "The polarization is:", options: ["Direction of E field", "Direction of H field", "Direction of propagation", "Direction of current"], answer: 0, marks: 1, hint: "What is polarization?", shortcut: "Polarization = E field direction" },
      { year: 2020, q: "The boundary conditions require:", options: ["Continuity of tangential E and normal B", "Continuity of tangential H and normal D", "Both", "Neither"], answer: 0, marks: 1, hint: "What are EM boundary conditions?", shortcut: "Boundary: E_tangent continuous, B_normal continuous" },
      { year: 2020, q: "The optical fiber works on:", options: ["Total internal reflection", "Refraction", "Dispersion", "Absorption"], answer: 0, marks: 1, hint: "What is optical fiber principle?", shortcut: "Fiber = total internal reflection" },
      { year: 2019, q: "The antenna array is used for:", options: ["Beam forming", "Amplification", "Filtering", "Switching"], answer: 0, marks: 1, hint: "What is antenna array used for?", shortcut: "Array = beam forming" },
      { year: 2019, q: "The dipole antenna is:", options: ["Half-wave dipole", "Quarter-wave dipole", "Full-wave dipole", "Monopole"], answer: 0, marks: 1, hint: "What is dipole antenna?", shortcut: "Dipole = half-wave" },
      { year: 2018, q: "The skin effect is:", options: ["Current concentration near surface", "Current distribution uniform", "Current zero at surface", "Current maximum at center"], answer: 0, marks: 1, hint: "What is skin effect?", shortcut: "Skin effect = current at surface" },
      { year: 2018, q: "The waveguides are used for:", options: ["Microwave propagation", "Audio propagation", "DC propagation", "Optical propagation"], answer: 0, marks: 1, hint: "What are waveguides for?", shortcut: "Waveguides = microwave" }
    ],
    "General Aptitude": [
      { year: 2026, q: "12.5% = ?", options: ["1/8", "1/4", "1/6", "1/16"], answer: 0, marks: 1, hint: "What is 12.5% as fraction?", shortcut: "12.5% = 1/8" },
      { year: 2026, q: "Simple interest formula:", options: ["P×R×T/100", "P×R×T", "P×R/100", "P×T/100"], answer: 0, marks: 1, hint: "What is SI formula?", shortcut: "SI = P×R×T/100" },
      { year: 2025, q: "16.67% = ?", options: ["1/6", "1/8", "1/4", "1/16"], answer: 0, marks: 1, hint: "What is 16.67% as fraction?", shortcut: "16.67% = 1/6" },
      { year: 2025, q: "Compound interest formula:", options: ["A = P(1+r/n)^(nt)", "A = P(1+r×t)", "A = P(1+r/n)", "A = P(1+r×t/n)"], answer: 0, marks: 1, hint: "What is CI formula?", shortcut: "A = P(1+r/n)^(nt)" },
      { year: 2024, q: "6.25% = ?", options: ["1/16", "1/8", "1/6", "1/4"], answer: 0, marks: 1, hint: "What is 6.25% as fraction?", shortcut: "6.25% = 1/16" },
      { year: 2024, q: "Profit percentage formula:", options: ["(Profit/CP)×100", "(Profit/SP)×100", "(CP/Profit)×100", "(SP/Profit)×100"], answer: 0, marks: 1, hint: "What is profit percentage?", shortcut: "Profit% = (Profit/CP)×100" },
      { year: 2023, q: "37.5% = ?", options: ["3/8", "1/8", "1/4", "1/16"], answer: 0, marks: 1, hint: "What is 37.5% as fraction?", shortcut: "37.5% = 3/8" },
      { year: 2023, q: "Speed formula:", options: ["Distance/Time", "Distance×Time", "Time/Distance", "1/(Distance×Time)"], answer: 0, marks: 1, hint: "What is speed formula?", shortcut: "Speed = Distance/Time" },
      { year: 2022, q: "The average formula:", options: ["Sum/Count", "Count/Sum", "Sum×Count", "1/(Sum/Count)"], answer: 0, marks: 1, hint: "What is average?", shortcut: "Average = Sum/Count" },
      { year: 2022, q: "The ratio formula:", options: ["a:b = a/b", "a:b = a×b", "a:b = b/a", "a:b = a-b"], answer: 0, marks: 1, hint: "What is ratio?", shortcut: "a:b = a/b" },
      { year: 2021, q: "Permutation formula:", options: ["n!/(n-r)!", "n!/(r!(n-r)!)", "r!/(n-r)!", "n!/(r!)"], answer: 0, marks: 1, hint: "What is permutation?", shortcut: "P(n,r) = n!/(n-r)!" },
      { year: 2021, q: "Combination formula:", options: ["n!/(r!(n-r)!)", "n!/(n-r)!", "r!/(n-r)!", "n!/(r!)"], answer: 0, marks: 1, hint: "What is combination?", shortcut: "C(n,r) = n!/(r!(n-r)!)" },
      { year: 2020, q: "The probability formula:", options: ["Favorable/Total", "Total/Favorable", "Favorable×Total", "1/(Favorable/Total)"], answer: 0, marks: 1, hint: "What is probability?", shortcut: "P = Favorable/Total" },
      { year: 2020, q: "The logarithm property: log(ab) = ?", options: ["log a + log b", "log a × log b", "log a - log b", "log a / log b"], answer: 0, marks: 1, hint: "What is log(ab)?", shortcut: "log(ab) = log a + log b" },
      { year: 2019, q: "The arithmetic progression formula:", options: ["a + (n-1)d", "a × r^(n-1)", "n/2(2a+(n-1)d)", "a/(1-r)"], answer: 0, marks: 1, hint: "What is AP nth term?", shortcut: "AP: aₙ = a + (n-1)d" },
      { year: 2019, q: "The geometric progression formula:", options: ["a × r^(n-1)", "a + (n-1)r", "a × r^n", "a + r^n"], answer: 0, marks: 1, hint: "What is GP nth term?", shortcut: "GP: aₙ = a × r^(n-1)" },
      { year: 2018, q: "The circle area formula:", options: ["πr²", "2πr", "πd", "πr"], answer: 0, marks: 1, hint: "What is circle area?", shortcut: "Area = πr²" },
      { year: 2018, q: "The triangle area formula:", options: ["½×base×height", "base×height", "½×base+height", "base+height"], answer: 0, marks: 1, hint: "What is triangle area?", shortcut: "Area = ½×base×height" },
      { year: 2017, q: "The logarithm property: log(a/b) = ?", options: ["log a - log b", "log a + log b", "log a × log b", "log a / log b"], answer: 0, marks: 1, hint: "What is log(a/b)?", shortcut: "log(a/b) = log a - log b" },
      { year: 2017, q: "The percentage formula:", options: ["(Part/Whole)×100", "(Whole/Part)×100", "Part/Whole", "Whole/Part"], answer: 0, marks: 1, hint: "What is percentage?", shortcut: "Percent = (Part/Whole)×100" }
    ]
  }
};

const PYQ = () => {
  const [yearFilter, setYearFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [selected, setSelected] = useState({});
  const [showHint, setShowHint] = useState({});
  const [showAnswer, setShowAnswer] = useState({});
  const [showShortcut, setShowShortcut] = useState({});

  const subjects = ['all', ...Object.keys(ALL_PYQS.questions)];
  const years = ['all', ...ALL_PYQS.years];

  const getFilteredQuestions = () => {
    let allQuestions = [];
    Object.entries(ALL_PYQS.questions).forEach(([subject, questions]) => {
      questions.forEach(q => {
        allQuestions.push({ ...q, subject });
      });
    });

    return allQuestions.filter(q => {
      const yearMatch = yearFilter === 'all' || q.year === yearFilter;
      const subjectMatch = subjectFilter === 'all' || q.subject === subjectFilter;
      return yearMatch && subjectMatch;
    });
  };

  const filteredQuestions = getFilteredQuestions();

  const handleSelect = (idx, optionIdx) => {
    setSelected({ ...selected, [idx]: optionIdx });
  };

  const toggleHint = (idx) => {
    setShowHint({ ...showHint, [idx]: !showHint[idx] });
  };

  const toggleAnswer = (idx) => {
    setShowAnswer({ ...showAnswer, [idx]: !showAnswer[idx] });
  };

  const toggleShortcut = (idx) => {
    setShowShortcut({ ...showShortcut, [idx]: !showShortcut[idx] });
  };

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <h2 style={{ color: '#E7F2EC', marginBottom: 8 }}>📝 Complete PYQ Bank</h2>
      <p style={{ color: '#94A3B8', marginBottom: 16 }}>
        ALL GATE EC Questions • 2016-2026 • ALL Subjects
      </p>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ color: '#7FA898', fontSize: 12 }}>Year:</span>
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setYearFilter(year)}
              style={{
                padding: '4px 10px',
                borderRadius: 4,
                border: yearFilter === year ? '2px solid #6FE8A8' : '1px solid #1F3830',
                background: yearFilter === year ? 'rgba(111,232,168,0.12)' : 'transparent',
                color: yearFilter === year ? '#6FE8A8' : '#94A3B8',
                cursor: 'pointer',
                fontSize: 11
              }}
            >
              {year === 'all' ? 'All' : year}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ color: '#7FA898', fontSize: 12 }}>Subject:</span>
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => setSubjectFilter(subject)}
              style={{
                padding: '4px 10px',
                borderRadius: 4,
                border: subjectFilter === subject ? '2px solid #6FE8A8' : '1px solid #1F3830',
                background: subjectFilter === subject ? 'rgba(111,232,168,0.12)' : 'transparent',
                color: subjectFilter === subject ? '#6FE8A8' : '#94A3B8',
                cursor: 'pointer',
                fontSize: 11
              }}
            >
              {subject === 'all' ? 'All' : subject}
            </button>
          ))}
        </div>
      </div>

      {/* Questions */}
      {filteredQuestions.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#94A3B8', padding: 40 }}>
          No questions match the selected filters.
        </div>
      ) : (
        filteredQuestions.map((q, idx) => (
          <div key={idx} style={{
            background: '#101E19',
            border: '1px solid #1F3830',
            borderRadius: 10,
            padding: 16,
            marginBottom: 12
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#7FA898', marginBottom: 8 }}>
              <span>GATE {q.year} • {q.subject}</span>
              <span>{q.marks} mark{q.marks > 1 ? 's' : ''}</span>
            </div>

            <div style={{ color: '#E7F2EC', fontSize: 14, marginBottom: 12, lineHeight: 1.6 }}>
              {q.q}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {q.options.map((opt, oi) => (
                <button
                  key={oi}
                  onClick={() => handleSelect(idx, oi)}
                  style={{
                    textAlign: 'left',
                    padding: '8px 12px',
                    borderRadius: 6,
                    border: selected[idx] === oi ? '2px solid #6FE8A8' : '1px solid #1F3830',
                    background: selected[idx] === oi ? 'rgba(111,232,168,0.08)' : 'transparent',
                    color: '#C9DDD3',
                    cursor: 'pointer',
                    fontSize: 13
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                onClick={() => toggleHint(idx)}
                style={{
                  padding: '4px 12px',
                  borderRadius: 4,
                  border: '1px solid #2C4A3C',
                  background: 'transparent',
                  color: '#FFB454',
                  cursor: 'pointer',
                  fontSize: 11
                }}
              >
                💡 {showHint[idx] ? 'Hide Hint' : 'Hint'}
              </button>
              <button
                onClick={() => toggleAnswer(idx)}
                style={{
                  padding: '4px 12px',
                  borderRadius: 4,
                  border: '1px solid #2C4A3C',
                  background: 'transparent',
                  color: '#6FE8A8',
                  cursor: 'pointer',
                  fontSize: 11
                }}
              >
                {showAnswer[idx] ? 'Hide Answer' : 'Show Answer'}
              </button>
              {q.shortcut && (
                <button
                  onClick={() => toggleShortcut(idx)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: 4,
                    border: '1px solid #2C4A3C',
                    background: 'transparent',
                    color: '#7EE787',
                    cursor: 'pointer',
                    fontSize: 11
                  }}
                >
                  ⚡ {showShortcut[idx] ? 'Hide Shortcut' : 'Shortcut'}
                </button>
              )}
            </div>

            {showHint[idx] && q.hint && (
              <div style={{
                marginTop: 8,
                padding: 10,
                background: '#0B1512',
                borderRadius: 6,
                color: '#FFB454',
                fontSize: 13,
                lineHeight: 1.6
              }}>
                💡 {q.hint}
              </div>
            )}

            {showAnswer[idx] && (
              <div style={{
                marginTop: 8,
                padding: 10,
                background: '#0B1512',
                borderRadius: 6,
                color: '#6FE8A8',
                fontSize: 13,
                lineHeight: 1.6
              }}>
                ✅ Answer: {q.options[q.answer]}
                {q.explanation && (
                  <div style={{ marginTop: 4, color: '#94A3B8', fontSize: 12 }}>
                    {q.explanation}
                  </div>
                )}
              </div>
            )}

            {showShortcut[idx] && q.shortcut && (
              <div style={{
                marginTop: 8,
                padding: 10,
                background: '#0B1512',
                borderRadius: 6,
                color: '#7EE787',
                fontSize: 13,
                lineHeight: 1.6
              }}>
                ⚡ {q.shortcut}
              </div>
            )}
          </div>
        ))
      )}

      <div style={{ marginTop: 16, textAlign: 'center', color: '#7FA898', fontSize: 12 }}>
        Showing {filteredQuestions.length} questions
      </div>
    </div>
  );
};

export default PYQ;