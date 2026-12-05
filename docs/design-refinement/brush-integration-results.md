# 붓질 재통합 C 결과

2026-09-06 · `feat/design-refinement` · 로컬 구현·통합 검증 완료. 미커밋·미배포 상태.

후속 헤더 피드백 반영: [실제 붓결의 헤더 프레임](./header-brush-frame.md). 현재 C는 전용 래스터 프레임을 포함하며, 아래 395px 등 초기 C 수치는 헤더 추가 전 기록.

후속 푸터·About 피드백: [프레임과 붓질 모션 복원](./footer-about-revival.md). 아래 정적 About·푸터 서명 획은 초기 C 기록이며 현행 기준은 `DESIGN.md` 참조.

## 비교

- [B/C 홈 비교](http://127.0.0.1:3102/?pair=bc&route=home&viewport=390)
- [C 단독 화면](http://127.0.0.1:3103/)
- [비교 환경 재실행](./ab-comparison.md)
- A: 원본 `fe61a53`, B: 첫 개선을 보존한 정적 스냅샷, C: 붓질 재통합 빌드

## 구현

| 영역 | B | C |
| --- | --- | --- |
| 홈 | 144/240/320px, opacity 0.40 | 272/440/520px, opacity 0.80, 설명의 자연 너비와 24px 간격으로 제목 가까이 연결 |
| 현재 메뉴 | 1px 밑줄 | 활성 메뉴 한 곳의 얇은 마른 붓 획, focus outline 유지 |
| About | 1280px 미만 장식 숨김 | 1024px 미만 가로 획, 이상 라벨 열 안 세로 획, normal flow |
| 푸터 | 텍스트와 얇은 구분선 | 브랜드 가까이에 짧은 마무리 획 추가 |
| 본문 | 차분한 읽기 영역 | 기존 구조 유지, 끝맺음은 푸터 획으로 담당 |

- 홈·About의 기존 PNG 원본과 비율 유지
- 작은 선택·전환·마무리 획은 각각 다른 native SVG 형태
- UI 중성 안료, 배경 워시와 구아슈 대표 이미지 유지
- 작은 획은 정적 표시, 홈만 기존 최초 드러남 사용
- SVG 경계 잘림 수정, 모든 도형의 실제 `getBBox()`가 viewBox 안에 위치
- 키보드 focus는 `focus-visible:outline-solid` 명시. 기존 `outline-none`의 style 변수가 focus에서도 남는 문제 수정
- 썸네일을 가린 상태에서도 제목·로고·획의 관계를 별도 시각 검수

## 구현 분담

| 담당 | 모델 | 범위 |
| --- | --- | --- |
| editorial_content | gpt-5.6-luna / max | 홈 히어로와 주 획 |
| navigation_about | gpt-5.6-luna / max | 내비게이션·About·푸터·작은 SVG |
| ab_environment | gpt-5.6-luna / max | A/B·B/C·A/C 비교와 B 보존 도구 |
| 주 에이전트 | 현재 세션 | DESIGN 계약·B 동결·시각 피드백·통합 검증 |

## 보존

- `tmp/design-ab/refinement-b/out`: C 수정 전 B export 499개 파일
- `tmp/design-ab/refinement-b/snapshot.json`: 생성 시점·HEAD·파일별 SHA-256
- `tmp/design-ab/refinement-b/source.patch`: 기존 추적 파일의 B 변경분
- `tmp/design-ab/refinement-b/untracked-source/`: B 당시 신규 파일
- B 스냅샷 덮어쓰기 금지, C 빌드는 root `out/`만 갱신

## 검증

| 항목 | 결과 |
| --- | --- |
| `pnpm lint` | 최종 통과 |
| `pnpm build` | 최종 통과, TypeScript·정적 export 포함 |
| `pnpm design:ab:smoke` | A/B/C 경로·bridge·CSS CORS·404·403·HEAD·pair 통과 |
| `git diff --check` | 통과 |
| 홈 | ko/en × 320·390·768·1440px: 넘침·글리프 겹침 없음, 제목과 카드 x 차이 0 |
| 390px 첫 카드 | 이미지 top 395px ≤460, 제목 bottom 640.375px ≤760 |
| About | ko/en × 320·390·767·768·1023·1024·1279·1280·1440px: 다섯 문단 Range가 좌우 24px 안, 획 비겹침 |
| 붓 노출 | 320px부터 표시, 1024px에서 가로→세로 전환, SVG 3종 viewBox 밖 잘림 없음 |
| reduced-motion | 홈 획 opacity 0.8·clip-path inset(0%), About·footer 정적 노출 |
| 키보드 focus | 활성 메뉴와 ko/en 헤더·메뉴 내부 로고에서 실제 `outline-style: solid`, `2px` 확인 |
| 모바일 메뉴 | ko/en Escape·클릭 닫기·양방향 Tab trap·focus 복귀·scroll lock, 12개 target 44px 이상 |
| 비교 viewport | B/C 실제 내부 크기 390×844·768×1024·1440×1000 일치 |
| 비교 전환 | A/B·A/C·B/C origin·라벨·단독 링크·스크롤 동기화, 공유 패널 loading 상태 유지 확인 |
| B 무결성 | 보존한 499개 파일 모두 SHA-256 일치, 추가 파일 없음 |
| B→C 메타데이터 | 36개 HTML 경로와 canonical·hreflang·OG 이미지 경로 동일 |
| B→C 이미지 | `imgs/`의 79개 파일 바이트 동일 |
| 런타임 | 최종 ko/en 홈·About 단독과 B/C 홈·About에서 pageerror 0 |
| 정체성 시각 검수 | 홈 390·1440px에서 썸네일을 가린 상태로 주 획·타입·로고 관계 확인 |

실제 검증 환경: Node v25.6.1 / pnpm 10.12.1. 프로젝트 권장 Node 24와 다른 engine 경고 발생. Node 24 검증 완료로 표기하지 않음.

댓글·배포 검증의 범위는 [B 결과의 기존 기록](./results.md#댓글-검증의-범위) 유지. 이번 C는 댓글·콘텐츠·대표 이미지·원격 배포 변경 없음.

## 캡처와 측정 기록

- [B/C 모바일 홈](../../.playwright-cli/brush-bc-home-390.png)
- [B/C 태블릿 About](../../.playwright-cli/brush-bc-about-768.png)
- [B/C 데스크톱 홈](../../.playwright-cli/brush-bc-home-1440.png)
- [C 모바일 홈](../../.playwright-cli/brush-c-final-home-390.png)
- [C 데스크톱 홈](../../.playwright-cli/brush-c-final-home-1440.png)
- [C 데스크톱 About](../../.playwright-cli/brush-c-final-about-1440.png)
- [C 푸터](../../.playwright-cli/brush-c-footer-390.png)
- [썸네일을 가린 정체성 검수](../../.playwright-cli/brush-c-home-no-thumbnails-1440.png)
- [26개 화면 조합 측정](../../.playwright-cli/brush-c-production-verification.txt)
- [SVG 경계·focus 측정](../../.playwright-cli/brush-c-final-review.txt)
- [로고 focus·비교 viewport 측정](../../.playwright-cli/brush-c-final-controls.txt)
- [최종 런타임 검사](../../.playwright-cli/brush-c-runtime-check.txt)
- 로컬 진행 기록 `.progress/260906/brush-integration.md`

캡처·스냅샷은 gitignore 대상 로컬 증거. 비교 실행 코드는 `src/scripts/design-ab/`에 보관.
