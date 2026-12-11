/**
 * 학교 공지 크롤러 (Netlify Function)
 * 주소: /.netlify/functions/news
 *
 * 한림대 소프트웨어학부 공지사항 목록 페이지를 서버에서 가져와 JSON 으로 내려 줍니다.
 * (브라우저에서 학교 사이트를 직접 부르면 CORS 에 막히기 때문)
 * 결과는 Netlify CDN 에 30분 캐시되므로 방문자가 많아도 학교 서버에는 30분에 한 번 정도만 요청이 갑니다.
 *
 * 로컬 `npm run dev` 에서는 vite.config.ts 의 미들웨어가 이 파일을 그대로 실행합니다.
 */

const ORIGIN = 'https://sw.hallym.ac.kr'
export const BOARD_URL = `${ORIGIN}/sw/3152/subview.do`

export interface NewsItem {
  title: string
  date: string // YYYY-MM-DD
  href: string
  pinned: boolean // 상단 고정 공지
  isNew: boolean // 학교 사이트의 '새글' 표시
}

const decode = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')

const clean = (s: string) => decode(s.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim()

/** 목록 페이지 HTML → 공지 배열 (표의 한 줄 = 공지 하나) */
export function parseBoard(html: string): NewsItem[] {
  const body = html.split(/<tbody[^>]*>/i)[1]?.split(/<\/tbody>/i)[0] ?? ''
  const items: NewsItem[] = []
  const seen = new Set<string>()
  for (const row of body.split(/<tr\b/i).slice(1)) {
    const link = row.match(/href="(\/bbs\/sw\/\d+\/(\d+)\/artclView\.do)"/i)
    const title = row.match(/<td class="td-title[^"]*">[\s\S]*?<strong>([\s\S]*?)<\/strong>/i)
    const date = row.match(/<td class="td-date">\s*([\d.-]+)\s*<\/td>/i)
    if (!link || !title || !date || seen.has(link[2])) continue
    seen.add(link[2])
    items.push({
      title: clean(title[1]),
      date: date[1].replace(/\./g, '-'),
      href: ORIGIN + link[1],
      pinned: /^[^>]*class="notice"/i.test(row),
      isNew: /class="new"/i.test(row),
    })
  }
  return items
}

const json = (data: unknown, status: number, cache: string) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      // 브라우저는 5분, Netlify CDN 은 30분 캐시 (+ 학교 사이트가 느리거나 죽어도 하루 동안은 이전 결과로 응답)
      'Cache-Control': 'public, max-age=300',
      'Netlify-CDN-Cache-Control': cache,
    },
  })

export default async function handler(): Promise<Response> {
  try {
    const res = await fetch(BOARD_URL, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; council-links-news/1.0)', Accept: 'text/html' },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const items = parseBoard(await res.text())
    if (!items.length) throw new Error('공지 목록을 찾지 못함 (학교 사이트 구조 변경?)')
    return json(
      { updatedAt: new Date().toISOString(), source: BOARD_URL, items },
      200,
      'public, durable, s-maxage=1800, stale-while-revalidate=86400',
    )
  } catch (e) {
    console.error('[news]', e)
    // 실패 응답은 잠깐만 캐시해서 곧 다시 시도되게
    return json({ error: '학교 공지를 불러오지 못했어요', source: BOARD_URL }, 502, 'public, s-maxage=60')
  }
}
