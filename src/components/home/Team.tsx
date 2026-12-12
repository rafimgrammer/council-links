import { Link } from 'react-router-dom'
import president from '../../assets/team/president.webp'
import vice from '../../assets/team/vice.webp'

/**
 * 임원진 조직도 — 여기서 이름을 고치면 됩니다.
 * name 을 '' 로 두면 '공석' 으로 보이고, 누르면 지원 페이지(/link)로 갑니다.
 */
/** 회장단 — 사진·이력 출처: 선거 포스터 (docs/poster-A2.pdf). history: [연도, 내용] */
const LEADERS: { role: string; name: string; photo: string; history: [string, string][] }[] = [
  {
    role: '회장',
    name: '소선웅',
    photo: president,
    history: [
      ['2023', '한림대학교 소프트웨어학부 입학'],
      ['2023', "제5대 빅데이터 학생회 'RETURN' 홍보부원"],
      ['2023', '정보과학대학 선거관리위원회 위원'],
      ['2025', '제1기갑여단 만기 전역'],
      ['2026', "제7대 빅데이터 학생회 'TRY' 홍보국장"],
      ['2026', 'SW교과목 멘토링 멘토'],
    ],
  },
  {
    role: '부회장',
    name: '강수연',
    photo: vice,
    history: [
      ['2024', '한림대학교 소프트웨어학부 입학'],
      ['2024', "제6대 빅데이터 학생회 'WISH' 홍보부원"],
      ['2024', '중앙 동아리 클러치 창설'],
      ['2025', "제7대 스마트 IoT 학생회 'LOAD' 홍보부장"],
      ['2026', "제7대 빅데이터 학생회 'TRY' 사무기획국장"],
    ],
  },
]

/** 'RETURN' 처럼 따옴표로 묶인 이름은 중간에 줄이 바뀌지 않게 */
const keepQuoted = (t: string) =>
  t.split(/('[^']+')/).map((part, i) => (i % 2 ? <span key={i} className="h-nowrap">{part}</span> : part))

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
          <h2 className="h-h2">제1대 학생회 조직도</h2>
        </div>
      </div>

      <div className="h-orgc">
        <div className="h-orgc-top">
          {LEADERS.map((l) => (
            <article key={l.role} className="h-lead-card">
              <div className="h-lead-photo">
                <img src={l.photo} alt={`${l.role} ${l.name}`} loading="eager" decoding="async" />
              </div>
              <div className="h-lead-info">
                <p className="h-lead-name">
                  <span className="h-lead-role">{l.role}</span>
                  <strong>{l.name}</strong>
                </p>
                <ul className="h-lead-hist">
                  {l.history.map(([y, t]) => (
                    <li key={t}>
                      <b>{y}</b>
                      <span>{keepQuoted(t)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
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
                        공석<em>지원하기</em>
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
