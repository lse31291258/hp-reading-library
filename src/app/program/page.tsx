// 프로그램 — 단계별 과정(탭) + 학습 방식 13단계 + 자체 제작 교재 + 하루 한 시간 독서 프로세스
import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import SubVisual from "@/components/SubVisual";
import Tabs from "@/components/Tabs";
import Timeline from "@/components/Timeline";
import { dailyProcess } from "@/data/home";
import { stages } from "@/data/pages";
import LearningMethod from "@/components/LearningMethod";
import Textbooks from "@/components/Textbooks";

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
      <LearningMethod />
      <Textbooks />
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
