# Newsto

[Notion 프로젝트 상세](https://jaey-portfolio.notion.site/Newsto-1d77a6578a5c45d8aed9119971616ad3?pvs=25) · 공개 소스 정적 분석 / 앱 실행 및 성능 측정 제외

## 1. 프로젝트 개요

선호 언론사를 골라 뉴스를 읽는 1인 Android 프로젝트. 기사 본문을 수집하는 서비스와 매체 사이트를 여는 서비스를 구분할 수 있는 초기 사례다.

## 2. 기술 스택과 적용 위치

Java, Android WebView·WebViewClient, SQLite, XML 메뉴, Intent.

## 3. 구조 및 아키텍처

언론사·방송사별 WebView Activity와 목록·즐겨찾기 화면으로 분리되어 있다. DBManager가 customers 테이블을 읽고 쓰며 CustomerListActivity가 행마다 클릭 가능한 뷰를 생성한다.

## 4. 핵심 비즈니스 로직

저장된 name을 표시하고 선택 시 WebviewBook에 Intent extra로 전달한다. 매체별 WebView는 링크 이동을 화면 안에서 처리한다.

## 5. 포트폴리오에 실을 구현 사례

Notion의 ‘웹뷰를 통해 크롤링’은 확인한 소스 기준으로 매체 웹페이지 열람이다. 기사 HTML을 구조화하는 AI News의 Jsoup 수집과 다르다. 즐겨찾기 역시 기사 요약이 아니라 매체 선택 흐름을 중심으로 설명한다.

## 6. 문제 해결 사례와 근거의 한계

자주 보는 매체로 다시 들어가는 과정을 목록→저장값→열람 화면으로 추적할 수 있다. 이것을 실제 장애 해결 사례나 AI News의 리뉴얼이라고 부르지 않는다.

## 7. 개선 가능성

매체별 화면의 중복을 URL과 이름을 받는 공통 뷰로 줄일 수 있다. DBManager의 NULL 비교는 `IS NULL`로, 이름 조건은 바인딩 인자로 바꾸는 것이 적절하다.

## 8. 시각화 방향

흑백 신문 지면에 매체 바로가기를 배치하고 AI News와 ‘선택 대상: 매체/기사’를 비교한다.

## 9. 인터랙티브 데모 제안

샘플 매체를 즐겨찾기에 추가하고 다시 열어 본다. 외부 사이트를 프레임에 삽입하지 않고 선택 흐름만 재현한다.

## 10. 추가 자료

실제 메뉴·즐겨찾기 캡처, 매체 로고 이용 범위, 당시 지원 기기 화면.

## 구현 확인 경로

- [CustomerListActivity.java](https://github.com/tekken5953/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/CustomerListActivity.java)
- [DBManager.java](https://github.com/tekken5953/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/DBManager.java)
- [WebviewBook.java](https://github.com/tekken5953/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/WebviewBook.java)
- [WebView0.java](https://github.com/tekken5953/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/src/main/java/my/namecard/WebView_BroadCast/WebView0.java)
- 빌드 의존성: [app/build.gradle](https://github.com/tekken5953/Android_Newsto/blob/6868ec51ae94f297c49dfa9f9a32a17a7be2b607/app/build.gradle)
