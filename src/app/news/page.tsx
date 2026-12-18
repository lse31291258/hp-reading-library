import type { Metadata } from "next";
import Image from "next/image";
import SubVisual from "@/components/SubVisual";
import { news } from "@/data/pages";
import { links } from "@/data/site";

export const metadata: Metadata = { title: "소식" };

export default function NewsPage() {
  return (
    <>
      <SubVisual en="NEWS" title="소식" sub="도서관의 이야기를 전합니다" />
      <section className="py-16">
        <ul className="container-site space-y-8">
          {news.map((n) => (
            <li key={n.id} id={n.id} className="grid gap-6 rounded-2xl border border-line p-5 md:grid-cols-[320px_1fr]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mist">
                <Image src={n.image} alt="" fill sizes="(max-width: 768px) 100vw, 320px" className="object-cover" />
              </div>
              <div className="py-2">
                <p className="text-sm text-ink/50">{n.date}</p>
                <h2 className="mt-1 text-xl font-bold">{n.title}</h2>
                <p className="mt-3 leading-7 text-ink/70">{n.text}</p>
              </div>
            </li>
          ))}
        </ul>
        {links.blog && (
          <div className="container-site mt-12 text-center">
            <a href={links.blog} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-[#03C75A] px-7 py-4 font-bold text-white">
              네이버 블로그에서 더 많은 소식 보기 →
            </a>
          </div>
        )}
      </section>
    </>
  );
}
