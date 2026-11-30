/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { yamlAsJson } from './build/yaml-plugin.ts';

// Relative base + HashRouter means the build works at any GitHub Pages path
// (e.g. https://<user>.github.io/java-learning/) without extra config.
export default defineConfig({
  base: './',
  plugins: [react(), yamlAsJson()],
  build: {
    rollupOptions: {
      output: {
        // React and the router change rarely; keeping them in their own file means a
        // content update doesn't make returning visitors download them again.
        manualChunks: (id) => (id.includes('node_modules') ? 'vendor' : undefined),
      },
    },
  },
  test: {
    environment: 'node',
  },
});
