# 메인 FIG.03 서비스 기획 차트

- 대상: 메인 화면 상단 히어로의 FIG.03
- 변경: 중복된 BioBats Remote 펌프 화면 대신 Lunch Betting 사용자 여정 차트 적용
- 흐름: `Problem → Plan → Play → Result`
- 강조 내용: 점심 메뉴 선택 문제, 참여자·메뉴 설정, 룰렛 실행, 결과 기록
- 구현: `src/components.tsx`의 `ServicePlanningChart`와 `src/app/style.css` 전용 스타일
- 검증: TypeScript, ESLint, Next.js production build 및 브라우저 FIG.03 표시 확인
