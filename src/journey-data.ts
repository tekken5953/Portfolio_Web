import { getArchiveProject } from "./archive-data";
import { newsCaptures } from "./data";

export const milestones = [
  { year: "2016", entries: [
    { title: "Newsto", detail: "언론사 즐겨찾기와 WebView 연동", href: "/projects/newsto" },
  ] },
  { year: "2018", entries: [
    { title: "Lunch Betting", detail: "룰렛 추첨과 결과 기록", href: "/projects/lunch-betting" },
  ] },
  { year: "2019–20", entries: [
    { title: "필리스 인턴", detail: "2020년 모바일 앱 개발 참여", href: "#experience" },
    { title: "Market Matcher", detail: "농산물 발주 관리 프로토타입 개발", href: "/projects/market-matcher" },
  ] },
  { year: "2021", entries: [
    { title: "Health Manager", detail: "약 정보 등록과 복약 알림", href: "/projects/health-manager" },
  ] },
  { year: "2022", entries: [
    { title: "에어시그널 입사", detail: "Android 앱 개발과 IoT 장비 연동", href: "#experience" },
  ] },
  { year: "2023", entries: [
    { title: "Movie Player", detail: "영상 재생 위치 저장과 복원", href: "/projects/movie-player" },
    { title: "한눈에 보는 날씨 앱", detail: "공공 데이터와 실내 측정기 연동", href: "/projects/weather" },
  ] },
  { year: "2024", entries: [
    { title: "바이오 에어로졸 장치 컨트롤러", detail: "Bluetooth Classic 기반 장치 제어", href: "/projects/bluetooth-controller" },
  ] },
  { year: "2026", entries: [
    { title: "AI News", detail: "기사 수집과 AI 본문 요약", href: "/projects/ai-news" },
    { title: "수면 매니저", detail: "온디바이스 소리 분류와 환경 보정", href: "/projects/sleep-manager" },
  ] },
  { year: "2027", entries: [
    { title: "수면 매니저", detail: "주·월간 통계, 24시간 히트맵과 클립 내보내기", href: "/projects/sleep-manager#statistics" },
  ] },
];

export const newsComparison = [
  {
    year: "2016",
    name: "Newsto",
    href: "/projects/newsto",
    screen: getArchiveProject("newsto")!.screenshots![0],
    search: "언론사 목록에서 매체 선택",
    reading: "WebView로 해당 매체의 뉴스 사이트 열람",
    storage: "SQLite에 즐겨찾는 매체 저장",
    stack: "Java · WebView · SQLite",
  },
  {
    year: "2026",
    name: "AI News",
    href: "/projects/ai-news",
    screen: { ...newsCaptures[2], width: 880, height: 1907 },
    search: "분야별 기사 목록에서 관심 키워드 확인",
    reading: "기사 카드에서 AI가 요약한 본문 세 줄 확인",
    storage: "Room에 기사별 요약과 북마크 저장",
    stack: "Kotlin · Compose · Jsoup · Gemini API · Room",
  },
];
