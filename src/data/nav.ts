/**
 * ───────────────────────────────────────────────
 *  공통 헤더(GNB) 데이터 — 메뉴·신청 항목·바로가기·모집 기간·SNS 를 모두 여기서 관리
 * ───────────────────────────────────────────────
 * 메뉴 href 가 '/페이지' 면 사이트 안의 세부 페이지로 이동 (main.tsx 의 PAGES), http 주소면 새 탭
 */

/* ───────── 메뉴 ───────── */
export type NavLeaf = { label: string; href: string }
export type NavMenu =
  /** 바로 이동 */
  | { kind: 'link'; label: string; href: string; paths: string[] }
  /** 펼침 목록 (학생회) */
  | { kind: 'list'; label: string; items: NavLeaf[]; paths: string[] }
  /** 신청 항목 (상태 배지) */
  | { kind: 'apply'; label: string; paths: string[] }
  /** 바로가기 아이콘 4×2 */
  | { kind: 'quick'; label: string; paths: string[] }

/** paths: 이 메뉴에 밑줄이 그어지는 페이지 주소 */
export const NAV: NavMenu[] = [
  {
    kind: 'list',
    label: '학생회',
    items: [
      { label: '소개', href: '/about' },
      { label: '공약', href: '/pledge' },
      { label: '임원진', href: '/team' },
    ],
    paths: ['/about', '/pledge', '/team'],
  },
  { kind: 'link', label: '동아리', href: '/clubs', paths: ['/clubs'] },
  { kind: 'link', label: '일정', href: '/events', paths: ['/events'] },
  { kind: 'link', label: '소식', href: '/news', paths: ['/news'] },
  { kind: 'apply', label: '신청하기', paths: [] },
  { kind: 'quick', label: '바로가기', paths: [] },
]

/* ───────── 신청하기 ───────── */
/** deadline: 신청 마감일 'YYYY-MM-DD' (한국 날짜, 그날까지). 넣으면 첫 화면 '이번 주 한눈에 보기'가 마감 임박을 알려 줘요 */
/** status: 'open' 신청 중 · 'closed' 마감 · 'soon' 준비 중 (준비 중·마감이면 메뉴에서 눌리지 않음) */
export type ApplyItem = { label: string; href: string; status: 'open' | 'closed' | 'soon'; deadline?: string }

export const APPLY_ITEMS: ApplyItem[] = [
  { label: '행사 신청', href: '#', status: 'soon' }, // TODO: 실제 주소로 교체 (신청을 받기 시작하면 status: 'open')
  { label: '물품 대여', href: '#', status: 'soon' }, // TODO: 실제 주소로 교체 (신청을 받기 시작하면 status: 'open')
  { label: '건의함', href: '/contact', status: 'soon' }, // TODO: 건의 폼이 생기면 주소 교체 + status: 'open' (지금은 문의 페이지)
]

/* ───────── 바로가기 ───────── */
/** 아이콘 이름 = components/QuickIcons.tsx 의 QUICK_ICONS 에 있는 lucide-react 아이콘 */
export type QuickLinkIcon =
  | 'ClipboardList'
  | 'LogIn'
  | 'MonitorPlay'
  | 'School'
  | 'Laptop'
  | 'BookOpen'
  | 'Building2'
  | 'MessageSquareHeart'
  | 'Instagram'

export type QuickLink = { label: string; href: string; icon: QuickLinkIcon; highlight?: boolean }

/** 주소 출처: 한림대 홈페이지(https://www.hallym.ac.kr/hallym/index.do)의 바로가기·메뉴 링크 */
export const QUICK_LINKS: QuickLink[] = [
  { label: '학정시', href: 'https://was1.hallym.ac.kr:8087/hlwc/mdi/Login.html', icon: 'ClipboardList' }, // 홈페이지의 "학생정보시스템"
  { label: '한림대 포털', href: 'https://portal.hallym.ac.kr/', icon: 'LogIn' },
  { label: '스마트리드', href: 'https://smartlead.hallym.ac.kr/', icon: 'MonitorPlay' },
  { label: '학교 홈페이지', href: 'https://www.hallym.ac.kr/hallym/index.do', icon: 'School' },
  { label: '컴퓨터공학과', href: 'https://sw.hallym.ac.kr/sw/index.do', icon: 'Laptop' }, // TODO: 학과 전용 사이트가 생기면 교체 (지금은 소프트웨어학부)
  { label: '도서관', href: 'https://library.hallym.ac.kr/', icon: 'BookOpen' },
  { label: '학생생활관', href: 'https://www.hallym.ac.kr/sites/dorm/index.do', icon: 'Building2' },
  // 학생회 건의함은 건의 폼이 생기면 다시: { label: '학생회 건의함', href: '(폼 주소)', icon: 'MessageSquareHeart', highlight: true }
  { label: '학생회 인스타', href: 'https://www.instagram.com/hallym_01/', icon: 'Instagram', highlight: true },
]

/* ───────── 모집 (지원하기 옆 D-day 배지) ───────── */
export const APPLY_URL = '/link'

/**
 * 모집 기간 'YYYY-MM-DD' (한국 날짜 기준, 마감일 당일까지)
 * - 기간 안: D-3, 마감일 당일 D-DAY
 * - 기간 밖: "모집 예정"
 * - TODO: 실제 모집 기간으로 교체 (end 가 null 이면 마감일 없이 "모집 중")
 */
export const RECRUIT: { start: string | null; end: string | null } = {
  start: null,
  end: null,
}

/** 오늘 기준 배지 문구 */
export function recruitBadge(now = new Date()): string {
  const today = new Date(now.getTime() + 9 * 3600_000).toISOString().slice(0, 10) // 한국 날짜
  const { start, end } = RECRUIT
  if (!end) return start && today < start ? '모집 예정' : '모집 중'
  if ((start && today < start) || today > end) return '모집 예정'
  const days = Math.round((Date.parse(end) - Date.parse(today)) / 86_400_000)
  return days === 0 ? 'D-DAY' : `D-${days}`
}

/* ───────── SNS ───────── */
export const SNS = {
  instagram: 'https://www.instagram.com/hallym_01',
  openchat: '#', // TODO: 카카오톡 오픈채팅 주소로 교체 (그 전엔 "추후 공개"로 흐리게 보임)
}
