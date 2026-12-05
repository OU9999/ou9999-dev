# 실제 붓결의 헤더 프레임

2026-09-06 · 사용자 후속 피드백: A의 헤더 경계는 유지하고 벡터 윤곽을 실제 붓질 디자인으로 변경.

## 구성

- A의 로고·메뉴를 감싸는 4면 경계 복원
- 내부가 투명한 전용 래스터 붓 프레임, 모바일·데스크톱 별도 원본
- `border-image` 9-slice: 모서리와 선 두께를 분리하고 가운데 채움 제외
- 바깥 좌우 여백 24/32px, nav 높이 76/88px·내부 좌우 20/28px
- 획은 정적·장식 전용, `aria-hidden`·`pointer-events-none`
- 첫 이미지 위치·44px 조작 영역·2px focus outline 유지
- Luna max: `site-header.tsx`와 `header-brush-frame.tsx` 구현. 주 에이전트: 자산·DESIGN·통합 검수

## 이미지 제작

- 생성: 내장 `image_gen` 사용, CLI/API fallback 없음
- 생성 원본: 실제 촬영물이 아닌 안료 질감의 생성 이미지, true alpha PNG
- 공통 원본 폴더: `/Users/ou9999/.codex/generated_images/01a0715e-3550-79b0-93b0-05b26b889df3/`
- 데스크톱 원본: `exec-8ac7cbcc-36e4-4b0f-9373-844fb5a72f21.png`, 1671×941
- 모바일 원본: `exec-a641f69d-499f-476e-a35f-644b85ae74c0.png`, 1916×821
- 웹 준비: 주변 투명 여백의 영역 추출, 알파 보존 WebP 변환. 별도 붓 형태 재작성 없음
- 데스크톱 추출: x6·y338·1657×223
- 모바일 추출: x41·y144·1834×503 → 768×211 축소
- WebP 인코딩: lossless, effort 6

| 최종 자산 | 크기 | 용량 |
| --- | --- | --- |
| `public/imgs/header/header-brush-frame-desktop-v1.webp` | 1657×223 | 134,662 bytes |
| `public/imgs/header/header-brush-frame-mobile-v1.webp` | 768×211 | 45,530 bytes |

### 데스크톱 생성 프롬프트

```text
Use case: stylized-concept. Asset type: production PNG raster artwork for the thin painted outline around a dark editorial blog navigation header. Generate ONLY an extremely wide shallow hand-painted rectangular outline, width-to-height of the actual rectangle about 13:1. The actual frame should nearly span the image width, centered vertically in a wide landscape canvas; leave fully transparent negative space above, below and inside the frame. True alpha transparency required, no opaque paper, no black backdrop and no checkerboard pixels. Frame consists of four real dry-brush strokes of neutral soft white gouache (#E8E8E8) photographed or scanned with excellent material fidelity. The horizontal strokes are very long and slender; their paint body is only about 4 to 7 pixels thick relative to a frame 1800px wide and 140px tall. Let bristle ridges split into fine longitudinal scratches, small areas of missing pigment, frayed tapered starts and ends. Upper and lower lines each have a distinct naturally varied pressure. The short vertical sides are painted lightly with the same brush, with slight hand-done imperfect corner joins, a tiny open seam near upper-left is welcome. Overall placement approximately straight and rectangular, with restrained organic irregularity. Quiet, elegant, tactile, fine artist's gouache outline. The central blank area must be genuinely empty and transparent so navigation text can sit inside. NO solid filled rectangle, no rounded geometric border, no vector appearance, no perfect Bézier swooshes, no jagged cartoon zigzags, no splatters away from the frame, no glow, no drop shadow, no beige, no blue, no metallic highlights, no text, no logo, no presentation mockup. Deliver the frame artwork alone, with the clearest possible raster dry-paint texture and transparency. Prefer an ultra-wide image size and crop close to the frame if supported.
```

### 모바일 생성 프롬프트

```text
Use case: stylized-concept. Asset type: production transparent PNG raster artwork for a hand-painted frame around a mobile blog navigation header. Generate ONLY a shallow hand-painted rectangular outline, actual rectangle width-to-height about 4.5:1 (for example 1000px wide by 220px tall), centered across a landscape image. True alpha transparent background, fully empty transparent interior, no paper or black rectangle or checkerboard pixels. Four slender dry-brush strokes of neutral soft white gouache (#E8E8E8), as a high-fidelity scan of real paint. Paint body thickness mostly 4 to 7 pixels relative to a 1000px-wide rectangle, with finer dry bristles tapering and missing pigment in places. Restrained long horizontal ridges and granular edges, naturally different pressure on top and bottom; the two short vertical strokes are very light. Corners subtly overlap or leave tiny gaps, especially upper-left, rather than perfect mechanical joins. Quiet, elegant, tactile, spare, clearly actual gouache and dry bristles rather than a clean vector icon. This is a thin rectangular boundary around a logo and menu, not a thick expressive paint patch. Slight organic unevenness, overall straight alignment, little surrounding clutter. NO filled rectangle, no geometric rounded corners, no cartoon zigzags, no ornamental swirls, no splatters outside the frame, no glow or shadow, no grey background, no colored pigments, no beige, no blue, no text, no logo, no website mockup. Deliver the painted outline alone on transparency, with closely cropped transparent margins if supported.
```

## 비교·보존

- [A/C 비교](http://127.0.0.1:3102/?pair=ac&route=home&viewport=1440)
- [현재 C](http://127.0.0.1:3103/)
- A·B 스냅샷 유지, C 마지막 빌드에 헤더 반영
- 헤더 변경 전 C: `tmp/design-ab/brush-c-before-header/out`

## 검증

| 항목 | 결과 |
| --- | --- |
| 최종 `pnpm lint`·`pnpm build`·`git diff --check` | 통과 |
| `pnpm design:ab:smoke` | A/B/C 경로·CSS·bridge·404·403·HEAD·pair 통과 |
| 홈 ko/en × 320·390·767·768·1024·1440px | 12개 조합 넘침 없음, 프레임 자산의 768px 전환 정상 |
| 390px 홈 | 첫 이미지 y=415, 제목 bottom=660.375, 기준 460/760 이내 |
| 헤더 조작 요소 | 모든 visible target 최소 44×44px, 프레임 바깥 경계와 target 최소 16px 여백 |
| 키보드 | 실제 focus solid 2px, 프레임과 겹침 없음 |
| 모바일 메뉴 | Tab trap·Escape·focus 복귀·스크롤 잠금 유지 |
| About ko/en × 320·768·1440px | 6개 조합의 5문단 모두 좌우 24px 안 |
| reduced-motion | 정적인 프레임 정상 표시, pointer-events none·aria-hidden true |
| 경로의 끝 슬래시 | `/en`·`/en/`, `/about`·`/about/`, `/en/about`·`/en/about/` 모두 active link·selection SVG 1개, hydration 오류 0 |
| 최종 런타임 | 홈·About 18개 조합 pageerror 0 |
| 스냅샷·메타데이터 | B 499개 파일 SHA-256 일치, 기존 C의 36개 HTML 경로·canonical·hreflang·OG 유지 |

최종 프레임: opacity 0.62, grayscale. 모바일 slice 22·border 8px, 데스크톱 slice 52·border 12px. 영어 `/en/`의 현재 위치 SVG가 SSR `/en`과 달라지는 오류는 `header-nav-link.tsx`의 경로 끝 슬래시 정규화로 해결.

실제 Node v25.6.1 / pnpm 10.12.1. 권장 Node 24와 다른 engine 경고 기록. `feat/design-refinement` 로컬 변경이며 미커밋·미배포.

## 화면과 기록

- [데스크톱 헤더](../../.playwright-cli/header-raster-final-1440.png)
- [모바일 홈](../../.playwright-cli/header-raster-final-home-390.png)
- [A/C 데스크톱](../../.playwright-cli/header-raster-ac-1440.png)
- [A/C 모바일](../../.playwright-cli/header-raster-ac-390.png)
- [18개 화면 측정](../../.playwright-cli/header-raster-verification.txt)
- [경로 정규화 검증](../../.playwright-cli/header-raster-path-check.txt)
- 로컬 진행 기록 `.progress/260906/header-brush-frame.md`
