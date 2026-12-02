import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Runs on 3001 so it can run next to the shop frontend (3000).
// /api calls are proxied to the API gateway, so no CORS setup is needed in dev.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true },
    },
  },
});
