import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { BOARD_ORDER, BOARDS, splitDept } from '../../../netlify/lib/noticeBoards.mts'
import type { BoardKey, NoticesPayload } from '../../../netlify/lib/noticeBoards.mts'
import { COUNCIL_NOTICES, COUNCIL_NOTICES_MORE } from '../../data/councilNotices'
import { SmartLink } from '../SmartLink'

/**
 * 소식 — 탭 3개
 * - 학과 공지: 소프트웨어학부 공지 (netlify/functions/news.mts, 30분 캐시)
 * - 학교 공지: 학사·장학·일반공지 (netlify/functions/fetch-notices.mts 가 2시간마다 모아 두면 notices.mts 로 읽기)
 * - 학생회 공지: src/data/councilNotices.ts 에 직접 작성
 */
const DEPT_BOARD_URL = 'https://sw.hallym.ac.kr/sw/3152/subview.do'
const DEPT_API = '/.netlify/functions/news'
const SCHOOL_API = '/.netlify/functions/notices'
const COUNT = 8 // 탭마다 보여 줄 공지 수
const NEW_DAYS = 3 // 학생회 공지 '새글' 기준

type TabKey = 'dept' | 'school' | 'council'
const TABS: { key: TabKey; label: string }[] = [
  { key: 'dept', label: '학과 공지' },
  { key: 'school', label: '학교 공지' },
  { key: 'council', label: '학생회 공지' },
]

/** 목록 한 줄 */
interface Row {
  key: string
  href?: string
  tag: string
  tagCls: string
  dept: string | null
  title: string
  date: string
  isNew: boolean
}

type Load = { status: 'loading' } | { status: 'error' } | { status: 'ok'; rows: Row[]; updatedAt: string }

interface DeptItem {
  title: string
  date: string
  href: string
  pinned: boolean
  isNew: boolean
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const kstToday = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10)

/** '2026-12-10' → 올해면 '12.10', 아니면 '2025.12.10' */
const fmtDate = (d: string) => {
  const [y, m, day] = d.split('-')
  return y === kstToday().slice(0, 4) ? `${m}.${day}` : `${y}.${m}.${day}`
}
/** 업데이트 시각 (한국 시간): 오늘이면 '14:00', 아니면 '12.11 14:00' */
const fmtUpdated = (iso: string) => {
  const t = Date.parse(iso)
  if (Number.isNaN(t)) return ''
  const k = new Date(t + 9 * 3600_000).toISOString()
  const time = k.slice(11, 16)
  return k.slice(0, 10) === kstToday() ? time : `${k.slice(5, 7)}.${k.slice(8, 10)} ${time}`
}

const TAG_CLS: Record<BoardKey, string> = { aca: 'aca', sch: 'sch', gen: 'gen' }

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7849b7" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const r = await fetch(url, { signal })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json() as Promise<T>
}

export function News() {
  const [tab, setTab] = useState<TabKey>('dept')
  const [dept, setDept] = useState<Load>({ status: 'loading' })
  const [school, setSchool] = useState<Load>({ status: 'loading' })
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // 학과 공지 (학과 사이트 주소 https://sw.hallym.ac.kr/… 인 링크만 사용)
  useEffect(() => {
    const ctrl = new AbortController()
    getJson<{ items?: DeptItem[]; updatedAt?: string }>(DEPT_API, ctrl.signal)
      .then((data) => {
        const rows = (Array.isArray(data.items) ? data.items : [])
          .filter((n) => typeof n?.title === 'string' && typeof n.date === 'string' && DATE_RE.test(n.date) && typeof n.href === 'string' && n.href.startsWith('https://sw.hallym.ac.kr/'))
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, COUNT)
          .map<Row>((n) => ({
            key: n.href,
            href: n.href,
            tag: n.pinned ? '필독' : '학과',
            tagCls: n.pinned ? 'pin' : '',
            ...splitDept(n.title),
            date: n.date,
            isNew: !!n.isNew,
          }))
        setDept(rows.length ? { status: 'ok', rows, updatedAt: data.updatedAt ?? '' } : { status: 'error' })
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) setDept({ status: 'error' })
        console.warn('[news]', e)
      })
    return () => ctrl.abort()
  }, [])

  // 학교 공지 (저장된 결과만 읽음 — 학교 사이트엔 요청하지 않음)
  useEffect(() => {
    const ctrl = new AbortController()
    getJson<Partial<NoticesPayload>>(SCHOOL_API, ctrl.signal)
      .then((data) => {
        const rows = (Array.isArray(data.items) ? data.items : [])
          .filter((n) => typeof n?.title === 'string' && typeof n.date === 'string' && DATE_RE.test(n.date) && BOARD_ORDER.includes(n.board) && typeof n.href === 'string' && n.href.startsWith('https://www.hallym.ac.kr/'))
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, COUNT)
          .map<Row>((n) => ({
            key: n.href,
            href: n.href,
            tag: BOARDS[n.board].tag,
            tagCls: TAG_CLS[n.board],
            dept: typeof n.dept === 'string' ? n.dept : null,
            title: n.title,
            date: n.date,
            isNew: !!n.isNew,
          }))
        setSchool(rows.length && data.updatedAt ? { status: 'ok', rows, updatedAt: data.updatedAt } : { status: 'error' })
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) setSchool({ status: 'error' })
        console.warn('[notices]', e)
      })
    return () => ctrl.abort()
  }, [])

  const today = kstToday()
  const councilRows: Row[] = [...COUNCIL_NOTICES]
    .filter((n) => DATE_RE.test(n.date))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, COUNT)
    .map((n, i) => ({
      key: `c${i}-${n.date}`,
      href: n.href && n.href !== '#' ? n.href : undefined,
      tag: '학생회',
      tagCls: 'on',
      ...splitDept(n.title),
      date: n.date,
      isNew: n.date <= today && (Date.parse(today) - Date.parse(n.date)) / 86_400_000 < NEW_DAYS,
    }))

  // ←/→ · Home/End 로 탭 이동 (탭 목록 접근성 패턴)
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let to: number
    if (e.key === 'ArrowRight') to = (i + 1) % TABS.length
    else if (e.key === 'ArrowLeft') to = (i - 1 + TABS.length) % TABS.length
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = TABS.length - 1
    else return
    e.preventDefault()
    setTab(TABS[to].key)
    tabRefs.current[to]?.focus()
  }

  const cur: Load = tab === 'dept' ? dept : tab === 'school' ? school : { status: 'ok', rows: councilRows, updatedAt: '' }
  let status: string | null = null
  if (tab === 'dept')
    status =
      dept.status === 'ok'
        ? `소프트웨어학부 공지사항${dept.updatedAt ? ` · ${fmtUpdated(dept.updatedAt)} 기준` : ''}`
        : dept.status === 'loading'
          ? '소프트웨어학부 공지사항 불러오는 중…'
          : '지금은 학과 공지를 불러올 수 없어요'
  else if (tab === 'school')
    status =
      school.status === 'ok'
        ? `마지막 업데이트 ${fmtUpdated(school.updatedAt)} 기준`
        : school.status === 'loading'
          ? '학교 공지 불러오는 중…'
          : '지금은 학교 공지를 불러올 수 없어요'

  return (
    <section id="news" className="h-sec">
      <div className="h-head">
        <div className="h-head-text">
          <p className="h-eyebrow"><span>110</span>소식</p>
          <h2 className="h-h2">공지 모아 보기</h2>
        </div>
      </div>

      <div className="h-news-top">
        <div className="h-ntabs" role="tablist" aria-label="공지 종류">
          {TABS.map((t, i) => (
            <button
              key={t.key}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`news-tab-${t.key}`}
              aria-selected={tab === t.key}
              aria-controls="news-panel"
              tabIndex={tab === t.key ? 0 : -1}
              className={tab === t.key ? 'on' : undefined}
              onClick={() => setTab(t.key)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {status && (
          <div className={`h-live${cur.status === 'error' ? ' off' : ''}`}>
            <i aria-hidden="true" />
            {status}
          </div>
        )}
      </div>

      <div
        key={tab}
        id="news-panel"
        role="tabpanel"
        aria-labelledby={`news-tab-${tab}`}
        className="h-news h-glass h-news-pane"
        aria-busy={cur.status === 'loading'}
      >
        {cur.status === 'loading' &&
          Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="h-news-item h-news-skel" aria-hidden="true">
              <span className="h-tag">&nbsp;&nbsp;&nbsp;&nbsp;</span>
              <strong><i style={{ width: `${88 - i * 9}%` }} /></strong>
              <time>&nbsp;</time>
            </div>
          ))}

        {cur.status === 'error' &&
          (tab === 'school' ? (
            // 저장된 학교 공지가 아예 없을 때: 학교 홈페이지 링크만
            <a href={BOARDS.aca.url} target="_blank" rel="noopener noreferrer" className="h-news-all">
              학교 홈페이지에서 보기 ↗
            </a>
          ) : (
            <p className="h-news-empty">공지를 불러오지 못했어요. 아래 링크에서 확인해 주세요.</p>
          ))}

        {cur.status === 'ok' && !cur.rows.length && <p className="h-news-empty">아직 올라온 공지가 없어요.</p>}

        {cur.status === 'ok' &&
          cur.rows.map((n) => {
            const inner = (
              <>
                <span className={`h-tag${n.tagCls ? ` ${n.tagCls}` : ''}`}>{n.tag}</span>
                <strong>
                  {n.dept && <small className="h-news-dept">{n.dept}</small>}
                  {n.title}
                </strong>
                {n.isNew && <span className="h-news-new">새글</span>}
                <time dateTime={n.date}>{fmtDate(n.date)}</time>
                {n.href && <Arrow />}
              </>
            )
            return n.href ? (
              <SmartLink key={n.key} href={n.href} className="h-news-item" title={n.dept ? `[${n.dept}] ${n.title}` : n.title}>
                {inner}
              </SmartLink>
            ) : (
              <div key={n.key} className="h-news-item">
                {inner}
              </div>
            )
          })}

        {/* 전체 보기 (원본 게시판) */}
        {tab === 'dept' && (
          <a href={DEPT_BOARD_URL} target="_blank" rel="noopener noreferrer" className="h-news-all">
            전체 보기 ↗
          </a>
        )}
        {tab === 'school' && cur.status !== 'error' && (
          <div className="h-news-chips">
            <span>전체 보기</span>
            {BOARD_ORDER.map((k) => (
              <a key={k} href={BOARDS[k].url} target="_blank" rel="noopener noreferrer" className={`h-news-chip ${TAG_CLS[k]}`}>
                {BOARDS[k].tag} ↗
              </a>
            ))}
          </div>
        )}
        {tab === 'council' && (
          <a href={COUNCIL_NOTICES_MORE} target="_blank" rel="noopener noreferrer" className="h-news-all">
            전체 보기 ↗
          </a>
        )}
      </div>
    </section>
  )
}
