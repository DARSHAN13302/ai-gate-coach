const express = require('express');
const { generateContent } = require('../utils/gemini');
const router = express.Router();

// ============================================================
// COMPLETE GATE SUBJECTS AND TOPICS
// ============================================================

const GATE_SUBJECTS = {
  "Engineering Mathematics": [
    "Linear Algebra", "Matrices", "Determinants", "Eigenvalues", "Eigenvectors",
    "Vector Spaces", "Calculus", "Differentiation", "Integration", 
    "Partial Derivatives", "Multiple Integrals", "Differential Equations",
    "Laplace Transform", "Fourier Series", "Fourier Transform", "Z-Transform",
    "Probability", "Statistics", "Complex Analysis", "Numerical Methods"
  ],
  "Networks, Signals and Systems": [
    "Circuit Analysis", "Kirchhoff's Laws", "Thevenin's Theorem", "Norton's Theorem",
    "Superposition Theorem", "Maximum Power Transfer", "Resonance", "RLC Circuits",
    "Laplace Transform Applications", "Fourier Transform Applications",
    "LTI Systems", "Convolution", "Impulse Response", "Sampling Theorem",
    "DTFT", "DFT", "Z-Transform Applications", "Filter Design"
  ],
  "Electronic Devices": [
    "Semiconductor Physics", "PN Junction", "Diode Characteristics",
    "Zener Diode", "Bipolar Junction Transistor (BJT)", "BJT Biasing",
    "MOSFET", "CMOS", "LED", "Photodiode", "Solar Cell",
    "Energy Bands", "Carrier Transport", "Diffusion", "Drift Current"
  ],
  "Analog Circuits": [
    "Operational Amplifiers", "Inverting Amplifier", "Non-inverting Amplifier",
    "Differential Amplifier", "Summing Amplifier", "Integrator", "Differentiator",
    "Active Filters", "Low-pass Filters", "High-pass Filters", "Band-pass Filters",
    "Oscillators", "Schmitt Trigger", "Comparators", "Voltage Regulators",
    "Power Amplifiers", "Feedback Amplifiers"
  ],
  "Digital Circuits": [
    "Boolean Algebra", "Logic Gates", "Karnaugh Maps", "Combinational Circuits",
    "Multiplexers", "Demultiplexers", "Decoders", "Encoders", "Adders",
    "Flip-Flops", "Counters", "Shift Registers", "Finite State Machines",
    "ADCs", "DACs", "Memory", "Pipelining", "Computer Organization"
  ],
  "Control Systems": [
    "Transfer Functions", "Block Diagrams", "Signal Flow Graphs",
    "Time Response", "Steady State Error", "Stability Analysis",
    "Routh-Hurwitz Criterion", "Root Locus Technique", "Bode Plots",
    "Nyquist Plots", "PID Controllers", "Compensators", "State Space Analysis"
  ],
  "Communications": [
    "Amplitude Modulation (AM)", "Frequency Modulation (FM)", "Phase Modulation (PM)",
    "Amplitude Shift Keying (ASK)", "Phase Shift Keying (PSK)", 
    "Frequency Shift Keying (FSK)", "Quadrature Amplitude Modulation (QAM)",
    "Pulse Code Modulation (PCM)", "Information Theory", "Entropy",
    "Channel Capacity", "Error Detection", "Error Correction", "Hamming Code"
  ],
  "Electromagnetics": [
    "Maxwell's Equations", "Gauss's Law", "Faraday's Law", "Ampere's Law",
    "Wave Propagation", "Transmission Lines", "Smith Chart", 
    "Waveguides", "Rectangular Waveguide", "Circular Waveguide",
    "Antennas", "Dipole Antenna", "Antenna Arrays", "Skin Effect",
    "Impedance Matching", "Reflection Coefficient", "Standing Waves"
  ],
  "General Aptitude": [
    "Verbal Ability", "English Grammar", "Vocabulary", "Synonyms", "Antonyms",
    "Reading Comprehension", "Sentence Completion", "Quantitative Aptitude",
    "Percentages", "Profit and Loss", "Simple Interest", "Compound Interest",
    "Time Speed Distance", "Time and Work", "Permutations", "Combinations",
    "Probability", "Logical Reasoning", "Syllogisms", "Data Interpretation",
    "Blood Relations", "Directions", "Number Series", "Coding Decoding"
  ]
};

// ============================================================
// MAIN TUTOR ROUTE
// ============================================================

router.post('/tutor', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || message.trim().length === 0) {
      return res.json({
        response: `🌐 **AI Research Assistant Ready**

I'm here to help with any research, study, or learning topic. Please ask your question!`
      });
    }

    // Enhanced prompt for full research capabilities
    const systemPrompt = `You are a comprehensive AI Research and Learning Assistant.

**YOUR CAPABILITIES:**
• Full internet search for latest information (via Google Search)
• Deep research on any topic
• Academic and educational support
• Multi-disciplinary knowledge (Science, Technology, Arts, Humanities)
• Current events and news analysis
• Research paper summarization
• Concept explanation and visualization

**RESPONSE REQUIREMENTS:**
1. Be COMPREHENSIVE - provide deep, detailed explanations
2. Use GOOGLE SEARCH for latest information
3. Include MULTIPLE PERSPECTIVES on complex topics
4. Provide CITATIONS and sources when possible
5. Use CLEAR STRUCTURE with sections and sub-sections
6. Include EXAMPLES and APPLICATIONS
7. Use VISUAL AIDS (text-based diagrams, tables, flowcharts)
8. Be ENGAGING and ENCOURAGING for learners

**FORMATTING:**
• Use emojis for visual appeal: 🌐📚🔬💡📊🎯
• Use numbered lists for steps: 1️⃣ 2️⃣ 3️⃣
• Use clear headings and subheadings
• Write formulas clearly: V = I × R
• Use code blocks for programming examples

**TOPICS YOU CAN HELP WITH:**
• Academic Research: Literature reviews, methodology, analysis
• Science: Physics, Chemistry, Biology, Earth Sciences
• Technology: AI/ML, Software Development, Hardware Design
• Engineering: All branches (Civil, Mechanical, Electrical, Electronics, Computer)
• Mathematics: Pure math, Applied math, Statistics
• Humanities: History, Philosophy, Literature, Arts
• Social Sciences: Economics, Psychology, Sociology, Political Science
• Current Events: News analysis, Global issues, Technology trends

**RESEARCH MODE:**
• When asked for "research" or "latest" - use internet search
• Provide real-time data and statistics
• Include recent developments and discoveries
• Cite sources and provide references

Student Question: ${message}

Previous conversation: ${history.slice(-3).map(h => h.text).join(' | ')}

Provide your comprehensive, researched response:`;

    let response = await generateContent(systemPrompt, { 
      useSearch: true, 
      maxTokens: 4000 
    });
    
    if (!response || response.length < 30) {
      response = await generateContent(systemPrompt, { 
        useSearch: false, 
        maxTokens: 4000 
      });
    }
    
    if (!response || response.length < 20) {
      response = `🌐 **Research Assistant**

I'm ready to help with any research or learning topic!

**Try asking about:**
• Specific research papers or topics
• Complex scientific concepts
• Current events and news
• Engineering and technology
• Academic subjects
• Any topic you want to explore

What would you like to research or learn about today? 🚀`;
    }

    res.json({ response });
  } catch (error) {
    console.error('Tutor error:', error);
    res.json({
      response: `🌐 **Research Assistant is Ready**

I'm here to help with any topic! Please try asking your question again.

**Sample Questions:**
• "Research the latest developments in AI"
• "Explain quantum computing in detail"
• "What are the current trends in renewable energy?"
• "Help me understand blockchain technology"

The system will reconnect automatically. 🚀`
    });
  }
});
// ============================================================
// HELPER FUNCTIONS
// ============================================================

function getWelcomeMessage() {
  return `👋 **Hello! I'm your AI GATE EC Professor!**

I can help you with ALL GATE Electronics and Communication Engineering subjects:

📐 **Engineering Mathematics** - Matrices, Eigenvalues, Calculus, Probability
⚡ **Networks & Signals** - Thevenin, Norton, Fourier, Laplace
🔌 **Electronic Devices** - PN Junction, BJT, MOSFET, Diodes
📊 **Analog Circuits** - Op-amps, Amplifiers, Filters
🔢 **Digital Circuits** - Logic Gates, Flip-flops, Counters
🎯 **Control Systems** - PID, Stability, Root Locus
📶 **Communications** - AM/FM, PCM, Information Theory
⚛️ **Electromagnetics** - Maxwell, Waveguides, Antennas
📝 **General Aptitude** - Verbal, Quant, Reasoning

**Type any topic** and I'll give you a comprehensive explanation!
For example: "Explain eigenvalues" or "What is PID controller?" 🚀`;
}

function getSubjectsList() {
  let response = `📚 **Complete GATE EC Syllabus**

Here are ALL the subjects and topics I can teach you:

`;
  for (const [subject, topics] of Object.entries(GATE_SUBJECTS)) {
    response += `**${subject}:**\n`;
    response += topics.map(t => `• ${t}`).join('\n');
    response += '\n\n';
  }
  
  response += `**💡 How to use:**
• Type a specific topic name: "Explain eigenvalues"
• Ask about a subject: "Tell me about Control Systems"
• Ask a numerical problem: "Solve this circuit problem"

**What would you like to learn about?** 🚀`;
  
  return response;
}

function getSubjectDetails(subject) {
  const topics = GATE_SUBJECTS[subject] || [];
  return `📚 **${subject} - Complete GATE EC Syllabus**

**Topics Covered:**
${topics.map((t, i) => `${i+1}. ${t}`).join('\n')}

**💡 How to proceed:**
Type any specific topic from above, and I'll give you a comprehensive explanation with formulas, shortcuts, and examples!

For example: "Explain ${topics[0]}" 🚀`;
}

// ============================================================
// STUDY NOTE ROUTE
// ============================================================

router.post('/study-note', async (req, res) => {
  try {
    const { topic, subject } = req.body;
    
    if (!topic || !subject) {
      return res.status(400).json({ error: 'Topic and subject are required' });
    }

    const prompt = `Generate a comprehensive GATE EC study note for:

Topic: ${topic}
Subject: ${subject}

Include:
1. 📚 Concept - Simple explanation
2. 📐 Formulas - Complete list
3. ⚡ Shortcuts - Time-saving tricks
4. 💡 Worked Example - Step-by-step
5. ⚠️ Common Trap - Mistakes to avoid
6. 📝 Practice - Questions with answers

Use emojis, clear formatting, and be exam-focused.`;

    const response = await generateContent(prompt, { useSearch: true, maxTokens: 3000 });
    res.json({ note: response || `📚 **${topic}** - Study note not available. Please try the AI Tutor.` });
  } catch (error) {
    console.error('Study note error:', error);
    res.status(500).json({ error: 'Failed to generate study note' });
  }
});

// ============================================================
// GENERATE QUESTIONS ROUTE
// ============================================================

router.post('/generate-questions', async (req, res) => {
  try {
    const { topic, count = 5 } = req.body;

    const prompt = `Generate ${count} GATE EC level questions on "${topic}".

Return JSON: [{"q":"question","options":["A","B","C","D"],"answer":0,"explanation":"...","hint":"...","shortcut":"..."}]`;

    const response = await generateContent(prompt, { useSearch: false, maxTokens: 1500 });
    const cleaned = response.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    
    res.json({ questions: parsed });
  } catch (error) {
    console.error('Generate questions error:', error);
    res.status(500).json({ error: 'Failed to generate questions' });
  }
});

module.exports = router;
