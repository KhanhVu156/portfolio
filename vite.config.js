import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' -> đường dẫn tương đối, chạy được trên GitHub Pages ở mọi sub-path
export default defineConfig({
  plugins: [react()],
  base: './',
})
