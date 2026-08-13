import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// 冒烟测试专用：把依赖全部打进产物，避免 node ESM 解析 boardgame.io/client 目录导入失败
export default defineConfig({
  root: fileURLToPath(new URL('..', import.meta.url)),
  publicDir: false,
  ssr: {
    noExternal: ['boardgame.io', 'inkjs', 'rot-js', 'honeycomb-grid', 'immer', 'lodash.isplainobject']
  },
  build: {
    ssr: 'tools/smoke.ts',
    outDir: 'dist_smoke',
    emptyOutDir: false,
    target: 'node20',
    rollupOptions: {
      output: { format: 'es', entryFileNames: 'smoke.js' }
    }
  }
})
