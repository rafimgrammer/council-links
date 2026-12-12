import { useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { INTRO } from './intro'
import type { IntroPhase } from './intro'

/**
 * 바이너리 디코딩 (첫 화면 인트로의 슬로건 · 영원 · 학교 이름)
 *  글자가 떠오르는 동안엔 0/1 로 깜빡이다가, 알아볼 즈음 왼쪽부터 진짜 글자로 바뀝니다.
 *  진짜 글자는 처음부터 투명하게 자리를 잡고 그 위에 0/1 을 겹쳐 보여 주므로 줄 폭이 흔들리지 않아요.
 *  영원은 영(0) · 원(1) 로 고정.
 */

/** 0/1 이 바뀌는 간격(ms) */
const FLIP = 70
/** 글자마다 풀리는 간격(ms, 왼쪽부터) */
export const CHAR_STEP = 45

/** chars 의 각 글자를 at[i](ms) 시각까지 0/1 로 깜빡이다 진짜 글자로. 멈추는 함수를 돌려줌 */
export function playDecode(chars: HTMLElement[], at: number[], startAt = performance.now()) {
  const digits = chars.map((c) => c.lastElementChild as HTMLElement)
  chars.forEach((c) => c.classList.add('scr'))
  let raf = 0
  let last = 0
  const tick = (now: number) => {
    const t = now - startAt
    const flip = now - last > FLIP
    if (flip) last = now
    let busy = false
    chars.forEach((c, i) => {
      if (!c.classList.contains('scr')) return
      if (t < at[i]) {
        busy = true
        if (flip && !c.dataset.fix) digits[i].textContent = Math.random() < 0.5 ? '0' : '1'
        return
      }
      c.classList.remove('scr')
    })
    if (busy) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return () => {
    cancelAnimationFrame(raf)
    chars.forEach((c) => c.classList.remove('scr'))
  }
}

/**
 * 인트로 시계에 맞춰 root 안의 .c 글자를 디코딩. 각 글자의 data-at = 인트로 시작부터 풀리는 시각(ms)
 * - 'play' 가 되는 순간부터 시작 (글꼴 대기 'wait' 동안은 0/1 로 멈춰 있음)
 * - 화면을 눌러 인트로를 건너뛰면 바로 진짜 글자로
 * - 처음부터 'done' (동작 줄이기 · 다시 들어온 경우 등)이면 처음부터 진짜 글자
 */
export function useIntroDecode(rootRef: RefObject<HTMLElement | null>, phase: IntroPhase) {
  const st = useRef({ stop: null as null | (() => void), start: 0 })

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const s = st.current
    const chars = [...root.querySelectorAll<HTMLElement>('.h-dc')]
    if (phase === 'play' && !s.stop) {
      s.start = performance.now()
      s.stop = playDecode(chars, chars.map((c) => Number(c.dataset.at)), s.start)
    }
    if (phase === 'done') {
      // 인트로가 끝까지 재생됐으면 남은 글자는 마저 풀리게 두고, 건너뛴 거면 바로 끝냄
      const skipped = !s.stop || performance.now() - s.start < INTRO.ui * 1000 - 100
      if (skipped) {
        s.stop?.()
        chars.forEach((c) => c.classList.remove('scr'))
      }
    }
  }, [rootRef, phase])

  useLayoutEffect(() => () => st.current.stop?.(), [])
}

/**
 * 글자마다 0/1 을 겹쳐 둔 span 들.
 * start: 이 글자들이 풀리기 시작하는 시각(ms, 인트로 시작 기준) · fixed: 깜빡이지 않고 이 숫자로 고정
 */
export function DecodeChars({ text, start, seed = 0, fixed }: { text: string; start: number; seed?: number; fixed?: '0' | '1' }) {
  return (
    <>
      {Array.from(text).map((ch, ci) =>
        ch === ' ' ? (
          ' '
        ) : (
          <span key={ci} className="h-dc scr" data-at={start + ci * CHAR_STEP} data-fix={fixed}>
            {ch}
            <i>{fixed ?? ((ci + seed) % 2 ? '1' : '0')}</i>
          </span>
        ),
      )}
    </>
  )
}
