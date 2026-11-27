import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth': 'http://localhost:4000',
      '/interpolate': 'http://localhost:4000',
      '/history': 'http://localhost:4000',
      '/video': 'http://localhost:4000',
      '/health': 'http://localhost:4000',
      '/set-tunnel': 'http://localhost:4000',
    },
  },
});
