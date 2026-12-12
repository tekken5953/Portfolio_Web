# Health Manager

[Notion 프로젝트 상세](https://jaey-portfolio.notion.site/Health-Manager-a6fab8162fc64db58cdd957116c25aa3?pvs=25) · 공개 소스 정적 분석 / 앱 실행 및 성능 측정 제외

## 1. 프로젝트 개요

약 사진·보관 장소를 기록하고 복약 시각 알림과 날짜별 메모를 제공하는 졸업 과제. Android 개발자 2명이 기능과 디자인을 분담했으며 개인 기능별 소유권은 미확인이다.

## 2. 기술 스택과 적용 위치

Java, SQLiteOpenHelper, Bitmap, AlarmManager·BroadcastReceiver·NotificationCompat, Firebase Realtime Database. Daum 지도 JAR 의존성과 카카오 지도 웹 링크가 있으나 같은 실행 경로는 아니다.

## 3. 구조 및 아키텍처

MedInfoActivity가 사진·약 정보와 알람 설정을 다룬다. AlarmReceiver가 알림을 만들고 CalendarActivity는 날짜를 키로 Firebase에 메모를 쓴다.

## 4. 핵심 비즈니스 로직

사용자가 고른 사진을 디코딩·축소해 등록한다. 예약 시 시·분으로 Calendar를 만들고 미래 시각 분기에서 24시간 간격의 로컬 반복 알람을 요청한다.

## 5. 포트폴리오에 실을 구현 사례

Notion은 FCM을 예약 알림과 연결하지만 확인한 호출은 `setInexactRepeating` → BroadcastReceiver → 알림 채널이다. 서버 푸시와 로컬 스케줄링을 구분해야 한다. 캘린더 메모 쓰기도 Firebase Storage에 사진을 올리는 것과는 다르다.

## 6. 문제 해결 사례와 근거의 한계

코드 리뷰에서 발견한 재현 후보: 이미 지난 시각을 선택하면 내일로 날짜를 옮기고 안내하지만 실제 등록 호출은 else 안에만 있다. 과거에 해결했던 장애로 소개하지 않는다.

## 7. 개선 가능성

날짜 보정 후 공통 분기에서 알람을 등록하고 자정 전후를 검증한다. 원본 비트맵을 먼저 전부 읽은 뒤 축소하는 경로는 디코딩 시 샘플링을 검토한다.

## 8. 시각화 방향

민트/화이트. 날짜별 메모 저장과 기기 내 알림 예약을 서로 다른 선으로 보여 준다.

## 9. 인터랙티브 데모 제안

가상 현재 시각 전후로 알림 시간을 선택하고 다음 예약 예정일을 확인한다. 수정 제안 동작과 원본 동작을 분리한다.

## 10. 추가 자료

가상 약 정보를 쓴 등록·알림 캡처, 두 개발자의 담당 범위, 지도 원본 화면 및 Storage 업로드 근거.

## 구현 확인 경로

- [MedInfoActivity.java](https://github.com/tekken5953/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/MedInfoActivity.java)
- [AlarmReceiver.java](https://github.com/tekken5953/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/AlarmReceiver.java)
- [CalendarActivity.java](https://github.com/tekken5953/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/CalendarActivity.java)
- [MedDBHelper.java](https://github.com/tekken5953/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/MedDBHelper.java)
- [MainActivity.java](https://github.com/tekken5953/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/src/main/java/app/healthmanager/MainActivity.java)
- 빌드 의존성: [app/build.gradle](https://github.com/tekken5953/Andoird_HealthManager/blob/becbfa49ff430812743e6ad48ffa4869b69666bc/app/build.gradle)
