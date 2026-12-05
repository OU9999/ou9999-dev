# 원본과 함께 본 브랜드·동작 검토

2026-10-31 · 원본과 사용자 목표를 제공한 별도 에이전트의 직접 검토. 익명 실험·사람 대상 평가·인터넷 전체의 유일성 증명 아님. 사용자 채택 전 후보.

## 정적 형태

- v1 두 안 재작업: 매끈한 빗살, 별도 밑줄과 둥근 밝은 끝
- v2 압력 획 제외, 덧획은 배치 개선만 인정한 중간 후보
- v3는 불규칙한 잔모·기공 복구, 별도 밑줄·dot 문제 해소
- 원본 OU 로고·어두운 표면·서체·실제 프레임·구아슈 카드 이미지와 같은 재료 맥락 유지
- 모바일 정적 변화는 압력 안이 절제되고 덧획 안은 매우 작음. 큰 독창성 도약으로 표현하지 않음

원본 자리의 단계별 증거: [반복과 탈락](iterations.md).

## 실제 페이지 보존

별도 검토자 1440/390px × 현재·압력·덧획 × 홈·About·글 확인. 새 안 12조건에서 문구·h1 위치/크기/폰트·헤더/푸터·첫 카드·About 문구·글/h2 위치가 현재안과 동일. 실제 원본 프레임 URL·두께·slice·opacity와 로고 URL 유지. [실측](qa-v3-layout-metrics.json).

루트 추가 320px 전체 보기와 768/1440px 홈 검사에서도 가로 넘침, 숨겨진 제목, 새 붓 오류 없음. [실측](layout-check.json). 이 결과는 기본 문맥 보존의 근거이며 시각적 강화 강도의 근거를 대신하지 않음.

## 프레임 동작

기존 실제 9-slice 프레임이 상→우→하→좌로 한 번 나타남. 로고·메뉴는 마스크 밖에서 독립적으로 읽힘. 완성 뒤 원본 재료와 배치 유지. 아트 담당은 current/정제의 경계 RGB를 1440px 33,216픽셀·390px 6,432픽셀 비교하여 차이 0을 확인.

![프레임 실제 부분 진행](evidence/header-drawing-partial.webp)

![프레임 완성 상태](evidence/header-drawing-complete.webp)

루트도 같은 1440/390px 경계 strip에서 RGB 차이 0을 재계산. [실측](header-pixel-comparison.json).

별도 검토자의 판단: 기존 브랜드에 동작의 서명을 더한 작은 강화. 새 콘셉트로의 이탈 없음.

## 부분 재생에서 발견한 결함

초기 마스크는 겹친 일곱 채널로 진행. 완성 상태는 자연스러웠으나 중간 프레임에서 넓고 둥근 계단이 보임. 모바일에서는 약 14px 높이의 밴드처럼 읽혀 마른 모결 동작으로 미달. 실제 paint를 유지하고 전진 마스크를 보완하도록 재작업.

![탈락한 넓은 밴드의 중간 프레임](evidence/motion-rejected-bands-mobile.webp)

이전 [재생 trace](qa-v3-motion-trace.json)는 유한한 0→1 진행·비반복을 확인한 당시 기록. 새 마스크의 조형 검증으로 사용하지 않음. 공유 브라우저 rAF 스케줄링 지연이 있어 wall-clock 값을 성능 지표로 사용하지 않음.

단일 연속 전진면으로 수정 후 별도 검토자가 **실제 1배 재생**의 중간·완성을 다시 확인. DevTools 속도는 1로 복구했고 인위적인 중간 위치 지정 없이 촬영.

- A 모바일: actor 1, translateX 925.127. 넓은 둥근 계단 해소
- B 모바일: 두 번째 반대 방향 접촉에서 큰 계단·별도 밑줄·dot 재발 없음
- About 데스크톱: translateY 387.333→951, actor 1. 원래 224×329.13 자리에서 전개, 문구 x484/y208/w540/h240 유지, 가로 넘침 0. [실측](final-front-about-verification.json)
- 제한: 정지 중간 사진에서는 가로·세로 끝이 조금 직선으로 잘리는 느낌이 남음. 실제 붓과 동일한 물리 동작으로 과장하지 않음
- 정적 강화 A 약함·B 매우 작음, 헤더는 기존 브랜드 행동의 작은 강화라는 기존 판단 유지

![수정 뒤 실제 1배 재생의 압력 전진면](evidence/final-front-pressure-mobile.webp)

![수정 뒤 실제 1배 재생의 반대 방향 덧획](evidence/final-front-afterstroke-mobile.webp)

![수정 뒤 실제 1배 재생의 About 세로 전진면](evidence/final-front-about-desktop.webp)

## 읽기와 조작

- 모바일 글 스크롤 0→820px에서 진행률 0→19. 바 x370–374, 본문 x24–366: 본문 침범 없음. [실측](qa-v3-reading-verification.json)
- 진행률은 작은 보조 표시. 강한 독창성이나 큰 디자인 변화로 주장하지 않음
- 모바일 메뉴의 원래 z50 상태에서 실제 링크 hit, Tab/ShiftTab 순환, Escape, opener 포커스 복귀, About 이동 정상. [실측](qa-v3-menu-z50-verification.json)
- z-index 충돌은 루트의 소스 추정이었고 실제 재현되지 않음. 불필요한 z120 방어 클래스를 철회했으며 수정 성과로 세지 않음
- OS 모션 감소 fresh 진입에서 두 안의 홈·About·글 모두 애니메이션 경로 0, 제목 opacity 1, 숨겨진 paint 없음. [실측](reduced-motion-check.json)

![본문 바깥의 읽기 위치](evidence/reading-progress-mobile.webp)

![원래 z50의 실제 모바일 메뉴](evidence/menu-original-z50-mobile.webp)

## 범위의 한계

최종 단일 전진면 수정 후 `pnpm lint`, `pnpm build`, `git diff --check` 통과. 65개 static route 생성 뒤 `out/test` 제거, 배포용 HTML 36개. 실제 실행은 Node v25.6.1·pnpm 10.12.1로 engine 권장 Node 24.x 경고가 있었으며 Node 24 검증을 주장하지 않음.

비교 화면에서 원본으로 같은-document SPA 이동 후 inert 0·body lock 없음·Header 표시와 Home/About 활성 메뉴 복구 확인. [실측](navigation-cleanup-check.json).

- 개발 전용 비교 도구는 JavaScript 사용을 전제. gesture의 noscript fallback을 전체 Next 프리뷰의 No-JS 지원으로 확대 해석하지 않음
- 새로운 두 안의 static 차이는 절제됨. 사용자가 시각적 강화 정도를 판단해야 함
- 제작·검토자의 통과 판단은 사용자 채택을 대신하지 않음
