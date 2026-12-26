import React, { useCallback, useEffect, useState } from 'react';
import api from '../utils/api';

const initialStats = {
  totalTopics: 0,
  completedTopics: 0,
  streak: 0,
  weeklyTopicsDone: 0,
  weeklyTarget: 5,
  weakTopics: [],
  mockScores: [],
};

const Dashboard = () => {
  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);
  const [loadError, setLoadError] = useState('');

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setSlow(false);
    setLoadError('');

    const slowTimer = window.setTimeout(() => setSlow(true), 5000);
    try {
      const response = await api.get('/progress/summary');
      setStats({ ...initialStats, ...response.data });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      setLoadError('Saved progress could not be loaded. Your dashboard is still available; retry to sync your latest progress.');
    } finally {
      window.clearTimeout(slowTimer);
      setLoading(false);
      setSlow(false);
    }
  }, []);

  useEffect(() => {
    void fetchStats();
  }, [fetchStats]);

  const progress = stats.totalTopics > 0
    ? Math.round((stats.completedTopics / stats.totalTopics) * 100)
    : 0;

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <h2 style={{ color: '#E7F2EC', marginBottom: 12 }}>📊 Dashboard</h2>

      {loading && (
        <div role="status" aria-live="polite" style={{ marginBottom: 18, padding: '10px 14px', borderRadius: 8, border: '1px solid #2C4A3C', background: '#101E19', color: '#A9C7B9', fontSize: 13 }}>
          {slow
            ? 'The study service is taking longer than usual to wake up. Your dashboard is ready; saved progress will appear when the sync finishes.'
            : 'Syncing your saved study progress…'}
        </div>
      )}

      {loadError && (
        <div role="alert" style={{ marginBottom: 18, padding: '12px 14px', borderRadius: 8, border: '1px solid #765338', background: '#241D18', color: '#F4C18B', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span>{loadError}</span>
          <button type="button" onClick={() => void fetchStats()} style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #A66C3C', background: 'transparent', color: '#FFD3A5', cursor: 'pointer' }}>
            Retry sync
          </button>
        </div>
      )}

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
