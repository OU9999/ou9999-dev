# 푸터 프레임과 About 붓질 모션 복원

2026-09-06 · 사용자 후속 요청: 푸터를 헤더의 실제 붓결 스타일로 연결하고 About의 기존 애니메이션과 붓질을 세련되게 복원.

## 설계와 역할

- 푸터: 헤더와 같은 4면 래스터 붓 프레임, 기존 구분선·서명 획 통합
- About 큰 화면: 별도 라벨 열에 원본 세로 붓 이미지, 본문과 충분한 간격
- About 작은 화면: 원본 비율의 가로 붓 이미지, 문장 앞 normal flow
- 주 획의 한 번 드러남과 4개 핵심 단어의 붓 밑줄, 본문은 처음부터 표시
- reduced-motion: 즉시 완성된 정적 표현
- A/B/C 비교 화면: 양쪽 페이지의 애니메이션 다시 보기
- 작업 전 C 보존: `tmp/design-ab/brush-c-before-footer-about/out`

| 담당 | 모델 | 범위 |
| --- | --- | --- |
| navigation_about | gpt-5.6-luna / max | 푸터·프레임 |
| editorial_content | gpt-5.6-luna / max | About 레이아웃·붓·밑줄 모션 |
| ab_environment | gpt-5.6-luna / max | 비교 화면 재생 버튼 |
| 주 에이전트 | 현재 세션 | 아트 디렉션·새 자산·DESIGN·통합 검수 |

## 자산

- 헤더·푸터 프레임: [기존 생성 기록](header-brush-frame.md)의 모바일·데스크톱 WebP 공유
- About 주 획: 기존 `public/imgs/about/about-brush-left.png`, `public/imgs/header/home-brush-hard-chalk-steel-v1.png`
- 전용 밑줄: `public/imgs/about/about-brush-underline-v1.webp`
- 생성 도구: 내장 `image_gen`, CLI/API fallback 없음
- 원본: `/Users/ou9999/.codex/generated_images/01a0715e-3550-79b0-93b0-05b26b889df3/exec-5f95925e-6027-4e45-b358-9b98cc4f8628.png`
- 실제 촬영물 대신 안료 질감의 생성 이미지, true alpha PNG 2172×724
- 웹 준비: 주변 투명 여백 추출 x39·y323·2093×77, 비율 유지 너비 1047px, 알파 보존 lossless WebP
- 최종 밑줄 자산: 1047×39, 43,338 bytes. 렌더링 높이 3px·paper 68%·bottom -1px

## 최종 구현값

- 푸터 프레임: opacity 0.58, 모바일 8px·slice 22 / 768px 이상 12px·slice 52
- 푸터 내부 좌우 24/32px·상하 32/40px, 바깥 하단 32/40px
- 푸터 링크 최소 44×44px, 키보드 focus solid 2px
- About 열: 1024px 이상 `240px minmax(0,540px)`·gap 64px, 그 미만 1열
- 세로 주 획: 224×329.125px·opacity 0.72·하단 82% 이후 완만한 mask fade
- 가로 주 획: 272×68px·opacity 0.78
- 주 획: 이미지 onLoad 후 1.12초, 큰 화면 위→아래 / 작은 화면 왼쪽→오른쪽
- 밑줄: 0.20/0.34/0.48/0.78초 시차·각 0.38초 드러남
- 본문: 애니메이션으로 숨기지 않는 SSR 텍스트
- 주 획 `initial={false}`: JavaScript가 없는 환경에서도 기존 붓 이미지 노출
- ko/en About layout의 `min-h-dvh` 제거: 소개 문장 이후 불필요한 빈 영역 축소

### 밑줄 생성 프롬프트

```text
Use case: stylized-concept. Asset type: production raster texture for subtle hand-painted underlines beneath words on a dark literary blog. Generate one single long, very slender horizontal stroke of neutral soft white gouache on a genuinely transparent alpha background. No paper, no opaque backdrop. The actual mark should be approximately 1200 pixels wide and only 35–45 pixels high, centered horizontally with generous transparent space above and below. A delicate flat dry brush pulled left to right: slight pressure at the left, quiet thin body with visible longitudinal bristle gaps and granular missing pigment, slowly tapering toward a few fine fibers on the right. Overall nearly straight, very gentle natural undulation, tactile scanned-paint fidelity, understated and elegant. All pigment neutral soft white, no colored hues. Fine natural edges, actual raster paint texture, not a smooth vector curve. This will appear beneath text at 4–6 pixels high, so retain a coherent central streak and clearly imperfect edges rather than scattered isolated speckles. No extra strokes, no rectangle/frame, no lettering, no symbols, no glow, no shadow, no splashes, no diagonal flourish, no checkerboard pixels, no background texture. Deliver only this single restrained dry-paint underline with full transparency.
```

## 검증

| 항목 | 결과 |
| --- | --- |
| `pnpm lint`·`pnpm build`·`git diff --check` | 통과 |
| `pnpm design:ab:smoke` | A/B/C 경로·bridge·CSS CORS·404·403·HEAD·pair·재생 버튼 초기 상태 통과 |
| About ko/en × 320·390·767·768·1023·1024·1440px | 14개 조합, 5문단 모두 좌우 24px 안·가로 넘침 없음 |
| 붓과 본문 | 작은 화면 위아래·큰 화면 좌우 모두 최소 24px 간격 |
| 푸터 링크 | 모든 조합 최소 높이 44px, frame과 target 최소 간격 24px, 실제 focus solid 2px |
| 진입 모션 | 390/1440px에서 주 획·밑줄의 중간 clip 변화와 완성 상태 확인 |
| reduced-motion | 390/1440px에서 첫 측정부터 clip `inset(0%)`·transform none, 2.4초 동안 정적 유지 |
| 느린 이미지 | 세로 PNG 응답 1.2초 지연, 로드 후 중간 clip 약 56% → 완성, 본문 opacity 1 유지 |
| JavaScript 비활성화 | 5문단·주 붓 이미지 표시, 가로 넘침 없음. 밑줄은 장식이므로 본문 접근에 영향 없음 |
| 공통 푸터 | ko/en 홈·courage 상세에서 프레임 1개·가로 넘침 없음 |
| 390px 홈 | ko/en 첫 이미지 y=415, 첫 제목 bottom=660.375 유지 |
| 런타임 | About 14개 조합·모션 4개 조합의 pageerror 0 |
| 다시 보기 | 기본 포트 A/C에서 두 iframe 새 요청·scrollY=0, pair·route·locale·viewport·새 창 링크 유지 |
| 보존 | B 499개 파일 SHA-256 일치, C의 기존 36개 HTML 경로·canonical·hreflang·OG 유지 |
| 이미지 | 기존 81개 이미지 변경 없음, About 전용 밑줄 WebP 1개 추가 |

실제 검증 환경: Node v25.6.1 / pnpm 10.12.1. 권장 Node 24와 다른 engine 경고 기록. 글 상세의 Giscus 외부 iframe은 기존 Chrome loopback 접근 제한으로 로컬 전용 CSS 요청 오류가 남아 있으며 이번 변경 범위에서 제외.

## 비교와 산출물

- [현재 About·푸터](http://127.0.0.1:3103/about)
- [A/C About 비교](http://127.0.0.1:3102/?pair=ac&route=about&viewport=1440)
- 비교 화면의 **애니메이션 다시 보기**: 양쪽 페이지를 처음부터 다시 요청. 리소스·브라우저에 따른 로드 시차 가능
- [한국어 데스크톱](../../.playwright-cli/footer-about-final-ko-1440.png)
- [한국어 모바일](../../.playwright-cli/footer-about-final-ko-390.png)
- [영어 모바일](../../.playwright-cli/footer-about-final-en-390.png)
- [푸터 데스크톱](../../.playwright-cli/footer-raster-final-ko-1440.png)
- [A/C 비교 화면](../../.playwright-cli/footer-about-ac-1440.png)
- [화면·focus 측정](../../.playwright-cli/footer-about-verification.txt)
- [모션 측정](../../.playwright-cli/footer-about-motion-results.txt)
- [지연 이미지 측정](../../.playwright-cli/footer-about-slow-results.txt)
- [JavaScript 비활성화](../../.playwright-cli/footer-about-nojs.txt)
- [재생 버튼 측정](../../.playwright-cli/footer-about-replay.txt)
- 로컬 진행 기록 `.progress/260906/footer-about-revival.md`

`feat/design-refinement` 로컬 변경, 미커밋·미배포. A·B 보존, 현재 C 빌드에 반영 완료.
