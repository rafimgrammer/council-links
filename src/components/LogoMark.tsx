import type { CSSProperties } from 'react'
import outer from '../assets/logo/outer.png'
import text from '../assets/logo/text.png'
import inner from '../assets/logo/inner.png'
import mark from '../assets/logo/mark.png' // 01 글자
import loop from '../assets/logo/loop.png' // 01 을 감싸는 무한대(뫼비우스 띠) 고리
import top from '../assets/logo/top.png'
import sideL from '../assets/logo/sideL.png'
import sideR from '../assets/logo/sideR.png'
import '../styles/logo.css'

/** 로고를 레이어별로 분리해서 각각 애니메이션 (그리는 순서대로 나열) */
const LAYERS = [
  { key: 'outer', src: outer },
  { key: 'inner', src: inner },
  { key: 'text', src: text },
  { key: 'loop', src: loop },
  { key: 'mark', src: mark },
  { key: 'top', src: top },
  { key: 'sideL', src: sideL },
  { key: 'sideR', src: sideR },
] as const

/** still: 등장 애니메이션 없이 완성된 모습으로 (소개 섹션처럼 부분 강조용) */
export function LogoMark({ still = false }: { still?: boolean }) {
  return (
    <div className={`mark-layers${still ? ' still' : ''}`} aria-hidden="true">
      {LAYERS.map(({ key, src }) => (
        <div key={key} className={`ly ly-${key}`} style={{ '--m': `url(${src})` } as CSSProperties}>
          <div className="lyr"><i /></div>
        </div>
      ))}
    </div>
  )
}
