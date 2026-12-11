# 한림대 컴퓨터공학과 1기 학생회 사이트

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
| 달력 일정 | `src/data/home.ts` (`EVENTS`, 처음 보여 줄 달 `CALENDAR_START`) |
| 홍보 사이트 각 섹션 문구 | `src/components/home/*.tsx` (Hero, About, Pledge, Team, News, Contact, Footer) |
| 오픈채팅 · 인스타 주소 | `src/components/home/Contact.tsx` 맨 위 상수 |
| 임원진 이름 · 사진 | `src/components/home/Team.tsx` 맨 위 `MEMBERS` |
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
  data/home.ts             달력 일정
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

## 학교 공지 크롤링 (예정)
`News.tsx`는 지금 자리만 잡아 둔 상태입니다. 브라우저에서 학교 사이트를 직접 불러오면 CORS에 막히므로,
Netlify Functions(또는 Scheduled Functions)로 서버에서 가져와 JSON으로 내려 주고 `News.tsx`에서 fetch 하는 구조를 추천합니다.
