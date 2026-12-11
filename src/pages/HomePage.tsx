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
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="home">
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
