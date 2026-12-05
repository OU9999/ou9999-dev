# 첫 디자인 개선 B 결과

2026-09-05 · `feat/design-refinement` · 로컬 구현 완료, 미커밋·미배포 상태.

2026-09-06 후속 구현: [붓질 재통합 C 결과](./brush-integration-results.md). 아래 내용은 첫 개선 B의 기록.

## 비교 열기

- [A/B 대시보드](http://127.0.0.1:3102/?pair=ab)
- [변경 전 A](http://127.0.0.1:3100) — `fe61a53bbc6670ba6377d2367f31bbc995f4f30f` 고정
- [개선 결과 B](http://127.0.0.1:3101) — C 구현 전에 동결한 첫 개선 export
- [재실행·설정 안내](./ab-comparison.md) — `pnpm design:ab:start`

A/B의 한국어·영어, 모든 공개 글, 홈·소개·대표 태그 지원. 양쪽 실제 viewport는 390×844 / 768×1024 / 1440×1000으로 일치하며 패널 크기에 맞게 표시만 축소. 스크롤 동기화는 같은 문서 y 좌표를 전달하므로 높이가 달라진 문단까지 자동 대응시키지는 않음.

## 달라진 부분

| 영역 | 변경 전 | 개선 결과 |
| --- | --- | --- |
| 헤더·푸터 | 네 면 붓 프레임, 큰 푸터 붓 띠 | 투명 헤더, 원본 로고, 얇은 푸터 경계 |
| 붓질 | 헤더·밑줄·푸터의 동일 이미지 반복 | 작은 홈 획과 구아슈 이미지 중심 |
| 모바일 홈 | 첫 이미지 top 622px | 363px, 첫 카드 제목 bottom 약 608px |
| 홈 정렬 | 히어로와 카드의 왼쪽 축 불일치 | x 차이 0px |
| 목록 제목 | 큰 제목과 경쟁 | 18/22px 보조 라벨 |
| About | 768px에서 본문이 화면 밖으로 밀림 | ko/en 320–1440px 문장 전체 노출 |
| About 반응형 | 중간 폭의 고정 padding·좁은 열 | 1024px 미만 1열, 이상 2열 |
| 카드 | 둥근 프레임·그림자·hover 이동 | 2px 모서리·얇은 경계·위치 고정 |
| 카드 링크 | 정적 태그 표기 | 실제 locale별 태그 링크, hover/focus 밑줄 |
| 인용문 | 모바일 58px / 큰 화면 90px | 34px / 48px, 최대폭 832px |
| 코드 | mono 토큰이 Cormorant | 실제 고정폭 서체, p·li 크기 일치 |
| 메뉴 | 큰 라벨·낮은 개수 대비 | 16px 라벨, 개수 대비 6.31:1 |
| 댓글 | 청회색 표면·초록 로그인 | 흑연색 표면·중성 버튼, ko/en 언어 연결 |
| 기술 이미지 | 신분증·서버·UI 등 직접 묘사 | 선택·전달·흐름·드러남·접힘의 구아슈 이미지 5개 |

카드 제목·태그의 상시 밑줄은 최종 육안 검수에서 제거. hover와 키보드 focus에서만 밑줄·outline 노출, 본문 링크는 상시 밑줄 유지. hover 전후 카드 제목의 위치·크기 동일 확인.

## 구현 분담

| 담당 | 모델 | 범위 |
| --- | --- | --- |
| navigation_about | gpt-5.6-luna / max | 헤더·푸터·메뉴·About 및 경계 폭 검증 |
| editorial_content | gpt-5.6-luna / max | 홈·카드·태그·본문·인용문·코드·모션 |
| ab_environment | gpt-5.6-luna / max | 고정 A, 현재 B, 비교 대시보드·서버·smoke |
| 주 에이전트 | 현재 세션 | DESIGN 계약·댓글·이미지 생성·통합 수정·최종 검증 |

## 검증 결과

| 항목 | 결과 |
| --- | --- |
| `pnpm lint` | 통과, 최종 실행 오류·경고 없음 |
| `pnpm build` | 통과, TypeScript·정적 export·실험 페이지 제거 포함 |
| `git diff --check` | 통과 |
| `pnpm design:ab:prepare` | 통과, 고정 A 재생성 |
| `pnpm design:ab:smoke` | 기본 3100–3102 포트 통과 |
| A/B 서버 | route·CSS MIME·CORS·bridge·traversal·404·HEAD 검증 |
| A/B 브라우저 | 실제 iframe 크기 3종·locale·경로·내부 링크·스크롤 동기화 검증 |
| About | ko/en 320·390·767·768·1023·1024·1279·1280·1440px의 다섯 문단 Range 모두 좌우 24px 안 |
| 메뉴 | ko/en Escape·양방향 Tab 순환·focus 복귀·스크롤 잠금·44×44px 버튼 통과 |
| 홈·태그·상세 | 대표 폭에서 문서 가로 넘침 없음, 중첩 anchor 없음 |
| 코드·본문 | 인라인/블록 monospace, p·li 16/28→17/30, h2와 h3 위계 구분 |
| 모션 | reduced-motion에서 인용문·헤더·이미지 숨김 없음 |
| 이미지 | 5개 상세 390/1440px 정상 로딩·제목 전체 노출, WebP 3840×2160·OG 1200×630 |
| 메타데이터 | 36개 HTML 경로, canonical·hreflang·OG 경로 유지 |
| 콘텐츠 | 한국어 7개·영어 7개 공개 글, 본문·frontmatter·slug 변경 없음 |
| 기존 이미지 | courage·essay header/OG 바이트 동일 |
| placeholder | 교체한 5개 키만 기존 생성기로 갱신 |

실제 실행 Node는 v25.6.1, pnpm은 10.12.1. 프로젝트 권장 Node 24와 다른 engine 경고가 있었으며 Node 24 검증 완료로 표기하지 않음. A/B 기준 작업 트리가 루트 타입 검사에 섞이는 문제는 `tsconfig`의 tmp 제외로 해결. lint에서도 로컬 임시 산출물 제외.

## 댓글 검증의 범위

앱은 현재 origin의 `/styles/giscus-mineral.css` 절대 URL을 사용. Vercel 설정에는 이 CSS에 대한 `Access-Control-Allow-Origin: https://giscus.app` 추가. 저장소·카테고리·pathname 매핑 유지. [Giscus custom theme 계약](https://github.com/giscus/giscus/blob/main/ADVANCED-USAGE.md)

브라우저의 loopback 정책으로 외부 iframe에서 로컬 CSS가 차단되어, 실제 Giscus iframe에 CSS만 HTTPS 테스트 URL로 전달하는 Playwright route 응답을 사용. 댓글 DOM·내용·로그인 UI는 실제 Giscus. 이 요청 대체는 테스트 세션에만 존재하며 앱·A/B 서버에는 포함하지 않음. [Chrome Local Network Access](https://developer.chrome.com/blog/local-network-access)

- ko/en, 390/1440px 실제 iframe: canvas `#070707`, 텍스트 `#E8E8E8`, 로그인 버튼 `#252525`, placeholder `#909090`
- 실제 hover 안정화 후 버튼 `#333333`
- selected `#333333`, disabled `#171717` 변수 확인
- 한국어 `GitHub으로 로그인`, 영어 `Sign in with GitHub` 표시
- 댓글 작성·반응·로그인 제출 없음
- 원격 CSS/CDN·배포 결과 미검증. 향후 release 검증 범위

## 캡처

- [A/B 모바일 홈](../../.playwright-cli/design-ab-final-home.png)
- [A/B 태블릿 About](../../.playwright-cli/design-ab-final-about-768.png)
- [최종 모바일 홈](../../.playwright-cli/design-final-home-390.png)
- [최종 데스크톱 첫 화면](../../.playwright-cli/design-final-home-1440-top.png)
- [최종 전체 목록·이미지 5개](../../.playwright-cli/design-final-home-1440-full.png)
- [모바일 인용문](../../.playwright-cli/design-refinement-content/b-quote-390.png)
- [데스크톱 코드](../../.playwright-cli/design-refinement-content/b-code-1440.png)
- [한국어 댓글](../../.playwright-cli/design-comments-ko-390-final.png)
- [영어 댓글](../../.playwright-cli/design-comments-en-390-final.png)

캡처와 원본 생성 이미지는 gitignore 대상 로컬 증거. 재실행 코드는 추적 대상 `src/scripts/design-ab/`에 보관. 전체 페이지 캡처의 고정 배경 범위는 실제 스크롤 중 viewport 렌더링과 다를 수 있음.

이미지별 원본·생성 프롬프트·산출물은 [이미지 실행 기록](./asset-prompts.md#6-2026-09-05-실행-결과). 생성 원본은 1672×941이며 변환 스크립트에서 표시용 4K로 확대. 원생 4K 생성으로 주장하지 않음.
