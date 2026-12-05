# 2차 시각 연구의 검증 기록

2026-10-31 · 실제 개발 서버 `http://localhost:3210` · Ego TaskSpace 10.

## 시각 판단과 작동 검사의 구분

[독립 시각 리뷰](visual-review.md), [탈락·수정의 화면 기록](iterations.md)이 디자인 판단의 근거. 아래 코드·반응형 검사는 화면이 작동하는지 확인한 결과이며 독창성의 증명으로 사용하지 않음.

- 백묵 B: 시각 언어 일관성 통과
- 먹 A: 시각 차별성 통과, 재료와 조작 외곽의 연결 조건부
- 인쇄 C: 조건부, 정합 표시의 목적·밀도·읽기 면에 주의
- 연필 D: 최초 익명·실화면 평가 미달 → 열린 다중 선·지움·필압의 컴포넌트 재구성 → 수정 후 독립성 통과
- 수정 후 검토는 방향을 아는 상태에서 수행. 처음의 익명 평가와 구별
- 사용자 선호, 인터넷 전체의 유일성, 사람 대상 식별 효과는 이 검수의 주장 범위 밖

## 같은 구도라는 조건

- 공통 구현: `src/components/visual-lab/shared/visual-board.tsx`
- 960×1300 견본에서 실제 네 가지 제목 서체 로드 확인
- 제목 CSS 크기 모두 54.72px, 같은 문구와 두 줄 구조
- 첫 동결본의 header·rule·title·material·type-sample 위치와 크기 차이 최대 0px
- D 재구성도 같은 영역과 예약된 경계를 유지. 320px 패널 높이 237.195px 유지
- D 손글씨의 광학 크기만 `font-size-adjust:0.6`으로 보정, 긴 본문은 Plex 17px
- 근거: `tmp/visual-lab/controlled-geometry.json`, `geometry-summary.json`, 제작자 검수 기록

## 익명 비교와 연필안의 재검토

1. 색이 있는 N, 회색 G, 큰 이미지·OU·서체 이름을 가린 회색 S 비교판의 순서를 각각 변경
2. 새 검토자에게 세 이미지 외의 소스·설계 설명·정답표 전달 없이 첫 평가 요청
3. G/S의 대응은 8개 모두 일치했지만, D는 손글씨 이외의 컴포넌트 문법이 부족하다는 FAIL
4. D를 일반 고딕으로 바꾼 제거판과 기본·필압 상태로 재검토
5. 동그라미 주 동작, 끊긴 보조 기준선, 지운 틈과 덧그림, 인용·코드의 열린 경계로 판단 변경

단일 에이전트의 시각 검토. 이미지 대응을 맞힌 것과 좋은 디자인이라는 결론을 구별. 주요 비교판과 수정 전후는 `evidence/`에 저장소 자료로 보존.

## 실제 작동 확인

| 항목 | 실제 결과 |
| --- | --- |
| 4개 × 표본·홈·읽기 × 320·390·768·1024·1440px | 60개 조합, 텍스트 Range의 화면 이탈·가로 넘침·44px 미만 목표 0건 |
| 실제 서체 | 고운바탕·Black Han·Plex·나눔 펜 표시 확인, 긴 본문 17px / 33.15px |
| 실제 첫 Tab | 연구 화면 안에 focus, solid 2px |
| 갤러리 무채색 | 네 비교판 모두 실제 grayscale(1) |
| 큰 재료·표식 가리기 | bitmap·OU·서체 이름 모두 실제 hidden, 컴포넌트 문법 유지 |
| 같은 읽기 | 네 화면 모두 「겁쟁이의 용기」 원문 발췌 표시 |
| 넓게 보기 | 선택한 reading·motion=off 유지, 실제 독립 화면 scrollTop 0 |
| 현재 블로그 복귀 | Hindsight 표시, inert 0, body 잠금 해제, 운영 헤더 visible |
| OS 모션 감소의 새 진입·재생 | 네 방향 모두 실행 중 애니메이션 0, 제목 opacity 1, 가로 넘침 0 |
| D 감소 설정 | 네이티브 프레임 9개, 경로의 최종 dash offset 0px |
| 필압 | C 두 판이 맞춰짐, D 컴포넌트 선 1.35→1.65px·해칭 opacity .22→.82 |
| 좁은 D 읽기 | 본문은 프레임 없는 Plex 17px, 텍스트와 프레임 충돌 없음 |

제작자의 실제 키보드·모션·소재 반응과 별도 검토자의 좁은 화면 재검수는 [A·B](art-direction.md), [C·D](material-direction.md), [독립 리뷰](visual-review.md).

기계 근거: `tmp/visual-lab/responsive-final.json`, `gallery-flow-final.json`, `reduced-motion-final.json`. 동작 검사의 통과 수로 시각적 새로움을 대신하지 않음.

## 마지막 진입 검사에서 발견한 오류

- 모션 감소 설정으로 새 진입 시, 서버의 모션 켬 버튼과 클라이언트의 시스템 모션 줄임 버튼이 달라지는 hydration 오류 재현
- 실제 개발 오류 패널에서 `handleMotion` 버튼의 텍스트·aria-pressed 불일치 확인
- `shared/visual-motion.ts`의 useSyncExternalStore로 서버와 첫 hydration의 snapshot을 null로 통일
- 실제 브라우저 설정을 알기 전에는 장식 모션 시작 보류. 문장과 완성된 조작 영역은 표시
- 네 방향에 실제 모션 감소 상태로 다시 진입·재생: 개발 오류 버튼 0, 제목 opacity 1, 진행 애니메이션 0
- 갤러리 자체에도 모션 감소 상태로 새 진입·재생: 비교판 4개·프레임 9개 표시, 진행 애니메이션 0·개발 오류 버튼 0
- 이 변경은 시각 시스템·폰트·고정 배치·캡처의 모션 끔 상태를 변경하지 않음

## 코드·산출물·보존

| 검사 | 실제 결과 |
| --- | --- |
| 최종 `pnpm lint` | EXIT 0 |
| 최종 `pnpm build` | EXIT 0, TypeScript·55개 정적 경로 생성 통과 |
| `git diff --check` | EXIT 0 |
| 실제 운영 export | HTML 36개, `out/test` 없음 |
| 시작 파일 320개 SHA-256 대조 | 피드백 상태를 기록한 기존 README·brand-review 두 문서만 변경 |
| 기존 8안·운영 코드·글·이미지 | 원본 보존 |
| 재료 자산 | 내장 imagegen 5회·4개 선택, 실제 alpha 0 포함 |
| 새 패키지 | 추가 없음 |

Node.js 실제 25.6.1 / pnpm 10.12.1. 권장 Node 24와 다른 환경 경고 보존. Node 24 검증 완료로 주장하지 않음.

## 최종 시각 자료

- 실제 기본 견본 960×1300, 홈 960×1600, 읽기 960×1500
- 홈·읽기 모바일 390×844, 총 20개 원본 캡처
- 정적인 완성 상태 비교를 위해 캡처는 모션 끔. 실제 페이지 기본 모션 켬
- 최종 캡처에서 개발 도구 배지만 제외, 블로그 콘텐츠·색·배치의 사후 수정 없음
- 진단용 회색조·그림 제거·서체 정규화 이미지는 최종 기본 화면과 별도 파일로 구별
- 최종 견본 모음: `public/imgs/visual-lab/overview.webp`
- 홈·읽기 모음: `public/imgs/visual-lab/home-overview.webp`, `reading-overview.webp`
- 재료 원본·저장 경로·선택/탈락: [asset-manifest.json](asset-manifest.json)
- 실제 생성 프롬프트: [asset-prompts.json](asset-prompts.json)

개발 전용 시각 언어 연구. 운영 채택·커밋·push·배포 미실행.
