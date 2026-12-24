import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-kr";
import "./globals.css";

export const metadata: Metadata = {
  title: "파로스마린 | 바다를 움직이는 새로운 동력",
  description: "기존 선박을 위한 해양 추진 레트로핏. 파로스마린의 림구동 추진 시스템, 전기 선외기, 수소연료전지 선외기를 만나보세요.",
  openGraph: {
    title: "파로스마린 | 바다를 움직이는 새로운 동력",
    description: "선박과 운항 조건에 맞는 림구동·전기·수소 추진 솔루션.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
