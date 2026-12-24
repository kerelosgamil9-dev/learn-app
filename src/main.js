import { mount } from 'svelte';

// Fonts are bundled inside the app (no internet needed).
import '@fontsource/readex-pro/arabic-400.css';
import '@fontsource/readex-pro/arabic-700.css';
import '@fontsource/readex-pro/latin-400.css';
import '@fontsource/readex-pro/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-700.css';

import './app.css';
import App from './App.svelte';
import { initStorage } from './lib/storage.js';
import { loadSettings, applySettings } from './lib/settings.svelte.js';
import { loadProgress } from './lib/progress.svelte.js';

// Load the saved data first, then show the app.
async function start() {
  try {
    await initStorage();
    await Promise.all([loadSettings(), loadProgress()]);
    applySettings();
  } catch (error) {
    console.warn('Could not load saved data', error);
  }
  mount(App, { target: document.getElementById('app') });
}

start();
