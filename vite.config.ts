import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** 배포된 사이트 주소 (로컬에서 학교 공지를 빌려 올 곳) */
const LIVE_SITE = 'https://youngwon01.netlify.app'

/** 로컬 개발(npm run dev)에서도 netlify/functions/*.mts (학교 공지 · 학사일정) 가 돌도록 /.netlify/functions/이름 을 연결 */
const netlifyFunctions = (): Plugin => ({
  name: 'local-netlify-functions',
  configureServer(server) {
    server.middlewares.use('/.netlify/functions', async (req, res, next) => {
      const name = ((req as { url?: string }).url ?? '').split(/[?#]/)[0].replace(/^\//, '')
      if (!/^[a-z-]+$/.test(name)) return next()
      try {
        // 학교 공지는 배포 사이트의 저장소(Netlify Blobs)에만 있어서, 로컬에선 배포된 사이트의 결과를 그대로 빌려 씀
        // (학교 서버에 직접 요청하지 않음)
        if (name === 'notices') {
          const r = await fetch(`${LIVE_SITE}/.netlify/functions/notices`, { signal: AbortSignal.timeout(10_000) })
          res.statusCode = r.status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          res.end(await r.text())
          return
        }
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
