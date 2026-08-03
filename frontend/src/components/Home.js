import React from 'react';

const Home = ({ setTab }) => {
  const features = [
    { tab: "dashboard", title: "Dashboard", desc: "Track your progress and weak topics", icon: "📊" },
    { tab: "syllabus", title: "Syllabus", desc: "Complete GATE 2027 EC syllabus", icon: "📚" },
    { tab: "practice", title: "Practice", desc: "Topic-wise questions with explanations", icon: "✏️" },
    { tab: "pyq", title: "PYQ Bank", desc: "Real GATE questions with shortcuts", icon: "📝" },
    { tab: "mocktest", title: "Mock Test", desc: "Timed tests with negative marking", icon: "⏱️" },
    { tab: "formulabook", title: "Formula Book", desc: "Searchable formulas across all subjects", icon: "📐" },
    { tab: "speed", title: "Speed Training", desc: "Mental math shortcuts and flashcards", icon: "⚡" },
    { tab: "tutor", title: "AI Tutor", desc: "Ask any doubt, explained simply", icon: "🤖" },
  ];

  return (
    <div style={{ padding: "40px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{
          display: "inline-block",
          fontSize: 12,
          color: "#C7D2FE",
          background: "rgba(111,184,255,0.12)",
          border: "1px solid rgba(111,184,255,0.25)",
          borderRadius: 20,
          padding: "4px 16px",
          marginBottom: 14
        }}>
          GATE 2027 • Electronics & Communication
        </div>
        <h1 style={{ fontSize: 36, color: "#F1F5F9", fontWeight: 800, marginBottom: 8 }}>
          AI GATE Coach
        </h1>
        <p style={{ fontSize: 16, color: "#94A3B8", maxWidth: 480, margin: "0 auto" }}>
          Your AI-powered preparation assistant
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 16
      }}>
        {features.map((f) => (
          <div
            key={f.tab}
            onClick={() => setTab && setTab(f.tab)}
            style={{
              cursor: "pointer",
              background: "#101425",
              border: "1px solid #23283A",
              borderRadius: 12,
              padding: 20,
              transition: "transform 0.2s, box-shadow 0.2s",
              textAlign: "center"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(111,184,255,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 10 }}>{f.icon}</div>
            <div style={{ color: "#F1F5F9", fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
              {f.title}
            </div>
            <div style={{ color: "#94A3B8", fontSize: 13, lineHeight: 1.4 }}>
              {f.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;