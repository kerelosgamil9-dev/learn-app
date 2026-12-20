const KEY = 'learn-app-design-lab';
const defaults = { palette: 'a', font: 'tajawal', mode: 'auto', size: 'm' };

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
    // Ignore: these choices are only a convenience during the design step.
  }
}
