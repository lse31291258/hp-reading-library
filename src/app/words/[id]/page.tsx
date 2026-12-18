// 단어 상세 — 원본 /notice/번호: 정보 표 + 본문 + 이전/목록/다음
import Link from "next/link";
import { notFound } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";
import SubVisual from "@/components/SubVisual";
import { words } from "@/data/pages";

export function generateStaticParams() {
  return words.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: PageProps<"/words/[id]">) {
  const { id } = await params;
  const w = words.find((x) => x.id === id);
  return { title: w ? w.word : "Words" };
}

export default async function WordPage({ params }: PageProps<"/words/[id]">) {
  const { id } = await params;
  const idx = words.findIndex((w) => w.id === id);
  if (idx < 0) notFound();
  const w = words[idx];
  const prev = words[idx - 1];
  const next = words[idx + 1];

  return (
    <>
      <SubVisual title="Words" />
      <section className="py-16">
        <div className="container-site max-w-3xl">
          <div className="border-t-2 border-ink">
            <div className="flex items-baseline justify-between border-b border-line px-2 py-5">
              <h2 className="font-display text-3xl font-bold">{w.word}</h2>
              <span className="text-sm text-ink/50">{w.level}</span>
            </div>
            <div className="space-y-6 border-b border-line px-2 py-8">
              <ImageSlot ratio="aspect-[16/9]" />
              <p><span className="mr-2 font-bold text-gold">뜻</span>{w.meaning}</p>
              <p><span className="mr-2 font-bold text-gold">예문</span>{w.example}</p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-3 items-center text-sm">
            <div>{prev && <Link href={`/words/${prev.id}`} className="hover:text-gold">‹ 이전</Link>}</div>
            <div className="text-center">
              <Link href="/words" className="rounded-full bg-night px-6 py-2 text-gold">목록</Link>
            </div>
            <div className="text-right">{next && <Link href={`/words/${next.id}`} className="hover:text-gold">다음 ›</Link>}</div>
          </div>
        </div>
      </section>
    </>
  );
}
