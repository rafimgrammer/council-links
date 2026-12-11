import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Hero } from '../components/home/Hero'
import { About } from '../components/home/About'
import { Pledge } from '../components/home/Pledge'
import { Calendar } from '../components/home/Calendar'
import { Team } from '../components/home/Team'
import { News } from '../components/home/News'
import { Contact } from '../components/home/Contact'
import { Footer } from '../components/home/Footer'
import { RecruitPopup } from '../components/home/RecruitPopup'
import { LITE, useLiquidGlass } from '../lib/liquidGlass'
import { INTRO_VARS, useIntro } from '../components/home/intro'
import '../styles/home.css'

/** 맨 위로 버튼: 한 화면 넘게 내려온 상태에서 위로 스크롤할 때만 나타남 (내용을 덜 가리게) */
function ToTop() {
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

export default function HomePage() {
  // 첫 화면 인트로 (궤도 → 로고 → 슬로건 → 영원 → 버튼). 시간표는 components/home/intro.ts
  const rootRef = useRef<HTMLDivElement>(null)
  const introPhase = useIntro(rootRef)
  const introDone = introPhase === 'done'

  useEffect(() => {
    document.title = '한림대 컴퓨터공학과 제1대 학생회'
    // 주소에 #pledge 같은 위치가 있으면 그 섹션으로, 없으면 맨 위로 (부드러운 스크롤 없이 바로)
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id ? document.getElementById(id) : null
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    target.scrollIntoView({ behavior: 'instant' })
    // 글꼴이 늦게 로드되면 위쪽 높이가 바뀌어 위치가 어긋나므로 한 번 더 맞춤
    let alive = true
    document.fonts?.ready.then(() => alive && target.scrollIntoView({ behavior: 'instant' }))
    return () => {
      alive = false
    }
  }, [])

  return (
    <div className={`home${LITE ? ' h-lite' : ''}`} ref={rootRef} data-intro={introPhase} style={INTRO_VARS}>
      {/* 맨 위 얇은 막대: 페이지를 얼마나 내려왔는지 */}
      <div className="h-progress" aria-hidden="true" />
      {/* 개발 중 안내 — 사이트가 완성되면 아래 <p className="h-wip"> 를 통째로 지우면 됩니다 */}
      <p className="h-wip" role="note">
        <i aria-hidden="true" />
        <b>사이트 준비 중</b>
        <span className="h-wip-long">아직 만들고 있어서 일부 내용은 추후 입력 예정이에요.</span>
        <span className="h-wip-short">일부 내용은 추후 입력 예정</span>
      </p>
      <main>
        <Hero ready={introDone} />
        <About />
        <Pledge />
        <Calendar />
        <Team />
        <News />
        <Contact />
      </main>
      <Footer />
      <ToTop />
      {/* 첫 방문 지원하기 팝업 — 모집이 끝나면 이 줄을 지우면 됩니다 */}
      <RecruitPopup ready={introDone} />
    </div>
  )
}
