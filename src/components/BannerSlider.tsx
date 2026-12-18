"use client";
// 메인 배너 슬라이더: 자동 넘김 + 이전/다음 + 점 표시 + 일시정지
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Banner } from "@/data/home";

export default function BannerSlider({ items }: { items: Banner[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const n = items.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => clearInterval(t);
  }, [playing, n]);

  return (
    <section aria-roledescription="carousel" aria-label="메인 배너" className="relative overflow-hidden bg-night text-white">
      <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${i * 100}%)` }}>
        {items.map((b, idx) => (
          <div
            key={idx}
            aria-hidden={idx !== i}
            className="relative flex h-[420px] w-full shrink-0 items-center lg:h-[560px]"
            style={b.image ? { backgroundImage: `url(${b.image})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-night/95 via-night/75 to-night/30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_40%,rgba(201,162,39,.25),transparent_50%)]" />
            <div className="container-site relative">
              <p className="font-display text-sm tracking-[.3em] text-gold">{b.eyebrow}</p>
              <h2 className="mt-3 whitespace-pre-line text-3xl font-bold leading-tight lg:text-5xl">{b.title}</h2>
              <p className="mt-5 max-w-xl text-white/80">{b.text}</p>
              {b.href && (
                <Link href={b.href} tabIndex={idx === i ? 0 : -1} className="mt-8 inline-block rounded-full bg-gold px-6 py-3 font-bold text-night">
                  {b.cta ?? "자세히 보기"} →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3">
        <button type="button" aria-label="이전 배너" onClick={() => go(-1)} className="px-2 text-xl">‹</button>
        {items.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`${idx + 1}번 배너`}
            aria-current={idx === i}
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-2 bg-white/50"}`}
          />
        ))}
        <button type="button" aria-label="다음 배너" onClick={() => go(1)} className="px-2 text-xl">›</button>
        <button type="button" aria-label={playing ? "자동 넘김 멈춤" : "자동 넘김 재생"} onClick={() => setPlaying((p) => !p)} className="ml-2 text-xs">
          {playing ? "❚❚" : "▶"}
        </button>
      </div>
    </section>
  );
}
