import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const ITEMS = [
  { href: '#about', label: '소개' },
  { href: '#pledge', label: '공약' },
  { href: '#events', label: '행사' },
  { href: '#team', label: '임원진' },
  { href: '#news', label: '소식' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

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

  const close = () => setOpen(false)

  return (
    <header className="h-nav-wrap">
      <nav className="h-nav h-glass" aria-label="주 메뉴">
        <a href="#top" className="h-brand" onClick={close}>
          <span className="h-mk" aria-hidden="true" />
          <span>컴퓨터공학과 1기 학생회</span>
        </a>
        <div id="h-menu" className={`h-menu${open ? ' open' : ''}`}>
          {ITEMS.map((it) => (
            <a key={it.href} href={it.href} onClick={close}>{it.label}</a>
          ))}
          <a href="#contact" className="h-menu-cta" onClick={close}>문의하기</a>
        </div>
        <button
          className="h-burger"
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
