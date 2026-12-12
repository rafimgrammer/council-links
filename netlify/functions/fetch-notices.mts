/**
 * 학교 공지 크롤러 (Netlify Scheduled Function) — 2시간마다 자동 실행
 *
 * 학사·장학·일반공지 게시판 1페이지를 읽어 Netlify Blobs 의 notices.json 에 저장합니다.
 * 방문자 화면은 /.netlify/functions/notices 로 저장된 결과만 읽어서, 학교 서버에는 이 함수만 요청해요.
 *
 * - 요청 예절: User-Agent 에 사이트 이름, 게시판 사이 1초 간격, 요청마다 10초 타임아웃
 * - 게시판을 못 읽으면 그 게시판은 이전 데이터를 그대로 둠 (전부 실패하면 저장된 데이터 그대로)
 * - 배포 직후 바로 채우려면 Netlify 관리 화면 → Functions → fetch-notices → "Run now"
 */
import { getStore } from '@netlify/blobs'
import { BOARD_ORDER, BOARDS, NOTICES_KEY, NOTICES_STORE, parseList } from '../lib/schoolNotices.mts'
import type { NoticesPayload, SchoolNotice } from '../lib/schoolNotices.mts'

export const config = { schedule: '0 */2 * * *' } // 2시간마다 (UTC 기준 짝수 시 정각)

const USER_AGENT = 'Mozilla/5.0 (compatible; youngwon01-council-site/1.0; +https://youngwon01.netlify.app)'
const GAP_MS = 1000 // 게시판 사이 간격
const TIMEOUT_MS = 10_000

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function getHtml(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'text/html', 'Accept-Language': 'ko' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.text()
}

const emptyBoards = (): NoticesPayload['boards'] => ({
  aca: { url: BOARDS.aca.url, ok: false, count: 0, updatedAt: null },
  sch: { url: BOARDS.sch.url, ok: false, count: 0, updatedAt: null },
  gen: { url: BOARDS.gen.url, ok: false, count: 0, updatedAt: null },
})

export default async function handler(): Promise<Response> {
  const store = getStore(NOTICES_STORE)
  const prev = (await store.get(NOTICES_KEY, { type: 'json' }).catch(() => null)) as NoticesPayload | null
  const now = new Date().toISOString()
  const boards = prev ? structuredClone(prev.boards) : emptyBoards()
  const items: SchoolNotice[] = []
  const log: string[] = []

  for (const [i, key] of BOARD_ORDER.entries()) {
    if (i) await sleep(GAP_MS)
    try {
      const list = parseList(await getHtml(BOARDS[key].url), key)
      if (!list.length) throw new Error('목록이 비어 있음 (학교 사이트 구조 변경?)')
      items.push(...list)
      boards[key] = { url: BOARDS[key].url, ok: true, count: list.length, updatedAt: now }
      log.push(`${BOARDS[key].tag}: ${list.length}개`)
    } catch (e) {
      // 실패한 게시판은 이전 글을 그대로 유지
      items.push(...(prev?.items ?? []).filter((n) => n.board === key))
      boards[key] = { ...boards[key], ok: false }
      log.push(`${BOARDS[key].tag}: 실패 (${e instanceof Error ? e.message : e}) — 이전 데이터 유지`)
    }
  }

  const anyOk = BOARD_ORDER.some((k) => boards[k].ok)
  items.sort((a, b) => b.date.localeCompare(a.date) || Number(b.id) - Number(a.id))
  const payload: NoticesPayload = anyOk || !prev
    ? { updatedAt: anyOk ? now : null, checkedAt: now, boards, items }
    : { ...prev, checkedAt: now } // 전부 실패: 저장된 데이터 그대로, 확인 시각만
  await store.setJSON(NOTICES_KEY, payload)

  console.log('[fetch-notices]', JSON.stringify({ ok: anyOk, boards: log }))
  return new Response(JSON.stringify({ ok: anyOk, boards: log }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } })
}
