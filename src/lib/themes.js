// Design lab options. After the choice is made, only the chosen palette and font stay in the app.

export const palettes = {
  a: {
    name: 'ليلي وفيروزي',
    light: {
      bg: '#f3f6fa', surface: '#ffffff', surface2: '#e8eef6', text: '#0f1b2d', muted: '#55657a',
      primary: '#0e7c86', onPrimary: '#ffffff', accent: '#f2a33a', line: '#d3dce8',
      success: '#1f9d63', danger: '#d64545', codeBg: '#0f1b2d', codeText: '#e6edf7'
    },
    dark: {
      bg: '#0b1220', surface: '#121c2f', surface2: '#1a2740', text: '#e6edf7', muted: '#94a3b8',
      primary: '#3cc8d3', onPrimary: '#06222a', accent: '#f5b454', line: '#22304a',
      success: '#43c58a', danger: '#ef6b6b', codeBg: '#070d19', codeText: '#e6edf7'
    }
  },
  b: {
    name: 'أخضر ومرجاني',
    light: {
      bg: '#f6f7f2', surface: '#ffffff', surface2: '#eceee4', text: '#1d2a1f', muted: '#5e6b5f',
      primary: '#2f7d4f', onPrimary: '#ffffff', accent: '#e8704f', line: '#dde3d6',
      success: '#2f7d4f', danger: '#c8443a', codeBg: '#1b2a20', codeText: '#e7f0e8'
    },
    dark: {
      bg: '#0f1712', surface: '#17231b', surface2: '#203126', text: '#e7f0e8', muted: '#9bb09e',
      primary: '#5cc48a', onPrimary: '#06240f', accent: '#f08a6b', line: '#263a2c',
      success: '#5cc48a', danger: '#ef7a70', codeBg: '#0a110d', codeText: '#e7f0e8'
    }
  },
  c: {
    name: 'بنفسجي وذهبي',
    light: {
      bg: '#f7f5fc', surface: '#ffffff', surface2: '#ece8f7', text: '#1e1637', muted: '#655d7e',
      primary: '#6b46c1', onPrimary: '#ffffff', accent: '#f5b301', line: '#e1dcf0',
      success: '#1f9d63', danger: '#d64545', codeBg: '#1e1637', codeText: '#eeeafb'
    },
    dark: {
      bg: '#130e24', surface: '#1d1635', surface2: '#281f47', text: '#eeeafb', muted: '#a59dc4',
      primary: '#a78bfa', onPrimary: '#1a0f3a', accent: '#fbc531', line: '#2f2650',
      success: '#43c58a', danger: '#ef6b6b', codeBg: '#0d0819', codeText: '#eeeafb'
    }
  }
};

export const fonts = {
  tajawal: {
    name: 'تجوال (Tajawal)',
    family: "'Tajawal', 'Noto Sans Arabic', system-ui, sans-serif"
  },
  cairo: {
    name: 'القاهرة (Cairo)',
    family: "'Cairo', 'Noto Sans Arabic', system-ui, sans-serif"
  },
  plex: {
    name: 'بلكس (IBM Plex)',
    family: "'IBM Plex Sans Arabic', 'Noto Sans Arabic', system-ui, sans-serif"
  },
  readex: {
    name: 'ريدكس (Readex)',
    family: "'Readex Pro', 'Noto Sans Arabic', system-ui, sans-serif"
  }
};

export const sizes = { s: 0.9, m: 1, l: 1.15 };
