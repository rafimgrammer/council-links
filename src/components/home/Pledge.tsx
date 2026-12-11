import { useState } from 'react'

/**
 * 공약 목록 — 확정되면 여기에 적으면 됩니다. 비어 있으면 "추후 입력 예정"이 보여요.
 * 형식: { no: '01', tag: '분류', title: '공약 제목', text: '설명' }
 */
const PLEDGES: { no: string; tag: string; title: string; text: string }[] = []

export function Pledge() {
  const [open, setOpen] = useState(0) // 펼쳐진 공약 (-1 이면 모두 접힘)

  return (
    <section id="pledge" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>010</span>공약</p>
          <h2 className="h-h2">학생회가 할 일</h2>
        </div>
      </div>
      {PLEDGES.length === 0 ? (
        <p className="h-tbd h-glass">
          <i aria-hidden="true" />
          공약은 추후 입력 예정이에요.
        </p>
      ) : (
      <div className="h-plist h-glass">
        {PLEDGES.map((p, i) => {
          const on = open === i
          return (
            <div key={p.no} className={`h-pitem${on ? ' open' : ''}`}>
              <button
                className="h-phead"
                aria-expanded={on}
                aria-controls={`pledge-${p.no}`}
                id={`pledge-btn-${p.no}`}
                onClick={() => setOpen(on ? -1 : i)}
              >
                <span className="h-pledge-no">{p.no}</span>
                <span className="h-ptitle">{p.title}</span>
                <span className="h-tag">{p.tag}</span>
                <svg className="h-pchev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className="h-pbody" id={`pledge-${p.no}`} role="region" aria-labelledby={`pledge-btn-${p.no}`}>
                <div>
                  <p>{p.text}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      )}
    </section>
  )
}
