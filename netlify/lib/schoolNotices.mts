/**
 * 한림대 학교 공지(학사·장학·일반) 목록 파싱 — 순수 함수
 * - 크롤러: netlify/functions/fetch-notices.mts (2시간마다)
 * - 읽기:   netlify/functions/notices.mts
 * - 화면:   src/components/home/News.tsx 는 noticeBoards.mts (cheerio 없는 부분)만 가져다 씀
 *
 * 학교 게시판은 서버에서 표(<table>)로 그려져 와서 cheerio 로 읽으면 됩니다 (브라우저 자동화 불필요).
 */
import { load } from 'cheerio'
import { BOARDS, ORIGIN, splitDept } from './noticeBoards.mts'
import type { BoardKey, SchoolNotice } from './noticeBoards.mts'

export * from './noticeBoards.mts'

const normDate = (s: string) => {
  const m = s.trim().match(/(\d{4})[.-](\d{1,2})[.-](\d{1,2})/)
  return m ? `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}` : ''
}

/** 게시판 목록 HTML → 공지 배열 (상단 고정 + 일반 글, 같은 글은 한 번만) */
export function parseList(html: string, board: BoardKey): SchoolNotice[] {
  const $ = load(html)
  const { bbsNo } = BOARDS[board]
  const byId = new Map<string, SchoolNotice>()
  $('table tbody tr').each((_, tr) => {
    const row = $(tr)
    const a = row.find('td.td-title a').first()
    const abs = new URL(a.attr('href') ?? '', ORIGIN).href // 상대 주소 → 절대 주소
    const m = abs.match(/^https:\/\/www\.hallym\.ac\.kr\/bbs\/hallym\/(\d+)\/(\d+)\/artclView\.do$/)
    if (!m) return
    if (m[1] !== bbsNo) console.warn(`[notices] ${board}: 게시판 번호가 바뀐 듯 (${m[1]} ≠ ${bbsNo})`)
    const id = m[2]
    const date = normDate(row.find('td.td-date').text())
    const strong = a.find('strong').first().text()
    if (!date || !strong.trim()) return
    const pinned = row.hasClass('notice') || row.find('td.td-title').hasClass('notice')
    const noText = row.find('td.td-num').text().trim()
    const no = /^\d+$/.test(noText) ? Number(noText) : null
    const isNew = a.find('.new').length > 0
    const prev = byId.get(id)
    if (prev) {
      // 상단 고정 공지가 아래 목록에도 또 나오면 한 번만
      prev.pinned ||= pinned
      prev.no ??= no
      prev.isNew ||= isNew
      return
    }
    const { dept, title } = splitDept(strong)
    byId.set(id, {
      id,
      board,
      no,
      pinned,
      title,
      dept,
      writer: row.find('td.td-write').text().replace(/\s+/g, ' ').trim(),
      cate: a.find('.cate-name').first().text().trim() || null,
      date,
      isNew,
      href: abs,
    })
  })
  return [...byId.values()]
}
