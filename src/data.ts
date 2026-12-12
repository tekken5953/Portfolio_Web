export const github = "https://github.com/tekken5953";
export const source =
  github +
  "/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/";
export const projects = [
  {
    slug: "ai-news",
    name: "AI 뉴스 큐레이션",
    en: "AI News",
    year: "2026",
    role: "개인 프로젝트 · 1인 개발",
    summary: "네이버 뉴스를 크롤링해 헤드라인과 분야별 기사 목록을 한곳에 모으는 Android 앱입니다.",
    tags: ["Kotlin", "Jetpack Compose", "Gemini API"],
    url: "/projects/ai-news",
  },
  {
    slug: "weather",
    name: "한눈에 보는 날씨 앱",
    en: "Weather",
    year: "2023.06 — 2024.04",
    role: "에어시그널 · Android 개발 전담",
    summary:
      "공공 날씨 데이터와 실내 공기질 측정기를 연결해 바깥과 집 안의 상태를 한 앱에 담았습니다.",
    tags: ["Kotlin", "BLE", "MVVM"],
    url: "/projects/weather",
  },
  {
    slug: "bluetooth-controller",
    name: "바이오 에어로졸 장치 컨트롤러",
    en: "Device Control",
    year: "2024",
    role: "에어시그널 · Android 개발",
    summary:
      "Bluetooth Classic으로 검사 장치의 진행 상황을 확인하고 자동·수동 모드를 전환합니다.",
    tags: ["Bluetooth Classic", "Kotlin", "MQTT"],
    url: "https://jaey-portfolio.notion.site/8cf50ba3400d4ca7bfb2de7178b530b4",
  },
];
export const archive = [
  ["2023", "Movie Player", "재생 위치 저장과 복원", "MoviePlayerApp"],
  [
    "2019",
    "Market Matcher",
    "판매자와 관리자별 발주 관리",
    "Android_MarketAndroid",
  ],
  [
    "2021",
    "Health Manager",
    "날짜별 복약 메모와 반복 알림",
    "Andoird_HealthManager",
  ],
  [
    "2018",
    "Lunch Betting",
    "회전각으로 당첨자를 계산하는 룰렛",
    "Android_LunchBetting",
  ],
  ["2016", "Newsto", "즐겨찾는 매체를 WebView로 열람", "Android_Newsto"],
];
export const stages = [
  [
    "수집",
    "Jsoup",
    "코루틴으로 헤드라인과 분야별 기사를 병렬 수집합니다. 수집된 기사가 있는 분야만 탭으로 표시합니다.",
    "model/NewsCrawler.kt",
  ],
  [
    "목록",
    "NewsMemory",
    "기사 목록은 앱 메모리에 보관합니다. 제목과 관심 키워드를 대조해 정렬한 뒤 15개씩 표시합니다.",
    "data/NewsRepository.kt",
  ],
  [
    "요약",
    "Gemini",
    "선택한 기사의 본문을 Gemini로 요약합니다. 본문이 없으면 요청을 건너뜁니다.",
    "data/SummaryRepository.kt",
  ],
  [
    "저장",
    "Room",
    "요약은 기사 URL로 조회합니다. 요약·북마크·관심 키워드·설정은 Room에 저장합니다.",
    "data/SummaryRepository.kt",
  ],
];
export const newsCaptures = [
  {
    title: "관심 키워드",
    src: "/ai-news/keywords.webp",
    alt: "관심 키워드 설정 창에 주식과 AI가 등록된 화면",
    description: "자주 읽는 주제를 등록하고 관심 뉴스를 먼저 볼지 선택합니다.",
  },
  {
    title: "분야별 목록",
    src: "/ai-news/feed.webp",
    alt: "정치 탭의 기사 목록에서 관심 키워드 AI가 포함된 기사가 테두리로 강조된 화면",
    description:
      "분야 탭에서 기사를 훑으며 관심 키워드와 일치하는 제목을 찾습니다.",
  },
  {
    title: "세 줄 요약",
    src: "/ai-news/summary.webp",
    alt: "헤드라인 기사 카드 안에 세 줄 요약을 펼친 화면",
    description: "목록을 떠나지 않고 기사 카드 안에서 본문의 요약을 읽습니다.",
  },
  {
    title: "북마크",
    src: "/ai-news/bookmarks.webp",
    alt: "저장한 기사마다 분야와 하트가 표시된 북마크 목록",
    description: "다시 읽을 기사는 북마크 목록에서 모아 봅니다.",
  },
];
