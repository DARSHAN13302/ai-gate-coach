import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProgressSummary } from '../utils/progressStore.mjs';
import { SYLLABUS_TOTAL_TOPICS } from '../data/syllabusData';



const Dashboard = () => {
  const [stats, setStats] = useState(() => getProgressSummary(SYLLABUS_TOTAL_TOPICS));

  useEffect(() => {
    const refreshFromOtherTab = () => setStats(getProgressSummary(SYLLABUS_TOTAL_TOPICS));
    window.addEventListener('storage', refreshFromOtherTab);
    return () => window.removeEventListener('storage', refreshFromOtherTab);
  }, []);

  const progress = stats.totalTopics > 0
    ? Math.round((stats.completedTopics / stats.totalTopics) * 100)
    : 0;

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <h2 style={{ color: '#E7F2EC', marginBottom: 12 }}>📊 Dashboard</h2>

      <div role="note" style={{ marginBottom: 18, padding: '10px 14px', borderRadius: 8, border: '1px solid #2C4A3C', background: '#101E19', color: '#A9C7B9', fontSize: 13 }}>
        Progress is saved in this browser only and is not synced to an account or across devices.
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
        marginBottom: 24
      }}>
        <div style={{ background: '#101E19', padding: 20, borderRadius: 10, border: '1px solid #1F3830' }}>
          <div style={{ color: '#7FA898', fontSize: 12 }}>Progress</div>
          <div style={{ color: '#E7F2EC', fontSize: 28, fontWeight: 700 }}>{progress}%</div>
          <div style={{ color: '#94A3B8', fontSize: 12 }}>{stats.completedTopics}/{stats.totalTopics} topics</div>
        </div>

        <div style={{ background: '#101E19', padding: 20, borderRadius: 10, border: '1px solid #1F3830' }}>
          <div style={{ color: '#7FA898', fontSize: 12 }}>Study Streak</div>
          <div style={{ color: '#FFB454', fontSize: 28, fontWeight: 700 }}>{stats.streak}</div>
          <div style={{ color: '#94A3B8', fontSize: 12 }}>days</div>
        </div>

        <div style={{ background: '#101E19', padding: 20, borderRadius: 10, border: '1px solid #1F3830' }}>
          <div style={{ color: '#7FA898', fontSize: 12 }}>Weekly Progress</div>
          <div style={{ color: '#E7F2EC', fontSize: 28, fontWeight: 700 }}>{stats.weeklyTopicsDone}/{stats.weeklyTarget}</div>
          <div style={{ color: '#94A3B8', fontSize: 12 }}>topics this week</div>
        </div>

        <div style={{ background: '#101E19', padding: 20, borderRadius: 10, border: '1px solid #1F3830' }}>
          <div style={{ color: '#7FA898', fontSize: 12 }}>Mock Tests</div>
          <div style={{ color: '#E7F2EC', fontSize: 28, fontWeight: 700 }}>{stats.mockScores?.length || 0}</div>
          <div style={{ color: '#94A3B8', fontSize: 12 }}>tests taken</div>
        </div>
      </div>

      {stats.completedTopics === 0 && (
        <div style={{ marginBottom: 18, padding: 18, borderRadius: 10, border: '1px solid #2C4A3C', background: '#101E19', color: '#C9DDD3' }}>
          <strong style={{ display: 'block', marginBottom: 6 }}>Start building your study progress</strong>
          <span style={{ color: '#94A3B8', fontSize: 13 }}>Mark topics as complete in the syllabus to see your progress, streak and weekly activity here.</span>
          <div style={{ marginTop: 12 }}>
            <Link to="/syllabus" style={{ color: '#6FE8A8', textDecoration: 'none', fontWeight: 600 }}>Open syllabus →</Link>
          </div>
        </div>
      )}

      {stats.weakTopics && stats.weakTopics.length > 0 && (
        <div style={{ background: '#101E19', padding: 20, borderRadius: 10, border: '1px solid #1F3830' }}>
          <div style={{ color: '#7FA898', fontSize: 12, marginBottom: 12 }}>🔴 Weak Areas</div>
          {stats.weakTopics.map((topic, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#C9DDD3', fontSize: 13 }}>
                <span>{topic.subject}</span>
                <span>{topic.accuracy}% accuracy</span>
              </div>
              <div style={{ height: 4, background: '#1F3830', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{
                  width: `${topic.accuracy}%`,
                  height: '100%',
                  background: topic.accuracy < 50 ? '#FF6B6B' : '#FFB454'
                }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
