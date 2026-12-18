// 사이트 소개 — 원본 /learning/info: 배경색을 바꿔 가며 이어지는 섹션 7개
import type { Metadata } from "next";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SubVisual from "@/components/SubVisual";
import { aboutSections as s } from "@/data/pages";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <SubVisual title="About" sub="[사이트 소개 한 줄]" />

      <section className="py-20">
        <div className="container-site">
          <SectionTitle en="[소개 제목]" ko="[소개 설명]" />
          <div className="grid gap-4 rounded-2xl bg-gold-light p-6 md:grid-cols-3">
            {s.boxes.map((b) => <Reveal key={b} className="rounded-xl bg-white p-6 text-center font-bold">{b}</Reveal>)}
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {s.skills.map((k) => <li key={k} className="rounded-xl border border-line py-6 text-center font-display font-bold">{k}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-site">
          <SectionTitle en="Self Study" ko="[자기주도 학습 설명]" />
          <div className="grid gap-6 md:grid-cols-3">
            {s.self.map((t) => <Reveal key={t} className="rounded-2xl bg-white p-8 text-center">{t}</Reveal>)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <SectionTitle en="[특별 학습]" ko="[설명]" />
          <ImageSlot ratio="aspect-[21/9]" />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[1, 2].map((n) => (
              <div key={n} className="rounded-2xl border border-line p-6">
                <ImageSlot />
                <p className="mt-4 font-bold">[카드 {n}]</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-parchment py-20">
        <div className="container-site">
          <SectionTitle en="Programs" ko="[프로그램 설명]" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.programs.map((p) => (
              <li key={p.title} className="overflow-hidden rounded-2xl bg-white">
                <ImageSlot className="rounded-none" />
                <div className="p-5"><p className="font-bold">{p.title}</p><p className="text-sm text-ink/60">{p.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-night py-20 text-white">
        <div className="container-site">
          <SectionTitle en="Care" ko="[학습 관리 설명]" light />
          <ul className="grid gap-4 md:grid-cols-4">
            {s.manage.map((m) => <li key={m} className="rounded-xl border border-white/20 p-6 text-center">{m}</li>)}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <SectionTitle en="Experience" ko="[체험 안내]" />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {s.experience.map((e) => <li key={e} className="rounded-xl bg-mist p-6 text-center">{e}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
