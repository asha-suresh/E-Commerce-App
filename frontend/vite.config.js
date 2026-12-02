import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Port 3000 matches the origin allowed in user-service CorsConfig.
// In dev, /api calls are proxied to the API gateway, so the browser never makes a cross-origin request.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
