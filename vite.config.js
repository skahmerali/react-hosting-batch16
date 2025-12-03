import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        base: '/react-hosting-batch16/', // Add this line
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})
