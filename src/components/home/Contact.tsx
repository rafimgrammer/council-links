import { Link } from 'react-router-dom'

// 주소가 정해지면 '#' 대신 실제 주소를 넣으면 됩니다 (그 전엔 버튼이 "추후 공개"로 보여요)
const KAKAO_OPENCHAT_URL = '#'
const INSTAGRAM_URL = 'https://www.instagram.com/hallym_01'
const ready = (url: string) => url.startsWith('http')

/** 실제 주소일 때만 새 탭으로 (아직 '#' 이면 같은 사이트가 새 탭에 열리는 문제 방지) */
const external = (url: string) => (url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})

export function Contact() {
  return (
    <section id="contact" className="h-sec">
      <div className="h-contact h-glass">
        <div className="h-contact-text">
          <p className="h-eyebrow"><span>111</span>문의</p>
          <h2 className="h-h2">
            궁금한 건
            <br />
            편하게 물어보세요
          </h2>
          <p>{ready(KAKAO_OPENCHAT_URL) ? '오픈채팅으로 편하게 물어보세요.' : '오픈채팅 주소는 추후 입력 예정이에요.'}</p>
        </div>
        <div className="h-contact-btns">
          {ready(KAKAO_OPENCHAT_URL) ? (
            <a href={KAKAO_OPENCHAT_URL} {...external(KAKAO_OPENCHAT_URL)} className="h-btn h-btn-primary h-lift">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9l-.9 3.3 4.5-2.9c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7S17 4 12 4Z" />
            </svg>
            오픈채팅 문의
            </a>
          ) : (
            <span className="h-btn h-btn-ghost h-glass h-soon" aria-disabled="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9l-.9 3.3 4.5-2.9c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7S17 4 12 4Z" />
            </svg>
            오픈채팅 <em>추후 공개</em>
            </span>
          )}
          {ready(INSTAGRAM_URL) ? (
            <a href={INSTAGRAM_URL} {...external(INSTAGRAM_URL)} className={`h-btn h-lift ${ready(KAKAO_OPENCHAT_URL) ? 'h-btn-ghost h-glass' : 'h-btn-primary'}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5.5" />
              <circle cx="12" cy="12" r="4.2" />
            </svg>
            인스타그램
            </a>
          ) : (
            <span className="h-btn h-btn-ghost h-glass h-soon" aria-disabled="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5.5" />
              <circle cx="12" cy="12" r="4.2" />
            </svg>
            인스타그램 <em>추후 공개</em>
            </span>
          )}
          <Link to="/link" className="h-btn h-btn-ghost h-glass h-lift">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
            </svg>
            학생회 지원하기
          </Link>
        </div>
      </div>
    </section>
  )
}
