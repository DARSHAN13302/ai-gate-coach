const express = require('express');
const router = express.Router();

// In-memory storage (replaces MongoDB)
let progressData = {
  userId: 'guest',
  syllabusChecked: {},
  weakTopics: {},
  streak: 0,
  lastStudyDate: null,
  studyTime: {},
  weeklyTopicsDone: 0,
  weeklyTarget: 5,
  mockScores: [],
  formulaBookmarks: [],
  leitnerBox: {},
  tutorHistory: []
};

// Get user progress
router.get('/', async (req, res) => {
  try {
    res.json(progressData);
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// Update syllabus progress
router.post('/syllabus', async (req, res) => {
  try {
    const { topicKey, checked } = req.body;
    progressData.syllabusChecked[topicKey] = checked;
    
    if (checked) {
      progressData.weeklyTopicsDone += 1;
    } else {
      progressData.weeklyTopicsDone = Math.max(0, progressData.weeklyTopicsDone - 1);
    }
    
    const today = new Date().toDateString();
    if (progressData.lastStudyDate) {
      const lastDate = new Date(progressData.lastStudyDate).toDateString();
      const daysDiff = Math.floor((new Date() - new Date(progressData.lastStudyDate)) / (1000 * 60 * 60 * 24));
      if (daysDiff === 1) progressData.streak += 1;
      else if (daysDiff > 1) progressData.streak = 1;
    } else {
      progressData.streak = 1;
    }
    progressData.lastStudyDate = new Date();
    
    res.json(progressData);
  } catch (error) {
    console.error('Error updating syllabus:', error);
    res.status(500).json({ error: 'Failed to update syllabus' });
  }
});

// Update weak topics
router.post('/weak-topics', async (req, res) => {
  try {
    const { subject, correct } = req.body;
    if (!progressData.weakTopics[subject]) {
      progressData.weakTopics[subject] = { correct: 0, total: 0 };
    }
    progressData.weakTopics[subject].total += 1;
    if (correct) progressData.weakTopics[subject].correct += 1;
    progressData.weakTopics[subject].lastAttempted = new Date();
    
    res.json(progressData);
  } catch (error) {
    console.error('Error updating weak topics:', error);
    res.status(500).json({ error: 'Failed to update weak topics' });
  }
});

// Record mock test
router.post('/mock-test', async (req, res) => {
  try {
    const { score, total, subjectBreakdown } = req.body;
    progressData.mockScores.push({
      score,
      total,
      date: new Date(),
      subjectBreakdown: subjectBreakdown || {}
    });
    res.json(progressData);
  } catch (error) {
    console.error('Error recording mock test:', error);
    res.status(500).json({ error: 'Failed to record mock test' });
  }
});

// Update formula bookmarks
router.post('/formula-bookmarks', async (req, res) => {
  try {
    const { index, bookmarked } = req.body;
    if (bookmarked) {
      if (!progressData.formulaBookmarks.includes(index)) {
        progressData.formulaBookmarks.push(index);
      }
    } else {
      progressData.formulaBookmarks = progressData.formulaBookmarks.filter(i => i !== index);
    }
    res.json(progressData);
  } catch (error) {
    console.error('Error updating bookmarks:', error);
    res.status(500).json({ error: 'Failed to update bookmarks' });
  }
});

// Update tutor history
router.post('/tutor-history', async (req, res) => {
  try {
    const { history } = req.body;
    progressData.tutorHistory = history;
    res.json(progressData);
  } catch (error) {
    console.error('Error updating tutor history:', error);
    res.status(500).json({ error: 'Failed to update tutor history' });
  }
});

// Get progress summary
router.get('/summary', async (req, res) => {
  try {
    const weakTopics = Object.entries(progressData.weakTopics)
      .filter(([, data]) => data.total >= 3)
      .map(([subject, data]) => ({
        subject,
        accuracy: Math.round((data.correct / data.total) * 100),
        attempts: data.total
      }))
      .sort((a, b) => a.accuracy - b.accuracy);
    
    res.json({
      totalTopics: Object.keys(progressData.syllabusChecked).length,
      completedTopics: Object.values(progressData.syllabusChecked).filter(v => v).length,
      streak: progressData.streak,
      weeklyTopicsDone: progressData.weeklyTopicsDone,
      weeklyTarget: progressData.weeklyTarget,
      weakTopics: weakTopics.slice(0, 5),
      mockScores: progressData.mockScores,
      lastStudyDate: progressData.lastStudyDate
    });
  } catch (error) {
    console.error('Error fetching summary:', error);
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
});

module.exports = router;