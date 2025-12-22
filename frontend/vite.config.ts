import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  esbuild: {
    drop: ['console', 'debugger'],
  },
  build: {
    minify: 'esbuild', // Fix for terser issues
  },
  server: {
    proxy: {
      '/api': 'http://localhost:5000', // Proxy to backend
    },
  },
});
