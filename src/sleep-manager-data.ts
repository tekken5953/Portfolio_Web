import { sleepCover } from "./data";

export const sleepStatisticsCaptures = [
  { src: "/sleep-manager/statistics-weekly.webp", title: "주간 통계", alt: "유효 녹음 일수·시간과 코골이 의심 횟수, 주간 막대그래프 화면", description: "이전 기간과 유효 녹음 시간 기반 감지 빈도 비교" },
  { src: "/sleep-manager/statistics-selected.webp", title: "날짜 선택 통계", alt: "선택한 날짜의 녹음 시간과 코골이 의심 그래프를 강조한 화면", description: "그래프 선택과 일별 통계 연동" },
  { src: "/sleep-manager/heatmap.webp", title: "코골이 집중 시간대 히트맵", alt: "집중 시간대 요약 및 날짜별 시간당 감지 횟수 색상 격자와 범례", description: "녹음 시작일과 현지 시각 기준 24시간 집계" },
  { src: "/sleep-manager/heatmap-selected.webp", title: "히트맵 선택 상세", alt: "선택한 시간대의 감지 횟수와 유효 시간, 시간당 횟수 및 녹음 기록 이동 버튼", description: "선택 시간대의 집계 근거와 해당 날짜의 기록 조회" },
].map((shot) => ({ ...shot, width: 1080, height: 2277 }));

export const sleepReportCaptures = [
  { src: "/sleep-manager/share-preview.webp", title: "공유 미리보기 · 디자인 시안", alt: "요약형·상세형 선택과 다섯 가지 표시 옵션을 포함한 통계 공유 디자인 시안", description: "공유 형식 및 개인정보 표시 옵션", width: 390, height: 1027 },
  { src: "/sleep-manager/report-weekly-summary.webp", title: "주간 요약형 · 디자인 시안", alt: "주간 녹음과 코골이 의심 통계 요약형 리포트 디자인 시안", description: "1080 × 1350 PNG", width: 1080, height: 1350 },
  { src: "/sleep-manager/report-weekly-detail.webp", title: "주간 상세형 · 디자인 시안", alt: "주간 일별 추세와 날짜별 24시간 히트맵 상세형 리포트 디자인 시안", description: "1080 × 2400 PNG", width: 1080, height: 2400 },
  { src: "/sleep-manager/report-monthly-detail.webp", title: "월간 상세형 · 디자인 시안", alt: "월간 주차별 추세와 24시간 시간대별 집계를 포함한 상세 리포트 디자인 시안", description: "1080 × 2400 PNG", width: 1080, height: 2400 },
];

export const sleepCaptures = [
  {
    ...sleepCover,
    title: "메인 화면",
    description: "취침 환경 설정과 녹음 시작, 이전 기록 조회",
  },
  {
    src: "/sleep-manager/calibration.webp",
    title: "녹음 환경 설정",
    alt: "선풍기와 공조기를 끈 상태에서 주변 소리 측정 진행률과 남은 시간을 표시한 화면",
    description: "취침 위치의 주변 소음을 측정하고 감지 기준 설정",
  },
  {
    src: "/sleep-manager/recording.webp",
    title: "실시간 녹음",
    alt: "녹음 경과 시간과 종료 버튼 아래에 실시간 마이크 입력 크기를 선 그래프로 표시한 화면",
    description: "녹음 경과 시간과 최근 12초의 실시간 dBFS 그래프",
  },
  {
    src: "/sleep-manager/result.webp",
    title: "기록 상세 및 다시 듣기",
    alt: "유효 녹음 시간과 코골이·잠꼬대 의심 횟수, 유형별 필터와 클립 재생·삭제 버튼이 있는 기록 상세 화면",
    description: "유효 녹음 시간과 소리 유형별 감지 횟수, 저장된 클립 재생",
  },
].map((shot) => ({ ...shot, width: sleepCover.width, height: sleepCover.height })).concat([
  sleepStatisticsCaptures[0],
  sleepStatisticsCaptures[2],
]);

export const sleepOverview = [
  ["환경 측정", "휴대폰을 둘 위치에서 조용할 때와 선풍기·공조기를 켰을 때의 소음을 측정하고 최종 취침 환경에 맞춰 감지 기준 설정"],
  ["녹음", "최근 12초의 마이크 입력 크기를 그래프로 확인하고 화면을 잠근 뒤에도 백그라운드 녹음 유지"],
  ["분석", "기기에 내장한 YAMNet으로 코골이 의심과 잠꼬대 의심(음성 감지) 구간 구분"],
  ["기록 확인", "이전 기록에서 유효 녹음 시간과 누락 구간, 최초 감지 경과 시간과 시간대별 코골이 의심 그래프 확인 및 저장한 클립 다시 듣기"],
  ["변화 추적", "주·월간 유효 녹음 통계, 감지 추세와 24시간 코골이 집중 시간대 히트맵"],
  ["리포트 공유", "선택 기간과 표시 항목을 반영한 요약형·상세형 이미지 공유 설계 · 구현 확인 대기"],
];

export const periodRows = [
  ["기간 비교", "주간·월간 전환 및 이전·다음 기간 이동, 진행 중 기간은 이전 기간의 동일 경과 일수와 비교"],
  ["녹음 통계", "유효 녹음 일수·총 유효 녹음 시간·일평균 녹음 시간"],
  ["감지 통계", "코골이 의심·잠꼬대 의심(음성 감지)의 횟수·누적 지속 시간·시간 비율·시간당 횟수와 이전 기간 대비 변화량, 미분류 소음의 횟수"],
  ["그래프 연동", "막대·꺾은선그래프로 추세 확인, 날짜 선택 시 그래프 강조와 일별 상세 및 해당 녹음 기록 연결"],
  ["진입 안내", "DataStore 기반 최초 날짜 선택 튜토리얼과 상세 최초 표시 시 자동 스크롤"],
];

export const heatmapRows = [
  ["24시간 집계", "현지 시각의 녹음 시작일 기준 주간 7일 또는 월간 전체 날짜에 실제 시간대별 감지 건수와 유효 녹음 시간 집계"],
  ["색상 기준", "시간당 감지 횟수로 색상 구분, 밤·새벽(22~07시)과 낮(08~21시) 시간대 탐색"],
  ["집중 분석", "15분 이상 유효 녹음 셀, 3일 이상·누적 60분 이상 표본을 기준으로 집중 시간대 산출, 최다 감지 시간대와 집중 구간 감지 비율 요약"],
  ["데이터 상태", "미녹음·감지 0건·미래 날짜·표본 부족·녹음 누락·짧은 녹음 및 기타 집계 제외 구분, 셀 상세에서 정확한 원인 확인"],
  ["기록 연동", "셀 선택 시 감지 횟수·유효 시간·시간당 횟수 확인 및 선택 날짜 녹음 기록 이동"],
];

export const reportRows = [
  ["출력 형식", "주간·월간 요약형 1080 × 1350 PNG 및 상세형 1080 × 2400 PNG"],
  ["시각화", "일별·주차별 추세 그래프, 상세형의 주간 24시간 히트맵과 월간 24시간 시간대별 집계"],
  ["미리보기", "실제 출력 PNG 미리보기 및 선택한 표시 옵션에 맞춘 콘텐츠 재배치"],
  ["표시 옵션", "날짜, 이전 기간 대비 변화량, 코골이 집중 시간대, 잠꼬대 의심, 미분류 소음의 노출 범위 선택"],
  ["공유 경로", "FileProvider의 임시 읽기 권한 및 Android Sharesheet 기반 임시 PNG 공유, 추가 저장소 권한 없이 전달하는 구조"],
];

export const audioStages = [
  {
    label: "마이크 입력",
    title: "AudioRecord",
    body: "사용자가 녹음을 시작하면 마이크 포그라운드 서비스에서 AudioRecord로 소리 수집 · 녹음 종료 시 마이크 자원 해제",
    files: ["RecordingService.kt", "PcmCapture.kt"],
  },
  {
    label: "PCM 프레임",
    title: "PCM16 · 16 kHz · Mono",
    body: "모노 입력을 100ms마다 1,600개 샘플로 묶고 누락 구간을 추적할 수 있도록 프레임마다 순번 부여",
    files: ["PcmFormat.kt", "PcmCapture.kt"],
  },
  {
    label: "음량 계산",
    title: "RMS → dBFS",
    body: "프레임의 실효값(RMS)을 디지털 최대 진폭 기준의 dBFS로 변환해 실시간 그래프와 감지 기준 비교에 사용",
    files: ["PcmLevel.kt", "RecordingMonitor.kt"],
  },
  {
    label: "소음 후보 추출",
    title: "환경별 시작·종료 기준",
    body: "최종 취침 환경에서 측정한 배경 소음에 맞춰 후보 구간을 추출하고 감지 직전의 소리까지 포함해 모델 입력 구성",
    files: ["Calibration.kt", "NoiseCandidateExtractor.kt"],
  },
  {
    label: "온디바이스 추론",
    title: "MediaPipe · YAMNet",
    body: "PCM 샘플을 정규화한 뒤 MediaPipe Tasks Audio의 AudioClassifier로 공개 YAMNet 모델(TFLite)을 실행해 코골이와 음성 점수 추출",
    files: ["YamnetAudioClassifier.kt", "ClassifiedNoiseStream.kt"],
  },
  {
    label: "분류와 집계",
    title: "후보별 이벤트 판정",
    body: "코골이 점수 기준을 충족한 100ms 프레임을 병합하고 미감지 간격으로 구간을 분리 · 긴 음성과 기기 미디어 재생 중 감지된 음성 제외 후 유형별 집계",
    files: ["AudioClassifier.kt", "SpeechGroupGate.kt", "RecordingStatistics.kt"],
  },
  {
    label: "기기 내부 저장",
    title: "기록 · 설정 · 클립",
    body: "Room에는 녹음 세션과 감지 기록, Preferences DataStore에는 환경 보정값과 저장 설정 보관 · 동의한 경우에만 선별 구간을 AAC 파일로 저장",
    files: ["RecordingRepository.kt", "CalibrationStore.kt", "ClipPreferences.kt", "ClipCapture.kt", "ClipSelector.kt", "AacClipEncoder.kt", "ClipStorage.kt"],
  },
  {
    label: "결과 화면",
    title: "Jetpack Compose",
    body: "MVVM 구조에서 ViewModel이 조회 결과를 StateFlow로 전달하고 Compose와 Material 3로 기록 상세, 주·월간 추세 그래프 및 24시간 히트맵 표시",
    files: ["SessionViewModel.kt", "RecordingResultContent.kt", "PeriodStatistics.kt", "StatisticsViewModel.kt", "StatisticsGraph.kt", "SnoringHeatmapCard.kt"],
  },
];

export const sleepNotes = [
  {
    title: "배경 소음에 맞춘 감지 기준",
    problem: "마이크 감도와 팬 소음에 따라 같은 음량에서도 달라지는 감지 결과",
    method: [
      "조용한 상태와 팬 작동 상태를 각각 측정한 뒤 최종 취침 환경에서 100ms 단위 PCM 프레임의 RMS를 dBFS로 변환",
      "최종 환경 음량의 90백분위수(P90)보다 6dB 높은 값을 시작 기준으로, 시작보다 3dB 낮은 값을 종료 기준으로 설정",
      "시작 기준을 2프레임 연속 초과하면 후보 생성, 종료 기준을 5프레임 연속 밑돌면 후보 종료",
    ],
    effect: "경계 부근의 작은 음량 변화로 인한 반복 감지 방지",
    files: ["Calibration.kt", "PcmLevel.kt", "NoiseCandidateExtractor.kt"],
  },
  {
    title: "코골이 의심과 음성 감지 구분",
    problem: "음량만으로 구별하기 어려운 코골이와 음성, 야간 테스트에서 영상 음성이 잠꼬대 의심으로 잡힌 사례",
    method: [
      "음량 기준을 넘긴 후보에 직전 최대 1초의 소리를 포함하고, 긴 후보는 1초씩 겹치는 3초 구간으로 분할",
      "MediaPipe Tasks Audio에 공개 YAMNet 모델을 연결해 코골이 점수 0.5 이상을 우선 분류하고, 그 외 음성 점수 0.5 이상을 잠꼬대 의심(음성 감지) 후보로 분류",
      "코골이 점수 0.5 이상 예측과 겹치는 100ms 프레임만 병합하고 미감지 간격을 사이에 둔 이벤트 분리",
      "기기 미디어 재생 중이거나 같은 그룹에서 음성이 누적 10초 이상이면 해당 음성 그룹 제외 · 두 점수 모두 기준 미달이거나 추론 실패 시 미분류 처리",
    ],
    effect: "분석 서버 없이 기기에서 소리 유형 분류 및 장시간 음성 후보 제외",
    files: ["YamnetAudioClassifier.kt", "ClassifiedNoiseStream.kt", "AudioClassifier.kt", "SpeechGroupGate.kt"],
  },
  {
    title: "오디오 수집과 AI 추론 분리",
    problem: "추론이나 저장이 늦어질 때 마이크 입력 지연과 대기 데이터 증가 가능성",
    method: [
      "Microphone Foreground Service에서 Kotlin Coroutines로 수집과 분석을 분리하고 최대 32프레임의 Channel로 두 작업 연결",
      "버퍼가 가득 차면 가장 오래된 프레임부터 제거하고 예상 순번과 실제 순번의 차이로 누락 구간 기록",
      "100프레임을 처리할 때마다 또는 누락 발견 시 진행 상태를 저장하고 비정상 종료된 세션은 중단 상태로 복구",
    ],
    effect: "대기 메모리 사용량 제한과 입력 누락 구간의 통계 반영",
    files: ["RecordingService.kt", "RecordingMonitor.kt", "RecordingRepository.kt"],
  },
  {
    title: "유효 녹음 시간 기준의 통계",
    problem: "입력 누락과 감지 구간 중복으로 인한 시간당 횟수와 누적 지속 시간의 왜곡 가능성",
    method: [
      "실제로 처리한 프레임으로 유효 녹음 시간을 계산하고 1시간 이상부터 시간당 횟수 표시",
      "겹치는 감지 구간은 합집합으로 지속 시간을 합산하고 누락 구간을 가로지르는 간격은 평균 반복 간격 계산에서 제외",
      "녹음 시작부터 유형별 첫 감지까지의 경과 시간 계산 및 현지 시각의 정각을 기준으로 코골이 의심 횟수 집계",
    ],
    effect: "지속 시간의 중복 합산 방지와 시간대별 미감지·입력 누락 구분",
    files: ["RecordingStatistics.kt", "RecordingTimeline.kt", "HourlySnoringCard.kt", "RecordingTimelineCard.kt"],
  },
  {
    title: "녹음 시간 차이를 고려한 기간 집계",
    problem: "녹음 시간이 다른 날짜의 감지 건수만으로는 감지 빈도 비교가 어려운 문제",
    method: [
      "기간 내 감지 횟수와 유효 녹음 시간을 각각 합산해 가중 시간당 횟수 및 지속 시간 비율 산출",
      "감지 구간의 합집합을 이용한 중복 지속 시간 제거와 자정·월말을 넘는 녹음의 시작일 기준 귀속",
      "유효 시간 1시간 미만의 완료 기록 및 중단 기록을 집계 제외로 구분하고 누락 시간과 미분석 음성 기록 분리",
    ],
    effect: "녹음 시간 차이, 분석 여부 및 데이터 누락을 고려한 기간별 비교",
    files: ["PeriodStatistics.kt", "StatisticsPeriod.kt", "RecordingStatistics.kt"],
  },
  {
    title: "Compose 통계 시각화와 화면 상태 동기화",
    problem: "여러 그래프의 날짜 선택과 기간 전환, 기록 상세 이동 간 상태 불일치 가능성",
    method: [
      "ViewModel과 StateFlow 기반 통계 상태 관리, Dispatchers.Default에서 기간 집계",
      "날짜 선택과 그래프 강조 연동 및 주·월간 전환 시 선택일 또는 기준일 유지",
      "기록 화면 복귀와 데이터 삭제 후 통계 갱신, DataStore 기반 최초 진입 안내 상태 관리",
    ],
    effect: "기간과 기록 탐색 중 일관된 선택 상태 및 집계 데이터 표시",
    files: ["StatisticsViewModel.kt", "StatisticsUiState.kt", "StatisticsScreen.kt", "StatisticsGraph.kt", "StatisticsGraphModel.kt", "StatisticsPreferences.kt"],
  },
  {
    title: "24시간 히트맵 렌더링 최적화",
    problem: "월간 최대 31일 × 24시간 데이터의 Compose 초기 구성 및 스크롤 비용",
    method: [
      "LazyColumn 기반 날짜 행 지연 구성 및 가로 뷰포트의 가시 시간 열과 여유 열만 구성",
      "그래프 축·레이블 계산 결과 재사용과 요약·격자·선택 상세의 별도 목록 항목화",
      "미감지와 표본 부족·누락 상태를 구별하고 최초 선택 상세만 자동 스크롤",
    ],
    effect: "UI-STAT-01의 API 34 디버그 에뮬레이터 월간 히트맵 동일 12회 스와이프에서 프레임 시간 중앙값 2,200ms → 150ms · 전후 지연 프레임 100%, 실기기 성능 및 후속 개선 수치 미검증",
    files: ["SnoringHeatmap.kt", "SnoringHeatmapCard.kt", "StatisticsScreen.kt", "StatisticsGraph.kt"],
  },
  {
    title: "통계 이미지 생성 및 공유 · 구현 확인 대기",
    problem: "기기 화면 크기와 무관한 이미지 출력, 통계 수치 일치 및 개인정보 노출 범위 관리",
    method: [
      "기존 기간 집계 데이터를 재사용하는 고정 해상도 요약형·상세형 PNG 생성 설계",
      "표시 옵션에 따른 레이아웃 재배치 및 실제 출력 이미지와 미리보기 일치 계획",
      "FileProvider와 Android Sharesheet를 통한 임시 파일 읽기 권한 전달 설계",
    ],
    effect: "설계 목표 · 수치 일관성과 공유 형식 및 개인정보 노출 범위 선택",
    files: [],
  },
];

export const clipLimits = [
  ["10초", "클립당 최대 길이"],
  ["50개", "세션당 최대 개수"],
  ["100MB", "전체 클립 한도"],
  ["30일", "녹음 종료 후 보관"],
];

export const sleepValidation = [
  ["단위 테스트", "JUnit 기반 감지 기준·분류·중복·누락 구간·기간 집계·그래프 및 히트맵 검증 기록"],
  ["에뮬레이터", "API 34 화면 꺼짐 10분 녹음과 중단 복구, 주·월간 통계 화면 및 날짜 선택·기록 연동 계측 테스트 기록"],
  ["자동화", "GitHub Actions의 단위 테스트, 디버그 APK 빌드 및 API 34 Android Instrumentation Test 구성 · 최신 히트맵 이동 테스트 CI 재검증 대기"],
  ["실기기", "야간 녹음 피드백을 바탕으로 연속 음성 필터 추가 · 장시간 야간 녹음과 필터 적용 후 오탐·누락 검증 진행 중"],
  ["공개 전 확인", "최신 히트맵 렌더링·스크롤 및 M4A 파일 선택기 실기기 검증, 리포트 생성·옵션·수치 일치·이미지 공유 및 실제 출력 캡처 확인"],
];
