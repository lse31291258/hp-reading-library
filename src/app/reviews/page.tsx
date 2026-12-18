// 학부모 후기 목록
import type { Metadata } from "next";
import Link from "next/link";
import SubVisual from "@/components/SubVisual";
import { reviews } from "@/data/reviews";

export const metadata: Metadata = { title: "학부모 후기" };

export default function ReviewsPage() {
  return (
    <>
      <SubVisual en="REVIEWS" title="학부모 후기" sub="학부모님이 직접 써 주신 글입니다" />
      <section className="py-16">
        <ul className="container-site grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <li key={r.id}>
              <Link href={`/reviews/${r.id}`} className="flex h-full flex-col rounded-2xl border border-line p-7 transition hover:border-gold hover:shadow-md">
                <div className="flex flex-wrap gap-2 text-xs">
                  {r.level && <span className="rounded-full bg-gold-light px-3 py-1 font-bold">{r.level}</span>}
                  <span className="rounded-full bg-mist px-3 py-1">{r.who}</span>
                </div>
                <h2 className="mt-4 text-xl font-bold">{r.title}</h2>
                <p className="mt-3 line-clamp-3 flex-1 leading-7 text-ink/70">{r.body[0]}</p>
                <p className="mt-4 text-sm font-bold text-gold">전체 읽기 →</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
