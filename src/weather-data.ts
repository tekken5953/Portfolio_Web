export const weatherCaptures = [
  { title: "현재 날씨", src: "/weather/forecast.webp", alt: "현재 기온 24.1도와 맑음 아이콘 아래에 습도·풍속·강수량을 표시한 날씨 화면", description: "현재 기온을 중심으로 체감온도와 전날 같은 시각 대비 기온 차이 표시" },
  { title: "실외 대기질", src: "/weather/air.webp", alt: "미세먼지와 오존 등 오염물질별 농도와 등급, 자외선 지수를 표시한 화면", description: "미세먼지와 초미세먼지를 구분하고 오염물질별 농도와 등급 표시" },
  { title: "측정기 요약", src: "/weather/indoor.webp", alt: "측정기의 통합 실내 공기질 점수, 바이러스 확산 지수와 시간대별 변화 그래프", description: "실내 상태는 점수와 등급으로, 초미세먼지 변화는 그래프로 확인" },
  { title: "실시간 지수", src: "/weather/detail.webp", alt: "측정 시각과 온도·습도·조도·소음 및 PM2.5·PM10·이산화탄소 측정값 목록", description: "실시간 지수 탭에서 측정 시각과 센서별 수치·단위 확인" },
];

export const weatherWidgets = [
  { title: "작은 위젯", src: "/weather/widget-compact.webp", width: 269, height: 268, alt: "작은 위젯에 표시된 금토동의 기온 5도와 비 아이콘, 미세먼지 좋음" },
  { title: "넓은 위젯", src: "/weather/widget-wide.webp", width: 531, height: 270, alt: "넓은 위젯에 표시된 12시부터 14시까지의 비 예보와 기온, 습도 및 미세먼지·초미세먼지 등급" },
];

export const weatherStory = {
  widget: {
    title: "홈 화면에서 확인하는 날씨와 대기질",
    compact: "앱을 열지 않고 현재 지역의 기온·날씨·미세먼지 등급 확인",
    wide: "최저·최고 기온과 향후 3시간 예보 표시. 하단에는 습도와 미세먼지·초미세먼지 등급 배치",
  },
  source: "https://jaey-portfolio.notion.site/e5ab8334cc914ba0b815a85bb77163f6",
  overview: "실외 날씨는 공공 데이터로, 실내 공기질은 집 안의 측정기로 확인. 두 정보를 한눈에 볼 수 있는 Android 앱",
  team: "Android·iOS·서버·디자인 각 1명으로 구성된 에어시그널 프로젝트. 서비스 기획·설계 참여, Android 개발·배포 전담",
  release: "Google Play에 Android 앱 직접 등록. 출시 후 업데이트 버전 관리",
  advertising: "Google AdMob 연동으로 네이티브 광고와 배너 광고 게재",
  notes: [
    ["NFC로 등록한 실내 측정기", "NFC 태그에서 읽은 정보로 등록 성공·실패 화면 분기, Room에 기기 목록 저장, MPAndroidChart로 미세먼지 농도 변화 표시"],
    ["위치 데이터 저장과 검증", "날씨 앱의 GPS 데이터를 Room으로 관리하고 메모리 내 테스트 데이터베이스에서 DAO의 위치 데이터 삽입 동작 검증"],
    ["현재 위치의 날씨와 실외 대기질", "Google Location으로 현재 위치 확인. 공공 데이터로 지역별 기온·체감온도와 오염물질별 농도·등급 표시"],
    ["실내 측정기: Bluetooth Classic에서 BLE로", "지역 단위 실외 데이터와 달리 실내 공기질은 별도 기기로 측정. 기기와 앱 사이의 통신을 Bluetooth Classic에서 저전력 방식인 BLE로 전환. 실내 모니터링에 NFC·MQTT도 활용"],
    ["MVVM과 Koin으로 나눈 화면 책임", "MVVM으로 View의 화면 표시와 ViewModel의 상태 관리 분리. Koin 기반 의존성 주입으로 객체 구성과 사용 분리"],
    ["숫자 하나와 시간에 따른 변화를 구분", "측정기 요약에는 통합 점수와 등급, 실시간 지수 탭에는 개별 측정값 표시. MPAndroidChart로 시간에 따른 초미세먼지 농도 변화 시각화"],
    ["알림부터 배포 후 오류 추적까지", "FCM으로 상황별 알림 발송, Crashlytics로 배포 후 오류 추적. JUnit4·Mockito로 단위 테스트, Espresso로 화면 통합 테스트 수행"],
  ],
};

export const weatherExamples = [
  {
    title: "현재 위치를 지역 조회의 출발점으로",
    shot: weatherCaptures[0],
    purpose: "현재 위치에 맞는 지역 예보 확인",
    flow: "위치 권한 확인 → 좌표 조회 → 해당 지역의 날씨 표시",
    description: "지역명과 현재 기온을 함께 보여 주는 첫 화면. 예시는 위치 권한 확인 후 Google Location 좌표로 지역 조회. 좌표가 없으면 (0, 0)으로 대체하지 않고 위치 확인 불가 상태 표시",
    code: `// 위치 권한 확인 후 호출하는 예시
locationClient.getCurrentLocation(
    Priority.PRIORITY_BALANCED_POWER_ACCURACY, cancellationToken
).addOnSuccessListener { location ->
    if (location != null) {
        findRegion(location.latitude, location.longitude)
    } else {
        showLocationUnavailable()
    }
}.addOnFailureListener { showLocationUnavailable() }`,
  },
  {
    title: "실외 대기질: 농도와 등급을 구분해 읽기",
    shot: weatherCaptures[1],
    purpose: "서로 다른 오염물질의 수치와 등급 비교",
    flow: "오염물질 구분 → 단위별 농도 표시 → 등급 확인",
    description: "초미세먼지와 오존을 같은 카드 형식으로 비교. 예시는 오염물질별 단위와 등급을 별도로 표시하고, 등급이 없으면 임의 판정 생략",
    code: `enum class Pollutant(val label: String, val unit: String) {
    PM25("초미세먼지", "μg/m³"),
    OZONE("오존", "ppm")
}

fun airQualityLabel(item: Pollutant, value: String?, grade: String?): String {
    val concentration = value?.let { "$it \${item.unit}" } ?: "농도 정보 없음"
    return "\${item.label} · $concentration · \${grade ?: "등급 정보 없음"}"
}`,
  },
];
