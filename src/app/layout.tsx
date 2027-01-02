import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import type { Metadata } from "next";
import { Shell, Footer } from "../components";
import "./style.css";
import "./projects/reader.css";
export const metadata: Metadata = {
  title: { default: "이재영 · Android Developer", template: "%s | jaeY." },
  description: "이재영의 Android 개발 포트폴리오 · 온디바이스 소리 분석, 주·월간 통계와 히트맵 시각화, 디바이스 연동 개발 기록",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <Shell />
        {children}
        <Footer />
      </body>
    </html>
  );
}
