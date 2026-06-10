import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on Vercel and any static host / subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
})
