// 오늘의 문장 — 원본 /campusnews: 썸네일 + 글 카드 목록
import type { Metadata } from "next";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import SubVisual from "@/components/SubVisual";
import { dailySentences } from "@/data/pages";

export const metadata: Metadata = { title: "Daily" };

export default function DailyPage() {
  return (
    <>
      <SubVisual title="Daily" sub="[오늘의 문장 안내 한 줄]" />
      <section className="py-16">
        <ul className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dailySentences.map((d) => (
            <li key={d.id}>
              <Reveal className="overflow-hidden rounded-2xl border border-line">
                <ImageSlot className="rounded-none" />
                <div className="p-5">
                  <p className="font-display text-lg font-bold">{d.sentence}</p>
                  <p className="mt-1 text-sm text-ink/60">{d.meaning}</p>
                  <p className="mt-3 text-xs text-ink/40">{d.date}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
