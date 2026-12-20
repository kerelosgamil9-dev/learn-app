import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// base './' makes the built site work from any folder (GitHub Pages and the Android app).
export default defineConfig({
  base: './',
  plugins: [svelte()],
  build: { outDir: 'dist' }
});
