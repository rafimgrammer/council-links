import { useEffect, useRef, useState } from 'react'
import { Briefcase, FlaskConical, Trophy, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { CLUBS, CLUBS_SOURCE } from '../../data/clubs'
import type { Club, ClubKind } from '../../data/clubs'

const KIND_ICON: Record<ClubKind, LucideIcon> = { 학술: FlaskConical, 운동: Trophy, '취업·창업': Briefcase }
const KIND_CLASS: Record<ClubKind, string> = { 학술: 'k-study', 운동: 'k-sport', '취업·창업': 'k-career' }

/** 카드·상세 창 위쪽 표지: 로고 이미지가 있으면 그것, 없으면 분야 색 + 이름 */
function Cover({ club, big }: { club: Club; big?: boolean }) {
  const Icon = KIND_ICON[club.kind]
  if (club.image) {
    return (
      <div className={`h-club-cover img${big ? ' big' : ''}`}>
        <img src={club.image} alt={`${club.name} 로고`} width={480} height={270} loading="lazy" decoding="async" />
      </div>
    )
  }
  return (
    <div className={`h-club-cover ${KIND_CLASS[club.kind]}${big ? ' big' : ''}`} aria-hidden="true">
      <Icon className="h-club-cover-ic" size={big ? 30 : 22} strokeWidth={1.8} />
      <span>{club.name}</span>
    </div>
  )
}

/** 누르면 뜨는 상세 창 (브라우저 기본 <dialog>: ESC·포커스 가두기는 브라우저가 처리) */
function ClubDialog({ club, onClose }: { club: Club; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    d.showModal()
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden' // 뒤 페이지 스크롤 잠금
    return () => {
      html.style.overflow = prev
    }
  }, [])

  const close = () => {
    if (closing) return
    setClosing(true)
    window.setTimeout(onClose, 200) // 닫히는 효과가 끝난 뒤
  }

  return (
    <dialog
      ref={ref}
      className={`h-club-dlg${closing ? ' closing' : ''}`}
      aria-labelledby="h-club-dlg-title"
      onCancel={(e) => {
        e.preventDefault() // ESC: 바로 닫지 않고 닫히는 효과와 함께
        close()
      }}
      onClick={(e) => e.target === e.currentTarget && close()} // 바깥(배경) 누르면 닫기
    >
      <div className="h-club-dlg-in">
        <div className="h-club-dlg-top">
          <h3 id="h-club-dlg-title">{club.name}</h3>
          <button type="button" className="h-club-x" onClick={close} aria-label="닫기" autoFocus>
            <X size={22} strokeWidth={2} />
          </button>
        </div>
        <div className="h-club-dlg-body">
          <Cover club={club} big />
          <div className="h-club-dlg-meta">
            <span className="h-club-tag">{club.kind}</span>
            {club.recruiting !== undefined && (
              <span className={`h-club-st${club.recruiting ? ' on' : ''}`}>{club.recruiting ? '모집 중' : '모집 마감'}</span>
            )}
          </div>
          <h4>동아리 소개</h4>
          <ul className="h-club-detail">
            {club.detail.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {club.instagram && (
            <a href={club.instagram} target="_blank" rel="noopener noreferrer" className="h-btn h-btn-primary h-club-ig">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5.5" />
                <circle cx="12" cy="12" r="4.2" />
              </svg>
              인스타그램
            </a>
          )}
          <p className="h-club-src">
            출처: <a href={CLUBS_SOURCE} target="_blank" rel="noopener noreferrer">소프트웨어학부 홈페이지</a> · 모집 시기와 연락처는 추후 입력 예정이에요.
          </p>
        </div>
      </div>
    </dialog>
  )
}

/** 동아리 — 데이터는 src/data/clubs.ts */
export function Clubs() {
  const [open, setOpen] = useState<Club | null>(null)
  const lastBtn = useRef<HTMLButtonElement | null>(null)

  return (
    <section id="clubs" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>101</span>동아리</p>
          <h2 className="h-h2">컴퓨터공학부 동아리</h2>
        </div>
        <p className="h-clubs-note">
          카드를 누르면 자세한 소개를 볼 수 있어요.
          <br />
          모집 시기와 연락처는 추후 입력 예정이에요.
        </p>
      </div>

      <ul className="h-clubs">
        {CLUBS.map((c) => (
          <li key={c.name}>
            <button
              type="button"
              className="h-club h-glass"
              aria-haspopup="dialog"
              aria-label={`${c.name} 자세히 보기`}
              onClick={(e) => {
                lastBtn.current = e.currentTarget
                setOpen(c)
              }}
            >
              <Cover club={c} />
              <span className="h-club-body">
                <span className="h-club-top">
                  <strong>{c.name}</strong>
                  {c.recruiting !== undefined && (
                    <span className={`h-club-st${c.recruiting ? ' on' : ''}`}>{c.recruiting ? '모집 중' : '모집 마감'}</span>
                  )}
                </span>
                <span className="h-club-desc">{c.desc}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <ClubDialog
          club={open}
          onClose={() => {
            setOpen(null)
            lastBtn.current?.focus({ preventScroll: true }) // 닫으면 누른 카드로 포커스 돌려줌
          }}
        />
      )}
    </section>
  )
}
