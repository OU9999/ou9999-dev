# 붓 접촉 동작 독립 검토

## 검토 범위

- 검토 대상: `/test/brush-motion`의 현재 전진면과 여섯 접촉 동작
- 기준: 동일 원본 PNG가 드러나는 동안의 접촉·압력·붓털·안료 잔류
- 보존 항목: OU 로고, 검정 Mineral, MaruBuri·Cormorant, 기존 구아슈 이미지, 실제 Home 배치
- 독립 검토: 제작자 추천을 받기 전 첫 판정, 제작자에게 약점 전달 후 해당 수정만 재검토
- 담당 범위: 읽기 전용 시각·UX 검토와 이 문서 작성

## 판정

**갈라지는 모끝을 우선 비교 후보, 마른 끊김을 성격이 다른 두 번째 후보로 권장.** 두 안은 272px에서도 접촉 차이가 비교적 잘 남는다. 여섯 시도를 모두 채택할 근거는 부족하다. 사용자의 최종 선택과 Production 적용 결정은 별도다.

| 안 | 실제로 보이는 원리 | 남은 한계 | 검토 의견 |
| --- | --- | --- | --- |
| 현재 전진면 | 거친 하나의 경계가 원본을 순차 노출 | 중기까지 단단한 직선 절단면 | 비교 기준 |
| 갈라지는 모끝 | 길이가 다른 잔모가 먼저 닿고 뒤의 면적이 따라 붙는 전진면 | 완성 가까이에서는 원본 꼬리에 합쳐져 차이 감소 | 가장 명확한 후보 |
| 눌러 돌리기 | 초반 작은 접촉에서 넓은 면으로 확장 | 40~50%의 앞끝이 거의 수직이고 좁은 어두운 띠도 보임. 중기에는 압력 변화보다 clip 전진면이 먼저 읽힘 | 보류. 이름만큼 압력·회전을 설명하지 못함 |
| 비틀어 떼기 | 20% 초반의 비스듬한 접촉과 진행 후의 잔모 | 40~50% 앞끝이 일정한 톱니열처럼 보임. 눌러 돌리기와 구별이 약함 | 보류. 초반 차이를 전체 동작의 성립으로 확대하지 않음 |
| 마른 끊김 | 안료 면의 내부에 검정 틈이 생기며 다시 이어지는 접촉 | 몇몇 긴 가로 틈은 그래픽한 긁힘으로도 읽힘 | 두 번째 후보. 마른 붓이라는 차이가 실제 크기에서도 남음 |
| 종이결에 걸림 | 최종판에서 원본 안료의 조각이 먼저 붙고 뒤의 면이 따라오는 작은 시차 | 40% 전진면은 여전히 단단함. 272px에서는 안료 밀도별 시차가 작아 종이결 부착의 구별이 약함 | 조건부 연구안. 초기 scanline·투명 복제 인상은 크게 개선됐으나 우선 후보로 올릴 근거는 부족 |
| 짚고 끌기 | 몇 번의 겹치는 접촉으로 면이 넓어짐 | 초반의 단단한 면은 도장·스티커 패치로 읽힘. 520px의 큰 앞끝 톱니도 접촉보다 잎 같은 절단 윤곽 | 보류. 서로 다른 접촉이 남는 시간 차이가 더 필요 |

## 같은 단계의 형태 비교

- 사용자 슬라이더의 Home·PageUp으로 20·40·60% 설정. 앱의 공유 숫자 단계 사용
- 20%: 갈라지는 모끝은 가는 여러 잔모, 눌러 돌리기는 넓은 면, 비틀어 떼기는 비스듬한 면으로 초반 차이 확인
- 40%: 갈라지는 모끝과 마른 끊김의 차이가 가장 잘 읽히는 구간. 압력·비틀기는 단단한 앞끝으로 가까워지는 구간
- 60%: 여럿이 원본의 가는 꼬리에 도달해 비슷해지는 구간. 완성 사진만으로 여섯 원리를 판정하기 어려움
- 100%: 실제 재생 종료 후 모두 기존 획으로 보임. 이 시각적 동일성을 중간 동작의 미학적 통과 근거로 사용하지 않음

정지 프레임은 제품이 제공하는 비교 기능의 실제 출력이다. 동작 중 접촉 형태를 읽는 근거로 사용하되, 이 프레임만으로 시간의 자연스러움이나 재생 성능을 주장하지 않는다.

| 증거 | 경로 |
| --- | --- |
| 첫 비교 20·40·60% | `tmp/brush-motion-study/reviewer-desktop-020.png`, `reviewer-desktop-040.png`, `reviewer-desktop-060.png` |
| Grain·Dab 1차 수정 후 같은 단계 | `tmp/brush-motion-study/reviewer-refined-desktop-20.png`, `reviewer-refined-desktop-40.png`, `reviewer-refined-desktop-60.png` |
| Home 520px, 여섯 안 40% | `tmp/brush-motion-study/reviewer-home520-<mode>-040.png` |
| Home 272px, 여섯 안 40% | `tmp/brush-motion-study/reviewer-home272-<mode>-040.png` |
| Grain 최종판, 실제 Home 520·272px의 20·40·60% | `tmp/brush-motion-study/reviewer-final-grain-home520-20.png` 등 `reviewer-final-grain-home<520\|272>-<20\|40\|60>.png` |

`<mode>`: `raked-bristles`, `pressure-roll`, `lift-turn`, `dry-skip`, `grain-catch`, `dab-drag`.

## 실제 유한 재생과 크기 차이

- 실제 브라우저: Ego TaskSpace 12의 전용 p2만 사용
- 화면: 1440×1100, 390×844. 실제 Home 획의 520px·272px 비교
- 방법: 선택한 실제 Home에서 0% → 이어서 재생 → 진행 중 캡처 → 재생 종료 확인. 여섯 안 모두 두 크기에서 수행
- 원본 정체성: 진행 중에도 OU 로고·기존 프레임·검정 Mineral·서체·기존 구아슈 썸네일의 시각적 보존
- 크기 차이: 520px에서 모끝과 틈의 세부가 선명하고, 272px에서 압력·비틀기 차이와 약한 종이결이 축소됨
- 잔존 차이: 갈라지는 모끝의 긴 잔모와 마른 끊김의 내부 틈은 272px에서도 확인
- 종료 관찰: 시작부터 끝까지 유한 재생 후 100% 정지. 관찰한 끝부분에서 큰 면적이 한 번에 덮이는 급격한 채움은 발견하지 못함
- 성능 한계: 영상·프레임 성능 계측 없음. 부드러움이나 일정 FPS 보장으로 해석 금지

| 실제 Home 재생 증거 | 화면에 표시된 진행 단계 |
| --- | --- |
| `reviewer-home520-live-raked-bristles.png` | 38% |
| `reviewer-home520-live-pressure-roll.png` | 50% |
| `reviewer-home520-live-lift-turn.png` | 49% |
| `reviewer-home520-live-dry-skip.png` | 30% |
| `reviewer-home520-live-grain-catch.png` | 27%, 재작업 중간 버전 가능성. 최종 판정 근거에서 제외 |
| `reviewer-home520-live-dab-drag.png` | 27% |
| `reviewer-home272-live-raked-bristles.png` | 94%, 종료 근처의 자료. 40% 형태 비교 자료와 분리 |
| `reviewer-home272-live-pressure-roll.png` | 43% |
| `reviewer-home272-live-lift-turn.png` | 41% |
| `reviewer-home272-live-dry-skip.png` | 41% |
| `reviewer-home272-live-grain-catch.png` | 51%, 원본 안료 cohort 재작업 전 |
| `reviewer-home272-live-dab-drag.png` | 39% |
| `reviewer-final-grain-home520-live.png` | 32%, 최종 원본 안료 cohort |
| `reviewer-final-grain-home272-live.png` | 51%, 최종 원본 안료 cohort |

경로 접두사: `tmp/brush-motion-study/`. 모든 시각 판정 자료를 `view_image`로 직접 확인. 캡처 명령의 목표 단계와 저장 시점 사이의 지연이 있어, 실제 재생 비교에는 이미지에 표시된 단계를 사용. 서로 다른 실제 재생 캡처를 같은 시점으로 간주하지 않음.

## 수정 이력과 검토 경계

- 첫 Grain: 평행 가로선과 투명 복제 인상 지적
- Grain 1차 수정: 비정형 군집으로 변경 후 20·40·60%, 실제 Home 520·272px 재검토. 작은 크기의 scanline·희미한 면 인상 잔존
- Dab 1차 수정: 가는 fringe 추가 후 앞끝 일부 개선. 단단한 초반 패치와 큰 톱니의 한계 잔존
- Pressure·Lift: 중기 절단면 한계 제작자에게 전달. 제작자도 중기 형태 한계 인정. Lift의 극말미 잔류 수정과 중기 미학 판단 분리
- Grain 최종 수정: 생성한 가로 섬유·gradient 제거 후 원본 PNG의 안료 밀도별 세 단계로 변경. reload 후 실제 Home 520·272px 각각 20·40·60%, 유한 재생, 종료까지 재검토
- Grain 최종 관찰: 투명 복제·인공 가로 scanline 인상 크게 개선. 20%의 작은 안료 조각, 40%의 면, 60%의 원본 잔모로 연결. 다만 중기에는 여전히 접촉면의 전진이 먼저 읽히며, 작은 크기에서 종이결에 걸리는 원리는 미세함
- Grain 최종 버전 확인: 해당 paint 안의 `actual-grain-0/1/2` filter와 원본 안료 사용 확인. filter의 개수는 버전 식별 근거이며 미학적 통과 근거와 분리
- 최종 검토 소스 SHA-1: `bristle-masks.tsx` = `68410ba0304ef648f17354f2261691c82ffbd070`, `deposit-masks.tsx` = `0e463d87fcdd2f3a85f207612c7db8ed2039a207`
- About의 여섯 안 전체 독립 시각 판정·성능 계측: 이 문서의 직접 검토 범위 밖. 팀의 별도 검증 결과 참조

개수, 버튼 동작, 동일 원본 복귀는 기능 검수 항목이다. 접촉 원리의 구별과 붓질스러움은 위 시각 관찰로 별도 판단한다.
