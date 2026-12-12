/**
 * 사이트 움직임 (GSAP) — 한곳에서 관리
 *
 *  0/1 해독 연출은 첫 화면 인트로(슬로건·영원·학교 이름)에만 써요 — components/home/BinaryDecode.tsx
 *  여기 있는 건 사용자가 스크롤하거나 마우스를 움직일 때만 반응하는 작은 움직임이에요.
 *
 *  - useHomeMotion()   첫 화면: 스크롤하면 로고 바깥 글자 고리가 다이얼처럼 돌아감
 *  - <PageMotion />    세부 페이지: 조직도 선 긋기 + 동아리 카드 기울기
 *
 *  동작 줄이기 설정을 켠 사람에게는 아무 움직임도 만들지 않아요 (gsap.matchMedia).
 */
import { useRef } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { playDecode } from '../components/home/BinaryDecode'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const MOTION_OK = '(prefers-reduced-motion: no-preference)'
const FINE_POINTER = '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)'

/** 첫 화면 (인트로가 끝난 뒤에만) */
export function useHomeMotion(rootRef: RefObject<HTMLElement | null>, ready: boolean) {
  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        // 스크롤하면 로고의 바깥 글자 고리(HALLYM UNIVERSITY…)만 다이얼처럼 돌고, 01과 별은 그대로
        gsap.fromTo(
          '.h-logo',
          { '--spin': 0 },
          {
            '--spin': -70,
            ease: 'none',
            scrollTrigger: { trigger: '.h-hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
          },
        )
      })

      mm.add(FINE_POINTER, () => {
        // 슬로건에 마우스를 올리면 한 줄씩 2진수로 흩어졌다가 돌아옴 (숨은 재미)
        const title = rootRef.current?.querySelector<HTMLElement>('.h-title')
        if (!title) return
        // 인트로와 같은 방식(글자 위에 0/1 을 겹침)이라 줄 폭이 흔들리지 않음
        const chars = [...title.querySelectorAll<HTMLElement>('.h-dc')]
        const at = chars.map((_, i) => 260 + i * 38)
        let stop: (() => void) | null = null
        let busy = false
        const play = () => {
          if (busy) return
          busy = true
          stop = playDecode(chars, at)
          gsap.delayedCall(at[at.length - 1] / 1000 + 0.4, () => (busy = false))
        }
        title.addEventListener('pointerenter', play)
        return () => {
          title.removeEventListener('pointerenter', play)
          stop?.()
        }
      })

      return () => mm.revert()
    },
    { scope: rootRef, dependencies: [ready] },
  )
}

/** 세부 페이지 공통 — Suspense 안에서 섹션과 함께 그려져야 섹션이 다 들어온 뒤에 실행됨 */
export function PageMotion() {
  const marker = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const main = marker.current?.closest('main')
    if (!main) return
    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      // 임원진: 회장단 → 세로선 → 가로선 → 국별 선 → 국 카드 순서로 조직도를 그려 나감
      const orgc = main.querySelector<HTMLElement>('.h-orgc')
      if (orgc) {
        const top = orgc.querySelector('.h-orgc-top')
        const depts = orgc.querySelector('.h-orgc-depts')
        const cards = orgc.querySelectorAll('.h-dept')
        gsap
          .timeline({ delay: 0.25, defaults: { ease: 'power3.out' } })
          .from(orgc.querySelectorAll('.h-lead-card'), { y: 18, opacity: 0, scale: 0.94, duration: 0.55, stagger: 0.1, ease: 'back.out(1.7)' })
          .fromTo(top, { '--ln1': 0 }, { '--ln1': 1, duration: 0.3, ease: 'power1.in' }, '-=0.15')
          .fromTo(depts, { '--ln2': 0 }, { '--ln2': 1, duration: 0.45, ease: 'power2.inOut' })
          .fromTo(cards, { '--ln3': 0 }, { '--ln3': 1, duration: 0.2, stagger: 0.05, ease: 'power1.in' }, '-=0.1')
          .from(cards, { y: -12, opacity: 0, duration: 0.5, stagger: 0.06 }, '-=0.15')
      }
    })

    // 동아리 카드: 마우스 위치에 따라 살짝 기울고 빛이 따라옴 (마우스가 있는 화면만)
    mm.add(FINE_POINTER, () => {
      const offs: (() => void)[] = []
      main.querySelectorAll<HTMLElement>('.h-club').forEach((card) => {
        card.classList.add('h-tilt')
        const rx = gsap.quickTo(card, '--rx', { duration: 0.5, ease: 'power3' })
        const ry = gsap.quickTo(card, '--ry', { duration: 0.5, ease: 'power3' })
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width
          const py = (e.clientY - r.top) / r.height
          rx((0.5 - py) * 10)
          ry((px - 0.5) * 12)
          card.style.setProperty('--gx', `${px * 100}%`)
          card.style.setProperty('--gy', `${py * 100}%`)
        }
        const leave = () => {
          rx(0)
          ry(0)
        }
        card.addEventListener('pointermove', move)
        card.addEventListener('pointerleave', leave)
        offs.push(() => {
          card.removeEventListener('pointermove', move)
          card.removeEventListener('pointerleave', leave)
          card.classList.remove('h-tilt')
        })
      })
      return () => offs.forEach((f) => f())
    })

    return () => mm.revert()
  })

  return <span ref={marker} hidden />
}
