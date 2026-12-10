import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'

import { exportFiles } from './src/data/export'

/**
 * Writes the machine-readable CV (Markdown, JSON Resume, llms.txt — see
 * src/data/export.ts) next to index.html. The build emits them as assets; the
 * dev server answers them from memory, regenerated on every request.
 */
function cvExports(): Plugin {
  const types: Record<string, string> = {
    md: 'text/markdown; charset=utf-8',
    json: 'application/json; charset=utf-8',
    txt: 'text/plain; charset=utf-8',
  }
  return {
    name: 'cv-exports',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0].replace(/^\//, '') ?? ''
        // Load through Vite so edits to cv.ts show up without a restart.
        const mod = await server.ssrLoadModule('/src/data/export.ts')
        const body = (mod.exportFiles as typeof exportFiles)()[path]
        if (body === undefined) return next()
        res.setHeader('Content-Type', types[path.split('.').pop() ?? ''] ?? 'text/plain')
        res.end(body)
      })
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(exportFiles())) {
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }
}

// The site is published to https://sboe0705.github.io/curriculum-vitae/, so the
// production build needs the repository name as its base path. `npm run dev`
// serves from the root, hence the mode switch.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/curriculum-vitae/' : '/',
  plugins: [vue(), cvExports()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
