const express = require('express');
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
      return res.json({ response: getWelcomeMessage() });
    }

    const lower = message.toLowerCase().trim();

    // Check for greetings
    const greetings = ['hi', 'hello', 'hey', 'good morning', 'good evening', 'how are you', 'what\'s up', 'namaste'];
    if (greetings.some(g => lower === g || lower.startsWith(g))) {
      return res.json({ response: getWelcomeMessage() });
    }

    // Check for subject list requests
    if (lower.includes('list') || lower.includes('subjects') || lower.includes('topics') || 
        lower.includes('what do you') || lower.includes('can you teach') || 
        lower.includes('gate subjects') || lower.includes('syllabus')) {
      return res.json({ response: getSubjectsList() });
    }

    // Check for specific subject questions
    const subjectKeywords = {
      'mathematics': 'Engineering Mathematics',
      'engineering mathematics': 'Engineering Mathematics',
      'networks': 'Networks, Signals and Systems',
      'signals': 'Networks, Signals and Systems',
      'systems': 'Networks, Signals and Systems',
      'electronic devices': 'Electronic Devices',
      'electronic': 'Electronic Devices',
      'analog': 'Analog Circuits',
      'digital': 'Digital Circuits',
      'control': 'Control Systems',
      'communications': 'Communications',
      'communication': 'Communications',
      'electromagnetics': 'Electromagnetics',
      'electromagnetic': 'Electromagnetics',
      'aptitude': 'General Aptitude',
      'general aptitude': 'General Aptitude',
      'verbal': 'General Aptitude',
      'quantitative': 'General Aptitude',
      'reasoning': 'General Aptitude'
    };

    let foundSubject = null;
    for (const [key, subject] of Object.entries(subjectKeywords)) {
      if (lower.includes(key)) {
        foundSubject = subject;
        break;
      }
    }

    if (foundSubject) {
      return res.json({ response: getSubjectDetails(foundSubject) });
    }

    // Check for specific topics - use Gemini with search
    const topicKeywords = {
      'eigenvalue': 'Eigenvalues',
      'matrix': 'Matrices',
      'thevenin': 'Thevenin\'s Theorem',
      'norton': 'Norton\'s Theorem',
      'bjt': 'BJT',
      'mosfet': 'MOSFET',
      'opamp': 'Operational Amplifier',
      'pid': 'PID Controller',
      'root locus': 'Root Locus',
      'bode': 'Bode Plot',
      'waveguide': 'Waveguides',
      'maxwell': 'Maxwell\'s Equations',
      'fourier': 'Fourier Transform',
      'laplace': 'Laplace Transform',
      'z-transform': 'Z-Transform',
      'sampling': 'Sampling Theorem',
      'modulation': 'Modulation',
      'amplifier': 'Amplifier',
      'filter': 'Filter',
      'oscillator': 'Oscillator',
      'counter': 'Counter',
      'flip-flop': 'Flip-Flop',
      'probability': 'Probability',
      'permutation': 'Permutations',
      'combination': 'Combinations',
      'percentage': 'Percentages',
      'profit': 'Profit & Loss',
      'interest': 'Interest',
      'syllogism': 'Syllogisms',
      'grammar': 'Grammar'
    };

    let foundTopic = null;
    for (const [key, topic] of Object.entries(topicKeywords)) {
      if (lower.includes(key)) {
        foundTopic = topic;
        break;
      }
    }

    if (foundTopic) {
      const prompt = `You are a GATE expert professor. Provide a COMPREHENSIVE explanation for the topic: "${foundTopic}".

**MUST INCLUDE:**
1. 📚 Core Concept - Simple explanation with real-world analogy
2. 📐 Key Formulas - All important formulas with variable definitions
3. ⚡ GATE Shortcuts - Time-saving tricks
4. 💡 Worked Example - Step-by-step numerical solution
5. ⚠️ Common Trap - Mistakes to avoid
6. 📝 Practice Question - With answer
7. 🔍 Latest Updates - Any recent changes or developments

**Use Google Search for the latest information.**
**Be detailed and exam-focused. Use emojis and clear formatting.**

Topic: ${foundTopic}`;

      // Use generateWithSearch for real-time information
      let response = await generateWithSearch(prompt, { useSearch: true, maxTokens: 3000 });
      
      if (!response || response.length < 30) {
        response = await generateContent(prompt, { useSearch: true, maxTokens: 3000 });
      }
      
      if (!response || response.length < 30) {
        response = `📚 **${foundTopic} - GATE EC Topic**

I'm preparing a detailed explanation for you. Please try again in a moment, or ask about a specific aspect of this topic.

💡 **Quick Question:** What specific part of ${foundTopic} would you like to understand better?`;
      }
      
      return res.json({ response });
    }

    // General question - use Gemini with search
    const systemPrompt = `You are an expert GATE Electronics and Communication Engineering tutor.

**STUDENT QUESTION:** ${message}

**YOUR RESPONSE MUST:**
1. Be DIRECTLY relevant to the question asked
2. Provide CLEAR, understandable explanations
3. Include formulas with variable definitions
4. Use emojis for visual clarity: 📚🎯📐⚡💡📊⚠️
5. Use numbered steps: 1️⃣ 2️⃣ 3️⃣
6. Write formulas clearly: V = I × R
7. Be COMPREHENSIVE and exam-focused
8. Use Google Search for the latest information

**If the question is about a specific topic, explain it thoroughly.
If it's a general question, ask for clarification.**

Provide your helpful, detailed response:`;

    let response = await generateWithSearch(systemPrompt, { useSearch: true, maxTokens: 3000 });
    
    if (!response || response.length < 20) {
      response = await generateContent(systemPrompt, { useSearch: true, maxTokens: 3000 });
    }
    
    if (!response || response.length < 20) {
      response = `📚 **Thank you for your question!**

I want to give you the best possible answer. Could you please be more specific about:

**Which topic are you asking about?**
• Engineering Mathematics
• Networks, Signals and Systems  
• Electronic Devices
• Analog Circuits
• Digital Circuits
• Control Systems
• Communications
• Electromagnetics
• General Aptitude

**Or ask a specific question like:**
• "Explain eigenvalues with examples"
• "What is Thevenin's theorem?"
• "How does a PID controller work?"

I'll give you a complete, exam-focused explanation! 🚀`;
    }

    res.json({ response });
  } catch (error) {
    console.error('Tutor error:', error);
    res.json({
      response: `📚 **I apologize, but I encountered an issue.**

Please try again or ask a specific GATE EC topic like:
• "Explain eigenvalues"
• "What is Thevenin's theorem?"
• "How does a PID controller work?"

I'm here to help you with your GATE EC preparation! 🚀`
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