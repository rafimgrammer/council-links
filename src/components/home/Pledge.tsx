import { useState } from 'react'

/** 공약 목록 — 문구는 여기서 고치면 됩니다 */
const PLEDGES = [
  { no: '01', tag: '소통', title: '익명 건의함 · 오픈채팅', text: '익명 건의함과 오픈채팅을 항상 열어 두고, 들어온 건의에는 꼭 답할게요.' },
  { no: '02', tag: '학습', title: '강의 자료 · 시험 스터디', text: '강의 자료를 한곳에 모아 두고, 시험 기간에는 같이 공부할 사람을 이어 드려요.' },
  { no: '03', tag: '행사', title: 'MT · 체육대회 · 종강총회', text: 'MT, 체육대회, 종강총회를 열어요. 첫 학번이라 전부 처음 해 보는 행사예요.' },
  { no: '04', tag: '복지', title: '사물함 · 물품 대여 · 간식', text: '사물함과 물품 대여, 시험 기간 간식 나눔을 해요. 학생회비를 어디에 썼는지도 공개해요.' },
]

export function Pledge() {
  const [open, setOpen] = useState(0) // 펼쳐진 공약 (-1 이면 모두 접힘)

  return (
    <section id="pledge" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>010</span>공약</p>
          <h2 className="h-h2">학생회가 할 일</h2>
        </div>
        <p className="h-lead">어디까지 했는지는 이 페이지에 계속 업데이트할게요.</p>
      </div>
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
    </section>
  )
}
