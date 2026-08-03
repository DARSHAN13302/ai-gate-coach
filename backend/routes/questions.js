const express = require('express');
const router = express.Router();

// In-memory question bank (replaces MongoDB)
const questionBank = [
  // Engineering Mathematics
  { subject: "Engineering Mathematics", year: 2021, type: "mcq", q: "The eigenvalues of a triangular matrix are:", options: ["The sum of each row", "The diagonal entries", "Always zero", "The determinant repeated"], answer: 1, explanation: "For triangular matrices, eigenvalues sit directly on the diagonal." },
  { subject: "Engineering Mathematics", year: 2021, type: "mcq", q: "If A is a 3x3 matrix with rank 2, the dimension of its null space is:", options: ["0", "1", "2", "3"], answer: 1, explanation: "Rank-nullity theorem: nullity = n - rank = 3 - 2 = 1." },
  { subject: "Engineering Mathematics", year: 2022, type: "mcq", q: "The Cauchy-Riemann equations are a necessary condition for a complex function to be:", options: ["Continuous", "Analytic", "Bounded", "Periodic"], answer: 1, explanation: "A function satisfying CR equations (with continuous partials) is analytic." },
  
  // Networks, Signals and Systems
  { subject: "Networks, Signals and Systems", year: 2021, type: "mcq", q: "In a purely resistive circuit driven by a sinusoidal source, the current and voltage are:", options: ["90 degrees out of phase", "In phase", "180 degrees out of phase", "45 degrees out of phase"], answer: 1, explanation: "Resistors have no reactive component, so voltage and current stay in phase." },
  { subject: "Networks, Signals and Systems", year: 2021, type: "mcq", q: "Thevenin's theorem replaces a linear two-terminal network with:", options: ["A current source in parallel with a resistor", "A voltage source in series with a resistor", "Two voltage sources", "A pure resistor only"], answer: 1, explanation: "Thevenin equivalent = Vth in series with Rth across the terminals." },
  { subject: "Networks, Signals and Systems", year: 2022, type: "mcq", q: "At resonance, a series RLC circuit's impedance is:", options: ["Maximum and inductive", "Minimum and purely resistive", "Zero", "Maximum and capacitive"], answer: 1, explanation: "At resonance XL = XC, they cancel, leaving only R." },
  
  // Electronic Devices
  { subject: "Electronic Devices", year: 2021, type: "mcq", q: "The depletion region in a PN junction forms because of:", options: ["Applied external voltage only", "Diffusion of majority carriers across the junction", "Thermal noise", "Recombination in the bulk"], answer: 1, explanation: "Diffusion of holes and electrons across the junction leaves behind fixed ions, forming the depletion region." },
  { subject: "Electronic Devices", year: 2022, type: "mcq", q: "Increasing reverse bias on a PN junction diode:", options: ["Decreases the depletion width", "Increases the depletion width", "Has no effect on depletion width", "Forward biases the junction"], answer: 1, explanation: "Reverse bias widens the depletion region and increases barrier potential." },
  
  // Analog Circuits
  { subject: "Analog Circuits", year: 2021, type: "mcq", q: "An ideal op-amp has:", options: ["Infinite input impedance, zero output impedance", "Zero input impedance, infinite output impedance", "Both impedances zero", "Both impedances infinite"], answer: 0, explanation: "Ideal op-amps draw no input current (infinite Zin) and behave as a perfect voltage source at output (zero Zout)." },
  { subject: "Analog Circuits", year: 2022, type: "mcq", q: "Negative feedback in an amplifier:", options: ["Increases gain and distortion", "Reduces gain but improves stability and bandwidth", "Has no effect on bandwidth", "Only affects DC gain"], answer: 1, explanation: "Negative feedback trades gain for improved stability, linearity, and bandwidth." },
  
  // Digital Circuits
  { subject: "Digital Circuits", year: 2021, type: "mcq", q: "A 4-bit binary number can represent how many distinct values?", options: ["8", "16", "32", "4"], answer: 1, explanation: "2^4 = 16 distinct values." },
  { subject: "Digital Circuits", year: 2022, type: "mcq", q: "A D flip-flop's output at the next clock edge equals:", options: ["The complement of the D input", "The D input value just before the edge", "Always 0", "The Q output unchanged"], answer: 1, explanation: "D flip-flops transfer D to Q on the active clock edge." },
  
  // Control Systems
  { subject: "Control Systems", year: 2021, type: "mcq", q: "The Routh-Hurwitz criterion determines:", options: ["Steady state error", "System stability from the characteristic equation", "System bandwidth", "System gain margin only"], answer: 1, explanation: "It checks sign changes in the first column of the Routh array to assess stability without finding roots explicitly." },
  
  // Communications
  { subject: "Communications", year: 2021, type: "mcq", q: "In amplitude modulation, the bandwidth required is:", options: ["Equal to the message bandwidth", "Twice the message bandwidth", "Half the message bandwidth", "Independent of message bandwidth"], answer: 1, explanation: "AM produces upper and lower sidebands, so BW = 2 x message bandwidth." },
  
  // Electromagnetics
  { subject: "Electromagnetics", year: 2021, type: "mcq", q: "Maxwell's equations predict that a time-varying magnetic field produces:", options: ["A static electric field", "A time-varying electric field (curl)", "No electric field", "Only a magnetic monopole"], answer: 1, explanation: "Faraday's law: curl E = -dB/dt, a changing B induces a circulating E field." },
  { subject: "Electromagnetics", year: 2022, type: "mcq", q: "The characteristic impedance of a lossless transmission line depends on:", options: ["Line length only", "Per-unit-length L and C", "Operating frequency only", "Load impedance"], answer: 1, explanation: "Z0 = sqrt(L/C) for a lossless line, independent of length or frequency." },
  
  // General Aptitude
  { subject: "General Aptitude", year: 2021, type: "mcq", q: "If a train travels 60 km in 45 minutes, its speed in km/h is:", options: ["60", "75", "80", "90"], answer: 2, explanation: "60 km / 0.75 h = 80 km/h." },
  { subject: "General Aptitude", year: 2022, type: "mcq", q: "Choose the word most nearly opposite in meaning to 'Frugal':", options: ["Thrifty", "Extravagant", "Modest", "Careful"], answer: 1, explanation: "Frugal means careful with money/resources; extravagant is its opposite." }
];

// Get PYQs by year
router.get('/pyq/:year', async (req, res) => {
  try {
    const { year } = req.params;
    const questions = questionBank.filter(q => q.year === parseInt(year));
    res.json(questions);
  } catch (error) {
    console.error('Error fetching PYQs:', error);
    res.status(500).json({ error: 'Failed to fetch PYQs' });
  }
});

// Get PYQ years
router.get('/pyq-years', async (req, res) => {
  try {
    const years = [...new Set(questionBank.map(q => q.year))].sort((a, b) => b - a);
    res.json(years);
  } catch (error) {
    console.error('Error fetching PYQ years:', error);
    res.status(500).json({ error: 'Failed to fetch PYQ years' });
  }
});

// Get random questions for mock test
router.post('/mock', async (req, res) => {
  try {
    const { count = 10, subjects = [] } = req.body;
    let filtered = questionBank;
    if (subjects.length > 0) {
      filtered = questionBank.filter(q => subjects.includes(q.subject));
    }
    // Shuffle and pick random questions
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    const questions = shuffled.slice(0, Math.min(count, shuffled.length));
    res.json(questions);
  } catch (error) {
    console.error('Error generating mock test:', error);
    res.status(500).json({ error: 'Failed to generate mock test' });
  }
});

module.exports = router;