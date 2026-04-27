import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://localhost:7100',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  test: {
    globals:     true,
    environment: 'jsdom',
    setupFiles:  './src/__tests__/setup.ts',
    coverage: {
      provider:   'v8',
      reporter:   ['text', 'html', 'lcov'],
      include:    ['src/**/*.{ts,tsx}'],
      exclude:    ['src/__tests__/**', 'src/main.tsx'],
    },
  },
});
