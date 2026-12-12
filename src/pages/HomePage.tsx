import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Hero } from '../components/home/Hero'
import { ThisWeek } from '../components/home/ThisWeek'
import { Footer } from '../components/home/Footer'
import { RecruitPopup } from '../components/home/RecruitPopup'
import { SiteHeader } from '../components/SiteHeader'
import { LITE } from '../lib/liquidGlass'
import { INTRO_VARS, useIntro } from '../components/home/intro'
import { useHomeMotion } from '../lib/motion'
import '../styles/home.css'

/** 예전 한 페이지 주소(/#pledge 등)로 들어오면 나뉜 세부 페이지로 */
const OLD_HASH: Record<string, string> = {
  about: '/about', pledge: '/pledge', team: '/team', clubs: '/clubs', events: '/events', news: '/news', contact: '/contact',
}

export default function HomePage() {
  // 첫 화면 인트로 (궤도 → 로고 → 슬로건 → 영원 → 버튼 · 헤더). 시간표는 components/home/intro.ts
  const rootRef = useRef<HTMLDivElement>(null)
  const introPhase = useIntro(rootRef)
  const introDone = introPhase === 'done'
  useHomeMotion(rootRef, introDone) // 스크롤하면 로고 글자 고리 회전, 슬로건 2진수 해독 (lib/motion.tsx)
  const navigate = useNavigate()

  useEffect(() => {
    document.title = '한림대 컴퓨터공학과 제1대 학생회'
    const to = OLD_HASH[decodeURIComponent(window.location.hash.slice(1))]
    if (to) navigate(to, { replace: true })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [navigate])

  return (
    <div className={`home${LITE ? ' h-lite' : ''}`} ref={rootRef} data-intro={introPhase} style={INTRO_VARS}>
      {/* 개발 중 안내 — 사이트가 완성되면 아래 <p className="h-wip"> 를 통째로 지우면 됩니다 */}
      <p className="h-wip" role="note">
        <i aria-hidden="true" />
        <b>사이트 준비 중</b>
        <span className="h-wip-long">아직 만들고 있어서 일부 내용은 추후 입력 예정이에요.</span>
        <span className="h-wip-short">일부 내용은 추후 입력 예정</span>
      </p>
      <SiteHeader />
      <main>
        <Hero ready={introDone} phase={introPhase} />
        {/* 이번 주 한눈에 보기 — 문장은 lib/weeklyBrief.ts 가 매일 자동으로 */}
        <ThisWeek />
      </main>
      <Footer />
      {/* 첫 방문 지원하기 팝업 — 모집이 끝나면 이 줄을 지우면 됩니다 */}
      <RecruitPopup ready={introDone} />
    </div>
  )
}
