import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const Tutor = () => {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      text: `👋 **Hello! I'm your AI GATE EC Professor!**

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
For example: "Explain eigenvalues" or "What is PID controller?" 🚀`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    
    const userMessage = { role: 'user', text: input };
    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post('/api/ai/tutor', {
        message: input,
        history: [...messages, userMessage]
      });
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: response.data.response || 'I\'m here to help! Could you please rephrase your question?' 
      }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: `⚠️ **Connection Error**

I'm having trouble connecting to the AI service. Please:
1. Check if the backend server is running
2. Try again in a moment

If the problem persists, try asking about specific GATE EC topics like:
• "Explain eigenvalues"
• "What is Thevenin's theorem?"
• "How does a PID controller work?"`
      }]);
    } finally {
      setLoading(false);
    }
  };

  const quickTopics = [
    { label: "Eigenvalues", emoji: "📐" },
    { label: "PID Controller", emoji: "🎯" },
    { label: "Thevenin Theorem", emoji: "⚡" },
    { label: "BJTs", emoji: "🔌" },
    { label: "MOSFETs", emoji: "🔌" },
    { label: "Op-Amps", emoji: "📊" },
    { label: "Waveguides", emoji: "📡" },
    { label: "Maxwell's Equations", emoji: "⚛️" }
  ];

  const handleQuickQuestion = (topic) => {
    setInput(topic);
    setTimeout(() => {
      const sendBtn = document.getElementById('send-btn');
      if (sendBtn) sendBtn.click();
    }, 100);
  };

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ color: '#E7F2EC', marginBottom: 4 }}>🤖 AI GATE Professor</h2>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>
          Powered by Gemini AI • Full explanations with formulas and shortcuts
        </p>
      </div>

      {/* Quick Topics */}
      <div style={{ 
        display: 'flex', 
        gap: 8, 
        flexWrap: 'wrap', 
        marginBottom: 16,
        padding: '8px 0'
      }}>
        {quickTopics.map((topic, i) => (
          <button
            key={i}
            onClick={() => handleQuickQuestion(topic.label)}
            style={{
              padding: '8px 16px',
              borderRadius: 20,
              border: '1px solid #2C4A3C',
              background: 'rgba(111,232,168,0.05)',
              color: '#94A3B8',
              cursor: 'pointer',
              fontSize: 13,
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(111,232,168,0.15)';
              e.currentTarget.style.color = '#6FE8A8';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(111,232,168,0.05)';
              e.currentTarget.style.color = '#94A3B8';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {topic.emoji} {topic.label}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div style={{
        background: '#101E19',
        border: '1px solid #1F3830',
        borderRadius: 12,
        padding: 16,
        minHeight: 400,
        maxHeight: 500,
        overflowY: 'auto',
        marginBottom: 12
      }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              marginBottom: 12,
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
            }}
          >
            <div style={{
              maxWidth: '88%',
              padding: '12px 18px',
              borderRadius: 12,
              background: msg.role === 'user' 
                ? 'linear-gradient(135deg, #16281F, #1A3A2A)' 
                : '#0B1512',
              border: msg.role === 'user' 
                ? '1px solid rgba(111,232,168,0.2)' 
                : '1px solid #1F3830',
              color: '#E7F2EC',
              fontSize: 14,
              lineHeight: 1.8,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word'
            }}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ 
            display: 'flex', 
            gap: 4, 
            padding: '8px 16px',
            color: '#94A3B8',
            fontSize: 13
          }}>
            <span>🤔</span>
            <span>Thinking</span>
            <span style={{ animation: 'pulse 1.5s ease-in-out infinite' }}>.</span>
            <span style={{ animation: 'pulse 1.5s ease-in-out infinite 0.5s' }}>.</span>
            <span style={{ animation: 'pulse 1.5s ease-in-out infinite 1s' }}>.</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ display: 'flex', gap: 10 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about any GATE EC topic..."
          style={{
            flex: 1,
            padding: '12px 16px',
            background: '#0B1512',
            border: '1px solid #1F3830',
            borderRadius: 10,
            color: '#E7F2EC',
            fontSize: 14,
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#6FE8A8'}
          onBlur={(e) => e.target.style.borderColor = '#1F3830'}
        />
        <button
          id="send-btn"
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            padding: '12px 24px',
            background: loading || !input.trim() ? '#1F3830' : '#6FE8A8',
            color: loading || !input.trim() ? '#7FA898' : '#0B1512',
            border: 'none',
            borderRadius: 10,
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            fontWeight: 700,
            fontSize: 14,
            transition: 'all 0.2s',
            opacity: loading || !input.trim() ? 0.6 : 1
          }}
        >
          {loading ? 'Sending...' : 'Send'}
        </button>
      </div>

      {/* Status */}
      <div style={{
        marginTop: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 12,
        color: '#7FA898'
      }}>
        <span style={{
          display: 'inline-block',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: loading ? '#FFB454' : '#6FE8A8',
          animation: loading ? 'pulse 1s ease-in-out infinite' : 'none'
        }} />
        <span>{loading ? 'AI is thinking...' : 'AI Professor is ready'}</span>
        <span style={{ marginLeft: 'auto' }}>
          Powered by Gemini AI • GATE EC 2027
        </span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default Tutor;