import { Link } from 'react-router-dom'

// TODO: 실제 주소로 바꿔 주세요
const KAKAO_OPENCHAT_URL = '#'
const INSTAGRAM_URL = '#'

export function Contact() {
  return (
    <>
      <section id="contact" style={{ maxWidth: '1180px', margin: '0 auto', padding: '48px 24px 72px' }}>
        <div
          className="glass"
          style={{
            borderRadius: '36px',
            padding: 'clamp(36px, 6vw, 72px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '32px',
          }}
        >
          <div style={{ flex: '1 1 380px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2
              style={{
                margin: '0',
                fontSize: 'clamp(28px, 3.4vw, 40px)',
                fontWeight: '800',
                letterSpacing: '-0.03em',
                lineHeight: '1.3',
              }}
            >
              궁금한 게 있다면
              <br />
              언제든 말 걸어 주세요
            </h2>
            <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.7', color: '#5a4f72' }}>
              작은 불편도 괜찮습니다. 학생회실 [위치] · 평일 [운영 시간]
            </p>
          </div>
          <div style={{ flex: '0 1 auto', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a
              href={KAKAO_OPENCHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lift"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 22px',
                borderRadius: '999px',
                background: '#7a4cb8',
                color: '#fff',
                fontWeight: '700',
                textDecoration: 'none',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9l-.9 3.3 4.5-2.9c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7S17 4 12 4Z" />
              </svg>
              오픈채팅 문의
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass lift"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 22px',
                borderRadius: '999px',
                color: '#2a2040',
                fontWeight: '700',
                textDecoration: 'none',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5.5" />
                <circle cx="12" cy="12" r="4.2" />
              </svg>
              인스타그램
            </a>
            <Link
              to="/link"
              className="glass lift"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 22px',
                borderRadius: '999px',
                color: '#2a2040',
                fontWeight: '700',
                textDecoration: 'none',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
              </svg>
              학생회 지원하기
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
