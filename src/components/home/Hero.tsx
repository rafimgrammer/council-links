import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../LogoMark'
import { useLiquidGlass } from '../../lib/liquidGlass'

/** 로고 주변 반짝이 위치 (x%, y%, 지연초, 크기) — 링크트리 인트로와 같은 느낌 */
const SPARKLES: [number, number, number, number][] = [
  [12, 18, 0.2, 1], [86, 14, 0.7, 0.8], [96, 58, 1.1, 1.1], [6, 66, 0.5, 0.7],
  [50, 2, 1.4, 0.9], [26, 96, 0.9, 0.8], [76, 94, 1.6, 1],
]

/** 학교 이름: 단어별로 등장, accent 는 보라색 */
const ORG_WORDS: { w: string; accent?: boolean }[] = [
  { w: '한림대학교' },
  { w: '컴퓨터공학과' },
  { w: '제1대', accent: true },
  { w: '학생회', accent: true },
]

/*
  첫 화면 등장 순서 (초)
  0.0  로고: 별빛 → 선 그리기 → 01
  0.35 슬로건: 0/1 로 깜빡이다 글자로 풀림
  1.05 영원: 선이 그어지고 글자가 돌며 등장
  1.30 학교 이름: 단어별로 블러에서 선명하게
  1.65 버튼 → 1.95 모집 배지 (점 점등)
*/
/** 유리 버튼: 손가락·마우스 위치에 빛이 따라오도록 좌표를 CSS 변수로 넘김 */
const onGlassMove = (e: PointerEvent<HTMLDivElement>) => {
  const btn = (e.target as Element).closest<HTMLElement>('.h-lg')
  if (!btn) return
  const r = btn.getBoundingClientRect()
  btn.style.setProperty('--mx', `${e.clientX - r.left}px`)
  btn.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function Hero() {
  // 선 그리기가 끝나면 마스크를 걷어 그림자 가장자리가 잘리지 않게 (이후엔 다시 그릴 것도 없음)
  const [done, setDone] = useState(false)
  const primaryRef = useRef<HTMLAnchorElement>(null)
  const ghostRef = useRef<HTMLAnchorElement>(null)
  useLiquidGlass(primaryRef, { scale: -60, border: 0.16, blur: 4 })
  useLiquidGlass(ghostRef, { scale: -60, border: 0.16, blur: 4 })
  const badgeRef = useRef<HTMLAnchorElement>(null)
  useLiquidGlass(badgeRef, { scale: -45, border: 0.2, blur: 3 })

  // 첫 화면이 안 보이면 계속 도는 애니메이션을 멈춤 (CSS: .h-hero[data-off])
  const heroRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-off', !e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="top" className="h-hero" ref={heroRef}>
      <div className="h-hero-text">
        <p className="h-title">
          <span className="h-sr">From binary, Beyond binary</span>
          {/* 단어마다 안개 속에서 천천히 떠오르듯 (흐림 → 선명, 퍼진 자간 → 모임) */}
          <span className="h-tl" aria-hidden="true">
            <span className="h-mist" style={{ '--m': 0 } as CSSProperties}>From</span>{' '}
            <span className="h-mist" style={{ '--m': 1 } as CSSProperties}>binary,</span>
          </span>
          <span className="h-tl h-title-accent" aria-hidden="true">
            <span className="h-mist" style={{ '--m': 2 } as CSSProperties}>Beyond</span>{' '}
            <span className="h-mist" style={{ '--m': 3 } as CSSProperties}>binary</span>
          </span>
        </p>
        <div className="h-name">
          <i aria-hidden="true" />
          <b aria-label="영원">
            <span aria-hidden="true">영</span>
            <span aria-hidden="true">원</span>
          </b>
          <i aria-hidden="true" />
        </div>
        {/* 무슨 사이트인지 바로 보이도록 한국어 이름 */}
        <h1 className="h-org">
          {ORG_WORDS.map(({ w, accent }, i) => (
            <span key={w}>
              <span className={`h-w${accent ? ' acc' : ''}`} style={{ '--w': i } as CSSProperties}>{w}</span>
              {i < ORG_WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <div className="h-actions" onPointerMove={onGlassMove}>
          <a href="#pledge" className="h-btn h-liquid h-lg h-lg-tint" ref={primaryRef}>
            공약 보기
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#contact" className="h-btn h-liquid h-lg h-lg-clear" ref={ghostRef}>
            문의하기
          </a>
        </div>
        {/* 모집 배지 — 모집이 끝나면 이 Link 를 지우면 됩니다 */}
        <Link to="/link" className="h-recruit h-liquid" ref={badgeRef}>
          <i aria-hidden="true" />
          제1대 학생회 모집 중
          <b>지원하기 →</b>
        </Link>
      </div>

      <div className="h-hero-art">
        <div className={`h-logo${done ? ' done' : ''}`} role="img" aria-label="한림대학교 컴퓨터공학과 제1대 학생회 로고">
          <div className="h-fx" aria-hidden="true">
            {SPARKLES.map(([x, y, d, s], k) => (
              <span key={k} className="sparkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s`, scale: s } as CSSProperties} />
            ))}
          </div>
          <div className="h-logo-float">
            <LogoMark />
          </div>
        </div>
      </div>
    </section>
  )
}
