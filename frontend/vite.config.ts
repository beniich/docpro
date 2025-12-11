import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'esbuild', // Fix for terser issues
    esbuild: {
      drop: ['console', 'debugger'],
    },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:5000', // Proxy to backend
    },
  },
});
