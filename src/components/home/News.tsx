import { useEffect, useState } from 'react'

/**
 * 학교 소식 — 한림대 소프트웨어학부 공지사항을 자동으로 가져옵니다.
 * 데이터: netlify/functions/news.mts (서버에서 크롤링 → 30분 캐시)
 */
const BOARD_URL = 'https://sw.hallym.ac.kr/sw/3152/subview.do'
const API_URL = '/.netlify/functions/news'
const COUNT = 5 // 보여 줄 공지 수

interface NewsItem {
  title: string
  date: string
  href: string
  pinned: boolean
  isNew: boolean
}

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ok'; items: NewsItem[]; updatedAt: string }

const fmtDate = (d: string) => d.replace(/-/g, '.')
const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Seoul' })

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7849b7" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export function News() {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(API_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { items: NewsItem[]; updatedAt: string }) => {
        // 고정 공지·일반 공지 섞어서 최신 날짜순 (같은 날짜면 학교 사이트 순서 유지)
        // 혹시 서버 응답이 이상해도 학교 공지 주소(https://sw.hallym.ac.kr/…)가 아닌 링크는 버림
        const safe = (Array.isArray(data.items) ? data.items : []).filter(
          (n) => typeof n?.title === 'string' && typeof n.date === 'string' && typeof n.href === 'string' && n.href.startsWith('https://sw.hallym.ac.kr/'),
        )
        const items = safe.sort((a, b) => b.date.localeCompare(a.date)).slice(0, COUNT)
        setState(items.length ? { status: 'ok', items, updatedAt: data.updatedAt } : { status: 'error' })
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) setState({ status: 'error' })
        console.warn('[news]', e)
      })
    return () => ctrl.abort()
  }, [])

  return (
    <section id="news" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>110</span>공지</p>
          <h2 className="h-h2">학과 공지</h2>
        </div>
        <div className={`h-live${state.status === 'error' ? ' off' : ''}`}>
          <i aria-hidden="true" />
          {state.status === 'ok'
            ? `소프트웨어학부 공지사항 · ${fmtTime(state.updatedAt)} 기준`
            : state.status === 'loading'
              ? '소프트웨어학부 공지사항 불러오는 중…'
              : '지금은 공지를 불러올 수 없어요'}
        </div>
      </div>

      <div className="h-news h-glass" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' &&
          Array.from({ length: COUNT }, (_, i) => (
            <div key={i} className="h-news-item h-news-skel" aria-hidden="true">
              <span className="h-tag">&nbsp;&nbsp;&nbsp;&nbsp;</span>
              <strong><i style={{ width: `${88 - i * 9}%` }} /></strong>
              <time>&nbsp;</time>
            </div>
          ))}

        {state.status === 'error' && (
          <p className="h-news-empty">공지를 불러오지 못했어요. 아래 링크에서 확인해 주세요.</p>
        )}

        {state.status === 'ok' &&
          state.items.map((n) => (
            <a key={n.href} href={n.href} target="_blank" rel="noopener noreferrer" className="h-news-item">
              {/* 학교 게시판엔 분류가 없어서 확실한 정보만: 새글 · 필독(상단 고정) · 공지 */}
              <span className={`h-tag${n.isNew ? ' on' : n.pinned ? ' pin' : ''}`}>{n.isNew ? '새글' : n.pinned ? '필독' : '공지'}</span>
              <strong>{n.title}</strong>
              <time dateTime={n.date}>{fmtDate(n.date)}</time>
              <Arrow />
            </a>
          ))}

        <a href={BOARD_URL} target="_blank" rel="noopener noreferrer" className="h-news-all">
          공지 전체 보기 →
        </a>
      </div>
    </section>
  )
}
