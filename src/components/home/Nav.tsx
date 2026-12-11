export function Nav() {
  return (
    <>
      <div style={{ maxWidth: '1180px', margin: '0 auto', padding: '20px 24px 0' }}>
        <nav
          className="glass"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '10px 12px 10px 16px',
            borderRadius: '999px',
          }}
        >
          <a
            href="#top"
            style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#2a2040' }}
          >
            <span className="mk" style={{ width: '34px', height: '34px', display: 'block' }}></span>
            <span style={{ fontWeight: '800', fontSize: '15px', letterSpacing: '-0.02em' }}>
              컴퓨터공학과 1기 학생회
            </span>
          </a>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '4px',
              fontSize: '14px',
              fontWeight: '600',
            }}
          >
            <a href="#about" style={{ padding: '10px 12px', color: '#4b4065', textDecoration: 'none' }}>
              소개
            </a>
            <a href="#pledge" style={{ padding: '10px 12px', color: '#4b4065', textDecoration: 'none' }}>
              공약
            </a>
            <a href="#events" style={{ padding: '10px 12px', color: '#4b4065', textDecoration: 'none' }}>
              행사
            </a>
            <a href="#team" style={{ padding: '10px 12px', color: '#4b4065', textDecoration: 'none' }}>
              임원진
            </a>
            <a href="#news" style={{ padding: '10px 12px', color: '#4b4065', textDecoration: 'none' }}>
              소식
            </a>
            <a
              href="#contact"
              style={{
                marginLeft: '6px',
                padding: '11px 18px',
                borderRadius: '999px',
                background: '#7a4cb8',
                color: '#fff',
                textDecoration: 'none',
              }}
            >
              문의하기
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
