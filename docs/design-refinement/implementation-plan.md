# 블로그 디자인 개선 구현 계획

> 첫 개선 B의 실행 기록. 2026-09-06 붓질 재통합 C는 [후속 설계](./brush-integration-direction.md)와 [C 결과](./brush-integration-results.md) 참조. 현재 시각 기준은 `DESIGN.md`.

## 1. 목적과 사용법

- 작성일: 2026-09-05
- 실행 대상: `gpt-5.6-luna`, reasoning `max`, 소유 파일을 분리한 구현 에이전트 3개 + 주 에이전트 통합
- 작업 브랜치: `feat/design-refinement`, A 기준: `fe61a53`
- 비교 환경: [A/B 실행 안내](./ab-comparison.md)
- 상태: 구현 전 계획. 아래 수치는 첫 구현의 기본안
- 목표: 우아함·붓질·절제된 고급스러움을 정보 위계와 재료감으로 구현
- 범위: 로컬 코드·디자인 문서·기술 썸네일 교체·검증. 원격 Git 작업과 배포 제외
- 규칙: `AGENTS.md`와 연결 문서 우선 확인. 기존 규칙을 이 문서에 복제하지 않음
- 진행: P0 → P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8
- 상세 검증: [verification.md](verification.md)
- 이미지 단계: [asset-prompts.md](asset-prompts.md)

구현 선택은 아래 기본안으로 고정. 별도 디자인 탐색·복수 시안 제작은 필수 아님. 수치 조정은 §3 허용 범위 안에서 실패한 검증을 해결하거나 실제 화면의 비례를 개선할 때 수행하고 기록.

## 2. 기존 감사와 해결 추적표

2026-09-05 운영 화면 및 로컬 `develop`의 `fe61a53` 기준. 구현 시작 시 현재 파일과 비교해 이미 해결된 항목은 재현·기록 후 재수정 생략. 운영 배포 SHA와 로컬 SHA의 동일성은 확인하지 않았음.

| ID | 확인된 문제·관찰 | 이번 기본안 | 단계 |
| --- | --- | --- | --- |
| D01 | 헤더 네 변의 흰 붓 프레임이 강한 액자 인상 | 프레임 제거, 로고·내비게이션 유지 | P3 |
| D02 | 동일 붓을 밑줄·푸터까지 비균등 확대·축소 | 홈 주요 획 유지, 기능적 밑줄 단순화, 푸터 띠 제거 | P2–P4 |
| D03 | 기술 썸네일이 돋보기·서버·UI 트리 직접 묘사 | 5개 썸네일의 간접 구아슈 장면 교체 | P7 |
| D04 | 64px 목록 제목·44px 메뉴 라벨의 과도한 강조 | 작은 안내 라벨, 글 제목 중심 위계 | P3–P4 |
| D05 | 홈 제목 x=288, 목록 x=60; 모바일 첫 이미지 y=622 | 정렬축 공유, 모바일 히어로 누적 여백 축소 | P4 |
| D06 | 768px 소개 본문 x=720; 영어 320px 글자 끝 x≈328 | 1024px부터 충분한 폭의 2열, 자연 줄바꿈 | P2 |
| D07 | 모바일 소개에서 613×900 장식이 문장 뒤를 덮음 | 작은 외곽 장식만 1280px 이상 허용 | P2 |
| D08 | 본문 15/17px 대비 인용문 58/90px | 인용문 34/44/48px, 여백 축소 | P5 |
| D09 | mono 토큰이 Cormorant; h2·h3 모두 24px | 실제 고정폭 서체와 브랜드 분리, 문서 위계 차등 | P1·P5 |
| D10 | 둥근 프레임·그림자·부상·pill 태그 결합 | 2px 모서리·평면 이미지·텍스트 태그 링크 | P4 |
| D11 | 기본 Giscus 청회색 패널·초록 로그인 버튼 | 댓글 전용 중성 테마·구획 | P6 |
| D12 | 메뉴 태그 개수 14px, alpha .42 → 약 3.48:1 | 작은 정보는 #909090 이상 대비 확보 | P1·P3 |

기존 상세 조사: `.progress/260905/design-audit.md`, 캡처 `.playwright-cli/audit-*.png`. 두 경로는 Git 제외 대상이므로 새 작업 디렉터리에 없을 수 있음. 이 추적표와 P0의 신규 기준 화면만으로 실행 가능.

## 3. 디자인 계약

### 3.1 유지·제외 범위

- 유지: `#070707` 기본 배경, `#111111` 보조 표면, `#E8E8E8` 본문, `#909090` 메타데이터
- 유지: Maru Buri 본문, Cormorant Garamond 브랜드, Blue Steel 이미지 팔레트
- 유지: 로고 원본, 회고 썸네일 `courage`·`essay`, 글 내용과 메타데이터, 주소·locale 전환
- 유지: 홈 1/2/3열 반응형 그리드. 대표 글 전용 대형 레이아웃 신설 제외
- 유지: 본문 624px·대표 영역 976px·홈 1320px 최대폭
- 유지: 전역 Mineral Wash의 낮은 대비 워시. 새 필터·입자·상시 모션 추가 제외
- 제외: 라이트·금색·베이지 팔레트, 추가 서체·UI 라이브러리, 로고 재디자인
- 제외: 글을 짧게 재작성해 레이아웃 문제 우회, 제목 말줄임, 앱 전체 구조 재설계

### 3.2 타이포그래피 기본값

표기: `크기 / 행간`, 단위 px. 모바일은 768px 미만, 중간은 768–1023px, 큰 화면은 1024px 이상. 소개의 2열 전환은 1024px, 외곽 장식은 1280px 이상.

| 역할 | 모바일 | 중간 | 큰 화면 | 서체·색 |
| --- | --- | --- | --- | --- |
| 홈 브랜드 h1 | 48 / 52 | 64 / 70 | 72 / 80 | brand, paper 단색 |
| 홈·태그 목록 안내 | 18 / 26 | 22 / 30 | 22 / 30 | brand, paper |
| 글 카드 제목 | 24 / 34 | 26 / 36 | 26 / 36 | sans, paper |
| 태그 페이지 h1 | 36 / 44 | 44 / 54 | 48 / 58 | brand, paper |
| 글 상세 h1 | 32 / 42 | 40 / 52 | 44 / 56 | sans, paper |
| 본문 p·li | 16 / 28 | 17 / 30 | 17 / 30 | sans, paper |
| 본문 h2 | 26 / 36 | 30 / 42 | 30 / 42 | sans, normal |
| 본문 h3 | 22 / 32 | 24 / 34 | 24 / 34 | sans, normal |
| 강조 인용문 | 34 / 46 | 44 / 60 | 48 / 65 | sans, normal |
| 날짜·설명·캡션 | 14 / 22 | 14 / 22 | 14 / 22 | sans, muted 또는 paper/72 |
| 태그 링크 | 16 / 24 | 16 / 24 | 16 / 24 | brand, muted |
| 내비게이션 | 18 / 26 | 20 / 28 | 20 / 28 | brand, paper |
| 모바일 메뉴 분류명 | 16 / 24 | 해당 없음 | 해당 없음 | brand, muted, normal |
| 모바일 메뉴 실제 링크 | 28 / 36 | 해당 없음 | 해당 없음 | brand, paper |

- 한글·영문 혼용 제목: `break-keep` + `[overflow-wrap:anywhere]`를 출발점으로 검증. URL·긴 영단어는 안전한 줄바꿈 허용
- body에 일괄 `word-break`를 적용하거나 긴 제목을 `line-clamp`로 숨기지 않음
- 큰 제목 정적 그라데이션 채움 제거. 등록된 그라데이션 토큰은 실험·기존 참조 때문에 무조건 삭제하지 않음
- 본문 링크: 읽을 수 있는 단색 글자·밑줄, hover에서 명도 상승. 문법 강조색 유지
- 크기 조정 범위: 홈 h1 모바일 48–52·중간 60–68·큰 화면 68–76, 카드 제목 24–28, 인용문 모바일 32–36·그 외 44–52. 작은 정보 대비 하향 금지
- 행간 조정: 기본값에서 ±4px, 본문은 글자 크기의 최소 1.6배 유지. 제목·인용문의 글자 겹침 불허

### 3.3 간격·표면 기본값

| 범위 | 기본안 |
| --- | --- |
| 공통 좌우 여백 | 최소 24px, 홈·헤더·푸터 내부 max 1320px 공유 |
| 헤더 | 상단 20/24px, nav 높이 56/72px, 투명 배경, 사각 프레임·blur 제거 |
| 홈 히어로 | 상단 40/56px, 하단 32/48px, 수동 왼쪽 offset·230px min-height·내부 pt-16 제거 |
| 홈 붓 | 모바일 폭 144px, md 240px, lg 320px, 4:1 유지, opacity .40; .32–.46 내 조정 |
| 히어로 내부 | 제목→설명 8px. 모바일은 설명 아래 붓을 정상 흐름에 배치, 간격 16px. md 이상은 텍스트와 붓을 나란히 배치, 최소 간격 48px |
| 목록 안내 | 글 수와 같은 행, 아래 여백 24/32px, 본문보다 작은 위계 |
| 목록 | 상단 24/32px, 하단 48/64px, 열 간격 24/32px, 행 간격 48/64px |
| 카드 이미지 | 16:9, radius 2px, paper/12 경계 최대 1개, 그림자·부상·광택 overlay 제거 |
| 카드 텍스트 | 이미지→제목 20px, 날짜 12px, 설명 8px, 태그 12px |
| 소개 | max 1080px, 상단 64/96px, 하단 64/96px. lg 이전 1열 gap 40px; lg부터 176px + minmax(0,540px), gap 64px |
| 인용문 | 최대폭 832px, 상하 여백 64/96px, 텍스트 4줄 이내 목표(390px 한국어 기준) |
| 글 상세 대표 이미지 | 원본·표시 16:9 통일, radius 2px, 강한 그림자 제거 |
| 푸터 | 상단 외부 여백 64/96px, 내부 상단 40/48px, 하단 32/40px. 최소 높이 강제 제거 |
| 푸터 경계 | 내용 폭 안의 paper/12 1px 선. 화면보다 넓은 붓 띠 제거 |

- 기존 카드 이미지 16:9, 모서리·태그·제목 변경으로 먼저 완성. masonry·임의 고정 카드 높이 추가 제외
- 숫자는 고정된 UI 비례의 기본값. 실패 시 한 번에 관련 값만 조정하고 동일 화면으로 비교
- 간격 조정 범위: 모바일 기본값에서 ±8px, 중간·큰 화면 ±16px. 좌우 안전 여백 24px, 장식과 글자 사이 24px, 메뉴 버튼 44px 최소값은 유지
- 배경 질감은 카드 안쪽이나 글자 뒤에 새로 덧붙이지 않음

## 4. 파일 책임과 변경 범위

| 범위 | 기존 파일 | 필요한 신규 파일 |
| --- | --- | --- |
| 디자인·폰트 | `DESIGN.md`, `tailwind.config.js`, `src/css/prettyCode.css`, `src/components/common/styles.ts` | 없음 |
| 소개 | `src/components/main-section/about-me.tsx`, `about-brush-layer.tsx`, `about-copy-motion.tsx` | 없음 |
| 내비게이션 | `src/components/nav/site-header.tsx`, `site-footer.tsx`, `header/header-nav-styles.ts`, `header/header-nav-link.tsx`, `header/popover-button.tsx`, `mobile-popover.tsx` | 없음 |
| 홈·카드 | `src/components/content-header/content-header.tsx`, `home-brush-mark.tsx`, `src/components/main-section/home-page-content.tsx`, `post-box.tsx`, `src/components/common/tag-link.tsx` | 없음 |
| 태그·상세 | `src/app/(ko)/(blog-layout)/tags/[tag]/page.tsx`, `src/app/(ko)/(blog-layout)/p/[title]/page.tsx`, `src/app/en/(blog-layout)/tags/[tag]/page.tsx`, `src/app/en/(blog-layout)/p/[title]/page.tsx` | 없음 |
| 인용·모션 | `src/components/main-section/highlight-quote.tsx`, `block-quote.tsx`, `src/constant/motion-preset.ts`의 실제 영향 범위 | 없음 |
| 댓글 | `src/components/main-section/giscus-comment.tsx`, `messages/ko.json`, `messages/en.json`, `vercel.json` | `public/styles/giscus-mineral.css` |
| 이미지 | header·openGraph 5개 키, `src/scripts/output/header/base64.json` 등 실제 생성 영향 | `tmp/gouache-thumbnails/*-source.png` 로컬 원본 |

표에서 디렉터리를 생략한 파일은 같은 행의 첫 파일과 같은 디렉터리 기준. 작업 전 `rg --files`로 확인. 공통 컴포넌트 추가는 중복되는 실제 로직이 생길 때만 허용하며 범용 디자인 시스템 신설 제외.

## 5. 단계별 구현

### P0. 기준 확보와 DESIGN.md 전환

1. Git 상태·현재 branch·SHA 기록. 기존 변경 보존. 별도 worktree 사용 시 이 문서 디렉터리도 복사
2. `package.json`, `next.config.mjs`, 현재 디자인 문서 확인. 기본 환경 Node 24·pnpm 사용
3. 검증 문서에 지정한 홈·소개·회고·기술 글의 변경 전 핵심 캡처 확보. 이전 감사 파일이 없어도 작업 가능
4. 진행 기록에 D01–D12, P0–P8 체크리스트 작성. 상태는 대기/진행/통과/실패/외부 확인 필요
5. `DESIGN.md`를 아래 계약으로 변경하고 이후 코드와 일치 유지

| 기존 문서 | 갱신 내용 |
| --- | --- |
| 헤더·푸터 붓 프레임 | 헤더 프레임 제거, 푸터 얇은 구분선 |
| 광범위한 장식 붓·인터랙션 획 | 홈 주요 획과 이미지의 붓질 중심, 기능적 밑줄 단순화 |
| 주요 제목·링크 그라데이션 | 운영 제목·본문 링크 단색, 이미지 Blue Steel 유지 |
| 홈 90px·목록 64px·인용 90px | §3 크기·행간표 |
| 본문 모바일 15px | 16px/28px, p·li 크기 일치 |
| 이미지 rounded-lg·그림자·hover 부상 | 2px 모서리·얇은 경계·명도 hover |
| pill 태그 | 작은 텍스트 링크, 동일한 탐색 동작 |
| 상세 대표 이미지 가변 crop | 표시 16:9 통일, OG는 별도 1200×630 |
| 외부 댓글 기준 부재 | 별도 CSS URL로 iframe 테마 지정, 시스템 UI 서체 허용, 중성 UI 색 |

완료: 기본 화면·체크리스트·변경된 디자인 기준 확보. 기존 `DESIGN.md` 수치 때문에 이후 작업에서 다시 승인을 요청할 이유 없음. 계획 수립 시 기록과 앞으로의 구현 기록을 구분하고, P0 완료 전 나머지 단계를 통과로 표시하지 않음.

### P1. 서체 역할과 작은 정보 대비

1. `fontFamily.mono`를 `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace`로 변경
2. 실제 코드가 아닌 운영 `font-mono` 사용처를 분류. 브랜드·영문 태그는 `font-brand`, 한국어 포함 날짜·프로필은 `font-sans`
3. 최소 확인 파일: `about-me.tsx`, `post-box.tsx`, `content-header.tsx`, `tag-link.tsx`. 일괄 문자열 치환 금지
4. `prettyCode.css`의 블록·인라인 코드가 같은 실제 고정폭 서체를 사용하도록 확인. pre의 가로 스크롤 유지
5. 작은 정보의 `/42`를 `text-google-muted` 등 §3 색으로 교체. opacity를 부모·자식에 중첩하지 않음
6. `common/styles.ts`의 운영 hover·본문 링크가 단색·밑줄 계약을 따르도록 사용처 확인 후 수정

완료: 기술 글 인라인·블록 코드의 computed font 확인, 메뉴 태그 개수·푸터 문구 4.5:1 이상, 기존 브랜드 외형 유지.

### P2. 소개 반응형과 읽기 영역

1. `md:pl-[386px]`, `md:grid-cols-[238px_minmax(0,540px)]`, `md:gap-[96px]`, 큰 고정 상단 여백 제거
2. §3 소개 그리드 적용. 768px·1023px에서는 1열, 1024px부터 2열. 모든 텍스트 열에 `min-w-0`
3. `AboutCopyLine`의 `whitespace-nowrap` 제거. 문장 문자열과 논리적 p 구분은 보존, 좁은 화면 내 추가 줄바꿈 허용
4. `AboutHighlightedText`의 붓 마스크·절대 밑줄 모션은 일반 `underline`·충분한 underline-offset으로 교체. inline-block 때문에 한 문장 조각이 통째로 넘치지 않도록 inline 사용
5. 밑줄 진입 전용 timing·isDesktop 상태 등 사용이 끝난 로직 제거. `AboutCopyMotion`은 호출 인터페이스를 유지한 단순 렌더로 축소 가능
6. About 라벨의 밝은 4px 막대와 glow 제거
7. `AboutBrushLayer`는 fixed 전체 화면 레이어 해제. 소개 max-width 컨테이너 바깥 왼쪽에 absolute 배치, 폭 최대 120px·원본 비율 유지·opacity .18, 1280px 미만 숨김
8. 장식 오른쪽 끝과 텍스트 컨테이너 왼쪽 사이 최소 24px. 외곽 장식 일부 crop은 허용하되 텍스트 crop은 불허
9. 불필요해진 소개 min-height 제거, 내용량에 맞는 수직 길이 확보

완료: V01·V02·V03 통과. 320px 영어·768px 한국어 필수 재현 비교. `scrollWidth` 외에 글자의 실제 Range 확인.

### P3. 헤더·푸터·모바일 메뉴

1. HeaderFrame import·렌더 제거. 참조가 0이면 컴포넌트 삭제 가능; 원본 SVG 등 자산 대량 삭제 제외
2. 헤더 max-width·좌우 padding을 홈과 정렬. nav 배경·blur 제거, 로고 원본과 링크 유지
3. 활성·hover 붓 마스크를 1px 일반 밑줄로 교체. 활성 `aria-current` 유지, focus-visible 별도 명확한 outline
4. 모든 `headerNav*ClassName`의 import·export 사용처 추적 후 정리. locale 링크의 활성·hover 동작도 확인
5. 푸터 FooterBrush 제거. §3 간격·경계·작은 서체 적용. 로고 글자 24/30px, 소개 문구 16/28px, 소셜 링크 16/24px부터 시작
6. 모바일 메뉴 Menu·Tag 분류 라벨 16px, 링크 28px. 검정 단색·좌우 여백·얇은 선으로 정리
7. 열기·닫기 버튼 44×44px 유지. Escape, 선택 후 닫힘, 스크롤 잠금 유지. 닫을 때 opener focus 복귀, 열린 동안 배경으로 Tab 이동하지 않도록 확인·필요한 최소 수정
8. 별도 `/popover`, `/en/popover`도 운영 route이므로 크기·대비 계약을 같이 반영. 메뉴 전체 리팩터링은 필수 아님

완료: 헤더·푸터의 반복 획 부재, 모바일 메뉴 키보드·터치 동작 유지, V04·V08 통과.

### P4. 홈·태그·카드

1. ContentHeader의 세 경우를 명시적으로 확인: 홈 `main + brandBrush`, 태그 `main`, 글 상세 `!main`
2. 홈에서만 큰 브랜드 값 사용. 태그는 §3의 별도 h1 크기. 상세까지 홈용 여백이 번지지 않도록 분기 유지
3. 홈 제목의 `md:ml-[170px]`, `lg:ml-[228px]`, 내부 pt-16·min-height 제거
4. 주요 획은 제목 뒤 absolute 위치에서 정상 레이아웃의 별도 요소로 이동. 모바일 아래·중간 화면 이상 옆, 원본 4:1 보존
5. HomePageContent의 목록 라벨·글 수를 작은 한 행으로 정리. 그리드 1/2/3열 유지
6. 한국어·영어 태그 페이지의 중복 큰 제목을 정리. 태그 h1 유지, Tagged Articles h2는 작은 라벨. 문구를 삭제해 빈 접근성 구조를 만들지 않음
7. PostBox 이미지의 shadow·translate·광택 overlay 제거, 2px 모서리·paper/12 경계 적용
8. 카드 제목은 h3 + Link 구조로 변경. 제목 전체를 읽을 수 있는 자연 높이 유지. 본문 prose의 h3 규칙이 홈 카드에 적용되지 않도록 범위 확인
9. 날짜·설명·태그에 §3 크기·간격 적용
10. 홈 태그도 `/tags/<encoded tag>` 또는 `/en/tags/<encoded tag>` 링크로 통일. 공통 Tag를 사용하거나 동일한 계약 적용. 이미지·제목 Link와 태그 Link를 중첩하지 않음
11. `Tag`의 `ink` variant 및 다른 사용처 확인 후 필요한 API만 유지. 기존 실험 route까지 무조건 개편하지 않음

완료: V05·V06·V07 통과. 390×844 첫 카드 제목 전체 하단 y≤760, 첫 이미지 상단 y≤460. 제목 h1과 그리드 왼쪽 차이 ≤2px. 키보드로 태그 탐색 가능.

### P5. 상세 본문·인용문·모션

1. 한국어·영어 `p/[title]/page.tsx`의 긴 prose 클래스에서 p·li·h2·h3 규칙을 함께 변경. 날짜·코드·캡션에 본문 크기가 전파되지 않도록 확인
2. 상세 제목·대표 이미지 프레임은 §3 규칙 적용. 태그→제목→이미지→메타→설명→본문 순서 유지
3. 설명과 본문 진입 사이 중복 공백 점검. 본문 wrapper pt-12/md:pt-16을 출발점으로 하되 첫 h2 margin과 합쳐 빈 구역이 과도하지 않게 조정
4. HighlightQuote를 34/44/48px, 행간 약 1.35, 최대폭 832px, my-16/md:my-24로 변경
5. 기존 따옴표·sr-only 중복 방지 구조와 attribution 보존. 작은 폭에서 따옴표가 화면 밖으로 잘리면 음수 margin 축소 또는 제거
6. BlockQuote도 본문 16/28·17/30에 맞추고 별도 카드 같은 밝은 면·두꺼운 선은 최소화
7. 인용문 word reveal과 변경한 장식 모션에 reduced-motion 적용. motion을 끈 상태에서 텍스트·이미지 opacity=1, clip-path 완전 노출
8. 타이포그래피 크기 전환·상시 반복 모션 추가 제외. 일반 hover는 0.2초 명도 변화

완료: V09·V10 통과, 실제 기술 글 h2/h3 구분, 한국어·영어 인용문 완전 노출, 모바일 코드 가로 스크롤 보존.

### P6. 댓글 테마와 production 산출물 검증

1. Giscus는 외부 origin의 iframe. 부모 Tailwind로 내부 색을 바꾸려는 구현 제외
2. `public/styles/giscus-mineral.css` 신규 작성. 공식 dark 테마의 변수 계약을 확인하고 필요한 기반을 로컬 파일에 포함; 외부 CSS `@import` 의존 제외. 복사한 MIT 고지 유지
3. 기본 foreground #E8E8E8, muted #909090, canvas #070707/#111111, border #2A2A2A, accent #E8E8E8
4. 로그인 primary 버튼은 #252525 배경 + #E8E8E8 글자, hover #333333. 기본·hover·selected의 초록색 제거, 로그인 라벨·기능은 유지
5. syntax·오류/성공 상태·사용자 avatar 등 의미가 있는 외부 콘텐츠는 일괄 무채색 필터를 적용하지 않음. 댓글 UI의 시스템 sans 서체 허용
6. 테마 URL은 effect 안에서 현재 origin을 기준으로 `/styles/giscus-mineral.css`의 절대 URL 구성. production 도메인을 preview·localhost에 하드코딩하지 않음
7. `vercel.json`의 기존 build/dev/deploymentEnabled 설정 보존. 해당 CSS 경로에만 `Access-Control-Allow-Origin: https://giscus.app` 응답 헤더 추가
8. GiscusComment에 locale 전달, `data-lang`을 ko/en으로 연결. repo·repo-id·category·mapping·strict·기존 댓글 ID 관계 보존
9. 댓글 구획에 `댓글`/`Comments` 작은 제목, 위쪽 여백 48/64px와 얇은 선. iframe이 숨겨진 개발 모드에서 댓글을 검증했다고 보고하지 않음
10. production 전용 script 주입 조건 보존. 빌드 산출물 정적 서버에서 실제 iframe과 로컬 CSS 조합 검증. 상세 절차는 verification.md V11

완료: CSS 파일 export 포함, CORS 헤더 설정, 실제 iframe에 새 변수 적용 증거, ko/en 라벨 확인. 원격 배포는 수행하지 않으며 원격 CDN 응답·CORS는 향후 release 확인 항목으로 명시.

근거: [Giscus custom theme](https://github.com/giscus/giscus/blob/main/ADVANCED-USAGE.md#data-theme), [테마 작성 지침](https://github.com/giscus/giscus/blob/main/CONTRIBUTING.md#creating-new-themes), [dark 변수](https://github.com/giscus/giscus/blob/main/styles/themes/dark.css). 일반 HTML은 Tailwind 규칙 유지; 이 CSS는 외부 iframe이 직접 읽는 전용 테마 파일.

### P7. 기술 이미지 5개 교체

1. `gouache-thumbnail`, `imagegen` 스킬 적용. 대상 글 전체·ko/en 공유 thumbnail 키 확인
2. asset-prompts.md의 공통 지시 + 이미지별 장면 지시로 개별 생성. 새 회화의 생성이며 기존 UI 구도를 보존하는 필터 편집이 아님
3. 원본과 작은 카드 크기에서 확인. 직접 UI·로고·입체 렌더 인상·글자·얼굴·금지 팔레트가 있으면 해당 결함을 수정해 재생성
4. 적합한 원본을 `tmp/gouache-thumbnails/<key>-source.png`로 보존 후 기존 변환 스크립트 실행
5. 기존 header WebP·OG PNG를 같은 키로 교체. 원본 실제 해상도 기록; 확대 산출물을 native 4K 생성이라고 주장하지 않음
6. `pnpm generate`로 placeholder 갱신. 최종 `pnpm build`에도 generate가 포함되므로 마지막 이미지 이후 바로 최종 build할 때는 중복 실행 생략 가능
7. 홈·태그·상세에서 5개 모두 로딩·구도·밝기·질감 검수. `courage`·`essay`와 함께 나열해 시리즈 인상 확인

완료: V12 통과. 이미지 계획만 작성하거나 구이미지에 CSS grayscale만 적용한 상태는 미완료.

### P8. 통합 검증과 인계

1. `pnpm lint`, `pnpm build`, `git diff --check` 실행. 실패 원인을 수정한 뒤 관련 검사 재실행
2. verification.md의 필수 행렬·동작·시각 확인 완료. 최종 이미지와 폰트 로딩 후 캡처
3. 빌드와 디자인 문서의 운영 수치·컴포넌트 계약 일치 확인. 테스트·실험 토큰과 운영 기준 구분
4. D01–D12 해결 증거와 P0–P8 상태를 진행 기록에 작성. 실패 항목을 임의로 제외해 완료 처리하지 않음
5. 이미지 도구·외부 iframe이 막히면 독립 작업을 완료한 뒤 남은 조건과 재개 위치를 기록. 실제 플랫폼의 goal 상태 규칙 준수
6. 최종 답변: 바뀐 화면, 해결한 결함, 검사 결과, 주요 전후 캡처, 외부 배포 검증 범위

## 6. 실행 중 판단 기준

- 문서와 현재 코드가 다름: 현재 구현을 기준으로 대상 위치만 갱신, 사용자 목표와 계약 유지
- 기존 사용자 변경과 겹침: 변경 의도를 보존하는 최소 수정. 관련 없는 파일 reset·revert 제외
- 미감 조정: 간격·비율부터 조정, 새로운 장식·색·효과로 해결하지 않음
- 검증 실패: 실패한 화면·속성·원인을 먼저 기록, 통과 기준을 낮추는 수정 제외
- 이미지 도구 없음: 코드·검증 진행, 이미지 단계 미완료 보고. fallback API 실행은 별도 명시적 승인 없으면 실행하지 않음
- Giscus 네트워크 실패: CSS 정적 검증과 iframe 통합 검증 구분. mock만 통과한 상태를 실제 댓글 검증으로 표기하지 않음
- 문서 누락: Git 제외 감사·캡처의 부재는 blocker 아님. 이 문서의 원인과 P0 절차로 재현

## 7. 완료 기록 형식

`progress-log` 표준 구조 안에 아래 두 표 포함. 체크 결과는 실행 후에만 작성.

| 단계 | 상태 | 변경 파일 | 검증 증거 | 남은 일 |
| --- | --- | --- | --- | --- |
| P0–P8 각각 | 대기/진행/통과/실패/외부 확인 필요 | 경로 | 명령·캡처·실측값 | 구체적 한 가지 다음 행동 |

| 결함 | 해결 방법 | 확인 화면·측정 | 상태 |
| --- | --- | --- | --- |
| D01–D12 각각 | 최종 변경 | URL·뷰포트·증거 경로 | 해결/미해결 |

외부 배포 확인은 local goal의 완료와 분리해 기록. 로컬 필수 코드·이미지·실제 iframe 통합 검증이 남아 있으면 완료가 아님.
