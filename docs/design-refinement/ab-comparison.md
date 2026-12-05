# 디자인 개선 A/B/C 비교 환경

고정된 기준 디자인(A), 첫 개선 결과(B), 붓질 재통합 결과(C)를 같은 화면에서 비교하는 로컬 도구다. B는 명시적으로 동결한 production export를 사용하고, C는 현재 루트 `out/`을 사용한다. B가 없을 때 현재 `out/`을 B로 대신 사용하지 않는다.

## 준비

프로젝트 권장 Node는 24, 패키지 매니저는 pnpm. 실행 전 실제 Node 버전 확인.

```bash
node --version
pnpm design:ab:prepare
```

2026-09-06 검증 환경의 실제 Node는 v25.6.1로 engine 경고 발생. lint·build·smoke는 통과했으며 Node 24에서 검증한 결과로 표기하지 않음.

`design:ab:prepare` 동작:

- `fe61a53`를 `tmp/design-ab/baseline` detached worktree로 고정한다.
- worktree가 없을 때만 `git worktree add --detach`를 실행한다.
- baseline `node_modules`가 없을 때만 `pnpm install --offline --frozen-lockfile`을 실행한다.
- baseline production build 결과를 `tmp/design-ab/baseline/out`에 만든다.

기존 worktree의 HEAD가 다른 커밋이거나 변경 사항이 있으면 오류로 중단한다. `switch`, `reset`, `clean`, 사용자 파일 삭제를 실행하지 않는다. baseline 준비와 루트 C build는 동시에 실행하지 않는다.

B를 생성하는 시점의 현재 루트 export를 새 비교의 B로 명시적으로 동결해야 하고 `tmp/design-ab/refinement-b`가 아직 없을 때만 다음 명령을 실행한다.

```bash
pnpm design:ab:freeze-b
```

이 명령은 그 시점의 루트 `out/`을 `tmp/design-ab/refinement-b/out`으로 한 번 복사하고 `snapshot.json`에 파일 SHA-256 목록을 기록한다. 기존 동결 디렉터리나 snapshot이 있으면 덮어쓰지 않고 오류로 중단한다. 현재 C `out/`을 이전 B로 복구하는 명령이 아니므로, 보존된 B artifact를 잃어버린 경우에는 B가 생성된 시점의 export와 snapshot을 복원해야 한다. 서버 시작 때 B snapshot과 `index.html`이 없으면 명확한 준비 오류를 내며, 루트 `out/`을 B로 자동 대체하지 않는다.

C를 갱신하려면 루트에서 작업 결과를 production export로 다시 생성한다.

```bash
pnpm build
```

루트 source 변경과 C `out/` 재생성이 끝난 뒤 비교 서버를 다시 시작하면 새 C 상태를 읽는다. `out` 원본과 A/B artifact는 정적 서버가 수정하지 않는다. 루트 build가 baseline worktree의 `tmp/**` 파일을 읽지 않도록 저장소의 격리 설정(`tsconfig` exclude, ESLint global ignore)을 유지한다.

## 실행

네 개의 서버를 foreground로 시작한다.

```bash
pnpm design:ab:start
```

기본 주소:

- A · 기존 디자인: <http://127.0.0.1:3100>
- B · 첫 개선: <http://127.0.0.1:3101>
- 비교 대시보드: <http://127.0.0.1:3102>
- C · 붓질 재통합: <http://127.0.0.1:3103>

대시보드 기본 pair는 `B ↔ C`다. `A ↔ B`, `A ↔ C`도 선택할 수 있다. 경로, 한국어·영어, `390×844px`·`768×1024px`·`1440×1000px` CSS viewport를 선택할 수 있다. 두 iframe의 내부 CSS viewport는 선택한 폭을 유지하고, 패널 폭이 좁을 때 표시만 축소한다. 각 프레임의 `새창 ↗` 링크는 현재 선택한 실제 version origin을 연다. `스크롤 동기화`를 켜면 한쪽 프레임 문서의 스크롤 위치를 다른 쪽에 전달한다.

`애니메이션 다시 보기`는 현재 선택한 pair·경로·언어로 두 iframe에 일회성 reload URL을 동시에 할당하고, 각 프레임이 로드된 뒤 top 위치를 요청한다. pair·경로·언어·viewport 선택기와 새창 링크는 유지하며 기존 session storage를 지우지 않는다. 두 프레임의 로드 완료 시점은 네트워크에 따라 다를 수 있다. 이 버튼은 로컬 비교 도구 전용이다.

지원 경로:

| 선택 | 한국어 | English |
| --- | --- | --- |
| 홈 | `/` | `/en` |
| 소개 | `/about` | `/en/about` |
| 회고 | `/p/2023-retrospective` | `/en/p/2023-retrospective` |
| 회고 · 겁쟁이의 용기 | `/p/courage` | `/en/p/courage` |
| 기술 | `/p/server-action-with-replicate` | `/en/p/server-action-with-replicate` |
| 기술 · 신분증 OCR | `/p/id-ocr` | `/en/p/id-ocr` |
| 기술 · Infinite scroll | `/p/better-infinite-scroll` | `/en/p/better-infinite-scroll` |
| 기술 · Image placeholder | `/p/dynamic-image-placeholder` | `/en/p/dynamic-image-placeholder` |
| 기술 · App Router | `/p/blog-app-router` | `/en/p/blog-app-router` |
| 태그 | `/tags/next.js` | `/en/tags/next.js` |

종료는 서버가 실행 중인 터미널에서 `Ctrl-C`. 다시 실행할 때 같은 시작 명령을 사용한다. `pnpm design:ab:start --help`는 기본 주소와 환경 변수만 출력한다.

## 포트와 경로

기본값이 이미 사용 중이면 환경 변수로 포트와 export 경로를 바꿀 수 있다.

```bash
DESIGN_AB_A_PORT=3110 \
DESIGN_AB_B_PORT=3111 \
DESIGN_AB_DASHBOARD_PORT=3112 \
DESIGN_AB_C_PORT=3113 \
pnpm design:ab:start
```

지원 변수:

- `DESIGN_AB_HOST`
- `DESIGN_AB_A_PORT`, `DESIGN_AB_B_PORT`, `DESIGN_AB_C_PORT`, `DESIGN_AB_DASHBOARD_PORT`
- `DESIGN_AB_BASELINE_OUT`
- `DESIGN_AB_FROZEN_B_OUT`, `DESIGN_AB_FROZEN_B_SNAPSHOT`
- `DESIGN_AB_CURRENT_OUT`

상대 경로 환경 변수는 명령을 실행한 프로젝트 디렉터리를 기준으로 해석한다. B 경로와 snapshot은 같은 시점에 동결한 artifact를 가리켜야 한다.

## 구현 경계

A, B, C 서버는 순수 Node HTTP 정적 서버다. clean URL을 해당 `.html`에 연결하고 CSS·JavaScript·JSON·이미지·폰트·영상의 Content-Type을 설정한다. 존재하지 않는 경로는 `404`, 경로 traversal은 `403`, `HEAD`와 `OPTIONS`를 별도로 처리한다. 응답에는 로컬 비교를 위한 `Access-Control-Allow-Origin: *`를 제공하며 CSS도 동일하게 전달한다.

HTML 응답에만 `/__design-ab/bridge.js`를 주입한다. bridge는 원본 export 파일에 기록하지 않고 내부 링크에 panel side query를 유지하며 대시보드와 `postMessage`로 ready·scroll 이벤트를 교환한다. 대시보드는 config의 version map과 pair map을 사용해 패널 label, iframe origin, 새창 링크, scroll 대상 origin을 함께 바꾼다.

대시보드 HTML과 JavaScript는 이 디렉터리의 source로만 제공한다. CDN Tailwind runtime을 사용하지 않고 시작할 때 설치된 `@tailwindcss/postcss`와 그 의존성에서 해석한 PostCSS로 `dashboard.css`를 메모리 컴파일해 `/design-ab.css`로 제공한다. 비교 UI의 일반 스타일은 Tailwind utility와 컴파일된 외부 CSS에 둔다.

선택한 CSS viewport를 iframe 내부에 그대로 유지하면서 좁은 대시보드 패널에 축소해 표시하려면 CSS `transform: scale()`이 필요하다. `ResizeObserver`가 패널 폭마다 `--ab-viewport-width`, `--ab-frame-height`, `--ab-scale` CSS 변수를 갱신한다. 이 변수는 프레임 내부 레이아웃에 전달되지 않고 대시보드 표시 폭과 높이를 분리하는 도구 전용 기술 값이다. HTML에 inline style을 작성하지 않는다.

## Smoke 검사

서버를 먼저 실행한 뒤 별도 터미널에서 실행한다.

```bash
pnpm design:ab:smoke
```

Smoke는 A/B/C의 지원 경로, `.next` CSS 응답·Content-Type·CORS, bridge injection, traversal `403`, 누락 경로 `404`, `HEAD` 응답을 확인한다. B `snapshot.json`이 version B이고 파일 hash map을 가지는지, 대시보드가 CDN 없이 컴파일 CSS를 제공하는지, A/B/C origin과 `ab`·`ac`·`bc` pair config 및 `bc` 기본값을 확인한다. 다른 포트로 시작했다면 같은 환경 변수를 smoke에도 지정한다.

정적 export이므로 Next 서버 API나 개발 HMR은 제공하지 않는다. Giscus 같은 외부 iframe의 네트워크·인증 상태는 이 도구의 정적 라우팅 smoke 범위 밖이며, 실제 production 배포 검증은 release 단계에서 수행한다.

## 댓글 비교의 로컬 제한

Chrome에서 외부 `https://giscus.app` iframe이 로컬 CSS를 요청하면 loopback 접근 정책으로 차단될 수 있다. 서버의 CORS 헤더만으로 이 권한을 대체할 수 없으며, 이 경우 댓글 색상이 정상 테마처럼 보이지 않을 수 있다. [Chrome Local Network Access](https://developer.chrome.com/blog/local-network-access)

검증에서 실제 Giscus iframe을 유지하고 CSS 요청만 HTTPS 테스트 URL에서 로컬 파일로 응답한 뒤, 공식 `setConfig.theme` 메시지로 테마를 적용할 수 있다. HTML·댓글 내용·로그인 동작을 모의하지 않으며 이 테스트용 요청 대체는 앱이나 A/B 서버에 포함하지 않는다. [Giscus 고급 설정](https://github.com/giscus/giscus/blob/main/ADVANCED-USAGE.md)
