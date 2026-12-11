import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, TouchEvent } from 'react'
import { COUNCIL_EVENTS, EVENT_KINDS } from '../../data/home'
import type { CalendarEvent, EventKind } from '../../data/home'

const DOW = ['일', '월', '화', '수', '목', '금', '토']
const pad = (n: number) => String(n).padStart(2, '0')
const SOURCE_URL = 'https://www.hallym.ac.kr/hallym/1062/subview.do'
const API_URL = '/.netlify/functions/schedule'

/** 칸 안에 보여 줄 순서 (학생회 행사 → 공휴일 → 시험 → 학사) */
const ORDER: Record<EventKind, number> = { council: 0, holiday: 1, exam: 2, school: 3 }
const MAX_IN_CELL = 2

const legend = (Object.keys(EVENT_KINDS) as EventKind[]).map((k) => [EVENT_KINDS[k].label, EVENT_KINDS[k].dot] as const)

const todayKey = () => {
  const n = new Date()
  return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`
}

type Status = 'loading' | 'ok' | 'error'

export function Calendar() {
  // 처음엔 오늘이 있는 달
  const [ym, setYm] = useState(() => ({ y: new Date().getFullYear(), m: new Date().getMonth() }))
  const [school, setSchool] = useState<CalendarEvent[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [dir, setDir] = useState<'next' | 'prev' | ''>('') // 달을 넘긴 방향 (슬라이드 효과)
  const [sel, setSel] = useState<string | null>(null) // 누른 날짜 (그날 일정만 보기)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const { y, m } = ym

  // 학사일정 불러오기 (실패해도 학생회 행사는 그대로 보임)
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(API_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { events: CalendarEvent[] }) => {
        // 모양이 맞는 일정만 사용 (서버 응답이 이상해도 화면이 깨지지 않게)
        const ok = (Array.isArray(data.events) ? data.events : []).filter(
          (e) => typeof e?.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.d) && typeof e.t === 'string' && (e.end === undefined || typeof e.end === 'string'),
        )
        setSchool(ok)
        setStatus('ok')
      })
      .catch((e) => {
        if (ctrl.signal.aborted) return
        setStatus('error')
        console.warn('[schedule]', e)
      })
    return () => ctrl.abort()
  }, [])

  const all = useMemo(() => [...COUNCIL_EVENTS, ...school].sort((a, b) => a.d.localeCompare(b.d) || ORDER[a.k] - ORDER[b.k]), [school])

  const { cells, monthEvents } = useMemo(() => {
    const first = new Date(y, m, 1).getDay()
    const days = new Date(y, m + 1, 0).getDate()
    const monthStart = `${y}-${pad(m + 1)}-01`
    const monthEnd = `${y}-${pad(m + 1)}-${pad(days)}`
    // 이번 달에 걸치는 일정만 (여러 날 일정 포함)
    const inMonth = all.filter((e) => e.d <= monthEnd && (e.end ?? e.d) >= monthStart)
    const today = todayKey()

    const total = Math.ceil((first + days) / 7) * 7
    const cells = Array.from({ length: total }, (_, i) => {
      const n = i - first + 1
      const valid = n >= 1 && n <= days
      const key = `${y}-${pad(m + 1)}-${pad(n)}`
      const events = valid
        ? inMonth.filter((e) => e.d <= key && (e.end ?? e.d) >= key).sort((a, b) => ORDER[a.k] - ORDER[b.k])
        : []
      const dow = i % 7
      const holiday = events.some((e) => e.k === 'holiday')
      return {
        key: valid ? key : `pad-${i}`,
        num: valid ? n : '',
        valid,
        today: key === today,
        events,
        color: dow === 0 || holiday ? '#b0306a' : dow === 6 ? '#4a5fb8' : '#2a2040',
      }
    })

    // 목록: 이번 달 안의 날짜 범위로 표시 (지난달에 시작했으면 "~5", 다음 달까지 이어지면 "22~")
    const monthEvents = inMonth.map((e) => {
      const end = e.end ?? e.d
      const sIn = e.d >= monthStart
      const eIn = end <= monthEnd
      const sd = Number(e.d.slice(8))
      const ed = Number(end.slice(8))
      const dayLabel = e.d === end ? String(sd) : sIn && eIn ? `${sd}–${ed}` : sIn ? `${sd}~` : eIn ? `~${ed}` : '계속'
      const kind = EVENT_KINDS[e.k]
      return {
        id: `${e.d}|${end}|${e.t}`,
        start: e.d,
        end,
        title: e.t,
        dayLabel,
        range: dayLabel !== String(sd),
        dow: sIn ? `${DOW[new Date(y, m, sd).getDay()]}요일` : `${Number(e.d.slice(5, 7))}월부터`,
        kindLabel: kind.label,
        bg: kind.bg,
        fg: kind.fg,
      }
    })
    return { cells, monthEvents }
  }, [y, m, all])

  const go = (delta: number) => {
    if (!delta) return
    const d = new Date(y, m + delta, 1)
    setDir(delta > 0 ? 'next' : 'prev')
    setSel(null)
    setYm({ y: d.getFullYear(), m: d.getMonth() })
  }
  const now = new Date()
  const isThisMonth = y === now.getFullYear() && m === now.getMonth()
  const goToday = () => go((now.getFullYear() - y) * 12 + now.getMonth() - m)

  // 휴대폰: 달력을 옆으로 밀면 이전/다음 달
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current
    touch.current = null
    if (!start) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
  }

  const shown = sel ? monthEvents.filter((ev) => ev.start <= sel && ev.end >= sel) : monthEvents
  const selDay = sel ? Number(sel.slice(8)) : 0
  const selLabel = sel ? `${m + 1}월 ${selDay}일 (${DOW[new Date(y, m, selDay).getDay()]})` : ''

  return (
    <section id="events" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>011</span>일정</p>
          <h2 className="h-h2">학사일정 · 학생회 행사</h2>
        </div>
        <div className="h-legend">
          {legend.map(([label, color]) => (
            <span key={label}>
              <i style={{ background: color }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="h-cal-row">
        {/* 달력 */}
        <div className="h-cal h-glass">
          <div className="h-cal-top">
            <button className="h-cal-nav" onClick={() => go(-1)} aria-label="이전 달">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="m15 6-6 6 6 6" />
              </svg>
            </button>
            <div className="h-cal-month" aria-live="polite">
              <span key={`y${y}`} className={dir ? `roll-${dir}` : undefined}>{y}년</span>
              <strong key={`m${y}-${m}`} className={dir ? `roll-${dir}` : undefined}>{m + 1}월</strong>
              {!isThisMonth && (
                <button className="h-cal-today" onClick={goToday}>오늘</button>
              )}
            </div>
            <button className="h-cal-nav" onClick={() => go(1)} aria-label="다음 달">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </div>

          <div className="h-dow">
            {DOW.map((d, i) => (
              <span key={d} style={i === 0 ? { color: '#b0306a' } : i === 6 ? { color: '#4a5fb8' } : undefined}>
                {d}
              </span>
            ))}
          </div>

          <div
            className={`h-days${dir ? ` slide-${dir}` : ''}`}
            key={`${y}-${m}`}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {cells.map((cell, i) => {
              const cls = `h-day${cell.valid ? '' : ' out'}${cell.today ? ' today' : ''}${cell.events.length ? ' has' : ''}${sel === cell.key ? ' sel' : ''}`
              // 달 넘김 물결 효과의 순서 (줄 + 칸)
              const wave = { '--r': Math.floor(i / 7), '--c': i % 7 } as CSSProperties
              const inner = (
                <>
                  <span className="h-day-num" style={{ color: cell.color }}>{cell.num}</span>
                  {cell.events.slice(0, MAX_IN_CELL).map((ev) => (
                    <span key={ev.d + ev.t} className="h-ev" style={{ background: EVENT_KINDS[ev.k].bg, color: EVENT_KINDS[ev.k].fg, '--dot': EVENT_KINDS[ev.k].dot } as CSSProperties}>
                      {ev.t}
                    </span>
                  ))}
                  {cell.events.length > MAX_IN_CELL && <span className="h-ev-more">+{cell.events.length - MAX_IN_CELL}</span>}
                </>
              )
              return cell.valid ? (
                <button
                  key={cell.key}
                  type="button"
                  className={cls}
                  style={wave}
                  title={cell.events.map((e) => e.t).join('\n') || undefined}
                  aria-pressed={sel === cell.key}
                  aria-label={`${m + 1}월 ${cell.num}일${cell.events.length ? `, 일정 ${cell.events.length}개` : ''}`}
                  onClick={() => setSel(sel === cell.key ? null : cell.key)}
                >
                  {inner}
                </button>
              ) : (
                <div key={cell.key} className={cls} style={wave} aria-hidden="true" />
              )
            })}
          </div>
          <p className="h-cal-hint">
            날짜를 누르면 그날 일정만 보여요<span className="h-touch-only"> · 옆으로 밀면 달이 넘어가요</span>
          </p>
        </div>

        {/* 이번 달 일정 목록 */}
        <div className="h-cal-list h-glass">
          <div className="h-cal-list-top">
            <strong key={sel ?? `${y}-${m}`}>{sel ? selLabel : `${m + 1}월의 일정`}</strong>
            {sel && (
              <button className="h-cal-today" onClick={() => setSel(null)}>
                {m + 1}월 전체
              </button>
            )}
          </div>
          {shown.length > 0 ? (
            <div className="h-cal-items" key={`${y}-${m}-${sel ?? 'all'}`}>
              {shown.map((ev, i) => (
                <div key={ev.id} className="h-cal-item" style={{ '--i': Math.min(i, 8) } as CSSProperties}>
                  <div className="h-cal-date">
                    <span>{ev.dow}</span>
                    <b className={ev.range ? 'rng' : undefined}>{ev.dayLabel}</b>
                  </div>
                  <div className="h-cal-info">
                    <strong>{ev.title}</strong>
                    <span style={{ background: ev.bg, color: ev.fg }}>{ev.kindLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="h-cal-empty" key={`${y}-${m}-${sel ?? 'all'}-${status}`}>
              {status === 'loading' ? '학사일정을 불러오는 중…' : sel ? '이날은 일정이 없어요.' : '이번 달엔 일정이 없어요.'}
            </p>
          )}
          <p className="h-cal-note">
            {status === 'error' ? '학사일정을 불러오지 못했어요. ' : '학사일정은 '}
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">한림대 학사일정</a>
            {status === 'error' ? '에서 확인해 주세요.' : ' 기준이에요. 학생회 행사는 추후 입력 예정이에요.'}
          </p>
        </div>
      </div>
    </section>
  )
}
