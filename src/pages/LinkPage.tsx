import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, ClipboardPen, Share2 } from 'lucide-react'
import { LogoMark } from '../components/LogoMark'
import { LINK, PROFILE } from '../data/links'
import '../styles/link.css'

type Phase = 'intro' | 'settle' | 'ready'

const INTRO_MS = 3000 // 별 → 선 그리기 → 01 등장까지
const SETTLE_MS = 1100 // 로고가 자리 잡는 시간

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 자리 잡은 뒤 로고 크기(px): 화면에 맞춰 */
const slotSize = () =>
  Math.round(
    window.innerWidth < 600
      ? Math.min(window.innerWidth * 0.5, window.innerHeight * 0.27, 220) // 모바일: 로고를 조금 줄여 링크가 위쪽에 보이게
      : Math.min(window.innerWidth * 0.62, window.innerHeight * 0.34, 250),
  )

/** 인트로 동안 로고 주변에서 반짝이는 작은 별 위치 (x%, y%, 지연초, 크기) */
const SPARKLES: [number, number, number, number][] = [
  [22, 30, 0.2, 1], [78, 26, 0.7, 0.8], [86, 62, 1.1, 1.1], [16, 70, 0.5, 0.7],
  [50, 16, 1.4, 0.9], [34, 84, 0.9, 0.8], [68, 86, 1.6, 1], [92, 44, 0.35, 0.6], [8, 46, 1.25, 0.9],
]

export default function LinkPage() {
  const [phase, setPhase] = useState<Phase>(() => (prefersReduced() ? 'ready' : 'intro'))
  const [skipped, setSkipped] = useState(prefersReduced)
  const [run, setRun] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const [slot, setSlot] = useState(slotSize)
  const slotRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const phaseRef = useRef(phase)
  phaseRef.current = phase
  const [geo, setGeo] = useState({ big: 300, tx: 0, ty: 0 })
  const widthRef = useRef(0)
  const toastTimer = useRef(0)
  useEffect(() => () => clearTimeout(toastTimer.current), [])

  // 인트로 때 로고를 화면 정중앙에 크게 두기 위한 위치 계산
  useLayoutEffect(() => {
    const measure = () => {
      // 모바일에서 스크롤하면 주소창이 접히며 높이만 바뀌는데, 그때마다 로고 크기가 튀지 않도록
      // 가로 폭이 바뀌었을 때(회전 등)만 로고 크기를 다시 계산
      const widthChanged = window.innerWidth !== widthRef.current
      widthRef.current = window.innerWidth
      const s = widthChanged ? slotSize() : slot
      if (s !== slot) return setSlot(s) // 크기가 바뀌면 다시 레이아웃 후 측정
      const el = slotRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const big = Math.round(Math.min(window.innerWidth * 0.76, window.innerHeight * 0.46, 330))
      setGeo({
        big,
        tx: window.innerWidth / 2 - (r.left + r.width / 2),
        ty: window.innerHeight / 2 - (r.top + r.height / 2) - window.innerHeight * 0.02,
      })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [slot, run])

  // 단계 진행
  useEffect(() => {
    if (phase === 'intro') {
      const t = setTimeout(() => setPhase('settle'), INTRO_MS)
      return () => clearTimeout(t)
    }
    if (phase === 'settle') {
      const t = setTimeout(() => setPhase('ready'), SETTLE_MS)
      return () => clearTimeout(t)
    }
  }, [phase, run])

  // 인트로 중에는 스크롤 잠금
  useEffect(() => {
    document.body.style.overflow = phase === 'intro' ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [phase])

  // 탭 제목 (홍보 사이트에서 돌아왔을 때도 맞게)
  useEffect(() => {
    document.title = '한림대 컴퓨터공학과 제1대 학생회'
  }, [])

  // 자리 잡은 뒤: 마우스/폰 기울기를 따라 로고가 살짝 3D로 회전 (리렌더 없이 transform만)
  useEffect(() => {
    const el = tiltRef.current
    if (!el || prefersReduced()) return
    let raf = 0
    let tx = 0, ty = 0, cx = 0, cy = 0
    const loop = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      el.style.transform = `perspective(900px) rotateX(${(-cy * 14).toFixed(2)}deg) rotateY(${(cx * 14).toFixed(2)}deg)`
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : 0
    }
    const aim = (x: number, y: number) => {
      const ready = phaseRef.current === 'ready'
      tx = ready ? Math.max(-1, Math.min(1, x)) : 0
      ty = ready ? Math.max(-1, Math.min(1, y)) : 0
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') aim((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
    }
    const onLeave = () => aim(0, 0)
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma != null && e.beta != null) aim(e.gamma / 30, (e.beta - 45) / 30)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('deviceorientation', onTilt, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('deviceorientation', onTilt)
    }
  }, [])

  // 인트로 다시 볼 때 기울기 초기화
  useEffect(() => {
    if (phase !== 'ready' && tiltRef.current) tiltRef.current.style.transform = ''
  }, [phase])

  const skip = () => {
    if (phase !== 'intro') return
    setSkipped(true)
    setPhase('settle')
  }

  const replay = () => {
    if (phase !== 'ready') return
    window.scrollTo({ top: 0 })
    setSkipped(false)
    setRun((n) => n + 1)
    setPhase('intro')
  }

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setToast('링크를 복사했어요')
      clearTimeout(toastTimer.current)
      toastTimer.current = window.setTimeout(() => setToast(null), 1800)
    } catch {
      /* 공유 창을 닫은 경우 등은 무시 */
    }
  }

  let i = 0 // 등장 순서(stagger) 번호
  const next = () => ({ '--i': i++ } as CSSProperties)

  return (
    <div
      className={`app phase-${phase}${skipped ? ' skipped' : ''}`}
      style={{ '--big': `${geo.big}px`, '--small': slot / geo.big, '--tx': `${geo.tx}px`, '--ty': `${geo.ty}px` } as CSSProperties}
      onClick={phase === 'intro' ? skip : undefined}
    >
      <div className="bg" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
      </div>

      {/* 인트로 반짝이 + 건너뛰기 안내 */}
      <div className="intro-fx" aria-hidden="true" key={`fx-${run}`}>
        {SPARKLES.map(([x, y, d, s], k) => (
          <span key={k} className="sparkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s`, scale: s } as CSSProperties} />
        ))}
      </div>
      <p className="skip-hint" aria-hidden="true">화면을 탭하면 건너뛸 수 있어요</p>

      <button className="share" onClick={share} aria-label="이 페이지 공유하기">
        <Share2 size={17} strokeWidth={2} />
      </button>

      <main className="page">
        <header className="hero">
          <div className="logo-slot" ref={slotRef} style={{ width: slot, height: slot }}>
            <button className="logo" onClick={replay} aria-label="로고 애니메이션 다시 보기" tabIndex={phase === 'ready' ? 0 : -1}>
              <div className="logo-tilt" ref={tiltRef}>
                <LogoMark key={run} />
              </div>
            </button>
          </div>
          <p className="eyebrow reveal" style={next()}>{PROFILE.eyebrow}</p>
          <h1 className="title reveal" style={next()}>{PROFILE.title}</h1>
        </header>

        <a className="card pinned reveal" style={next()} href={LINK.href} target="_blank" rel="noopener noreferrer">
          <span className="tile"><ClipboardPen size={22} strokeWidth={2} /></span>
          <span className="txt">
            <span className="badge"><i />{LINK.badge}</span>
            <strong>{LINK.title}</strong>
          </span>
          <ArrowUpRight className="arrow" size={20} strokeWidth={2} />
        </a>

        <Link className="home-link reveal" style={next()} to="/">
          학생회 홈페이지 둘러보기 <ArrowUpRight size={15} strokeWidth={2.2} />
        </Link>

        <footer className="foot reveal" style={next()}>{PROFILE.footer}</footer>
      </main>

      <div className={`toast${toast ? ' show' : ''}`} role="status">
        <Check size={15} strokeWidth={2.4} /> {toast}
      </div>
    </div>
  )
}
