"use client";
// 탭: 버튼을 누르면 아래 내용이 바뀝니다 (원본 로드맵 탭, 개원 지원 탭)
import { useId, useState, type ReactNode } from "react";

export default function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [i, setI] = useState(0);
  const id = useId();
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2 border-b border-line">
        {tabs.map((t, idx) => (
          <button
            key={t.label}
            role="tab"
            id={`${id}-t${idx}`}
            aria-selected={idx === i}
            aria-controls={`${id}-p${idx}`}
            onClick={() => setI(idx)}
            className={`-mb-px border-b-2 px-5 py-3 font-display text-sm font-semibold ${idx === i ? "border-gold text-ink" : "border-transparent text-ink/50"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, idx) => (
        <div key={t.label} role="tabpanel" id={`${id}-p${idx}`} aria-labelledby={`${id}-t${idx}`} hidden={idx !== i} className="pt-8">
          {t.content}
        </div>
      ))}
    </div>
  );
}
