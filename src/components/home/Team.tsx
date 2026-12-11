import { Link } from 'react-router-dom'

/**
 * 임원진 조직도 — 여기서 이름을 고치면 됩니다.
 * name 을 '' 로 두면 '공석' 으로 보이고, 누르면 지원 페이지(/link)로 갑니다.
 */
const LEADERS = [
  { role: '회장', name: '소선웅' },
  { role: '부회장', name: '강수연' },
]

const DEPTS: { name: string; members: { role: string; name: string }[] }[] = [
  {
    name: '홍보국',
    members: [
      { role: '국장', name: '박채연' },
      { role: '부장', name: '문승현' },
      { role: '부장', name: '윤진성' },
      { role: '부원', name: '' },
    ],
  },
  {
    name: '총무국',
    members: [
      { role: '국장', name: '강건우' },
      { role: '부원', name: '' },
    ],
  },
  {
    name: '사무기획국',
    members: [
      { role: '국장', name: '박제민' },
      { role: '부장', name: '김유진' },
      { role: '부원', name: '' },
    ],
  },
  {
    name: '복지국',
    members: [
      { role: '국장', name: '윤도원' },
      { role: '부장', name: '김신우' },
      { role: '부원', name: '' },
    ],
  },
  {
    name: '대외국',
    members: [
      { role: '국장', name: '이종민' },
      { role: '부장', name: '조해교' },
      { role: '부원', name: '' },
    ],
  },
]

export function Team() {
  return (
    <section id="team" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>100</span>임원진</p>
          <h2 className="h-h2">제1대 학생회 조직도</h2>
        </div>
      </div>

      <div className="h-orgc">
        <div className="h-orgc-top">
          {LEADERS.map((l) => (
            <div key={l.role} className="h-lead-card">
              <span>{l.role}</span>
              <strong>{l.name}</strong>
            </div>
          ))}
        </div>

        <div className="h-orgc-depts">
          {DEPTS.map((d) => (
            <article key={d.name} className="h-dept">
              <h3>{d.name}</h3>
              <ul>
                {d.members.map((mb, i) => (
                  <li key={i} className={mb.name ? undefined : 'vac'}>
                    <span>{mb.role}</span>
                    {mb.name ? (
                      <b>{mb.name}</b>
                    ) : (
                      <Link to="/link" aria-label={`${d.name} ${mb.role} 공석, 지원하기`}>
                        공석<em>지원 →</em>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
