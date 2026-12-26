import React, { useState } from 'react';
import { recordWeakTopic } from '../utils/progressStore.mjs';

const practiceQuestions = {
  "Engineering Mathematics": [
    { 
      q: "The eigenvalues of a triangular matrix are:", 
      options: ["The sum of each row", "The diagonal entries", "Always zero", "The determinant repeated"], 
      answer: 1, 
      explain: "For triangular matrices, eigenvalues sit directly on the diagonal. This is a fundamental property that saves time in GATE exams.",
      hint: "Think about what makes triangular matrices special - what do you know about their determinant and diagonal elements?",
      shortcut: "For any triangular matrix, just read the diagonal entries - they are your eigenvalues!"
    },
    { 
      q: "If A is a 3x3 matrix with rank 2, the dimension of its null space is:", 
      options: ["0", "1", "2", "3"], 
      answer: 1, 
      explain: "Rank-nullity theorem: nullity = n - rank = 3 - 2 = 1. This is a direct application of one of the most important theorems in linear algebra.",
      hint: "Remember the rank-nullity theorem: rank(A) + nullity(A) = number of columns",
      shortcut: "nullity = n - rank, so for 3x3 matrix with rank 2, nullity = 1"
    },
    {
      q: "The Cauchy-Riemann equations are a necessary condition for a complex function to be:",
      options: ["Continuous", "Analytic", "Bounded", "Periodic"],
      answer: 1,
      explain: "A function satisfying CR equations (with continuous partials) is analytic. This is the foundation of complex analysis.",
      hint: "What type of function has both real and imaginary parts that satisfy these equations?",
      shortcut: "CR equations: du/dx = dv/dy and du/dy = -dv/dx → Analytic functions"
    }
  ],
  "Networks, Signals and Systems": [
    {
      q: "In a purely resistive circuit driven by a sinusoidal source, the current and voltage are:",
      options: ["90 degrees out of phase", "In phase", "180 degrees out of phase", "45 degrees out of phase"],
      answer: 1,
      explain: "Resistors have no reactive component, so voltage and current stay in phase. Phase difference = 0°.",
      hint: "What is the phase relationship between voltage and current for a resistor?",
      shortcut: "Resistor = in phase (0°), Inductor = current lags (-90°), Capacitor = current leads (+90°)"
    },
    {
      q: "Thevenin's theorem replaces a linear two-terminal network with:",
      options: ["A current source in parallel with a resistor", "A voltage source in series with a resistor", "Two voltage sources", "A pure resistor only"],
      answer: 1,
      explain: "Thevenin equivalent = Vth in series with Rth across the terminals. This simplifies complex circuits.",
      hint: "Think about what Thevenin's theorem does - it reduces a complex circuit to its simplest equivalent",
      shortcut: "Vth = open circuit voltage, Rth = resistance seen from terminals (sources turned off)"
    }
  ],
  "Electronic Devices": [
    {
      q: "The depletion region in a PN junction forms because of:",
      options: ["Applied external voltage only", "Diffusion of majority carriers across the junction", "Thermal noise", "Recombination in the bulk"],
      answer: 1,
      explain: "Diffusion of holes and electrons across the junction leaves behind fixed ions, forming the depletion region.",
      hint: "What happens when p-type and n-type materials are brought together?",
      shortcut: "Depletion region = ions left behind after majority carriers diffuse across junction"
    }
  ],
  "Analog Circuits": [
    {
      q: "An ideal op-amp has:",
      options: ["Infinite input impedance, zero output impedance", "Zero input impedance, infinite output impedance", "Both impedances zero", "Both impedances infinite"],
      answer: 0,
      explain: "Ideal op-amps draw no input current (infinite Zin) and behave as a perfect voltage source at output (zero Zout).",
      hint: "Think about what an 'ideal' op-amp should do - no loading effect and perfect voltage output",
      shortcut: "Infinite input impedance (no current draw), Zero output impedance (perfect voltage source)"
    }
  ],
  "Digital Circuits": [
    {
      q: "A 4-bit binary number can represent how many distinct values?",
      options: ["8", "16", "32", "4"],
      answer: 1,
      explain: "2^4 = 16 distinct values (0 to 15). This is the fundamental counting principle.",
      hint: "How many values can n bits represent?",
      shortcut: "n bits can represent 2^n values"
    }
  ],
  "Control Systems": [
    {
      q: "The Routh-Hurwitz criterion determines:",
      options: ["Steady state error", "System stability from the characteristic equation", "System bandwidth", "System gain margin only"],
      answer: 1,
      explain: "It checks sign changes in the first column of the Routh array to assess stability without finding roots explicitly.",
      hint: "What does the Routh array help you determine about a system?",
      shortcut: "Count sign changes in first column → number of unstable poles"
    }
  ],
  "Communications": [
    {
      q: "In amplitude modulation, the bandwidth required is:",
      options: ["Equal to the message bandwidth", "Twice the message bandwidth", "Half the message bandwidth", "Independent of message bandwidth"],
      answer: 1,
      explain: "AM produces upper and lower sidebands, so BW = 2 × message bandwidth.",
      hint: "How many sidebands does AM produce?",
      shortcut: "AM bandwidth = 2 × fm (message frequency)"
    }
  ],
  "Electromagnetics": [
    {
      q: "Maxwell's equations predict that a time-varying magnetic field produces:",
      options: ["A static electric field", "A time-varying electric field (curl)", "No electric field", "Only a magnetic monopole"],
      answer: 1,
      explain: "Faraday's law: curl E = -dB/dt, a changing B induces a circulating E field.",
      hint: "What does Faraday's law of induction state?",
      shortcut: "Changing magnetic field → Induced electric field (Faraday's law)"
    }
  ],
  "General Aptitude": [
    {
      q: "If a train travels 60 km in 45 minutes, its speed in km/h is:",
      options: ["60", "75", "80", "90"],
      answer: 2,
      explain: "60 km / 0.75 h = 80 km/h. Convert minutes to hours first.",
      hint: "Speed = Distance / Time. Convert 45 minutes to hours.",
      shortcut: "60 km in 3/4 hour → speed = 60 × 4/3 = 80 km/h"
    },
    {
      q: "Choose the word most nearly opposite in meaning to 'Frugal':",
      options: ["Thrifty", "Extravagant", "Modest", "Careful"],
      answer: 1,
      explain: "Frugal means careful with money/resources; extravagant is its opposite.",
      hint: "What does frugal mean? Think about someone who is careful with money.",
      shortcut: "Frugal → careful with money; opposite → extravagant → spends freely"
    }
  ]
};

const Practice = () => {
  const topics = Object.keys(practiceQuestions);
  const [topic, setTopic] = useState(topics[0]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [storageWarning, setStorageWarning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showShortcut, setShowShortcut] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);

  const bank = practiceQuestions[topic] || [];
  const q = bank[idx % bank.length];

  if (!q) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>
        No questions available for this topic.
      </div>
    );
  }

  const submit = (i) => {
    if (selected !== null) return;
    setSelected(i);
    const wasCorrect = i === q.answer;
    const saved = recordWeakTopic(topic, wasCorrect);
    setStorageWarning(!saved.saved);
    setScore((s) => ({ correct: s.correct + (wasCorrect ? 1 : 0), total: s.total + 1 }));
  };

  const next = () => {
    setSelected(null);
    setShowHint(false);
    setShowShortcut(false);
    setIdx((n) => n + 1);
  };

  const changeTopic = (t) => {
    setTopic(t);
    setIdx(0);
    setSelected(null);
    setShowHint(false);
    setShowShortcut(false);
  };

  const toggleHint = () => setShowHint(!showHint);
  const toggleShortcut = () => setShowShortcut(!showShortcut);

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <h2 style={{ color: '#E7F2EC', marginBottom: 16 }}>✏️ Practice</h2>
      {storageWarning && (
        <div role="alert" style={{ marginBottom: 16, padding: '10px 14px', borderRadius: 8, border: '1px solid #765338', background: '#241D18', color: '#F4C18B', fontSize: 13 }}>
          Browser storage is unavailable. Your practice score is visible now but may not persist after you close this page.
        </div>
      )}
      
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {topics.map((t) => (
          <button
            key={t}
            onClick={() => changeTopic(t)}
            style={{
              padding: '6px 14px',
              borderRadius: 6,
              border: topic === t ? '2px solid #6FE8A8' : '1px solid #1F3830',
              background: topic === t ? 'rgba(111,232,168,0.12)' : 'transparent',
              color: topic === t ? '#6FE8A8' : '#94A3B8',
              cursor: 'pointer',
              fontSize: 13
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ background: '#101E19', border: '1px solid #1F3830', borderRadius: 10, padding: 20 }}>
        <div style={{ color: '#7FA898', fontSize: 12, marginBottom: 8 }}>
          {topic} • Question {(idx % bank.length) + 1} of {bank.length} • Score {score.correct}/{score.total}
        </div>
        
        <div style={{ color: '#E7F2EC', fontSize: 16, marginBottom: 16, lineHeight: 1.6 }}>
          {q.q}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {q.options.map((opt, i) => {
            let bg = '#0B1512', border = '#1F3830', color = '#C9DDD3';
            if (selected !== null) {
              if (i === q.answer) { bg = '#16281F'; border = '#6FE8A8'; color = '#6FE8A8'; }
              else if (i === selected) { bg = '#2A1616'; border = '#FF6B6B'; color = '#FF6B6B'; }
            }
            return (
              <button
                key={i}
                onClick={() => submit(i)}
                style={{
                  textAlign: 'left',
                  background: bg,
                  border: `1px solid ${border}`,
                  color,
                  borderRadius: 6,
                  padding: '10px 14px',
                  cursor: selected === null ? 'pointer' : 'default',
                  fontSize: 14,
                  transition: 'all 0.2s'
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>
        
        {selected !== null && (
          <div style={{ marginTop: 12, padding: 12, background: '#0B1512', borderRadius: 6, color: '#7FA898', fontSize: 13, lineHeight: 1.6 }}>
            <strong>Explanation:</strong> {q.explain}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          {selected === null && (
            <button
              onClick={toggleHint}
              style={{
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid #2C4A3C',
                background: 'transparent',
                color: '#FFB454',
                cursor: 'pointer',
                fontSize: 12
              }}
            >
              {showHint ? 'Hide Hint' : '💡 Hint'}
            </button>
          )}
          
          {selected !== null && q.shortcut && (
            <button
              onClick={toggleShortcut}
              style={{
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid #2C4A3C',
                background: 'transparent',
                color: '#6FE8A8',
                cursor: 'pointer',
                fontSize: 12
              }}
            >
              {showShortcut ? 'Hide Shortcut' : '⚡ GATE Shortcut'}
            </button>
          )}
          
          {selected !== null && (
            <button onClick={next} style={{
              padding: '8px 20px',
              background: '#6FE8A8',
              color: '#0B1512',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 14
            }}>
              Next Question →
            </button>
          )}
        </div>

        {showHint && selected === null && (
          <div style={{ marginTop: 8, padding: 10, background: '#0B1512', borderRadius: 6, color: '#FFB454', fontSize: 13, lineHeight: 1.6 }}>
            💡 {q.hint}
          </div>
        )}

        {showShortcut && selected !== null && q.shortcut && (
          <div style={{ marginTop: 8, padding: 10, background: '#0B1512', borderRadius: 6, color: '#6FE8A8', fontSize: 13, lineHeight: 1.6 }}>
            ⚡ {q.shortcut}
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;