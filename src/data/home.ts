/**
 * ───────────────────────────────────────────────
 *  홍보 사이트(/) 달력
 * ───────────────────────────────────────────────
 *  학사 일정 · 시험 · 공휴일은 한림대 학사일정에서 자동으로 가져옵니다 (netlify/functions/schedule.mts).
 *  여기에는 학생회 행사만 직접 적으면 됩니다.
 *
 *  d: 'YYYY-MM-DD' 시작일, end: 끝나는 날(여러 날이면), t: 표시할 이름
 *  ※ 아래 학생회 행사 날짜는 예시입니다. 실제 일정으로 바꿔 주세요.
 */

export type EventKind = 'council' | 'school' | 'exam' | 'holiday'

/** bg·fg: 글자 칸 색, dot: 범례와 휴대폰 달력 막대 색 (작게 보여도 구분되도록 진하게) */
export const EVENT_KINDS: Record<EventKind, { label: string; bg: string; fg: string; dot: string }> = {
  council: { label: '학생회 행사', bg: '#7a4cb8', fg: '#ffffff', dot: '#7a4cb8' },
  school: { label: '학사 일정', bg: '#e4d8f6', fg: '#4a2f80', dot: '#b9a0e6' },
  exam: { label: '시험', bg: '#f7d6e9', fg: '#7a2a5c', dot: '#e27bb5' },
  holiday: { label: '공휴일', bg: '#fde3e3', fg: '#b0306a', dot: '#f06a6a' },
}

export interface CalendarEvent {
  d: string
  end?: string
  t: string
  k: EventKind
}

/** 학생회 행사 (예시) */
export const COUNCIL_EVENTS: CalendarEvent[] = [
  { d: '2027-03-05', t: '개강총회', k: 'council' },
  { d: '2027-03-19', t: '학생회비 납부 마감', k: 'council' },
  { d: '2027-04-09', end: '2027-04-10', t: '학과 MT', k: 'council' },
  { d: '2027-05-14', t: '체육대회', k: 'council' },
  { d: '2027-05-20', t: '시험 간식 나눔', k: 'council' },
  { d: '2027-06-18', t: '종강총회', k: 'council' },
]
