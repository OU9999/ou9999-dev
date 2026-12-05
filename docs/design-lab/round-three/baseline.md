# 실제 OU 화면 기준

2026-10-31 · 별도 목업이 아닌 현재 `/`, `/about`, `/p/courage` 캡처. 새 강화안을 비교할 기준.

- 1440×1000 / 390×844, 실제 폰트 로드 후 캡처
- 홈·글은 화면 안의 기존 reveal과 h1 opacity 1 확인
- About는 초기 캡처가 이미지 onLoad 재생 도중으로 드러나 교체. 원래 AboutBrushLayer를 유지하는 기본 렌더에서 큰 획과 네 밑줄 모두 `inset(0%)`인 상태를 명시 대기 후 재캡처. 수정 전후 픽셀 동일성의 근거로 사용하지 않음
- 여섯 화면 가로 넘침 0
- 기존 글·대표 이미지·4면 프레임·음각 OU·타입과 배치 유지
- [실측 JSON](baseline-metrics.json), [붓 해부와 정제 방향](brush-direction.md)

## 홈

![현재 실제 홈 1440px](evidence/original-home-1440.webp)

![현재 실제 홈 390px](evidence/original-home-390.webp)

## About

![현재 실제 About 1440px](evidence/original-about-1440.webp)

![현재 실제 About 390px](evidence/original-about-390.webp)

## 글 읽기

![현재 실제 글 1440px](evidence/original-reading-1440.webp)

![현재 실제 글 390px](evidence/original-reading-390.webp)

읽기 원본에는 별도 붓 진행률 표시 없음. 후속 실험에 포함할 경우 새 UX 요소로 구분.
