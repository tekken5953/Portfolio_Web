# Movie Player App

[Notion 프로젝트 상세](https://jaey-portfolio.notion.site/Movie-Player-App-ab4d6513a8054a98adc2e14ffc44eb95?pvs=25) · 공개 소스 정적 분석 / 앱 실행 및 성능 측정 제외

## 1. 프로젝트 개요

목록에서 영상을 고르고 재생 위치·화면 밝기·소리를 제어하는 1인 앱.

## 2. 기술 스택과 적용 위치

Java, ExoPlayer 2.18.1, Android View Binding, SharedPreferences, Glide(포스터), org.json. Jsoup 의존성은 있으나 확인한 목록 파싱에는 사용하지 않는다.

## 3. 구조 및 아키텍처

JsonDocument가 assets의 JSON을 읽고 목록 어댑터가 포스터를 그린다. PlayerViewActivity는 Intent의 제목·URL로 MediaItem을 만들고 재생 제어를 담당한다.

## 4. 핵심 비즈니스 로직

onStop에서 플레이어를 멈추고 제목 기반 키에 위치를 저장한다. 끝까지 본 경우 키를 제거한다. 복귀 시 저장 위치를 읽고 포커스를 얻으면 해당 위치의 항목을 준비한다.

## 5. 포트폴리오에 실을 구현 사례

Notion의 ‘재생 상태를 DB에 저장’은 실제로 `setMediaItem(firstItem, currentPlayTime)`에 쓸 위치를 SharedPreferences에서 복원하는 구현이다. JSON 배열의 제목·영상 주소·포스터가 재생 목록의 입력이다.

## 6. 문제 해결 사례와 근거의 한계

중간에 이탈한 영상과 끝까지 본 영상을 다르게 다루는 분기를 사례로 제시한다. PiP는 Notion상 경험이며 이 경로만으로 동작을 입증하지 않는다.

## 7. 개선 가능성

제목이 같으면 이어보기 키가 충돌한다. 안정적인 영상 ID를 쓰고, stop과 별도로 플레이어 release 시점을 명시할 여지가 있다. sources 문자열의 양끝을 잘라내는 대신 JSON 배열로 읽는 편이 안전하다.

## 8. 시각화 방향

검정/빨강. 재생 타임라인에 이탈→복귀 위치를 표시한다.

## 9. 인터랙티브 데모 제안

재생 바를 이동한 뒤 화면을 나갔다 돌아오면 직전 위치와 완주 후 초기화가 어떻게 다른지 보여 준다.

## 10. 추가 자료

배포 권한이 있는 영상·포스터와 이어보기 캡처, PiP 시연 원본.

## 구현 확인 경로

- [JsonDocument.java](https://github.com/tekken5953/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/JsonDocument.java)
- [VideoListAdapter.java](https://github.com/tekken5953/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/VideoListAdapter.java)
- [PlayerViewActivity.java](https://github.com/tekken5953/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/PlayerViewActivity.java)
- [SharedPreferenceManager.java](https://github.com/tekken5953/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/src/main/java/app/smartscreenapp/SharedPreferenceManager.java)
- 빌드 의존성: [app/build.gradle](https://github.com/tekken5953/MoviePlayerApp/blob/c2e5cdb3b913a14d819ee1ae81ec2c742704f8bc/app/build.gradle)
