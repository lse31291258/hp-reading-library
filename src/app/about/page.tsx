// 소개 — 교육 철학, 원장님·선생님, 다른 점, 공간
import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SubVisual from "@/components/SubVisual";
import Teachers from "@/components/Teachers";
import { philosophy, promises } from "@/data/home";
import { gallery } from "@/data/pages";
import { slogan } from "@/data/site";

export const metadata: Metadata = { title: "소개" };

const quotes = [
  { text: "모든 교육의 바탕은 독서가 기본이고, 영어독서를 잘 하려면 우선 한글독서가 잘 되어야 한다.", who: "학부모 후기에 적힌 원장님의 말씀" },
  { text: "어머니, 아이의 한글 독서는 지금 어떻습니까? 책을 열심히 읽히세요. 그것이 제일 중요합니다.", who: "첫 상담에서 — 학부모 후기" },
];

const differences = [
  { title: "숙제와 단어 시험 대신 매일 한 시간 독서", text: "학원 가기를 싫어하지 않는 아이, 잔소리하지 않는 엄마. 영어를 공부가 아닌 언어로 만납니다." },
  { title: "아이를 아는 선생님", text: "선생님이 아이의 수준과 성향을 파악해 좋아할 만한 책을 추천하고, 힘들어하는 시기에는 속도를 조절합니다." },
  { title: "매달 피드백", text: "읽고 있는 원서와 학습 상황을 매달 알려드려 아이의 성장을 눈으로 확인할 수 있습니다." },
  { title: "알맞은 때에 문법과 입시", text: "충분히 읽은 뒤, 학년과 수준에 맞춰 문법 특강·방학 특강·내신 대비를 더합니다." },
];

export default function AboutPage() {
  return (
    <>
      <SubVisual en="ABOUT US" title="해리포터 읽는 영어도서관" sub={slogan} />

      <section className="py-20">
        <div className="container-site">
          <SectionTitle eyebrow="PHILOSOPHY" title="우리가 생각하는 영어 교육의 방향" />
          <ol className="grid gap-5 md:grid-cols-2">
            {philosophy.map((p) => (
              <Reveal key={p.no} className="flex gap-5 rounded-2xl bg-parchment p-7">
                <span className="font-display text-3xl font-bold text-gold">{p.no}</span>
                <div>
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-1 text-ink/70">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.text} className="rounded-2xl border-l-4 border-gold bg-white p-6 shadow-sm">
                <blockquote className="text-lg leading-8">&ldquo;{q.text}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm text-ink/50">— {q.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Teachers />

      <section className="bg-night py-20 text-white">
        <div className="container-site">
          <SectionTitle eyebrow="WHAT'S DIFFERENT" title="해리포터가 다른 점" light />
          <ul className="grid gap-5 md:grid-cols-2">
            {differences.map((d, i) => (
              <li key={d.title} className="rounded-2xl border border-white/15 p-7">
                <p className="font-display text-gold">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-bold">{d.title}</h3>
                <p className="mt-2 text-white/70">{d.text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {promises.map((p) => <li key={p} className="rounded-full bg-gold/15 px-4 py-2 text-sm text-gold">✦ {p}</li>)}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <SectionTitle eyebrow="OUR LIBRARY" title="공간 둘러보기" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g) => (
              <li key={g.src}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-sm text-ink/60">{g.alt}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
