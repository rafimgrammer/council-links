export function News() {
  return (
    <>
      <section
        id="news"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '48px 24px 88px',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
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
              NEWS
            </p>
            <h2
              style={{ margin: '0', fontSize: 'clamp(30px, 3.6vw, 42px)', fontWeight: '800', letterSpacing: '-0.03em' }}
            >
              학교 소식
            </h2>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13.5px',
              fontWeight: '600',
              color: '#4b4065',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#2f9e6e',
                boxShadow: '0 0 0 4px rgba(47,158,110,.18)',
              }}
              aria-hidden="true"
            ></span>
            한림대학교 공지사항에서 자동 수집 · 마지막 업데이트 [00:00]
          </div>
        </div>
        <div
          className="glass"
          style={{ borderRadius: '30px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}
        >
          <a
            href="#news"
            className="lift"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px 16px',
              padding: '18px 20px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,.72)',
              textDecoration: 'none',
              color: '#2a2040',
            }}
          >
            <span
              style={{
                flex: 'none',
                fontSize: '12px',
                fontWeight: '700',
                padding: '4px 10px',
                borderRadius: '999px',
                background: '#7a4cb8',
                color: '#fff',
              }}
            >
              학사
            </span>
            <strong
              style={{ flex: '1 1 260px', minWidth: '0', fontSize: '16px', fontWeight: '600', lineHeight: '1.5' }}
            >
              [학교 공지 제목이 여기에 자동으로 들어옵니다]
            </strong>
            <span style={{ flex: 'none', fontSize: '14px', color: '#6b6084' }}>[2026.00.00]</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7a4cb8"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
          <a
            href="#news"
            className="lift"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px 16px',
              padding: '18px 20px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,.72)',
              textDecoration: 'none',
              color: '#2a2040',
            }}
          >
            <span
              style={{
                flex: 'none',
                fontSize: '12px',
                fontWeight: '700',
                padding: '4px 10px',
                borderRadius: '999px',
                background: 'rgba(122,76,184,.12)',
                color: '#5a3292',
              }}
            >
              장학
            </span>
            <strong
              style={{ flex: '1 1 260px', minWidth: '0', fontSize: '16px', fontWeight: '600', lineHeight: '1.5' }}
            >
              [학교 공지 제목이 여기에 자동으로 들어옵니다]
            </strong>
            <span style={{ flex: 'none', fontSize: '14px', color: '#6b6084' }}>[2026.00.00]</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7a4cb8"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
          <a
            href="#news"
            className="lift"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px 16px',
              padding: '18px 20px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,.72)',
              textDecoration: 'none',
              color: '#2a2040',
            }}
          >
            <span
              style={{
                flex: 'none',
                fontSize: '12px',
                fontWeight: '700',
                padding: '4px 10px',
                borderRadius: '999px',
                background: 'rgba(122,76,184,.12)',
                color: '#5a3292',
              }}
            >
              학과
            </span>
            <strong
              style={{ flex: '1 1 260px', minWidth: '0', fontSize: '16px', fontWeight: '600', lineHeight: '1.5' }}
            >
              [학교 공지 제목이 여기에 자동으로 들어옵니다]
            </strong>
            <span style={{ flex: 'none', fontSize: '14px', color: '#6b6084' }}>[2026.00.00]</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7a4cb8"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
          <a
            href="#news"
            className="lift"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px 16px',
              padding: '18px 20px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,.72)',
              textDecoration: 'none',
              color: '#2a2040',
            }}
          >
            <span
              style={{
                flex: 'none',
                fontSize: '12px',
                fontWeight: '700',
                padding: '4px 10px',
                borderRadius: '999px',
                background: 'rgba(122,76,184,.12)',
                color: '#5a3292',
              }}
            >
              행사
            </span>
            <strong
              style={{ flex: '1 1 260px', minWidth: '0', fontSize: '16px', fontWeight: '600', lineHeight: '1.5' }}
            >
              [학교 공지 제목이 여기에 자동으로 들어옵니다]
            </strong>
            <span style={{ flex: 'none', fontSize: '14px', color: '#6b6084' }}>[2026.00.00]</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7a4cb8"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
          <a
            href="#news"
            className="lift"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px 16px',
              padding: '18px 20px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,.72)',
              textDecoration: 'none',
              color: '#2a2040',
            }}
          >
            <span
              style={{
                flex: 'none',
                fontSize: '12px',
                fontWeight: '700',
                padding: '4px 10px',
                borderRadius: '999px',
                background: 'rgba(122,76,184,.12)',
                color: '#5a3292',
              }}
            >
              취업
            </span>
            <strong
              style={{ flex: '1 1 260px', minWidth: '0', fontSize: '16px', fontWeight: '600', lineHeight: '1.5' }}
            >
              [학교 공지 제목이 여기에 자동으로 들어옵니다]
            </strong>
            <span style={{ flex: 'none', fontSize: '14px', color: '#6b6084' }}>[2026.00.00]</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7a4cb8"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
          <a href="#news" style={{ alignSelf: 'center', padding: '14px 20px', fontWeight: '700', fontSize: '15px' }}>
            학교 홈페이지에서 전체 보기 →
          </a>
        </div>
      </section>
    </>
  )
}
