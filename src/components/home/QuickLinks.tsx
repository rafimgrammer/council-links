import { BookOpen, Building2, ClipboardList, Laptop, LogIn, MessageSquareHeart, MonitorPlay, School } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { QUICK_LINKS } from '../../data/quickLinks'
import type { QuickLinkIcon } from '../../data/quickLinks'

const ICONS: Record<QuickLinkIcon, LucideIcon> = {
  ClipboardList, LogIn, MonitorPlay, School, Laptop, BookOpen, Building2, MessageSquareHeart,
}

/** 첫 화면 버튼 아래 "자주 찾는 서비스" 바로가기 (등장 시점: intro.ts 의 INTRO.quick) */
export function QuickLinks() {
  return (
    <nav className="h-quick h-glass" aria-labelledby="h-quick-title">
      <div className="h-quick-top">
        <h2 id="h-quick-title">자주 찾는 서비스</h2>
        <span lang="en">Quick Links</span>
      </div>
      <ul className="h-quick-grid">
        {QUICK_LINKS.map(({ label, href, icon, highlight }) => {
          const Icon = ICONS[icon]
          const external = /^https?:\/\//.test(href)
          return (
            <li key={label}>
              <a
                href={href}
                className={`h-quick-item${highlight ? ' hi' : ''}`}
                aria-label={external ? `${label} (새 탭에서 열림)` : label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="h-quick-ic" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </span>
                <span className="h-quick-label">{label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
