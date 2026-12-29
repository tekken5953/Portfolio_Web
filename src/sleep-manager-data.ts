import { sleepCover } from "./data";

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
].map((shot) => ({ ...shot, width: sleepCover.width, height: sleepCover.height }));

export const sleepOverview = [
  ["환경 측정", "휴대폰을 둘 위치에서 조용할 때와 선풍기·공조기를 켰을 때의 소음을 측정하고 최종 취침 환경에 맞춰 감지 기준 설정"],
  ["녹음", "최근 12초의 마이크 입력 크기를 그래프로 확인하고 화면을 잠근 뒤에도 백그라운드 녹음 유지"],
  ["분석", "기기에 내장한 YAMNet으로 코골이 의심과 잠꼬대 의심(음성 감지) 구간 구분"],
  ["기록 확인", "이전 기록에서 유효 녹음 시간과 누락 구간, 최초 감지 경과 시간과 시간대별 코골이 의심 그래프 확인 및 저장한 클립 다시 듣기"],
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
    body: "겹치는 분석 구간의 점수를 후보별로 모아 유형을 판정하고 긴 음성과 기기 미디어 재생 중 감지된 음성을 걸러낸 뒤 유형별 횟수와 지속 시간 집계",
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
    body: "MVVM 구조에서 ViewModel이 조회 결과를 StateFlow로 전달하고 Compose와 Material 3로 첫 감지 시각, 시간대별 그래프와 클립 목록 표시",
    files: ["SessionViewModel.kt", "RecordingResultContent.kt", "HourlySnoringCard.kt"],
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
];

export const clipLimits = [
  ["10초", "클립당 최대 길이"],
  ["50개", "세션당 최대 개수"],
  ["100MB", "전체 클립 한도"],
  ["30일", "녹음 종료 후 보관"],
];

export const sleepValidation = [
  ["단위 테스트", "JUnit으로 감지 기준 경계값, 코골이·음성 분류 우선순위, 중복·누락 구간과 시간대별 통계 계산 검증"],
  ["에뮬레이터", "API 34에서 화면을 끈 채 10분 연속 녹음, 마이크 권한 회수와 중단된 세션 복구 확인"],
  ["자동화", "GitHub Actions에 단위 테스트, 디버그 APK 빌드와 API 34 에뮬레이터의 Android 계측 테스트 구성"],
  ["실기기", "야간 녹음 피드백을 바탕으로 연속 음성 필터 추가 · 장시간 야간 녹음과 필터 적용 후 오탐·누락 검증 진행 중"],
];
