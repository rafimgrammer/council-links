/**
 * ───────────────────────────────────────────────
 *  학생회 공지 ('소식' 페이지의 학생회 공지 탭) — 크롤링이 아니라 여기에 직접 적어요
 * ───────────────────────────────────────────────
 *  title: 제목 (앞에 [부서명] 을 붙이면 작은 회색 글씨로 따로 보여요)
 *  date:  올린 날 'YYYY-MM-DD' (최근 3일 안이면 '새글' 표시)
 *  href:  누르면 갈 주소 (선택) — '/페이지'면 사이트 안, 'https://…'면 새 탭
 *  최신 글이 위로 오도록 날짜순으로 자동 정렬돼요.
 */
export interface CouncilNotice {
  title: string
  date: string
  href?: string
}

// TODO: 아래 두 개는 예시예요. 실제 학생회 공지로 바꿔 주세요.
export const COUNCIL_NOTICES: CouncilNotice[] = [
  { title: '(예시) 제1대 학생회 신입 부원 모집', date: '2026-12-10', href: '/link' },
  { title: '(예시) 학생회 홈페이지를 준비하고 있어요', date: '2026-12-01' },
]

/** 학생회 공지 탭의 '전체 보기' (게시판 대신 인스타그램) */
export const COUNCIL_NOTICES_MORE = 'https://www.instagram.com/hallym_01/'
