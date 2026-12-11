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
