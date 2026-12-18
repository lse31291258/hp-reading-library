"use client";
// 카드 슬라이더: 한 번에 여러 장 보이고 좌우 화살표 + 점 표시 (원본 특징 슬라이더)
import { useState, type ReactNode } from "react";

export default function CardSlider({ children, perView = 3 }: { children: ReactNode[]; perView?: number }) {
  const pages = Math.max(1, Math.ceil(children.length / perView));
  const [p, setP] = useState(0);
  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${p * 100}%)` }}>
          {Array.from({ length: pages }, (_, pi) => (
            <div key={pi} className="grid w-full shrink-0 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden={pi !== p}>
              {children.slice(pi * perView, pi * perView + perView)}
            </div>
          ))}
        </div>
      </div>
      {pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button type="button" aria-label="이전" onClick={() => setP((v) => (v - 1 + pages) % pages)} className="h-9 w-9 rounded-full border border-line">‹</button>
          {Array.from({ length: pages }, (_, i) => (
            <span key={i} className={`h-2 w-2 rounded-full ${i === p ? "bg-gold" : "bg-line"}`} />
          ))}
          <button type="button" aria-label="다음" onClick={() => setP((v) => (v + 1) % pages)} className="h-9 w-9 rounded-full border border-line">›</button>
        </div>
      )}
    </div>
  );
}
