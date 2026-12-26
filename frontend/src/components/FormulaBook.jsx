import React, { useState } from 'react';

// Complete Formula Bank - ALL subjects, ALL formulas
const FORMULA_BANK = {
  "Engineering Mathematics": [
    { topic: "Eigenvalue equation", formula: "det(A - λI) = 0", explanation: "Characteristic equation to find eigenvalues", shortcut: "Triangular matrix eigenvalues = diagonal entries" },
    { topic: "Rank-nullity theorem", formula: "rank(A) + nullity(A) = n", explanation: "Relates rank and nullity of a matrix", shortcut: "nullity = n - rank" },
    { topic: "Taylor series", formula: "f(x) = Σ fⁿ(a)/n! × (x-a)ⁿ", explanation: "Expands function as infinite sum of derivatives", shortcut: "eˣ = 1 + x + x²/2! + ..." },
    { topic: "Cauchy-Riemann equations", formula: "du/dx = dv/dy, du/dy = -dv/dx", explanation: "Necessary condition for analytic functions", shortcut: "CR equations → Analytic function" },
    { topic: "Correlation coefficient", formula: "r = Cov(X,Y)/(σₓ×σᵧ)", explanation: "Measures strength of linear relationship", shortcut: "r=0 no correlation, r=±1 perfect" },
    { topic: "Matrix multiplication", formula: "(AB)ᵢⱼ = Σₖ Aᵢₖ×Bₖⱼ", explanation: "Row of A × Column of B", shortcut: "AB ≠ BA (not commutative)" },
    { topic: "Determinant 2×2", formula: "det[[a,b],[c,d]] = ad-bc", explanation: "Cross multiplication", shortcut: "ad - bc" },
    { topic: "Inverse of 2×2", formula: "A⁻¹ = 1/(ad-bc)[[d,-b],[-c,a]]", explanation: "Inverse exists if det ≠ 0", shortcut: "Swap diagonal, change off-diagonal signs, divide by det" },
    { topic: "Cramer's rule", formula: "xᵢ = det(Aᵢ)/det(A)", explanation: "Solve linear equations", shortcut: "Use for 2×2 and 3×3 systems" },
    { topic: "Mean value theorem", formula: "f'(c) = (f(b)-f(a))/(b-a)", explanation: "Exists c where slope equals average slope", shortcut: "Average slope theorem" },
    { topic: "Integration by parts", formula: "∫udv = uv - ∫vdu", explanation: "Product rule for integration", shortcut: "LIATE rule for choosing u" },
    { topic: "Partial derivatives", formula: "∂f/∂x = lim [f(x+h,y)-f(x,y)]/h", explanation: "Derivative w.r.t one variable", shortcut: "Treat other variables as constant" },
    { topic: "Gradient", formula: "∇f = (∂f/∂x)î + (∂f/∂y)ĵ + (∂f/∂z)k̂", explanation: "Direction of steepest ascent", shortcut: "Gradient = vector of partial derivatives" },
    { topic: "Divergence", formula: "∇·F = ∂Fₓ/∂x + ∂Fᵧ/∂y + ∂F₂/∂z", explanation: "Measures field spread", shortcut: "Positive = source, negative = sink" },
    { topic: "Curl", formula: "∇×F = rotation of vector field", explanation: "Measures field rotation", shortcut: "Curl=0 → conservative field" },
    { topic: "Laplace transform", formula: "L{f(t)} = ∫₀^∞ e^(-st)f(t)dt", explanation: "Time to s-domain transform", shortcut: "L{1}=1/s, L{t}=1/s², L{e^(at)}=1/(s-a)" },
    { topic: "Z-transform", formula: "X(z) = Σₙ x[n]z^(-n)", explanation: "Discrete-time Laplace transform", shortcut: "Z{δ[n]}=1, Z{u[n]}=z/(z-1)" },
    { topic: "Fourier series", formula: "f(t)=a₀+Σ[aₙcos(nωt)+bₙsin(nωt)]", explanation: "Represents periodic signals", shortcut: "a₀ = average value" },
    { topic: "Fourier transform", formula: "F(ω)=∫f(t)e^(-jωt)dt", explanation: "Time to frequency domain", shortcut: "Convolution→Multiplication in frequency" },
    { topic: "Standard deviation", formula: "σ = √(Σ(x-μ)²/n)", explanation: "Measures data spread", shortcut: "68-95-99.7 rule" },
    { topic: "Probability", formula: "P(A) = n(A)/n(S)", explanation: "Probability of event A", shortcut: "P(A∪B)=P(A)+P(B)-P(A∩B)" },
    { topic: "Conditional probability", formula: "P(A|B)=P(A∩B)/P(B)", explanation: "Probability of A given B", shortcut: "Bayes theorem: P(A|B)=P(B|A)P(A)/P(B)" },
    { topic: "Permutations", formula: "P(n,r) = n!/(n-r)!", explanation: "Arrangements where order matters", shortcut: "P(n,r) = n×(n-1)×...×(n-r+1)" },
    { topic: "Combinations", formula: "C(n,r) = n!/(r!(n-r)!)", explanation: "Selections where order doesn't matter", shortcut: "C(n,r) = C(n,n-r)" }
  ],
  "Networks, Signals and Systems": [
    { topic: "Ohm's law", formula: "V = I×R", explanation: "Voltage = Current × Resistance", shortcut: "V and I in phase for resistor" },
    { topic: "Resonant frequency", formula: "f₀ = 1/(2π√LC)", explanation: "Frequency where XL = XC", shortcut: "At resonance, Z = R (minimum)" },
    { topic: "Thevenin equivalent", formula: "Vth in series with Rth", explanation: "Simplifies linear circuit", shortcut: "Vth = open circuit voltage" },
    { topic: "Norton equivalent", formula: "In parallel with Rth", explanation: "Current source equivalent", shortcut: "In = Vth/Rth" },
    { topic: "Max power transfer", formula: "RL = Rth", explanation: "Load for maximum power", shortcut: "η = 50% at max power" },
    { topic: "Laplace of unit step", formula: "L{u(t)} = 1/s", explanation: "Laplace of step function", shortcut: "u(t)=0 for t<0, 1 for t≥0" },
    { topic: "Laplace of e^(-at)", formula: "L{e^(-at)u(t)} = 1/(s+a)", explanation: "Laplace of decaying exponential", shortcut: "Pole at s=-a" },
    { topic: "Laplace of sin(ωt)", formula: "L{sin(ωt)u(t)} = ω/(s²+ω²)", explanation: "Laplace of sine wave", shortcut: "Poles at s=±jω" },
    { topic: "Convolution property", formula: "y(t)=x(t)*h(t)↔Y(s)=X(s)H(s)", explanation: "Time convolution = s-domain multiplication", shortcut: "Use Laplace to avoid convolution" },
    { topic: "Nyquist sampling rate", formula: "fs ≥ 2×fmax", explanation: "Minimum sampling to avoid aliasing", shortcut: "Sample at > 2× highest frequency" },
    { topic: "DTFT", formula: "X(ω)=Σₙx[n]e^(-jωn)", explanation: "Discrete-time Fourier transform", shortcut: "Periodic in frequency with period 2π" },
    { topic: "DFT", formula: "X[k]=Σₙx[n]e^(-j2πkn/N)", explanation: "Discrete Fourier transform", shortcut: "N-point DFT samples DTFT" },
    { topic: "Z-transform", formula: "X(z)=Σₙx[n]z^(-n)", explanation: "Discrete-time Laplace", shortcut: "ROC determines stability" },
    { topic: "Time constant", formula: "τ = RC", explanation: "Time constant of RC circuit", shortcut: "63% change in τ seconds" },
    { topic: "Quality factor", formula: "Q = ω₀L/R", explanation: "Sharpness of resonance", shortcut: "Higher Q = sharper peak" },
    { topic: "Bandwidth", formula: "BW = ω₀/Q", explanation: "Frequency range of resonance", shortcut: "BW = R/L for series RLC" }
  ],
  "Electronic Devices": [
    { topic: "BJT current relation", formula: "IC=β×IB, IE=IC+IB", explanation: "Current relationships in BJT", shortcut: "β = hFE = IC/IB (100-300)" },
    { topic: "MOSFET saturation", formula: "ID = ½×k×(VGS-VTH)²", explanation: "Drain current in saturation", shortcut: "ID independent of VDS" },
    { topic: "Diode ideal equation", formula: "I=Is×(e^(V/nVT)-1)", explanation: "Shockley diode equation", shortcut: "V>0.7V → I≈Is×e^(V/nVT)" },
    { topic: "Energy bands", formula: "Eg = EC - EV", explanation: "Bandgap energy", shortcut: "Si=1.12eV, Ge=0.67eV, GaAs=1.43eV" },
    { topic: "Carrier concentration", formula: "nᵢ² = NC×NV×e^(-Eg/kT)", explanation: "Intrinsic carrier concentration", shortcut: "Si: 1.5×10¹⁰ cm⁻³" },
    { topic: "Drift current", formula: "J = q(μₙn+μₚp)E", explanation: "Current due to electric field", shortcut: "μₙ > μₚ (electrons faster)" },
    { topic: "Diffusion current", formula: "J = qDₙ(dn/dx) + qDₚ(dp/dx)", explanation: "Current due to concentration gradient", shortcut: "Einstein: D/μ = kT/q" },
    { topic: "PN junction capacitance", formula: "Cj = Cj₀/√(1+VR/Vbi)", explanation: "Depletion capacitance", shortcut: "Cj decreases with reverse bias" },
    { topic: "Transconductance", formula: "gm = 2ID/(VGS-VTH)", explanation: "Gain parameter", shortcut: "gm = √(2kID)" }
  ],
  "Analog Circuits": [
    { topic: "Inverting gain", formula: "Vout/Vin = -Rf/Rin", explanation: "Inverting amplifier gain", shortcut: "180° phase shift" },
    { topic: "Non-inverting gain", formula: "Vout/Vin = 1+Rf/Rin", explanation: "Non-inverting amplifier gain", shortcut: "Always >1, no phase shift" },
    { topic: "Difference amplifier", formula: "Vout = (Rf/Rin)(V₂-V₁)", explanation: "Subtracts two inputs", shortcut: "CMRR important" },
    { topic: "Low-pass filter", formula: "fc = 1/(2πRC)", explanation: "Cutoff frequency", shortcut: "-20dB/decade per order" },
    { topic: "Schmitt trigger", formula: "VUT = +Vsat×R2/(R1+R2)", explanation: "Upper threshold voltage", shortcut: "Hysteresis width = VUT-VLT" },
    { topic: "Gain-bandwidth product", formula: "GBW = Gain × Bandwidth", explanation: "Constant for op-amp", shortcut: "GBW is constant" },
    { topic: "Slew rate", formula: "SR = max dv/dt", explanation: "Maximum rate of change", shortcut: "Limits high-frequency performance" },
    { topic: "Phase margin", formula: "PM = 180° + phase at gain crossover", explanation: "Stability measure", shortcut: "PM > 45° for stability" }
  ],
  "Digital Circuits": [
    { topic: "de Morgan 1", formula: "(A+B)' = A'·B'", explanation: "Complement of OR", shortcut: "Change OR to AND, invert" },
    { topic: "de Morgan 2", formula: "(A·B)' = A'+B'", explanation: "Complement of AND", shortcut: "Change AND to OR, invert" },
    { topic: "n flip-flops", formula: "2ⁿ states", explanation: "Number of states", shortcut: "Count 0 to 2ⁿ-1" },
    { topic: "K-map minimization", formula: "Group 2ᵏ cells, eliminate k variables", explanation: "Simplify Boolean expressions", shortcut: "Group adjacent 1s in powers of 2" },
    { topic: "CMOS inverter", formula: "PMOS pull-up, NMOS pull-down", explanation: "Complementary MOS", shortcut: "Always one transistor ON" },
    { topic: "Setup time", formula: "t_setup = minimum time before clock edge", explanation: "Data must be stable before clock", shortcut: "Before clock edge" },
    { topic: "Hold time", formula: "t_hold = minimum time after clock edge", explanation: "Data must be stable after clock", shortcut: "After clock edge" },
    { topic: "Propagation delay", formula: "t_pd = time for output change", explanation: "Gate delay", shortcut: "Determines max frequency" },
    { topic: "Fan-out", formula: "Maximum number of inputs driven", explanation: "Output capability", shortcut: "Limited by current drive" }
  ],
  "Control Systems": [
    { topic: "Routh-Hurwitz", formula: "No sign changes in first column", explanation: "Stability criterion", shortcut: "Count sign changes = unstable poles" },
    { topic: "Type-0 ess", formula: "ess = 1/(1+Kp)", explanation: "Steady-state error for step", shortcut: "Kp = DC gain" },
    { topic: "Type-1 ess", formula: "ess = 1/Kv (for ramp)", explanation: "Steady-state error for ramp", shortcut: "Kv = velocity error constant" },
    { topic: "PID controller", formula: "u(t)=Kp×e+Ki∫e+Kd×de/dt", explanation: "Proportional-Integral-Derivative", shortcut: "P: speed, I: eliminate error, D: reduce overshoot" },
    { topic: "Root locus", formula: "1+KG(s)H(s)=0", explanation: "Pole movement with gain", shortcut: "Branches = number of poles" },
    { topic: "Gain margin", formula: "GM = 1/|G(jω)H(jω)| at phase crossover", explanation: "Stability margin", shortcut: "GM > 1 for stability" },
    { topic: "Phase margin", formula: "PM = 180° + phase at gain crossover", explanation: "Stability margin", shortcut: "PM > 0 for stability" },
    { topic: "Transfer function", formula: "G(s) = Output/Input in s-domain", explanation: "System representation", shortcut: "Poles = denominator roots" }
  ],
  "Communications": [
    { topic: "AM bandwidth", formula: "BW = 2×fm", explanation: "Double sideband AM", shortcut: "BW = 2× message frequency" },
    { topic: "FM bandwidth", formula: "BW = 2(Δf+fm)", explanation: "Carson's rule", shortcut: "Δf = frequency deviation" },
    { topic: "Channel capacity", formula: "C = B×log₂(1+S/N)", explanation: "Shannon-Hartley theorem", shortcut: "Increase B or S/N to increase C" },
    { topic: "PCM bit rate", formula: "R = fs×n", explanation: "Pulse Code Modulation bit rate", shortcut: "fs = 2×fmax (Nyquist)" },
    { topic: "ASK bandwidth", formula: "BW = 2×Rb", explanation: "Amplitude Shift Keying", shortcut: "Rb = bit rate" },
    { topic: "PSK bandwidth", formula: "BW = Rb", explanation: "Phase Shift Keying", shortcut: "More efficient than ASK" },
    { topic: "Entropy", formula: "H = -Σp(x)log₂p(x)", explanation: "Information content", shortcut: "Max when all equally likely" },
    { topic: "SNR in dB", formula: "SNR(dB)=10log₁₀(S/N)", explanation: "Signal-to-noise ratio", shortcut: "3dB = 2×, 10dB = 10×" },
    { topic: "Bit error rate", formula: "BER = Number of errors/Total bits", explanation: "Error probability", shortcut: "Lower BER = better quality" }
  ],
  "Electromagnetics": [
    { topic: "Wave impedance", formula: "η₀ = √(μ₀/ε₀) = 377Ω", explanation: "Intrinsic impedance of free space", shortcut: "η₀ ≈ 120πΩ" },
    { topic: "Reflection coefficient", formula: "Γ = (ZL-Z0)/(ZL+Z0)", explanation: "Ratio of reflected to incident", shortcut: "Γ=0 when ZL=Z0 (matched)" },
    { topic: "Skin depth", formula: "δ = √(2/(ωμσ))", explanation: "Penetration depth", shortcut: "δ = 1/α (attenuation constant)" },
    { topic: "Maxwell's equations", formula: "∇×E = -∂B/∂t, ∇×H = J+∂D/∂t", explanation: "Fundamental EM equations", shortcut: "Faraday: ∇×E = -∂B/∂t" },
    { topic: "Wave equation", formula: "∇²E = με×∂²E/∂t²", explanation: "Describes wave propagation", shortcut: "c = 1/√(μ₀ε₀)" },
    { topic: "Transmission line", formula: "Z₀ = √(L/C)", explanation: "Characteristic impedance", shortcut: "Depends on geometry and material" },
    { topic: "Smith chart", formula: "Γ = (Z-Z₀)/(Z+Z₀)", explanation: "Graphical tool for transmission lines", shortcut: "Center = matched, edges = open/short" },
    { topic: "Waveguide cutoff", formula: "fc = c/2×√((m/a)²+(n/b)²)", explanation: "Minimum frequency for propagation", shortcut: "TE₁₀: fc = c/(2a)" },
    { topic: "Poynting vector", formula: "S = E×H", explanation: "Power flow density", shortcut: "Direction of power flow" }
  ],
  "General Aptitude": [
    { topic: "12.5%", formula: "= 1/8", explanation: "12.5% as fraction", shortcut: "Divide by 8" },
    { topic: "16.67%", formula: "= 1/6", explanation: "16.67% as fraction", shortcut: "Divide by 6" },
    { topic: "6.25%", formula: "= 1/16", explanation: "6.25% as fraction", shortcut: "Divide by 16" },
    { topic: "37.5%", formula: "= 3/8", explanation: "37.5% as fraction", shortcut: "Divide by 8, multiply by 3" },
    { topic: "Profit%", formula: "Profit% = (Profit/CP)×100", explanation: "Profit percentage", shortcut: "SP = CP + Profit" },
    { topic: "Simple interest", formula: "SI = (P×R×T)/100", explanation: "Simple interest", shortcut: "SI = P×R×T/100" },
    { topic: "Compound interest", formula: "A = P(1+r/n)^(nt)", explanation: "Compound interest", shortcut: "CI = A-P" },
    { topic: "Speed", formula: "Speed = Distance/Time", explanation: "Speed formula", shortcut: "Convert units carefully" },
    { topic: "Average", formula: "Average = Sum/Count", explanation: "Arithmetic mean", shortcut: "Sum of values / number of values" },
    { topic: "Permutation", formula: "P(n,r) = n!/(n-r)!", explanation: "Order matters", shortcut: "n × (n-1) × ..." },
    { topic: "Combination", formula: "C(n,r) = n!/(r!(n-r)!)", explanation: "Order doesn't matter", shortcut: "C(n,r) = C(n,n-r)" },
    { topic: "Probability", formula: "P = Favorable/Total", explanation: "Probability of event", shortcut: "P between 0 and 1" },
    { topic: "Area of circle", formula: "A = πr²", explanation: "Circle area", shortcut: "π ≈ 3.14" },
    { topic: "Area of triangle", formula: "A = ½×base×height", explanation: "Triangle area", shortcut: "½ × base × height" },
    { topic: "Volume of sphere", formula: "V = 4/3×πr³", explanation: "Sphere volume", shortcut: "4/3 × π × r³" },
    { topic: "Log property", formula: "log(ab) = log a + log b", explanation: "Logarithm product rule", shortcut: "Addition of logs" }
  ]
};

const FormulaBook = () => {
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');

  const subjects = ['All', ...Object.keys(FORMULA_BANK)];
  
  const filteredFormulas = Object.entries(FORMULA_BANK).flatMap(([subject, formulas]) => {
    if (subjectFilter !== 'All' && subjectFilter !== subject) return [];
    return formulas
      .filter(f => 
        f.topic.toLowerCase().includes(search.toLowerCase()) ||
        f.formula.toLowerCase().includes(search.toLowerCase()) ||
        f.explanation.toLowerCase().includes(search.toLowerCase())
      )
      .map(f => ({ ...f, subject }));
  });

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <h2 style={{ color: '#E7F2EC', marginBottom: 8 }}>📐 Complete Formula Book</h2>
      <p style={{ color: '#94A3B8', marginBottom: 20 }}>
        ALL GATE EC Formulas • ALL Subjects • With Shortcuts
      </p>

      {/* Search and Filters */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search formulas..."
          style={{
            flex: 1,
            minWidth: 200,
            padding: '10px 14px',
            background: '#0B1512',
            border: '1px solid #1F3830',
            borderRadius: 6,
            color: '#E7F2EC',
            fontSize: 13,
            outline: 'none'
          }}
        />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setSubjectFilter(s)}
              style={{
                padding: '6px 12px',
                borderRadius: 6,
                border: subjectFilter === s ? '2px solid #6FE8A8' : '1px solid #1F3830',
                background: subjectFilter === s ? 'rgba(111,232,168,0.12)' : 'transparent',
                color: subjectFilter === s ? '#6FE8A8' : '#94A3B8',
                cursor: 'pointer',
                fontSize: 11,
                whiteSpace: 'nowrap'
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Formula Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
        {filteredFormulas.map((f, i) => (
          <div
            key={i}
            style={{
              background: '#101E19',
              border: '1px solid #1F3830',
              borderRadius: 8,
              padding: 14,
              transition: 'box-shadow 0.2s, transform 0.2s',
              hover: {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(111,232,168,0.08)'
              }
            }}
          >
            <div style={{ color: '#6FE8A8', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
              {f.topic}
            </div>
            <div style={{ 
              color: '#E7F2EC', 
              fontSize: 15, 
              fontFamily: 'monospace',
              padding: '8px 12px',
              background: '#0B1512',
              borderRadius: 4,
              marginBottom: 6,
              borderLeft: '3px solid #6FE8A8'
            }}>
              {f.formula}
            </div>
            <div style={{ color: '#94A3B8', fontSize: 12, lineHeight: 1.5, marginBottom: 4 }}>
              {f.explanation}
            </div>
            {f.shortcut && (
              <div style={{
                marginTop: 6,
                padding: '6px 10px',
                background: 'rgba(255,180,84,0.08)',
                borderRadius: 4,
                borderLeft: '3px solid #FFB454'
              }}>
                <span style={{ color: '#FFB454', fontSize: 11 }}>⚡ {f.shortcut}</span>
              </div>
            )}
            <div style={{ color: '#7FA898', fontSize: 10, marginTop: 6 }}>
              {f.subject}
            </div>
          </div>
        ))}
      </div>

      {filteredFormulas.length === 0 && (
        <div style={{ textAlign: 'center', color: '#94A3B8', padding: 40 }}>
          No formulas found matching your search.
        </div>
      )}

      <div style={{ marginTop: 16, textAlign: 'center', color: '#7FA898', fontSize: 12 }}>
        Showing {filteredFormulas.length} formulas
      </div>
    </div>
  );
};

export default FormulaBook;