import { forwardRef } from 'react'
import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

export const isHttp = (h: string) => /^https?:\/\//.test(h)

/**
 * 주소 종류에 맞는 링크
 * - '/페이지' → 사이트 안 이동 (새로고침 없이)
 * - 'http…'  → 새 탭
 * - 그 밖('#' 등) → 일반 링크
 */
export const SmartLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>(
  function SmartLink({ href, ...rest }, ref) {
    if (href.startsWith('/')) return <Link to={href} ref={ref} viewTransition {...rest} />
    if (isHttp(href)) return <a href={href} ref={ref} target="_blank" rel="noopener noreferrer" {...rest} />
    return <a href={href} ref={ref} {...rest} />
  },
)
