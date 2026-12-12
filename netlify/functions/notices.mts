/**
 * 학교 공지 읽기 (Netlify Function, 읽기 전용)
 * 주소: /.netlify/functions/notices
 *
 * fetch-notices 가 2시간마다 저장한 notices.json(Netlify Blobs)을 그대로 내려 줍니다.
 * 여기서는 학교 사이트에 요청하지 않아요.
 */
import { getStore } from '@netlify/blobs'
import { NOTICES_KEY, NOTICES_STORE } from '../lib/schoolNotices.mts'
import type { NoticesPayload } from '../lib/schoolNotices.mts'

/** cache: false 면 브라우저·CDN 이 저장하지 않음 (빈 결과가 10분 동안 남아 '불러올 수 없어요'가 계속 뜨지 않게) */
const json = (data: unknown, cache = true) =>
  new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...(cache
        ? { 'Cache-Control': 'public, max-age=600', 'Netlify-CDN-Cache-Control': 'public, s-maxage=600' }
        : { 'Cache-Control': 'no-store' }),
    },
  })

export default async function handler(req?: Request): Promise<Response> {
  if (req) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } })
    if (new URL(req.url).search) return new Response('Bad Request', { status: 400 })
  }
  try {
    const data = (await getStore(NOTICES_STORE).get(NOTICES_KEY, { type: 'json' })) as NoticesPayload | null
    return data?.items?.length ? json(data) : json({ updatedAt: null, items: [] }, false)
  } catch (e) {
    // 저장소를 못 읽으면 (로컬 npm run dev 등) 빈 목록 → 화면엔 '학교 홈페이지에서 보기'
    console.warn('[notices]', e)
    return json({ updatedAt: null, items: [] }, false)
  }
}
