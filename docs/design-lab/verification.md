# 디자인 랩 통합 검증

2026-10-31 · 개발 서버 `http://localhost:3210` · Ego-browser TaskSpace 9.

## 실행 환경

- Node.js `25.6.1`, pnpm `10.12.1`
- 프로젝트 권장 Node.js `24.x`와 다른 실제 환경. Node 24 검증 완료로 해석하지 않음
- 운영 적용과 배포 없이 개발 전용 시안 검증

## 콘텐츠 대조

| 검사 | 실제 결과 |
| --- | --- |
| 공개 글 7편 제목·설명·날짜 | 각 MDX frontmatter와 일치 |
| 공개 여부·대표 이미지 | 7편 모두 `published: true`, 로컬 이미지 존재 |
| 「겁쟁이의 용기」 발췌 4문단 | MDX 원문에 동일한 문자열 존재 |
| 강조 인용문 | 원문 HighlightQuote와 일치 |
| 시안 경로 | 8개, slug 중복 없음 |

기계 대조 근거: `tmp/design-lab/content-provenance.json`. 별도 인사말이나 새로운 개인 경험을 원문 발췌에 추가하지 않음.

## 반응형·읽기

- 8개 시안 × 홈·읽기 × 320·390·768·1024·1440px = 80개 조합
- 각 조합의 실제 `innerWidth`, 스크롤 영역의 clientWidth·scrollWidth, 제목·문단·링크·버튼 경계 측정
- 가로 스크롤 넘침 0건, 텍스트 요소의 좌우 화면 이탈 0건
- 작은 조작 영역 1종 발견: 01의 `기록` 버튼 폭 23px. 매니저가 최소 44px로 수정
- 최종 코드로 80개 조합 재확인: 가로 넘침·텍스트 이탈·44px 미만 조작 영역 모두 0건
- 갤러리도 동일한 5개 폭에서 카드 8개 표시, 가로 넘침 0건
- 근거: `tmp/design-lab/responsive-final.json`, `tmp/design-lab/gallery-final.json`. 이전 발견은 `responsive-current.json`에 보존

## 움직임 줄이기

- 실제 CDP 미디어 에뮬레이션 `prefers-reduced-motion: reduce`
- 8개 시안 각각의 다시 보기 버튼 실제 클릭
- 시스템 모션 줄임 표시, 모션 버튼 `aria-pressed=false`
- 재생 직후 실행 중 Web Animation 0개, 제목 표시, 스크롤 시작점 0
- 모든 시안에서 상속된 운영 헤더·푸터 시각 격리 유지
- 근거: `tmp/design-lab/reduced-motion.json`

위 결과는 모션 감소 설정의 검사. 정상 모션과 재생 중 정지는 [독립 모션 검토](motion-review.md)에서 별도 확인.

## 키보드·복귀·펼침

- 갤러리 최초 실제 Tab: 실험 화면 안의 로고에 focus, `:focus-visible=true`, solid 2px
- 실제 `현재 블로그` 링크로 복귀: Hindsight 제목 표시, 운영 헤더·푸터 visible·inert false, body 스크롤 잠금 해제, 남은 inert 요소 0개
- 08, 320px에서 실제 Space로 펼침: 「겁쟁이의 용기」 제목·원문 첫 문단 표시, 문단 폭 240px·글자 17px
- 펼침 버튼의 실제 키보드 focus solid 2px, 가로 스크롤 폭 320px
- 실제 이어 읽기 클릭: 본문 발췌 화면, scrollTop 0
- 근거: `tmp/design-lab/focus-and-cleanup.json`, `tmp/design-lab/negative-space-expanded.json`

## 비교 화면

- 갤러리의 실제 select·버튼으로 02 / 08 선택
- 읽기·모바일 폭·모션 끔·재생을 순서대로 조작
- 두 iframe 모두 실제 390px, 「겁쟁이의 용기」 제목과 각각의 읽기 구성 표시
- 두 프레임의 스크롤 폭 각각 390px, 원점 `http://localhost:3210` 일치
- 상위 320px에서는 프레임 각각 270px로 축소, 상위·프레임 모두 가로 넘침 없음
- 조작 표시 `최대 390px`, 좁은 화면에서는 컨테이너에 맞춘다는 안내
- 근거: `tmp/design-lab/gallery-comparison.json`

## 시각 산출물

- 시안별 실제 1440×1000px 홈, 390×844px 홈, 1440×1000px 읽기 캡처
- 완성 상태 비교를 위해 정적 캡처는 모션 끔 사용. 실제 작동 시안은 기본 모션 켬
- 개발 도구 배지만 캡처에서 숨김. 실제 콘텐츠·배치의 캡처 후 수정 없음
- 갤러리 이미지 8개: 960×667 WebP, 합계 약 196KB
- 홈 모음: `public/imgs/design-lab/overview.webp`
- 읽기 모음: `public/imgs/design-lab/reading-overview.webp`
- 개별 원본: `tmp/design-lab/{slug}-desktop.png`, `{slug}-mobile.png`, `{slug}-reading-desktop.png`

## 발견과 조치

| 실제 발견 | 조치 |
| --- | --- |
| 기존 헤더·푸터가 새 시안 위에 표시 | 부모 stacking context를 고려한 실험 경로의 시각 격리 |
| 경로 이동·hydration 뒤 격리 속성 소실 | CSS 조건부 표시, 참조 수 기반 정리, 제한된 속성 감시와 복구 |
| 일부 모션이 이미지 도착 전에 종료 가능 | 실제 onLoad 이후 붓 드러남 시작 |
| 모션 끔 전환 뒤 기존 easing 잔존 | 개별 장식 노드의 모션 모드 키 변경, 진행 중 애니메이션 정지 |
| 모션 정지 과정에서 선택 상태 초기화 | 화면 전체 재생성 제거, 글·층위·필터·펼침 선택 보존 |
| 04 획이 안료보다 각진 도형처럼 보임 | 전용 마른 붓 래스터로 교체 |
| 일부 모바일 화면의 소개·선택 결과가 멀리 떨어짐 | 소개 압축, 02 선택 항목 바로 아래에 미리보기 배치 |
| 06 모바일 표지가 최근 글을 너무 늦게 제시 | 첫 화면 y=437 부근에 실제 최근 글 바로가기 추가 |
| 08 여백 확장의 내용 변화가 없음 | 실제 글의 첫 문단·제목·이어 읽기를 펼치는 동작으로 변경 |

## 독립 검토와 최종 확인

제작자 직접 검수: [아트 디렉터](critique.md), [공간 디자이너](spatial-design.md), [실험 인터랙션 디자이너](experiential-design.md).

별도 제작자가 아닌 [독립 브랜드 검토](brand-review.md), [독립 모션·키보드 검토](motion-review.md) 수행.

- 브랜드 권고: 06의 고유 표식 + 02의 글 색인을 우선 발전. 03의 저자 곁글, 07의 서신 경험은 독립적인 장점
- 남는 판단: 05의 익숙한 편집물 문법, 08의 기하적인 재료감. 모든 시안을 동일한 완성도의 운영안으로 권하지 않음
- 실제 차가운 PNG 응답 보류: 제목·화면 표시 유지 → 실제 이미지 응답 해제 → 다운로드 뒤 붓 드러남. 대체 이미지 사용 없음
- 진행 중 정지: 02·04·05·06·07·08의 기존 선택·링크·열린 내용 유지. 실제 애니메이션 또는 SVG clip·transform 최종 상태 확인

| 최종 검사 | 실제 결과 |
| --- | --- |
| `pnpm lint` | EXIT 0 |
| `pnpm build` | EXIT 0, TypeScript·정적 생성 통과 |
| `git diff --check` | EXIT 0 |
| 정적 운영 산출물 | HTML 36개, `out/test` 없음 |
| 시작 시 추적 파일 256개 | SHA-256 모두 동일 |
| 시작 시 기존 미추적 파일 28개 | SHA-256 모두 동일 |
| 최종 반응형 80개 조합 | 가로 넘침·텍스트 이탈·작은 조작 영역 0건 |
| 갤러리 5개 폭 | 카드 8개, 가로 넘침 0건 |

보존 근거: `tmp/design-lab/preservation-final.json`. 코드는 신규 디자인 랩·개발 전용 라우트·검토 문서와 미리보기 자산에 추가. 기존 작업 수정, 커밋·push·배포 미실행.

검수는 이번 개발용 시안의 주요 동작과 화면 조건 기준. 독자 대상 기억 효과 실험, 모든 브라우저·보조기기 조합의 인증, 인터넷 전체의 유일성 입증과 구별.
