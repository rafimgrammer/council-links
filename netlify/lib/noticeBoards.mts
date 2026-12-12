/**
 * 학교 공지 게시판 정보 · 타입 · 제목 나누기 (cheerio 없음 — 화면 코드에서도 가져다 씀)
 * 파싱은 schoolNotices.mts
 */
export const ORIGIN = 'https://www.hallym.ac.kr'

/** Netlify Blobs 저장 위치 */
export const NOTICES_STORE = 'school-notices'
export const NOTICES_KEY = 'notices.json'

export type BoardKey = 'aca' | 'sch' | 'gen'

/**
 * 게시판 목록 주소와 게시판 번호.
 * bbsNo 는 2026-12-12 에 실제 목록 HTML 의 글 링크(/bbs/hallym/{bbsNo}/{articleId}/artclView.do)에서 읽은 값이에요.
 * (학사 157 · 장학 156 · 일반 155 — 메뉴 번호 1134·1135·1136 과는 다름)
 */
export const BOARDS: Record<BoardKey, { tag: string; url: string; bbsNo: string }> = {
  aca: { tag: '학사', url: `${ORIGIN}/hallym/1134/subview.do`, bbsNo: '157' },
  sch: { tag: '장학', url: `${ORIGIN}/hallym/1135/subview.do`, bbsNo: '156' },
  gen: { tag: '일반', url: `${ORIGIN}/hallym/1136/subview.do`, bbsNo: '155' },
}
export const BOARD_ORDER: BoardKey[] = ['aca', 'sch', 'gen']

export interface SchoolNotice {
  id: string // articleId
  board: BoardKey
  no: number | null // 목록의 번호 (상단 고정 공지는 null)
  pinned: boolean
  title: string // 앞의 [부서명] 을 뺀 제목
  dept: string | null // 제목 앞 [교수학습혁신센터] 같은 대괄호 이름
  writer: string // 작성 부서 (목록의 작성자 칸)
  cate: string | null // 일반공지의 분류 (취업/창업 등)
  date: string // 게시일 YYYY-MM-DD
  isNew: boolean
  href: string // 원문 (절대 주소)
}

export interface NoticesPayload {
  updatedAt: string | null // 마지막으로 하나라도 성공한 시각
  checkedAt: string | null // 마지막 실행 시각
  boards: Record<BoardKey, { url: string; ok: boolean; count: number; updatedAt: string | null }>
  items: SchoolNotice[]
}

/** '[교수학습혁신센터] 군 복무 …' → { dept: '교수학습혁신센터', title: '군 복무 …' } */
export function splitDept(raw: string): { dept: string | null; title: string } {
  const t = raw.replace(/\s+/g, ' ').trim()
  const m = t.match(/^\[([^\]]{1,30})\]\s*(.+)$/)
  return m ? { dept: m[1].trim(), title: m[2].trim() } : { dept: null, title: t }
}
