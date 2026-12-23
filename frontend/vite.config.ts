import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      // o React fala com /api no mesmo endereço; o Vite reencaminha para o Spring
      '/api': 'http://localhost:8080',
    },
  },
})