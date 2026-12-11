import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../LogoMark'

/** 로고 주변 반짝이 위치 (x%, y%, 지연초, 크기) — 링크트리 인트로와 같은 느낌 */
const SPARKLES: [number, number, number, number][] = [
  [12, 18, 0.2, 1], [86, 14, 0.7, 0.8], [96, 58, 1.1, 1.1], [6, 66, 0.5, 0.7],
  [50, 2, 1.4, 0.9], [26, 96, 0.9, 0.8], [76, 94, 1.6, 1],
]

const rise = (i: number) => ({ '--i': i } as CSSProperties)

export function Hero() {
  // 선 그리기가 끝나면 마스크를 걷어 그림자 가장자리가 잘리지 않게 (이후엔 다시 그릴 것도 없음)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="top" className="h-hero">
      <div className="h-hero-text">
        {/* 모집 배지 — 모집이 끝나면 이 Link 를 지우면 됩니다 */}
        <Link to="/link" className="h-recruit h-rise" style={rise(0)}>
          <i aria-hidden="true" />
          제1대 학생회 모집 중
          <b>지원하기 →</b>
        </Link>
        <p className="h-kicker h-rise" style={rise(1)}>HALLYM UNIVERSITY · 1ST COMPUTER ENGINEERING</p>
        {/* 무슨 사이트인지 바로 보이도록 한국어 이름을 제일 크게 */}
        <h1 className="h-org h-rise" style={rise(1)}>
          한림대학교 컴퓨터공학과 <span>1기 학생회</span>
        </h1>
        <p className="h-title h-rise" style={rise(2)}>
          From binary,
          <br />
          <span>Beyond binary</span>
        </p>
        <div className="h-name h-rise" style={rise(3)}>
          <i aria-hidden="true" />
          <b>영원</b>
        </div>
        <p className="h-lead h-rise" style={rise(4)}>
          0과 1에서 시작해, 0과 1 너머까지. 한림대학교 컴퓨터공학과의 첫 번째 학생회가 학생 여러분과 함께 걸어갑니다.
        </p>
        <div className="h-actions h-rise" style={rise(5)}>
          <a href="#pledge" className="h-btn h-btn-primary h-lift">
            공약 살펴보기
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#contact" className="h-btn h-btn-ghost h-glass h-lift">학생회 문의</a>
        </div>
      </div>

      <div className="h-hero-art">
        <div className={`h-logo${done ? ' done' : ''}`} role="img" aria-label="한림대학교 컴퓨터공학과 1기 학생회 로고">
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
