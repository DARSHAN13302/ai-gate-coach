import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { STUDY_NOTES } from '../data/gateKnowledgeBase';
import { syllabusData, SYLLABUS_TOTAL_TOPICS } from '../data/syllabusData';
import { loadProgress, saveSyllabusTopic } from '../utils/progressStore.mjs';


const Syllabus = () => {
  const [checked, setChecked] = useState(() => loadProgress().syllabusChecked);
  const [storageWarning, setStorageWarning] = useState(false);

  useEffect(() => {
    const syncFromAnotherTab = () => setChecked(loadProgress().syllabusChecked);
    window.addEventListener('storage', syncFromAnotherTab);
    return () => window.removeEventListener('storage', syncFromAnotherTab);
  }, []);

  const [expandedTopic, setExpandedTopic] = useState(null);
  const [studyNote, setStudyNote] = useState({});
  const [loadingNote, setLoadingNote] = useState({});
  const toggleTopic = (key) => {
    const newChecked = { ...checked, [key]: !checked[key] };
    const result = saveSyllabusTopic(key, newChecked[key]);
    setChecked(newChecked);
    setStorageWarning(!result.saved);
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
      const response = await api.post('/ai/study-note', { topic, subject });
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

  const totalTopics = SYLLABUS_TOTAL_TOPICS;
  const completed = Object.values(checked).filter(v => v).length;
  const progress = Math.round((completed / totalTopics) * 100);

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <div role="note" style={{ marginBottom: 16, padding: '10px 14px', borderRadius: 8, border: '1px solid #2C4A3C', background: '#101E19', color: '#A9C7B9', fontSize: 13 }}>
        Your study progress is saved in this browser only. It is not synced to an account or across devices.
      </div>
      {storageWarning && (
        <div role="alert" style={{ marginBottom: 16, padding: '10px 14px', borderRadius: 8, border: '1px solid #765338', background: '#241D18', color: '#F4C18B', fontSize: 13 }}>
          Browser storage is unavailable. Your changes are visible in this session but may not persist after you close the page.
        </div>
      )}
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