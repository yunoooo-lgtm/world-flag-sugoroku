import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5174,
    host: true,
    proxy: {
      '/voicevox': {
        target: 'http://127.0.0.1:50021',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/voicevox/, '')
      }
    }
  }
});
