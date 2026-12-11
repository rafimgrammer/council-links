import { useEffect } from 'react'
import { Nav } from '../components/home/Nav'
import { Hero } from '../components/home/Hero'
import { About } from '../components/home/About'
import { Pledge } from '../components/home/Pledge'
import { Calendar } from '../components/home/Calendar'
import { Team } from '../components/home/Team'
import { News } from '../components/home/News'
import { Contact } from '../components/home/Contact'
import { Footer } from '../components/home/Footer'
import '../styles/home.css'

export default function HomePage() {
  useEffect(() => {
    document.title = '한림대 컴퓨터공학과 1기 학생회'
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
    <div className="home">
      {/* 개발 중 안내 — 사이트가 완성되면 아래 <p className="h-wip"> 를 통째로 지우면 됩니다 */}
      <p className="h-wip" role="note">
        <i aria-hidden="true" />
        <b>사이트 준비 중</b>
        <span className="h-wip-long">아직 만들고 있어서 일부 내용은 예시이며 계속 바뀔 수 있어요.</span>
        <span className="h-wip-short">일부 내용은 예시예요</span>
      </p>
      <Nav />
      <main>
        <Hero />
        <About />
        <Pledge />
        <Calendar />
        <Team />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
