import type { Metadata } from "next";
import { Cinzel, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickMenu from "@/components/QuickMenu";
import TopButton from "@/components/TopButton";
import { siteName } from "@/data/site";

const noto = Noto_Sans_KR({ variable: "--font-noto", subsets: ["latin"], weight: ["400", "500", "700"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["600", "700"] });

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: "[사이트 설명]", // TODO
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${noto.variable} ${cinzel.variable} antialiased`}>
      <body className="min-h-screen flex flex-col pb-14 lg:pb-0">
        <Header />
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
        <QuickMenu />
        <TopButton />
      </body>
    </html>
  );
}
