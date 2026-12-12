# AI 기반 맞춤형 뉴스 큐레이션 앱

[Notion 프로젝트 상세](https://jaey-portfolio.notion.site/AI-3cc058aa27f38082b970de79b0c8e9e5?pvs=25) · 공개 소스 정적 분석 / 앱 실행 및 성능 측정 제외

## 1. 프로젝트 개요

바쁜 독자가 여러 분야의 기사를 훑고 필요한 본문만 요약해 보는 1인 Android 프로젝트.

## 2. 기술 스택과 적용 위치

Kotlin·Compose로 목록과 상세 화면을 구성한다. Jsoup와 코루틴으로 기사를 수집하고 Coil AsyncImage로 썸네일을 표시한다. Room은 요약·북마크·키워드·설정을 저장한다.

## 3. 구조 및 아키텍처

MainContract의 View/Presenter 계약 아래 NewsPresenter가 화면 요청을 조율하고 NewsRepository가 크롤러·DAO를 연결한다. 전체 기사 목록은 Room이 아닌 프로세스 메모리 NewsMemory에 둔다.

## 4. 핵심 비즈니스 로직

헤드라인과 미리 정의한 분야별 수집을 async로 시작해 awaitAll로 합친다. 결과에 존재하는 분야만 중복 제거해 헤드라인을 먼저 표시한다. 관심 키워드는 제목 부분 일치로 강조하거나 위로 정렬한다. AI가 기사를 추천하는 방식과 다르다.

## 5. 포트폴리오에 실을 구현 사례

**로컬 페이징.** Presenter가 분야별 다음 인덱스와 로딩 플래그를 관리한다. Repository는 관심도·북마크를 반영한 목록을 `subList(startIdx, endIdx)`로 15개씩 자른다. 다음 페이지마다 서버를 호출하는 구조가 아니다.

**요약과 재사용.** 본문이 없으면 생성을 중단한다. 본문이 있으면 Gemini에 세 문장 요약을 요청하고 URL을 키로 Room에 결과를 쓴다. Notion의 모델명 3.6 Flash와 소스의 설정값 `gemini-3.8-flash`가 다르므로 공개 소개에는 Gemini로 쓰고 서비스 가용성은 별도 확인한다.

**삭제 취소.** 삭제한 항목을 보관하고 Snackbar의 액션 결과가 `ActionPerformed`일 때 Presenter로 같은 항목을 넘겨 북마크를 복원한다. 직전 동작 하나를 취소하는 방식이지 전체 편집 이력이 아니다.

## 6. 문제 해결 사례와 근거의 한계

초기 탭 진입 시 중복 로딩과 스크롤 끊김을 다룬 수정 커밋이 있다. 현재 탭의 최초 로딩과 추가 페이지의 로딩 표시를 분리한 과정을 소개할 수 있다. 프레임 시간 전후 측정값은 없다.

## 7. 개선 가능성

다음 페이지에서도 해당 분야 전체를 다시 필터링하고 북마크 링크를 다시 읽는다. 정렬 조건이 유지되는 동안 결과를 재사용하는 방안을 비교할 수 있다. 요약 응답이 null일 때 대체 문구도 캐시되는 경로는 성공 상태와 분리할 만하다.

## 8. 시각화 방향

블루/바이올렛. 크롤링→메모리→탭 목록과 본문→요약→Room을 두 줄로 나눠, AI가 개입하는 위치만 강조한다.

## 9. 인터랙티브 데모 제안

고정 기사 데이터로 관심어 정렬 및 북마크 삭제/취소를 시연한다. 실제 기사 수집이나 모델 호출은 필요 없다.

## 10. 추가 자료

목록·요약 전후·취소 Snackbar 캡처, 초기 로딩 전후 트레이스, 서버를 호출하는 앱 버전이 있다면 해당 커밋.

## 구현 확인 경로

- [NewsCrawler.kt](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/model/NewsCrawler.kt)
- [NewsRepository.kt](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/data/NewsRepository.kt)
- [NewsPresenter.kt](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/presenter/NewsPresenter.kt)
- [SummaryRepository.kt](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/data/SummaryRepository.kt)
- [MainActivity.kt](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/MainActivity.kt)
- [NewsScreen.kt](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/view/NewsScreen.kt)
- [NewsItemComposable.kt](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/src/main/java/com/example/newswithai/view/NewsItemComposable.kt)
- 빌드 의존성: [app/build.gradle.kts](https://github.com/tekken5953/CrawringNewsWithAI/blob/3d756516bb747161571767a3038f9f27e118086a/app/build.gradle.kts)

### 서버가 구현한 것과 앱이 호출하는 것

Android 기본 경로는 Jsoup 직접 수집과 Room 저장이다. 별도 Spring Boot 서버에는 [NewsCollectionScheduler.java](https://github.com/tekken5953/CrawringNewsWithAI_Server_SpringBoot/blob/151053dd5172a007cd5c4b0a66441f510a72e575/src/main/java/com/example/newswithai/server/news/application/NewsCollectionScheduler.java)의 주기 수집, [NewsService.java](https://github.com/tekken5953/CrawringNewsWithAI_Server_SpringBoot/blob/151053dd5172a007cd5c4b0a66441f510a72e575/src/main/java/com/example/newswithai/server/news/application/NewsService.java)의 canonical URL 중복 확인과 최대 50건 페이지 조회, [BookmarkService.java](https://github.com/tekken5953/CrawringNewsWithAI_Server_SpringBoot/blob/151053dd5172a007cd5c4b0a66441f510a72e575/src/main/java/com/example/newswithai/server/bookmark/application/BookmarkService.java)의 소유자별 북마크 조회가 있다. 서버의 API 계약과 PostgreSQL/Flyway 설정은 앱이 그 서버로 요청을 보냈다는 증거가 아니다. 배포·양단 통신은 미검증이므로 다이어그램에서도 분리한다.

### 변경 이력 근거

[초기 로딩·예외 처리 변경](https://github.com/tekken5953/CrawringNewsWithAI/commit/3d756516bb747161571767a3038f9f27e118086a)에서 변경 전후 코드를 비교할 수 있다.
