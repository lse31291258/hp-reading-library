// 학부모 후기 상세 — 이전 / 목록 / 다음
import Link from "next/link";
import { notFound } from "next/navigation";
import SubVisual from "@/components/SubVisual";
import { reviews } from "@/data/reviews";

export function generateStaticParams() {
  return reviews.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: PageProps<"/reviews/[id]">) {
  const { id } = await params;
  const r = reviews.find((x) => x.id === id);
  return { title: r ? r.title : "학부모 후기" };
}

export default async function ReviewPage({ params }: PageProps<"/reviews/[id]">) {
  const { id } = await params;
  const idx = reviews.findIndex((r) => r.id === id);
  if (idx < 0) notFound();
  const r = reviews[idx];
  const prev = reviews[idx - 1];
  const next = reviews[idx + 1];

  return (
    <>
      <SubVisual en="REVIEWS" title="학부모 후기" />
      <article className="py-16">
        <div className="container-site max-w-3xl">
          <header className="border-b-2 border-ink pb-6">
            <h2 className="text-2xl font-bold lg:text-3xl">{r.title}</h2>
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink/60">
              <div><dt className="inline font-bold">작성</dt> <dd className="inline">{r.who}</dd></div>
              {r.period && <div><dt className="inline font-bold">기간</dt> <dd className="inline">{r.period}</dd></div>}
              {r.level && <div><dt className="inline font-bold">레벨</dt> <dd className="inline">{r.level}</dd></div>}
            </dl>
          </header>
          <div className="space-y-5 py-10 text-[17px] leading-8">
            {r.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <nav className="grid grid-cols-3 items-center border-t border-line pt-8 text-sm">
            <div>{prev && <Link href={`/reviews/${prev.id}`} className="hover:text-gold">‹ 이전 후기</Link>}</div>
            <div className="text-center"><Link href="/reviews" className="rounded-full bg-night px-6 py-2 text-gold">목록</Link></div>
            <div className="text-right">{next && <Link href={`/reviews/${next.id}`} className="hover:text-gold">다음 후기 ›</Link>}</div>
          </nav>
        </div>
      </article>
    </>
  );
}
