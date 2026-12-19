import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { ProgressBar } from "@/components/ProgressBar";

export const metadata: Metadata = {
  title: "KD 一對一教學｜入場前，先有一套方法",
  description:
    "KD 提供香港一對一交易教學。課堂用廣東話整理圖表、新聞同數據，配合 T.H.I.S. AI 同 GAMMA 2 AI。內容只供教育參考，不構成投資建議。",
  icons: { icon: "/assets/hk/logo.jpg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-HK">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans pb-24 lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-3 focus:text-bg"
        >
          跳至主要內容
        </a>
        <ProgressBar />
        {children}
        <MobileCtaBar />
      </body>
    </html>
  );
}