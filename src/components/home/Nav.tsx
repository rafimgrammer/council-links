import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLiquidGlass } from '../../lib/liquidGlass'

const ITEMS = [
  { href: '#about', label: '소개' },
  { href: '#pledge', label: '공약' },
  { href: '#events', label: '일정' },
  { href: '#team', label: '임원진' },
  { href: '#news', label: '공지' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('') // 지금 보고 있는 섹션
  // 유리 효과는 메뉴바 자체가 아니라 뒤에 깐 별도 층에 줌 — 메뉴바에 직접 주면 안쪽의 햄버거 버튼·펼친 메뉴가 뒤 화면을 못 봐서 유리가 안 됨
  const glassRef = useRef<HTMLSpanElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  useLiquidGlass(glassRef, { scale: -80, border: 0.14, blur: 3, after: 'blur(2px) saturate(1.7) brightness(1.04)' })
  useLiquidGlass(menuRef, { scale: -70, border: 0.06, blur: 6, after: 'blur(14px) saturate(1.8) brightness(1.05)' })

  // 메뉴가 열려 있을 때 바깥을 누르거나 Esc 를 누르면 닫기
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== 'Escape') return
      if (e.type === 'pointerdown' && (e.target as Element).closest('.h-nav')) return
      setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  // 지금 화면 가운데 걸친 섹션을 메뉴에 표시
  useEffect(() => {
    const ids = [...ITEMS.map((it) => it.href.slice(1)), 'contact']
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(hit.target.id)
        else if (window.scrollY < 200) setActive('')
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const close = () => setOpen(false)

  return (
    <header className="h-nav-wrap">
      <nav className="h-nav" aria-label="주 메뉴">
        <span className="h-nav-glass h-liquid" ref={glassRef} aria-hidden="true" />
        <a href="#top" className="h-brand" onClick={close}>
          <span className="h-mk" aria-hidden="true" />
          <span>컴퓨터공학과 제1대 학생회</span>
        </a>
        <div id="h-menu" ref={menuRef} className={`h-menu${open ? ' open' : ''}`}>
          {ITEMS.map((it) => (
            <a
              key={it.href}
              href={it.href}
              onClick={close}
              className={active === it.href.slice(1) ? 'on' : undefined}
              aria-current={active === it.href.slice(1) ? 'location' : undefined}
            >
              {it.label}
            </a>
          ))}
          <a href="#contact" className="h-menu-cta" onClick={close}>문의하기</a>
        </div>
        <button
          className="h-burger h-liquid"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="h-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
        </button>
      </nav>
    </header>
  )
}
