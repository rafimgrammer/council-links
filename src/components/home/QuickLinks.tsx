import { QUICK_LINKS } from '../../data/nav'
import { QUICK_ICONS } from '../QuickIcons'
import { SmartLink, isHttp } from '../SmartLink'

/** 첫 화면 버튼 아래 "자주 찾는 서비스" 바로가기 (데이터: data/nav.ts · 등장 시점: intro.ts 의 INTRO.quick) */
export function QuickLinks() {
  return (
    <nav className="h-quick h-glass" aria-labelledby="h-quick-title">
      <div className="h-quick-top">
        <h2 id="h-quick-title">자주 찾는 서비스</h2>
        <span lang="en">Quick Links</span>
      </div>
      <ul className="h-quick-grid">
        {QUICK_LINKS.map(({ label, href, icon, highlight }) => {
          const Icon = QUICK_ICONS[icon]
          return (
            <li key={label}>
              <SmartLink
                href={href}
                className={`h-quick-item${highlight ? ' hi' : ''}`}
                aria-label={isHttp(href) ? `${label} (새 탭에서 열림)` : label}
              >
                <span className="h-quick-ic" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </span>
                <span className="h-quick-label">{label}</span>
              </SmartLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
