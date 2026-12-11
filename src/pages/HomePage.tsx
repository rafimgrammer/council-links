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
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div
      className="home"
      style={{
        minHeight: '100vh',
        fontFamily: "'Noto Sans KR', system-ui, sans-serif",
        color: '#2a2040',
        background: 'linear-gradient(180deg, #fbfafe 0%, #f1ecf9 22%, #e7def5 48%, #d9cbf0 76%, #c9b5e7 100%)',
        wordBreak: 'keep-all',
        overflow: 'hidden',
      }}
    >
      <Nav />
      <Hero />
      <About />
      <Pledge />
      <Calendar />
      <Team />
      <News />
      <Contact />
      <Footer />
    </div>
  )
}
