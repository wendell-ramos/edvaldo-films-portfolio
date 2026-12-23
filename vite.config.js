import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { securityHeaders } from './scripts/security-headers.js';

export default defineConfig({
  base: './',
  preview: { headers: securityHeaders },
  // The prerender step copies only approved public files.
  build: { copyPublicDir: false, sourcemap: false },
  plugins: [react()],
});
