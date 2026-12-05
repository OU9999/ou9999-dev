# 최종 검증의 범위

2026-11-01. 브라우저는 Ego Chromium TaskSpace12, 각 담당자의 전용 페이지 사용.

## 실제 조작과 문맥

- 일곱 표본과 선택한 실제 Home/About에 같은 숫자 p. 최종20·40·60%에서 정확히 일치, 가로 넘침0: [최종 실측](final-gallery-phases.json)
- 개별 재생·멈춤·250ms hold·실제 About/Home 탐색·키보드 range: [실측](controls-check.json)
- fresh OS 감소는 정적1부터 시작하고 자동/개별 재생 비활성. 수동 정지0.5는 유지: [실측](reduced-mobile-check.json)
- 320px gallery·390px standalone·slider focus·44px 제어·SPA 복귀 확인. body lock 해제·inert0·원래 Header/Footer 표시: [실측](standalone-cleanup-check.json)
- 실제 Home520/272 여섯 안 유한 재생과 중간 그림을 별도 검토자가 직접 확인: [독립 검토](independent-review.md)
- 실제 About의 세로224×329.13·문구 x484/y208/w540/h240·overflow0 유지는 두 제작자가 자신의 세 안을 각각 확인: [붓털 쪽](bristle-directions.md), [안료 쪽](deposit-directions.md)

## 보조 pixel 검사

실제 TSX mask와 원본 PNG를 React server render→Sharp/librsvg로 렌더링. 필터 내부의 원본 이미지도 data URI로 포함. 가로/세로14조합, 진행도0·.05·.1·.15·.25·.35·.5·.65·.8·.9·.94·.98·.995·1.

- 모든 시작 p0의 노출0
- 모든 완료 p1의 alpha가 원본과 동일, 차이 pixel0
- 검사 단계 사이 제거된 안료 질량0
- 최종 .995→1 추가 채움0
- 구현·원본 hash와 각 단계 수치: [mask-coverage.json](mask-coverage.json)

이 결과는 원본 보존과 누적의 형식적 조건. 다른 SVG 엔진의 보조 검사이며 Native Chromium의 물성·미학·재생 성능을 증명하지 않음. 완성에서 같은 원본이 된다는 사실은 중간 동작이 붓질스럽다는 판정과 구분.

## 코드·산출물

- 최종 `pnpm lint` 통과. 이후 마지막 검토 문자열의 scoped ESLint도 통과
- `pnpm build` 통과, TypeScript 통과·80개 static route 생성
- `/test` 제거 후 배포용 HTML36개, `out/test` 없음
- 실제 환경 Node v25.6.1·pnpm10.12.1. engine 권장 Node24.x 경고 존재, Node24 검증 주장 없음
- 기존 사용자 작업·운영 코드·원본 자산 보존 여부와 문서 링크는 [workspace-audit.json](workspace-audit.json)에 기록

## 해석의 한계

- 기준 전진면은 이전 구조를 공통 숫자 clock으로 재현. 이전 독립 Framer clock의 동일 밀리초 복제나 benchmark 아님
- 개발용 비교 도구는 JavaScript 사용 전제
- 실제 재생 증거에는 촬영 지연이 있어 명령 목표 시점과 이미지에 보이는 단계 구분
- FPS·부드러움 계측 없음. 실제 붓과 동일한 물리, 전체 브라우저 지원, 사용자 미적 채택이나 독창성 보장을 주장하지 않음
