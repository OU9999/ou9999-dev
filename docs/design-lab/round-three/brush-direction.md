# 기존 붓질의 압력과 끝을 다듬기

## 기준을 다시 고정

사용자가 원하는 대상은 자신의 현재 블로그 안의 붓질. 앞선 레이아웃 여덟 개와 별도 시각 시스템 네 개는 이 목표의 성공으로 취급하지 않음.

이번 비교의 고정 요소:

- 음각 O·U가 있는 원본 붓 로고
- 검정 Mineral Wash와 중성 소프트 화이트
- Maru Buri·Cormorant Garamond
- 기존 구아슈 대표 이미지·원문·카드 배열·읽기 폭
- 실제 래스터 4면 헤더·푸터 프레임
- About의 원본 세로 붓, 4개 단어의 가는 붓 밑줄

## 직접 본 원본의 해부

| 원본 | 관찰 |
| --- | --- |
| `public/imgs/header/home-brush-hard-chalk-steel-v1.png` | 1600×400, true alpha. 왼쪽의 넓은 압력 면, 약간 올라가는 흐름, 오른쪽 평행 붓털의 빈틈과 마른 끝. 최대 alpha 211 |
| `public/imgs/header/ou-symbol-negative-space-v1.webp` | 서로 다른 두 횡획이 검정의 O·U를 남기는 구조. 새 글자로 다시 그리지 않음 |
| `public/imgs/about/about-brush-left.png` | 620×911, true alpha. 세로로 갈라지는 긴 붓털과 안료 결. 기존 UI에서는 grayscale·brightness와 하단 82% 이후 fade |
| `public/imgs/header/header-brush-frame-desktop-v1.webp` | 얇은 안료가 네 면을 감싸며 모서리의 끊김과 안쪽 투명 영역 유지 |
| `public/imgs/about/about-brush-underline-v1.webp` | 1047×39, true alpha. 작은 왼쪽 접촉에서 오른쪽으로 옅어지는 가는 획. 실제 강조 높이 3px·paper 68% |

홈의 실제 paint는 대략 x218–1380, y59–350에 집중. 전체 이미지 폭을 늘리는 것만으로 붓이 커졌다고 판단하면 투명 여백까지 함께 커짐. 새 파생 획도 동일 4:1 캔버스와 비슷한 광학 영역을 기준으로 비교.

## 비교할 두 정제

### 압력과 들어 올리는 끝 — pressure

- 기존 초크·마른 흰 안료의 재료 유지
- 한 획의 눌린 몸통과 긴 붓털 빈틈, 들어 올리는 끝을 더 명료하게 만든 참조 기반 파생 자산
- 미세한 불규칙 경계와 완만한 필압 곡선을 가진 단일 전진면이 이동
- 실제 paint의 알파·균열·마른 가장자리는 래스터가 결정. SVG는 보이는 순서만 제어
- 새 획의 정적 형태가 원본보다 나아지지 않으면 재생 효과만으로 성공 판정하지 않음

### 한 번 더 짚은 마른 결 — afterstroke

- 주 획은 기존 홈 원본 그대로
- 별도로 생성한 호환 가능한 가는 후속 획 한 개만 추가
- 원본 복사·축소·회전으로 두 겹을 만드는 방식 제외
- 첫 획의 압력 이후 짧은 간격을 두고 반대 방향의 재접촉
- 두 자산을 동일 1600×400 좌표 안에서 배치, opacity는 주 획보다 낮게 유지

## 실제 자리와 보존값

| 자리 | 유지하는 값 | 정제 대상 |
| --- | --- | --- |
| 홈 | 부모의 272/440/520px 폭·4:1 비율·opacity 약 0.8 | 파생 paint 또는 원본+별도 후속 paint, 그 결을 따르는 마스크 |
| About 큰 화면 | 224px·620:911·opacity 0.72·하단 82% fade | 원본 세로 안료가 드러나는 전면 |
| About 작은 화면 | 272px·4:1·opacity 0.78 | 홈과 같은 재료 언어의 작은 획 |
| About 강조 | 3px·paper 68%·단어 아래 자리 | 원래 가는 래스터와 마스크의 타이밍 |
| 선택된 메뉴 하나 | 72×12px 자리·aria-current·별도 focus | 작은 벡터 획에서 기존 실제 가는 붓의 질감으로 연결 |
| 헤더 | 실제 래스터 4면 프레임·border8/12px·slice22/52·opacity0.62 | 원본 픽셀 위에만 0.92초의 상→우→하→좌 마스크. 로고·문자는 항상 마스크 밖 |
| 푸터 | 실제 래스터 4면 프레임과 기존 여백 | 정적 원본 유지 |

읽기 본문 위에 질감을 더하거나 모든 링크를 칠하는 방식은 이번 범위에 포함하지 않음. 새 브랜드 버튼·카드·서체·팔레트·마크 없음.

## 구현

- `src/components/brush-refinement/gestures/refined-home-brush.tsx`
- `src/components/brush-refinement/gestures/refined-about-brush.tsx`
- `src/components/brush-refinement/gestures/refined-word-brush.tsx`
- `src/components/brush-refinement/gestures/grain-reveal-mask.tsx`
- `src/components/brush-refinement/gestures/brush-gesture-types.ts`
- `src/components/brush-refinement/gestures/brush-runtime.ts`
- `src/components/brush-refinement/gestures/refined-header-frame.tsx`

선정 후보 자산은 `public/imgs/brush-refinement/pressure-lift-v3.webp`, `public/imgs/brush-refinement/return-pass-v3.webp`. 생성·광학 배치는 상위 담당, 원본과 520px·272px 실제 맥락의 대조는 아트 담당·독립 검수 담당이 각각 수행. V1·V2는 채택하지 않고 실패 근거로 보존.

자산 `Image.decode()`와 nullable 모션 설정을 확인한 뒤 재생. OS의 모션 감소 설정이 명시적으로 false이고 재생이 켜졌을 때만 애니메이션 시작. 두 획은 필요한 두 자산이 모두 준비된 뒤 시작. 초기 장식 SVG는 모션 허용 환경에서 준비 전 감추며, 준비 후 처음부터 진행해 완성 붓이 잠깐 보였다 사라지는 현상 방지.

재생 중 끄기·OS 모션 감소에서는 전체 흰 마스크로 즉시 전환. 자산 오류에서는 기존 홈 붓의 정적 표현으로 복귀. 장식 단위 `noscript` 정적 마크업 보완은 포함하되, 전체 Next 비교 앱의 No-JS 지원은 이번 목표와 검증 완료 범위에 포함하지 않음.

## 실패한 시도와 실제 수정

| 시도 | 실제 판정 | 반영 |
| --- | --- | --- |
| V1 압력 획 | 매끈하고 큰 꼬리 갈래가 기존 잔모를 대신함 | 미채택 |
| V1 후속 획 | 둥근 오른쪽 점과 길고 균일한 곡선이 별도 밑줄로 읽힘 | 미채택 |
| V2 압력 획 | 몸통 기공은 늘었지만 272px 큰 갈래 잔존 | 미채택 |
| V2 후속 획 | 본체와 겹침은 개선됐으나 닫힌 head·U곡선 잔존 | 중간 후보로만 보존 |
| V3 참조 | 실패한 V1/V2를 제외하고 원본 홈 PNG만 참조 | 원래 불규칙 잔모·기공 복귀, 후속 획의 별도 밑줄 문제 해소 |
| 초기 7채널 전개 | 독립 검수의 실제 272px partial에서 14px짜리 둥근 계단·수평 밴드가 드러남 | 폐기 |
| 최종 단일 전진면 | 가로80·세로112 정적 점의 미세 경계, 레이어당 Motion actor1개 | 큰 round-cap·개별 위상차 제거. 모바일 경계 진폭 약1–2px |

단일 전진면의 SVG path는 paint를 새로 그리는 선이 아닌 마스크 경계. 원본 래스터의 실제 안료·알파·빈틈이 그대로 보이고, B는 마스크 방향만 반대로 진행.

## 직접 검수

Ego-browser TaskSpace11 p3, Chromium 1440px·390px 실제 화면. `Emulation.setFocusEmulationEnabled`로 숨겨진 탭의 모션 정지와 실제 페이지 결함을 구별.

| 항목 | 실제 결과 |
| --- | --- |
| 실제 Home·About·읽기 원본 | 로고·4면 프레임·서체·문구·실제 카드와 MDX 확인 |
| V3 520px·272px | 원본 재료 계열 복귀. 정적 강화 폭은 제한적이며 특히 B는 미세함 |
| 단일 전진면 272px partial | actor1개, 진행 transform 확인, 큰 둥근 계단 제거 |
| pressure 중단 | 전진면 actor0·full rect1로 즉시 완성 |
| afterstroke | 원본 main + 별도 V3 return, actor2개·두 번째 역방향 미러 확인 |
| OS reduce fresh | 전진면0·full rect·장식 opacity1·헤더 mask:none |
| cold 280ms 검수 | 준비 중11프레임에서 완성 paint 노출0. 준비 후 초기 dash0부터 진행. 초기 채널 구현의 flash guard 검증이며 contour 변경 후 같은 준비 게이트 유지 |
| cached 검수 | 준비 중20프레임에서 완성 paint 노출0. 위와 같은 준비 게이트 검증 |
| 자산 실패 | A/B 각각 실패 강제 후 기존 홈 붓의 정적 source·actor0·opacity1, 헤더 링크 유지 |
| About 정적 | 세 안 모두 세로224×329.13px·같은5문단·가로 넘침0. 원본620:911·0.72·82%알파 fade 유지 |
| 헤더 중간 단계 | top dash0.066·다른3면0에서 상단만 전개. 로고·메뉴 opacity1 |
| 헤더 완성 1440px | current 대비 4면 border strip33,216픽셀 RGB 차이0. 1320×88·border12·slice52·opacity0.62 |
| 헤더 완성 390px | current 대비 4면 border strip6,432픽셀 RGB 차이0. 342×76·border8·slice22·opacity0.62 |
| 헤더 Off·reduce | CSS mask 자체 none, 원본 정적 프레임 |
| 소유 gesture ESLint | 통과 |

전체 No-JS 프리뷰는 Suspense 스트림과 기존 SSR fade 때문에 검수 화면이 열리지 않는 한계 확인. 원인을 기록하고 범위 확장을 하지 않음. 전체 앱의 No-JS 지원 완료로 주장하지 않음.

## 시각적 판단의 경계

V3는 원본 재료 일관성이 돌아온 후보. 정적 이미지 교체만으로 큰 디자인 강화가 입증됐다고 보지 않음. 원래 프레임이 한 번 그려지는 행동, 주 획의 연속 전진면, 선택 하나의 실제 붓결, 조용한 읽기 위치 표시를 실제 페이지 안에서 함께 검토할 대상.

브랜드 연속성·유한 모션·기능 검수와 사용자의 미적 채택은 별개. 이전 실패한 안의 내부 검증 결과를 사용자 승인으로 재해석하지 않음.

## 주요 증거

- `tmp/brush-refinement/art-preflight-{baseline,pressure,afterstroke}-{1440,390}.png` — V1
- `tmp/brush-refinement/art-preflight-v2-{pressure,afterstroke}-{1440,390}.png`
- `tmp/brush-refinement/art-preflight-v3-{pressure,afterstroke}-{1440,390}.png`
- `tmp/brush-refinement/qa-v3-pressure-motion-partial-mobile.png` — 폐기한 7밴드 결함
- `tmp/brush-refinement/art-final-front-partial390.png` — 최종 단일 전진면
- `tmp/brush-refinement/art-final-afterstroke390.png`
- `tmp/brush-refinement/art-header-mask-{mid,full}1440.png`
- `tmp/brush-refinement/art-header-{current,refined}-{1440,390}.png`
- `tmp/brush-refinement/art-final-about-{current,pressure,afterstroke}-1440.png`
