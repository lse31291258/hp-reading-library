// 성과 — 2026 결과 + 레벨 성장 사례
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SubVisual from "@/components/SubVisual";
import { growth, headline2026, results2026 } from "@/data/pages";

export const metadata: Metadata = { title: "성과" };

export default function ResultsPage() {
  return (
    <>
      <SubVisual en="RESULTS" title="성과" sub="책으로 쌓은 실력은 시험에서도 빛납니다" />
      <section className="py-20">
        <div className="container-site">
          <SectionTitle eyebrow="2026" title="2026 입시 · 내신 결과" desc="중 · 고등 영어 전문" />
          <Reveal className="mx-auto max-w-3xl rounded-3xl bg-night p-10 text-center text-white">
            <p className="text-4xl">👑</p>
            <p className="mt-2 text-xl font-bold text-gold">{headline2026.title}</p>
            <p className="mt-1 text-white/60">{headline2026.school} · {headline2026.name}</p>
            <p className="mt-5 text-2xl font-bold lg:text-3xl">&ldquo;{headline2026.quote}&rdquo;</p>
          </Reveal>
          <ul className="mx-auto mt-6 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {results2026.map((r) => (
              <li key={r.school} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4">
                <span>🏅</span>
                <span><b>{r.school}</b> <span className="ml-2 text-ink/60">{r.name}</span></span>
                <span className="font-bold text-[#a4282f]">{r.result}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-parchment py-20">
        <div className="container-site">
          <SectionTitle eyebrow="GROWTH" title="레벨 성장 사례" desc="학부모님 후기에 적힌 실제 변화입니다." />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {growth.map((g) => (
              <li key={g.reviewId}>
                <Link href={`/reviews/${g.reviewId}`} className="block h-full rounded-2xl bg-white p-6 text-center shadow-sm transition hover:-translate-y-1">
                  <p className="text-sm text-ink/50">{g.from} {g.unit}</p>
                  <p className="my-1 text-gold">▼</p>
                  <p className="text-2xl font-bold">{g.to} {g.unit}</p>
                  <p className="mt-3 text-sm text-ink/70">{g.text}</p>
                  <p className="mt-4 text-xs font-bold text-gold">후기 읽기 →</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
