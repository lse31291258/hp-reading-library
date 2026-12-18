import type { Metadata } from "next";
import { Cinzel, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickMenu from "@/components/QuickMenu";
import TopButton from "@/components/TopButton";
import KakaoButton from "@/components/KakaoButton";
import { siteName, slogan } from "@/data/site";

const noto = Noto_Sans_KR({ variable: "--font-noto", subsets: ["latin"], weight: ["400", "500", "700"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["600", "700"] });

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: `${siteName} — ${slogan}. 숙제 지옥도 레벨테스트도 없이, 매일 한 시간 원서를 읽는 영어도서관입니다.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${noto.variable} ${cinzel.variable} antialiased`}>
      <body className="min-h-screen flex flex-col pb-14 lg:pb-0">
        <Header />
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
        <QuickMenu />
        <KakaoButton />
        <TopButton />
      </body>
    </html>
  );
}
