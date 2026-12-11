# 한림대 컴퓨터공학과 제1대 학생회 사이트

React + Vite + TypeScript + React Router · Netlify 배포 (https://youngwon01.netlify.app)

| 주소 | 화면 |
|---|---|
| `/` | 학생회 홍보 사이트 (소개 · 공약 · 달력 · 임원진 · 소식 · 문의) |
| `/link` | 링크트리 (별빛 → 선 그리기 로고 인트로 + 지원 폼 링크 하나) |
| 그 외 | `/`로 이동 |

## 실행
```bash
npm install
npm run dev      # http://localhost:5173  /  http://localhost:5173/link
npm run build    # 배포용 빌드 (dist/)
```
GitHub `main`에 push하면 Netlify가 자동으로 다시 배포합니다.

## 어디를 고치면 되나요?
| 바꿀 내용 | 파일 |
|---|---|
| 링크트리 제목 · 지원 폼 링크 | `src/data/links.ts` |
| 달력 학생회 행사 | `src/data/home.ts` (`COUNCIL_EVENTS`, 비어 있으면 "추후 입력 예정") — 학사일정·시험·공휴일은 자동 수집 |
| 공약 | `src/components/home/Pledge.tsx` (`PLEDGES`, 비어 있으면 "추후 입력 예정") |
| 오픈채팅·인스타 주소 | `src/components/home/Contact.tsx` (`'#'` 이면 "추후 공개" 버튼) |
| 맨 위 "사이트 준비 중" 띠 | `src/pages/HomePage.tsx`의 `h-wip` (완성되면 삭제) |
| 홍보 사이트 각 섹션 문구 | `src/components/home/*.tsx` (Hero, About, Pledge, Team, News, Contact, Footer) |
| 오픈채팅 · 인스타 주소 | `src/components/home/Contact.tsx` 맨 위 상수 |
| 임원진 조직도 | `src/components/home/Team.tsx` 맨 위 `LEADERS`(회장단), `DEPTS`(국별 인원, 이름을 `''`로 두면 공석) |
| 공약 | `src/components/home/Pledge.tsx` 맨 위 `PLEDGES` |
| 카톡 미리보기 이미지 · 문구 | `public/og.png`, `index.html`의 `og:` 태그 |

## 구조
```
src/
  main.tsx                 라우터 ( / 홍보 사이트, /link 링크트리 )
  pages/LinkPage.tsx       지원 페이지 (인트로 단계 intro → settle → ready)
  pages/HomePage.tsx       홍보 사이트
  components/LogoMark.tsx  인트로용 레이어 로고
  components/home/         홍보 사이트 섹션 + Calendar(달 이동)
  data/links.ts            지원 페이지 문구 · 링크
  data/home.ts             달력 분류 색 · 학생회 행사
  styles/logo.css          로고 등장 애니메이션 (두 페이지 공용)
  styles/link.css          링크트리 스타일 (인트로 이동 · 카드)
  styles/home.css          홍보 사이트 스타일 (h- 클래스, 900px · 600px 기준 모바일 대응)
  assets/logo/             로고 마스크 PNG (전체 1장 + 레이어 7장)
public/_redirects          Netlify에서 /link 새로고침 시 404 방지
public/og.png              링크 미리보기 이미지
```

## 렉 방지 메모
- 로고 양각 그림자는 애니메이션 중에 다시 계산하지 않고 한 번만 그려서 재사용합니다.
- 홍보 사이트의 유리 카드는 `backdrop-filter`를 쓰지 않습니다 (스크롤 렉 원인).

## 학사일정 자동 수집
달력의 학사 일정 · 시험 · 공휴일은 [한림대 학사일정](https://www.hallym.ac.kr/hallym/1062/subview.do)에서 가져옵니다.

- `netlify/functions/schedule.mts` → `/.netlify/functions/schedule`: 작년·올해·내년 학년도(3월~다음 해 2월) 연간 일정을 가져와 JSON으로 (CDN 12시간 캐시)
  - 학교 사이트의 중복 일정은 하나로, 학년도 범위를 벗어난 연도 오타(예: 2027.12.28)는 월 기준으로 바로잡습니다.
- `src/components/home/Calendar.tsx`: 학생회 행사(`src/data/home.ts`)와 합쳐서 표시, 처음엔 오늘이 있는 달

## 학교 공지 크롤링
소식 섹션은 [소프트웨어학부 공지사항](https://sw.hallym.ac.kr/sw/3152/subview.do)을 자동으로 보여 줍니다.

- `netlify/functions/news.mts`: 서버(Netlify Function)에서 공지 목록 페이지를 가져와 JSON으로 변환 → `/.netlify/functions/news`
  - Netlify CDN에 30분 캐시 (방문자가 많아도 학교 서버엔 30분에 한 번 정도만 요청), 학교 사이트가 죽어도 하루 동안은 이전 결과로 응답
- `src/components/home/News.tsx`: 위 주소를 불러와 최신순 5개 표시 (태그: `새글` = 학교 사이트 새글 표시, `필독` = 상단 고정 공지, 나머지 `공지`)
- 로컬 `npm run dev`에서도 `vite.config.ts`의 미들웨어가 같은 함수를 실행하므로 바로 확인할 수 있습니다.
- 학교 사이트 HTML 구조가 바뀌면 `parseBoard()`의 정규식만 고치면 됩니다.
