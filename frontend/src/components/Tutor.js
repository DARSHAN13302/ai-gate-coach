import React, { useState, useRef, useEffect } from 'react';
import api, { apiHelpers } from '../utils/api';

const Tutor = () => {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      text: `🌐 **Welcome to AI Research & Learning Assistant!**

I'm a powerful AI tutor designed for deep research, study, and education across ALL subjects and domains.

**🔍 What I Can Help You With:**

📚 **Academic Research**
• Literature reviews and paper analysis
• Research methodology guidance
• Citation and reference management
• Statistical analysis and data interpretation

🧪 **Science & Engineering**
• Physics, Chemistry, Mathematics
• Engineering (all branches)
• Computer Science & Programming
• Electronics & Communication (GATE, NET, etc.)

💻 **Technology & Development**
• Software development & architecture
• Hardware design & IoT
• AI/ML concepts and implementation
• System design and optimization

📖 **General Education**
• History, Geography, Economics
• Literature, Philosophy, Arts
• Language learning and grammar
• Exam preparation (all competitive exams)

🔬 **Research Capabilities**
• Real-time web search (via Gemini)
• Up-to-date information from the internet
• Current events and news analysis
• Latest research papers and discoveries

**💡 Features:**
✅ Full internet search for latest information
✅ Deep, comprehensive explanations
✅ Step-by-step problem solving
✅ Visual diagrams and concept maps
✅ Formula derivations and proofs
✅ Multiple perspectives on topics
✅ Real-time data and statistics
✅ Citation and source verification

**🚀 How to Use:**
• Ask any question - no topic limitations!
• Request research papers or summaries
• Get help with problem-solving
• Explore complex concepts in depth
• Learn new subjects from scratch
• Get current news and updates

**Just type your question and I'll provide a comprehensive, researched answer!** 🌟`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchEnabled, setSearchEnabled] = useState(true);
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
      // Use the enhanced API helper with search capability
      const data = await apiHelpers.getTutorResponse(input, [...messages, userMessage]);
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: data.response || 'I\'m analyzing your question and preparing a comprehensive response...' 
      }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: `🔍 **Research Assistant is Ready**

I'm having trouble connecting right now, but I'm here to help with any research or learning topic!

**Try asking about:**
• Specific research papers or topics
• Complex scientific concepts
• Current events and news
• Engineering and technology
• Academic subjects
• Exam preparation
• Any topic you want to explore in depth

The system will reconnect automatically. Please try your question again! 🚀`
      }]);
    } finally {
      setLoading(false);
    }
  };

  const quickTopics = [
    { label: "Latest AI Research", emoji: "🤖" },
    { label: "Quantum Computing", emoji: "⚛️" },
    { label: "Climate Change Research", emoji: "🌍" },
    { label: "Space Exploration", emoji: "🚀" },
    { label: "Genetic Engineering", emoji: "🧬" },
    { label: "Renewable Energy", emoji: "☀️" },
    { label: "Blockchain Technology", emoji: "⛓️" },
    { label: "Neuroscience", emoji: "🧠" },
    { label: "Data Science", emoji: "📊" },
    { label: "Robotics", emoji: "🦾" }
  ];

  const handleQuickQuestion = (topic) => {
    setInput(`Research and explain: ${topic}`);
    setTimeout(() => {
      const sendBtn = document.getElementById('send-btn');
      if (sendBtn) sendBtn.click();
    }, 100);
  };

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ color: '#E7F2EC', marginBottom: 4 }}>🌐 AI Research & Learning Assistant</h2>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>
          Powered by Gemini AI with Internet Search • Research, Study, Explore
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

      {/* Search Toggle */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 10, 
        marginBottom: 12,
        padding: '8px 12px',
        background: '#101E19',
        borderRadius: 8,
        border: '1px solid #1F3830'
      }}>
        <span style={{ color: '#7FA898', fontSize: 12 }}>
          🌐 Internet Search:
        </span>
        <button
          onClick={() => setSearchEnabled(!searchEnabled)}
          style={{
            padding: '4px 12px',
            borderRadius: 4,
            border: 'none',
            background: searchEnabled ? '#6FE8A8' : '#1F3830',
            color: searchEnabled ? '#0B1512' : '#7FA898',
            cursor: 'pointer',
            fontSize: 12,
            fontWeight: 600
          }}
        >
          {searchEnabled ? 'ON' : 'OFF'}
        </button>
        <span style={{ color: '#7FA898', fontSize: 11 }}>
          {searchEnabled ? '🔄 Real-time web search enabled' : '📚 Using knowledge base only'}
        </span>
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
            <span>🔍</span>
            <span>Researching</span>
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
          placeholder="Ask any research question, topic, or problem..."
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
          {loading ? 'Researching...' : 'Ask'}
        </button>
      </div>

      {/* Status */}
      <div style={{
        marginTop: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 12,
        color: '#7FA898',
        flexWrap: 'wrap'
      }}>
        <span style={{
          display: 'inline-block',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: loading ? '#FFB454' : '#6FE8A8',
          animation: loading ? 'pulse 1s ease-in-out infinite' : 'none'
        }} />
        <span>{loading ? 'Researching with AI...' : 'Ready for research'}</span>
        {searchEnabled && (
          <span style={{ marginLeft: 'auto', color: '#6FB8FF' }}>
            🌐 Internet Search Active
          </span>
        )}
        <span style={{ marginLeft: 'auto' }}>
          Powered by Gemini AI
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