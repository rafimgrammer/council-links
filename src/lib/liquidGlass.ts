import { useEffect } from 'react'
import type { RefObject } from 'react'

/**
 * 애플 리퀴드 글래스 흉내: 요소 뒤 화면을 가장자리에서 렌즈처럼 휘게(굴절) + 살짝 무지개빛 번짐.
 * - SVG 변위 필터(feDisplacementMap)를 backdrop-filter 로 씌우는 방식이라 크롬·엣지·삼성인터넷 등 크로미움에서만 굴절이 보이고,
 *   사파리·파이어폭스에서는 CSS 에 적어 둔 흐림 유리(.h-liquid 기본값)로 자연스럽게 대체됩니다.
 * - 요소 크기가 바뀌면 굴절 지도도 다시 만듭니다.
 */
type Opts = {
  /** 굴절 세기 (음수 = 가장자리가 안쪽으로 볼록 렌즈처럼) */
  scale?: number
  /** 가장자리 굴절 띠 두께 (짧은 변 대비 비율) */
  border?: number
  /** 가운데 평평한 부분이 가장자리로 번지는 정도(px) */
  blur?: number
  /** 빨강·초록·파랑을 조금씩 다르게 휘게 해서 생기는 무지개 번짐 */
  chroma?: [number, number, number]
  /** 굴절 뒤에 덧씌울 CSS 필터 (흐림·채도 등) */
  after?: string
  /** false 면 아직 만들지 않음 (안 보이는 동안 미뤄서 첫 화면 렉 방지) */
  enabled?: boolean
}

const NS = 'http://www.w3.org/2000/svg'
let seq = 0

/** 저사양 기기(메모리 4GB 이하·코어 4개 이하·데이터 절약 모드): 무거운 효과를 끄고 가벼운 대체 효과로 */
export const LITE = (() => {
  if (typeof navigator === 'undefined') return false
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return (n.deviceMemory ?? 8) <= 4 || (n.hardwareConcurrency ?? 8) <= 4 || !!n.connection?.saveData
})()

const supported = () =>
  !LITE && typeof navigator !== 'undefined' && 'userAgentData' in navigator && CSS.supports('backdrop-filter', 'url(#a)')

function defs(): SVGSVGElement {
  let s = document.getElementById('lg-defs') as SVGSVGElement | null
  if (!s) {
    s = document.createElementNS(NS, 'svg')
    s.id = 'lg-defs'
    s.setAttribute('aria-hidden', 'true')
    s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none'
    document.body.appendChild(s)
  }
  return s
}

/** 굴절 지도: 빨강 = 가로 방향, 파랑 = 세로 방향, 가운데 회색 = 휘지 않음 */
function mapURI(w: number, h: number, r: number, o: Required<Omit<Opts, 'enabled'>>) {
  const b = Math.min(w, h) * o.border
  const svg =
    `<svg xmlns="${NS}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<defs><linearGradient id="r" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>` +
    `<linearGradient id="b" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs>` +
    `<rect width="${w}" height="${h}" fill="black"/>` +
    `<rect width="${w}" height="${h}" rx="${r}" fill="url(#r)"/>` +
    `<rect width="${w}" height="${h}" rx="${r}" fill="url(#b)" style="mix-blend-mode:difference"/>` +
    `<rect x="${b}" y="${b}" width="${w - 2 * b}" height="${h - 2 * b}" rx="${Math.max(0, r - b)}" fill="hsl(0 0% 50% / 0.93)" style="filter:blur(${o.blur}px)"/>` +
    `</svg>`
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

function el<K extends string>(tag: K, attrs: Record<string, string | number>) {
  const e = document.createElementNS(NS, tag)
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v))
  return e
}

export function useLiquidGlass<T extends HTMLElement>(ref: RefObject<T | null>, opts: Opts = {}) {
  const { scale = -120, border = 0.08, blur = 10, chroma = [0, 8, 16], after = 'saturate(1.5)', enabled = true } = opts
  useEffect(() => {
    const node = ref.current
    if (!enabled || !node || !supported()) return
    const o = { scale, border, blur, chroma, after }
    const id = `lg-${++seq}`
    const filter = el('filter', {
      id, x: 0, y: 0, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB',
    })
    defs().appendChild(filter)

    let last = ''
    const build = () => {
      const w = Math.round(node.offsetWidth)
      const h = Math.round(node.offsetHeight)
      if (!w || !h || last === `${w}x${h}`) return // 크기가 그대로면 다시 만들지 않음
      last = `${w}x${h}`
      const r = Math.min(parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0, h / 2, w / 2)
      filter.setAttribute('width', String(w))
      filter.setAttribute('height', String(h))
      filter.replaceChildren()
      filter.appendChild(el('feImage', { x: 0, y: 0, width: w, height: h, href: mapURI(w, h, r, o), preserveAspectRatio: 'none', result: 'map' }))
      const keep = ['1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0']
      ;['R', 'G', 'B'].forEach((c, i) => {
        filter.appendChild(el('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: o.scale + o.chroma[i] * Math.sign(o.scale || -1), xChannelSelector: 'R', yChannelSelector: 'B', result: `d${c}` }))
        filter.appendChild(el('feColorMatrix', { in: `d${c}`, type: 'matrix', values: keep[i], result: c }))
      })
      filter.appendChild(el('feBlend', { in: 'R', in2: 'G', mode: 'screen', result: 'RG' }))
      filter.appendChild(el('feBlend', { in: 'RG', in2: 'B', mode: 'screen' }))
    }

    build()
    node.classList.add('lg-on')
    node.style.backdropFilter = `url(#${id}) ${o.after}`
    const ro = new ResizeObserver(build)
    ro.observe(node)
    return () => {
      ro.disconnect()
      filter.remove()
      node.classList.remove('lg-on')
      node.style.backdropFilter = ''
    }
  }, [enabled, ref, scale, border, blur, after, chroma[0], chroma[1], chroma[2]])
}
