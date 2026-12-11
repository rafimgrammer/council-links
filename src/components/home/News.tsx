/** 학교 소식 — 지금은 자리만 잡아 둔 상태 (크롤링 연결 예정, README 참고) */
const NEWS = [
  { tag: '학사', title: '[학교 공지 제목이 여기에 자동으로 들어옵니다]', date: '[2026.00.00]', href: '#news' },
  { tag: '장학', title: '[학교 공지 제목이 여기에 자동으로 들어옵니다]', date: '[2026.00.00]', href: '#news' },
  { tag: '학과', title: '[학교 공지 제목이 여기에 자동으로 들어옵니다]', date: '[2026.00.00]', href: '#news' },
  { tag: '행사', title: '[학교 공지 제목이 여기에 자동으로 들어옵니다]', date: '[2026.00.00]', href: '#news' },
  { tag: '취업', title: '[학교 공지 제목이 여기에 자동으로 들어옵니다]', date: '[2026.00.00]', href: '#news' },
]

export function News() {
  return (
    <section id="news" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>101</span>소식</p>
          <h2 className="h-h2">학교 소식</h2>
        </div>
        <div className="h-live">
          <i aria-hidden="true" />
          한림대학교 공지사항에서 자동 수집 · 마지막 업데이트 [00:00]
        </div>
      </div>
      <div className="h-news h-glass">
        {NEWS.map((n, i) => (
          <a key={i} href={n.href} className="h-news-item">
            <span className={`h-tag${i === 0 ? ' on' : ''}`}>{n.tag}</span>
            <strong>{n.title}</strong>
            <time>{n.date}</time>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7a4cb8" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        ))}
        <a href="#news" className="h-news-all">학교 홈페이지에서 전체 보기 →</a>
      </div>
    </section>
  )
}
