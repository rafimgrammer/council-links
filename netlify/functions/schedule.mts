/**
 * 한림대 학사일정 크롤러 (Netlify Function)
 * 주소: /.netlify/functions/schedule
 *
 * https://www.hallym.ac.kr/hallym/1062/subview.do 의 '연간 일정'을 학년도별로 가져와 JSON 으로 내려 줍니다.
 * 학년도 = 그해 3월 ~ 다음 해 2월. 작년·올해·내년 학년도를 한꺼번에 가져옵니다.
 * 결과는 Netlify CDN 에 12시간 캐시됩니다.
 */

const ORIGIN = 'https://www.hallym.ac.kr'
export const SOURCE_URL = `${ORIGIN}/hallym/1062/subview.do`
const YEAR_URL = `${ORIGIN}/schdulMng/hallym/77/yearSchdul.do` // 학교 페이지의 '연간 일정' 탭이 부르는 주소

export interface SchoolEvent {
  d: string // 시작일 YYYY-MM-DD
  end?: string // 끝나는 날 (하루짜리면 없음)
  t: string
  k: 'school' | 'exam' | 'holiday'
}

/**
 * 학생에게 필요 없는 교직원·행정 일정은 뺍니다.
 * 교무회의, 교수세미나, 성적제출 마감(교수용), 수업일수 1/4·1/2·3/4(행정 기준일), 수시 면접일(입시)
 */
const STAFF_ONLY = /교무\s*회의|교수\s*세미나|교직원|성적\s*제출|수업\s*일수|수시\s*면접/

const decode = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
const clean = (s: string) => decode(s.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim()

/**
 * 학교 사이트 날짜에 가끔 연도 오타가 있어서 (예: 2026학년도 12월 일정이 2027.12.28 로 적힘)
 * 학년도 범위(3월~다음 해 2월)를 벗어나면 월을 기준으로 연도를 바로잡습니다.
 */
const fixYear = (ymd: string, acadYear: number) => {
  if (ymd >= `${acadYear}-03-01` && ymd <= `${acadYear + 1}-02-31`) return ymd
  const m = Number(ymd.slice(5, 7))
  return `${m >= 3 ? acadYear : acadYear + 1}${ymd.slice(4)}`
}

/** 연간 일정 HTML → 일정 배열 */
export function parseYear(html: string, acadYear: number): SchoolEvent[] {
  const out: SchoolEvent[] = []
  const re = /<dl class="([^"]*)">[\s\S]*?<dt>([\s\S]*?)<\/dt>[\s\S]*?<dd>([\s\S]*?)<\/dd>/g
  for (const [, cls, dt, dd] of html.matchAll(re)) {
    const raw = [...clean(dt).matchAll(/(\d{4})\.(\d{2})\.(\d{2})/g)].map(([, y, m, d]) => `${y}-${m}-${d}`)
    const t = clean(dd)
    // "강의 보충일<12. 3.(수) 수시 면접일>" 처럼 꺾쇠 안은 설명이라 판단에서 제외
    if (!raw.length || !t || STAFF_ONLY.test(t.replace(/<[^>]*>/g, ''))) continue
    const d = fixYear(raw[0], acadYear)
    // 끝 날짜는 그대로 두되, 시작일보다 앞서거나 반년 넘게 떨어져 있으면(오타) 같은 방식으로 바로잡음
    let last = raw[raw.length - 1]
    const gap = (Date.parse(last) - Date.parse(d)) / 86400_000
    if (gap < 0 || gap > 180) last = fixYear(last, acadYear)
    if (last < d) last = d
    out.push({
      d,
      ...(last > d ? { end: last } : {}),
      t,
      k: /\bsun\b/.test(cls) ? 'holiday' : /시험/.test(t) ? 'exam' : 'school',
    })
  }
  return out
}

async function fetchYear(year: number): Promise<SchoolEvent[]> {
  const res = await fetch(YEAR_URL, {
    method: 'POST',
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; council-links-schedule/1.0)',
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    },
    body: new URLSearchParams({ kind: '', year: String(year) }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`${year}: HTTP ${res.status}`)
  return parseYear(await res.text(), year)
}

const json = (data: unknown, status: number, cache: string) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=1800',
      'Netlify-CDN-Cache-Control': cache,
    },
  })

/** 이상한 요청 거르기 (news.mts 와 같은 내용 — 함수 파일끼리는 import 하지 않음) */
function rejectOdd(req?: Request): Response | null {
  if (!req) return null // 로컬 개발 서버
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } })
  if (new URL(req.url).search) return new Response('Bad Request', { status: 400, headers: { 'Netlify-CDN-Cache-Control': 'public, s-maxage=86400' } })
  return null
}

export default async function handler(req?: Request): Promise<Response> {
  const bad = rejectOdd(req)
  if (bad) return bad
  // 지금 학년도 (1·2월은 전년도 학년도)
  const now = new Date(Date.now() + 9 * 3600_000) // 한국 시간
  const acad = now.getUTCMonth() >= 2 ? now.getUTCFullYear() : now.getUTCFullYear() - 1
  const years = [acad - 1, acad, acad + 1]

  const results = await Promise.allSettled(years.map(fetchYear))
  const seen = new Set<string>()
  const events = results
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .filter((e) => {
      const key = `${e.d}|${e.end ?? ''}|${e.t}` // 학교 사이트에 같은 일정이 두 번 적힌 경우 정리
      return seen.has(key) ? false : (seen.add(key), true)
    })
    .sort((a, b) => a.d.localeCompare(b.d))

  results.forEach((r, i) => r.status === 'rejected' && console.error('[schedule]', years[i], r.reason))
  if (!events.length) {
    return json({ error: '학사일정을 불러오지 못했어요', source: SOURCE_URL }, 502, 'public, s-maxage=60')
  }
  return json(
    { updatedAt: new Date().toISOString(), source: SOURCE_URL, years, events },
    200,
    'public, durable, s-maxage=43200, stale-while-revalidate=604800',
  )
}
