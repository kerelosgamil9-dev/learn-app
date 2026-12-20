// Appearance settings. Saved in the browser for now; the real storage layer replaces this later.
const KEY = 'learn-app-settings';
const defaults = { mode: 'auto', size: 'm' };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch (error) {
    // Storage may be unavailable. Use the defaults.
  }
  return { ...defaults };
}

export const settings = $state(load());

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch (error) {
    // Ignore: the settings only need to be remembered when storage is available.
  }
}
