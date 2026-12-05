# 원본 계열 붓 자산 생성

초기 두 자산은 정적 검토에서 빗살·별도 밑줄 인상으로 재작업 판정. [v2 수정 프롬프트](asset-prompts-v2.md)는 그 피드백을 반영한 수정 후보이며 사용자 채택 아님.

2026-10-31 · built-in `image_gen` 사용. CLI/API fallback 사용 없음.

참조: 기존 home-brush-hard-chalk-steel-v1.png, about-brush-underline-v1.webp. 원본 덮어쓰기 없음.

## pressure-lift

- 저장: `public/imgs/brush-refinement/pressure-lift.webp`
- 도구 원본: /Users/ou9999/.codex/generated_images/01a191f8-960a-71c0-a654-cdb5a7984872/exec-30aa200d-2599-46d8-acd8-1c4f734d7760.png
- 준비: 투명 여백 정리, 안료 종횡비를 보존한 1600×400 광학 영역 배치, lossless WebP. alpha 유지.

최종 프롬프트:

```text
Edit/derive a subtle sibling brush stroke from the FIRST attached raster reference. This is a material refinement for the SAME existing OU blog brand, NOT a new art direction. First image is the existing home brush; second image is its thin underline showing the same dry pigment. Produce ONE horizontal actual dry gouache / chalk bristle stroke, isolated on genuine transparent background. Preserve the original soft off-white neutral graphite-gray pigment, many parallel negative bristle gaps, broad pressed left body gradually lifting toward the right. Enhance real brush anatomy: gently stacked pressure ridges in the left and middle, torn dry gaps in the lower edge, and a distinctive gently lifted right end with 3 to 5 fine intermittent bristle tails. Same low-key restrained paint, no new letter shape, NO letters, logos, writing, objects, paper, border, gray/black background, shadows, glows, wet ink, pencil or vector-outline appearance. This must be visibly from the same brush as image1. Landscape canvas 1600x400, brush physical footprint approximately x218..1380 y59..350; preserve open transparent margins on every side. Do not copy the underline as another stroke. One main stroke only.
```

## return-pass

- 저장: `public/imgs/brush-refinement/return-pass.webp`
- 도구 원본: /Users/ou9999/.codex/generated_images/01a191f8-960a-71c0-a654-cdb5a7984872/exec-852e40c4-6e88-4e09-9912-cbc4599b9c13.png
- 준비: 투명 여백 정리, 안료 종횡비를 보존한 1600×400 광학 영역 배치, lossless WebP. alpha 유지.

최종 프롬프트:

```text
Create ONE THIN dry return stroke to pair with the FIRST attached original home brush, using exactly its soft neutral off-white dry gouache / chalk pigment and parallel bristle grain. This is a subtle companion within the SAME OU blog brand. SECOND reference shows the existing thin underline material. Output ONLY the new thin companion on TRUE transparent canvas; do not include the broad original stroke. Flat landscape canvas 1600x400. The narrow new mark should occupy x350..1300 and y285..335, with large transparent area above. Actual right-to-left gesture: small softly pressed pigment touch around the right x1250..1300, its thin dry bristles trailing left toward x350..500 in fine broken parallel filaments. Approx 20:1 ink footprint, gently curved organic near-horizontal, lower paint coverage and much thinner than reference1. Same calm dry actual paint, NOT wet ink, sumi, pencil, typography, logo, white rectangle, black background, paper, border, glow, vector outline. No extra marks. Preserve substantial transparent margins; mark lives in lower quarter only.
```
