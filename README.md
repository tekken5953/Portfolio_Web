# jaeY. Android Portfolio

Next.js App Router / React / TypeScript 기반의 한국어 포트폴리오. 메인과 AI 뉴스 상세를 정적으로 생성한다.

```sh
npm ci
npm run dev
```

브라우저에서 http://localhost:3000 을 연다. 운영 빌드는 `npm run build`, 실행은 `npm start`, 타입 검사는 `npm run check`. Vercel에서 Next.js 프리셋을 사용하고 루트 디렉터리를 이 프로젝트로 지정한다.

## 수정 위치

- [프로젝트 데이터](src/data.ts): 대표작, 아카이브, 기술 흐름과 소스 링크.
- [메인](src/app/page.tsx), [AI 뉴스 상세](src/app/projects/ai-news/page.tsx): 페이지 구성. 새 상세는 같은 라우트 구조로 추가한 뒤 프로젝트 데이터의 URL을 변경한다.
- [디자인 토큰과 반응형](src/app/style.css), [공통 UI](src/components.tsx), [디바이스 도식](src/device.tsx), [북마크 시뮬레이션](src/news-demo.tsx).
- [미디어](public): 승인된 실제 캡처를 추가한 뒤 전시 컴포넌트의 이미지와 대체 텍스트·캡션을 함께 교체한다. Movie Player 이미지는 [원본 시연](https://user-images.githubusercontent.com/52855326/206947766-458704f1-6178-4df1-b470-f3eabda84e1a.gif)의 정지 프레임이다.
- [분석 자료](docs/project-analysis), [구현 기록](docs/implementation.md).
