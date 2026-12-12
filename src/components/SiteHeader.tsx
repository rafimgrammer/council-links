import { memo, useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import { APPLY_ITEMS, APPLY_URL, NAV, QUICK_LINKS, SNS, recruitBadge } from '../data/nav'
import type { NavMenu } from '../data/nav'
import { QUICK_ICONS } from './QuickIcons'
import { SmartLink, isHttp } from './SmartLink'
import '../styles/gnb.css'

/*
  사이트 공통 헤더 (메인 / 와 세부 페이지, /link 제외) — 데이터는 data/nav.ts
  - 맨 위: 투명 → 스크롤하면 유리 배경. 아래로 내리면 숨고, 올리면 다시 보임 (rAF + passive, 바뀔 때만 갱신)
  - 지금 보고 있는 페이지 메뉴에 밑줄
  - 데스크톱 펼침 메뉴: 호버·클릭·키보드(Tab, Enter, ESC). 메뉴에 처음 다가갈 때 내용을 만듦
  - 768px 이하: 로고 · 지원하기 · ☰ → 전체 화면 메뉴 (처음 열 때 만듦)
  - 메인 인트로 중엔 숨었다가 버튼과 함께 위에서 내려옴 (gnb.css 의 .home[data-intro] .gnb)
*/

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  )
}

/** 스크롤 상태: solid(맨 위가 아님) · hidden(아래로 내리는 중). 값이 바뀔 때만 setState */
function useScrollState() {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let raf = 0
    let last = window.scrollY
    let s = false
    let h = false
    const update = () => {
      raf = 0
      const y = window.scrollY
      const ns = y > 8
      if (ns !== s) setSolid((s = ns))
      const d = y - last
      if (Math.abs(d) < 6 && y > 8) return
      last = y
      // 한 번에 크게 뛴 이동(새로고침 복원 등)은 사용자의 스크롤이 아니므로 숨기지 않음
      const nh = d > 0 && y > 120 && d < window.innerHeight * 0.8
      if (nh !== h) setHidden((h = nh))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return { solid, hidden }
}

/** 바로가기 4×2 아이콘 그리드 (펼침 메뉴·모바일 메뉴 공용) */
const QuickGrid = memo(function QuickGrid({ onPick }: { onPick?: () => void }) {
  return (
    <ul className="gnb-quick">
      {QUICK_LINKS.map(({ label, href, icon, highlight }) => {
        const Icon = QUICK_ICONS[icon]
        return (
          <li key={label}>
            <SmartLink
              href={href}
              className={`gnb-qi${highlight ? ' hi' : ''}`}
              aria-label={isHttp(href) ? `${label} (새 탭에서 열림)` : label}
              onClick={onPick}
            >
              <span className="gnb-qi-ic" aria-hidden="true"><Icon size={20} strokeWidth={2} /></span>
              <span className="gnb-qi-label">{label}</span>
            </SmartLink>
          </li>
        )
      })}
    </ul>
  )
})

const APPLY_STATUS = { open: '신청 중', closed: '마감', soon: '준비 중' } as const

/** 신청하기 목록 (상태 배지). 신청 중이 아니거나 주소가 아직 '#' 이면 누를 수 없게 */
const ApplyList = memo(function ApplyList({ onPick }: { onPick?: () => void }) {
  return (
    <ul className="gnb-list">
      {APPLY_ITEMS.map(({ label, href, status }) => {
        const badge = <em className={`gnb-st ${status}`}>{APPLY_STATUS[status]}</em>
        return (
          <li key={label}>
            {href === '#' || status !== 'open' ? (
              <span className="gnb-li dead" aria-disabled="true">{label}{badge}</span>
            ) : (
              <SmartLink href={href} className="gnb-li" onClick={onPick}>{label}{badge}</SmartLink>
            )}
          </li>
        )
      })}
    </ul>
  )
})

/** 휴대폰에서 전체 화면 메뉴를 브라우저가 한가할 때 미리 만들어 둠 (처음 열 때 끊김 방지, 첫 화면 인트로가 끝난 뒤) */
function usePrebuild(make: () => void) {
  useEffect(() => {
    if (!window.matchMedia('(max-width: 768px)').matches) return
    let idle = 0
    const t = window.setTimeout(() => {
      idle = typeof requestIdleCallback === 'function' ? requestIdleCallback(make, { timeout: 2000 }) : setTimeout(make, 0)
    }, 5500)
    return () => {
      clearTimeout(t)
      if (typeof cancelIdleCallback === 'function') cancelIdleCallback(idle)
    }
  }, [make])
}

export function SiteHeader() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { solid, hidden } = useScrollState()
  const badge = recruitBadge()
  const isActive = (m: NavMenu) => m.paths.includes(pathname)
  const here = (href: string) => (pathname === href ? 'page' : undefined)

  /* ── 데스크톱 펼침 메뉴 ── */
  const [open, setOpen] = useState(-1)
  const [warm, setWarm] = useState(false) // 메뉴에 처음 다가갈 때 펼침 내용을 만들어 둠
  const openedBy = useRef<'hover' | 'click'>('click')
  const closeTimer = useRef(0)
  const navRef = useRef<HTMLElement>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (open < 0) return
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(-1)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])
  useEffect(() => () => clearTimeout(closeTimer.current), [])
  const closeDrop = useCallback(() => setOpen(-1), [])

  const hoverOpen = (i: number) => {
    clearTimeout(closeTimer.current)
    openedBy.current = 'hover'
    setOpen(i)
  }
  const hoverClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(-1), 160)
  }
  const clickToggle = (i: number) => {
    clearTimeout(closeTimer.current)
    // 호버로 열린 걸 누르면 닫지 않고 고정
    if (open === i && openedBy.current === 'hover') openedBy.current = 'click'
    else {
      openedBy.current = 'click'
      setOpen(open === i ? -1 : i)
    }
  }
  const onMenuKey = (e: KeyboardEvent, i: number) => {
    if (e.key === 'Escape' && open === i) {
      e.stopPropagation()
      setOpen(-1)
      triggers.current[i]?.focus()
    }
  }

  /* ── 모바일 전체 화면 메뉴 ── */
  const [sheet, setSheet] = useState(false)
  const [sheetMade, setSheetMade] = useState(false)
  const [acc, setAcc] = useState(-1) // 펼친 아코디언
  const burgerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openSheet = () => {
    setSheetMade(true)
    setSheet(true)
  }
  const closeSheet = useCallback(() => setSheet(false), [])
  const makeSheet = useCallback(() => setSheetMade(true), [])
  usePrebuild(makeSheet)

  useEffect(() => {
    if (!sheet) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden' // 메뉴가 열린 동안 뒤 페이지 스크롤 잠금
    const t = requestAnimationFrame(() => closeRef.current?.focus())
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setSheet(false)
    const mq = window.matchMedia('(min-width: 769px)') // 화면이 넓어지면 닫기
    const onWide = () => mq.matches && setSheet(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    const burger = burgerRef.current
    return () => {
      html.style.overflow = prev
      cancelAnimationFrame(t)
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
      burger?.focus({ preventScroll: true })
    }
  }, [sheet])

  const goTop = (e: MouseEvent) => {
    e.preventDefault()
    setSheet(false)
    if (pathname === '/') window.scrollTo({ top: 0 })
    else navigate('/')
  }

  /** 메뉴 하나 (데스크톱) */
  const desktopItem = (m: NavMenu, i: number) => {
    const cls = `gnb-top${isActive(m) ? ' on' : ''}`
    if (m.kind === 'link') {
      return (
        <li key={m.label}>
          <SmartLink href={m.href} className={cls} aria-current={here(m.href)}>{m.label}</SmartLink>
        </li>
      )
    }
    const id = `gnb-p${i}`
    let panel: ReactNode = null
    if (warm) {
      const pick = closeDrop
      panel =
        m.kind === 'list' ? (
          <ul className="gnb-list">
            {m.items.map((it) => (
              <li key={it.label}>
                <SmartLink href={it.href} className={`gnb-li${here(it.href) ? ' on' : ''}`} aria-current={here(it.href)} onClick={pick}>
                  {it.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        ) : m.kind === 'apply' ? (
          <ApplyList onPick={pick} />
        ) : (
          <QuickGrid onPick={pick} />
        )
    }
    return (
      <li
        key={m.label}
        className="gnb-dd"
        onPointerEnter={(e) => e.pointerType === 'mouse' && hoverOpen(i)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && openedBy.current === 'hover' && hoverClose()}
        onKeyDown={(e) => onMenuKey(e, i)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && open === i && setOpen(-1)}
      >
        <button
          ref={(el) => {
            triggers.current[i] = el
          }}
          type="button"
          className={cls}
          aria-expanded={open === i}
          aria-controls={id}
          aria-haspopup="true"
          aria-label={`${m.label} 메뉴 ${open === i ? '닫기' : '열기'}`}
          onClick={() => clickToggle(i)}
        >
          {m.label}
          <ChevronDown className="gnb-chev" size={15} strokeWidth={2.4} aria-hidden="true" />
        </button>
        <div id={id} className={`gnb-panel gnb-glass${m.kind === 'quick' ? ' wide' : ''}`} data-open={open === i || undefined}>
          {m.kind === 'quick' && (
            <p className="gnb-panel-head">
              <b>자주 찾는 서비스</b>
              <span lang="en">Quick Links</span>
            </p>
          )}
          {panel}
        </div>
      </li>
    )
  }

  /** 메뉴 하나 (모바일) — 바로가기는 아래 아이콘 그리드로 따로 */
  const sheetItem = (m: NavMenu, i: number) => {
    if (m.kind === 'quick') return null
    const cls = `gnb-m-top${isActive(m) ? ' on' : ''}`
    if (m.kind === 'link') {
      return (
        <li key={m.label}>
          <SmartLink href={m.href} className={cls} aria-current={here(m.href)} onClick={closeSheet}>{m.label}</SmartLink>
        </li>
      )
    }
    const id = `gnb-acc${i}`
    const isOpen = acc === i
    return (
      <li key={m.label}>
        <button type="button" className={cls} aria-expanded={isOpen} aria-controls={id} onClick={() => setAcc(isOpen ? -1 : i)}>
          {m.label}
          <ChevronDown className="gnb-chev" size={18} strokeWidth={2.4} aria-hidden="true" />
        </button>
        <div id={id} className="gnb-acc" data-open={isOpen || undefined}>
          {m.kind === 'list' ? (
            <ul className="gnb-list">
              {m.items.map((it) => (
                <li key={it.label}>
                  <SmartLink href={it.href} className={`gnb-li${here(it.href) ? ' on' : ''}`} aria-current={here(it.href)} onClick={closeSheet}>
                    {it.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          ) : (
            <ApplyList onPick={closeSheet} />
          )}
        </div>
      </li>
    )
  }

  const anyOpen = open >= 0 || sheet

  return (
    <>
      <header className={`gnb gnb-scope${solid ? ' solid' : ''}${hidden && !anyOpen ? ' away' : ''}`}>
        <div className="gnb-in">
          <a href="/" className="gnb-logo" onClick={goTop} aria-label="영원 — 메인 맨 위로">
            <img src="/favicon.png" width={30} height={30} alt="" decoding="async" />
            <span>영원</span>
          </a>

          <nav className="gnb-nav" aria-label="주 메뉴" ref={navRef} onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
            <ul>{NAV.map(desktopItem)}</ul>
          </nav>

          <div className="gnb-acts">
            <Link to="/contact" className={`gnb-btn line${here('/contact') ? ' on' : ''}`} aria-current={here('/contact')}>문의하기</Link>
            <Link to={APPLY_URL} className="gnb-btn fill" aria-label={`지원하기 (${badge})`}>
              지원하기
              <span className="gnb-dday" aria-hidden="true">{badge}</span>
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="gnb-burger"
              aria-label="전체 메뉴 열기"
              aria-expanded={sheet}
              aria-controls="gnb-sheet"
              onClick={openSheet}
            >
              <Menu size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {sheetMade && (
        <div
          id="gnb-sheet"
          className="gnb-sheet gnb-scope"
          data-open={sheet || undefined}
          inert={!sheet}
          role="dialog"
          aria-modal="true"
          aria-label="전체 메뉴"
          onClick={(e) => e.target === e.currentTarget && closeSheet()}
        >
          <div className="gnb-sheet-top">
            <a href="/" className="gnb-logo" onClick={goTop} aria-label="영원 — 메인 맨 위로">
              <img src="/favicon.png" width={30} height={30} alt="" decoding="async" />
              <span>영원</span>
            </a>
            <button ref={closeRef} type="button" className="gnb-burger" aria-label="메뉴 닫기" onClick={closeSheet}>
              <X size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
          <nav className="gnb-sheet-body" aria-label="전체 메뉴" onClick={(e) => e.target === e.currentTarget && closeSheet()}>
            <ul className="gnb-m-list">{NAV.map(sheetItem)}</ul>
            <section className="gnb-m-quick" aria-label="바로가기">
              <p className="gnb-panel-head">
                <b>자주 찾는 서비스</b>
                <span lang="en">Quick Links</span>
              </p>
              <QuickGrid onPick={closeSheet} />
            </section>
            <div className="gnb-sns">
              <SmartLink href={SNS.instagram} aria-label="인스타그램 (새 탭에서 열림)">
                <InstagramIcon />
              </SmartLink>
              {isHttp(SNS.openchat) ? (
                <SmartLink href={SNS.openchat} aria-label="카카오톡 오픈채팅 (새 탭에서 열림)">
                  <MessageCircle size={22} strokeWidth={2} aria-hidden="true" />
                </SmartLink>
              ) : (
                <span className="dead" role="img" aria-label="카카오톡 오픈채팅 (추후 공개)">
                  <MessageCircle size={22} strokeWidth={2} aria-hidden="true" />
                </span>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
