import { useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import type { CSSProperties, RefObject } from 'react'

/**
 * 첫 화면 인트로 시간표 (초) — 여기 숫자만 바꾸면 CSS 애니메이션 시점이 함께 바뀝니다.
 *
 *  0     ~ 1.9   궤도 고리 연출만 보임
 *  logo  ~ 약 4.5 로고 등장 (별 → 선 그리기 → 01)
 *  copy  + 0.15s / + 0.3s  슬로건 두 줄이 아래에서 한 줄씩 올라옴
 *  name          영원이 자간이 좁혀지며 나타남
 *  ui    + step × n  공약 보기 → 문의하기 → 지원하기, 학교 이름·개발 중 안내 띠
 *  ui            공통 헤더(GNB)가 위에서 내려옴 (gnb.css)
 *  ui + quick   자주 찾는 서비스 바로가기
 *
 * ui 시점에 인트로가 끝난 것으로 보고 스크롤 잠금을 풀고 버튼을 누를 수 있게 합니다.
 */
export const INTRO = {
  logo: 1.55,
  copy: 3.75, // 로고(01)가 완성되는 순간(약 3.9초)에 슬로건·영원·버튼이 함께 (슬로건 첫 줄 = copy + 0.15)
  name: 3.9,
  ui: 3.9,
  step: 0.12,
  quick: 0.15, // 모집 배지·학교 이름(ui)이 나타난 뒤 자주 찾는 서비스가 뜨기까지
} as const

/** .home 에 넣는 CSS 변수 (home.css 의 --ld, --t-copy, --t-name, --t-ui, --t-step) */
export const INTRO_VARS = {
  '--ld': `${INTRO.logo}s`,
  '--t-copy': `${INTRO.copy}s`,
  '--t-name': `${INTRO.name}s`,
  '--t-ui': `${INTRO.ui}s`,
  '--t-step': `${INTRO.step}s`,
  '--t-quick': `${INTRO.ui + INTRO.quick}s`,
} as CSSProperties

/** 인트로 중인 CSS 애니메이션을 모두 최종 상태로 (반복 애니메이션·스크롤 연동 애니메이션은 그대로 둠) */
function finishIntro(root: HTMLElement) {
  for (const a of root.getAnimations({ subtree: true })) {
    if (a.timeline !== document.timeline) continue
    const t = a.effect?.getComputedTiming()
    if (!t || t.iterations === Infinity) continue
    a.finish()
  }
}

/**
 * 첫 화면 인트로 진행 상태. root(.home)에 data-intro 로 넣어 씁니다.
 * - 'wait': 글꼴이 준비될 때까지(최대 WAIT_MAX ms) 애니메이션을 멈춰 둠 — 첫 로딩의 무거운 계산과 고리 연출이 겹쳐 끊기지 않게
 * - 'play': 인트로 중 (스크롤 잠금, 버튼 막힘) → INTRO.ui 초 뒤 'done'
 * - 인트로 중 화면을 탭·클릭하거나 키를 누르면 바로 최종 상태로 (건너뛰기)
 * - 들어올 때마다(새로고침 포함) 재생. 동작 줄이기 설정, #pledge 같은 섹션 주소로 들어온 경우엔 처음부터 최종 상태
 */
/** 인트로 시작 전 글꼴을 기다리는 최대 시간(ms) */
const WAIT_MAX = 700

export type IntroPhase = 'wait' | 'play' | 'done'

export function useIntro(rootRef: RefObject<HTMLElement | null>) {
  const [skipAtStart] = useState(
    () =>
      !!window.location.hash ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [phase, setPhase] = useState<IntroPhase>(skipAtStart ? 'done' : 'wait')
  const done = phase === 'done'
  const setDone = (v: true) => v && setPhase('done')

  // 새로고침할 때 브라우저가 이전 스크롤 위치를 되살리지 않게 (아래로 내린 채 새로고침하면
  // 인트로의 스크롤 잠금 + 첫 화면 밖 애니메이션 멈춤이 겹쳐 사이트가 멈춘 것처럼 보였음)
  useLayoutEffect(() => {
    if (!('scrollRestoration' in history)) return
    const prev = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => {
      history.scrollRestoration = prev
    }
  }, [])

  // 생략하는 경우: 첫 화면을 그리기 전에 모든 등장 효과를 끝난 상태로
  useLayoutEffect(() => {
    if (skipAtStart && rootRef.current) finishIntro(rootRef.current)
  }, [skipAtStart, rootRef])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || done) return

    const html = document.documentElement
    window.scrollTo(0, 0) // 인트로는 항상 맨 위에서
    const prevOverflow = html.style.overflow
    html.style.overflow = 'hidden'

    const end = (skip: boolean) => {
      if (!skip) return setDone(true)
      // 건너뛰기: 'done' 상태를 바로 화면에 반영한 뒤, 그때 생긴 애니메이션까지 모두 끝난 상태로
      flushSync(() => setDone(true))
      finishIntro(root)
    }
    // 글꼴 준비(또는 최대 WAIT_MAX) 뒤 재생 시작, 그때부터 INTRO.ui 초 뒤 끝
    let timer = 0
    let started = false
    const start = () => {
      if (started) return
      started = true
      setPhase((p) => (p === 'wait' ? 'play' : p))
      timer = window.setTimeout(() => end(false), INTRO.ui * 1000)
    }
    const waitTimer = window.setTimeout(start, WAIT_MAX)
    document.fonts?.ready.then(() => requestAnimationFrame(start))
    const onSkip = () => end(true)
    root.addEventListener('pointerdown', onSkip)
    window.addEventListener('keydown', onSkip)

    return () => {
      started = true
      clearTimeout(timer)
      clearTimeout(waitTimer)
      root.removeEventListener('pointerdown', onSkip)
      window.removeEventListener('keydown', onSkip)
      html.style.overflow = prevOverflow
    }
  }, [done, rootRef])

  return phase
}
