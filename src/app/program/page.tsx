// 프로그램 — 단계별 과정(탭) + 학습 방식 13단계 + 자체 제작 교재 + 하루 한 시간 독서 프로세스
import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import SubVisual from "@/components/SubVisual";
import Tabs from "@/components/Tabs";
import Timeline from "@/components/Timeline";
import { dailyProcess } from "@/data/home";
import { stages } from "@/data/pages";
import { learningSteps, stepGroups, textbookPoints, textbooks } from "@/data/program";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "프로그램" };

export default function ProgramPage() {
  return (
    <>
      <SubVisual en="PROGRAM" title="프로그램" sub="파닉스부터 수능까지, 책으로 이어지는 영어" />
      <section className="py-20">
        <div className="container-site">
          <SectionTitle eyebrow="STAGES" title="단계별 과정" />
          <Tabs
            tabs={stages.map((s) => ({
              label: s.name,
              content: (
                <div className="grid items-start gap-10 md:grid-cols-[1fr_1.2fr]">
                  <div className="rounded-2xl p-8 text-white" style={{ background: `linear-gradient(135deg, ${s.color}, #141a2e)` }}>
                    <p className="text-sm text-white/70">{s.target}</p>
                    <h3 className="mt-1 text-2xl font-bold">{s.name}</h3>
                  </div>
                  <ol className="space-y-3">
                    {s.points.map((pt, i) => (
                      <li key={pt} className="flex gap-4 rounded-xl bg-mist px-5 py-4">
                        <span className="font-display font-bold" style={{ color: s.color }}>{String(i + 1).padStart(2, "0")}</span>
                        {pt}
                      </li>
                    ))}
                  </ol>
                </div>
              ),
            }))}
          />
        </div>
      </section>
      <section id="method" className="scroll-mt-24 bg-mist py-20">
        <div className="container-site">
          <SectionTitle eyebrow="HOW WE LEARN" title="학습 방식 13단계" desc="진단부터 칭찬까지, 한 권의 책을 이렇게 읽습니다." />
          <div className="relative mx-auto mb-12 aspect-[1098/595] max-w-4xl overflow-hidden rounded-2xl shadow-md">
            <Image src="/images/learning-steps.jpg" alt="학습 방식 13단계: SR Test, Making a Plan, Listening, Shadow Reading, Writing, Vocabulary, Dictation, Fast Reading, Book Talking, AR Quiz, Book Bank, Articles, Points" fill sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
          </div>
          <ul className="mb-6 flex flex-wrap justify-center gap-3 text-sm">
            {Object.values(stepGroups).map((g) => (
              <li key={g.label} className={`rounded-full px-4 py-1.5 font-bold ${g.bg}`} style={{ color: g.color }}>● {g.label}</li>
            ))}
          </ul>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {learningSteps.map((s) => {
              const g = stepGroups[s.group];
              return (
                <Reveal key={s.no} className={`rounded-2xl p-5 ${g.bg}`}>
                  <p className="font-display text-sm font-bold" style={{ color: g.color }}>STEP {s.no}</p>
                  <h3 className="mt-1 font-display text-lg font-bold">{s.en}</h3>
                  <p className="text-sm font-bold text-ink/70">{s.ko}</p>
                  <p className="mt-2 text-sm text-ink/70">{s.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>
      <section id="textbooks" className="scroll-mt-24 py-20">
        <div className="container-site">
          <SectionTitle eyebrow="OUR TEXTBOOKS" title="학원 자체 제작 교재" desc="아이들의 첫 영어책 읽기를 위해 직접 만든 교재입니다." />
          <ul className="mb-10 flex flex-wrap justify-center gap-3">
            {textbookPoints.map((p) => <li key={p} className="rounded-full bg-night px-4 py-2 text-sm text-gold">✦ {p}</li>)}
          </ul>
          <ul className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {textbooks.map((b) => (
              <Reveal key={b.title} className="text-center">
                <div className="flex h-96 items-end justify-center">
                  <Image src={b.image} alt={`${b.title} 표지`} width={b.width} height={b.height} sizes="320px" className="max-h-96 w-auto rounded-lg shadow-xl ring-1 ring-line" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{b.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-ink/70">{b.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-parchment py-20">
        <div className="container-site">
          <SectionTitle eyebrow="ONE HOUR A DAY" title="하루 한 시간 독서 과정" desc="음원 듣기부터 요약과 말하기까지, 한 권을 깊게 읽습니다." />
          <Timeline items={dailyProcess} color="#a4282f" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/reading.jpg" alt="헤드폰을 끼고 원서를 들으며 읽는 학생" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/books.jpg" alt="레벨 1 리더스북과 워크북" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
