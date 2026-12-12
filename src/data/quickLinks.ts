/**
 * 첫 화면 "자주 찾는 서비스" 바로가기 (순서대로 4열 × 2줄)
 *
 * 주소 출처: 한림대 홈페이지(https://www.hallym.ac.kr/hallym/index.do)의 바로가기·메뉴 링크
 * - 학정시 = 홈페이지의 "학생정보시스템"
 * - 컴퓨터공학과 = 학과 전용 사이트가 없어 소프트웨어학부 사이트 (학과 사이트가 생기면 교체)
 * - 학생회 건의함 = 아직 전용 창구가 없어 이 페이지의 문의 섹션(#contact) (건의 폼이 생기면 교체)
 */

/** 아이콘 이름 = components/home/QuickLinks.tsx 의 ICONS 에 있는 lucide-react 아이콘 */
export type QuickLinkIcon =
  | 'ClipboardList'
  | 'LogIn'
  | 'MonitorPlay'
  | 'School'
  | 'Laptop'
  | 'BookOpen'
  | 'Building2'
  | 'MessageSquareHeart'

export type QuickLink = {
  label: string
  /** http(s) 주소는 새 탭, #으로 시작하면 이 페이지 안에서 이동 */
  href: string
  icon: QuickLinkIcon
  /** 강조 (보라 배경 + 흰 아이콘) */
  highlight?: boolean
}

export const QUICK_LINKS: QuickLink[] = [
  { label: '학정시', href: 'https://was1.hallym.ac.kr:8087/hlwc/mdi/Login.html', icon: 'ClipboardList' },
  { label: '한림대 포털', href: 'https://portal.hallym.ac.kr/', icon: 'LogIn' },
  { label: '스마트리드', href: 'https://smartlead.hallym.ac.kr/', icon: 'MonitorPlay' },
  { label: '학교 홈페이지', href: 'https://www.hallym.ac.kr/hallym/index.do', icon: 'School' },
  { label: '컴퓨터공학과', href: 'https://sw.hallym.ac.kr/sw/index.do', icon: 'Laptop' },
  { label: '도서관', href: 'https://library.hallym.ac.kr/', icon: 'BookOpen' },
  { label: '학생생활관', href: 'https://www.hallym.ac.kr/sites/dorm/index.do', icon: 'Building2' },
  { label: '학생회 건의함', href: '#contact', icon: 'MessageSquareHeart', highlight: true },
]
