import React, { useState, useEffect } from 'react';

// Complete Mental Math Techniques with Hints
const MENTAL_TECHNIQUES = {
  "Near-100 multiply": {
    description: "Multiply numbers close to 100",
    steps: [
      "1️⃣ Find how far each number is from 100",
      "2️⃣ Cross-subtract to get first part",
      "3️⃣ Multiply distances to get last part",
      "4️⃣ Join both parts"
    ],
    hint: "If numbers are 99 and 92: 99-8=91, 1×8=08 → 9108",
    example: "99 × 92 = 9108",
    practice: "Try: 98 × 93, 97 × 96, 99 × 88"
  },
  "Squares ending in 5": {
    description: "Square numbers ending in 5",
    steps: [
      "1️⃣ Take digits before 5",
      "2️⃣ Multiply by next number",
      "3️⃣ Append 25"
    ],
    hint: "For 75²: 7×8=56, append 25 → 5625",
    example: "75² = 5625",
    practice: "Try: 45², 85², 95², 105²"
  },
  "x11 shortcut": {
    description: "Multiply any 2-digit number by 11",
    steps: [
      "1️⃣ Split the digits",
      "2️⃣ Add them",
      "3️⃣ Place sum in middle",
      "4️⃣ Carry if sum > 9"
    ],
    hint: "For 23×11: 2_3, 2+3=5 → 253",
    example: "23 × 11 = 253",
    practice: "Try: 45×11, 78×11, 92×11, 56×11"
  },
  "Percent-as-fraction": {
    description: "Convert percentages to fractions",
    steps: [
      "1️⃣ Memorize common percentage-fraction pairs",
      "2️⃣ 12.5% = 1/8",
      "3️⃣ 16.67% = 1/6",
      "4️⃣ 6.25% = 1/16",
      "5️⃣ 37.5% = 3/8",
      "6️⃣ 25% = 1/4, 75% = 3/4"
    ],
    hint: "12.5% of 64 = 64/8 = 8",
    example: "12.5% of 64 = 8",
    practice: "Try: 16.67% of 60, 37.5% of 80, 6.25% of 96"
  },
  "Fast addition": {
    description: "Add numbers quickly",
    steps: [
      "1️⃣ Round to nearest 10",
      "2️⃣ Add rounded numbers",
      "3️⃣ Adjust for rounding"
    ],
    hint: "For 47+38: 50+40=90, adjust -5 = 85",
    example: "47 + 38 = 85",
    practice: "Try: 56+47, 78+34, 92+67, 45+39"
  },
  "Fast subtraction": {
    description: "Subtract numbers quickly",
    steps: [
      "1️⃣ Round to nearest 10",
      "2️⃣ Subtract rounded numbers",
      "3️⃣ Adjust for rounding"
    ],
    hint: "For 93-47: 90-50=40, adjust +6 = 46",
    example: "93 - 47 = 46",
    practice: "Try: 85-38, 72-46, 94-67, 81-39"
  },
  "Multiplication by 5": {
    description: "Multiply by 5 quickly",
    steps: [
      "1️⃣ Divide by 2",
      "2️⃣ Multiply by 10"
    ],
    hint: "For 36×5: 36/2=18, ×10=180",
    example: "36 × 5 = 180",
    practice: "Try: 48×5, 72×5, 84×5, 96×5"
  },
  "Multiplication by 9": {
    description: "Multiply by 9 quickly",
    steps: [
      "1️⃣ Multiply by 10",
      "2️⃣ Subtract the number"
    ],
    hint: "For 34×9: 340-34=306",
    example: "34 × 9 = 306",
    practice: "Try: 56×9, 78×9, 92×9, 67×9"
  },
  "Squares 11-20": {
    description: "Square numbers 11-20",
    steps: [
      "1️⃣ 11² = 121",
      "2️⃣ 12² = 144",
      "3️⃣ 13² = 169",
      "4️⃣ 14² = 196",
      "5️⃣ 15² = 225",
      "6️⃣ 16² = 256",
      "7️⃣ 17² = 289",
      "8️⃣ 18² = 324",
      "9️⃣ 19² = 361",
      "🔟 20² = 400"
    ],
    hint: "Memorize these! They're common in exams",
    example: "17² = 289",
    practice: "Try: 12², 14², 16², 18², 20²"
  },
  "Division by 5": {
    description: "Divide by 5 quickly",
    steps: [
      "1️⃣ Multiply by 2",
      "2️⃣ Divide by 10"
    ],
    hint: "For 180÷5: 180×2=360, ÷10=36",
    example: "180 ÷ 5 = 36",
    practice: "Try: 240÷5, 360÷5, 480÷5, 600÷5"
  }
};

const SpeedTrain = () => {
  const [mode, setMode] = useState('mental');
  const [drillType, setDrillType] = useState('Near-100 multiply');
  const [problem, setProblem] = useState(null);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [streak, setStreak] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [showSteps, setShowSteps] = useState(false);

  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [box, setBox] = useState({});
  const [ready, setReady] = useState(false);

  // Formula flashcards
  const formulaCards = [
    { front: "Eigenvalue equation", back: "det(A - λI) = 0", subject: "Engineering Mathematics" },
    { front: "Rank-nullity theorem", back: "rank(A) + nullity(A) = n", subject: "Engineering Mathematics" },
    { front: "Taylor series", back: "f(x) = Σ fⁿ(a)/n! × (x-a)ⁿ", subject: "Engineering Mathematics" },
    { front: "Ohm's law", back: "V = I × R", subject: "Networks, Signals and Systems" },
    { front: "Resonant frequency", back: "f₀ = 1/(2π√LC)", subject: "Networks, Signals and Systems" },
    { front: "BJT current relation", back: "IC = β × IB", subject: "Electronic Devices" },
    { front: "MOSFET saturation", back: "ID = ½×k×(VGS-VTH)²", subject: "Electronic Devices" },
    { front: "Op-amp inverting", back: "Vout/Vin = -Rf/Rin", subject: "Analog Circuits" },
    { front: "Op-amp non-inverting", back: "Vout/Vin = 1+Rf/Rin", subject: "Analog Circuits" },
    { front: "de Morgan's theorem", back: "(A+B)' = A'·B'", subject: "Digital Circuits" },
    { front: "AM bandwidth", back: "BW = 2 × fm", subject: "Communications" },
    { front: "Channel capacity", back: "C = B × log₂(1+S/N)", subject: "Communications" },
    { front: "Free space impedance", back: "η₀ = 377 Ω", subject: "Electromagnetics" },
    { front: "Reflection coefficient", back: "Γ = (ZL-Z0)/(ZL+Z0)", subject: "Electromagnetics" },
    { front: "Skin depth", back: "δ = √(2/(ω×μ×σ))", subject: "Electromagnetics" },
    { front: "12.5%", back: "= 1/8", subject: "General Aptitude" },
    { front: "16.67%", back: "= 1/6", subject: "General Aptitude" },
    { front: "6.25%", back: "= 1/16", subject: "General Aptitude" },
    { front: "37.5%", back: "= 3/8", subject: "General Aptitude" },
    { front: "Simple interest", back: "SI = (P×R×T)/100", subject: "General Aptitude" },
    { front: "Compound interest", back: "A = P(1+r/n)^(nt)", subject: "General Aptitude" },
    { front: "Speed", back: "Speed = Distance/Time", subject: "General Aptitude" }
  ];

  useEffect(() => {
    generateProblem(drillType);
  }, [drillType]);

  const generateProblem = (type) => {
    const r = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    let prob = { text: '', answer: 0, hint: '', steps: [], practice: '', type: type };

    switch(type) {
      case 'Near-100 multiply':
        const a = r(88, 99), b = r(88, 99);
        const da = 100 - a, db = 100 - b;
        prob.text = `${a} × ${b}`;
        prob.answer = a * b;
        prob.hint = `💡 ${a} is ${da} below 100, ${b} is ${db} below 100. Cross-subtract: ${a}-${db}=${a-db}. Multiply: ${da}×${db}=${da*db}.`;
        prob.steps = [
          `Step 1: ${a} is ${da} below 100, ${b} is ${db} below 100`,
          `Step 2: Cross-subtract: ${a} - ${db} = ${a-db}`,
          `Step 3: Multiply distances: ${da} × ${db} = ${da*db}`,
          `Step 4: Join: ${a-db}${String(da*db).padStart(2,'0')} = ${a*b}`
        ];
        prob.practice = `Try: 98×93, 97×96, 99×88`;
        break;
      
      case 'Squares ending in 5':
        const n5 = r(1, 12) * 10 + 5;
        const lead5 = Math.floor(n5 / 10);
        prob.text = `${n5}²`;
        prob.answer = n5 * n5;
        prob.hint = `💡 Digits before 5: ${lead5}. ${lead5} × ${lead5+1} = ${lead5*(lead5+1)}. Append 25.`;
        prob.steps = [
          `Step 1: Digits before 5: ${lead5}`,
          `Step 2: ${lead5} × ${lead5+1} = ${lead5*(lead5+1)}`,
          `Step 3: Append 25 → ${lead5*(lead5+1)}25 = ${n5*n5}`
        ];
        prob.practice = `Try: 45², 85², 95², 105²`;
        break;
      
      case 'x11 shortcut':
        const n11 = r(21, 98);
        const d1 = Math.floor(n11 / 10), d2 = n11 % 10, mid = d1 + d2;
        const carry = mid >= 10 ? ' (carry 1)' : '';
        prob.text = `${n11} × 11`;
        prob.answer = n11 * 11;
        prob.hint = `💡 Split ${n11}: ${d1} and ${d2}. Add: ${d1}+${d2}=${mid}${carry}.`;
        prob.steps = [
          `Step 1: Split ${n11}: ${d1} and ${d2}`,
          `Step 2: Add: ${d1} + ${d2} = ${mid}`,
          `Step 3: Insert sum in middle${carry}: ${d1}${mid}${d2} = ${n11*11}`
        ];
        prob.practice = `Try: 45×11, 78×11, 92×11, 56×11`;
        break;
      
      case 'Percent-as-fraction':
        const fracs = [[12.5, 8], [16.67, 6], [6.25, 16], [37.5, 8], [25, 4], [75, 4]];
        const [pct, denom] = fracs[r(0, fracs.length - 1)];
        const base = r(2, 20) * denom;
        prob.text = `${pct}% of ${base}`;
        prob.answer = Math.round((pct / 100) * base);
        prob.hint = `💡 ${pct}% = ${pct === 12.5 ? '1/8' : pct === 16.67 ? '1/6' : pct === 6.25 ? '1/16' : pct === 37.5 ? '3/8' : pct === 25 ? '1/4' : '3/4'}`;
        prob.steps = [
          `Step 1: ${pct}% = ${pct === 12.5 ? '1/8' : pct === 16.67 ? '1/6' : pct === 6.25 ? '1/16' : pct === 37.5 ? '3/8' : pct === 25 ? '1/4' : '3/4'}`,
          `Step 2: ${base} ÷ ${denom} = ${base/denom}`,
          `Step 3: ${base/denom} × ${pct === 37.5 ? 3 : pct === 75 ? 3 : 1} = ${Math.round((pct/100)*base)}`
        ];
        prob.practice = `Try: ${pct}% of ${base*2}, ${pct}% of ${Math.round(base*1.5)}`;
        break;
      
      case 'Fast addition':
        const a_add = r(12, 99), b_add = r(12, 99);
        const roundB = Math.round(b_add / 10) * 10;
        prob.text = `${a_add} + ${b_add}`;
        prob.answer = a_add + b_add;
        prob.hint = `💡 Round ${b_add} to ${roundB}. ${a_add}+${roundB}=${a_add+roundB}. Adjust by ${Math.abs(roundB-b_add)}.`;
        prob.steps = [
          `Step 1: Round ${b_add} to ${roundB}`,
          `Step 2: ${a_add} + ${roundB} = ${a_add+roundB}`,
          `Step 3: Adjust by ${Math.abs(roundB-b_add)} → ${a_add+b_add}`
        ];
        prob.practice = `Try: 56+47, 78+34, 92+67, 45+39`;
        break;
      
      case 'Fast subtraction':
        const a_sub = r(12, 99), b_sub = r(12, 99);
        const roundB_sub = Math.round(b_sub / 10) * 10;
        prob.text = `${a_sub} - ${b_sub}`;
        prob.answer = a_sub - b_sub;
        prob.hint = `💡 Round ${b_sub} to ${roundB_sub}. ${a_sub}-${roundB_sub}=${a_sub-roundB_sub}. Adjust by ${Math.abs(roundB_sub-b_sub)}.`;
        prob.steps = [
          `Step 1: Round ${b_sub} to ${roundB_sub}`,
          `Step 2: ${a_sub} - ${roundB_sub} = ${a_sub-roundB_sub}`,
          `Step 3: Adjust by ${Math.abs(roundB_sub-b_sub)} → ${a_sub-b_sub}`
        ];
        prob.practice = `Try: 85-38, 72-46, 94-67, 81-39`;
        break;
      
      default:
        prob.text = '12 × 15';
        prob.answer = 180;
        prob.hint = '💡 12×10=120, 12×5=60, 120+60=180';
        prob.steps = ['Step 1: 12×10=120', 'Step 2: 12×5=60', 'Step 3: 120+60=180'];
        prob.practice = 'Try: 14×16, 18×12, 22×15';
    }
    setProblem(prob);
    setInput('');
    setFeedback(null);
    setShowHint(false);
    setShowSteps(false);
  };

  const checkAnswer = () => {
    const val = parseFloat(input);
    if (isNaN(val)) {
      setFeedback('⚠️ Please enter a valid number');
      return;
    }
    setTotalAttempts(prev => prev + 1);
    if (val === problem.answer) {
      setFeedback('✅ Correct! 🎉');
      setStreak(prev => prev + 1);
      setTotalCorrect(prev => prev + 1);
      setTimeout(() => generateProblem(drillType), 1000);
    } else {
      setFeedback(`❌ Try again. Hint: ${problem.hint}`);
      setStreak(0);
    }
  };

  const markCard = (known) => {
    setBox({ ...box, [cardIdx]: known ? 3 : 1 });
    setFlipped(false);
    setCardIdx((i) => (i + 1) % formulaCards.length);
  };

  const card = formulaCards[cardIdx];
  const dueCount = formulaCards.filter((_, i) => (box[i] || 1) < 3).length;

  const techniqueNames = Object.keys(MENTAL_TECHNIQUES);

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <h2 style={{ color: '#E7F2EC', marginBottom: 4 }}>⚡ Speed Training</h2>
      <p style={{ color: '#94A3B8', marginBottom: 20 }}>
        Mental Math Techniques + Formula Flashcards for GATE EC
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          onClick={() => setMode('mental')}
          style={{
            padding: '8px 16px',
            borderRadius: 6,
            border: mode === 'mental' ? '2px solid #6FE8A8' : '1px solid #1F3830',
            background: mode === 'mental' ? 'rgba(111,232,168,0.12)' : 'transparent',
            color: mode === 'mental' ? '#6FE8A8' : '#94A3B8',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: mode === 'mental' ? 600 : 400
          }}
        >
          🧮 Mental Math
        </button>
        <button
          onClick={() => setMode('cards')}
          style={{
            padding: '8px 16px',
            borderRadius: 6,
            border: mode === 'cards' ? '2px solid #6FE8A8' : '1px solid #1F3830',
            background: mode === 'cards' ? 'rgba(111,232,168,0.12)' : 'transparent',
            color: mode === 'cards' ? '#6FE8A8' : '#94A3B8',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: mode === 'cards' ? 600 : 400
          }}
        >
          🃏 Flashcards
        </button>
      </div>

      {mode === 'mental' && (
        <>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
            {techniqueNames.map((name) => (
              <button
                key={name}
                onClick={() => { setDrillType(name); generateProblem(name); }}
                style={{
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: drillType === name ? '2px solid #6FE8A8' : '1px solid #1F3830',
                  background: drillType === name ? 'rgba(111,232,168,0.12)' : 'transparent',
                  color: drillType === name ? '#6FE8A8' : '#94A3B8',
                  cursor: 'pointer',
                  fontSize: 11
                }}
              >
                {name}
              </button>
            ))}
          </div>

          <div style={{ background: '#101E19', border: '1px solid #1F3830', borderRadius: 10, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ color: '#7FA898', fontSize: 12 }}>
                🔥 Streak: {streak}
              </div>
              <div style={{ color: '#7FA898', fontSize: 12 }}>
                📊 Accuracy: {totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0}%
              </div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: 4 }}>
              <div style={{ color: '#7FA898', fontSize: 11, marginBottom: 4 }}>
                {drillType}
              </div>
              <div style={{ fontSize: 32, color: '#E7F2EC', fontWeight: 700, fontFamily: 'monospace' }}>
                {problem?.text || 'Loading...'}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 16 }}>
              <input
                type="number"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
                placeholder="Answer"
                style={{
                  width: 140,
                  padding: '10px 14px',
                  background: '#0B1512',
                  border: feedback?.includes('Correct') ? '2px solid #6FE8A8' : feedback?.includes('Try again') ? '2px solid #FF6B6B' : '1px solid #1F3830',
                  borderRadius: 6,
                  color: '#E7F2EC',
                  fontSize: 16,
                  textAlign: 'center',
                  outline: 'none'
                }}
              />
              <button
                onClick={checkAnswer}
                style={{
                  padding: '10px 20px',
                  background: '#6FE8A8',
                  color: '#0B1512',
                  border: 'none',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                Check
              </button>
              <button
                onClick={() => setShowHint(!showHint)}
                style={{
                  padding: '10px 16px',
                  background: 'transparent',
                  border: '1px solid #2C4A3C',
                  borderRadius: 6,
                  color: '#FFB454',
                  cursor: 'pointer'
                }}
              >
                💡 Hint
              </button>
              <button
                onClick={() => setShowSteps(!showSteps)}
                style={{
                  padding: '10px 16px',
                  background: 'transparent',
                  border: '1px solid #2C4A3C',
                  borderRadius: 6,
                  color: '#7EE787',
                  cursor: 'pointer'
                }}
              >
                📝 Steps
              </button>
              <button
                onClick={() => generateProblem(drillType)}
                style={{
                  padding: '10px 16px',
                  background: 'transparent',
                  border: '1px solid #1F3830',
                  borderRadius: 6,
                  color: '#94A3B8',
                  cursor: 'pointer'
                }}
              >
                🔄 Skip
              </button>
            </div>

            {feedback && (
              <div style={{
                marginTop: 12,
                padding: 10,
                borderRadius: 6,
                textAlign: 'center',
                color: feedback.includes('Correct') ? '#6FE8A8' : '#FF6B6B',
                fontSize: 14,
                fontWeight: feedback.includes('Correct') ? 400 : 600
              }}>
                {feedback}
              </div>
            )}

            {showHint && problem?.hint && (
              <div style={{
                marginTop: 8,
                padding: 12,
                background: '#0B1512',
                borderRadius: 6,
                color: '#FFB454',
                fontSize: 13,
                lineHeight: 1.7
              }}>
                {problem.hint}
              </div>
            )}

            {showSteps && problem?.steps && (
              <div style={{
                marginTop: 8,
                padding: 12,
                background: '#0B1512',
                borderRadius: 6,
                color: '#C9DDD3',
                fontSize: 13,
                lineHeight: 1.8,
                borderLeft: '3px solid #6FE8A8'
              }}>
                {problem.steps.map((step, i) => (
                  <div key={i}>{step}</div>
                ))}
                {problem.practice && (
                  <div style={{ marginTop: 6, color: '#7FA898' }}>
                    📝 {problem.practice}
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {mode === 'cards' && (
        <div style={{ background: '#101E19', border: '1px solid #1F3830', borderRadius: 10, padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ color: '#7FA898', fontSize: 12 }}>
              Card {cardIdx + 1} of {formulaCards.length}
            </span>
            <span style={{ color: '#7FA898', fontSize: 12 }}>
              📊 {dueCount} need practice
            </span>
          </div>

          <div
            onClick={() => setFlipped(!flipped)}
            style={{
              cursor: 'pointer',
              minHeight: 120,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#0B1512',
              border: '1px solid #2C4A3C',
              borderRadius: 8,
              padding: 24,
              marginBottom: 14,
              transition: 'all 0.3s'
            }}
          >
            <div style={{ color: '#7FA898', fontSize: 11, marginBottom: 8 }}>
              {card.subject}
            </div>
            <div style={{
              color: flipped ? '#6FE8A8' : '#E7F2EC',
              fontSize: flipped ? 18 : 20,
              fontFamily: flipped ? 'monospace' : 'system-ui',
              textAlign: 'center',
              fontWeight: flipped ? 400 : 600
            }}>
              {flipped ? card.back : card.front}
            </div>
            {!flipped && (
              <div style={{ color: '#7FA898', fontSize: 11, marginTop: 12 }}>
                👆 Tap to reveal answer
              </div>
            )}
          </div>

          {flipped && (
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button
                onClick={() => markCard(false)}
                style={{
                  padding: '8px 20px',
                  borderRadius: 6,
                  border: '1px solid #FF6B6B',
                  background: 'transparent',
                  color: '#FF6B6B',
                  cursor: 'pointer',
                  fontSize: 13
                }}
              >
                🔄 Still shaky
              </button>
              <button
                onClick={() => markCard(true)}
                style={{
                  padding: '8px 20px',
                  borderRadius: 6,
                  border: 'none',
                  background: '#6FE8A8',
                  color: '#0B1512',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 600
                }}
              >
                ✓ Knew it
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SpeedTrain;