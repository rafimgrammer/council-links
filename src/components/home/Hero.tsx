import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../LogoMark'
import { useLiquidGlass } from '../../lib/liquidGlass'
import { QuickLinks } from './QuickLinks'
import { DecodeChars, useIntroDecode } from './BinaryDecode'
import { INTRO } from './intro'
import type { IntroPhase } from './intro'

/** 0/1 이 진짜 글자로 풀리기 시작하는 시각(ms, 인트로 시작 기준) — 글자가 떠올라 알아볼 만해질 즈음 */
const MS = (s: number) => Math.round(s * 1000)
const DECODE = {
  line1: MS(INTRO.copy + 0.15 + 0.45), // 슬로건 첫 줄 (올라오기 시작 + 0.45초)
  line2: MS(INTRO.copy + 0.3 + 0.45),
  name: MS(INTRO.name + 0.6), // 영원: 영(0) → 원(1) 순서로
  nameStep: 180,
  org: MS(INTRO.ui + 0.25), // 학교 이름: 단어마다 0.11초씩 늦게
  orgStep: 110,
}

/** 로고 주변 반짝이 위치 (x%, y%, 지연초, 크기) — 링크트리 인트로와 같은 느낌. 지연은 로고 시작(--ld) 기준 */
const SPARKLES: [number, number, number, number][] = [
  [12, 18, 0.2, 1], [86, 14, 0.7, 0.8], [96, 58, 1.1, 1.1], [6, 66, 0.5, 0.7],
  [50, 2, 1.4, 0.9], [26, 96, 0.9, 0.8], [76, 94, 1.6, 1],
]

/** 학교 이름: accent 는 보라색 */
const ORG_WORDS: { w: string; accent?: boolean }[] = [
  { w: '한림대학교' },
  { w: '컴퓨터공학과' },
  { w: '제1대', accent: true },
  { w: '학생회', accent: true },
]

/*
  첫 화면 등장 순서·시간은 intro.ts 의 INTRO (초) 한 곳에서 정합니다.
  0 ~ 1.9  궤도 고리 → 1.55 로고(별 → 선 그리기 → 01) → 3.9 로고 완성과 동시에 모집 배지·슬로건·영원
  · 학교 이름 → 0.15초 뒤 자주 찾는 서비스
*/
/** ready: 인트로가 끝났는지 — 유리 굴절 효과는 그 뒤에 만들어 인트로 렉을 줄임 */
export function Hero({ ready = true, phase = 'done' }: { ready?: boolean; phase?: IntroPhase }) {
  const badgeRef = useRef<HTMLAnchorElement>(null)
  useLiquidGlass(badgeRef, { scale: -45, border: 0.2, blur: 3, enabled: ready })

  // 첫 화면이 안 보이면 계속 도는 애니메이션을 멈춤 (CSS: .h-hero[data-off])
  const heroRef = useRef<HTMLElement>(null)
  useIntroDecode(heroRef, phase) // 슬로건·영원·학교 이름 바이너리 디코딩
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-off', !e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="top" className="h-hero" ref={heroRef}>
      <div className="h-hero-text">
        {/* 모집 배지(지원하기, 슬로건 위) — 모집이 끝나면 이 Link 를 지우면 됩니다 */}
        <Link to="/link" className="h-recruit h-liquid" ref={badgeRef}>
          <i aria-hidden="true" />
          제1대 학생회 모집 중
          <b>지원하기</b>
        </Link>
        <p className="h-title">
          <span className="h-sr">From binary, Beyond binary</span>
          {/* 아래에서 한 줄씩 올라옴 */}
          <span className="h-tl" aria-hidden="true"><b><DecodeChars text="From binary," start={DECODE.line1} /></b></span>
          <span className="h-tl h-title-accent" aria-hidden="true"><b><DecodeChars text="Beyond binary" start={DECODE.line2} seed={1} /></b></span>
        </p>
        <div className="h-name">
          <i aria-hidden="true" />
          <b aria-label="영원">
            <span aria-hidden="true">
              <DecodeChars text="영" start={DECODE.name} fixed="0" />
              <DecodeChars text="원" start={DECODE.name + DECODE.nameStep} fixed="1" />
            </span>
          </b>
          <i aria-hidden="true" />
        </div>
        {/* 무슨 사이트인지 바로 보이도록 한국어 이름 */}
        <h1 className="h-org">
          <span className="h-sr">{ORG_WORDS.map(({ w }) => w).join(' ')}</span>
          <span aria-hidden="true">
            {ORG_WORDS.map(({ w, accent }, i) => {
              const chars = <DecodeChars text={w} start={DECODE.org + i * DECODE.orgStep} seed={i} />
              return (
                <span key={w}>
                  {accent ? <span className="acc">{chars}</span> : chars}
                  {i < ORG_WORDS.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </span>
        </h1>
        <QuickLinks />
      </div>

      <div className="h-hero-art">
        <div className="h-logo" role="img" aria-label="한림대학교 컴퓨터공학과 제1대 학생회 로고">
          {/* 궤도: 고리들이 돌다 정면으로 펴지며 로고의 원과 겹쳐짐 (인트로가 끝나면 숨김) */}
          <div className="h-orbit" aria-hidden="true">
            <div className="sys">
              <div className="ring r1" />
              <div className="ring r2" />
              <div className="ring r3" />
            </div>
            <div className="core" />
          </div>
          <div className="h-fx" aria-hidden="true">
            {SPARKLES.map(([x, y, d, s], k) => (
              <span key={k} className="sparkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `calc(var(--ld) + ${d}s)`, scale: s } as CSSProperties} />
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
