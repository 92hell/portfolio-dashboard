import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Tests: `npm test` (Vitest + Testing Library, in jsdom).
// In dev, the Spring Boot API runs on :8080 and Vite proxies /api to it.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test-setup.js',
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
