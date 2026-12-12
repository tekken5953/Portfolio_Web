export const weatherCaptures = [
  { title: "현재 날씨", src: "/weather/forecast.webp", alt: "현재 기온 24.1도와 맑음 아이콘 아래에 습도·풍속·강수량을 표시한 날씨 화면", description: "현재 기온을 가장 크게 배치하고 체감온도와 어제 같은 시각의 기온 차이를 곁들였습니다." },
  { title: "실외 대기질", src: "/weather/air.webp", alt: "미세먼지와 오존 등 오염물질별 농도와 등급, 자외선 지수를 표시한 화면", description: "미세먼지와 초미세먼지를 구분하고, 각 오염물질의 농도 옆에 상태 등급을 함께 표시합니다." },
  { title: "측정기 요약", src: "/weather/indoor.webp", alt: "측정기의 통합 실내 공기질 점수, 바이러스 확산 지수와 시간대별 변화 그래프", description: "실내 상태를 점수와 등급으로 먼저 확인하고, 아래 그래프에서 초미세먼지의 변화를 읽습니다." },
  { title: "실시간 지수", src: "/weather/detail.webp", alt: "측정 시각과 온도·습도·조도·소음 및 PM2.5·PM10·이산화탄소 측정값 목록", description: "개별 항목을 확인할 때는 실시간 지수 탭에서 측정 시각과 센서별 수치·단위를 함께 봅니다." },
];

export const weatherStory = {
  source: "https://jaey-portfolio.notion.site/e5ab8334cc914ba0b815a85bb77163f6",
  overview: "실외 날씨는 공공 데이터로, 실내 공기질은 집 안의 측정기로 확인합니다. 서로 다른 두 정보를 별도 앱으로 확인할 필요 없이 한 Android 앱에서 볼 수 있도록 기획했습니다.",
  team: "Android·iOS·서버·디자인 각 1명이 참여한 에어시그널 프로젝트입니다. 서비스 기획과 설계에 참여했고 Android 앱 개발과 배포를 전담했습니다.",
  release: "Android 앱을 Google Play에 직접 등록하고, 출시 후에도 업데이트 버전을 관리했습니다.",
  advertising: "앱에 Google AdMob을 연동해 네이티브 광고와 배너 광고를 게재했습니다.",
  notes: [
    ["현재 위치의 날씨와 실외 대기질", "Google Location으로 위치를 다루고, 공공 데이터로 지역 날씨를 보여 줍니다. 날씨 화면은 현재 기온과 체감온도를, 대기질 화면은 미세먼지·오존 등 항목별 농도와 등급을 보여 줍니다. 같은 지역에서도 기상 상태와 대기 상태를 따로 읽을 수 있습니다."],
    ["실내 측정기: Bluetooth Classic에서 BLE로", "실외 대기질은 지역 단위 정보라 집 안의 상태를 대신하지 못합니다. 실내는 별도 기기의 측정값을 사용했고, 기기와 앱 사이의 무선 통신을 Bluetooth Classic에서 저전력 통신 방식인 BLE로 전환했습니다. 실내 모니터링에는 NFC와 MQTT도 사용했습니다."],
    ["MVVM과 Koin으로 나눈 화면 책임", "Android 앱에는 MVVM과 Koin 기반 의존성 주입을 적용했습니다. MVVM에서 View는 값을 어떻게 그릴지, ViewModel은 화면에 어떤 상태를 제공할지 맡습니다. Koin은 필요한 객체를 사용하는 곳과 그 객체를 구성하는 곳을 분리하는 역할입니다."],
    ["숫자 하나와 시간에 따른 변화를 구분", "측정기 요약에서는 통합 점수와 등급을 먼저 보여 주고, 개별 수치는 실시간 지수 탭에 모았습니다. 그래프와 차트에는 MPAndroidChart를 사용했습니다. 초미세먼지처럼 계속 바뀌는 값은 시간축으로 보면 한 번의 측정값만 볼 때 놓치기 쉬운 변화를 읽을 수 있습니다."],
    ["알림부터 배포 후 오류 추적까지", "상황별 개별 알림에는 Firebase Cloud Messaging을, 배포 후 앱 오류 추적에는 Firebase Crashlytics를 사용했습니다. 단위 테스트에는 JUnit4와 Mockito를, 사용자 화면을 통한 통합 테스트에는 Espresso를 사용했습니다."],
  ],
};

export const weatherExamples = [
  {
    title: "현재 위치를 지역 조회의 출발점으로",
    shot: weatherCaptures[0],
    description: "첫 화면은 지역명과 현재 기온을 함께 보여 줍니다. 이 앱에서 사용한 Google Location을 설명하기 위해, 위치 권한을 받은 뒤 전달받은 좌표를 지역 조회에 넘기는 경우를 예로 들었습니다. 좌표를 얻지 못한 경우는 좌표 (0, 0)으로 대신하지 않습니다.",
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
    description: "실외 대기질 화면에서는 초미세먼지와 오존을 같은 모양의 카드로 비교하지만, 두 농도의 단위는 다릅니다. 예시는 항목에 맞는 단위를 붙이고 등급은 별도 값으로 표시합니다. 등급이 없을 때 농도만 보고 임의로 ‘좋음’을 붙이지 않습니다.",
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
