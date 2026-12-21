import { StrictMode, Suspense, lazy } from 'react'
import type { ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/base.css' // 다른 스타일보다 먼저
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SubPage from './pages/SubPage'
import { PageMotion } from './lib/motion'

/** 세부 페이지: 주소 → 제목·섹션 (섹션 코드는 처음 들어갈 때 따로 받아서 첫 화면을 가볍게) */
const section = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })))
const PAGES: { path: string; title: string; Section: ComponentType }[] = [
  { path: '/about', title: '소개', Section: section(() => import('./components/home/About'), 'About') },
  { path: '/pledge', title: '공약', Section: section(() => import('./components/home/Pledge'), 'Pledge') },
  { path: '/team', title: '임원진', Section: section(() => import('./components/home/Team'), 'Team') },
  { path: '/clubs', title: '동아리', Section: section(() => import('./components/home/Clubs'), 'Clubs') },
  { path: '/events', title: '일정', Section: section(() => import('./components/home/Calendar'), 'Calendar') },
  { path: '/news', title: '소식', Section: section(() => import('./components/home/News'), 'News') },
  { path: '/contact', title: '문의', Section: section(() => import('./components/home/Contact'), 'Contact') },
]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* 기본 주소 = 학생회 홍보 사이트 첫 화면 */}
        <Route path="/" element={<HomePage />} />
        {PAGES.map(({ path, title, Section }) => (
          <Route
            key={path}
            path={path}
            element={
              <SubPage title={title}>
                <Suspense fallback={<div className="h-sec h-loading" aria-busy="true" />}>
                  <Section />
                  <PageMotion />
                </Suspense>
              </SubPage>
            }
          />
        ))}
        {/* 지원 폼 링크트리 — 모집 끝나서 첫 화면으로 (다음 모집 때 pages/LinkPage 를 import 해서 <LinkPage /> 로 되돌리기) */}
        <Route path="/link" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
