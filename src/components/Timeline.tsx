"use client";
// 하루 일과 카드: 하나씩 강조되며 자동으로 넘어감 + 이전/정지/다음 (원본 시간표 카드)
import { useEffect, useState } from "react";

export default function Timeline({ items, color }: { items: { time: string; title: string }[]; color: string }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const n = items.length;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 2500);
    return () => clearInterval(t);
  }, [playing, n]);
  return (
    <div>
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((it, idx) => (
          <li
            key={idx}
            className="rounded-xl border p-4 transition"
            style={idx === i ? { borderColor: color, background: `${color}14` } : { borderColor: "var(--color-line)" }}
          >
            <p className="font-display text-lg font-bold" style={{ color }}>🕰 {it.time}</p>
            <p className="mt-1 text-sm">{it.title}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex justify-center gap-2 text-sm">
        <button type="button" onClick={() => setI((v) => (v - 1 + n) % n)} className="rounded border border-line px-3 py-1">이전</button>
        <button type="button" onClick={() => setPlaying((p) => !p)} className="rounded border border-line px-3 py-1">{playing ? "정지" : "재생"}</button>
        <button type="button" onClick={() => setI((v) => (v + 1) % n)} className="rounded border border-line px-3 py-1">다음</button>
      </div>
    </div>
  );
}
