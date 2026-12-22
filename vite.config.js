// Vite configuration: only the official React plugin, no other libraries.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  // GitHub Pages serves the site from https://pdrikos21.github.io/sorting-visualizer/,
  // so the production build must load its assets from that sub-folder.
  // The dev server keeps "/" so "npm run dev" works exactly as before.
  base: command === 'build' || isPreview ? '/sorting-visualizer/' : '/',
}));