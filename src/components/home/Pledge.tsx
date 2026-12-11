/** 공약 목록 — 문구는 여기서 고치면 됩니다 */
const PLEDGES = [
  { no: '01', tag: '소통', title: '언제든 닿는 학생회', text: '익명 건의함과 오픈채팅을 상시 운영하고, 건의에는 [N]일 안에 답합니다.' },
  { no: '02', tag: '학습', title: '함께 공부하는 학과', text: '강의 자료 아카이브, 시험 기간 스터디 매칭, [세부 공약]을 준비합니다.' },
  { no: '03', tag: '행사', title: '기억에 남는 첫 추억', text: 'MT, 체육대회, 종강총회까지. 첫 학번만의 전통을 함께 만듭니다.' },
  { no: '04', tag: '복지', title: '작지만 확실한 복지', text: '사물함·물품 대여, 시험 기간 간식 사업, 학생회비 사용 내역 공개.' },
]

export function Pledge() {
  return (
    <section id="pledge" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>010</span>공약</p>
          <h2 className="h-h2">우리가 약속하는 것</h2>
        </div>
        <p className="h-lead">약속은 지켰을 때 의미가 있습니다. 진행 상황을 이 페이지에서 계속 공개하겠습니다.</p>
      </div>
      <div className="h-grid-4">
        {PLEDGES.map((p) => (
          <div key={p.no} className="h-pledge h-glass h-lift">
            <div className="h-pledge-top">
              <span className="h-pledge-no">{p.no}</span>
              <span className="h-tag">{p.tag}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
