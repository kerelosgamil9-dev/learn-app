import { palettes, fonts, sizes } from './themes.js';

const toKebab = (key) => key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

export function applyTheme(settings, systemDark) {
  const root = document.documentElement;
  const dark = settings.mode === 'dark' || (settings.mode === 'auto' && systemDark);
  const palette = palettes[settings.palette] ?? palettes.a;
  const tokens = dark ? palette.dark : palette.light;

  for (const [key, value] of Object.entries(tokens)) {
    root.style.setProperty('--' + toKebab(key), value);
  }

  const font = fonts[settings.font] ?? fonts.tajawal;
  root.style.setProperty('--font-ui', font.family);
  root.style.fontSize = 16 * (sizes[settings.size] ?? 1) + 'px';
  root.style.colorScheme = dark ? 'dark' : 'light';

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', tokens.surface);
}
