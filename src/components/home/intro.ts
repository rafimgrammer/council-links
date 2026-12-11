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
 *
 * ui 시점에 인트로가 끝난 것으로 보고 스크롤 잠금을 풀고 버튼을 누를 수 있게 합니다.
 */
export const INTRO = {
  logo: 1.55,
  copy: 4.25,
  name: 4.85,
  ui: 5.6,
  step: 0.12,
} as const

/** .home 에 넣는 CSS 변수 (home.css 의 --ld, --t-copy, --t-name, --t-ui, --t-step) */
export const INTRO_VARS = {
  '--ld': `${INTRO.logo}s`,
  '--t-copy': `${INTRO.copy}s`,
  '--t-name': `${INTRO.name}s`,
  '--t-ui': `${INTRO.ui}s`,
  '--t-step': `${INTRO.step}s`,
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
 * - 'play': 인트로 중 (스크롤 잠금, 버튼 막힘) → INTRO.ui 초 뒤 'done'
 * - 인트로 중 화면을 탭·클릭하거나 키를 누르면 바로 최종 상태로 (건너뛰기)
 * - 들어올 때마다(새로고침 포함) 재생. 동작 줄이기 설정, #pledge 같은 섹션 주소로 들어온 경우엔 처음부터 최종 상태
 */
export function useIntro(rootRef: RefObject<HTMLElement | null>) {
  const [skipAtStart] = useState(
    () =>
      !!window.location.hash ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [done, setDone] = useState(skipAtStart)

  // 생략하는 경우: 첫 화면을 그리기 전에 모든 등장 효과를 끝난 상태로
  useLayoutEffect(() => {
    if (skipAtStart && rootRef.current) finishIntro(rootRef.current)
  }, [skipAtStart, rootRef])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || done) return

    const html = document.documentElement
    const prevOverflow = html.style.overflow
    html.style.overflow = 'hidden'

    const end = (skip: boolean) => {
      if (!skip) return setDone(true)
      // 건너뛰기: 'done' 상태를 바로 화면에 반영한 뒤, 그때 생긴 애니메이션까지 모두 끝난 상태로
      flushSync(() => setDone(true))
      finishIntro(root)
    }
    const timer = window.setTimeout(() => end(false), INTRO.ui * 1000)
    const onSkip = () => end(true)
    root.addEventListener('pointerdown', onSkip)
    window.addEventListener('keydown', onSkip)

    return () => {
      clearTimeout(timer)
      root.removeEventListener('pointerdown', onSkip)
      window.removeEventListener('keydown', onSkip)
      html.style.overflow = prevOverflow
    }
  }, [done, rootRef])

  return done
}
