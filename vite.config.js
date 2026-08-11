import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    // Forensic maths and the risk engine are pure functions over pixel arrays,
    // so they test in node. Anything needing a real <canvas> or getUserMedia is
    // verified in the browser instead.
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
})
