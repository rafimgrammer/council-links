import { useEffect, useRef } from 'react'

type Line = { text: string; className?: string }

/**
 * 글자가 0과 1로 깜빡이다가 왼쪽부터 진짜 글자로 풀리는 효과 (바이너리 디코딩).
 * 글자 자리는 처음부터 잡아 두고 그 위에 0/1 을 겹쳐 보여 주므로 줄 폭이 흔들리지 않습니다.
 * React 리렌더 없이 rAF 에서 클래스와 숫자만 바꿉니다.
 */
export function Scramble({ lines, delay = 0, stagger = 34, spin = 420 }: {
  lines: Line[]
  /** 시작까지 기다리는 시간(ms) */
  delay?: number
  /** 글자마다 시작이 늦어지는 간격(ms) */
  stagger?: number
  /** 한 글자가 0/1 로 깜빡이는 시간(ms) */
  spin?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const cs = Array.from(root.querySelectorAll<HTMLElement>('.c'))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cs.forEach((c) => (c.className = 'c'))
      return
    }
    cs.forEach((c) => {
      c.className = 'c wait'
      c.dataset.s = '0'
    })

    let raf = 0
    let start = 0
    let last = 0
    const tick = (now: number) => {
      if (!start) start = now
      const t = now - start
      const flip = now - last > 60
      if (flip) last = now
      let busy = false
      cs.forEach((c, i) => {
        const t0 = i * stagger
        if (t < t0) {
          busy = true
          return
        }
        if (t < t0 + spin) {
          busy = true
          if (c.dataset.s !== '1') {
            c.dataset.s = '1'
            c.className = 'c scr'
          }
          if (flip) c.lastElementChild!.textContent = Math.random() < 0.5 ? '0' : '1'
          return
        }
        if (c.dataset.s !== '2') {
          c.dataset.s = '2'
          c.className = 'c done'
        }
      })
      if (busy) raf = requestAnimationFrame(tick)
    }
    const timer = window.setTimeout(() => (raf = requestAnimationFrame(tick)), delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [delay, stagger, spin])

  return (
    <span ref={ref} className="h-scr" aria-hidden="true">
      {lines.map((line, li) => (
        <span key={li} className={`h-scr-line${line.className ? ` ${line.className}` : ''}`}>
          {Array.from(line.text).map((ch, ci) =>
            ch === ' ' ? (
              <span key={ci}> </span>
            ) : (
              <span key={ci} className="c wait">
                {ch}
                <i />
              </span>
            ),
          )}
        </span>
      ))}
    </span>
  )
}
