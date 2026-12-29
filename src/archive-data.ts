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
  context: string;
  flow: string[];
  notes: { title: string; purpose: string; flow: string; body: string; code?: string; sourceLabel: string; source?: string }[];
  limitation?: string;
};

const github = "https://github.com/tekken5953";

const movieCover = {
  src: "/movie.webp",
  title: "Movie Player App",
  alt: "Movie Player 프로젝트 화면",
  width: 1024,
  height: 576,
};

export const movieCaptures = [
  movieCover,
  {
    src: "/movie-player/movie-list.gif",
    title: "영상 목록 화면",
    alt: "Movie Player 영상 목록에서 Big Buck Bunny를 선택하는 GIF",
    description: "포스터와 제목이 있는 영상 목록에서 재생할 항목 선택",
  },
  {
    src: "/movie-player/movie-player.gif",
    title: "영상 재생 화면",
    alt: "Movie Player에서 영상이 재생되는 GIF",
    description: "재생 화면과 영상 컨트롤 확인",
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    slug: "movie-player",
    name: "Movie Player App",
    en: "Movie Player",
    year: "2023",
    role: "개인 프로젝트 · 1인 개발",
    summary: "영상 목록에서 재생하고, 중간 이탈 지점을 저장해 다시 이어 보는 Android 앱",
    tags: ["Java", "ExoPlayer 2", "SharedPreferences"],
    accent: "red",
    image: movieCover,
    source: `${github}/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/PlayerViewActivity.java`,
    notion: "https://jaey-portfolio.notion.site/Movie-Player-App-ab4d6513a8054a98adc2e14ffc44eb95?pvs=25",
    overview: "ExoPlayer 2 기반 영상 재생과 이어보기",
    context: "목록에서 영상을 선택한 뒤 화면을 벗어나도 마지막 위치부터 이어 볼 수 있는 재생 흐름",
    flow: ["assets JSON 파싱", "목록 Adapter", "영상 재생", "재생 위치 저장·복원"],
    notes: [
      {
        title: "재생 위치 저장·복원",
        purpose: "중간에 멈춘 영상을 같은 지점부터 재생", flow: "화면 이탈 → 재생 위치 저장 → 재진입 시 위치 복원", body: "영상 제목을 키로 SharedPreferences에 재생 위치 저장 · 끝까지 재생한 영상의 저장값 삭제",
        code: String.raw`@Override
protected void onStop() {
    super.onStop();
    exoPlayer.stop();

    String key = binding.title.getText().toString() + "_time";
    long position = exoPlayer.getCurrentPosition();
    long duration = exoPlayer.getDuration();

    if ((int) position / 1000 != (int) duration / 1000) {
        SharedPreferenceManager.setLong(context, key, position);
    } else if (SharedPreferenceManager.getAllList(context).containsKey(key)) {
        SharedPreferenceManager.removeKey(context, key);
    }
}

// onResume에서 읽은 위치가 있으면 해당 위치부터 재생
exoPlayer.setMediaItem(firstItem, currentPlayTime);`,
        sourceLabel: "PlayerViewActivity.java",
        source: `${github}/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/PlayerViewActivity.java`,
      },
      {
        title: "JSON 영상 데이터를 목록으로 변환",
        purpose: "선택한 포스터와 재생할 영상 연결", flow: "JSON 파싱 → 목록 표시 → 선택한 인덱스로 영상 재생", body: "assets의 data.json에서 제목·URL·포스터를 각각 분리하고 MainActivity와 Adapter에서 동일한 인덱스 사용",
        code: String.raw`JSONObject videoJsonObject = new JSONObject(bufferSB.toString());
JSONArray videoJsonArray = videoJsonObject.getJSONArray("videos");
lineCount = videoJsonArray.length();

for (int i = 0; i < lineCount; i++) {
    JSONObject video = videoJsonArray.getJSONObject(i);
    titleStringArrays.add(video.getString("title"));
    videoURLArrays.add(video.getString("sources")
        .substring(2, video.getString("sources").length() - 2)
        .replace("\\/", "/"));
    posterURIArrays.add(Uri.parse(video.getString("poster")));
}`,
        sourceLabel: "JsonDocument.java",
        source: `${github}/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/JsonDocument.java`,
      },
    ],
    limitation: "제목을 키로 사용하는 구조라 제목이 같은 영상은 이어보기 상태가 충돌할 수 있음",
  },
  {
    slug: "market-matcher",
    name: "Market Matcher",
    en: "Market Matcher",
    year: "2019",
    role: "필리스 인턴 · Android 전담 · 서버 개발자 협업",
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
    context: "필리스 인턴 근무 중 개발한 프로토타입으로, 농가의 발주 조건 입력과 관리자의 등록 현황 조회를 역할별 화면으로 분리",
    flow: ["역할 선택", "품목·규격 입력", "Retrofit 요청", "관리자 목록 조회"],
    notes: [
      { title: "역할별 화면 분기", purpose: "농가와 관리자에게 필요한 작업 구분", flow: "로그인 → 역할 확인 → 입력 또는 조회 화면", body: "로그인 이후 역할에 따라 농가 입력 화면과 관리자 조회 화면으로 진입하는 구조", sourceLabel: "LoginActivity.java", source: `${github}/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/LoginActivity.java` },
      { title: "비동기 REST 응답", purpose: "서버 응답을 발주 화면에 반영", flow: "요청 → 응답 DTO 수신 → 목록 갱신", body: "Retrofit 인터페이스의 비동기 호출 결과를 DTO로 변환", sourceLabel: "MyAPI.java" },
      { title: "거래 조건 조합", purpose: "발주 품목에 맞는 거래 조건 조회", flow: "품목·규격·중량 선택 → 조건 조회 → 목록 구성", body: "농가는 demand ID로 가격 조건을 찾고, 관리자는 품목·규격·중량을 기준으로 목록을 조합", sourceLabel: "NB_AddFragment.java", source: `${github}/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/Farmer/NB_AddFragment.java` },
    ],
  },
  {
    slug: "health-manager",
    name: "Health Manager",
    en: "Health Manager",
    year: "2021",
    role: "졸업 과제 · Android 개발",
    summary: "약 사진과 보관 장소를 기록하고 정해진 시간에 복약 알림을 제공하는 앱",
    tags: ["Java", "SQLiteOpenHelper", "FileProvider", "AlarmManager", "Firebase"],
    accent: "mint",
    screenshots: [
      { src: "/health-manager/8.png", title: "메인화면", alt: "Health Manager에 등록된 약과 복용 정보를 확인하는 메인 화면", width: 2000, height: 3944 },
      { src: "/health-manager/3.png", title: "캘린더 메모", alt: "Health Manager 캘린더에서 날짜를 선택하고 메모를 확인하는 화면", width: 2000, height: 3927 },
      { src: "/health-manager/4.png", title: "모양으로 약 찾기", alt: "Health Manager에서 약의 식별 표시와 제형, 모양, 색상을 선택하는 검색 화면", width: 2000, height: 3927 },
      { src: "/health-manager/5.png", title: "약국 지도", alt: "Health Manager에서 카카오맵으로 약국 위치를 확인하는 화면", width: 1080, height: 2340 },
      { src: "/health-manager/6.png", title: "약 등록 안내", alt: "Health Manager 약 등록 기능과 복용 정보를 소개하는 화면", width: 2000, height: 3955 },
      { src: "/health-manager/7.png", title: "약 등록", alt: "Health Manager에서 약 사진과 약 이름, 보관 장소, 복용 횟수를 등록하는 화면", width: 2000, height: 3932 },
    ],
    source: `${github}/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/AlarmReceiver.java`,
    notion: "https://jaey-portfolio.notion.site/Health-Manager-a6fab8162fc64db58cdd957116c25aa3?pvs=25",
    overview: "약 등록과 복약 알림",
    context: "약 사진과 보관 정보를 등록한 뒤 복용 시각에 알림을 받고 날짜별로 메모를 남기는 흐름",
    flow: ["MedContract 스키마", "SQLiteOpenHelper CRUD", "FileProvider 이미지 URI", "AlarmManager 복약 알림"],
    notes: [
      { title: "Contract로 SQLite 스키마 정의", purpose: "약 정보와 사진 위치를 한 레코드에 보관", flow: "컬럼 정의 → 테이블 생성 → 약 정보 저장", body: "med 테이블의 ID, 제목, 내용, 이미지 URI, 추가 내용 컬럼을 MedContract에 정의하고, MedDBHelper가 DB_VERSION 7의 SQLiteOpenHelper로 데이터베이스를 관리", code: "public static final String SQL_CREATE_ENTRIES =\n    \"CREATE TABLE \" + MedContract.MedEntry.TABLE_NAME + \" (\"\n    + MedContract.MedEntry._ID + \" INTEGER PRIMARY KEY AUTOINCREMENT,\"\n    + MedContract.MedEntry.COLUMN_NAME_TITLE + \" TEXT,\"\n    + MedContract.MedEntry.COLUMN_NAME_CONTENTS + \" TEXT,\"\n    + MedContract.MedEntry.COLUMN_NAME_IMAGES + \" TEXT,\"\n    + MedContract.MedEntry.COLUMN_NAME_CONTENTS2 + \" TEXT)\";", sourceLabel: "MedDBHelper.java", source: `${github}/Andoird_HealthManager/blob/master/app/src/main/java/app/healthmanager/MedDBHelper.java` },
      { title: "SQLiteOpenHelper로 생성·업그레이드 관리", purpose: "앱에서 사용하는 데이터베이스 생성과 버전 관리", flow: "인스턴스 조회 → 생성 또는 버전 확인 → 필요 시 테이블 재생성", body: "getInstance()로 MedDBHelper 인스턴스를 공유하고, onCreate에서 테이블을 생성. 버전이 바뀌면 기존 테이블을 정리한 뒤 다시 생성하는 구조", code: "public static MedDBHelper getInstance(Context context) {\n  if (sInstance == null) sInstance = new MedDBHelper(context);\n  return sInstance;\n}", sourceLabel: "MedDBHelper.java", source: `${github}/Andoird_HealthManager/blob/master/app/src/main/java/app/healthmanager/MedDBHelper.java` },
      { title: "촬영 이미지를 파일과 DB로 분리", purpose: "약 사진을 약 정보와 연결", flow: "임시 파일 생성 → 카메라에 URI 전달 → DB에 URI 저장", body: "카메라 촬영 전에 앱 전용 Pictures 디렉터리에 임시 JPG 파일을 만들고 FileProvider URI를 카메라에 전달. 생성된 URI를 SQLite의 image 컬럼에 저장해 이미지 파일과 약 데이터를 연결", code: "File storageDir = getExternalFilesDir(Environment.DIRECTORY_PICTURES);\nFile image = File.createTempFile(imageFileName, \".jpg\", storageDir);\nimageFilePath = image.getAbsolutePath();\nphotoUri = FileProvider.getUriForFile(this, getPackageName(), photoFile);", sourceLabel: "MedInfoActivity.java", source: `${github}/Andoird_HealthManager/blob/master/app/src/main/java/app/healthmanager/MedInfoActivity.java` },
      { title: "이미지 리사이징 후 등록", purpose: "등록용 약 사진의 크기 조절", flow: "사진 선택 → Bitmap 변환 → 축소 후 등록", body: "사용자가 고른 약 사진을 Bitmap으로 디코드·축소해 약 정보와 함께 보관", sourceLabel: "MedInfoActivity.java", source: `${github}/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/MedInfoActivity.java` },
      { title: "로컬 반복 알림", purpose: "지정한 시각에 복약 안내", flow: "시각 설정 → 알람 예약 → 수신기 호출 → 알림 표시", body: "예약한 시·분으로 Calendar를 만들고 AlarmManager가 BroadcastReceiver를 호출하면 NotificationCompat으로 알림 생성", sourceLabel: "AlarmReceiver.java" },
      { title: "날짜별 메모 저장", purpose: "날짜별 복약 메모 구분", flow: "날짜 선택 → 메모 작성 → 날짜 키로 기록", body: "CalendarActivity에서 날짜를 키로 Firebase Realtime Database에 메모 저장", sourceLabel: "CalendarActivity.java", source: `${github}/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/CalendarActivity.java` },
    ],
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
      { src: "/lunch-betting/lunch-betting-home.png", title: "홈 화면", alt: "Lunch Betting 오늘의 점심 내기를 시작하거나 결과 기록을 확인하는 홈 화면", width: 406, height: 843 },
      { src: "/lunch-betting/lunch-betting-setup.png", title: "내기 설정", alt: "Lunch Betting 참가 인원과 금액을 입력하는 설정 화면", width: 399, height: 839 },
      { src: "/lunch-betting/lunch-betting-roulette.png", title: "룰렛 실행", alt: "Lunch Betting 참가자 번호가 표시된 룰렛 실행 화면", width: 397, height: 838 },
      { src: "/lunch-betting/lunch-betting-history.png", title: "결제 내역", alt: "Lunch Betting 결제 내역과 당첨자 정보를 확인하는 화면", width: 394, height: 839 },
    ],
    source: `${github}/Android_LunchBetting/blob/593221c62dad2cd1677a36cf9d9e1800d349411a/app/src/main/java/com/example/lunchbetting/RulletRun.java`,
    notion: "https://jaey-portfolio.notion.site/Lunch-Betting-4fc3b06f853d4cbfb5828253c090ba6c?pvs=25",
    overview: "룰렛 추첨과 결과 기록",
    context: "참가자 수에 맞춰 회전판을 구성하고 추첨 결과와 결제 내역을 기기에 보관",
    flow: ["참가자 입력", "PieEntry 생성", "RotateAnimation", "결과 SQLite 기록"],
    notes: [
      { title: "회전판 구성", purpose: "참가자를 회전판에 한 명씩 표시", flow: "참가자 입력 → PieEntry 생성 → 회전판 표시", body: "참가자별 PieEntry를 추가해 조각을 만들고 지정 인원이 있는 경우에는 별도 각도 분기를 적용", sourceLabel: "RulletRun.java" },
      { title: "각도에서 당첨자 계산", purpose: "회전이 멈춘 위치에 해당하는 참가자 선택", flow: "회전각 정규화 → 조각 폭과 비교 → 참가자 선택", body: "회전각을 360으로 나눈 나머지와 조각 폭을 이용해 선택된 참가자 인덱스를 계산", sourceLabel: "RulletRun.java" },
      { title: "결과 기록", purpose: "이전 내기 결과 조회", flow: "회전 종료 → 결과 화면 전달 → SQLite 기록", body: "회전 결과를 StackResult 화면으로 전달하고 DBHelper를 통해 결과 기록을 관리", sourceLabel: "StackResult.java", source: `${github}/Android_LunchBetting/blob/593221c62dad2cd1677a36cf9d9e1800d349411a/app/src/main/java/com/example/lunchbetting/StackResult.java` },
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
      { src: "/newsto/v2.png", title: "방송 뉴스 선택", alt: "Newsto에서 방송 뉴스 매체를 선택하는 화면", width: 2000, height: 3949 },
      { src: "/newsto/v3.png", title: "인터넷 뉴스 선택", alt: "Newsto에서 인터넷 뉴스 매체를 선택하는 화면", width: 2000, height: 3927 },
      { src: "/newsto/v1.png", title: "앱 로고", alt: "Newsto 앱 로고 화면", width: 645, height: 381 },
    ],
    source: `${github}/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/WebviewBook.java`,
    notion: "https://jaey-portfolio.notion.site/Newsto-1d77a6578a5c45d8aed9119971616ad25?pvs=25",
    overview: "매체 저장과 WebView 열람",
    context: "자주 찾는 방송사와 인터넷 언론사를 저장하고 매체별 사이트로 이동",
    flow: ["매체 저장", "SQLite 조회", "Intent 전달", "WebView 열람"],
    notes: [
      { title: "저장된 매체 목록", purpose: "즐겨찾는 언론사를 목록에서 다시 선택", flow: "SQLite 조회 → 행 생성 → 매체 선택", body: "customers 테이블의 name을 읽어 행별 클릭 가능한 뷰를 만들고 다시 열 매체를 선택", sourceLabel: "CustomerListActivity.java", source: `${github}/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/CustomerListActivity.java` },
      { title: "선택값 전달", purpose: "선택한 매체의 뉴스 페이지 열람", flow: "매체 선택 → Intent 전달 → WebView 열람", body: "선택한 매체 이름을 Intent extra로 전달하고 WebviewBook에서 매체별 화면으로 연결", sourceLabel: "WebviewBook.java" },
      { title: "AI News와의 차이", purpose: "뉴스 탐색 단위 비교", flow: "Newsto의 매체 선택 → 사이트 열람 · AI 뉴스의 기사 선택 → 본문 요약", body: "Newsto는 매체 사이트 열람 중심이고, AI News는 기사 본문 수집·요약 중심인 별도 흐름", sourceLabel: "AI 뉴스 구현 사례", source: "/projects/ai-news#deep" },
    ],
  },
];

export function getArchiveProject(slug: string) {
  return archiveProjects.find((project) => project.slug === slug);
}
