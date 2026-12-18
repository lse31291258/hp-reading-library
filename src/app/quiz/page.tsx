// 영어 퀴즈 — 원본 /entrance: 단계 아이콘 4개 + 아코디언 FAQ
import type { Metadata } from "next";
import Accordion from "@/components/Accordion";
import SubVisual from "@/components/SubVisual";
import { quizItems, quizSteps } from "@/data/pages";

export const metadata: Metadata = { title: "Quiz" };

export default function QuizPage() {
  return (
    <>
      <SubVisual title="Quiz" sub="[퀴즈 안내 한 줄]" />
      <section className="py-16">
        <div className="container-site">
          <h2 className="mb-6 text-xl font-bold">How to play</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quizSteps.map((s, i) => (
              <li key={i} className="rounded-2xl bg-parchment p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-night font-display font-bold text-gold">{i + 1}</span>
                <p className="mt-4">{s}</p>
              </li>
            ))}
          </ol>
          <h2 className="mb-6 mt-16 text-xl font-bold">Questions</h2>
          <Accordion items={quizItems} />
        </div>
      </section>
    </>
  );
}
