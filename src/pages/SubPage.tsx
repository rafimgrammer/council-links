import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { SiteHeader } from '../components/SiteHeader'
import { Footer } from '../components/home/Footer'
import { ToTop } from '../components/home/ToTop'
import { LITE } from '../lib/liquidGlass'
import '../styles/home.css'

/** 세부 페이지 공통 틀 (/about, /pledge, /team, /clubs, /events, /news, /contact): 헤더 + 내용 + 바닥글 */
export default function SubPage({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} · 한림대 컴퓨터공학과 제1대 학생회`
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [title])

  return (
    <div className={`home h-subpage${LITE ? ' h-lite' : ''}`}>
      <div className="h-progress" aria-hidden="true" />
      <SiteHeader />
      <main>{children}</main>
      <Footer />
      <ToTop />
    </div>
  )
}
