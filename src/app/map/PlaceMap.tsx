"use client";
import { useState } from "react";
import { places } from "@/data/pages";

// 지도 이미지를 쓰려면 public/images/map.jpg 를 넣고 아래 값을 "/images/map.jpg" 로 바꾸세요.
const MAP_IMAGE = "";

export default function PlaceMap() {
  const areas = ["All", ...Array.from(new Set(places.map((p) => p.area)))];
  const [area, setArea] = useState("All");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(places[0]?.id);
  const list = places.filter((p) => (area === "All" || p.area === area) && p.name.toLowerCase().includes(q.toLowerCase()));
  const current = places.find((p) => p.id === sel);

  return (
    <div>
      <form className="mb-6 flex flex-wrap gap-2" onSubmit={(e) => e.preventDefault()}>
        <select value={area} onChange={(e) => setArea(e.target.value)} className="rounded-lg border border-line px-3 py-2" aria-label="지역">
          {areas.map((a) => <option key={a}>{a}</option>)}
        </select>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="장소 검색" className="flex-1 rounded-lg border border-line px-3 py-2" />
      </form>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div
          className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-parchment"
          style={MAP_IMAGE ? { backgroundImage: `url(${MAP_IMAGE})`, backgroundSize: "cover" } : undefined}
        >
          {!MAP_IMAGE && <p className="absolute left-4 top-4 text-sm text-ink/40">지도 이미지 자리</p>}
          {list.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSel(p.id)}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-xs font-bold shadow ${sel === p.id ? "bg-gold text-night" : "bg-white"}`}
            >
              📍 {p.name}
            </button>
          ))}
        </div>
        <div className="flex max-h-[520px] flex-col overflow-hidden rounded-2xl border border-line">
          {current && (
            <div className="bg-night p-5 text-white">
              <p className="font-display text-gold">{current.name}</p>
              <ul className="mt-2 space-y-1 text-sm">{current.phrases.map((ph, i) => <li key={i}>• {ph}</li>)}</ul>
            </div>
          )}
          <ul className="flex-1 divide-y divide-line overflow-y-auto">
            {list.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => setSel(p.id)} className={`w-full px-5 py-4 text-left ${sel === p.id ? "bg-parchment" : ""}`}>
                  <span className="font-bold">{p.name}</span>
                  <span className="ml-2 text-xs text-ink/50">{p.area}</span>
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="p-5 text-sm text-ink/50">검색 결과가 없어요.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
