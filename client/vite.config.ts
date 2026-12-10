import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In development the client runs on 5173 and sends /api calls to the server on 3000.
    proxy: { '/api': 'http://localhost:3000' },
  },
});
