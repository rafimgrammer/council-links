export function Hero() {
  return (
    <>
      <section
        id="top"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '72px 24px 96px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '48px',
        }}
      >
        <div style={{ flex: '1 1 440px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <p
            style={{
              margin: '0',
              fontFamily: 'Cinzel, serif',
              fontWeight: '700',
              fontSize: '14px',
              letterSpacing: '0.22em',
              color: '#7a4cb8',
            }}
          >
            HALLYM UNIVERSITY · 1ST COMPUTER ENGINEERING
          </p>
          <h1
            style={{
              margin: '0',
              fontFamily: 'Cinzel, serif',
              fontSize: 'clamp(38px, 4.6vw, 62px)',
              lineHeight: '1.12',
              fontWeight: '700',
              letterSpacing: '0.01em',
              color: '#2a2040',
            }}
          >
            From binary,
            <br />
            <span style={{ color: '#7a4cb8' }}>Beyond binary</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '-4px' }}>
            <span
              style={{ width: '36px', height: '1.5px', background: '#7a4cb8', opacity: '0.5' }}
              aria-hidden="true"
            ></span>
            <span style={{ fontSize: '26px', fontWeight: '800', letterSpacing: '0.5em', color: '#7a4cb8' }}>영원</span>
          </div>
          <p style={{ margin: '0', maxWidth: '500px', fontSize: '17px', lineHeight: '1.7', color: '#5a4f72' }}>
            0과 1에서 시작해, 0과 1 너머까지. 한림대학교 컴퓨터공학과의 첫 번째 학생회가 학생 여러분과 함께 걸어갑니다.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
            <a
              href="#pledge"
              className="lift"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 26px',
                borderRadius: '999px',
                background: '#7a4cb8',
                color: '#fff',
                fontWeight: '700',
                fontSize: '16px',
                textDecoration: 'none',
                boxShadow: '0 12px 26px -10px rgba(122,76,184,.6)',
              }}
            >
              공약 살펴보기
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#contact"
              className="glass lift"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '16px 26px',
                borderRadius: '999px',
                color: '#2a2040',
                fontWeight: '700',
                fontSize: '16px',
                textDecoration: 'none',
              }}
            >
              학생회 문의
            </a>
          </div>
        </div>
        <div style={{ flex: '1 1 380px', display: 'flex', justifyContent: 'center' }}>
          <div
            className="emb-wrap"
            style={{ position: 'relative', width: 'min(100%, 460px)', aspectRatio: '1 / 1' }}
            role="img"
            aria-label="한림대학교 컴퓨터공학과 1기 학생회 로고"
          >
            <span className="emb"></span>
          </div>
        </div>
      </section>
    </>
  )
}
