# 기존 화면을 재사용한 비교 도구

2026-10-31 · 통합 담당 기록. 사용자 채택 전 실험용 경로. 운영 배포·commit·push 없음.

## 구현 소유권

- 매니저: 비교 경로·제어·실제 페이지 연결, 기본값을 보존하는 선택적 슬롯, 읽기 위치
- 아트 담당: 원본 붓 해부, 래스터 기반 제스처와 실제 부분 재생 검수
- 루트: 원본 기준 캡처·파생 자산·실패 기록, 전체 lint/build와 최종 검사
- 별도 검토자: 원본 우선의 브랜드 연속성, 실제 조작·읽기·중간 프레임 비평

## 실제 페이지와 선택적 슬롯

| 기존 코드 | 추가 범위 | 기존 호출의 기본값 |
| --- | --- | --- |
| `HomePageContent`·`ContentHeader` | `homeBrush`·`brandBrushMark` | 원래 `HomeBrushMark` |
| `ContentHeaderMotionBrush` | 슬롯일 때만 사각 전개를 생략하는 `staticBrush` | 기존 motion 유지 |
| `AboutMe`·`AboutCopyMotion` | `aboutBrush`·네 `aboutUnderlines` | 원래 큰 획·밑줄 |
| `Header`·`HeaderNavLink` | 미리보기 href·active·selectionBrush·headerFrame | 원래 href·pathname·선택 표시·프레임 |
| 실제 글 페이지 | 원래 article·MDX·본문 class·Giscus를 `PostPageContent`로 공유 | 같은 데이터·컴포넌트·본문 구성 |
| 기존 실험용 isolation hook | 보존할 원본 Mineral 배경 selector 선택 인자 | 기존 격리 동작 |

원본 Header·Footer·Mineral 배경·로고를 그대로 사용. 외부 SiteShell의 Header·Footer는 미리보기 안에서만 숨김·inert 처리 후 복구. Mineral 배경은 중복 렌더링하지 않고 기존 인스턴스 보존.

## 비교와 실제 탐색

- 단일 선택 화면 기본값. 큰 화면의 나란히 비교만 두 iframe, 작은 화면은 선택 화면 한 개 표시
- 모든 보기에서 같은 실제 Home·About·`용기` 데이터 사용
- 실제 Header·모바일 메뉴·홈의 `용기` 링크로 이동해도 선택 후보와 motion/replay query 유지
- 일반 왼쪽 클릭의 알려진 내부 경로만 연결. 다른 글·외부 링크·수정키 클릭은 원래 링크 유지
- iframe의 같은 origin·source를 확인한 메시지만 수신
- `완성 상태`·재생 제어, OS 모션 감소를 우선하는 `모션 감소` 상태 표시
- 읽기 위치는 내부 스크롤과 실제 article 길이 기준. 지연 도착하는 MDX·이미지 높이를 관찰해 갱신

## 실제 검수에서 바뀐 판단

1. `h1`·폰트·붓 완료만 기다리면 Home의 실제 글 카드가 아직 스트리밍 중일 수 있음. 최종 원본 비교는 글 7개와 현재 화면의 이미지 완료를 함께 확인
2. 모바일 나란히 보기의 두 iframe이 높이를 나누면 붓보다 헤더만 보임. 작은 화면은 한 화면씩 전환하도록 조정
3. 메뉴 포털의 z-index 충돌은 소스만 보고 제기한 추정. 원래 z50에서도 실제 hit·Tab/ShiftTab·Escape·포커스 복귀·내부 탐색 통과. 임시 z120 클래스를 철회했으며 수정 성과로 계산하지 않음
4. 유한 재생 자체가 자연스러운 붓질을 보장하지 않음. 실제 부분 재생에서 일곱 넓은 채널의 둥근 계단을 발견해 아트 담당이 단일 불규칙 전진면으로 재작업. 완성 래스터·레이아웃·프레임 변경 없음

## 한계

- 실험용 비교 도구는 JavaScript 사용을 전제. 개별 제스처의 noscript 장식 fallback은 전체 Next 미리보기의 No-JS 지원을 뜻하지 않음
- 읽기 위치는 본문 바깥의 작은 보조 표시. 강한 브랜드 변화로 주장하지 않음
- 실제 문구·배치 보존과 기술 검사 통과는 후보의 미학적 우수성·인터넷 전체의 유일성·사용자 선호를 증명하지 않음
- 모바일에서 두 V3 정적 획의 차이는 절제됨. 별도 검토자의 약한 강화 판정과 실패 이력 유지

원본·자산 반복·별도 비평은 [README](README.md)에서 연결.
