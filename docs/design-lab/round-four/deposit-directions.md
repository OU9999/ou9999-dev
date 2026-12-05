# 접촉 뒤에 남는 안료의 세 방식

2026-10-31 착수·2026-11-01 검수 · `motion_materials` 담당. 실제 원본 home·About raster를 유지한 시간 전개 가설. 새 paint·색·서체·레이아웃 제작 없음.

## 공통 계약

- `src/components/brush-motion-study/deposit-masks.tsx`만 구현 소유
- `BrushMaskProps`: id·progress 0…1·width·height·vertical
- 숫자 progress 하나에서 결정되는 SVG luminance mask, 자체 시계·rAF·Motion actor 없음
- 0단계 paint 비어 있음, 1단계 전체 원본
- 실제 안료·모결·빈틈은 원본 PNG가 결정. SVG는 접촉과 누적의 공개 영역만 제어
- 논리 x축은 획의 길이, y축은 폭. 세로는 축 교환으로 동일 원리 적용
- 마지막 순간 full rect 교체 대신 조밀한 잔모가 먼저 도착하고 미세 틈의 settle이 연속으로 완료

## 세 가설

| 방식 | 전개 중 남는 흔적 | 기존 전진면과의 차이 |
| --- | --- | --- |
| 마른 끊김 `DrySkipMask` | 진행한 뒤에도 길고 가는 미착색 틈이 잠시 남고 재접촉으로 이어짐 | 진행 경계 뒤의 결손이 독립된 시간으로 유지 |
| 종이결에 걸림 `GrainCatchMask` | 실제 원본의 명도×alpha로 나눈 안료 조각이 작은 접촉 시차로 붙음 | 이미 지나간 영역의 실제 안료 밀도에 따른 부착 차이 |
| 짚고 끌기 `DabDragMask` | 비정형 접촉 면이 넓어진 후 끌린 잔모가 세 차례 겹침 | 한 번의 연속 wipe 대신 눌림·끌림·다음 접촉의 누적 |

마른 끊김은 약 100개 가는 진행 섬유 위에 30개 건조 결손 묶음. 결손은 각각 세 개의 가는 파편으로 나뉘며, 붓이 지나기 전에는 아무 것도 가리지 않고 지나간 뒤의 안료만 덜 남김.

종이결의 초기 768개 섬유는 32×24 행·열이 보여 스캔 줄처럼 읽힘. 640개 비정형 군집으로 바꿔도 생성된 가로 긁힘과 흐린 복제 인상이 남아 두 절차 모두 제외. 최종은 생성 선과 넓은 gradient를 제거하고 **원본 PNG의 명도×alpha**를 안료 밀도의 대용값으로 사용. 세 밀도 filter와 작은 접촉 시차만 적용하여 원래 안료 조각이 남는 방향으로 변경. 실제 종이 높이를 측정한 tooth map이나 젖은 안료 모델은 아님.

짚고 끌기는 세 비정형 접촉 패치의 폭을 넓힌 뒤 가는 섬유의 길이를 늘림. 초기 패치의 압력 확대가 윤곽점까지 움직여 이미 놓인 안료 일부가 감소하는 문제가 있어 고정 패치와 넓어지는 접촉 clip으로 수정. 20개 큰 윤곽점은 사선 도장처럼 보여 96개 미세 잔모 경계와 drag별 잔모 시차로 변경. 원형 stamp·새 paint 모양 사용 없음.

## 참고와 해석 경계

Chu 등의 [Detail-Preserving Paint Modeling for 3D Brushes §3.1](https://www.microsoft.com/en-us/research/wp-content/uploads/2010/06/PaintModel_NPAR_2010.pdf)은 압력·방향에 따른 brush footprint와 canvas tooth의 접촉, 반복된 footprint의 누적을 설명. 여기서는 그 접촉·누적 구분만 조형 가설로 참고. 논문의 3D 도구·안료 교환·유체 시뮬레이션을 구현하거나 물리적으로 같은 결과를 보장하지 않음.

## 실제 검수와 남은 한계

- 원본 home PNG·About PNG 직접 열어 확인, 소유 파일 scoped ESLint 통과
- 실제 페이지 p4에서 Home 390px·About 1440px, 약25/50/75% 단계 검수. 실제 range 제어로 선택한 값은 metadata에 보존하며 25/75%는 정확한 고정값으로 주장하지 않음
- Home SVG는 원래272×68 자리, About는224×329.13 자리 유지. About 문구 x484/y208/w540/h240, 가로 넘침0, 제목 opacity1
- 최종 source-density Grain About 50.1%·완성100%도 원래 자리·문구·넘침0 유지, 실제 filter3개 확인
- 별도 검토자는 최종 Grain의 투명 복제·인공 scanline 문제가 크게 해소되었다고 판단. 원본 안료 조각이 붙는 방향으로 이동했지만 .4의 전진면은 단단하고 272px에서는 밀도 시차가 작아 물성 구별이 약함. Raked·Dry보다 우선이라고 볼 근거는 부족한 **조건부 연구안**
- Dab은 끝 털이 개선됐지만 중간 접촉이 찍힌 패치처럼 보이고, 독립된 눌림·끌림의 조형적 전달은 제한적이라는 별도 검토자 판단. 완전한 자연 붓질로 포장하지 않음
- 세 안 모두 사용자 채택 전. 수치 검사를 미학적 성공의 근거로 사용하지 않음

실제 브라우저 증거는 `tmp/brush-motion/deposit-native-home.json`, `deposit-native-about.json`, `deposit-native-refinement.json`, `grain-source-final-about.json`. Native Home의 동일한50%에서는 세 안의 다른 누적 방식 확인. [초기 절차](evidence/deposit-initial-contact-sheet.webp), [군집·잔모 수정](evidence/deposit-cluster-contact-sheet.webp), [최종 Grain 실제 Home](evidence/deposit-source-grain-home.webp), [최종 Grain About](evidence/deposit-source-grain-about.webp).

## 안료 고정·종료 상태 검사

실제 소유 TSX 컴포넌트와 원본 PNG를 SVG로 함께 렌더링하고, Sharp/librsvg alpha를 비교. 내부 filter의 상대경로 이미지도 data URI로 포함하여 검사. 가로·세로 각각 0부터1까지0.05 간격 및0.999를 확인.

- p0: 원본 안료 노출0
- p1: 같은 원본 SVG 기준 alpha 차이0
- 각 단계 사이 alpha3 초과 감소 픽셀0: 이미 놓인 안료를 다시 지우지 않는 누적
- 0.999→1 alpha 차이0: 마지막 순간의 갑작스러운 최종 채움 없음
- Native Chromium 시각 판단과 다른 렌더러의 형식적 검사라는 범위 구분

검사 원본은 `tmp/brush-motion/deposit-math-check.cjs`, [실제 결과](deposit-alpha-check.json)와 [source hash](deposit-alpha-check-source.json)에 보존. 여섯 조합 모두 위 조건 통과하며 source hash가 최종 소유 파일과 동일함을 확인. 브라우저의 재생 속도·FPS를 이 결과로 주장하지 않음.
