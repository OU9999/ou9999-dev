import type { LabConcept, LabPost } from "@/components/design-lab/lab-types";

const labPosts: LabPost[] = [
  { id: "courage", title: "겁쟁이의 용기", description: "개발 뒤에 미뤄 둔 나를 돌아보기", date: "2026.07.18", kind: "회고", image: "/imgs/header/courage.webp", url: "/p/courage" },
  { id: "ocr", title: "최소 비용과 기본 기능으로 신분증 OCR 알고리즘 구현하기", description: "CLOVA OCR 기본 기능으로 원하는 데이터를 추출하는 과정과 후기", date: "2024.06.30", kind: "기술", image: "/imgs/header/ocr.webp", url: "/p/id-ocr" },
  { id: "replicate", title: "Next.js 서버 액션으로 AI Text-to-Image 구현하기", description: "Replicate와 Next.js 서버 액션을 이용한 토이 프로젝트 회고", date: "2024.04.11", kind: "기술", image: "/imgs/header/server-action-with-replicate.webp", url: "/p/server-action-with-replicate" },
  { id: "infinite", title: "가상화하여 더 나은 무한 스크롤 구현하기", description: "무한 스크롤에 쌓이는 DOM을 가상화로 줄인 과정", date: "2024.03.05", kind: "기술", image: "/imgs/header/infinite.webp", url: "/p/better-infinite-scroll" },
  { id: "placeholder", title: "Next.js에서 동적 이미지 플레이스홀더 구현하기", description: "빌드 단계에서 이미지별 blur placeholder를 미리 생성한 과정", date: "2024.02.08", kind: "기술", image: "/imgs/header/dynamic-image-placeholder.webp", url: "/p/dynamic-image-placeholder" },
  { id: "router", title: "Next.js 14 App Router 블로그 제작 후기", description: "블로그 재설계 이유와 후기", date: "2024.02.01", kind: "기술", image: "/imgs/header/blog-app-router.webp", url: "/p/blog-app-router" },
  { id: "2023", title: "완성의 기준이 달라진 2023년", description: "만들고 나서야 보이기 시작한 것들", date: "2024.01.01", kind: "회고", image: "/imgs/header/essay.webp", url: "/p/2023-retrospective" },
];

const courageExcerpt: string[] = [
  "내가 가장 잘한다고 여긴 일을 AI가 더 잘하는 듯했다. 두렵고 불안했다. 코드를 만들고 개발 방법을 나누던 문화의 의미가 앞으로도 같을지 의문이 들었고, 개발자라는 익숙한 역할도 함께 흔들리는 기분이었다.",
  "내게 개발은 오래 쌓아 온 능력이었다. 동시에 사람의 문제보다 내가 다루기 편한 영역이기도 했다. 나와 다른 생각을 가진 사람을 이해하는 일에 비하면 코드를 이해하고 문제를 푸는 일이 편했다. 그런 일 앞에서 나는 개발이 내게 주어진 임무라고 생각하며 한 발 물러나곤 했다.",
  "AI가 흔든 것은 코드를 쓰는 방식만이 아니었다. 익숙한 역할이 흔들리자 그 뒤에 미뤄 둔 일들도 보이기 시작했다.",
  "그중에서도 선명하게 보인 것은 나를 드러내는 일이었다.",
];

const courageQuote = "바보 같은 나를 표현하는 일을 더는 피하고 싶지 않다.";

const labConcepts: LabConcept[] = [
  { id: "01", slug: "first-stroke", title: "첫 획", english: "First stroke", description: "넓게 한 번 긋고, 글 앞에서 멈추는 개인 출판사.", gesture: "압력이 줄어드는 가로 붓질", question: "붓질 하나만으로 OU를 기억할 수 있을까?", tradeoff: "첫인상은 강하지만 글 수가 많아지면 별도 색인이 필요하다." },
  { id: "02", slug: "quiet-index", title: "고요한 색인", english: "Quiet index", description: "글을 고르는 행위가 붓의 다음 자리를 정하는 기록실.", gesture: "선택한 글에 머무는 붓 커서", question: "탐색 자체가 시그니처가 될 수 있을까?", tradeoff: "목록 탐색은 빠르지만 이미지를 먼저 찾는 독자에게는 덜 직관적이다." },
  { id: "03", slug: "marginalia", title: "여백에 남긴 말", english: "Marginalia", description: "본문과 곁글이 나란히 호흡하는 사적인 원고지.", gesture: "제본선을 따라 흐르는 세로 획", question: "기술 메모와 개인 사유가 한 여백 안에 머물 수 있을까?", tradeoff: "넓은 화면에서 특히 풍부하며 모바일에서는 곁글의 위치가 달라진다." },
  { id: "04", slug: "palimpsest", title: "겹쳐 쓴 시간", english: "Palimpsest", description: "기록을 덮어 지우지 않고 다음 장으로 포개는 폴리오.", gesture: "안료를 얹는 장면 전환", question: "서로 다른 시기의 글을 하나의 재료로 묶을 수 있을까?", tradeoff: "장면의 밀도가 높아 진입 동작은 한 번으로 제한한다." },
  { id: "05", slug: "field-notes", title: "작업의 지층", english: "Field notes", description: "회고와 구현의 흔적을 펼쳐 놓은 탐구 노트.", gesture: "노트의 자리와 연결되는 짧은 압력", question: "정리된 결과에서도 탐구 과정의 손맛을 보일 수 있을까?", tradeoff: "공간적 구성이 풍부한 만큼 읽기 화면은 엄격하게 단순화한다." },
  { id: "06", slug: "imprint", title: "남은 압력", english: "Imprint", description: "크게 남긴 인장과 작게 읽히는 문장의 대비.", gesture: "종이에 한 번 눌렀다 떼는 흔적", question: "로고보다 압력으로 알아보는 브랜드가 가능할까?", tradeoff: "기념비적인 크기가 취향을 탈 수 있어 목록까지의 거리를 짧게 둔다." },
  { id: "07", slug: "correspondence", title: "보내는 글", english: "Correspondence", description: "한 편씩 펼쳐 읽는 서신의 리듬을 가진 블로그.", gesture: "편지의 접힘을 따라 드러나는 획", question: "모든 글을 한 사람에게 보내는 편지처럼 만날 수 있을까?", tradeoff: "친밀함은 강하지만 다량의 기술 문서를 훑을 때는 별도 목록이 유리하다." },
  { id: "08", slug: "negative-space", title: "획 사이", english: "Negative space", description: "붓이 칠하지 않은 곳에서 문장이 드러나는 화면.", gesture: "빈 공간을 남기는 두 갈래 붓질", question: "무엇을 더하는 대신 어디를 비워 기억을 만들까?", tradeoff: "여백의 개성이 큰 만큼 좁은 화면에서 구성을 다시 잡아야 한다." },
];

export { labPosts, courageExcerpt, courageQuote, labConcepts };
