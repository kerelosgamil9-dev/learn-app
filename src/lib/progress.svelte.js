// Learner progress. Temporary: saved in the browser storage.
// The real saving (SQLite database) replaces the inside of this file later, with the same functions.
const KEY = 'learn-app-progress';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && typeof data.done === 'object') return { done: data.done };
    }
  } catch (error) {
    // Storage may be unavailable. Start empty.
  }
  return { done: {} };
}

export const progress = $state(load());

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ done: progress.done }));
  } catch (error) {
    // Ignore for now.
  }
}

export function isDone(lessonId) {
  return Boolean(progress.done[lessonId]);
}

export function markDone(lessonId) {
  progress.done[lessonId] = Date.now();
  save();
}
