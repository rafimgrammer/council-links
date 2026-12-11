import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { LogoMark } from '../LogoMark'

/** 각 부분의 의미 — 정해지면 아래 text 에 적으면 됩니다 */
const TBD = '의미는 추후 입력 예정이에요.'

/** 로고의 세 부분 — layers 는 LogoMark 의 레이어 이름 (강조할 부분) */
const PARTS = [
  {
    key: 'one',
    tab: '01',
    title: '01',
    text: TBD,
    layers: ['mark'],
  },
  {
    key: 'ring',
    tab: '고리',
    title: '무한대 고리',
    text: TBD,
    layers: ['loop'],
  },
  {
    key: 'star',
    tab: '별',
    title: '별 세 개',
    text: TBD,
    layers: ['top', 'sideL', 'sideR'],
  },
]

const AUTO_MS = 3600 // 손대기 전까지 저절로 넘어가는 간격

export function About() {
  const [idx, setIdx] = useState(0)
  const [touched, setTouched] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const part = PARTS[idx]

  // 화면에 보이는 동안만 저절로 넘김 (한 번이라도 누르면 멈춤)
  useEffect(() => {
    const el = ref.current
    if (!el || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => setIdx((i) => (i + 1) % PARTS.length), AUTO_MS)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [touched])

  const pick = (i: number) => {
    setTouched(true)
    setIdx(i)
  }

  return (
    <section id="about" className="h-sec" ref={ref}>
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>001</span>소개</p>
          <h2 className="h-h2">로고 이야기</h2>
        </div>
      </div>

      <div className="h-anat h-glass">
        <div className="h-anat-logo" data-on={part.layers.join(' ')}>
          <LogoMark still />
        </div>

        <div className="h-anat-side">
          <div className="h-seg" role="tablist" aria-label="로고 부분" style={{ '--i': idx } as CSSProperties}>
            <span className="h-seg-thumb" aria-hidden="true" />
            {PARTS.map((p, i) => (
              <button
                key={p.key}
                role="tab"
                id={`anat-tab-${p.key}`}
                aria-selected={i === idx}
                aria-controls="anat-panel"
                className={i === idx ? 'on' : undefined}
                onClick={() => pick(i)}
              >
                {p.tab}
              </button>
            ))}
          </div>
          <div id="anat-panel" role="tabpanel" aria-labelledby={`anat-tab-${part.key}`} className="h-anat-text" key={part.key}>
            <h3 className="h-card-title">{part.title}</h3>
            <p className="h-card-text">{part.text}</p>
          </div>
          {!touched && (
            <div className="h-anat-progress" aria-hidden="true">
              {PARTS.map((p, i) => <i key={p.key} className={i === idx ? 'on' : i < idx ? 'done' : undefined} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
