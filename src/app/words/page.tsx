// 단어장 목록 — 원본 /notice: 표 + 페이지 번호
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SubVisual from "@/components/SubVisual";
import { words } from "@/data/pages";

export const metadata: Metadata = { title: "Words" };
const PER_PAGE = 10;

export default function WordsPage({ searchParams }: PageProps<"/words">) {
  return (
    <>
      <SubVisual title="Words" sub="[단어장 안내 한 줄]" />
      <section className="py-16">
        <div className="container-site">
          <Suspense fallback={<p className="py-20 text-center text-ink/40">불러오는 중…</p>}>
            <WordList searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function WordList({ searchParams }: { searchParams: PageProps<"/words">["searchParams"] }) {
  const sp = await searchParams;
  const pages = Math.max(1, Math.ceil(words.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(sp.page) || 1));
  const rows = words.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
          <table className="w-full border-t-2 border-ink text-sm">
            <caption className="sr-only">단어 목록</caption>
            <thead>
              <tr className="border-b border-line bg-mist">
                <th className="w-16 py-3">No.</th>
                <th className="py-3 text-left">Word</th>
                <th className="hidden py-3 text-left sm:table-cell">뜻</th>
                <th className="w-24 py-3">Level</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((w) => (
                <tr key={w.id} className="border-b border-line hover:bg-parchment">
                  <td className="py-4 text-center text-ink/50">{w.id}</td>
                  <td className="py-4"><Link href={`/words/${w.id}`} className="font-bold hover:text-gold">{w.word}</Link></td>
                  <td className="hidden py-4 sm:table-cell">{w.meaning}</td>
                  <td className="py-4 text-center text-xs">{w.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <nav aria-label="페이지" className="mt-8 flex justify-center gap-1">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={`/words?page=${n}`}
                aria-current={n === page ? "page" : undefined}
                className={`grid h-9 w-9 place-items-center rounded ${n === page ? "bg-night text-gold" : "border border-line"}`}
              >
                {n}
              </Link>
            ))}
          </nav>
    </>
  );
}
