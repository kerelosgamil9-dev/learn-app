// Appearance settings. Saved through the storage layer.
import { getJSON, setJSON } from './storage.js';

const KEY = 'settings';

export const settings = $state({ mode: 'auto', size: 'm' });

export async function loadSettings() {
  const data = await getJSON(KEY, null);
  if (data && typeof data === 'object') {
    if (['auto', 'light', 'dark'].includes(data.mode)) settings.mode = data.mode;
    if (['s', 'm', 'l'].includes(data.size)) settings.size = data.size;
  }
}

export function applySettings() {
  const root = document.documentElement;
  if (settings.mode === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', settings.mode);
  root.setAttribute('data-size', settings.size);
}

export function save() {
  return setJSON(KEY, { v: 1, mode: settings.mode, size: settings.size });
}
