// 원장님 · 선생님 소개 섹션 (소개 페이지)
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { director, teachers, type Person } from "@/data/teachers";

function Avatar({ p }: { p: Person }) {
  if (p.photo)
    return <Image src={p.photo} alt={`${p.role} ${p.name}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top" />;
  return (
    <div className="flex h-full w-full items-center justify-center bg-night font-display text-5xl text-gold" aria-hidden>
      HP
    </div>
  );
}

export default function Teachers() {
  return (
    <section id="teachers" className="scroll-mt-24 bg-parchment py-20">
      <div className="container-site">
        <SectionTitle eyebrow="OUR TEACHERS" title="원장님 · 선생님 소개" desc="아이 한 명 한 명을 아는 선생님들이 함께 읽습니다." />

        <Reveal className="grid items-center overflow-hidden rounded-3xl md:gap-10 bg-white shadow-sm md:grid-cols-[2fr_3fr]">
          <div className="relative aspect-[3/4] md:h-full">
            <Avatar p={director} />
          </div>
          <div className="p-8 md:py-10 md:pr-12 md:pl-0">
            <p className="font-display text-sm tracking-widest text-gold">DIRECTOR</p>
            <h3 className="mt-2 text-3xl font-bold">
              {director.name} <span className="text-lg font-medium text-ink/60">{director.role}</span>
            </h3>
            <blockquote className="mt-6 border-l-4 border-gold pl-5 text-lg leading-8 text-ink/80">{director.message}</blockquote>
            <ul className="mt-6 space-y-2 text-ink/70">
              {director.career.map((c) => <li key={c}>· {c}</li>)}
            </ul>
            {director.tags && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {director.tags.map((t) => <li key={t} className="rounded-full bg-night px-3 py-1 text-xs text-gold">{t}</li>)}
              </ul>
            )}
          </div>
        </Reveal>

        <ul className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
          {teachers.map((t, i) => (
            <Reveal key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative aspect-[4/3]"><Avatar p={t} /></div>
              <div className="p-6">
                <p className="text-sm font-bold text-gold">{t.role}</p>
                <h3 className="mt-1 text-xl font-bold">{t.name}</h3>
                {t.message && <p className="mt-3 text-ink/70">{t.message}</p>}
                {t.career.length > 0 && (
                  <ul className="mt-4 space-y-1 text-sm text-ink/60">
                    {t.career.map((c) => <li key={c}>· {c}</li>)}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
