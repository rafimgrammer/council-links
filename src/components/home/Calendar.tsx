import { useMemo, useState } from 'react'
import { CALENDAR_START, EVENTS, EVENT_KINDS } from '../../data/home'

const DOW = ['일', '월', '화', '수', '목', '금', '토']
const pad = (n: number) => String(n).padStart(2, '0')

const legend: [string, string][] = [
  ['학생회 행사', '#7a4cb8'],
  ['학사 일정', '#c9b6ec'],
  ['시험', '#f3c5e0'],
]

export function Calendar() {
  const [ym, setYm] = useState({ y: CALENDAR_START.year, m: CALENDAR_START.month - 1 })
  const { y, m } = ym

  const { cells, monthEvents } = useMemo(() => {
    const first = new Date(y, m, 1).getDay()
    const days = new Date(y, m + 1, 0).getDate()
    const total = Math.ceil((first + days) / 7) * 7
    const cells = Array.from({ length: total }, (_, i) => {
      const n = i - first + 1
      const inMonth = n >= 1 && n <= days
      const key = `${y}-${pad(m + 1)}-${pad(n)}`
      const events = inMonth ? EVENTS.filter((e) => e.d === key).map((e) => ({ title: e.t, ...EVENT_KINDS[e.k] })) : []
      const dow = i % 7
      return {
        num: inMonth ? n : '',
        events,
        bg: inMonth ? (events.length ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.5)') : 'transparent',
        color: dow === 0 ? '#b0306a' : dow === 6 ? '#4a5fb8' : '#2a2040',
      }
    })

    type Item = {
      title: string
      start: number
      end: number
      dayLabel: string
      dow: string
      kindLabel: string
      bg: string
      fg: string
    }
    const monthEvents: Item[] = []
    const prefix = `${y}-${pad(m + 1)}-`
    EVENTS.filter((e) => e.d.startsWith(prefix)).forEach((e) => {
      const last = monthEvents[monthEvents.length - 1]
      const day = Number(e.d.slice(8))
      if (last && last.title === e.t && last.end === day - 1) {
        last.end = day
        last.dayLabel = `${last.start}–${day}`
        return
      }
      const kind = EVENT_KINDS[e.k]
      monthEvents.push({
        title: e.t,
        start: day,
        end: day,
        dayLabel: String(day),
        dow: `${DOW[new Date(y, m, day).getDay()]}요일`,
        kindLabel: kind.label,
        bg: kind.bg,
        fg: kind.fg,
      })
    })
    return { cells, monthEvents }
  }, [y, m])

  const go = (delta: number) => {
    const d = new Date(y, m + delta, 1)
    setYm({ y: d.getFullYear(), m: d.getMonth() })
  }

  return (
    <section id="events" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>011</span>일정</p>
          <h2 className="h-h2">학과 일정 한눈에 보기</h2>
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
            <div className="h-cal-month">
              <span>{y}년</span>
              <strong>{m + 1}월</strong>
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

          <div className="h-days">
            {cells.map((cell, i) => (
              <div key={i} className="h-day" style={{ background: cell.bg }}>
                <span className="h-day-num" style={{ color: cell.color }}>{cell.num}</span>
                {cell.events.map((ev, j) => (
                  <span key={j} className="h-ev" title={ev.title} style={{ background: ev.bg, color: ev.fg }}>
                    {ev.title}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 이번 달 일정 목록 */}
        <div className="h-cal-list h-glass">
          <strong>{m + 1}월의 일정</strong>
          {monthEvents.length > 0 ? (
            <div className="h-cal-items">
              {monthEvents.map((ev) => (
                <div key={ev.title + ev.start} className="h-cal-item">
                  <div className="h-cal-date">
                    <span>{ev.dow}</span>
                    <b>{ev.dayLabel}</b>
                  </div>
                  <div className="h-cal-info">
                    <strong>{ev.title}</strong>
                    <span style={{ background: ev.bg, color: ev.fg }}>{ev.kindLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="h-cal-empty">이번 달에는 등록된 일정이 없습니다.</p>
          )}
          <p className="h-cal-note">※ 지금 날짜는 예시입니다. 실제 학사 일정으로 바꿔 주세요.</p>
        </div>
      </div>
    </section>
  )
}
