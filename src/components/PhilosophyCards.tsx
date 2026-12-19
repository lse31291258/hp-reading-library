"use client";
// 교육 방향 카드: 1번이 앞으로 튀어나와 3초 머문 뒤 제자리로 → 2번 → 3번 → 4번 → 다시 1번 (반복)
import { useEffect, useRef, useState } from "react";

type Item = { no: string; title: string; text: string };

const HOLD = 3000; // 튀어나와 있는 시간
const REST = 700; // 제자리로 돌아간 뒤 다음 카드가 나오기까지

export default function PhilosophyCards({ items }: { items: Item[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [step, setStep] = useState(0); // 짝수: 튀어나옴, 홀수: 쉬는 중
  const [running, setRunning] = useState(false);

  // 화면에 보일 때만 움직이기 (움직임 줄이기 설정이면 멈춤)
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const n = items.length;
    const idx = Math.floor(step / 2) % n;
    const out = step % 2 === 0;
    const t = setTimeout(
      () => {
        setActive(out ? idx : null);
        setStep((s) => s + 1);
      },
      out ? (step === 0 ? 300 : REST) : HOLD,
    );
    return () => clearTimeout(t);
  }, [running, step, items.length]);

  return (
    <ul ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((p, i) => {
        const on = active === i;
        return (
          <li key={p.no} className="relative" style={{ zIndex: on ? 10 : 0 }}>
            <div
              className={`h-full rounded-2xl border bg-white p-7 transition-all duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] ${
                on ? "-translate-y-3 scale-[1.07] border-gold shadow-[0_24px_48px_-16px_rgba(27,36,64,.35)]" : "border-line shadow-none"
              }`}
            >
              <p className="font-display text-3xl font-bold text-gold">{p.no}</p>
              <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/70">{p.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
