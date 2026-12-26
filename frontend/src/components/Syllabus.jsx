import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { STUDY_NOTES } from '../data/gateKnowledgeBase';
const syllabusData = [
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

const Syllabus = () => {
  const [checked, setChecked] = useState({});
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [studyNote, setStudyNote] = useState({});
  const [loadingNote, setLoadingNote] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await axios.get('/api/progress');
        if (response.data && response.data.syllabusChecked) {
          setChecked(response.data.syllabusChecked);
        }
      } catch (error) {
        console.error('Error fetching syllabus progress:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  const toggleTopic = async (key) => {
    const newChecked = { ...checked, [key]: !checked[key] };
    setChecked(newChecked);
    
    try {
      await axios.post('/api/progress/syllabus', { topicKey: key, checked: newChecked[key] });
    } catch (error) {
      console.error('Error updating syllabus:', error);
    }
  };

  const generateStudyNote = async (topic, subject) => {
    const key = `${subject}|${topic}`;
    setExpandedTopic(key);
    setLoadingNote(prev => ({ ...prev, [key]: true }));
// Check if we have built-in study note
if (STUDY_NOTES[topic]) {
  setStudyNote(prev => ({ ...prev, [key]: STUDY_NOTES[topic] }));
  setLoadingNote(prev => ({ ...prev, [key]: false }));
  return;
}
    
    try {
      const response = await axios.post('/api/ai/study-note', { topic, subject });
      setStudyNote(prev => ({ ...prev, [key]: response.data.note }));
    } catch (error) {
      console.error('Error generating study note:', error);
      setStudyNote(prev => ({ 
        ...prev, 
        [key]: `Sorry, I couldn't generate a study note for "${topic}" right now. Please try again later or ask the AI Tutor for help.` 
      }));
    } finally {
      setLoadingNote(prev => ({ ...prev, [key]: false }));
    }
  };

  if (loading) {
    return <div style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>Loading syllabus...</div>;
  }

  const totalTopics = syllabusData.reduce((sum, s) => sum + s.topics.length, 0);
  const completed = Object.values(checked).filter(v => v).length;
  const progress = Math.round((completed / totalTopics) * 100);

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ color: '#E7F2EC' }}>📚 Syllabus</h2>
        <div style={{ color: '#94A3B8', fontSize: 14 }}>
          Progress: {progress}% ({completed}/{totalTopics})
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {syllabusData.map((subject) => {
          const subjectDone = subject.topics.filter(t => checked[`${subject.subject}|${t}`]).length;
          const subjectPct = Math.round((subjectDone / subject.topics.length) * 100);
          
          return (
            <div key={subject.subject} style={{
              background: '#101E19',
              border: '1px solid #1F3830',
              borderRadius: 10,
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'rgba(111,232,168,0.05)'
              }}>
                <div>
                  <div style={{ color: '#E7F2EC', fontWeight: 600, fontSize: 15 }}>{subject.subject}</div>
                  <div style={{ color: '#7FA898', fontSize: 11 }}>
                    weight ~{subject.weight} marks · phase {subject.phase || 1} · {subjectDone}/{subject.topics.length} done
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 80, height: 4, background: '#1F3830', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ width: `${subjectPct}%`, height: '100%', background: '#6FE8A8' }} />
                  </div>
                  <span style={{ color: '#7FA898', fontSize: 12 }}>{subjectPct}%</span>
                </div>
              </div>
              
              <div style={{ padding: '8px 16px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {subject.topics.map((topic) => {
                  const key = `${subject.subject}|${topic}`;
                  const isExpanded = expandedTopic === key;
                  const note = studyNote[key];
                  const isLoading = loadingNote[key];
                  
                  return (
                    <div key={key} style={{ borderBottom: '1px solid #16241f', paddingBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <input
                          type="checkbox"
                          checked={!!checked[key]}
                          onChange={() => toggleTopic(key)}
                          style={{ accentColor: '#6FE8A8', width: 16, height: 16, cursor: 'pointer' }}
                        />
                        <label 
                          onClick={() => toggleTopic(key)}
                          style={{
                            flex: 1,
                            color: checked[key] ? '#7FA898' : '#C9DDD3',
                            fontSize: 13,
                            textDecoration: checked[key] ? 'line-through' : 'none',
                            cursor: 'pointer'
                          }}
                        >
                          {topic}
                        </label>
                        <button
                          onClick={() => {
                            if (isExpanded) {
                              setExpandedTopic(null);
                            } else {
                              generateStudyNote(topic, subject.subject);
                            }
                          }}
                          style={{
                            padding: '4px 12px',
                            background: 'transparent',
                            border: '1px solid #2C4A3C',
                            borderRadius: 6,
                            color: '#6FE8A8',
                            cursor: 'pointer',
                            fontSize: 11,
                            flexShrink: 0
                          }}
                        >
                          {isExpanded ? 'Hide' : 'Full study note'}
                        </button>
                      </div>
                      
                      {isExpanded && (
                        <div style={{
                          marginTop: 8,
                          marginLeft: 28,
                          padding: 14,
                          background: '#0B1512',
                          borderRadius: 6,
                          color: '#C9DDD3',
                          fontSize: 13,
                          lineHeight: 1.7,
                          whiteSpace: 'pre-wrap'
                        }}>
                          {isLoading ? '⏳ Generating comprehensive study note with examples and shortcuts...' : note || 'Click "Full study note" to generate AI-powered explanation.'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Syllabus;