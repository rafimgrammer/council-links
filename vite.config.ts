import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** 로컬 개발(npm run dev)에서도 netlify/functions/*.mts (학교 공지 · 학사일정) 가 돌도록 /.netlify/functions/이름 을 연결 */
const netlifyFunctions = (): Plugin => ({
  name: 'local-netlify-functions',
  configureServer(server) {
    server.middlewares.use('/.netlify/functions', async (req, res, next) => {
      const name = ((req as { url?: string }).url ?? '').split(/[?#]/)[0].replace(/^\//, '')
      if (!/^[a-z-]+$/.test(name)) return next()
      try {
        const mod = await server.ssrLoadModule(`/netlify/functions/${name}.mts`)
        const r: Response = await mod.default()
        res.statusCode = r.status
        r.headers.forEach((v, k) => res.setHeader(k, v))
        res.end(await r.text())
      } catch (e) {
        res.statusCode = 500
        res.end(String(e))
      }
    })
  },
})

export default defineConfig({
  plugins: [react(), netlifyFunctions()],
})
