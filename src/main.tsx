import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LinkPage from './pages/LinkPage'
import HomePage from './pages/HomePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* 기본 주소 = 학생회 홍보 사이트 */}
        <Route path="/" element={<HomePage />} />
        {/* 링크트리 (지원 폼) */}
        <Route path="/link" element={<LinkPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
