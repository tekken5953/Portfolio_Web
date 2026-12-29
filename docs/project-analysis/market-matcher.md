# Market Matcher

[Notion 프로젝트 상세](https://jaey-portfolio.notion.site/Market-Matcher-df77ebef66094b5caf9749898752d111?pvs=25) · 공개 소스 정적 분석 / 앱 실행 및 성능 측정 제외

## 1. 프로젝트 개요

농부와 도매상의 수주·납품을 연결하는 프로토타입. Notion 기재: 서버 1명과 협업, Android 전담.

사용자 확인(2026-12-30): 필리스 인턴 재직 중 개발한 프로토타입. 기존 프로젝트 연도 2019년과 인턴 기간 2020.06~2020.08의 관계는 추가 확인 필요.

## 2. 기술 스택과 적용 위치

Java, Android Fragment·RecyclerView, Retrofit 2, Gson, OkHttp 로깅 인터셉터. MySQL은 Notion의 서버측 기술이며 Android 내부 DB가 아니다.

## 3. 구조 및 아키텍처

LoginActivity에서 관리자와 농가 진입점을 나눈다. Farmer·Manager 패키지별 Fragment가 MyAPI 인터페이스의 비동기 호출 결과를 DTO로 받는다.

## 4. 핵심 비즈니스 로직

농가 화면에서 품목→수요 규격→가격·한도 순으로 옵션을 받아 판매를 등록한다. 관리 화면에서는 품목·중량으로 목록을 좁히고 수량×단가로 금액을 표시한다.

## 5. 포트폴리오에 실을 구현 사례

Notion의 ‘역할별 페이지’는 단순한 메뉴 차이가 아니다. NB_AddFragment가 demand ID로 가격 조건을 찾는 반면 Manager_ListFragment는 판매 데이터 안의 규격·품목을 따라가 목록을 조합한다.

## 6. 문제 해결 사례와 근거의 한계

서로 다른 역할이 같은 거래를 어떻게 입력하고 조회하는지 API 모델과 함께 설명할 수 있다. `enqueue`는 비동기 호출 근거이지 무한 스크롤이나 지연 감소의 근거는 아니다.

## 7. 개선 가능성

여러 Fragment가 Retrofit 클라이언트를 구성한다. 공통 설정을 공유하고 빠르게 다른 품목을 선택했을 때 오래된 응답이 새 선택을 덮지 않는지 검증할 만하다.

## 8. 시각화 방향

그린/아이보리. 같은 거래 한 건을 농가 입력 화면과 관리자 조회 화면에 나란히 표시한다.

## 9. 인터랙티브 데모 제안

샘플 품목과 규격을 고르면 단가와 예상 금액이 바뀌고 역할을 전환하면 목록 형태로 보인다.

## 10. 추가 자료

두 역할의 동일 거래 화면, 익명화한 응답 예시, 페이징이 구현된 버전과 채팅 시연 자료.

## 구현 확인 경로

- [LoginActivity.java](https://github.com/tekken5953/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/LoginActivity.java)
- [MyAPI.java](https://github.com/tekken5953/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/Retrofit/MyAPI.java)
- [NB_AddFragment.java](https://github.com/tekken5953/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/Farmer/NB_AddFragment.java)
- [Manager_ListFragment.java](https://github.com/tekken5953/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/src/main/java/app/marketandroid/Manager/Manager_ListFragment.java)
- 빌드 의존성: [app/build.gradle](https://github.com/tekken5953/Android_MarketAndroid/blob/e6ce6b55b4ba2fb74e60aa154c256d1e00f80fb8/app/build.gradle)
