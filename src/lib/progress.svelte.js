// Learner progress. Temporary: kept in memory only.
// The real saving (SQLite database) replaces this file's inside later, with the same functions.
export const progress = $state({ done: {} });

export function isDone(lessonId) {
  return Boolean(progress.done[lessonId]);
}
