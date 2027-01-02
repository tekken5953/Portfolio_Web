# Phase 1 · 콘텐츠 인벤토리

[공개 Notion 포트폴리오](https://jaey-portfolio.notion.site/206c29fe84814adc81cc953905d611ea)의 주요 프로젝트 목록과 8개 상세 페이지를 [명세](../PORTFOLIO_SPEC.md)와 대조했다. 최초 분석에서는 공개 Android 저장소 6개와 AI News 서버 1개의 기본 브랜치 소스를 읽고 문서의 코드 링크를 커밋에 고정했다. 2026-12-29 사용자 요청으로 수면 매니저를 추가해 현재 대표 4개와 일반 5개다.

| 프로젝트 | 기술 설명의 중심 | 근거 수준 |
|---|---|---|
| [수면 매니저](project-analysis/sleep-manager.md) | 취침 환경 보정과 기기 내 소리 분류, 주·월간 유효 녹음 통계, 24시간 히트맵, 클립 내보내기 및 공유 리포트 설계 | Android 소스·검증 기록·기존 캡처 4장·테스트 화면 4장·공유 디자인 시안 4장 |
| [AI 기반 맞춤형 뉴스 큐레이션 앱](project-analysis/ai-news.md) | 기사 수집·로컬 페이징과 AI 요약의 경계 | Notion + 고정 커밋의 소스 |
| [한눈에 보는 날씨 앱](project-analysis/weather.md) | 실외 예보와 실내 공기질을 한 화면에 담는 방식 | 공개 Notion 서술. 내부 구현·수치 미검증 |
| [바이오 에어로졸 진단 장치 블루투스 컨트롤러](project-analysis/bluetooth-controller.md) | Classic 제어와 실시간 진행 상태 | 공개 Notion 서술. 내부 구현·수치 미검증 |
| [Movie Player App](project-analysis/movie-player.md) | 재생 위치의 저장·복원 | Notion + 고정 커밋의 소스 |
| [Market Matcher](project-analysis/market-matcher.md) | 역할별 입력과 조회의 차이 | Notion + 고정 커밋의 소스 |
| [Health Manager](project-analysis/health-manager.md) | 날짜별 메모와 기기 내 반복 알림 | Notion + 고정 커밋의 소스 |
| [Lunch Betting](project-analysis/lunch-betting.md) | 각도에서 당첨자를 계산하는 과정 | Notion + 고정 커밋의 소스 |
| [Newsto](project-analysis/newsto.md) | 매체 즐겨찾기와 WebView 열람 | Notion + 고정 커밋의 소스 |

## 디자인 방향

대표 프로젝트는 기술 이름보다 사용자 행동으로 시작한다. 기사를 저장했다 취소하는 장면, 실외에서 실내 관측으로 전환하는 장면, 장비 상태가 바뀌는 장면을 먼저 보여 준 뒤 이를 설명하는 데이터 흐름을 붙인다. 회사 프로젝트는 승인된 화면과 공개 동작만 사용한다. 일반 프로젝트는 한 장면과 한 가지 코드 결정으로 짧게 읽히게 한다.

데스크톱은 고정된 실기기 캡처 옆에 단계 설명을 배치하고 모바일은 같은 순서를 세로로 읽게 한다. Android 그린은 주요 액션에 한정하고 프로젝트별 색은 도표의 구분에 사용한다. 상태는 색 외에 텍스트로도 표시한다. 모션 없이도 모든 단계를 읽도록 하고 데모에는 ‘웹 시뮬레이션’을 명시한다. 성장 비교는 Newsto의 매체 선택과 AI News의 기사 단위 처리를 나란히 두되 후속 버전으로 표현하지 않는다.

## 현재 보유 자료와 검증 범위

작업 시작 시 루트에는 지침·명세와 빈 docs, public, src 폴더가 있었고 웹 패키지·빌드 대상·로컬 이미지·영상은 없었다. [자료 목록](missing-assets.md)은 저장소 README에서 찾은 외부 참조와 추가 요청을 구별한다. 링크 존재는 원본의 화질·사용 허가를 의미하지 않는다. Notion의 역할과 성과는 작성자 진술이며, 코드에서 설계 이유나 개인 기여율을 역산하지 않았다. 이번 단계는 문서 작업으로 Android 앱·회사 장비·웹사이트를 실행한 결과가 아니다.
