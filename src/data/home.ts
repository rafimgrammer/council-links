/**
 * ───────────────────────────────────────────────
 *  홍보 사이트(/) 달력
 * ───────────────────────────────────────────────
 *  학사 일정 · 시험 · 공휴일은 한림대 학사일정에서 자동으로 가져옵니다 (netlify/functions/schedule.mts).
 *  여기에는 학생회 행사만 직접 적으면 됩니다.
 *
 *  d: 'YYYY-MM-DD' 시작일, end: 끝나는 날(여러 날이면), t: 표시할 이름, time: 시작 시각 'HH:MM'(있으면 '이번 주 한눈에 보기'에 표시)
 *  예: { d: '2027-03-05', t: '개강총회', k: 'council' }, 여러 날이면 end: '2027-03-06' 추가
 */

export type EventKind = 'council' | 'school' | 'exam' | 'holiday'

/** bg·fg: 글자 칸 색, dot: 범례와 휴대폰 달력 막대 색 (작게 보여도 구분되도록 진하게) */
export const EVENT_KINDS: Record<EventKind, { label: string; bg: string; fg: string; dot: string }> = {
  council: { label: '학생회 행사', bg: '#7849b7', fg: '#ffffff', dot: '#7849b7' },
  school: { label: '학사 일정', bg: '#e4d8f6', fg: '#4a2f80', dot: '#b9a0e6' },
  exam: { label: '시험', bg: '#f7d6e9', fg: '#7a2a5c', dot: '#e27bb5' },
  holiday: { label: '공휴일', bg: '#fde3e3', fg: '#b0306a', dot: '#f06a6a' },
}

export interface CalendarEvent {
  d: string
  end?: string
  t: string
  k: EventKind
  /** 시작 시각 'HH:MM' (선택) */
  time?: string
}

/** 학생회 행사 — 확정되면 여기에 추가 (비어 있으면 달력엔 학사일정만 보여요) */
export const COUNCIL_EVENTS: CalendarEvent[] = []
