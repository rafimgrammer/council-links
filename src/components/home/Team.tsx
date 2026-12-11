/**
 * 임원진 — 여기서 이름과 사진을 고치면 됩니다.
 * 사진: src/assets/team/ 에 넣고 위에서 import 한 뒤 photo 에 넣으세요.
 *   예) import president from '../../assets/team/president.jpg'
 *       { role: '회장', name: '홍길동', photo: president }
 */
const MEMBERS: { role: string; name: string; photo?: string }[] = [
  { role: '회장', name: '[이름]' },
  { role: '부회장', name: '[이름]' },
  { role: '총무', name: '[이름]' },
  { role: '기획부장', name: '[이름]' },
  { role: '홍보부장', name: '[이름]' },
  { role: '복지부장', name: '[이름]' },
]

export function Team() {
  return (
    <section id="team" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>100</span>임원진</p>
          <h2 className="h-h2">함께하는 사람들</h2>
        </div>
      </div>
      <div className="h-team">
        {MEMBERS.map((m) => (
          <div key={m.role} className="h-member h-glass">
            {m.photo ? (
              <img className="h-photo" src={m.photo} alt={`${m.role} ${m.name}`} loading="lazy" />
            ) : (
              <div className="h-photo">{m.role} 사진</div>
            )}
            <span>{m.role}</span>
            <strong>{m.name}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}
