import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { LogoMark } from '../LogoMark'

/** 로고의 세 부분 — layers 는 LogoMark 의 레이어 이름 (강조할 부분) */
const PARTS = [
  {
    key: 'one',
    tab: '01',
    title: '첫 학생회',
    text: '컴퓨터공학과 첫 학번이 꾸리는 첫 학생회라서 01을 넣었어요. 정해진 게 없어서 하나씩 직접 정하고 있어요.',
    layers: ['mark'],
  },
  {
    key: 'ring',
    tab: '고리',
    title: '무한대 고리',
    text: '01을 감싸고 도는 뫼비우스 띠 모양의 고리는 지금 학번과 다음 학번이 끝없이 이어진다는 뜻이에요.',
    layers: ['loop'],
  },
  {
    key: 'star',
    tab: '별',
    title: '별 세 개',
    text: '학과 사람들 한 명 한 명을 뜻해요. 누구든 자기 자리가 있는 학과였으면 해요.',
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
