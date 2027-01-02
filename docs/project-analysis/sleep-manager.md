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

## 2027-01-03 · 기간 통계, 히트맵, 클립 내보내기 및 공유 디자인 갱신

Android 프로젝트 `C:/Users/tekke/AndroidStudioProjects/YourDreamAndroid`의 소스와 진행 문서, 로컬 커밋 기록을 읽기 전용으로 조사했다. 2026년부터 2027년 1월 3일까지의 개발 기록이 확인되어 기간을 2026~2027로 갱신했다. 공개 저장소 연결과 개발·실기기 검증 진행 상태를 유지했다.

### 최신 구현 근거

| 항목 | 최신 소스에서 확인한 내용 | 관련 파일 (app/src/main/java/app/sleepmanager/ 기준) |
|---|---|---|
| 코골이 감지 경계 (FIX-18-01) | 후보 전체 최고점 방식에서 점수 0.5 이상 예측과 겹치는 100ms 프레임 병합 방식으로 변경, 미감지 간격에 따른 이벤트·클립 분리 | `audio/ClassifiedNoiseStream.kt`, `domain/detection/AudioClassifier.kt` |
| 주·월간 집계 | 시작일과 현지 시각 기준 귀속, 유효 시간 1시간 이상 완료 세션, 진행 중 기간의 이전 동등 일수 비교, 합집합 지속 시간·가중 시간당 횟수·시간 비율, 음성 미분석 구분. 미분류 소음은 건수 집계 | `domain/session/PeriodStatistics.kt`, `domain/session/StatisticsPeriod.kt`, `domain/session/RecordingStatistics.kt` |
| Compose 시각화 | ViewModel / StateFlow, Dispatchers.Default 집계, 기간 및 날짜 선택, Canvas 그래프·접근성·레이블 계산 재사용, 상세 기록 이동과 삭제 후 갱신, DataStore 최초 안내 | `ui/statistics/StatisticsViewModel.kt`, `StatisticsUiState.kt`, `StatisticsScreen.kt`, `StatisticsGraph.kt`, `StatisticsGraphModel.kt`, `data/StatisticsPreferences.kt` |
| 히트맵 | 22시부터의 24시간 축, 시간별 유효 시간당 감지 건수, 미녹음·미감지·누락·표본 부족·미래·제외 상태. 셀 15분, 집중 분석 3일·60분 기준 및 인접 2시간 우선. 날짜 행 지연 구성과 UI-STAT-06 가시 열 및 여유 열 구성, 요약·격자·선택 상세 LazyColumn 항목 분리 | `domain/session/SnoringHeatmap.kt`, `ui/statistics/SnoringHeatmapCard.kt`, `StatisticsScreen.kt` |
| 클립 관리 (CLIP-23-01) | 유형별 클립 재생·삭제와 더보기 메뉴의 파일 저장, 시스템 CreateDocument 선택기로 M4A 원본 복사본 저장, 기존 용량·기간 정책 유지 | `ui/SleepManagerScreen.kt`, `ui/session/SessionViewModel.kt`, `data/ClipStorage.kt` |

UI-STAT-01은 Galaxy_S24_API_34 디버그 에뮬레이터에서 동일 계측 APK로 월간 히트맵 표시 후 gfxinfo 초기화, 가로·세로 왕복 각각 3회(총 12회 스와이프) 비교한 기록이다. 중앙값 2,200ms → 150ms, P90 4,650ms → 300ms, P95 4,950ms → 350ms였으며 전후 지연 프레임은 모두 100%였다. 단일 에뮬레이터 비교로 UI-STAT-06의 최초 진입 성능 및 실기기 성능은 미검증이다.

계측 기록은 REVIEW-19-09, UI-STAT-01/04/05, UI-STAT-06/07 및 CLIP-23-01을 참고했다. 2027-01-03 CI-FIX-02의 기록상 Android CI #22 단위 테스트 및 APK 빌드는 통과했지만 남은 히트맵 탐색 계측 1건의 수정 후 CI 재검증은 대기 상태다. M4A 내보내기 시스템 파일 선택기 실기기 확인도 대기 중이다.

### 통계 이미지 공유 공개 전 확인

`PROGRESS_ISSUE.md` PLAN-23-11 및 `PROGRESS.md` DOMAIN-23-12~REVIEW-23-19에 공유 계획과 완료 기준을 확인했다. 현재 소스에는 공유 리포트 생성·FileProvider·Android Sharesheet 구현이 확인되지 않고 개발 작업 8건의 완료 표시가 없다. 따라서 상세에 요약형·상세형 PNG, 주간/월간 집계, 표시 옵션, 미리보기, 임시 읽기 권한 설계를 표시하고 구현 확인 대기로 표기했다. 공유 관련 Kotlin 파일명은 추가하지 않았다.

공개 전 실제 앱에서 주·월간 4종 PNG 생성(1080×1350 및 1080×2400), 통계 수치 일치, 5종 옵션과 재배치, 공유 미리보기와 대상 파일 일치, 추가 저장소 권한 없는 임시 URI 전달, 공유 취소·오류·파일 정리, 기기 검증 및 CI 확인 필요.

### 신규 화면

기존 네 장을 보존하고 아래 여덟 장을 sharp 품질 90 WebP로 변환했다. 테스트 데이터가 사용된 계측 캡처만 추가했고, 공유 관련 이미지는 사용자 제공 ZIP의 디자인 시안으로 표시했다. 원본 비율과 크기를 유지했다.

| 원본 상대 경로 | public/sleep-manager 파일 | 원본 크기 |
|---|---|---|
| build/statistics-review-final/statistics-review/weekly.png | statistics-weekly.webp | 1080×2277 |
| build/statistics-review-final/statistics-review/weekly-selected.png | statistics-selected.webp | 1080×2277 |
| app/build/statistics-heatmap-review/weekly-heatmap.png | heatmap.webp | 1080×2277 |
| app/build/statistics-heatmap-review/weekly-heatmap-selected.png | heatmap-selected.webp | 1080×2277 |
| stitch_ui/_2/screen.png | share-preview.webp | 390×1027 |
| stitch_ui/v2_1080_1350_1/screen.png | report-weekly-summary.webp | 1080×1350 |
| stitch_ui/v2_1080_2400_1/screen.png | report-weekly-detail.webp | 1080×2400 |
| stitch_ui/v2_1080_2400_2/screen.png | report-monthly-detail.webp | 1080×2400 |

홈 카드의 세 번째 이미지를 주간 통계로 교체하고 상세 갤러리를 6장으로 확장했다. 7개 목차, 주간 통계와 날짜 선택 화면, 히트맵과 선택 상세 비교, 공유 미리보기 및 리포트 시안 비교를 구성했다. 기존 네 구현 사례를 유지하면서 기간 집계·상태 동기화·히트맵 렌더링·공유 설계 사례를 추가했다. 이미지 확대는 기존 CaptureLink를 재사용했다.

### 웹 검증 결과

- `npm run check`, `npm run lint`, `npm run build` 통과. 수면 매니저 상세 정적 경로 생성 확인. `git diff --check` 통과.
- 로컬 운영 빌드를 실제 Chrome의 Playwright 뷰포트로 확인했다. 홈 및 수면 매니저 상세의 다크·라이트 각각 360, 390, 430, 768, 1024, 1280, 1440, 1920px에서 가로 넘침 없음, 대표 카드 4개 및 통계 이미지 교체 확인.
- 390·1440px에서 갤러리 6장 전환, 확대·두 배 확대·Escape 닫기, 7개 목차 앵커, 본문 이미지 8장 확대·다음 이미지·닫기 및 원본 비율을 확인했다.
- 대표 카드, 통계 및 히트맵 비교, 공유 시안의 데스크톱·모바일 캡처를 시각 확인했다. 본문 이미지 가로 너비를 지정해 지연 로딩 전 공간을 유지하도록 보완했다.
- 기존 프로젝트 8개 상세 경로를 390·1440px에서 정상 응답 및 제목 표시 확인했다. 최종 브라우저 검사에서 콘솔·페이지 오류와 실패 HTTP 응답은 없었다.
- 웹 뷰포트 기반 브라우저 검사이며 실제 모바일 브라우저와 Android 앱 실행은 포함하지 않았다. Android 소스 및 문서는 수정하지 않았으며 원격 푸시·배포 없이 로컬 작업만 수행했다.
