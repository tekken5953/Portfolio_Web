export const competencies = [
  {
    id: "android",
    title: "Android 앱 개발",
    en: "Android Development",
    description: "서비스 기획과 프로토타입부터 네이티브 앱 구현, Google Play 출시 및 버전 관리",
    tags: ["Kotlin", "Java", "Jetpack Compose"],
    projects: [
      { name: "한눈에 보는 날씨 앱", href: "/projects/weather" },
      { name: "Market Matcher", href: "/projects/market-matcher" },
      { name: "Lunch Betting", href: "/projects/lunch-betting" },
      { name: "수면 매니저", href: "/projects/sleep-manager#statistics" },
    ],
  },
  {
    id: "iot",
    title: "IoT 장비 연동",
    en: "Device Connectivity",
    description: "Bluetooth 기반 장비 상태 수신과 제어 명령 송신, MQTT 연동 규격 설계 및 문서화",
    tags: ["BLE", "Bluetooth Classic", "MQTT", "ESP32"],
    projects: [
      { name: "바이오 에어로졸 장치 컨트롤러", href: "/projects/bluetooth-controller" },
      { name: "한눈에 보는 날씨 앱", href: "/projects/weather" },
    ],
  },
  {
    id: "ai",
    title: "AI 서비스 연동",
    en: "AI Integration",
    description: "AI 모델 기반 기사 본문 요약과 YAMNet 기반 온디바이스 소리 분류, AI 활용 개발",
    tags: ["AI 모델", "YAMNet", "AudioRecord"],
    projects: [
      { name: "AI 뉴스 큐레이션", href: "/projects/ai-news" },
      { name: "수면 매니저", href: "/projects/sleep-manager" },
    ],
  },
];

export const skillCases = [
  { skill: "Kotlin", examples: [
    { project: "한눈에 보는 날씨 앱", href: "/projects/weather#implementation", text: "MVVM 기반 화면 상태 관리와 측정기 데이터 처리" },
    { project: "장치 컨트롤러", href: "/projects/bluetooth-controller#guide", text: "BluetoothSocket의 입력·출력 스트림 분리" },
  ] },
  { skill: "Java", examples: [
    { project: "Movie Player", href: "/projects/movie-player#deep", text: "Activity 생명주기에 따른 영상 재생 위치 저장·복원" },
    { project: "Market Matcher", href: "/projects/market-matcher#deep", text: "역할별 화면 분기와 서버 응답 처리" },
  ] },
  { skill: "Jetpack Compose", examples: [
    { project: "AI 뉴스 큐레이션", href: "/projects/ai-news#architecture", text: "Presenter의 요청 처리와 목록 UI 상태 연결" },
    { project: "수면 매니저", href: "/projects/sleep-manager#statistics", text: "StateFlow 기반 주·월간 통계, 날짜 선택 연동 및 24시간 히트맵 지연 렌더링" },
  ] },
  { skill: "Retrofit", examples: [
    { project: "Market Matcher", href: "/projects/market-matcher#deep", text: "비동기 REST 응답 DTO 변환과 화면 갱신" },
  ] },
  { skill: "BLE", examples: [
    { project: "한눈에 보는 날씨 앱", href: "/projects/weather#implementation", text: "실내 측정기 통신을 Bluetooth Classic에서 BLE로 전환" },
  ] },
  { skill: "Bluetooth Classic", examples: [
    { project: "장치 컨트롤러", href: "/projects/bluetooth-controller#communication", text: "RFCOMM 연결과 상태 수신·제어 요청 송신" },
  ] },
  { skill: "MQTT", examples: [
    { project: "장치 컨트롤러", href: "/projects/bluetooth-controller#contract", text: "발행자와 구독자 간 연동 규격 설계 및 문서화" },
  ] },
  { skill: "Gemini API", examples: [
    { project: "AI 뉴스 큐레이션", href: "/projects/ai-news#deep", text: "기사 본문 세 줄 요약과 URL 키 기반 Room 캐시" },
  ] },
  { skill: "YAMNet", examples: [
    { project: "수면 매니저", href: "/projects/sleep-manager#implementation", text: "온디바이스 모델로 코골이 의심 및 음성 감지 구간 분류" },
  ] },
  { skill: "AudioRecord", examples: [
    { project: "수면 매니저", href: "/projects/sleep-manager#architecture", text: "100ms 단위 마이크 입력 프레임과 실시간 음량 분석" },
  ] },
  { skill: "Room / DataStore", examples: [
    { project: "수면 매니저", href: "/projects/sleep-manager#privacy", text: "녹음·감지 기록 및 환경 설정 저장, 통계 최초 진입 안내 관리" },
  ] },
  { skill: "Coroutines / Flow", examples: [
    { project: "수면 매니저", href: "/projects/sleep-manager#implementation", text: "오디오 수집·추론 분리, 유효 녹음 시간 기반 비동기 통계 집계" },
  ] },
  { skill: "MediaCodec / AAC", examples: [
    { project: "수면 매니저", href: "/projects/sleep-manager#privacy", text: "선별 클립 AAC 인코딩과 M4A 내보내기" },
  ] },
];
