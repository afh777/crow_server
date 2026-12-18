import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://100.106.35.78:18080',
      '/fellowship': "http://100.106.35.78:18080",
    },
  },
})
