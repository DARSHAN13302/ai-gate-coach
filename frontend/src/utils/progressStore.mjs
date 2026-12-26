const STORAGE_KEY = 'gate-coach.progress.v1';
const STORAGE_VERSION = 1;

function emptyProgress() {
  return {
    version: STORAGE_VERSION,
    syllabusChecked: {},
    syllabusCompletedAt: {},
    weakTopics: {},
    streak: 0,
    lastStudyDate: null,
    weeklyTarget: 5,
    mockScores: [],
    formulaBookmarks: [],
  };
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function normalizeProgress(value) {
  if (!isRecord(value) || value.version !== STORAGE_VERSION) return emptyProgress();

  const checked = {};
  if (isRecord(value.syllabusChecked)) {
    for (const [key, checkedValue] of Object.entries(value.syllabusChecked)) {
      if (typeof key === 'string' && typeof checkedValue === 'boolean') checked[key] = checkedValue;
    }
  }

  const completedAt = {};
  if (isRecord(value.syllabusCompletedAt)) {
    for (const [key, date] of Object.entries(value.syllabusCompletedAt)) {
      if (checked[key] === true && typeof date === 'string' && /^\\d{4}-\\d{2}-\\d{2}$/.test(date)) {
        completedAt[key] = date;
      }
    }
  }

  const weakTopics = {};
  if (isRecord(value.weakTopics)) {
    for (const [subject, record] of Object.entries(value.weakTopics)) {
      if (
        typeof subject === 'string' &&
        isRecord(record) &&
        Number.isFinite(record.correct) &&
        Number.isFinite(record.total) &&
        record.correct >= 0 &&
        record.total >= record.correct
      ) {
        weakTopics[subject] = {
          correct: record.correct,
          total: record.total,
          lastAttempted: typeof record.lastAttempted === 'string' ? record.lastAttempted : null,
        };
      }
    }
  }

  return {
    ...emptyProgress(),
    syllabusChecked: checked,
    syllabusCompletedAt: completedAt,
    weakTopics,
    streak: Number.isInteger(value.streak) && value.streak >= 0 ? value.streak : 0,
    lastStudyDate: typeof value.lastStudyDate === 'string' ? value.lastStudyDate : null,
    weeklyTarget: Number.isInteger(value.weeklyTarget) && value.weeklyTarget > 0 ? value.weeklyTarget : 5,
    mockScores: Array.isArray(value.mockScores) ? value.mockScores.slice(-100) : [],
    formulaBookmarks: Array.isArray(value.formulaBookmarks) ? value.formulaBookmarks.slice(0, 500) : [],
  };
}

function getStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function loadProgress() {
  const storage = getStorage();
  if (!storage) return emptyProgress();

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return emptyProgress();
  }
}

export function persistProgress(progress) {
  const storage = getStorage();
  if (!storage) return false;

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(normalizeProgress(progress)));
    return true;
  } catch {
    return false;
  }
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayNumber(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

function isCurrentWeek(dateKey, today = new Date()) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(dateKey)) return false;
  const todayKey = localDateKey(today);
  const mondayOffset = (today.getDay() + 6) % 7;
  const weekStart = dayNumber(todayKey) - mondayOffset;
  const value = dayNumber(dateKey);
  return value >= weekStart && value <= dayNumber(todayKey);
}

function calculateWeeklyTopics(progress, today = new Date()) {
  return Object.entries(progress.syllabusCompletedAt).filter(
    ([key, dateKey]) => progress.syllabusChecked[key] === true && isCurrentWeek(dateKey, today)
  ).length;
}

export function saveSyllabusTopic(topicKey, checked, now = new Date()) {
  if (typeof topicKey !== 'string' || !topicKey.trim() || typeof checked !== 'boolean') {
    throw new TypeError('A topic key and boolean completion state are required.');
  }

  const progress = loadProgress();
  const previous = progress.syllabusChecked[topicKey] === true;
  if (previous === checked) return { progress, saved: true };

  const today = localDateKey(now);
  progress.syllabusChecked[topicKey] = checked;

  if (checked) {
    progress.syllabusCompletedAt[topicKey] = today;
    if (progress.lastStudyDate !== today) {
      progress.streak = progress.lastStudyDate && dayNumber(today) - dayNumber(progress.lastStudyDate) === 1
        ? progress.streak + 1
        : 1;
      progress.lastStudyDate = today;
    }
  } else {
    delete progress.syllabusCompletedAt[topicKey];
  }

  const saved = persistProgress(progress);
  return { progress, saved };
}

export function recordWeakTopic(subject, correct, now = new Date()) {
  if (typeof subject !== 'string' || !subject.trim() || typeof correct !== 'boolean') {
    throw new TypeError('A subject and boolean answer result are required.');
  }

  const progress = loadProgress();
  const current = progress.weakTopics[subject] || { correct: 0, total: 0, lastAttempted: null };
  progress.weakTopics[subject] = {
    correct: current.correct + (correct ? 1 : 0),
    total: current.total + 1,
    lastAttempted: now.toISOString(),
  };
  return { progress, saved: persistProgress(progress) };
}

export function recordMockTest(score, total, subjectBreakdown = {}, now = new Date()) {
  if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0 || score < 0 || score > total) {
    throw new TypeError('Mock test score must be between zero and the total marks.');
  }

  const progress = loadProgress();
  progress.mockScores.push({ score, total, date: now.toISOString(), subjectBreakdown });
  progress.mockScores = progress.mockScores.slice(-100);
  return { progress, saved: persistProgress(progress) };
}

export function getProgressSummary(totalTopics, now = new Date()) {
  const progress = loadProgress();
  const completedTopics = Object.values(progress.syllabusChecked).filter(Boolean).length;
  const weakTopics = Object.entries(progress.weakTopics)
    .filter(([, entry]) => entry.total >= 3)
    .map(([subject, entry]) => ({
      subject,
      accuracy: Math.round((entry.correct / entry.total) * 100),
      attempts: entry.total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);

  return {
    totalTopics: Number.isInteger(totalTopics) && totalTopics >= 0 ? totalTopics : 0,
    completedTopics,
    streak: progress.streak,
    weeklyTopicsDone: calculateWeeklyTopics(progress, now),
    weeklyTarget: progress.weeklyTarget,
    weakTopics: weakTopics.slice(0, 5),
    mockScores: progress.mockScores,
    lastStudyDate: progress.lastStudyDate,
  };
}

export function clearProgress() {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
