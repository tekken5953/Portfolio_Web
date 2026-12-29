export const controllerStory = {
  source: "https://jaey-portfolio.notion.site/8cf50ba3400d4ca7bfb2de7178b530b4",
  team: "기획·Android·펌웨어·디자인 각 1명으로 구성된 4인 팀에서 기획·설계 30% 참여, Android 앱 개발 전담",
  contract: "MQTT 메시지를 발행하는 쪽과 구독하는 쪽이 같은 기준으로 통신할 수 있도록 연동 규격 설계 및 문서 작성",
  model: "장치 식별은 바이트 값과 문자열 키를 짝지은 Device 열거형으로, 측정 정보는 CPM 데이터 모델로 구분해 표현하고 펌웨어와 앱 사이에서 사용하는 프로토콜 구조를 개발 가이드로 정리",
  notes: [
    ["ESP32와 연결 · Bluetooth Classic", "Android 앱에서 RFCOMM 소켓으로 ESP32 펌웨어와 연결하고, 같은 소켓의 입력 스트림과 출력 스트림으로 장비 상태 수신과 사용자 요청 송신 처리"],
    ["구현을 따라 읽는 리모트 앱 가이드", "기기 연결 화면에서 통신 스레드로 이어지는 흐름을 구성도와 플로 차트로 정리하고, 통신 데이터를 표현하는 모델과 열거형을 프로토콜 설명과 함께 문서화"],
    ["앱에서 장비로 · 모드 변경", "Android 화면에서 자동 또는 수동 모드를 선택하면 Bluetooth Classic으로 장비에 모드 변경 요청"],
    ["장비에서 앱으로 · 진행 상태", "장비가 보내는 검사 진행 상태를 수신해 Android 화면에 표시"],
    ["스마트폰과 태블릿 · 조작 화면", "Kotlin 기반 커스텀 뷰로 스마트폰과 태블릿의 조작 화면 구현"],
  ],
};

export const controllerScreens = [
  { src: "/controller/summary.webp", title: "요약 정보", alt: "시스템 초기화 안내와 입자 크기별 미세먼지 농도를 함께 표시한 화면", width: 1024, height: 600 },
  { src: "/controller/units.webp", title: "유닛 상태", alt: "장치 구성 요소별 상태를 아이콘과 ON·OFF·TEST 텍스트로 구분한 표", width: 1229, height: 768 },
  { src: "/controller/pump.webp", title: "샘플 펌프", alt: "원형 표시기에 자동 모드 동작 상태를 표시한 샘플 펌프 화면", width: 1229, height: 768 },
].map(shot => ({ ...shot, description: shot.alt }));

const guide = "https://github.com/tekken5953/EBT_GuideLine/blob/899b960fd0043240df8259920a0c48174c4e6cbf/biobat.md";

export const controllerExcerpts = [
  {
    title: "하나의 연결에서 읽기와 쓰기 분리",
    body: "연결된 BluetoothSocket에서 입력·출력 스트림을 각각 확보해 장비 상태를 읽는 경로와 앱 요청을 보내는 경로 구분",
    purpose: "장비 상태 수신과 사용자 요청 송신 구분",
    flow: "RFCOMM 연결 → 스트림 확보 → 상태 수신 또는 모드 변경 요청",
    code: "mInputStream = mBluetoothSocket.inputStream\nmOutputStream = mBluetoothSocket.outputStream",
    source: guide + "#L133-L134",
  },
  {
    title: "프로토콜 값을 코드에서 다루는 방식",
    body: "장치 식별자를 숫자만으로 다루지 않고 바이트 값과 문자열 키를 같은 열거형 항목에 묶어 표현",
    purpose: "펌웨어와 앱 사이의 장치 식별 기준 통일",
    flow: "장치 식별 바이트 → Device 항목 → 문자열 키",
    code: "enum class Device(val byte: Byte, val key: String) {",
    source: guide + "#L272",
  },
];

export const controllerFlow = [
  { label: "모드 변경 요청", steps: ["Android 모드 선택", "출력 스트림", "ESP32 펌웨어"] },
  { label: "상태 수신", steps: ["ESP32 상태 정보", "입력 스트림", "Android 상태 화면"] },
];
