/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base + HashRouter means the build works at any GitHub Pages path
// (e.g. https://<user>.github.io/java-learning/) without extra config.
export default defineConfig({
  base: './',
  plugins: [react()],
  // The bundle carries all 26 weeks of course content (~160 kB gzipped).
  build: { chunkSizeWarningLimit: 800 },
  test: {
    environment: 'node',
  },
});
