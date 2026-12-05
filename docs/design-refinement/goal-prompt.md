# 디자인 개선 골 프롬프트

> 첫 개선 B의 실행 기록. 2026-09-06 붓질 재통합 C는 [후속 설계](./brush-integration-direction.md)와 [C 결과](./brush-integration-results.md) 참조. 현재 시각 기준은 `DESIGN.md`.

## 실행 설정

- 프로젝트: `/Users/ou9999/Documents/My Project/simple-blog`
- 모델: `gpt-5.6-luna`
- 추론 강도: `max`
- 작업 모드: 구현 가능한 일반 모드
- 이 문서는 실행 준비물. 작성 시점에 구현 goal 등록·모델 전환·코드 변경 없음

모델과 추론 강도는 실행 세션의 선택 UI에서 설정. 프롬프트에 이름을 적는 것만으로 실제 모델이 바뀌지는 않음. Codex CLI에서는 `/model`, 설정 확인은 `/status` 사용 가능. [공식 명령 안내](https://learn.chatgpt.com/docs/developer-commands)

2026-09-05 로컬 `codex debug models --bundled`에서 `gpt-5.6-luna`와 `max` 지원 확인. 이는 로컬 카탈로그 확인이며 별도 실행 세션의 계정 접근 권한까지 검증한 것은 아님.

## 붙여 넣을 프롬프트

아래 코드 블록 전체를 goal 입력란에 붙여 넣거나, 설정을 마친 새 구현 세션에 전달.

```text
이 프로젝트의 블로그 디자인 개선을 하나의 goal로 등록하고, 구현과 검증까지 완료해줘. 이미 동일한 goal이 등록되어 있다면 그 goal을 이어서 수행해줘. 별도 토큰 예산은 지정하지 않는다.

프로젝트: /Users/ou9999/Documents/My Project/simple-blog
실행 모델: gpt-5.6-luna
추론 강도: max

목표는 현재 블로그를 우아하고 절제된 다크 에디토리얼로 다듬는 것이다. 중성 흑연색 표면, Maru Buri 본문, Cormorant Garamond 브랜드, 구아슈 붓질의 정체성을 유지하면서 장식의 반복·크기·배치와 정보 위계를 정리하고, 확인된 반응형·가독성 결함을 해결해줘.

먼저 AGENTS.md가 연결한 프로젝트 규칙과 docs/design-refinement/implementation-plan.md를 읽어줘. 검증 시 verification.md, 이미지 작업 시 asset-prompts.md를 같은 디렉터리에서 읽어줘. 계획서에 감사 결과와 구현 위치를 옮겨 두었으므로 이전 대화나 .progress 파일이 없어도 실행할 수 있다.

계획서 P0–P8을 순서대로 구현해줘. 각 단계는 수정 → 해당 검증 → 진행 기록 갱신 후 다음 단계로 이동한다. 완료한 단계의 조사와 테스트를 이유 없이 반복하지 말고, 실패·후속 수정·회귀 우려가 있을 때 필요한 범위만 다시 확인해줘.

이번 요청은 계획서 범위의 로컬 구현, DESIGN.md 갱신, 테스트 실행, 아래 이미지 5개와 파생 산출물의 교체까지 승인한다.
- public/imgs/header/ocr.webp
- public/imgs/header/server-action-with-replicate.webp
- public/imgs/header/infinite.webp
- public/imgs/header/dynamic-image-placeholder.webp
- public/imgs/header/blog-app-router.webp
- 위 5개 키에 해당하는 public/imgs/openGraph/*.png 및 생성된 blur placeholder

기존 courage·essay 이미지와 글 본문·제목·날짜·slug·공개 여부는 보존해줘. 디자인용 문구와 접근성 라벨은 한국어·영어를 함께 수정할 수 있다. PR·push·merge·배포는 이번 goal에 포함하지 않는다. 기존 사용자 변경을 보존해줘. feat/design-refinement 별도 브랜치에서 gpt-5.6-luna / max 에이전트들의 소유 파일을 분리해 병렬 구현하고, 주 에이전트가 디자인·이미지·통합 검증을 맡아줘. 변경 전 SHA fe61a53을 고정한 A 환경과 최종 작업 브랜치의 B 환경을 같은 경로·locale·뷰포트로 비교할 수 있는 로컬 대시보드도 제공해줘.

디자인 기본값과 수정 파일은 implementation-plan.md를 따른다. 기존 DESIGN.md에서 바뀌어야 하는 항목은 계획서의 변경표를 먼저 적용하고 구현과 일치시켜줘. 디자인을 다시 처음부터 탐색하거나 선택지를 나열하며 멈추지 말고, 계획서의 기본안을 사용해줘. 수치 조정이 필요하면 명시된 범위 안에서 조정하고 화면 근거를 기록해줘.

이미지는 gouache-thumbnail과 imagegen 스킬을 사용해 이미지별 개별 생성·육안 검수·변환까지 수행해줘. 계획서에 적힌 5개를 실제 교체해야 완료다. 이미지 도구가 없거나 실패하면 가능한 코드 작업을 계속하고, 이미지 단계는 미완료로 남겨 정확한 원인을 보고해줘. 임의의 API 결제 경로나 코드로 그린 대체 이미지를 사용해 완료로 처리하지 말아줘.

완료 조건은 다음을 모두 만족하는 것이다.
1. P0–P8의 필수 작업과 verification.md의 필수 검증 통과.
2. 한국어·영어 소개의 320·390·768·1024·1440px 화면에서 문장 잘림 해소.
3. 헤더 사각 붓 프레임과 푸터의 늘인 붓 띠 제거, 본문 뒤 강한 장식 부재, 홈의 주요 붓 자국 유지.
4. 모바일 홈 첫 글 노출, 제목·메타데이터·인용문의 위계, 코드 서체, 태그 탐색과 대비 개선.
5. 댓글 전용 무채색 테마 구현과 실제 iframe을 이용한 로컬 통합 검증. production 원격 배포 검증은 범위 밖임을 명시.
6. 기술 썸네일 5개·OG·placeholder 갱신과 최종 화면 검수.
7. pnpm lint, pnpm build 통과 및 변경 화면의 브라우저 검증 증거 확보.

작업 중 파일·완료 항목·실패 원인·다음 행동은 progress-log 스킬로 .progress/<작업일>/design-refinement.md에 기록해줘. 컨텍스트가 줄어들면 이 기록과 계획서에서 미완료 단계부터 이어가줘. 미해결 필수 항목이 남아 있으면 goal을 완료했다고 보고하지 말아줘.

최종 답변에는 바뀐 사용자 경험, 해결한 결함, 실제 통과한 검증, 변경 전후 화면 경로, 남아 있는 외부 검증 사항을 간결하게 정리해줘. 계획 제안으로 끝내지 말고, 승인된 구현과 검증을 끝내줘.
```

## 문서 구성

- [구현 계획](implementation-plan.md): 기본 디자인 결정, 단계별 파일·작업·완료 기준
- [검증 명세](verification.md): 화면 행렬, 자동 측정 예시, 정적 빌드·댓글 검증
- [이미지별 지시문](asset-prompts.md): 기술 썸네일 5개 장면·검수·산출물

프롬프트는 목표·범위·완료 조건에 집중하고, 상세 구현값을 문서로 분리. [GPT-5.6 계열 공식 프롬프팅 가이드](https://developers.openai.com/api/docs/guides/prompt-guidance-gpt-5p6)의 중복 축소·명시적 완료 조건 원칙 참고. 세부 디자인 수치와 작업 순서는 이 저장소를 조사해 정한 제안.
