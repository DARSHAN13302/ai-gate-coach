import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalTopics: 0,
    completedTopics: 0,
    streak: 0,
    weeklyTopicsDone: 0,
    weeklyTarget: 5,
    weakTopics: [],
    mockScores: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/progress/summary');
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>
        Loading dashboard...
      </div>
    );
  }

  const progress = stats.totalTopics > 0 
    ? Math.round((stats.completedTopics / stats.totalTopics) * 100) 
    : 0;

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <h2 style={{ color: '#E7F2EC', marginBottom: 24 }}>📊 Dashboard</h2>
      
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