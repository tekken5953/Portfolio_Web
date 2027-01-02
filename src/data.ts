export const github = "https://github.com/tekken5953";
export const techBlog = "https://tekken5953.tistory.com/";
export const heroSlides = [
  { slug: "sleep-manager", title: "수면 매니저", description: "온디바이스 소리 분석과 주·월간 통계", url: "/projects/sleep-manager" },
  { slug: "ai-news", title: "AI 뉴스 큐레이션", description: "관심 뉴스 탐색과 기사 요약", url: "/projects/ai-news" },
  { slug: "bluetooth-controller", title: "바이오 에어로졸 장치 컨트롤러", description: "Bluetooth 기반 장치 제어와 상태 확인", url: "/projects/bluetooth-controller" },
];
export const source =
  github +
  "/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/";
export const projects = [
  {
    slug: "sleep-manager" as const,
    name: "수면 매니저",
    en: "Sleep Manager",
    year: "2026~2027",
    role: "Android 앱 개발",
    status: "개발 및 실기기 검증 진행 중",
    aiAssisted: true,
    summary:
      "취침 중 소리를 기기에서 분석하고 코골이 의심 구간과 음성 감지 기록을 기간별 통계 및 히트맵으로 시각화하는 Android 앱",
    tags: ["Kotlin", "Jetpack Compose", "YAMNet", "AudioRecord", "MVVM", "Room"],
    url: "/projects/sleep-manager",
  },
  {
    slug: "ai-news" as const,
    name: "AI 뉴스 큐레이션",
    en: "AI News",
    year: "2026",
    role: "개인 프로젝트 · 1인 개발",
    featuredSummary: "네이버 뉴스 목록에서 Gemini로 기사 본문을 세 줄로 요약해 바로 확인",
    summary: "네이버 뉴스를 크롤링해 헤드라인과 분야별 기사 목록을 한곳에 모으는 Android 앱",
    tags: ["Kotlin", "Jetpack Compose", "Gemini API"],
    url: "/projects/ai-news",
  },
  {
    slug: "weather" as const,
    name: "한눈에 보는 날씨 앱",
    en: "Weather",
    year: "2023.06 — 2024.04",
    role: "에어시그널 · Android 개발 전담",
    summary:
      "공공 날씨 데이터와 실내 공기질 측정기를 연결해 실외 날씨와 실내 공기질을 한 앱에 표시",
    tags: ["Kotlin", "BLE", "MVVM"],
    url: "/projects/weather",
  },
  {
    slug: "bluetooth-controller" as const,
    name: "바이오 에어로졸 장치 컨트롤러",
    en: "BioBats Remote",
    year: "2024",
    role: "에어시그널 · Android 개발",
    summary:
      "ESP32 펌웨어와 Bluetooth Classic으로 통신하는 Android 컨트롤러 개발 · MQTT 통신 규격 설계 및 문서화",
    tags: ["ESP32", "Bluetooth Classic", "Kotlin", "MQTT"],
    url: "/projects/bluetooth-controller",
  },
];

export function getFeaturedProject(slug: (typeof projects)[number]["slug"]) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) throw new Error(`대표 프로젝트를 찾을 수 없음: ${slug}`);
  return {
    project: projects[index],
    number: String(index + 1).padStart(2, "0"),
  };
}

export const sleepCover = {
  src: "/sleep-manager/home.webp",
  alt: "달과 별 일러스트 아래에 감지 기준과 녹음 시작, 환경 설정, 녹음 기록 버튼이 있는 메인 화면",
  width: 1080,
  height: 2340,
};
export const archive = [
  ["2023", "Movie Player", "재생 위치 저장과 복원", "movie-player"],
  [
    "2019",
    "Market Matcher",
    "판매자와 관리자별 발주 관리",
    "market-matcher",
  ],
  [
    "2021",
    "Health Manager",
    "날짜별 복약 메모와 반복 알림",
    "health-manager",
  ],
  [
    "2018",
    "Lunch Betting",
    "회전각으로 당첨자를 계산하는 룰렛",
    "lunch-betting",
  ],
  ["2016", "Newsto", "즐겨찾는 매체를 WebView로 열람", "newsto"],
];
export const stages = [
  [
    "수집",
    "Jsoup",
    "코루틴으로 헤드라인과 분야별 기사를 병렬 수집. 수집된 기사가 있는 분야만 탭으로 표시",
    "model/NewsCrawler.kt",
  ],
  [
    "목록",
    "NewsMemory",
    "기사 목록은 앱 메모리에 보관. 제목과 관심 키워드를 대조해 정렬한 뒤 15개씩 표시",
    "data/NewsRepository.kt",
  ],
  [
    "요약",
    "Gemini",
    "선택한 기사의 본문을 Gemini로 요약. 본문이 없으면 요약 요청 생략",
    "data/SummaryRepository.kt",
  ],
  [
    "저장",
    "Room",
    "요약은 기사 URL로 조회. 요약·북마크·관심 키워드·설정은 Room에 저장",
    "data/SummaryRepository.kt",
  ],
];
export const newsCaptures = [
  {
    title: "분야별 목록",
    src: "/ai-news/feed.webp",
    alt: "정치 탭의 기사 목록에서 관심 키워드 AI가 포함된 기사가 테두리로 강조된 화면",
    description:
      "분야 탭에서 기사를 훑으며 관심 키워드와 일치하는 제목 확인",
  },
  {
    title: "관심 키워드",
    src: "/ai-news/keywords.webp",
    alt: "관심 키워드 설정 창에 주식과 AI가 등록된 화면",
    description: "관심 키워드 등록 및 관심 뉴스 우선 표시 여부 선택",
  },
  {
    title: "세 줄 요약",
    src: "/ai-news/summary.webp",
    alt: "헤드라인 기사 카드 안에 세 줄 요약을 펼친 화면",
    description: "목록을 떠나지 않고 기사 카드 안에서 본문의 요약 확인",
  },
  {
    title: "북마크",
    src: "/ai-news/bookmarks.webp",
    alt: "저장한 기사마다 분야와 하트가 표시된 북마크 목록",
    description: "다시 읽을 기사는 북마크 목록에서 확인",
  },
];
