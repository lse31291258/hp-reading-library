"use client";
// 아코디언: 질문을 누르면 답이 펼쳐집니다 (원본 입학 FAQ)
import { useState } from "react";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <li key={i}>
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold"
          >
            <span><span className="mr-3 font-display text-gold">Q.</span>{it.q}</span>
            <span className="text-xl text-ink/40">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && (
            <div className="bg-parchment px-6 py-5 text-ink/80">
              <span className="mr-3 font-display font-bold text-gold">A.</span>{it.a}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
