// Learner progress. Saved through the storage layer (SQLite on the phone).
import { getJSON, setJSON } from './storage.js';

const KEY = 'progress';

// done: lesson id -> time it was finished
// results: lesson id -> summary of the questions (used later for review and mastery)
export const progress = $state({ done: {}, results: {} });

export async function loadProgress() {
  const data = await getJSON(KEY, null);
  if (data && typeof data === 'object') {
    progress.done = data.done && typeof data.done === 'object' ? data.done : {};
    progress.results = data.results && typeof data.results === 'object' ? data.results : {};
  }
}

function save() {
  return setJSON(KEY, { v: 1, done: progress.done, results: progress.results });
}

export function isDone(lessonId) {
  return Boolean(progress.done[lessonId]);
}

export function markDone(lessonId, summary) {
  progress.done[lessonId] = Date.now();
  if (summary) progress.results[lessonId] = summary;
  return save();
}
