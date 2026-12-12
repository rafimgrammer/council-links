import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { LogoMark } from '../LogoMark'
import { LINK } from '../../data/links'

/**
 * 첫 방문 팝업존 (학교 홈페이지처럼 카드 여러 장이 나란히 뜨는 방식)
 * - 모집이 끝나면 HomePage.tsx 에서 <RecruitPopup /> 한 줄만 지우면 됩니다.
 * - 지금은 모집 공고 한 장만. 카드를 늘리려면 아래 CARDS 배열에 추가하면 됩니다 (2장 이상이면 넘김 화살표·점이 자동으로 생김).
 * - 첫 화면 인트로가 끝나고(ready) 잠시 뒤 나타남
 * - 닫으면 이번 방문 동안은 다시 안 뜸, "오늘 하루 열지 않기"는 자정까지
 * - #pledge 처럼 특정 섹션 주소로 들어온 경우엔 띄우지 않음
 */
const HIDE_KEY = 'recruit-popup-hide-until'
const SEEN_KEY = 'recruit-popup-seen'
const DELAY_MS = 1200

type Card = { key: string; label: string; href: string; external?: boolean; cta: string; body: ReactNode }

const CARDS: Card[] = [
  {
    key: 'recruit',
    label: '제1대 학생회 부원 모집',
    href: LINK.href,
    external: true,
    cta: '지원하기',
    body: (
      <>
        <div className="h-pz-mark" aria-hidden="true">
          <LogoMark still />
        </div>
        <p className="h-pz-kicker">
          <i aria-hidden="true" />
          모집 중
        </p>
        <h3>
          제1대 학생회
          <br />
          <em>부원 모집</em>
        </h3>
        <p className="h-pz-lead">컴퓨터공학과 첫 학생회를
          <br />
          같이 만들어 갈 사람을 찾고 있어요.</p>
        <dl>
          <dt>모집 부서</dt>
          <dd>홍보국 · 총무국 · 사무기획국 · 복지국 · 대외국</dd>
          <dt>지원 방법</dt>
          <dd>구글 폼 작성</dd>
        </dl>
      </>
    ),
  },
]

const storage = {
  get: (s: Storage, k: string) => {
    try {
      return s.getItem(k)
    } catch {
      return null
    }
  },
  set: (s: Storage, k: string, v: string) => {
    try {
      s.setItem(k, v)
    } catch {
      /* 사생활 보호 모드 등 */
    }
  },
}

export function RecruitPopup({ ready = true }: { ready?: boolean }) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [page, setPage] = useState(0) // 휴대폰: 지금 보이는 카드
  const [overflow, setOverflow] = useState(false) // 카드가 화면에 다 안 들어가면 화살표 표시
  const trackRef = useRef<HTMLDivElement>(null)
  const firstRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!ready || window.location.hash) return
    if (Number(storage.get(localStorage, HIDE_KEY) || 0) > Date.now()) return
    if (storage.get(sessionStorage, SEEN_KEY)) return
    // 헤더의 전체 화면 메뉴를 보고 있으면 닫을 때까지 기다렸다가 띄움 (메뉴 위를 덮지 않게)
    let t = 0
    const tryOpen = () => {
      if (document.querySelector('.gnb-sheet[data-open]')) t = window.setTimeout(tryOpen, 800)
      else setOpen(true)
    }
    t = window.setTimeout(tryOpen, DELAY_MS)
    return () => clearTimeout(t)
  }, [ready])

  const close = (hideToday = false) => {
    if (closing) return
    if (hideToday) {
      const midnight = new Date()
      midnight.setHours(24, 0, 0, 0)
      storage.set(localStorage, HIDE_KEY, String(midnight.getTime()))
    }
    storage.set(sessionStorage, SEEN_KEY, '1')
    setClosing(true)
    setTimeout(() => {
      setOpen(false)
      setClosing(false)
    }, 280)
  }

  // 열려 있는 동안: 뒤 화면 스크롤 막기, Esc 로 닫기, 첫 카드 버튼에 포커스
  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    firstRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    const track = trackRef.current
    const measure = () => track && setOverflow(track.scrollWidth > track.clientWidth + 4)
    measure()
    window.addEventListener('resize', measure)
    return () => {
      document.documentElement.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', measure)
    }
  }, [open])

  // 카드 한 장 너비 + 간격 (화면 크기마다 다름)
  const step = (t: HTMLElement) => {
    const card = t.firstElementChild as HTMLElement | null
    return card ? card.offsetWidth + (parseFloat(getComputedStyle(t).columnGap) || 0) : 0
  }

  const onScroll = () => {
    const t = trackRef.current
    if (!t) return
    const w = step(t)
    if (w) setPage(Math.round(t.scrollLeft / w))
  }

  const go = (dir: 1 | -1) => {
    const t = trackRef.current
    if (t) t.scrollBy({ left: dir * step(t), behavior: 'smooth' })
  }

  // 페이지 안 섹션으로 가는 카드: 팝업을 닫고 그 섹션으로 스크롤
  const goInside = (href: string) => {
    close()
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 300)
  }

  if (!open) return null

  return (
    <div className={`h-pz${closing ? ' closing' : ''}`} role="dialog" aria-modal="true" aria-label="학생회 알림">
      <div className="h-pz-dim" onClick={() => close()} />

      <div className="h-pz-stage">
        {overflow && (
          <button className="h-pz-arrow prev" onClick={() => go(-1)} aria-label="이전 카드">
            <ChevronLeft size={40} strokeWidth={1.6} />
          </button>
        )}
        <div className="h-pz-track" ref={trackRef} onScroll={onScroll}>
          {CARDS.map((c, i) => (
            <article key={c.key} className={`h-pz-card is-${c.key}`} style={{ '--i': i } as CSSProperties} aria-label={c.label}>
              <div className="h-pz-body">{c.body}</div>
              <a
                ref={i === 0 ? firstRef : undefined}
                className="h-pz-go"
                href={c.href}
                {...(c.external
                  ? { target: '_blank', rel: 'noopener noreferrer', onClick: () => close() }
                  : {
                      onClick: (e: MouseEvent) => {
                        e.preventDefault()
                        goInside(c.href)
                      },
                    })}
              >
                {c.cta}
              </a>
            </article>
          ))}
        </div>
        {overflow && (
          <button className="h-pz-arrow next" onClick={() => go(1)} aria-label="다음 카드">
            <ChevronRight size={40} strokeWidth={1.6} />
          </button>
        )}
      </div>

      {overflow && (
        <div className="h-pz-dots" aria-hidden="true">
          {CARDS.map((c, i) => (
            <i key={c.key} className={i === page ? 'on' : undefined} />
          ))}
        </div>
      )}

      <div className="h-pz-bar">
        {CARDS.length > 1 && <span className="h-pz-count">팝업 총 {CARDS.length}건</span>}
        <button onClick={() => close()}>
          닫기 <X size={16} strokeWidth={2.4} />
        </button>
        <button onClick={() => close(true)}>
          오늘 하루 열지 않기 <X size={16} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  )
}
