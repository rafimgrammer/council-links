// 사진이 생기면 data-picture-slot 이 붙은 div 를
// <img src={...} alt="이름" style={{ width: "100%", aspectRatio: "1 / 1", borderRadius: "18px", objectFit: "cover" }} /> 로 바꾸면 됩니다.
export function Team() {
  return (
    <>
      <section
        id="team"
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
            TEAM
          </p>
          <h2
            style={{ margin: '0', fontSize: 'clamp(30px, 3.6vw, 42px)', fontWeight: '800', letterSpacing: '-0.03em' }}
          >
            함께하는 사람들
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '16px' }}>
          <div
            className="glass"
            style={{
              borderRadius: '24px',
              padding: '12px 12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'center',
            }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '18px',
                background: '#e6dcf5',
                display: 'grid',
                placeItems: 'center',
                color: '#6b6084',
                fontSize: '13px',
              }}
            >
              회장 사진
            </div>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#7a4cb8' }}>회장</span>
            <strong style={{ fontSize: '17px', marginTop: '-6px' }}>[이름]</strong>
          </div>
          <div
            className="glass"
            style={{
              borderRadius: '24px',
              padding: '12px 12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'center',
            }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '18px',
                background: '#e6dcf5',
                display: 'grid',
                placeItems: 'center',
                color: '#6b6084',
                fontSize: '13px',
              }}
            >
              부회장 사진
            </div>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#7a4cb8' }}>부회장</span>
            <strong style={{ fontSize: '17px', marginTop: '-6px' }}>[이름]</strong>
          </div>
          <div
            className="glass"
            style={{
              borderRadius: '24px',
              padding: '12px 12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'center',
            }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '18px',
                background: '#e6dcf5',
                display: 'grid',
                placeItems: 'center',
                color: '#6b6084',
                fontSize: '13px',
              }}
            >
              총무 사진
            </div>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#7a4cb8' }}>총무</span>
            <strong style={{ fontSize: '17px', marginTop: '-6px' }}>[이름]</strong>
          </div>
          <div
            className="glass"
            style={{
              borderRadius: '24px',
              padding: '12px 12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'center',
            }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '18px',
                background: '#e6dcf5',
                display: 'grid',
                placeItems: 'center',
                color: '#6b6084',
                fontSize: '13px',
              }}
            >
              기획부장 사진
            </div>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#7a4cb8' }}>기획부장</span>
            <strong style={{ fontSize: '17px', marginTop: '-6px' }}>[이름]</strong>
          </div>
          <div
            className="glass"
            style={{
              borderRadius: '24px',
              padding: '12px 12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'center',
            }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '18px',
                background: '#e6dcf5',
                display: 'grid',
                placeItems: 'center',
                color: '#6b6084',
                fontSize: '13px',
              }}
            >
              홍보부장 사진
            </div>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#7a4cb8' }}>홍보부장</span>
            <strong style={{ fontSize: '17px', marginTop: '-6px' }}>[이름]</strong>
          </div>
          <div
            className="glass"
            style={{
              borderRadius: '24px',
              padding: '12px 12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'center',
            }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '18px',
                background: '#e6dcf5',
                display: 'grid',
                placeItems: 'center',
                color: '#6b6084',
                fontSize: '13px',
              }}
            >
              복지부장 사진
            </div>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#7a4cb8' }}>복지부장</span>
            <strong style={{ fontSize: '17px', marginTop: '-6px' }}>[이름]</strong>
          </div>
        </div>
      </section>
    </>
  )
}
