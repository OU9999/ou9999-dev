# 기술 썸네일 교체 지시문

구현 계획 P7 전용. 계획 작성 시점의 이미지 생성 없음. 실제 실행에서는 `gouache-thumbnail`·`imagegen` 스킬을 읽고 적용.

## 1. 교체 대상과 산출물

| 글 slug | thumbnail 키 | header 교체 | OG 교체 |
| --- | --- | --- | --- |
| id-ocr | ocr | `public/imgs/header/ocr.webp` | `public/imgs/openGraph/ocr.png` |
| server-action-with-replicate | server-action-with-replicate | `public/imgs/header/server-action-with-replicate.webp` | `public/imgs/openGraph/server-action-with-replicate.png` |
| better-infinite-scroll | infinite | `public/imgs/header/infinite.webp` | `public/imgs/openGraph/infinite.png` |
| dynamic-image-placeholder | dynamic-image-placeholder | `public/imgs/header/dynamic-image-placeholder.webp` | `public/imgs/openGraph/dynamic-image-placeholder.png` |
| blog-app-router | blog-app-router | `public/imgs/header/blog-app-router.webp` | `public/imgs/openGraph/blog-app-router.png` |

- 원문: `content/posts/<slug>.mdx`, 영어판: `content/posts/en/<slug>.mdx`
- 두 locale은 같은 thumbnail 키 공유. 원본 5개 생성으로 10개 글에 반영
- 이번 실행 프롬프트는 위 이미지와 파생 산출물 교체를 명시적으로 승인
- 유지: `courage`, `essay`, 본문 스크린샷·기술 다이어그램·MDX 내용
- 생성 요청: 16:9 가로, 3840×2160 지향. 실제 도구 출력 해상도는 별도 확인
- 변환 계약: header WebP 3840×2160, OG PNG 1200×630

## 2. 공통 아트 디렉션

1. 각 한국어 글 전체를 읽고 아래 Source beat와 충돌이 없는지 확인. 내용이 바뀌었다면 의미만 조정하고 장면의 간접성 유지
2. `.agents/skills/gouache-thumbnail/SKILL.md`의 **고정 프롬프트 블록 전체**와 아래 이미지별 블록을 합쳐 개별 호출
3. 공통 팔레트: Blue Steel 다섯 강조색 + 중성 흑연색 그림자. 따뜻한 종이색 추가 제외
4. 불투명 무광 안료·불규칙한 면·마른 붓 가장자리. 반짝이는 표면·금속 테두리·유리 패널·입체 렌더 표현 제외
5. 인물 없는 구성. 글자·숫자·로고·UI·연결도·워터마크 제외
6. 이미지마다 구체적인 단서는 하나, 배경의 빈 면은 약 1/3 이상을 출발점으로 유지
7. 다섯 이미지를 같은 원·같은 흰 사각형의 반복으로 만들지 않음. 아래 방향·형태·농도 차이 유지
8. 밝은 덩어리는 필요하되 화면 전체가 백색 카드처럼 번쩍이지 않게 중간 명도 안료 면 확보

이 파일의 변수 블록은 기존 스킬의 금지·색상 규칙을 대체하지 않음. 제목을 이미지 안에 쓰거나 기술 아이콘을 새로 추가하는 방식으로 주제를 명료화하지 않음.

## 3. 이미지별 지시문

### A. OCR — 흔적 중 일부를 골라 읽는 장면

- Source beat: 저렴한 기본 OCR 출력에서 필요한 위치·값을 골라내는 과정
- 형태: 평평한 종이 한 장의 일부, 좁게 드러나는 면
- 구성 역할: 선택·집중, 가로 방향, 중간 명도

```text
Source beat: Extracting a useful fragment from an imperfect field of marks with limited means.
Image role: quiet focus and selection.
Indirect translation: A single cool pale sheet lies almost flat within a graphite field. Several broad, irregular, non-letter paint traces cross its surface. A restrained opening in the darker pigment leaves only a narrow portion of the sheet clearly exposed. The selected area feels discovered through subtraction, with no frame drawn around it.
Single situational clue: one partially exposed sheet of paper.
Human framing: no people.
Avoided literal scene: no identity card, photograph, face, magnifying glass, scanner beam, bounding boxes, numbers or readable writing.
Composition: horizontal 16:9; the sheet is cropped by one image edge, with a large quiet graphite area alongside it. Flat painted planes and tactile paper; avoid a centered product shot.
Mood: attentive, sparse, matte and unresolved.
```

### B. 서버 액션 — 떨어진 두 면 사이에 남은 전달 흔적

- Source beat: 클라이언트의 요청을 서버 쪽 처리와 연결하는 과정
- 형태: 좁은 틈을 사이에 둔 두 안료 면, 이어지는 짧은 흔적 하나
- 구성 역할: 연결·거리, 가로 이동, 어두운 바탕

```text
Source beat: A request crossing a boundary before a result can return.
Image role: distance and connection.
Indirect translation: Two broad matte painted fields are separated by a narrow irregular gap. A single dry pigment trace reaches across that gap and loses density as it arrives on the farther field. Let the surfaces remain flat and ambiguous, like two areas of worked paper, without turning them into devices or objects.
Single situational clue: one interrupted trace crossing a gap.
Human framing: no people.
Avoided literal scene: no server, computer, cloud icon, network graph, arrows, glowing connection, generated image panel or text.
Composition: wide 16:9; asymmetrical horizontal movement, a modest pale landing area, and generous dark negative space. Hand-painted discontinuity should be visible at card size.
Mood: quiet transfer, restrained tension, no technological spectacle.
```

### C. 무한 스크롤 — 잠시 드러나는 긴 흐름의 일부

- Source beat: 긴 목록 중 현재 보이는 부분만 유지하는 가상화
- 형태: 화면 밖으로 이어지는 구부러진 띠 하나
- 구성 역할: 흐름·유한한 시야, 대각선, 중간 명도

```text
Source beat: Holding only a small visible portion of a much longer flow.
Image role: continuity beyond the field of view.
Indirect translation: One loose ribbon-like band of matte pigment enters from outside the frame, bends gently through a small exposed area, and disappears beneath a broad dark wash. Only the middle section is sharply articulated; its continuation is implied through pressure and direction, not by repeated objects.
Single situational clue: one partially visible continuous band.
Human framing: no people.
Avoided literal scene: no cards, list rows, scrolling screens, infinite symbol, road markings, tracks, arrows or diagrams.
Composition: wide 16:9 with a quiet diagonal curve and broad untouched areas. The band is painted flat, with uneven opacity and dry edges; no glossy folded 3D ribbon.
Mood: patient movement, temporary visibility, understated depth.
```

### D. 이미지 플레이스홀더 — 먼저 남은 옅은 인상

- Source beat: 완성 이미지 전에 먼저 제공하는 작은 blur 인상
- 형태: 같은 자리의 옅은 밑칠과 밀도가 다른 한 가장자리
- 구성 역할: 예고·드러남, 겹침, 상대적으로 밝은 바탕

```text
Source beat: Giving an early impression of an image before its detail arrives.
Image role: anticipation and gradual emergence.
Indirect translation: An indistinct cool underpainting occupies one side of textured paper. A single more definite edge of the same painted shape emerges from the soft field, as if a later layer of opaque pigment has just begun to settle. Keep the rest as a hazy painterly memory with broken brush edges rather than a digital blur effect.
Single situational clue: one form emerging from its own underpainting.
Human framing: no people.
Avoided literal scene: no stacked image cards, transparent glass panels, landscape thumbnails, loading indicators, software windows or before-and-after labels.
Composition: wide 16:9; a mostly pale cool field balanced by a compact graphite mass, with one deliberate edge and ample quiet paper.
Mood: tentative clarity, delicate but material, matte throughout.
```

### E. App Router — 한 면에서 갈라지는 공간

- Source beat: 페이지 구조와 렌더링 경계를 다시 정리한 블로그 제작
- 형태: 같은 종이 면에서 시작되는 접힘과 그림자
- 구성 역할: 구조·분기, 비대칭 면, 어두운 바탕

```text
Source beat: Reorganizing a space so that several paths can belong to one coherent structure.
Image role: quiet structure and branching possibility.
Indirect translation: A single worked sheet or painted plane forms a few irregular folds. Their shadows separate and converge across the surface without any drawn connectors. Suggest related spaces through the direction of the folds and the differing density of graphite pigment. The form remains a hand-painted abstraction, not an architectural model.
Single situational clue: one folded plane.
Human framing: no people.
Avoided literal scene: no node tree, boxes, UI panels, sitemap, flowchart, arrows, folders, buildings or technical symbols.
Composition: wide 16:9; one off-center structural form, a calm dark field, and small cool pale edges. Avoid perfectly regular geometry and miniature 3D objects.
Mood: ordered but open, reflective, sparse and tactile.
```

## 4. 생성·선택·변환

- 처음에는 이미지별 1개 후보 생성, 육안 탈락 사유가 있는 이미지에만 명확한 수정 지시로 재생성
- 새 구도 생성이므로 기존 기술 UI를 유지하라는 편집 지시를 넣지 않음
- 참고 이미지를 도구에 전달한다면 먼저 `view_image`로 확인하고 역할을 재료감 참고로 제한
- 생성 도구가 반환한 실제 로컬 파일을 작업 디렉터리에 복사. 임의의 도구 출력 경로를 추측하지 않음
- 최종 원본: `tmp/gouache-thumbnails/<key>-source.png`

변환 예시:

```bash
node .agents/skills/gouache-thumbnail/scripts/convert-thumbnail.mjs \
  --input tmp/gouache-thumbnails/ocr-source.png \
  --key ocr
```

나머지 4개도 해당 키로 개별 실행. 전체 교체 후 `pnpm generate` 또는 generate를 포함한 최종 `pnpm build` 실행.

## 5. 육안 합격 기준

| 항목 | 통과 | 탈락 |
| --- | --- | --- |
| 주제 표현 | 관계·거리·흐름을 암시하는 단서 하나 | 글의 기능을 UI·아이콘·여러 도구로 설명 |
| 재료 | 평평한 안료 면·불균일한 가장자리 | 유광·금속·3D 제품 이미지 같은 음영 |
| 인물·문자 | 인물 없음·문자 없음 | 얼굴·읽히는 기호·로고·워터마크 |
| 팔레트 | 중성 흑연색 + Blue Steel | 따뜻한 종이색·금색·고채도 청록·보라 |
| 카드 축소 | 작은 크기에도 중심 형태 식별 | 미세한 입자만 남거나 형태 소실 |
| 시리즈 | 형태·방향은 다르고 물성은 통일 | 모두 같은 원형·같은 창·같은 밝기의 복제 |
| 페이지 연결 | UI 위에 자연스럽게 놓이는 무광 그림 | 밝은 이미지 프레임 자체가 과도하게 발광하는 인상 |

작업 기록에 키별 원본 경로·실제 크기·사용 프롬프트·도구·검수 결과·변환 산출물 기재. 새 이미지를 보지 않고 생성 성공만으로 P7 완료 처리하지 않음.


## 6. 2026-09-05 실행 결과

- 도구: built-in `image_gen`, 이미지별 1회 생성. CLI/API fallback 없음
- 실제 생성 크기: 5개 모두 1672×941. 원생 4K가 아니며 변환 스크립트에서 3840×2160으로 확대·맞춤
- 파일: `tmp/gouache-thumbnails/<key>-source.png`; 최종 WebP·OG는 1절 경로
- 전체 실제 프롬프트: `tmp/gouache-thumbnails/prompts.json`; 고정 블록과 이 문서의 이미지별 블록 결합
- 육안 검수: 5개 모두 얼굴·글자·UI·기술 아이콘 없음, 무광 안료·마른 붓 가장자리와 각기 다른 면·흐름·접힘 확인
- 카드 검수: [최종 전체 목록](../../.playwright-cli/design-final-home-1440-full.png)
- `courage`, `essay`, 본문 이미지·MDX 유지
- placeholder: 기존 생성기로 5개 키만 갱신, 최종 build에 포함

생성 원본 경로의 공통 디렉터리:
`/Users/ou9999/.codex/generated_images/01a0715e-3550-79b0-93b0-05b26b889df3/`

| 키 | 도구 반환 원본 파일 |
| --- | --- |
| ocr | exec-515f7150-a7b6-4373-b793-4572465a25a2.png |
| server-action-with-replicate | exec-7da938fa-2d38-413a-a5f3-30f085282e7b.png |
| infinite | exec-42759146-268f-4cf9-b674-649432a63115.png |
| dynamic-image-placeholder | exec-eff834af-242f-48d2-86b5-ba01ee15e80f.png |
| blog-app-router | exec-e67156aa-675b-46e6-b18b-b58cc2b2be15.png |
