# Android Developer Portfolio Website

## 1. 프로젝트 개요

Android 개발자 이재영의 개인 포트폴리오 웹사이트를 제작한다.

기존 Notion 포트폴리오와 GitHub 프로젝트를 분석하여
개발자의 기술적 전문성, 문제 해결 능력, 실무 경험,
지속적인 성장 과정을 효과적으로 전달하는 웹사이트를 구현한다.

기존 Notion 포트폴리오에서 부족했던 기술적인 설명을 보강하고,
템플릿 구조로 인해 표현하기 어려웠던 디자인과 인터랙션을 구현한다.

웹사이트 자체의 완성도 역시 개발자의 역량을 보여줄 수 있도록
디자인, 사용자 경험, 성능, 유지보수성을 모두 고려한다.

---

## 2. 참고 자료

### GitHub
https://github.com/tekken5953?tab=repositories

### Notion Portfolio
https://jaey-portfolio.notion.site/206c29fe84814adc81cc953905d611ea?pvs=74

### 기술 블로그
https://tekken5953.tistory.com/

### 자료 활용 우선순위

1. 사용자가 직접 제공한 정보
2. Notion 포트폴리오의 프로젝트 상세 내용
3. 해당 프로젝트의 GitHub 실제 소스 코드
4. GitHub README 및 프로젝트 문서

Notion에 등록된 프로젝트 8개만 분석 대상으로 한다.

GitHub의 전체 저장소를 분석하거나 학습용 예제 프로젝트를
포트폴리오에 임의로 추가하지 않는다.

단, 대상 프로젝트에 직접 연결된 서버 저장소는
동일 프로젝트의 구성 요소로 분석할 수 있다.

외부 자료에 접근할 수 없는 경우 접근하지 못한 범위를 명시하고
확인되지 않은 내용을 임의로 작성하지 않는다.

---

## 3. 개발자 프로필

이름: 이재영
영문 이름: jaeY-Lee
직무: Android Developer

핵심 전문 분야:
- Android Native Application
- Kotlin / Java
- Jetpack Compose
- Bluetooth / BLE
- IoT Device Integration
- MQTT Communication
- REST API
- AI Integration

### 경력

#### 에어시그널
2022.06 ~ 2024.12

- 공공 데이터를 활용한 날씨 앱 기획 및 배포
- BLE 및 Bluetooth Classic 개발
- 자사 IoT 장비 연동 Remote 앱 개발
- MQTT Pub/Sub 기반 통신 개발
- Firmware 코드 수정 및 기존 기능 개선

#### 필리스 (인턴)
2020.06 ~ 2020.08

- 농산물 발주 관리 앱 Market Matcher 프로토타입 개발
- 베타 테스트 및 CS 구축 참여
- 기존 서비스 앱 디자인 수정 참여

### 학력

대전대학교 컴퓨터공학부 졸업
2014.02 ~ 2021.02

### 개발자 성향

- 새로운 기술에 대한 높은 호기심
- 문제의 원인을 끝까지 추적하는 집요함
- 지속적인 개선을 위한 자기주도적인 개발
- 학습 내용을 기술 블로그에 기록하고 공유
- 커피, 요리, 독서, 운동에 관심이 있음

총 경력 기간은 기존 Notion에 2년 7개월로 기재되어 있다.
새로운 경력 정보를 임의로 추가하지 않는다.

---

## 4. 프로젝트 분석 범위

아래 8개 프로젝트만 포트폴리오에 포함한다.

### Featured Projects

#### 01. AI 기반 맞춤형 뉴스 큐레이션 앱

관련 저장소:
https://github.com/tekken5953/CrawringNewsWithAI

관련 서버 저장소:
https://github.com/tekken5953/CrawringNewsWithAI_Server_SpringBoot

중점 분석 항목:
- Kotlin
- Jetpack Compose
- MVP Architecture
- Gemini API
- Jsoup Web Crawling
- Coroutine
- 뉴스 데이터 처리
- 동적 카테고리 구성
- 페이징 처리 방식
- 북마크 및 실행 취소
- 이미지 로딩
- UI 상태 관리
- 성능 최적화
- Spring Boot 서버 구조
- 클라이언트와 서버의 실제 연동 여부

#### 02. 한눈에 보는 날씨 앱

중점 분석 항목:
- 공공 데이터 API
- 날씨 데이터 수집 및 가공
- Kotlin / Java
- Spring Boot
- 사용자 인터페이스 설계
- 네트워크 통신
- 예외 처리
- 서비스 기획 및 배포 경험
- 실제 담당 업무 및 기여도

#### 03. 바이오 에어로졸 진단 장치 블루투스 컨트롤러

중점 분석 항목:
- Android Bluetooth
- BLE / Bluetooth Classic 적용 여부
- 디바이스 검색 및 연결
- 데이터 송수신 구조
- 통신 프로토콜
- 연결 상태 관리
- 재연결 및 예외 처리
- 하드웨어와 소프트웨어 간 데이터 흐름
- 실제 담당 업무 및 기여도

회사 프로젝트는 공개가 허용된 정보만 활용한다.
사내 소스 코드, 장비의 비공개 명세, 인증 정보는 노출하지 않는다.

### Other Projects

#### 04. Movie Player App
https://github.com/tekken5953/MoviePlayerApp

- Java
- 미디어 재생
- Android Lifecycle
- 영상 데이터 처리
- 리소스 관리

#### 05. Market Matcher - 농산물 발주 관리 앱
https://github.com/tekken5953/Android_MarketAndroid

- Java
- Retrofit
- OkHttp
- REST API
- 사용자 역할별 기능
- 농산물 발주 관리 프로세스

#### 06. Health Manager - 복약 관리 앱
https://github.com/tekken5953/Andoird_HealthManager

- Java
- Firebase
- Notification
- 이미지 리사이징
- 카카오맵 API
- 복약 일정 관리

#### 07. Lunch Betting - 룰렛 게임 앱
https://github.com/tekken5953/Android_LunchBetting

- Java
- SQLite
- 랜덤 처리
- 룰렛 인터랙션

#### 08. Newsto - 보고 싶은 뉴스만 골라서
https://github.com/tekken5953/Android_Newsto

- Java
- WebView
- SQLite
- Custom Menu
- 뉴스 데이터 관리

위 항목은 분석할 주제이다.
실제 구현 여부는 소스 코드와 제공된 자료로 확인한다.

---

## 5. 소스 코드 분석 지침

웹사이트 구현 전 대상 프로젝트의 실제 코드를 분석한다.

README만 요약하는 방식으로 분석을 종료하지 않는다.

확인 가능한 범위에서 다음 항목을 조사한다.

- 프로젝트 디렉터리 구조
- build.gradle 및 의존성
- Architecture Pattern
- Activity / Fragment / Compose 구성
- UI State Management
- Repository / Data Source
- 네트워크 통신 구조
- Database 처리
- 비동기 작업 처리
- Android Lifecycle
- 메모리 및 리소스 관리
- 예외 처리
- 성능 최적화
- 사용자 경험 개선
- 주요 Commit 기록
- 핵심 비즈니스 로직

각 프로젝트에서 포트폴리오에 활용할 가치가 높은
기술적 구현 사례를 선정한다.

대표 프로젝트는 3~5개,
일반 프로젝트는 1~3개의 사례를 목표로 한다.

실제 근거가 부족하면 개수를 억지로 채우지 않는다.

각 사례를 다음 구조로 정리한다.

1. 구현 배경
2. 해결해야 했던 문제
3. 기술 선택 이유
4. 구현 방식
5. 핵심 코드
6. 동작 과정
7. 결과
8. 한계 및 개선 방향
9. 근거가 되는 소스 파일 경로

개발 당시의 의사결정이나 실제로 겪은 문제는
코드만 보고 사실처럼 추정하지 않는다.

기술적으로 추론한 내용과 실제 확인한 사실을 구분한다.

분석 결과는 docs/project-analysis/ 디렉터리에
프로젝트별 Markdown 문서로 저장한다.

---

## 6. 웹사이트 제작 목표

다음 세 가지를 핵심 목표로 한다.

### Technical Depth

채용 담당자와 개발자가 프로젝트의 구현 수준을
구체적으로 이해할 수 있도록 한다.

기술 스택에 대한 설명과 함께 실제 적용 위치,
기술 선택 이유, 구현 방법, 문제 해결 과정을 제공한다.

### Visual Excellence

일반적인 개발자 포트폴리오 템플릿에서 벗어나
독창적이고 완성도 높은 디자인을 구현한다.

실제 Android 앱 화면과 디바이스 목업을
시각적 콘텐츠의 중심으로 활용한다.

### Storytelling

Java 기반 Android 개발에서 시작하여
Kotlin, IoT, Jetpack Compose, AI 서비스까지 확장한
개발자의 성장 과정을 자연스럽게 전달한다.

---

## 7. 기술 스택

다음 기술을 기본으로 사용한다.

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Motion for React
- Lucide React
- MDX 또는 TypeScript 기반 콘텐츠 관리
- Shiki 기반 코드 하이라이팅
- SVG 기반 인터랙티브 다이어그램
- next/image
- next/font
- next-themes
- Vercel 배포 호환 구조

현재 프로젝트에 기존 기술 스택이 존재하면 먼저 분석하고,
호환성을 고려하여 불필요한 마이그레이션을 방지한다.

라이브러리는 안정적인 최신 호환 버전을 사용한다.

불필요한 라이브러리와 복잡한 의존성을 최소화한다.

---

## 8. 디자인 콘셉트

### 디자인 키워드

- Modern
- Minimal
- Premium
- Editorial
- Interactive
- Technical
- Sophisticated
- Android Identity

### 참고할 디자인 방향

- Apple 제품 소개 페이지의 스크롤 기반 제품 시연
- Vercel의 정제된 레이아웃과 타이포그래피
- Linear의 섬세한 인터랙션
- Android Developers의 기술 문서 가독성
- Stripe의 기술적 시각화 방식

참고 사이트의 디자인 요소를 분석하여
포트폴리오에 맞는 독창적인 디자인 시스템을 제작한다.

### 디자인 원칙

- 충분한 여백과 명확한 시각적 위계
- 큰 타이포그래피
- 실제 프로젝트 이미지 중심 구성
- 섹션별 다양한 레이아웃
- 정교한 마이크로 인터랙션
- 모바일에서도 자연스러운 사용자 경험
- 콘텐츠를 읽기 좋은 명암 대비
- 일관성 있는 디자인 시스템

### 지양할 디자인

- 모든 콘텐츠를 둥근 카드에 넣는 구성
- 반복적인 동일 크기 카드 그리드
- 과도한 글래스모피즘
- 과도한 그라데이션 텍스트
- 무의미한 네온 효과
- 불필요한 파티클 애니메이션
- 모든 섹션을 동일한 레이아웃으로 구성
- 의미 없는 기술 숙련도 퍼센트 그래프
- 임의의 프로젝트 수 및 성과 수치
- 이모지를 주요 디자인 아이콘으로 사용
- 흔한 AI 생성 포트폴리오 느낌의 디자인
- 실제 프로젝트와 무관한 이미지

---

## 9. 디자인 시스템

### Dark Theme

Background: #0B0D10
Surface: #12151A
Surface Elevated: #1A1E25
Primary: #3DDC84
Secondary: #78A9FF
Text Primary: #F5F7FA
Text Secondary: #A1A8B3
Border: #262B33

### Light Theme

Background: #FAFAFA
Surface: #FFFFFF
Primary: #087F4B
Secondary: #2563EB
Text Primary: #111827
Text Secondary: #525866
Border: #E5E7EB

색상은 CSS Variables로 관리하고
실제 화면의 가독성과 접근성을 기준으로 조정한다.

### Typography

한국어: Pretendard Variable
영문: Inter 또는 Geist
코드: JetBrains Mono

### Layout

- 최대 콘텐츠 너비 1200~1320px
- Desktop 12 Column Grid
- Tablet 8 Column Grid
- Mobile 4 Column Grid
- 8px 기반 Spacing System
- 반응형 clamp() 타이포그래피
- 충분한 섹션 간격
- 프로젝트 상세 본문은 읽기 좋은 너비 유지

다크 모드와 라이트 모드를 모두 지원한다.
첫 방문 시 다크 테마를 기본으로 표시하고 사용자 설정을 저장한다.

---

## 10. 페이지 구성

다음 라우트를 기본으로 구성한다.

/
 /projects
 /projects/ai-news
 /projects/weather
 /projects/bluetooth-controller
 /projects/movie-player
 /projects/market-matcher
 /projects/health-manager
 /projects/lunch-betting
 /projects/newsto

메인 페이지는 스크롤 기반 랜딩 페이지로 구성하고
각 프로젝트는 독립적인 상세 페이지를 제공한다.

---

## 11. 메인 페이지

### 11-1. Navigation

왼쪽:
- jaeY. 또는 직접 제작한 워드마크

오른쪽:
- About
- Experience
- Projects
- Skills
- Contact
- Theme Toggle
- GitHub

기능:
- Sticky Navigation
- 현재 스크롤 위치 표시
- Smooth Scroll
- 모바일 메뉴
- 키보드 접근성

### 11-2. Hero Section

첫 화면에서 Android 개발자라는 정체성이
명확하게 드러나도록 디자인한다.

메인 카피:

"모바일과 디바이스를 연결하는
 Android 개발자 이재영입니다."

서브 카피:

"Kotlin 기반 Android 앱 개발부터 Bluetooth,
MQTT를 활용한 IoT 장비 연동까지 경험했습니다.
사용자의 일상과 기술을 자연스럽게 연결하는
서비스를 만듭니다."

CTA:
- 프로젝트 보기
- GitHub
- 이력서 보기 (실제 파일이 제공된 경우)

오른쪽 또는 배경에는 실제 프로젝트의
Android Smartphone Mockup을 배치한다.

세 개의 대표 프로젝트 화면을 활용하여
부드러운 화면 전환 인터랙션을 구현할 수 있다.

텍스트가 명확하게 읽히도록 하고
배경 애니메이션은 절제한다.

### 11-3. About Me

개발자의 성향과 전문 분야를 소개한다.

다음 세 가지 핵심 역량을 강조한다.

01. Android Development
02. IoT & Device Connectivity
03. AI & Service Integration

각 역량을 실제 경험 및 프로젝트와 연결한다.

기술적 역량과 개인적인 특성이 조화롭게 나타나도록 한다.

### 11-4. Featured Projects

다음 세 가지 프로젝트를 가장 크게 노출한다.

- AI 기반 맞춤형 뉴스 큐레이션 앱
- 한눈에 보는 날씨 앱
- 바이오 에어로졸 진단 장치 블루투스 컨트롤러

각 프로젝트에 다음 정보를 표시한다.

- 프로젝트 번호
- 프로젝트명
- 한 줄 소개
- 개발 기간
- 프로젝트 유형
- 담당 역할
- 핵심 기술
- 대표 앱 화면
- 핵심 구현 사례
- 상세 페이지 이동 버튼
- GitHub 링크 (공개 가능한 경우)

프로젝트별로 이미지와 설명의 위치를 변경하고
각 프로젝트의 개성을 살린 레이아웃을 적용한다.

### 11-5. Other Projects

나머지 프로젝트 5개를 구성한다.

- Movie Player
- Market Matcher
- Health Manager
- Lunch Betting
- Newsto

이미지, 프로젝트명, 핵심 기능, 기술 스택을 제공한다.

카드 또는 리스트 형태로 구성하고
상세 페이지로 이동할 수 있도록 한다.

### 11-6. Experience

에어시그널과 필리스의 경력을
타임라인 형태로 표현한다.

각 회사별로 다음 정보를 표시한다.

- 회사명
- 근무 기간
- 담당 업무
- 주요 기술
- 관련 프로젝트
- 확인 가능한 성과

경력과 프로젝트가 서로 연결되도록 한다.

### 11-7. Technical Skills

기술 스택을 다음과 같이 분류한다.

Languages:
- Kotlin
- Java

Android:
- Android SDK
- Jetpack Compose
- XML

Architecture:
- MVP
- Dependency Injection

Network:
- REST API
- Retrofit
- OkHttp
- Jsoup

IoT:
- BLE
- Bluetooth Classic
- MQTT
- Arduino

Backend:
- Spring Boot

Database:
- Firebase
- Realm
- MongoDB
- SQLite
- MySQL

AI:
- Gemini API

Tools:
- Android Studio
- Git
- Figma
- Slack
- Jira
- Notion

실제 활용 근거가 확인된 기술을 중심으로 표시한다.

기술을 선택하면 해당 기술을 활용한 프로젝트와
구현 사례를 확인할 수 있는 인터랙션을 제공한다.

숙련도 퍼센트나 근거 없는 점수는 사용하지 않는다.

### 11-8. Developer Journey

프로젝트를 연도별로 정리하여
개발자의 성장 과정을 시각적으로 표현한다.

2016 - Newsto
2018 - Lunch Betting
2019 - Market Matcher
2021 - Health Manager
2022 - 에어시그널 입사
2023 - Movie Player / 날씨 앱
2024 - Bluetooth Controller
2026 - AI News

특히 Newsto와 AI News를 연결하여
동일한 뉴스 서비스 분야에서 기술 활용 방식이
어떻게 변화했는지 비교하는 콘텐츠를 제작한다.

실제 리뉴얼 프로젝트였다고 단정하지 않는다.

### 11-9. Technical Writing

기술 블로그의 글을 소개할 수 있는 섹션을 구성한다.

대상 프로젝트 또는 핵심 기술과 관련된 글을 우선한다.

실제 게시글을 확인할 수 있는 경우에만 노출한다.

### 11-10. Contact

- Email
- GitHub
- Blog
- Resume
- Back to Top

확인되지 않은 연락처와 존재하지 않는 파일 링크는
화면에 노출하지 않는다.

---

## 12. 프로젝트 상세 페이지

프로젝트 상세 페이지는 기술 블로그와
제품 소개 페이지의 장점을 결합한 형태로 제작한다.

다음 섹션을 기본 구조로 사용한다.

### 01. Project Hero

- 프로젝트명
- 핵심 소개 문구
- 프로젝트 대표 이미지
- Android 디바이스 목업
- 개발 기간
- 담당 역할
- 인원
- 프로젝트 유형
- GitHub 및 관련 링크

### 02. Overview

- 프로젝트 배경
- 개발 목적
- 대상 사용자
- 해결하려는 문제
- 주요 기능
- 담당 업무

### 03. Technology Stack

기술 로고 나열에 그치지 않고
기술이 적용된 위치와 역할을 설명한다.

각 기술에는 가능한 경우 다음 정보를 제공한다.

- 적용 목적
- 해당 기술을 선택한 이유
- 적용한 기능
- 장점 및 제약 사항

### 04. Application Showcase

실제 앱 스크린샷, GIF, 영상 등을 활용한다.

Desktop:
- 왼쪽에 고정된 디바이스 목업
- 오른쪽에 스크롤되는 기능 설명
- 스크롤에 따라 앱 화면 변경

Mobile:
- 이미지와 설명을 순차적으로 배치
- 터치 기반 이미지 탐색

실제 이미지가 없을 경우 임시 영역을 명확하게 구분하고
실제 화면으로 오해할 수 있는 가짜 이미지를 사용하지 않는다.

### 05. Architecture

실제 소스 코드를 기반으로 다음을 시각화한다.

- 전체 시스템 구조
- Android Architecture
- 모듈 간 관계
- API 통신 구조
- Database 구조
- 데이터 흐름
- 디바이스 통신 구조

SVG 기반 다이어그램을 활용한다.

각 노드 선택 시 역할과 연관된 파일을 확인할 수 있도록 한다.

확인되지 않은 시스템 구성 요소를 임의로 추가하지 않는다.

### 06. Technical Deep Dive

프로젝트별 핵심 구현 사례를 소개한다.

각 기술 사례는 다음 순서로 작성한다.

- Background
- Problem
- Technical Decision
- Implementation
- Code
- Result
- Retrospective

코드 블록 기능:
- Syntax Highlighting
- 파일명 표시
- 라인 번호
- 핵심 라인 강조
- Copy Button
- GitHub 원본 코드 이동
- 긴 코드 접기 및 펼치기

코드의 중요한 부분에 대한 설명을 함께 제공한다.

### 07. Troubleshooting

실제 프로젝트에서 확인된 문제 해결 경험을 정리한다.

- 문제 현상
- 발생 조건
- 원인 분석
- 시도한 방법
- 최종 해결 과정
- 결과
- 배운 점

발생하지 않은 오류나 문제 해결 경험을 생성하지 않는다.

### 08. Before & After

실제 비교 가능한 자료가 존재할 경우 활용한다.

- UI 변경 전후
- 리팩토링 전후
- 메모리 사용량
- 응답 속도
- 네트워크 요청 수
- 코드 구조 비교

확인되지 않은 성능 개선 수치나 비율을 생성하지 않는다.

### 09. Retrospective

- 개발 과정에서 배운 점
- 현재 구조의 한계
- 향후 개선 방향
- 현재 기술로 다시 구현한다면 달라질 점

개발자의 실제 회고와 코드 분석을 통해 제안한
개선 방향을 명확히 구분한다.

### 10. Next Project

다음 프로젝트로 자연스럽게 이동할 수 있도록 한다.

페이지 상단에는 읽기 진행률 표시를 제공하고,
Desktop에서는 현재 섹션을 보여주는 목차를 제공한다.

---

## 13. 프로젝트별 비주얼 콘셉트

프로젝트마다 독립적인 컬러와 시각적 특징을 부여한다.

전체 웹사이트의 디자인 시스템은 유지한다.

### AI News

- Blue / Violet
- 뉴스 콘텐츠 중심 디자인
- AI 요약 과정 시각화
- 북마크 실행 취소 데모
- 뉴스 데이터 흐름 다이어그램

### Weather

- Sky Blue / White
- 날씨에 따른 배경 변화
- 기온 및 날씨 정보 시각화
- 공공 데이터 처리 과정

### Bluetooth Controller

- Dark Navy / Cyan
- Industrial Technology
- 스마트폰과 디바이스 간 연결 시각화
- 연결 상태 변화
- 공개 가능한 수준의 통신 흐름 설명

### Movie Player

- Black / Red
- 미디어 플레이어 중심 구성
- 영상 재생 UI 인터랙션

### Market Matcher

- Green / Ivory
- 농산물 관련 시각 요소
- 발주 및 관리 프로세스 시각화

### Health Manager

- Mint / White
- 일정 관리 인터페이스
- 복약 알림 데모

### Lunch Betting

- Colorful
- 직접 구현한 룰렛 인터랙션
- 게임형 사용자 경험

### Newsto

- Monochrome
- Editorial Newspaper Style
- 초기 Android 프로젝트의 특징
- AI News와 기술 비교

인터랙티브 데모는 실제 Android 앱과 구분하여
웹에서 동작을 재구성한 시뮬레이션임을 표시한다.

---

## 14. 애니메이션 및 인터랙션

다음 인터랙션을 적절한 위치에 구현한다.

- Scroll Reveal
- Sticky Device Mockup
- Scroll-based Screen Transition
- Page Transition
- Project Image Hover
- Interactive Architecture Diagram
- Code Highlight Interaction
- Reading Progress Bar
- Active Section Navigation
- Image Lightbox
- Theme Transition

기본 애니메이션은 200~500ms 범위로 구성한다.

과도한 Scroll Hijacking을 금지한다.

애니메이션 때문에 사용자의 스크롤이나
콘텐츠 접근이 방해받지 않도록 한다.

prefers-reduced-motion을 지원한다.

---

## 15. 콘텐츠 및 디렉터리 구조

콘텐츠와 UI 컴포넌트를 분리한다.

권장 디렉터리 구조:

src/
  app/
    layout.tsx
    page.tsx
    projects/
      page.tsx
      [slug]/
        page.tsx
    sitemap.ts
    robots.ts

  components/
    common/
    layout/
    home/
    projects/
    diagrams/
    interactions/
    ui/

  content/
    projects/
    profile/
    experience/

  data/
    projects.ts
    skills.ts
    experience.ts

  hooks/
  lib/
  types/
  styles/

public/
  images/
    projects/
    profile/
  videos/
  icons/
  fonts/

docs/
  project-analysis/
  design-system.md
  content-inventory.md
  missing-assets.md
  implementation-plan.md

프로젝트 데이터는 TypeScript 타입을 정의하여 관리한다.

UI 내부에 프로젝트 설명을 반복적으로 하드코딩하지 않는다.

새로운 콘텐츠 추가 및 수정이 쉬운 구조를 유지한다.

---

## 16. 반응형 및 접근성

다음 화면 크기에서 레이아웃을 검증한다.

- 360px
- 390px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

필수 요구사항:

- 모바일 가로 스크롤 방지
- 터치 영역 확보
- 키보드 탐색 지원
- Semantic HTML
- 이미지 대체 텍스트
- Focus State
- WCAG AA 수준의 명암 대비
- 다크 모드 및 라이트 모드 검증
- 긴 한국어 문장 줄바꿈 처리
- 모바일에서 긴 코드 블록 처리
- 한글 단어가 부자연스럽게 끊어지지 않도록 처리

---

## 17. 성능 및 SEO

- Next.js Static Generation 활용
- Server Component 우선 사용
- 필요한 영역만 Client Component 사용
- 이미지 최적화
- Lazy Loading
- WebP / AVIF 적용
- 불필요한 JavaScript 최소화
- 폰트 최적화
- 페이지별 Metadata
- Open Graph
- Sitemap
- robots.txt
- 구조화된 데이터
- Custom 404 Page
- Favicon

Lighthouse 목표 점수:

Performance: 90 이상
Accessibility: 95 이상
Best Practices: 95 이상
SEO: 95 이상

실제 측정 후 결과를 보고하며
측정하지 않은 점수를 달성했다고 작성하지 않는다.

---

## 18. 콘텐츠 작성 원칙

웹사이트의 기본 언어는 한국어로 한다.

섹션 제목과 기술 용어에는 자연스러운 영문을 사용한다.

콘텐츠는 실제 개발자가 작성한 것처럼 자연스럽고
전문적인 한국어 문장으로 작성한다.

다음 사항을 준수한다.

- 과도한 자기 과시 표현 금지
- 추상적인 표현 최소화
- 실제 경험 기반 작성
- 기술적인 근거 제공
- 간결하고 이해하기 쉬운 문장
- 개발자의 직접적인 기여 범위 명시
- 확인되지 않은 사실 생성 금지
- 존재하지 않는 사용자 수 생성 금지
- 임의의 기여도 퍼센트 생성 금지
- 임의의 성능 개선 수치 생성 금지
- 실제 경험하지 않은 트러블슈팅 생성 금지
- API Key 및 개인정보 노출 금지

자료가 부족한 내용은 docs/missing-assets.md에
정리하고 공개 화면에서는 완성되지 않은 영역을 숨긴다.

Lorem Ipsum이나 무의미한 샘플 콘텐츠를
최종 웹사이트에 남기지 않는다.

---

## 19. 작업 진행 순서

### Phase 1. 기존 자료 분석

- 현재 프로젝트 및 개발 환경 확인
- Notion 프로젝트 상세 내용 분석
- 지정된 GitHub 프로젝트만 분석
- 프로젝트별 핵심 기술 선정
- 보유 이미지 및 영상 확인
- 추가로 필요한 자료 정리
- 콘텐츠 인벤토리 작성

### Phase 2. 기획 및 디자인

- 사이트맵 작성
- 페이지별 정보 구조 설계
- 디자인 시스템 정의
- 메인 페이지 레이아웃 설계
- 프로젝트 상세 페이지 레이아웃 설계
- 인터랙션 설계

### Phase 3. 프로젝트 초기화

- 개발 환경 구성
- 필요한 패키지 설치
- TypeScript 설정
- Tailwind 설정
- 폰트 설정
- 공통 컴포넌트 구성
- 콘텐츠 데이터 모델 구성

### Phase 4. 메인 페이지 구현

- Navigation
- Hero
- About
- Featured Projects
- Other Projects
- Experience
- Skills
- Developer Journey
- Contact
- Footer

### Phase 5. 프로젝트 상세 페이지 구현

- 대표 프로젝트 3개 우선 구현
- 나머지 프로젝트 5개 구현
- 기술 설명 및 코드 블록
- 아키텍처 다이어그램
- 이미지 및 영상
- 인터랙티브 데모

### Phase 6. 디자인 고도화

- 스크롤 인터랙션
- 페이지 전환
- 반응형 레이아웃
- 다크 모드 및 라이트 모드
- 프로젝트별 시각적 차별화
- 디테일 및 마이크로 인터랙션

### Phase 7. 검증

- TypeScript 검사
- ESLint 검사
- Production Build
- 브라우저 렌더링 확인
- 모바일 및 데스크톱 화면 확인
- 모든 내부 링크 검증
- 외부 링크 검증
- 접근성 검증
- 성능 측정
- 콘솔 오류 확인

### Phase 8. 문서화

README.md에 다음 내용을 작성한다.

- 프로젝트 소개
- 설치 방법
- 개발 서버 실행 방법
- 빌드 방법
- 디렉터리 구조
- 프로젝트 콘텐츠 수정 방법
- 이미지 및 영상 교체 방법
- 신규 프로젝트 추가 방법
- 배포 방법

---

## 20. AI 작업 규칙

작업 시작 전 현재 프로젝트의 파일과 상태를 확인한다.

기존에 작성된 코드와 사용자의 변경 사항을 보존한다.

전체 작업을 분석 문서 작성만으로 종료하지 않는다.
실제로 실행 가능한 웹사이트를 구현한다.

각 단계가 완료되면 결과를 확인하고 다음 단계로 진행한다.

사용자의 판단이 꼭 필요한 사항이 아닌 경우
합리적인 기술적 선택을 직접 수행하고 작업을 계속한다.

문제가 발생하면 원인을 분석하고 해결한 뒤 작업을 이어간다.

지정된 프로젝트 외의 GitHub 저장소를 조사하지 않는다.

사용자의 명시적인 요청 없이 Git Push, 외부 배포,
기존 파일의 대규모 삭제를 수행하지 않는다.

최종 완료 시 다음을 보고한다.

1. 구현 완료된 기능
2. 분석한 프로젝트 목록
3. 작성된 주요 파일
4. 디자인 및 기술 선택 근거
5. 프로젝트별 기술 구현 사례
6. 테스트 및 빌드 결과
7. 추가로 필요한 사용자 자료
8. 미완성 또는 검증하지 못한 항목
9. 로컬 실행 방법

최종 결과물은 실제 취업 및 이직 지원에 사용할 수 있는
완성도 높은 Android 개발자 포트폴리오를 목표로 한다.
