import { useEffect, useRef } from 'react'
import type { CSSProperties, RefObject } from 'react'

/** 0/1 이 바뀌는 간격(ms) */
const FLIP = 70
/** 단어가 떠오르기 시작한 뒤, 글자가 알아볼 만해지는 시점(ms) — 이때부터 0/1 이 진짜 글자로 풀림 */
export const READABLE = 430
/** 글자마다 풀리는 간격(ms, 왼쪽부터) */
export const CHAR_STEP = 55

/**
 * 바이너리 디코딩: root 안의 .c 글자들이 data-at(ms) 시각 전까지 0/1 로 깜빡이다가 진짜 글자로 바뀝니다.
 * 진짜 글자는 처음부터 자리를 잡고(투명) 그 위에 0/1 을 겹쳐 보여 주므로 줄 폭이 흔들리지 않습니다.
 * React 리렌더 없이 rAF 에서 클래스와 숫자만 바꿉니다.
 */
export function useBinaryDecode(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const cs = Array.from(root.querySelectorAll<HTMLElement>('.c'))
    const done = (c: HTMLElement) => {
      c.className = 'c done'
      c.dataset.s = '2'
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cs.forEach(done)
      return
    }
    const at = cs.map((c) => Number(c.dataset.at))
    const digits = cs.map((c) => c.lastElementChild as HTMLElement)

    let raf = 0
    let start = 0
    let last = 0
    const tick = (now: number) => {
      if (!start) start = now
      const t = now - start
      const flip = now - last > FLIP
      if (flip) last = now
      let busy = false
      cs.forEach((c, i) => {
        if (c.dataset.s === '2') return
        if (t < at[i]) {
          busy = true
          if (flip && !cs[i].dataset.fix) digits[i].textContent = Math.random() < 0.5 ? '0' : '1'
          return
        }
        done(c)
      })
      if (busy) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ref])
}

/**
 * 글자마다 0/1 을 겹쳐 둔 span 들. start: 이 단어가 떠오르기 시작하는 시각(ms)
 * fixed: 깜빡이지 않고 이 숫자로 고정 (영원 = 영(0) 원(1))
 */
export function DecodeChars({ text, start, seed = 0, fixed }: { text: string; start: number; seed?: number; fixed?: '0' | '1' }) {
  return (
    <>
      {Array.from(text).map((ch, ci) => (
        <span key={ci} className="c scr" data-at={start + READABLE + ci * CHAR_STEP} data-fix={fixed}>
          {ch}
          <i>{fixed ?? ((ci + seed) % 2 ? '1' : '0')}</i>
        </span>
      ))}
    </>
  )
}

type Word = { text: string }
type Line = { words: Word[]; className?: string }

/** 단어가 흐림 속에서 떠오르기 시작하는 시각(ms) — home.css 의 .h-mist 지연과 맞춤 */
const WORD_START = 350
const WORD_STEP = 200

/** 슬로건: 단어마다 안개 속에서 떠오르며, 흐릿할 땐 0/1 로 깜빡이다 알아볼 즈음 진짜 글자로 */
export function MistTitle({ lines }: { lines: Line[] }) {
  const ref = useRef<HTMLSpanElement>(null)
  useBinaryDecode(ref)

  let m = 0
  return (
    <span ref={ref} aria-hidden="true">
      {lines.map((line, li) => (
        <span key={li} className={`h-tl${line.className ? ` ${line.className}` : ''}`}>
          {line.words.map((word, wi) => {
            const el = (
              <span key={wi}>
                {wi > 0 ? ' ' : ''}
                <span className="h-mist" style={{ '--m': m } as CSSProperties}>
                  <DecodeChars text={word.text} start={WORD_START + m * WORD_STEP} seed={m} />
                </span>
              </span>
            )
            m++
            return el
          })}
        </span>
      ))}
    </span>
  )
}
