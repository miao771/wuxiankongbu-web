import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  server: { host: true, port: 5173 },
  // 本机 safe-delete 拦截器会让 vite 的 emptyDir 失败，关掉自动清空产物目录
  build: { emptyOutDir: false }
})
