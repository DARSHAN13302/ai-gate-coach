import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';

import {
  clearProgress,
  getProgressSummary,
  loadProgress,
  recordMockTest,
  recordWeakTopic,
  saveSyllabusTopic,
} from './progressStore.mjs';

function createMemoryStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    removeItem(key) {
      values.delete(key);
    },
    clear() {
      values.clear();
    },
  };
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: createMemoryStorage(),
  });
});

after(() => {
  delete globalThis.localStorage;
});

test('starts with private, empty progress and the supplied catalogue size', () => {
  const summary = getProgressSummary(105);
  assert.equal(summary.totalTopics, 105);
  assert.equal(summary.completedTopics, 0);
  assert.equal(summary.streak, 0);
  assert.equal(summary.weeklyTopicsDone, 0);
  assert.deepEqual(summary.weakTopics, []);
});

test('saves syllabus progress locally and computes an accurate completion count', () => {
  const first = saveSyllabusTopic('Mathematics|Linear algebra', true, new Date('2026-12-26T08:00:00Z'));
  const second = saveSyllabusTopic('Networks|Circuit analysis', true, new Date('2026-12-26T08:05:00Z'));

  assert.equal(first.saved, true);
  assert.equal(second.saved, true);
  const summary = getProgressSummary(105, new Date('2026-12-26T08:10:00Z'));
  assert.equal(summary.completedTopics, 2);
  assert.equal(summary.totalTopics, 105);
  assert.equal(summary.weeklyTopicsDone, 2);
  assert.equal(summary.streak, 1);
  assert.ok(Math.round((summary.completedTopics / summary.totalTopics) * 100) < 5);
});

test('repeated topic updates are idempotent and unchecking removes the weekly completion', () => {
  const now = new Date('2026-12-26T08:00:00Z');
  saveSyllabusTopic('Mathematics|Calculus', true, now);
  const repeated = saveSyllabusTopic('Mathematics|Calculus', true, new Date('2026-12-27T08:00:00Z'));

  assert.equal(repeated.progress.streak, 1);
  saveSyllabusTopic('Mathematics|Calculus', false, new Date('2026-12-27T09:00:00Z'));

  const summary = getProgressSummary(105, new Date('2026-12-27T09:00:00Z'));
  assert.equal(summary.completedTopics, 0);
  assert.equal(summary.weeklyTopicsDone, 0);
});

test('malformed stored JSON is ignored without crashing the application', () => {
  globalThis.localStorage.setItem('gate-coach.progress.v1', '{broken');
  assert.equal(loadProgress().streak, 0);
  assert.equal(getProgressSummary(105).completedTopics, 0);
});

test('weak-topic accuracy appears after three attempts', () => {
  recordWeakTopic('Networks', true);
  recordWeakTopic('Networks', false);
  assert.equal(getProgressSummary(105).weakTopics.length, 0);
  recordWeakTopic('Networks', true);
  assert.deepEqual(getProgressSummary(105).weakTopics[0], {
    subject: 'Networks',
    accuracy: 67,
    attempts: 3,
  });
});

test('mock test results are stored in the current browser only', () => {
  recordMockTest(7, 10, { Networks: 4 });
  const summary = getProgressSummary(105);
  assert.equal(summary.mockScores.length, 1);
  assert.equal(summary.mockScores[0].score, 7);
  assert.equal(summary.mockScores[0].total, 10);
});

test('handles blocked browser storage gracefully', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw new Error('Storage disabled');
    },
  });
  assert.equal(saveSyllabusTopic('Mathematics|Calculus', true).saved, false);
  assert.equal(clearProgress(), false);
  assert.equal(getProgressSummary(105).completedTopics, 0);
});
