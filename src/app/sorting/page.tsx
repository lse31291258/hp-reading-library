// 배정 테스트 — 원본 /entrance/presentation/create: 꾸민 상단 비주얼 + 소제목별 입력 폼
import type { Metadata } from "next";
import SortingForm from "./SortingForm";

export const metadata: Metadata = { title: "Sorting" };

export default function SortingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-night py-24 text-center text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(201,162,39,.3),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(44,79,138,.5),transparent_45%)]" />
        <div className="relative">
          <p className="text-4xl">✨🎩✨</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-gold lg:text-5xl">Sorting Test</h1>
          <p className="mt-3 text-white/70">[배정 테스트 안내 한 줄]</p>
        </div>
      </section>
      <section className="py-16">
        <div className="container-site max-w-3xl"><SortingForm /></div>
      </section>
    </>
  );
}
