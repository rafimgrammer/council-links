import { BookOpen, Building2, ClipboardList, Laptop, LogIn, MessageSquareHeart, MonitorPlay, School } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { QuickLinkIcon } from '../data/nav'

/** 바로가기 아이콘 (data/nav.ts 의 QUICK_LINKS 의 icon 이름 → lucide-react) */
export const QUICK_ICONS: Record<QuickLinkIcon, LucideIcon> = {
  ClipboardList, LogIn, MonitorPlay, School, Laptop, BookOpen, Building2, MessageSquareHeart,
}
