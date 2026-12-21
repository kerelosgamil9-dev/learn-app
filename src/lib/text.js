const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Lesson texts allow only **bold** and `short code`. Everything else is escaped for safety.
export function inline(text) {
  return escapeHtml(String(text ?? ''))
    .replace(/`([^`]+)`/g, '<code class="inline-code" dir="ltr">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

export function minutesLabel(n) {
  if (n === 1) return 'دقيقة واحدة';
  if (n === 2) return 'دقيقتان';
  if (n >= 3 && n <= 10) return `${n} دقائق`;
  return `${n} دقيقة`;
}

export function stepsLeft(n) {
  if (n <= 0) return '';
  if (n === 1) return 'باقي خطوة واحدة';
  if (n === 2) return 'باقي خطوتان';
  if (n >= 3 && n <= 10) return `باقي ${n} خطوات`;
  return `باقي ${n} خطوة`;
}
