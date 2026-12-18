// 공부 방법 — 원본 /learning/guide: 화면 이미지 + 설명이 좌우 번갈아 나오는 단계 3개 + 도움말
import type { Metadata } from "next";
import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import SubVisual from "@/components/SubVisual";
import { guideSteps } from "@/data/pages";

export const metadata: Metadata = { title: "Guide" };

export default function GuidePage() {
  return (
    <>
      <SubVisual title="Guide" sub="[공부 방법 안내 한 줄]" />
      <section className="py-20">
        <div className="container-site space-y-16">
          {guideSteps.map((st, i) => (
            <Reveal key={st.title} className={`grid items-center gap-8 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <ImageSlot ratio="aspect-[16/10]" />
              <div>
                <h2 className="font-display text-2xl font-bold">{st.title}</h2>
                <ul className="mt-4 space-y-2 text-ink/70">
                  {st.points.map((p, k) => <li key={k}>• {p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-parchment py-20">
        <div className="container-site text-center">
          <h2 className="font-display text-2xl font-bold">Need help?</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => <div key={n} className="rounded-xl bg-white p-6">[도움말 {n}]</div>)}
          </div>
          <Link href="/quiz" className="mt-8 inline-block rounded-full bg-gold px-6 py-3 font-bold text-night">퀴즈 풀러 가기 →</Link>
        </div>
      </section>
    </>
  );
}
