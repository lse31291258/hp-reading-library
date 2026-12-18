// 레벨별 코스 — 원본 /landing/master: 목표 목록(하나씩 강조) + 탭으로 단계 보기
import type { Metadata } from "next";
import ImageSlot from "@/components/ImageSlot";
import SubVisual from "@/components/SubVisual";
import Tabs from "@/components/Tabs";
import { courses } from "@/data/pages";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <>
      <SubVisual title="Courses" sub="[레벨별 코스 소개 한 줄]" />
      <section className="py-20">
        <div className="container-site">
          <Tabs
            tabs={courses.map((c) => ({
              label: c.level,
              content: (
                <div className="grid items-center gap-10 md:grid-cols-2">
                  <ImageSlot />
                  <div>
                    <p className="font-display text-gold">{c.level}</p>
                    <h2 className="mt-1 text-2xl font-bold">{c.title}</h2>
                    <p className="mt-3 text-ink/70">{c.text}</p>
                    <ol className="mt-6 space-y-2">
                      {c.goals.map((g, i) => (
                        <li key={i} className="flex gap-3 rounded-lg bg-mist px-4 py-3">
                          <span className="font-display font-bold text-gold">{String(i + 1).padStart(2, "0")}</span>{g}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>
    </>
  );
}
