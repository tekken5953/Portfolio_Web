# 수면 매니저 · 2026-12-29

기존 Notion 8개를 유지하고 사용자 지정 Android 프로젝트 1개를 추가했다. [공개 저장소](https://github.com/tekken5953/DreamManagerAndroid)는 인증 정보 없는 GET에서 HTTP 200과 저장소 제목을 확인했다. 구현 근거는 로컬 YourDreamAndroid의 Kotlin 소스와 문서다. 공개 브랜치와 로컬 소스의 일치를 가정하지 않고 저장소 첫 화면에만 연결했다. 개발 인원과 개인 프로젝트 여부는 기재하지 않았다.

## Android 구현 근거

Android 프로젝트는 읽기 전용으로 조사했다. 아래 경로는 `app/src/main/java/app/sleepmanager/` 기준이다. 의존성과 마이크 서비스 유형은 `app/build.gradle.kts`와 `app/src/main/AndroidManifest.xml`에서 확인했다.

| 과제 | 코드에서 확인한 처리 | 관련 파일 |
|---|---|---|
| 마이크 감도와 배경 소음 차이 | 16 kHz 모노 PCM16을 100ms씩 읽어 RMS를 dBFS로 환산. 최종 환경 P90 + 6dB를 2프레임 연속 초과하면 진입하고 시작보다 3dB 낮은 기준을 5프레임 연속 밑돌면 종료 | `domain/audio/PcmFormat.kt`, `audio/PcmCapture.kt`, `audio/PcmLevel.kt`, `domain/calibration/Calibration.kt`, `domain/detection/NoiseCandidateExtractor.kt` |
| 음량만으로 구분하기 어려운 소리 | 직전 최대 1초 확보, 긴 후보는 1초씩 겹치는 3초 창으로 분할. MediaPipe Tasks Audio로 공개 YAMNet 모델 실행. 0.5 이상 코골이 우선, 이어서 0.5 이상 음성 후보 판정. 실패는 미분류로 처리하고 미분류 기록에도 별도 음량·길이 조건 적용 | `audio/YamnetAudioClassifier.kt`, `audio/ClassifiedNoiseStream.kt`, `domain/detection/AudioClassifier.kt` |
| 영상 음성 오탐 | 기기 미디어 재생 또는 그룹 내 누적 음성 10초 이상이면 음성 후보 제외. 입력 누락 시간을 무음으로 세지 않고 음성 미감지 10초 후 그룹 종료 | `audio/SpeechGroupGate.kt`, `service/RecordingService.kt` |
| 장시간 녹음 중 분석 지연 | 수집과 분석 코루틴 사이의 Channel을 32프레임으로 제한하고 포화 시 오래된 입력부터 제거. 순번으로 누락을 기록하고 100프레임마다 또는 누락 시 진행 상태 저장. 비정상 종료 기록은 중단 상태로 복구. 음량 표시는 최근 12초로 제한 | `service/RecordingService.kt`, `domain/session/RecordingMonitor.kt`, `data/RecordingRepository.kt` |
| 중복과 누락에 따른 통계 왜곡 | 실처리 시간 1시간 이상부터 시간당 횟수 계산. 지속 시간은 구간 합집합, 평균 간격은 누락을 가로지르는 값 제외. 최초 감지까지의 경과 시간과 현지 정각별 횟수 표시 | `domain/session/RecordingStatistics.kt`, `domain/session/RecordingTimeline.kt`, `ui/session/RecordingTimelineCard.kt`, `ui/session/HourlySnoringCard.kt` |
| 설정과 녹음 기록 구분 | Room의 세션·감지 기록, Preferences DataStore의 보정값·클립 저장 설정, ViewModel의 StateFlow와 Compose 결과 화면 | `data/RecordingDatabase.kt`, `data/CalibrationStore.kt`, `data/ClipPreferences.kt`, `ui/session/SessionViewModel.kt`, `ui/session/RecordingResultContent.kt` |
| 오디오 보관 범위 | 분석용 PCM 폐기. 동의 시 선별 구간만 MediaCodec으로 AAC 인코딩하고 백업 제외 내부 경로에 저장. 클립당 최대 10초, 세션당 50개, 전체 100,000,000바이트, 종료 후 30일 보관 정책 | `audio/ClipCapture.kt`, `domain/detection/ClipSelector.kt`, `audio/AacClipEncoder.kt`, `data/ClipStorage.kt`, `data/RecordingRepository.kt`, `ui/session/ClipPlayback.kt` |

## 검증 경계

- `README.md`, `PROGRESS.md`, `PROGRESS_ISSUE.md`에서 감지 기준·분류·통계 단위 테스트와 API 34 에뮬레이터의 화면 꺼짐 10분 녹음, 권한 회수, 중단 복구 검증 기록을 확인했다. 음성 분류와 클립 저장은 README 요약보다 최신인 소스와 진행표를 우선했다.
- 야간 피드백과 15-07의 음성 필터 구현, REVIEW-16-11의 첫 감지·시간대별 그래프 검증을 구분했다. 실제 휴대폰 8시간 야간 녹음과 변경 후 오탐·누락 확인은 미완료다. 캡처 수치로 정확도나 안정성을 추정하지 않았다.
- `.github/workflows/android-ci.yml`의 단위 테스트, APK 빌드, API 34 계측 테스트 구성을 확인했다. 이번 웹 작업에서 Android 빌드·테스트 또는 원격 CI를 실행하지 않았다.

## 웹 반영과 캡처

- 홈의 대표 프로젝트를 741px 이상 2열, 그 아래 1열로 구성했다. Kotlin, Jetpack Compose, YAMNet, AudioRecord로 탐색할 수 있다.
- `/projects/sleep-manager` 상세는 개요, 8단계 분석 흐름, 펼치는 구현 사례 4건, 녹음 및 데이터 관리, 검증과 한계로 구성했다.
- 원본 ZIP을 읽기 전용으로 열어 아래 네 파일만 기존 sharp로 WebP 변환했다. 원본 크기 1080 × 2340을 유지하고 EXIF·IPTC·XMP·ICC가 없는지 확인했다. 캡처의 ‘수면 녹음’ 표기와 사례 수치를 유지했다.

| 원본 파일 | public/sleep-manager | 용도 |
|---|---|---|
| KakaoTalk_20261229_141024234_10.jpg | home.webp | Hero, 대표 카드, 갤러리 첫 화면 |
| KakaoTalk_20261229_141024234_07.jpg | calibration.webp | 녹음 환경 설정 |
| KakaoTalk_20261229_141024234.jpg | recording.webp | 실시간 녹음 |
| KakaoTalk_20261229_141024234_05.jpg | result.webp | 기록 상세 및 다시 듣기 |

## 웹 검증 결과

- `npm run check`, `npm run lint`, `npm run build` 통과. PowerShell에서 npm.cmd로 실행했다. 수면 매니저 상세는 정적 경로로 생성됐다.
- 운영 빌드를 로컬 Chrome 159에서 확인했다. 홈과 신규 상세는 라이트·다크 각 360, 390, 430, 768, 1024, 1280, 1440, 1920px에서 문서 가로 넘침이 없었다. 대표 4개 배치, 기존 8개 상세 진입, Hero 5개 전환, 기술 필터, 다음 프로젝트와 기록 링크를 확인했다.
- 기존 CaptureGallery에서 360·1440px 네 장의 전환, 설명, 원본 크기 확대와 뒤로 가기, 390px 터치 에뮬레이션에서 카드 이동·화면 선택·저장 단계 선택을 확인했다. 라디오 방향키, Shift+Tab 확대 링크, 목차 이동, Tab·Enter로 분석 8단계, Space로 구현 노트 4개를 확인했다.
- 원본 WebP를 단독으로 열었을 때 요청되는 `/favicon.ico`의 404는 기존 `src/app/icon.svg`에서 만든 32px 아이콘으로 해결했다. 최종 검사에서 브라우저 콘솔 및 페이지 오류는 없었다.
- 기존 Health Manager 상세의 흐름도는 360px에서 문서 너비가 485px였다. 이전 CSS와 변경 후 CSS가 동일해 이번 수정 범위에서 제외했다. 이 검증은 Chrome의 뷰포트와 터치 에뮬레이션 기준이며 실제 휴대폰 브라우저와 보조기기 검증은 포함하지 않았다.

## 2026-12-30 · 대표 순서와 AI 활용 안내

- 홈 대표 프로젝트와 상세 탐색을 수면 매니저 → AI 뉴스 큐레이션 → 한눈에 보는 날씨 앱 → 바이오 에어로졸 장치 컨트롤러 → 프로젝트 기록 순으로 연결했다. 번호와 다음 링크는 대표 목록 순서에 맞추고 각 카드의 이미지는 프로젝트 식별자로 연결했다. Hero도 수면 매니저부터 시작한다.
- 사용자가 확인한 개발 과정의 AI 활용을 수면 매니저 이미지 우측 상단에 ‘AI 활용’ 배지로 표시했다. 홈 푸터에는 ‘AI를 활용해 개발한 포트폴리오 웹사이트’ 문구를 추가했다.
- 타입 검사, 린트, 운영 빌드 통과. Chrome에서 위 8개 너비와 두 테마의 배지 위치와 홈 푸터, Hero 5개 전환, 상세 4개의 번호와 다음 링크를 확인했다. 콘솔 오류와 홈 가로 넘침은 없었다.
