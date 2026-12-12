import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLiquidGlass } from '../../lib/liquidGlass'

/** 맨 위로 버튼: 한 화면 넘게 내려온 상태에서 위로 스크롤할 때만 나타남 (내용을 덜 가리게) */
export function ToTop() {
  const [show, setShow] = useState(false)
  const [shown, setShown] = useState(false) // 한 번 나타난 뒤에야 유리 효과를 만듦 (첫 화면 렉 방지)
  if (show && !shown) setShown(true)
  const ref = useRef<HTMLButtonElement>(null)
  useLiquidGlass(ref, { scale: -50, border: 0.18, blur: 3, enabled: shown })
  useEffect(() => {
    let raf = 0
    let last = window.scrollY
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        if (Math.abs(y - last) < 6) return
        setShow(y < last && y > window.innerHeight * 1.2)
        last = y
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <button
      ref={ref}
      className={`h-totop h-liquid${show ? ' show' : ''}`}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="맨 위로"
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp size={20} strokeWidth={2.2} />
    </button>
  )
}
