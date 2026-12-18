// 학원 자체 제작 교재 (메인 · 프로그램 페이지 공용)
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import { textbookPoints, textbooks } from "@/data/program";

export default function Textbooks({ className = "" }: { className?: string }) {
  return (
    <section id="textbooks" className={`scroll-mt-24 py-20 lg:py-28 ${className}`}>
      <div className="container-site">
        <SectionTitle eyebrow="OUR TEXTBOOKS" title="학원 자체 제작 교재" desc="아이들의 첫 영어책 읽기를 위해 직접 만든 교재입니다." />
        <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-6 md:gap-10">
          {textbooks.map((b) => (
            <li key={b.title} className="text-center">
              <div className="flex h-56 items-end justify-center sm:h-80">
                <Image src={b.image} alt={`${b.title} 표지`} width={b.width} height={b.height} sizes="(max-width: 640px) 45vw, 300px" className="max-h-56 w-auto rounded-lg shadow-xl ring-1 ring-line sm:max-h-80" />
              </div>
              <h3 className="mt-4 font-bold sm:text-lg">{b.title}</h3>
              <p className="mx-auto mt-1 hidden max-w-xs text-sm text-ink/70 sm:block">{b.desc}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {textbookPoints.map((p) => <li key={p} className="rounded-full bg-night px-4 py-2 text-sm text-gold">✦ {p}</li>)}
        </ul>
      </div>
    </section>
  );
}
