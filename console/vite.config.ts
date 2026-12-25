import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Tayang di sogan.vercel.app/admin, berdampingan dengan beranda di akar.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/admin/' : '/',
  build: { outDir: '../dist/admin', emptyOutDir: true },
  plugins: [react()],
}))
