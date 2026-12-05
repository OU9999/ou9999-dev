# 기존 OU 붓질을 강화하는 비교

후속 사용자 피드백: 애니메이션 접근 자체는 좋으며 더 붓질스러운 다양한 시도 요청. 원본과 이 비교는 보존하고 [접촉 동작의 추가 실험](../round-four/README.md)으로 확장.

## 사용자 기준

2차 네 안은 모두 탈락. 기존 붓질 맥락의 강화 요청을 다른 재료·브랜드로 바꾼 것이 원인. 이전 내부 통과 판정은 사용자 채택이나 목표 달성으로 취급하지 않음.

## 구현 전 고정한 것

- 원본 음각 OU 로고
- 검정 Mineral Wash 표면, Maru Buri·Cormorant
- 중성 화이트의 마른 구아슈·초크·붓털 빈틈
- 실제 헤더·푸터의 얇은 4면 래스터 프레임
- 현재 Hindsight·Only Clear Later·구아슈 이미지·카드 순서와 배치
- 실제 About 문구·프로필과 실제 MDX 본문
- 본문을 가로지르는 장식·새 팔레트·새 서체·다른 재료 장르 제외

## 실제 원본에서 확인한 개선 대상

1. 홈과 About의 실제 모션이 `inset` 사각 경계로 전개. 원본의 마른 붓털 앞부분보다 직선 마스크가 움직임을 결정
2. 메뉴의 작은 선택 표시는 매끈한 SVG 윤곽, 큰 획과 프레임은 실제 래스터 안료. 작은 선택에도 같은 붓결을 연결할 여지
3. About의 큰 획이 아직 진행 중일 때 네 밑줄이 각기 시작. 원본의 본문 표시는 유지하며 압력·리듬 관계를 엮을 여지

관찰 근거: `tmp/brush-refinement/manager-original-{home,about,reading}-1440.png`, `manager-original-home-nav-detail.png`, `original-about-motion.json`. 원본 자체의 장점을 보존하고 실제 개선 범위만 국소화.

## 실제 비교

개발 서버의 [`/test/brush-refinement`](http://localhost:3210/test/brush-refinement). 현재 원본·압력과 들림·마른 덧획을 실제 Home·About·`용기` 본문에서 전환. 큰 화면에서는 원본과 나란히, 작은 화면에서는 한 화면씩 비교. 상단 도구는 실험 제어용이며 블로그 디자인의 일부가 아님.

| 후보 | 바뀌는 부분 | 유지하는 부분 |
| --- | --- | --- |
| 압력과 들림 | 원본 계열의 압축된 몸통·불규칙한 마른 꼬리, 결을 따라가는 유한 전개 | 원본 로고·서체·표면·제목·카드·본문·프레임의 최종 형태 |
| 마른 덧획 | 원본 홈 획 위 별도 호환 래스터의 짧은 회수 접촉 | 원본 주 획과 같은 실제 페이지 구성 |
| 두 후보 공통 | 원본 4면 프레임의 한 번 전개, 실제 밑줄 래스터의 메뉴 선택·About 리듬, 본문 밖 작은 읽기 위치 | 로고·메뉴·문자의 독립 가독성과 원본 문구·사진·본문 폭 |

실제 `HomePageContent`·`AboutMe`·`Header`·`Footer` 재사용. 글은 실제 MDX·기존 본문 매핑·Giscus를 포함하는 공통 `PostPageContent` 사용. 기존 호출은 원래 기본값 유지. [통합 범위와 기술 한계](integration.md).

## 판단과 남은 한계

실제 최종 비교 화면:

![압력과 들림 실제 비교 화면](evidence/comparison-pressure.webp)

![마른 덧획 실제 비교 화면](evidence/comparison-afterstroke.webp)

- 앞선 8개 레이아웃과 4개 다른 재료 안은 모두 사용자 탈락 기록으로 보존
- 이번 V1·V2 파생 획도 원본의 잔모를 잃거나 별도 밑줄로 보여 재작업
- V3는 원본과의 재료 연속성 확인. 정적 모바일 강화 강도는 압력 안이 약하고 덧획 안은 매우 약하다는 별도 검토자의 판단 유지
- 완성 화면에서 보이지 않았던 넓은 마스크 계단을 실제 부분 재생에서 발견하여 전진면 재작업
- 배치·문구 보존과 조작 검증은 미학적 강화의 증명으로 사용하지 않음
- 두 후보 모두 사용자 채택 전 상태. 큰 독창적 도약이나 최종 성공으로 확정하지 않음

## 원본·실패·검토 기록

- [범위와 긍정 제약](brief.md), [실제 원본 화면과 측정](baseline.md)
- [반복·탈락과 V3 정적 후보](iterations.md)
- 생성 참조·프롬프트: [V1](asset-prompts.md), [V2](asset-prompts-v2.md), [V3](asset-prompts-v3.md), [실제 자산 실측](asset-manifest.json)
- [아트 담당의 붓 해부·직접 검수](brush-direction.md)
- [별도 검토자의 브랜드 연속성·부분 재생·읽기 검토](visual-review.md)
- [기본값 보존 측정](default-behavior-check.json), [추가 작은 폭 검사](layout-check.json), [OS 모션 감소 검사](reduced-motion-check.json)
