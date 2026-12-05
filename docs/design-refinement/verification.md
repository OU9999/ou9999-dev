# 디자인 개선 검증 명세

> 첫 개선 B의 실행 기록. 2026-09-06 붓질 재통합 C는 [후속 설계](./brush-integration-direction.md)와 [C 결과](./brush-integration-results.md) 참조. 현재 시각 기준은 `DESIGN.md`.

구현 계획 P0–P8의 검증 기준. 이 문서의 코드는 실행 예시이며, 계획 작성 시점에 개선 코드에 대해 실행한 결과가 아님.

## 1. 환경과 증거

- 앱 변경 확인: 로컬 개발 서버
- Giscus 확인: production 빌드의 정적 산출물 + 실제 Giscus iframe
- 브라우저: 프로젝트 `playwright-cli` 스킬 적용, 별도 세션 `design-refinement`
- 캡처: `.playwright-cli/design-refinement-<before|after>-<page>-<width>.png`
- 결과 기록: `.progress/<작업일>/design-refinement.md`
- 기준 URL: 사용 가능한 로컬 포트 기록. 기존 사용자 서버를 종료하거나 포트를 무조건 재사용하지 않음
- 폰트 로딩·이미지 완료·진입 모션 완료 후 캡처. 전체 화면 캡처 전 lazy 이미지가 보이도록 순차 스크롤
- failed network 요청과 화면 결함 구분. Giscus의 “Discussion not found”만으로 스타일 실패 판정 금지

개발 서버 예시:

```bash
pnpm dev --port 3000
playwright-cli -s=design-refinement open http://localhost:3000
playwright-cli -s=design-refinement resize 390 844
```

지속 실행 서버 명령은 각 실행 세션으로 관리. 서버 시작 명령 다음에 브라우저 명령을 같은 blocking shell에 붙이지 않음.

## 2. 필수 화면 행렬

일반 대표 폭: 320×700, 390×844, 768×1024, 1024×900, 1440×1000. 소개 breakpoint 추가 확인: 767·1023·1279·1280px 폭, 높이 900px.

| 화면 | 필수 폭 | 확인 대상 |
| --- | --- | --- |
| `/`, `/en` | 320·390·768·1024·1440 | 헤더·히어로·목록·카드·푸터 |
| `/about`, `/en/about` | 대표 5개 + 소개 breakpoint 4개 | 문장 전체, 1/2열 전환, 장식과 텍스트 분리 |
| `/tags/next.js`, `/en/tags/next.js` | 390·768·1440 | h1·목록 라벨 위계, 태그 링크 |
| `/p/courage`, `/en/p/courage` | 320·390·768·1440 | 제목·본문·인용문·댓글 구획 |
| `/p/server-action-with-replicate`, `/en/p/server-action-with-replicate` | 390·768·1440 | 인라인 코드·pre·h2/h3·긴 제목 |
| `/p/id-ocr` | 390·1440 | 가장 긴 한국어 제목·본문 표 |
| 모바일 메뉴: 홈 ko/en | 320·390 | 라벨·개수 대비·키보드·터치 |
| `/popover`, `/en/popover` | 390 | 별도 운영 메뉴 route의 시각 일치 |
| 실제 댓글 iframe | 390·1440, ko/en | 새 테마·로그인 UI·언어 |
| 이미지 5개 상세 페이지 | 390·1440 | 정상 로딩·형태·해상도·crop |

행렬의 모든 조합은 DOM·오버플로 검사 대상. 모든 조합에서 전체 길이 스크린샷을 저장할 필요는 없음. 핵심 증거: 홈 390/1440, 소개 ko 768·en 320·ko 1440, 카드 목록 1440, 회고 인용문 390/1440, 기술 코드 390/1440, 댓글 390/1440, 이미지 5개가 보이는 목록.

영문 글 제목은 한국어보다 길 수 있음. 실제 번역 문자열을 사용하고 잘림을 막기 위해 내용을 수정하지 않음.

## 3. 수용 기준

| ID | 기준 | 측정·판정 |
| --- | --- | --- |
| V01 | 소개 문장 전체 노출 | ko/en·지정 폭에서 모든 텍스트 Range가 좌우 24px 안전 영역 안. 허용 오차 1px |
| V02 | 반응형 흐름 | 소개 1024px 미만 1열, 이상 2열. 중간 폭에서 텍스트·프로필·링크의 가로 겹침 없음 |
| V03 | 읽기 영역 보호 | 소개 장식 1280px 미만 숨김, 이상에서도 텍스트와 교차 없음. 본문 뒤 새로운 고대비 질감 없음 |
| V04 | 헤더·푸터 절제 | 네 변 붓 프레임·FooterBrush 띠 부재. 로고·nav·footer 링크 정상 |
| V05 | 홈 첫 글 노출 | 390×844 ko/en에서 첫 카드 이미지 상단 y≤460, 제목 전체 하단 y≤760. 스크롤 0·모션 완료 상태 |
| V06 | 정렬·활자 위계 | 홈 h1과 첫 카드 x 차이 ≤2px. 목록 라벨 < 카드 제목 < 홈 h1. h2/h3 크기 구분 |
| V07 | 카드·태그 | 제목 말줄임 없음, 이미지 hover 수직 부상·강한 그림자 없음, 모든 태그가 locale 유지 링크 |
| V08 | 조작과 대비 | 작은 정보 4.5:1 이상, 큰 글자 3:1 이상. 메뉴 44px 버튼, Escape·Tab·focus 복귀·스크롤 잠금 정상 |
| V09 | 코드·본문 | 인라인·블록 실제 monospace, p·li의 본문 크기 일치, pre만 필요할 때 수평 스크롤 |
| V10 | 인용·reduced motion | quote 전체 노출·기본 크기 범위, 모션 감소에서 글·이미지 숨김 없음 |
| V11 | 댓글 통합 | 실제 iframe에 로컬 테마 변수·중성 primary 버튼 적용, ko/en 언어 확인, CSS export·CORS 설정 확인 |
| V12 | 이미지 완료 | 5개 WebP 3840×2160·OG PNG 1200×630, placeholder 최신, 육안 아트 기준 통과 |
| V13 | 통합 품질 | lint·build·diff 검사 통과, route·메타데이터·공개 글 수 보존, DESIGN.md와 구현 일치 |

대비 기준: [W3C Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). 개별 결과를 근거로 사이트 전체 WCAG 인증을 주장하지 않음.

## 4. 재현·측정 예시

### 4.1 소개 텍스트 Range

`scrollWidth === clientWidth`만으로 통과시키지 않음. `overflow-x-hidden`이면 잘린 문장이 있어도 문서 폭이 정상으로 나올 수 있음.

`playwright-cli eval`에 전달할 함수 예시:

```js
() => {
  const lines = [...document.querySelectorAll(
    '[data-testid^="about-copy-statement-"], [data-testid^="about-copy-meaning-"]'
  )];
  if (lines.length !== 5) throw new Error('소개 문장 5개를 찾지 못함');
  return lines.map((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const rects = [...range.getClientRects()].filter(r => r.width > 0);
    return {
      text: element.textContent,
      left: Math.min(...rects.map(r => r.left)),
      right: Math.max(...rects.map(r => r.right)),
      pass: rects.length > 0 && rects.every(
        r => r.left >= 23 && r.right <= window.innerWidth - 23
      ),
    };
  });
}
```

선택자 변경이 필요하면 동일한 실제 문장을 찾도록 갱신. 요소 0개를 통과로 취급하지 않음. 별도로 프로필·아이콘 영역의 겹침과 세로 흐름 확인.

### 4.2 홈 첫 글과 정렬

```js
() => {
  if (window.scrollY !== 0) throw new Error('먼저 맨 위로 이동');
  const hero = document.querySelector('main h1');
  const card = document.querySelector('main article');
  const title = card?.querySelector('h3');
  const img = card?.querySelector('img');
  if (!hero || !card || !title || !img) throw new Error('홈 구조 확인 필요');
  const titleBox = title.getBoundingClientRect();
  const imageBox = img.getBoundingClientRect();
  return {
    viewport: [innerWidth, innerHeight],
    imageLoaded: img.complete && img.naturalWidth > 0,
    imageTop: imageBox.top,
    titleBottom: titleBox.bottom,
    alignmentDelta: Math.abs(hero.getBoundingClientRect().left - card.getBoundingClientRect().left),
    title: title.textContent,
  };
}
```

V05 수치는 390×844에서 판정. 다른 폭은 같은 수치를 강요하지 않고 줄바꿈·가독성 확인. 데스크톱의 큰 이미지 때문에 제목이 첫 화면 밖이라는 이유만으로 모든 여백을 제거하지 않음.

### 4.3 실제 서체·문서 위계

```js
() => {
  const root = document.querySelector('.prose');
  if (!root) throw new Error('기술 글 본문을 찾지 못함');
  const read = (element) => {
    const style = getComputedStyle(element);
    return {
      text: element.textContent?.slice(0, 70),
      family: style.fontFamily,
      size: style.fontSize,
      lineHeight: style.lineHeight,
    };
  };
  return {
    inlineCode: [...root.querySelectorAll('p code')].slice(0, 4).map(read),
    blockCode: [...root.querySelectorAll('pre code')].slice(0, 2).map(read),
    headings: [...root.querySelectorAll('h2,h3')].slice(0, 8).map(read),
  };
}
```

- 코드 fontFamily에서 Cormorant 제외, 실제 monospace 계열 확인
- 최소 한 개 인라인 코드·pre 존재 확인. 빈 배열이면 다른 대표 구역을 선택
- 긴 코드의 가로 스크롤은 의도된 동작. 코드 문자열을 임의로 줄이거나 body 전체 가로 스크롤로 해결하지 않음

### 4.4 대비

- 단색 메뉴: 브라우저 computed color의 alpha까지 배경에 합성한 값으로 계산
- CSS `lab()`·`oklch()`는 브라우저 canvas에 색을 칠해 sRGB RGBA로 변환 가능
- 조상 opacity·필터가 있으면 함께 반영. 기본 #070707 대비만 계산하고 질감 위 실제 텍스트 전체를 통과 처리하지 않음
- 작은 메타데이터는 #909090을 출발점으로 하고 실제 위치에서 확인
- 장식선에 텍스트 4.5:1 기준을 잘못 적용하지 않음. focus·선택 상태는 독립적으로 명료하게 유지

### 4.5 모션·이미지 캡처

```js
async page => {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1600); // 실제 진입 모션 안정화
  await page.screenshot({ path: '.playwright-cli/design-refinement-after-home-390.png' });
}
```

전체 길이 캡처 전 viewport 단위로 스크롤하고 각 이미지 `complete && naturalWidth > 0` 확인. 마지막에 상단으로 복귀해 캡처. 지속 요청이 있는 댓글 때문에 `networkidle`만 기다리는 방식은 피함.

모션 감소 확인은 별도 브라우저 상태에서 `page.emulateMedia({ reducedMotion: 'reduce' })` 적용 후 새 탐색. 검증 후 `no-preference`로 복구. 초기 hidden 상태로 남은 이미지·quote·제목 여부 확인.

## 5. 정적 빌드와 댓글 검증

이 저장소는 `output: "export"`. `pnpm build` 산출물은 `out/`이고, `pnpm start`를 일반 Next 서버처럼 실행하는 경로를 검증 계획으로 사용하지 않음. [Next.js static export](https://nextjs.org/docs/app/guides/static-exports)

```bash
pnpm lint
pnpm build
pnpm design:ab:start
```

A/B 서버는 기존 Node.js 도구로 실행하며 추가 의존성 없음. A 3100, B 3101, 비교 대시보드 3102. 자세한 사용법은 [A/B 실행 안내](./ab-comparison.md). 확장자 없는 글·태그 경로와 실제 404 응답 확인.

### V11 상세 절차

1. `out/styles/giscus-mineral.css` 존재와 `http://127.0.0.1:3101/styles/giscus-mineral.css`의 CSS 응답 확인
2. 빌드된 ko/en 글 페이지 방문. production 조건으로 script·실제 `https://giscus.app/` iframe이 생성되는지 확인
3. 테마 URL이 현재 호스트 기준인지 확인. 로컬·preview에서 production 고정 URL을 요청하면 실패
4. 로컬 정적 서버는 `vercel.json` 헤더를 자동 적용하지 않음. 로컬 서버에 해당 CSS CORS 응답을 제공하거나, 브라우저 테스트에서 **CSS 전달만** 아래처럼 모의하고 구분 기록
5. 실제 iframe의 main computed CSS 변수·로그인 버튼 색·캡처 확인. 비슷하게 만든 가짜 댓글 DOM은 대체 검증 불가
6. 한국어·영어 script `data-lang`과 iframe 표시 확인
7. 댓글 작성·반응 제출·로그인 실행 없이 읽기와 스타일 확인만 수행
8. 원격 배포 후 CSS 200·Content-Type·CORS 헤더 확인은 release 작업으로 남김. 로컬 검사로 원격 CDN까지 검증했다고 보고하지 않음

로컬 CSS 헤더를 모의하는 Playwright 예시:

```js
async page => {
  await page.route('http://127.0.0.1:3101/styles/giscus-mineral.css', async route => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        'access-control-allow-origin': 'https://giscus.app',
      },
    });
  });
  await page.goto('http://127.0.0.1:3101/p/courage');
}
```

브라우저가 HTTPS iframe → localhost CSS를 차단하면, 동일 파일을 HTTPS 테마 URL 요청에 fulfill하고 Giscus의 공식 `setConfig.theme` 메시지로 적용하는 **검증 전용** 대안을 사용 가능. 실제 앱의 테마 URL 구현은 변경하지 않음. 이 경우에도 실제 iframe이 로컬 CSS를 해석한 결과와 원래 코드의 URL 설정을 각각 검증하고 모의 전달 사실을 기록. [Giscus theme·message 계약](https://github.com/giscus/giscus/blob/main/ADVANCED-USAGE.md)

실제 iframe 네트워크 자체가 막혀 로딩되지 않으면 V11 미완료. CSS 변수 검사나 캡처 모양만으로 통과시키지 않음.

## 6. 이미지와 빌드 산출물

- 검수 대상 키: ocr, server-action-with-replicate, infinite, dynamic-image-placeholder, blog-app-router
- `sharp(...).metadata()`로 header 3840×2160·WebP, OG 1200×630·PNG 확인
- 원본 해상도·변환 후 용량 기록. 이전보다 용량이 크게 증가하면 품질과 인코딩 검토
- 새 파일 hash·placeholder 생성 결과로 교체 확인. placeholder를 테스트용 고정 문자열로 직접 작성하지 않음
- `courage`, `essay`의 hash가 의도치 않게 바뀌지 않았는지 비교
- 5개 thumbnail 키를 사용하는 ko/en 글의 경로·OG 링크 정상 확인
- 사진·UI·얼굴·금지색 여부는 자동 크기 검사로 대체 불가. 큰 원본과 실제 카드 크기 모두 육안 확인
- 최종 build가 generate를 실행하므로 이후 이미지가 다시 변경되었다면 generate·build 영향 재검증

## 7. 기능 회귀·시각 판정

- 로고→홈, Home/About, locale 전환의 목적지 유지
- 카드 이미지·제목→원래 글, 태그→해당 locale 태그 목록
- 태그 navigation 후 뒤로 가기와 모바일 메뉴 선택 후 닫힘 확인
- 본문 anchor·코드 스크롤·표·이미지·댓글 구역 정상
- 공개 글 목록·canonical·OG 경로·sitemap에 의도치 않은 변경 없음
- `/test/*`가 production 산출물에서 제외되는 기존 처리 유지

시각 합격은 다음 질문으로 기록:

1. 첫 화면에서 브랜드와 실제 글의 우선순위가 명확한가?
2. 홈의 주요 붓질은 보이면서 헤더·밑줄·푸터에서 반복 경쟁하지 않는가?
3. 글자 뒤의 복잡한 질감과 장식 겹침이 해소되었는가?
4. 한글·영문 긴 제목이 과도하게 빽빽하거나 잘리지 않는가?
5. 인용문이 본문 흐름 안에서 강조되며 페이지를 압도하지 않는가?
6. 기술 이미지가 적은 형태·무광 안료·간접 장면으로 묶이는가?
7. 댓글이 같은 중성 표면에 연결되고 입력·로그인 기능이 명료한가?

실패한 질문에는 화면과 원인을 붙여 관련 단계로 돌아감. 이미 통과한 전 범위를 이유 없이 반복하지 않음. 결과물은 자가 평가 점수만으로 판정하지 않고 실제 캡처·측정값을 함께 기록.
