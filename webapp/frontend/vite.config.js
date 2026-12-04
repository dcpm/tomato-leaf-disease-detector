import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // During development, send API calls to the FastAPI backend (no CORS setup needed)
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})
