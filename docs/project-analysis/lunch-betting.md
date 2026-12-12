# Lunch Betting

[Notion 프로젝트 상세](https://jaey-portfolio.notion.site/Lunch-Betting-4fc3b06f853d4cbfb5828253c090ba6c?pvs=25) · 공개 소스 정적 분석 / 앱 실행 및 성능 측정 제외

## 1. 프로젝트 개요

참가자와 금액을 입력해 점심값을 낼 사람을 고르고 결과를 기록하는 1인 앱.

## 2. 기술 스택과 적용 위치

Java, AndroidBootstrap, MPAndroidChart의 PieChart, RotateAnimation, SQLite. 웹용 Bootstrap이 아니다.

## 3. 구조 및 아키텍처

설정 화면의 참가자 정보를 Intent extras로 RulletRun에 넘긴다. 회전·당첨 안내 후 StackResult와 DBHelper가 결과 기록을 다룬다.

## 4. 핵심 비즈니스 로직

참가자마다 `PieEntry(1f, …)`를 추가한다. 회전각을 360으로 나눈 나머지와 섹터 폭으로 당첨자 인덱스를 계산한다. 지정 인원이 있는 분기에서는 무작위 각도를 재계산한다.

## 5. 포트폴리오에 실을 구현 사례

Notion의 ‘랜덤한 회전 시간’과 달리 애니메이션 길이는 `setDuration(7000)`으로 고정이다. 달라지는 것은 각도이며 DecelerateInterpolator로 멈출 때 감속한다.

## 6. 문제 해결 사례와 근거의 한계

그려진 조각과 결과 메시지를 같은 회전각에서 도출하는 구현을 보여줄 수 있다. 지정 결과 분기가 있어 항상 공정한 균등 추첨이라고 설명하지 않는다.

## 7. 개선 가능성

섹터 폭에 정수 나눗셈을 쓰므로 360이 인원수로 나누어떨어지지 않는 경우 경계값을 테스트한다. 각도→인덱스 계산을 순수 함수로 분리하면 화면 없이 검증할 수 있다.

## 8. 시각화 방향

여러 색의 원판 옆에 포인터 각도와 선택된 조각을 함께 표시한다.

## 9. 인터랙티브 데모 제안

참가자 수와 최종 각도를 바꾸며 선택 인덱스를 살펴본다. 모션 감소 설정에서는 회전을 생략하고 결과를 표시한다.

## 10. 추가 자료

실제 설정→회전→저장 녹화, 허용 참가자 수와 지정 모드 설명.

## 구현 확인 경로

- [RulletRun.java](https://github.com/tekken5953/Android_LunchBetting/blob/593221c62dad2cd1677a36cf9d9e1800d349411a/app/src/main/java/com/example/lunchbetting/RulletRun.java)
- [DBHelper.java](https://github.com/tekken5953/Android_LunchBetting/blob/593221c62dad2cd1677a36cf9d9e1800d349411a/app/src/main/java/com/example/lunchbetting/DBHelper.java)
- [StackResult.java](https://github.com/tekken5953/Android_LunchBetting/blob/593221c62dad2cd1677a36cf9d9e1800d349411a/app/src/main/java/com/example/lunchbetting/StackResult.java)
- 빌드 의존성: [app/build.gradle](https://github.com/tekken5953/Android_LunchBetting/blob/593221c62dad2cd1677a36cf9d9e1800d349411a/app/build.gradle)
