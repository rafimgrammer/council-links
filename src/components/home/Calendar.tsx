import { useMemo, useState } from 'react'
import { CALENDAR_START, EVENTS, EVENT_KINDS } from '../../data/home'

const DOW = ['일', '월', '화', '수', '목', '금', '토']
const pad = (n: number) => String(n).padStart(2, '0')

const navBtn = {
  width: '44px',
  height: '44px',
  borderRadius: '50%',
  border: '1px solid rgba(122,76,184,.2)',
  background: '#fff',
  color: '#7a4cb8',
  cursor: 'pointer',
  display: 'grid',
  placeItems: 'center',
} as const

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
    <section
      id="events"
      style={{
        maxWidth: '1180px',
        margin: '0 auto',
        padding: '48px 24px 88px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <p
            style={{
              margin: '0',
              fontFamily: 'Cinzel, serif',
              fontWeight: '700',
              fontSize: '13px',
              letterSpacing: '0.24em',
              color: '#7a4cb8',
            }}
          >
            CALENDAR
          </p>
          <h2
            style={{ margin: '0', fontSize: 'clamp(30px, 3.6vw, 42px)', fontWeight: '800', letterSpacing: '-0.03em' }}
          >
            학과 일정 한눈에 보기
          </h2>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            fontSize: '13.5px',
            fontWeight: '600',
            color: '#4b4065',
          }}
        >
          {legend.map(([label, color]) => (
            <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: color }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'stretch' }}>
        {/* 달력 */}
        <div
          className="glass"
          style={{
            flex: '3 1 600px',
            minWidth: '0',
            borderRadius: '30px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
            <button onClick={() => go(-1)} aria-label="이전 달" style={navBtn}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m15 6-6 6 6 6" />
              </svg>
            </button>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span style={{ fontSize: '15px', fontWeight: '700', color: '#6b6084' }}>{y}년</span>
              <strong style={{ fontSize: '30px', fontWeight: '900', letterSpacing: '-0.03em', color: '#2a2040' }}>
                {m + 1}월
              </strong>
            </div>
            <button onClick={() => go(1)} aria-label="다음 달" style={navBtn}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: '6px',
              textAlign: 'center',
              fontSize: '12.5px',
              fontWeight: '700',
              color: '#6b6084',
            }}
          >
            {DOW.map((d, i) => (
              <span key={d} style={i === 0 ? { color: '#b0306a' } : i === 6 ? { color: '#4a5fb8' } : undefined}>
                {d}
              </span>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '6px' }}>
            {cells.map((cell, i) => (
              <div
                key={i}
                style={{
                  minHeight: '86px',
                  padding: '8px 6px',
                  borderRadius: '14px',
                  background: cell.bg,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  minWidth: '0',
                }}
              >
                <span style={{ fontSize: '13.5px', fontWeight: '700', color: cell.color, paddingLeft: '2px' }}>
                  {cell.num}
                </span>
                {cell.events.map((ev, j) => (
                  <span
                    key={j}
                    title={ev.title}
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '700',
                      lineHeight: '1.3',
                      padding: '3px 6px',
                      borderRadius: '6px',
                      background: ev.bg,
                      color: ev.fg,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {ev.title}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 이번 달 일정 목록 */}
        <div
          className="glass"
          style={{
            flex: '1 1 280px',
            minWidth: '0',
            borderRadius: '30px',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <strong style={{ fontSize: '18px', fontWeight: '800' }}>{m + 1}월의 일정</strong>
          {monthEvents.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {monthEvents.map((ev) => (
                <div
                  key={ev.title + ev.start}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '12px 14px',
                    borderRadius: '16px',
                    background: 'rgba(255,255,255,.72)',
                  }}
                >
                  <div
                    style={{
                      flex: 'none',
                      width: '48px',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#6b6084' }}>{ev.dow}</span>
                    <span style={{ fontSize: '22px', fontWeight: '900', color: '#7a4cb8', lineHeight: '1.1' }}>
                      {ev.dayLabel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: '0' }}>
                    <strong style={{ fontSize: '15px' }}>{ev.title}</strong>
                    <span
                      style={{
                        alignSelf: 'flex-start',
                        fontSize: '11.5px',
                        fontWeight: '700',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: ev.bg,
                        color: ev.fg,
                      }}
                    >
                      {ev.kindLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ margin: '0', fontSize: '15px', color: '#6b6084', lineHeight: '1.6' }}>
              이번 달에는 등록된 일정이 없습니다.
            </p>
          )}
          <p style={{ margin: 'auto 0 0', fontSize: '12.5px', color: '#6b6084', lineHeight: '1.6' }}>
            ※ 지금 날짜는 예시입니다. 실제 학사 일정으로 바꿔 주세요.
          </p>
        </div>
      </div>
    </section>
  )
}
