# 같은 원본의 접촉 방식 비교

2026-10-31 · 매니저의 실무·취합 기록. 이번 범위는 애니메이션의 붓질다움. 기존 브랜드·레이아웃과 원본 paint 고정.

## 작업 분담과 고정값

- 루트: 공유 타입·수학·데이터·원본 renderer·실제 슬롯, 범위 기록·최종 검증
- 아트 담당: 잔모 접촉·눌러 돌림·비틀어 들림의 세 마스크
- 물성 담당: 마른 끊김·종이결 걸림·짚고 끌기의 세 마스크
- 매니저: 유한 공통 timeline, 일괄 비교·개별 재생·일시 정지·수동 단계, 실제 Home/About와 준비 handshake
- 고정: 기존 홈 PNG, About 세로 PNG, 원본 음각 OU·Mineral Wash·서체·헤더·푸터·문구·실제 카드
- 제외: 새 브랜드·새 색·새 자산 생성·큰 레이아웃 교체·운영 기본값 수정

## 실제 경로

- 전체 비교: `/test/brush-motion`
- 개별 실제 화면: `/test/brush-motion/preview/{mode}-{home|about}`
- 현재 전진면 기준 1개와 새 접촉 방식 6개, 실제 페이지 14개
- 모든 표본에 같은 원본·같은 표본 크기. 물성을 결정하는 마스크만 교체

## 단계와 재생

- `use-motion-timeline.ts`: rAF 하나의 선형 숫자 `p=0..1`, 2.2초의 유한 1회 재생
- 각 마스크가 p에서 접촉·압력·건조·누적을 계산. 별도 시간이나 자동 반복 없음
- 전체 재생: 일곱 표본과 선택된 실제 페이지가 같은 p
- 개별 재생: 선택 안과 실제 페이지에 같은 p, 나머지는 완성 상태 1
- 일시 정지: 현재 p 유지, 이어서 재생 시 대기한 시간 제외
- 슬라이더: 모든 안을 같은 정지 단계로 전환. 키보드 range 조작 가능
- OS 모션 감소: 자동 재생 없이 완성 상태로 시작. 명시적인 수동 조작으로 정지 장면 비교 가능
- `data-motion-phase`·`data-motion-target`·`data-motion-playing`로 실제 검수 상태 노출

## 실제 블로그와 준비 순서

실제 `HomePageContent`와 `AboutMe`에 기존 선택적 슬롯으로 `StudyHomeBrush`·`StudyAboutBrush` 주입. `MotionProgressContext`의 숫자만 읽으며 헤더·푸터·배경은 기존 코드 재사용.

1. 실제 원본 두 장의 `Image.decode()` 완료
2. 서버에서 확인한 실제 Home의 모든 글(현재 7개) 또는 About의 제목, 로컬 폰트 준비
3. 선택 iframe의 같은 origin·source·sample을 확인한 ready handshake
4. 전역 timeline 시작과 같은 p 전송

프리뷰가 바뀌거나 준비 중이면 시간 진행을 보류. `onLoad` 시 ready 재요청으로 부모 listener와 iframe 준비의 순서 경쟁 보완. Home/About 실제 메뉴 이동도 같은 선택 안 안에서 연결. 다른 실제 글·외부 링크·수정키 클릭은 기존 링크 동작 유지.

초기 ready 구현은 카드 이미지 완료도 요구했으나, 320px에서 화면 아래 iframe의 lazy 이미지가 아직 로딩되지 않아 timeline 전체가 대기하는 실제 결함 발생. 재생 기준을 실제 붓 원본 decode·문구 DOM·폰트로 국소화. 카드의 기존 lazy 로딩은 유지하며 최종 실제 화면 캡처에서만 보이는 이미지 완료를 별도로 확인.

## 검증 경계

- scoped ESLint: 통합 초기 작성 통과
- 1440px 실제 slider 클릭: 7개 표본과 native preview 모두 `p=0.5000`, 재생 정지
- 개별 dry-skip 재생: `p=0.0739`에서 멈춘 뒤 250ms 유지, 다른 6안은 1
- 실제 About 이동·OU 로고의 Home 복귀: 같은 `p=0.0739` 유지, 제목 opacity 1, 세로·가로 슬롯 값 일치
- 실제 키보드 Home→ArrowRight: 모든 표본과 iframe `p=0.0010` 일치
- 실제 320px gallery: iframe 320px, 가로 넘침 0, 44px 미만 타깃 0
- fresh OS 모션 감소: 완료 1·자동 재생 없음·전체/개별 재생 disabled. 수동 0.5는 250ms 뒤에도 같은 정지 장면
- 실제 390px 개별 About: 본문 가독, 넘침 0, 작은 타깃 0, slider focus solid 2px
- 실제 클라이언트 경로로 현재 블로그 복귀: body lock 해제, inert 0, 원래 Header/Footer visible
- 전체 lint/build: 루트에서 최종 소스 기준 실행
- 기능 검증과 붓질다움의 조형 판단 분리. 물리 시뮬레이션·사용자 채택·유일성 증명으로 표현하지 않음
- 개발 비교 도구의 JavaScript 전제 유지

직접 검수 원본: `tmp/brush-motion-manager-controls.json`, `tmp/brush-motion-manager-reduced-mobile.json`, `tmp/brush-motion-manager-standalone-cleanup.json`. 화면: `tmp/brush-motion-manager-midpoint-1440.png`, `tmp/brush-motion-manager-320.png`, `tmp/brush-motion-manager-standalone-about390.png`.

OS 감소 초기 측정의 button selector가 숨긴 외부 Header를 가리킨 관찰 오류는 gallery 범위로 바로잡아 재검사. 버튼 비활성화의 실제 결함으로 세지 않음. pressure/lift의 p50 조기 완성 인상은 제작자에게 전달하여 접촉 반경·이동 거리 보완. 최종 조형 평가는 제작자의 자체 검수와 별도 검토에서 분리 기록.
