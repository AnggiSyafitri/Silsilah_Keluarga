import path from 'path';
import { defineConfig } from 'vite'; // <-- 'loadEnv' sudah dihapus
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    // Baris 'const env = ...' sudah dihapus
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // Blok 'define' yang berbahaya sudah dihapus
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});