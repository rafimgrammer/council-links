/**
 * buildWeeklyBrief 확인용 — 결과 문장을 콘솔에 보여 줘요
 * 실행: node scripts/weeklyBrief.test.ts   (Node 22.6+ 의 타입 지우기 기능 사용)
 */
import { buildWeeklyBrief, kstKey } from '../src/lib/weeklyBrief.ts'
import type { Bubble, BriefSources } from '../src/lib/weeklyBrief.ts'

const text = (b: Bubble) => b.map((s) => (typeof s === 'string' ? s : `<b>${s.b}</b>`)).join('')
const SUGGEST = { label: '건의함', href: '/contact', status: 'open' as const }

function show(title: string, today: Date, src: BriefSources) {
  const r = buildWeeklyBrief(today, src)
  console.log(`\n■ ${title}  (오늘 ${kstKey(today)} · 표시 ${r.date})`)
  r.bubbles.forEach((b) => console.log(`  💬 ${text(b)}`))
  console.log(`  🔘 ${r.actions.map((a) => `[${a.label} → ${a.href}]`).join(' ')}`)
}

// 2026-12-16 수요일 오전 10시 (한국 시간)
const WED = new Date('2026-12-16T10:00:00+09:00')

show('오늘 일정 있음', WED, {
  events: [
    { d: '2026-12-16', t: '학생회 정기회의', k: 'council', time: '18:00' },
    { d: '2026-12-18', t: '종강총회', k: 'council', time: '19:00' },
  ],
  applies: [SUGGEST],
  notices: [{ title: '2026학년도 겨울 계절학기 수강신청 안내', date: '2026-12-15' }],
})

show('마감 내일', WED, {
  events: [{ d: '2026-12-19', t: '기말고사', end: '2026-12-21', k: 'exam' }],
  applies: [
    { label: '물품 대여', href: 'https://example.com/rent', status: 'open', deadline: '2026-12-17' },
    { label: '행사 신청', href: 'https://example.com/event', status: 'open', deadline: '2026-12-19' },
    SUGGEST,
  ],
  notices: [],
})

show('이번 주 비어 있음', WED, { events: [], applies: [SUGGEST], notices: [] })

// 같은 상황이라도 날이 바뀌면 문장이 바뀌는지 (같은 날엔 그대로)
for (const d of ['2026-12-14', '2026-12-15', '2026-12-16']) {
  show(`비어 있음 · ${d}`, new Date(`${d}T09:00:00+09:00`), { events: [], applies: [SUGGEST], notices: [] })
}

// 조사: 받침 있는 이름 / 오늘 일정 여러 개
show('조사·여러 일정', new Date('2026-12-14T23:30:00+09:00'), {
  events: [
    { d: '2026-12-14', t: '개강총회', k: 'council' },
    { d: '2026-12-14', t: 'MT', k: 'council', time: '09:30' },
  ],
  applies: [{ label: '사물함', href: '#', status: 'open', deadline: '2026-12-14' }, SUGGEST],
  notices: [],
})
