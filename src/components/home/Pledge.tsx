export function Pledge() {
  return (
    <>
      <section
        id="pledge"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '48px 24px 88px',
          display: 'flex',
          flexDirection: 'column',
          gap: '36px',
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
              PLEDGE
            </p>
            <h2
              style={{ margin: '0', fontSize: 'clamp(30px, 3.6vw, 42px)', fontWeight: '800', letterSpacing: '-0.03em' }}
            >
              우리가 약속하는 것
            </h2>
          </div>
          <p style={{ margin: '0', maxWidth: '420px', fontSize: '16px', lineHeight: '1.7', color: '#5a4f72' }}>
            약속은 지켰을 때 의미가 있습니다. 진행 상황을 이 페이지에서 계속 공개하겠습니다.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '18px' }}>
          <div
            className="glass lift"
            style={{ borderRadius: '26px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Cinzel, serif', fontWeight: '700', fontSize: '15px', color: '#7a4cb8' }}>
                01
              </span>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: 'rgba(122,76,184,.12)',
                  color: '#5a3292',
                }}
              >
                소통
              </span>
            </div>
            <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '800', lineHeight: '1.4' }}>언제든 닿는 학생회</h3>
            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.7', color: '#5a4f72' }}>
              익명 건의함과 오픈채팅을 상시 운영하고, 건의에는 [N]일 안에 답합니다.
            </p>
          </div>
          <div
            className="glass lift"
            style={{ borderRadius: '26px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Cinzel, serif', fontWeight: '700', fontSize: '15px', color: '#7a4cb8' }}>
                02
              </span>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: 'rgba(122,76,184,.12)',
                  color: '#5a3292',
                }}
              >
                학습
              </span>
            </div>
            <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '800', lineHeight: '1.4' }}>함께 공부하는 학과</h3>
            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.7', color: '#5a4f72' }}>
              강의 자료 아카이브, 시험 기간 스터디 매칭, [세부 공약]을 준비합니다.
            </p>
          </div>
          <div
            className="glass lift"
            style={{ borderRadius: '26px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Cinzel, serif', fontWeight: '700', fontSize: '15px', color: '#7a4cb8' }}>
                03
              </span>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: 'rgba(122,76,184,.12)',
                  color: '#5a3292',
                }}
              >
                행사
              </span>
            </div>
            <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '800', lineHeight: '1.4' }}>기억에 남는 첫 추억</h3>
            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.7', color: '#5a4f72' }}>
              MT, 체육대회, 종강총회까지. 첫 학번만의 전통을 함께 만듭니다.
            </p>
          </div>
          <div
            className="glass lift"
            style={{ borderRadius: '26px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Cinzel, serif', fontWeight: '700', fontSize: '15px', color: '#7a4cb8' }}>
                04
              </span>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: 'rgba(122,76,184,.12)',
                  color: '#5a3292',
                }}
              >
                복지
              </span>
            </div>
            <h3 style={{ margin: '0', fontSize: '20px', fontWeight: '800', lineHeight: '1.4' }}>작지만 확실한 복지</h3>
            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.7', color: '#5a4f72' }}>
              사물함·물품 대여, 시험 기간 간식 사업, 학생회비 사용 내역 공개.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
