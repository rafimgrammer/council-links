import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { COUNCIL_EVENTS } from '../../data/home'
import type { CalendarEvent } from '../../data/home'
import { APPLY_ITEMS } from '../../data/nav'
import { buildWeeklyBrief, kstKey } from '../../lib/weeklyBrief'
import type { BriefNotice, Seg } from '../../lib/weeklyBrief'
import { SmartLink } from '../SmartLink'

/**
 * 첫 화면 바로 아래 '이번 주 한눈에 보기' — 학생회가 채팅으로 알려 주는 모양
 * 문장은 lib/weeklyBrief.ts 가 데이터로 매일 자동으로 만들어요 (손으로 바꿀 필요 없음)
 * - 학생회 행사: data/home.ts 의 COUNCIL_EVENTS, 신청 마감: data/nav.ts 의 APPLY_ITEMS(deadline)
 * - 학사일정·학교 공지: 달력·소식 페이지와 같은 Netlify 함수에서 가져옴 (실패해도 나머지로 문장을 만듦)
 */
const SCHEDULE_API = '/.netlify/functions/schedule'
const NEWS_API = '/.netlify/functions/news'
const TYPING_MS = 600 // 첫 말풍선 전 '입력 중…' 시간
const WAIT_MAX_MS = 2500 // 학사일정·공지를 기다리는 최대 시간 (늦으면 있는 데이터로 먼저 보여 줌)

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const r = await fetch(url, { signal })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json() as Promise<T>
}

const reduceMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const renderSeg = (s: Seg, i: number) => (typeof s === 'string' ? s : <b key={i}>{s.b}</b>)

export function ThisWeek() {
  const [now] = useState(() => new Date())
  const [school, setSchool] = useState<CalendarEvent[]>([])
  const [notices, setNotices] = useState<BriefNotice[]>([])
  const [loaded, setLoaded] = useState(false)
  const [instant] = useState(reduceMotion) // 동작 줄이기: 연출 없이 바로 전부
  const [seen, setSeen] = useState(false)
  const [typed, setTyped] = useState(false)
  const [gaveUp, setGaveUp] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // 학사일정·학교 공지 (모양이 맞는 것만 사용)
  useEffect(() => {
    const ctrl = new AbortController()
    Promise.allSettled([
      getJson<{ events?: unknown }>(SCHEDULE_API, ctrl.signal).then((d) => {
        const list = Array.isArray(d.events) ? (d.events as CalendarEvent[]) : []
        setSchool(list.filter((e) => typeof e?.d === 'string' && DATE_RE.test(e.d) && typeof e.t === 'string' && (e.end === undefined || typeof e.end === 'string')))
      }),
      getJson<{ items?: unknown }>(NEWS_API, ctrl.signal).then((d) => {
        const list = Array.isArray(d.items) ? (d.items as BriefNotice[]) : []
        setNotices(list.filter((n) => typeof n?.title === 'string' && typeof n.date === 'string' && DATE_RE.test(n.date)))
      }),
    ]).then(() => {
      if (!ctrl.signal.aborted) setLoaded(true)
    })
    return () => ctrl.abort()
  }, [])

  // 화면에 들어오면 한 번만 연출 시작
  useEffect(() => {
    const el = cardRef.current
    if (!el || seen) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen])

  useEffect(() => {
    if (!seen || instant) return
    const a = window.setTimeout(() => setTyped(true), TYPING_MS)
    const b = window.setTimeout(() => setGaveUp(true), WAIT_MAX_MS)
    return () => {
      window.clearTimeout(a)
      window.clearTimeout(b)
    }
  }, [seen, instant])

  const brief = useMemo(
    () => buildWeeklyBrief(now, { events: [...COUNCIL_EVENTS, ...school], applies: APPLY_ITEMS, notices }),
    [now, school, notices],
  )

  const phase = instant ? 'shown' : !seen ? 'wait' : typed && (loaded || gaveUp) ? 'shown' : 'typing'

  return (
    <section className="h-sec h-week" aria-labelledby="h-week-title">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow h-week-en">THIS WEEK</p>
          <h2 className="h-h2" id="h-week-title">이번 주 한눈에 보기</h2>
          <p className="h-lead">학생회 일정 · 신청 마감 · 학교 공지를 매일 자동으로 정리해 드려요.</p>
        </div>
      </div>

      <div className="h-chat h-glass" ref={cardRef} data-phase={phase}>
        <div className="h-chat-who">
          <i className="h-chat-av" aria-hidden="true" />
          <b>영원 학생회</b>
          <time dateTime={kstKey(now)}>{brief.date}</time>
        </div>

        <div className="h-chat-body">
          <span className="h-chat-typing" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {brief.bubbles.map((b, i) => (
            <p key={i} className="h-bb" style={{ '--i': i } as CSSProperties}>
              {b.map(renderSeg)}
            </p>
          ))}
        </div>

        <div className="h-chat-qs" style={{ '--i': brief.bubbles.length } as CSSProperties}>
          {brief.actions.map((a) => (
            <SmartLink key={a.label} href={a.href} className="h-chat-q">
              {a.label}
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  )
}
