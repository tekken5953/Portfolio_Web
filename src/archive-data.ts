export type ArchiveProject = {
  slug: string;
  name: string;
  en: string;
  year: string;
  role: string;
  summary: string;
  tags: string[];
  accent: string;
  image?: { src: string; alt: string; width: number; height: number };
  screenshots?: { src: string; title: string; alt: string; width: number; height: number }[];
  source: string;
  notion: string;
  overview: string;
  flow: string[];
  notes: { title: string; body: string; code?: string; sourceLabel: string; source?: string }[];
  limitation: string;
};

const github = "https://github.com/tekken5953";

export const archiveProjects: ArchiveProject[] = [
  {
    slug: "movie-player",
    name: "Movie Player App",
    en: "Movie Player",
    year: "2023",
    role: "개인 프로젝트 · 1인 개발",
    summary: "영상 목록에서 재생하고, 중간 이탈 지점을 저장해 다시 이어 보는 Android 앱",
    tags: ["Java", "ExoPlayer", "SharedPreferences"],
    accent: "red",
    image: { src: "/movie.webp", alt: "Movie Player 프로젝트 화면", width: 1024, height: 576 },
    source: `${github}/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/PlayerViewActivity.java`,
    notion: "https://jaey-portfolio.notion.site/Movie-Player-App-ab4d6513a8054a98adc2e14ffc44eb95?pvs=25",
    overview: "영상 목록과 이어보기",
    flow: ["assets JSON", "목록 Adapter", "PlayerViewActivity", "재생 위치 저장"],
    notes: [
      { title: "중간 이탈 위치 복원", body: "화면을 벗어날 때 영상별 재생 위치를 저장하고, 다시 열 때 저장값을 조회해 같은 영상의 시작 위치로 넘기는 흐름. 단일 호출문보다 저장·조회·복원의 관계가 핵심이라 코드 블록 대신 동작 흐름으로 설명", sourceLabel: "PlayerViewActivity.java" },
      { title: "완주 상태와 이어보기 분리", body: "끝까지 본 영상은 저장된 위치를 제거해 다음 재생을 처음부터 시작하고, 중간에 나간 영상만 이어보기 대상으로 남기는 분기", sourceLabel: "SharedPreferenceManager.java", source: `${github}/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/SharedPreferenceManager.java` },
    ],
    limitation: "제목을 키로 사용하는 구조라 제목이 같은 영상은 이어보기 상태가 충돌할 수 있음",
  },
  {
    slug: "market-matcher",
    name: "Market Matcher",
    en: "Market Matcher",
    year: "2019",
    role: "Android 전담 · 서버 개발자 협업",
    summary: "농가와 도매상의 역할에 따라 농산물 발주를 입력하고 조회하는 프로토타입",
    tags: ["Java", "Retrofit 2", "REST API"],
    accent: "green",
    screenshots: [
      { src: "/market-matcher/1.webp", title: "로그인", alt: "Farmers Market 로그인 화면", width: 375, height: 667 },
      { src: "/market-matcher/2.webp", title: "농가 등록 현황", alt: "농가가 등록한 감자와 옥수수 발주 현황 화면", width: 768, height: 1536 },
      { src: "/market-matcher/3.webp", title: "관리자 목록", alt: "관리자 모드에서 농부별 등록 품목을 조회하는 화면", width: 768, height: 1536 },
      { src: "/market-matcher/4.webp", title: "품목 추가", alt: "관리자 모드에서 품목을 추가하는 다이얼로그 화면", width: 768, height: 1536 },
    ],
    source: `${github}/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/Retrofit/MyAPI.java`,
    notion: "https://jaey-portfolio.notion.site/Market-Matcher-df77ebef66094b5caf9749898752d111?pvs=25",
    overview: "농가 입력과 관리자 조회",
    flow: ["역할 선택", "품목·규격 입력", "Retrofit 요청", "관리자 목록 조회"],
    notes: [
      { title: "역할별 화면 분기", body: "로그인 이후 역할에 따라 농가 입력 화면과 관리자 조회 화면으로 진입하는 구조", sourceLabel: "LoginActivity.java", source: `${github}/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/LoginActivity.java` },
      { title: "비동기 REST 응답", body: "Retrofit 인터페이스의 비동기 호출 결과를 DTO로 받아 화면 목록과 입력 결과에 반영. 여기서는 호출 한 줄보다 요청·응답·화면 반영의 경계를 설명하는 편이 정확함", sourceLabel: "MyAPI.java" },
      { title: "거래 조건 조합", body: "농가는 demand ID로 가격 조건을 찾고, 관리자는 품목·규격·중량을 기준으로 목록을 조합", sourceLabel: "역할별 Fragment", source: `${github}/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/Farmer/NB_AddFragment.java` },
    ],
    limitation: "여러 Fragment에서 Retrofit 클라이언트 설정이 반복되어 공통 네트워크 설정을 분리할 여지가 있음",
  },
  {
    slug: "health-manager",
    name: "Health Manager",
    en: "Health Manager",
    year: "2021",
    role: "졸업 과제 · Android 개발",
    summary: "약 사진과 보관 장소를 기록하고 정해진 시간에 복약 알림을 제공하는 앱",
    tags: ["Java", "SQLite", "AlarmManager", "Firebase"],
    accent: "mint",
    screenshots: [
      { src: "/health-manager/1.webp", title: "지도 화면", alt: "Health Manager 카카오맵 연동 화면", width: 768, height: 1536 },
      { src: "/health-manager/2.webp", title: "복약 알림", alt: "Health Manager 복약 알림 화면", width: 768, height: 1536 },
    ],
    source: `${github}/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/AlarmReceiver.java`,
    notion: "https://jaey-portfolio.notion.site/Health-Manager-a6fab8162fc64db58cdd957116c25aa3?pvs=25",
    overview: "약 등록과 복약 알림",
    flow: ["약 정보 등록", "이미지 축소", "알람 예약", "BroadcastReceiver 알림"],
    notes: [
      { title: "이미지 리사이징 후 등록", body: "사용자가 고른 약 사진을 Bitmap으로 디코드·축소해 약 정보와 함께 보관", sourceLabel: "MedInfoActivity.java", source: `${github}/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/MedInfoActivity.java` },
      { title: "로컬 반복 알림", body: "예약한 시·분으로 Calendar를 만들고 AlarmManager가 BroadcastReceiver를 호출하면 NotificationCompat으로 알림 생성", sourceLabel: "AlarmReceiver.java" },
      { title: "날짜별 메모 저장", body: "CalendarActivity가 날짜를 키로 Firebase Realtime Database에 메모를 기록. 사진 저장소와 혼동하지 않도록 분리", sourceLabel: "CalendarActivity.java", source: `${github}/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/CalendarActivity.java` },
    ],
    limitation: "과거 시각을 다음 날로 보정하는 분기와 실제 알람 등록 호출의 공통 경로를 추가 검토할 필요가 있음",
  },
  {
    slug: "lunch-betting",
    name: "Lunch Betting",
    en: "Lunch Betting",
    year: "2018",
    role: "개인 프로젝트 · 1인 개발",
    summary: "참가자와 금액을 입력하면 룰렛으로 점심값을 낼 사람을 정하고 결과를 기록하는 앱",
    tags: ["Java", "SQLite", "MPAndroidChart"],
    accent: "color",
    screenshots: [
      { src: "/lunch-betting/1.webp", title: "룰렛 실행", alt: "Lunch Betting 룰렛 실행 화면", width: 768, height: 1536 },
    ],
    source: `${github}/Android_LunchBetting/blob/593221c62dad2cd1677a36cf9d9e1800d349411a/app/src/main/java/com/example/lunchbetting/RulletRun.java`,
    notion: "https://jaey-portfolio.notion.site/Lunch-Betting-4fc3b06f853d4cbfb5828253c090ba6c?pvs=25",
    overview: "룰렛 추첨과 결과 기록",
    flow: ["참가자 입력", "PieEntry 생성", "RotateAnimation", "결과 SQLite 기록"],
    notes: [
      { title: "회전판 구성", body: "참가자별 PieEntry를 추가해 조각을 만들고 지정 인원이 있는 경우에는 별도 각도 분기를 적용", sourceLabel: "RulletRun.java" },
      { title: "각도에서 당첨자 계산", body: "회전각을 360으로 나눈 나머지와 조각 폭을 이용해 선택된 참가자 인덱스를 계산", sourceLabel: "RulletRun.java" },
      { title: "결과 기록", body: "회전 결과를 StackResult 화면으로 전달하고 DBHelper를 통해 결과 기록을 관리", sourceLabel: "StackResult.java" },
    ],
    limitation: "인원수에 따라 360도가 균등하게 나뉘지 않는 경계값은 순수 함수로 분리해 테스트할 여지가 있음",
  },
  {
    slug: "newsto",
    name: "Newsto",
    en: "Newsto",
    year: "2016",
    role: "개인 프로젝트 · 1인 개발",
    summary: "선호 언론사를 저장하고 선택한 매체를 WebView로 열람하는 초기 Android 프로젝트",
    tags: ["Java", "WebView", "SQLite"],
    accent: "mono",
    screenshots: [
      { src: "/newsto/1.webp", title: "WebView 열람", alt: "Newsto 뉴스 WebView 화면", width: 768, height: 1536 },
      { src: "/newsto/2.webp", title: "매체 저장", alt: "Newsto 매체 저장 화면", width: 768, height: 1536 },
    ],
    source: `${github}/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/WebviewBook.java`,
    notion: "https://jaey-portfolio.notion.site/Newsto-1d77a6578a5c45d8aed9119971616ad25?pvs=25",
    overview: "매체 저장과 WebView 열람",
    flow: ["매체 저장", "SQLite 조회", "Intent 전달", "WebView 열람"],
    notes: [
      { title: "저장된 매체 목록", body: "customers 테이블의 name을 읽어 행별 클릭 가능한 뷰를 만들고 다시 열 매체를 선택", sourceLabel: "CustomerListActivity.java", source: `${github}/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/CustomerListActivity.java` },
      { title: "선택값 전달", body: "선택한 매체 이름을 Intent extra로 전달하고 WebviewBook에서 매체별 화면으로 연결", sourceLabel: "WebviewBook.java" },
      { title: "AI News와의 차이", body: "Newsto는 매체 사이트 열람 중심이고, AI News는 기사 본문 수집·요약 중심인 별도 흐름", sourceLabel: "프로젝트 분석" },
    ],
    limitation: "매체별 WebView Activity의 중복을 URL과 이름을 받는 공통 화면으로 줄일 여지가 있음",
  },
];

export function getArchiveProject(slug: string) {
  return archiveProjects.find((project) => project.slug === slug);
}
