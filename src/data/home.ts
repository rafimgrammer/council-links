/**
 * ───────────────────────────────────────────────
 *  홍보 사이트(/) 달력 일정 — 여기만 고치면 됩니다
 * ───────────────────────────────────────────────
 *  d: 'YYYY-MM-DD' 날짜, t: 표시할 이름, k: 분류
 *  이틀 이상 이어지는 일정은 날짜마다 한 줄씩 넣으면 목록에서 "9–10"처럼 자동으로 묶입니다.
 *  ※ 아래 날짜는 예시입니다. 실제 학사 일정으로 바꿔 주세요.
 */

export type EventKind = 'council' | 'school' | 'exam'

export const EVENT_KINDS: Record<EventKind, { label: string; bg: string; fg: string }> = {
  council: { label: '학생회 행사', bg: '#7a4cb8', fg: '#ffffff' },
  school: { label: '학사 일정', bg: '#e4d8f6', fg: '#4a2f80' },
  exam: { label: '시험', bg: '#f7d6e9', fg: '#7a2a5c' },
}

export interface CalendarEvent {
  d: string
  t: string
  k: EventKind
}

/** 달력이 처음 열릴 때 보여 줄 달 (month는 1~12) */
export const CALENDAR_START = { year: 2027, month: 3 }

export const EVENTS: CalendarEvent[] = [
  { d: '2027-03-02', t: '개강', k: 'school' },
  { d: '2027-03-05', t: '개강총회', k: 'council' },
  { d: '2027-03-19', t: '학생회비 납부 마감', k: 'council' },
  { d: '2027-03-26', t: '수강 정정 마감', k: 'school' },
  { d: '2027-04-09', t: '학과 MT', k: 'council' },
  { d: '2027-04-10', t: '학과 MT', k: 'council' },
  { d: '2027-04-20', t: '중간고사', k: 'exam' },
  { d: '2027-04-21', t: '중간고사', k: 'exam' },
  { d: '2027-04-22', t: '중간고사', k: 'exam' },
  { d: '2027-04-23', t: '중간고사', k: 'exam' },
  { d: '2027-05-14', t: '체육대회', k: 'council' },
  { d: '2027-05-20', t: '시험 간식 나눔', k: 'council' },
  { d: '2027-06-14', t: '기말고사', k: 'exam' },
  { d: '2027-06-15', t: '기말고사', k: 'exam' },
  { d: '2027-06-16', t: '기말고사', k: 'exam' },
  { d: '2027-06-18', t: '종강총회', k: 'council' },
]
