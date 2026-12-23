import { shuffle } from './shuffle.js';
import { ar } from './ar.js';

// What the screen shows for an exercise (options in random order, etc.).
export function prepare(ex) {
  if (ex.type === 'mcq' || ex.type === 'predict') return { options: shuffle(ex.options) };
  if (ex.type === 'truefalse') {
    return {
      options: [
        { id: 'true', text: ar.exercise.yes },
        { id: 'false', text: ar.exercise.no }
      ]
    };
  }
  if (ex.type === 'order') {
    let items = shuffle(ex.items);
    for (let i = 0; i < 5 && JSON.stringify(items) === JSON.stringify(ex.items); i += 1) items = shuffle(ex.items);
    return { items };
  }
  if (ex.type === 'match') {
    return { lefts: ex.pairs.map((p) => p.left), rights: shuffle(ex.pairs.map((p) => p.right)) };
  }
  return {};
}

export function emptyAnswer(ex) {
  if (ex.type === 'order') return [];
  if (ex.type === 'match') return {};
  return null;
}

export function isComplete(ex, answer) {
  if (ex.type === 'order') return answer.length === ex.items.length;
  if (ex.type === 'match') return Object.keys(answer).length === ex.pairs.length;
  return answer !== null;
}

export function isCorrect(ex, answer) {
  if (ex.type === 'mcq' || ex.type === 'predict') return answer === ex.answer;
  if (ex.type === 'truefalse') return answer === String(ex.answer);
  if (ex.type === 'order') return JSON.stringify(answer) === JSON.stringify(ex.items);
  if (ex.type === 'match') return ex.pairs.every((p) => answer[p.left] === p.right);
  return false;
}
