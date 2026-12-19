import type { Metadata, Viewport } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import "./globals.css";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { ProgressBar } from "@/components/ProgressBar";

const notoSans = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoSerif = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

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
    <html
      lang="zh-HK"
      className={`${notoSans.variable} ${notoSerif.variable}`}
    >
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