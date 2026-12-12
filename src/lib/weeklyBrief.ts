/**
 * ───────────────────────────────────────────────
 *  첫 화면 '이번 주 한눈에 보기' 말풍선 만들기 (순수 함수 — 화면·네트워크와 무관)
 * ───────────────────────────────────────────────
 *  달력 일정(data/home.ts + 학사일정), 신청 항목(data/nav.ts 의 APPLY_ITEMS, deadline),
 *  학교 공지(netlify/functions/news.mts)를 받아서, 오늘(한국 시간) 기준 이번 주(월~일) 문장을 만들어요.
 *  매일 손으로 바꿀 필요 없이 데이터만 채워 두면 됩니다.
 *
 *  문장 우선순위 (최대 3개)
 *   1) 오늘 일정  2) 마감 3일 이내 신청  3) 이번 주 요약  4) 최근 3일 학교 공지  5) 아무것도 없을 때
 *  같은 상황엔 문장 2~3개를 날짜에 따라 번갈아 써요 (같은 날엔 늘 같은 문장).
 */
import type { CalendarEvent } from '../data/home'
import type { ApplyItem } from '../data/nav'

/** 문장 조각: 그냥 글자 또는 굵게({ b }) — 화면에서 <b> 로 그려요 (HTML 문자열을 쓰지 않음) */
export type Seg = string | { b: string }
export type Bubble = Seg[]
export type BriefAction = { label: string; href: string }

export interface BriefNotice {
  title: string
  date: string // YYYY-MM-DD
  href?: string
}

export interface BriefSources {
  events: CalendarEvent[]
  applies: ApplyItem[]
  notices: BriefNotice[]
}

export interface WeeklyBrief {
  /** 프로필 옆 날짜 (예: '12.16 수') */
  date: string
  bubbles: Bubble[]
  actions: BriefAction[]
}

const MAX_BUBBLES = 3
const MAX_ACTIONS = 3
const URGENT_DAYS = 3 // 마감 며칠 전부터 알려 줄지
const NOTICE_DAYS = 3 // 며칠 안에 올라온 공지를 '새로 올라왔다'고 할지
const DAY = 86_400_000
const DOW = ['일', '월', '화', '수', '목', '금', '토']
const EVENTS_HREF = '/events'
const NEWS_HREF = '/news'
const SUGGEST_FALLBACK = '/contact'

/* ───────── 날짜 (한국 시간) ───────── */
/** 한국 날짜 'YYYY-MM-DD' */
export const kstKey = (d: Date) => new Date(d.getTime() + 9 * 3600_000).toISOString().slice(0, 10)
/** 'YYYY-MM-DD' → 1970-01-01 부터 며칠째 (정수) */
const dayNum = (key: string) => Math.round(Date.parse(`${key}T00:00:00Z`) / DAY)
const keyOf = (n: number) => new Date(n * DAY).toISOString().slice(0, 10)
/** 월요일 0 … 일요일 6 (1970-01-01 은 목요일) */
const monIdx = (n: number) => (((n + 3) % 7) + 7) % 7

/* ───────── 조사 (받침 유무) ───────── */
/** 숫자를 한국어로 읽었을 때 받침 (0 영, 1 일, 3 삼, 6 육, 7 칠, 8 팔) */
const DIGIT_BATCHIM = '0136781'
function hasBatchim(word: string): boolean {
  const s = word.replace(/[\s)\]}'"’”.,!?~…·-]+$/u, '')
  const ch = s.at(-1)
  if (!ch) return false
  const code = ch.charCodeAt(0)
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0
  if (/\d/.test(ch)) return DIGIT_BATCHIM.includes(ch)
  return /[lmnr]/i.test(ch) // 영어는 대략 (l·m·n·r 로 끝나면 받침처럼 읽힘)
}
/** josa('정기회의', '이', '가') → '가' */
export const josa = (word: string, withB: string, withoutB: string) => (hasBatchim(word) ? withB : withoutB)

/* ───────── 꾸밈 ───────── */
/** '18:00' → '18시', '18:30' → '18시 30분' */
function fmtTime(t?: string): string {
  const m = t?.match(/^(\d{1,2}):(\d{2})$/)
  if (!m) return ''
  const h = Number(m[1])
  const min = Number(m[2])
  return min ? `${h}시 ${min}분` : `${h}시`
}
/** 신청 항목 이름에서 끝의 '신청' 빼기 ('행사 신청' → '행사', 문장에서 '행사 신청 신청'이 되지 않게) */
const applyName = (label: string) => label.replace(/\s*신청$/, '').trim() || label
const whenLabel = (days: number) => (days === 0 ? '오늘' : days === 1 ? '내일' : days === 2 ? '모레' : `${days}일 뒤`)
const clip = (s: string, n = 34) => (s.length > n ? `${s.slice(0, n).trimEnd()}…` : s)
/** 같은 날엔 같은 문장, 날이 바뀌면 다음 문장 */
const pick = <T,>(list: T[], day: number, salt: number): T => list[(day + salt) % list.length]

export function buildWeeklyBrief(today: Date, src: BriefSources): WeeklyBrief {
  const todayKey = kstKey(today)
  const t = dayNum(todayKey)
  const weekStart = keyOf(t - monIdx(t))
  const weekEnd = keyOf(t - monIdx(t) + 6)
  const [, mm, dd] = todayKey.split('-').map(Number)
  const date = `${mm}.${dd} ${DOW[(monIdx(t) + 1) % 7]}`

  // 이번 주(월~일)에 걸치는 일정
  const weekEvents = src.events.filter((e) => e.d <= weekEnd && (e.end ?? e.d) >= weekStart)
  // 오늘 일정 (시각 순, 시각 없는 건 뒤로)
  const todayEvents = weekEvents
    .filter((e) => e.d <= todayKey && (e.end ?? e.d) >= todayKey)
    .sort((a, b) => (a.time ?? '99').localeCompare(b.time ?? '99'))
  // 받는 중이고 마감일이 있는 신청 (마감 안 지난 것만)
  const openApplies = src.applies
    .filter((a) => a.status === 'open' && a.deadline && /^\d{4}-\d{2}-\d{2}$/.test(a.deadline))
    .map((a) => ({ ...a, left: dayNum(a.deadline!) - t }))
    .filter((a) => a.left >= 0)
    .sort((a, b) => a.left - b.left)
  const urgent = openApplies.filter((a) => a.left <= URGENT_DAYS)
  const weekApplies = openApplies.filter((a) => a.deadline! <= weekEnd)
  // 최근 3일 안에 올라온 학교 공지 (가장 최근 것)
  const notice = src.notices
    .filter((n) => /^\d{4}-\d{2}-\d{2}$/.test(n.date) && t - dayNum(n.date) >= 0 && t - dayNum(n.date) < NOTICE_DAYS)
    .sort((a, b) => b.date.localeCompare(a.date))[0]

  const bubbles: Bubble[] = []

  // 1) 오늘 일정
  if (todayEvents.length) {
    const first = todayEvents[0]
    const time = fmtTime(first.time)
    const pre = time ? `${time} ` : ''
    const more = todayEvents.length - 1
    const name: Bubble = more ? [{ b: first.t }, ` 외 ${more}개`] : [{ b: first.t }]
    const tail = more ? `${more}개` : first.t
    const ig = josa(tail, '이', '가')
    bubbles.push(
      pick<Bubble>(
        [
          [`오늘 ${pre}`, ...name, `${ig} 있어요`],
          [`오늘은 ${pre}`, ...name, `${ig} 있는 날이에요`],
          [`잊지 마세요! 오늘 ${pre}`, ...name, `${ig} 있어요`],
        ],
        t,
        1,
      ),
    )
  }

  // 2) 마감 3일 이내 신청
  urgent.forEach((a, i) => {
    const name = applyName(a.label)
    const when = whenLabel(a.left)
    bubbles.push(
      pick<Bubble>(
        [
          [{ b: name }, ` 신청은 ${when} 마감이에요`],
          [{ b: a.label }, `${josa(a.label, '은', '는')} ${when} 마감! 서둘러 주세요`],
          [`마감 임박! `, { b: `${name} 신청` }, `${josa('신청', '이', '가')} ${when} 끝나요`],
        ],
        t,
        2 + i, // 두 번째 항목은 다른 말투로
      ),
    )
  })

  // 3) 이번 주 요약 (0개인 항목은 빼기)
  const counts: Seg[] = []
  if (weekEvents.length) counts.push({ b: `일정 ${weekEvents.length}개` })
  if (weekApplies.length) counts.push(...(counts.length ? [', '] : []), { b: `신청 ${weekApplies.length}개` })
  if (counts.length) {
    bubbles.push(
      pick<Bubble>(
        [
          ['이번 주엔 ', ...counts, '가 있어요!'],
          ['이번 주는 ', ...counts, '가 기다리고 있어요'],
          ['한 주 동안 ', ...counts, '가 잡혀 있어요!'],
        ],
        t,
        3,
      ),
    )
  }

  // 4) 최근 학교 공지
  if (notice) {
    const title = clip(notice.title)
    bubbles.push(
      pick<Bubble>(
        [
          ['학교 공지가 새로 올라왔어요: ', { b: title }],
          ['새 학교 공지 도착! ', { b: title }],
        ],
        t,
        4,
      ),
    )
  }

  // 5) 아무것도 없을 때
  if (!bubbles.length) {
    bubbles.push(
      pick<Bubble>(
        [
          ['이번 주는 조용한 한 주예요. 건의할 게 있다면 언제든!'],
          ['이번 주는 잡힌 일정이 없어요. 학생회에 하고 싶은 말이 있다면 언제든!'],
          ['여유로운 한 주네요. 건의할 게 있다면 언제든 편하게 남겨 주세요!'],
        ],
        t,
        5,
      ),
    )
  }

  // 바로가기 버튼: 일정 자세히 → 마감 임박 신청 → (모자라면 공지·달력) → 건의하기
  const suggest = src.applies.find((a) => a.label.includes('건의'))
  const actions: BriefAction[] = []
  if (weekEvents.length) actions.push({ label: '일정 자세히', href: EVENTS_HREF })
  for (const a of urgent) {
    if (actions.length >= MAX_ACTIONS - 1) break
    if (a.href === '#') continue // 주소가 아직 없으면 버튼 생략
    actions.push({ label: `${applyName(a.label)} 신청하기`, href: a.href })
  }
  if (actions.length < 1 && notice) actions.push({ label: '공지 보기', href: NEWS_HREF })
  if (actions.length < 1) actions.push({ label: '달력 보기', href: EVENTS_HREF })
  actions.push({ label: '건의하기', href: suggest && suggest.href !== '#' ? suggest.href : SUGGEST_FALLBACK })

  return { date, bubbles: bubbles.slice(0, MAX_BUBBLES), actions }
}
