/**
 * 공약 — 분야별 목록 (출처: 제1대 학생회 선거 포스터, docs/poster-A2.pdf)
 * 분야를 더하거나 항목을 고치려면 아래 PLEDGES 만 바꾸면 됩니다. wide: 넓은 화면에서 한 줄을 다 쓰는 분야
 */
const PLEDGES: { tag: string; items: string[]; wide?: boolean }[] = [
  {
    tag: '복지·소통',
    wide: true,
    items: ['시험기간 간식사업', '우산·충전기 등 복지 물품 대여', '비상·위생용품 구비', '강의실 개방사업', '학과 오픈채팅방 운영', '주요 학사일정 공유'],
  },
  {
    tag: '행사·친목',
    items: ['신입생 OT·MT 진행', '계절·게릴라 행사 개최', '선후배 밥약 사업'],
  },
  {
    tag: '학술·교육',
    items: ['선후배 멘토·멘티', '코딩 콘테스트 개최', '수강신청·학술 정보 제공'],
  },
]

export function Pledge() {
  return (
    <section id="pledge" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <h2 className="h-h2">학생회가 할 일</h2>
        </div>
      </div>
      <div className="h-pgroups">
        {PLEDGES.map((g) => (
          <section key={g.tag} className={`h-pgroup h-glass${g.wide ? ' wide' : ''}`} aria-labelledby={`pledge-${g.tag}`}>
            <h3 id={`pledge-${g.tag}`} className="h-pgroup-tag">{g.tag}</h3>
            <ul>
              {g.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}
