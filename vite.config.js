import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 如果部署到GitHub Pages且仓库名不是username.github.io，请将base改为'/仓库名/'
  // 例如：base: '/personal-website/'
  base: '/personal-website/',
})
