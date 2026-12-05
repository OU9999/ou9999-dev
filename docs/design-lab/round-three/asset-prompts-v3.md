# 붓 수정 프롬프트 v3

최종 상태: 아래 두 WebP를 실제 비교 화면에 연결하고 정적·부분 재생 검토 완료. 사용자 채택 전 후보. 실패·남은 한계는 [별도 검토](visual-review.md)에 보존.

2026-10-31 · built-in image_gen. 실패한 파생 형태를 참조에서 제외하고 실제 원본 home PNG만 참조. v2의 압력 획은 매끈한 큰 갈래가 남아 제외, 덧획은 본체와 겹치는 배치가 개선됐지만 밝은 닫힌 끝과 U곡선이 남아 중간 후보로 보존.

## pressure-lift-v3

- 저장: `public/imgs/brush-refinement/pressure-lift-v3.webp`
- 참조: 기존 home-brush-hard-chalk-steel-v1.png만 사용
- 원본: /Users/ou9999/.codex/generated_images/01a191f8-960a-71c0-a654-cdb5a7984872/exec-8093d486-a191-43a6-ab39-3d00f7286ee7.png
- 생성 시점: 원본 문맥의 정적·모션 검토 전 후보. 최종 검토 결과는 위 상태·별도 기록 참조

```text
Use case precise-object-edit. Edit the ATTACHED ORIGINAL OU BLOG HARD CHALK BRUSH itself. Preserve its single brush stroke identity, neutral soft gray-white color, transparency, bounding box, pressed left end, and upward horizontal gesture. This is a restrained material refinement, not a new design genre. Keep about 80 percent of the original silhouette and original fine dry grain. Change the rightmost third so its negative gaps and long trailing filaments are more expressive: many VERY FINE individually broken dusty bristles, ragged lengths, transparent pinholes and scattered chalk dust tapering to almost nothing. Do NOT form a small set of big solid comb teeth; no clean blades, no clean repeated tips, no smooth lobes, no noodle-like ribbons. Preserve the original narrow parallel dry fibers throughout the left body too, with modest uneven pressure variations instead of a flat opaque white fill. Flat dry hard chalk / gouache with soft translucent pigment, absolutely NO raised oil-paint relief, wet smears, polished lines, ink, pencil or vector appearance. One existing stroke only; no text/logos, paper, opaque background, extra marks or border. True transparent landscape canvas. Keep complete stroke and transparent margins, same optical scale as reference.
```

## return-pass-v3

- 저장: `public/imgs/brush-refinement/return-pass-v3.webp`
- 참조: 기존 home-brush-hard-chalk-steel-v1.png만 사용
- 원본: /Users/ou9999/.codex/generated_images/01a191f8-960a-71c0-a654-cdb5a7984872/exec-044166a2-b7e7-4645-93cb-1009d8a82b0f.png
- 생성 시점: 원본 문맥의 정적·모션 검토 전 후보. 최종 검토 결과는 위 상태·별도 기록 참조

```text
Use case stylized-concept. The attached image is a STRICT material reference from the existing OU blog, NOT something to reproduce as a broad stroke. Generate a new secondary trace made of a few sparsely connected and disconnected VERY FINE dry chalk bristle fragments from the SAME brush. Neutral muted gray-white chalk dust on TRUE TRANSPARENT canvas. Thin shallow upward diagonal gesture from lower left (fading) toward upper right (dry contact), footprint about 12 to 15 times wider than high. The trace must consist of scattered hairlike filaments and irregular broken dry feathery clusters with many long EMPTY transparent gaps; maximum 20 percent pigment coverage inside its overall footprint. Both ends feather into dry dust. At the RIGHT there must be several tiny interrupted angular dusty bristle traces, NOT a filled starting head, NO circle, NO round dot, NO white blob, NO flat cap. Across the middle NO continuous smooth line or ribbon backbone. No consistent underline curve or U shape; irregular sparse diagonal bristle remnants only. Actual scanned flat chalk pigment grain, not relief/oil paint, wet ink, sumi, watercolor, pencil, vector lines or typography. One thin trace only, with generous transparent margins. Do not include the reference's broad main stroke, no text, logos, objects, background, paper or glows.
```
