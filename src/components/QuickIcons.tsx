import { BookOpen, Building2, ClipboardList, Laptop, LogIn, MessageSquareHeart, MonitorPlay, School } from 'lucide-react'
import type { ComponentType } from 'react'
import type { QuickLinkIcon } from '../data/nav'

type IconProps = { size?: number; strokeWidth?: number }

/** 인스타그램 (lucide-react 에 브랜드 아이콘이 없어서 같은 선 굵기로 직접 그림) */
function Instagram({ size = 24, strokeWidth = 2 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

/** 바로가기 아이콘 (data/nav.ts 의 QUICK_LINKS 의 icon 이름 → 아이콘) */
export const QUICK_ICONS: Record<QuickLinkIcon, ComponentType<IconProps>> = {
  ClipboardList, LogIn, MonitorPlay, School, Laptop, BookOpen, Building2, MessageSquareHeart, Instagram,
}
