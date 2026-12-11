export function About() {
  return (
    <>
      <section
        id="about"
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
          style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', textAlign: 'center' }}
        >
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
            ABOUT
          </p>
          <h2
            style={{ margin: '0', fontSize: 'clamp(30px, 3.6vw, 42px)', fontWeight: '800', letterSpacing: '-0.03em' }}
          >
            로고에 담은 세 가지 마음
          </h2>
          <p style={{ margin: '0', maxWidth: '560px', fontSize: '17px', lineHeight: '1.7', color: '#5a4f72' }}>
            숫자 01과 그 둘레를 감싼 고리, 그리고 세 개의 별. 우리가 어떤 학생회가 되고 싶은지를 담았습니다.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div
            className="glass"
            style={{ borderRadius: '28px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <span
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '44px',
                fontWeight: '700',
                color: '#7a4cb8',
                lineHeight: '1',
              }}
            >
              01
            </span>
            <h3 style={{ margin: '0', fontSize: '21px', fontWeight: '800' }}>처음</h3>
            <p style={{ margin: '0', fontSize: '15.5px', lineHeight: '1.7', color: '#5a4f72' }}>
              학과의 첫 학번이 세우는 첫 학생회. 정해진 길이 없기에 우리가 기준을 만듭니다.
            </p>
          </div>
          <div
            className="glass"
            style={{ borderRadius: '28px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <svg
              width="58"
              height="44"
              viewBox="0 0 58 44"
              fill="none"
              stroke="#7a4cb8"
              strokeWidth="3.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M29 22c-6-8-11-12-17-12a10 10 0 0 0 0 24c6 0 11-4 17-12s11-12 17-12a10 10 0 0 1 0 24c-6 0-11-4-17-12Z" />
            </svg>
            <h3 style={{ margin: '0', fontSize: '21px', fontWeight: '800' }}>이어짐</h3>
            <p style={{ margin: '0', fontSize: '15.5px', lineHeight: '1.7', color: '#5a4f72' }}>
              01을 감싼 고리처럼 학생과 학과, 오늘과 다음 학번을 끊김 없이 잇겠습니다.
            </p>
          </div>
          <div
            className="glass"
            style={{ borderRadius: '28px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <svg width="44" height="44" viewBox="0 0 24 24" fill="#7a4cb8" aria-hidden="true">
              <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5C11.3 16.9 7.1 12.7 1.5 12 7.1 11.3 11.3 7.1 12 1.5Z" />
            </svg>
            <h3 style={{ margin: '0', fontSize: '21px', fontWeight: '800' }}>각자의 빛</h3>
            <p style={{ margin: '0', fontSize: '15.5px', lineHeight: '1.7', color: '#5a4f72' }}>
              세 개의 별처럼 한 사람 한 사람이 자기 자리에서 빛날 수 있는 학과를 만듭니다.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
