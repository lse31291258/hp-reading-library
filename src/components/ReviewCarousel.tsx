"use client";
// 후기 슬라이더: 카드가 한 장씩 자동으로 부드럽게 넘어가고, 끝에서 처음으로 자연스럽게 이어짐
// - 마우스를 올리거나 터치 중에는 멈춤, 화살표·점·손가락 밀기로 넘기기 가능
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const INTERVAL = 4000; // 자동으로 넘어가는 간격(ms)

export default function ReviewCarousel({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  const n = items.length;
  // 끝에서 처음으로 끊김 없이 넘어가도록 앞 3장을 뒤에 한 번 더 붙임
  const track = [...items, ...items.slice(0, 3)];
  const [i, setI] = useState(0);
  const [anim, setAnim] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const go = (d: number) => {
    if (d < 0 && i === 0) {
      // 처음에서 뒤로: 복제본 위치(같은 모습)로 순간 이동한 뒤 한 칸 뒤로
      setAnim(false);
      setI(n);
      requestAnimationFrame(() => requestAnimationFrame(() => { setAnim(true); setI(n - 1); }));
      return;
    }
    setAnim(true);
    setI(i + d);
  };

  // 자동 넘김
  useEffect(() => {
    if (paused || reduced || n < 2) return;
    const t = setTimeout(() => { setAnim(true); setI((v) => v + 1); }, INTERVAL);
    return () => clearTimeout(t);
  }, [paused, reduced, n, i]);

  // 복제본 끝에 도착하면 원래 위치로 조용히 되돌리기
  const onEnd = () => {
    if (i >= n) {
      setAnim(false);
      setI(i - n);
    }
  };
  useEffect(() => {
    if (!anim) {
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)));
      return () => cancelAnimationFrame(r);
    }
  }, [anim]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="touch-pan-y overflow-hidden"
        onPointerDown={(e) => { if (e.pointerType !== "mouse") { startX.current = e.clientX; setPaused(true); } }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          setPaused(false);
        }}
        onPointerCancel={() => { startX.current = null; setPaused(false); }}
      >
        <div
          className={`-mx-2 flex py-2 [--pv:1] sm:[--pv:2] lg:[--pv:3] ${anim ? "transition-transform duration-700 ease-[cubic-bezier(.4,0,.2,1)]" : ""}`}
          style={{ transform: `translateX(calc(${i} * -100% / var(--pv)))` }}
          onTransitionEnd={(e) => { if (e.target === e.currentTarget) onEnd(); }}
        >
          {track.map((c, k) => (
            <div key={k} className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/3" aria-hidden={k >= n || undefined}>
              {c}
            </div>
          ))}
        </div>
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button type="button" aria-label="이전 후기" onClick={() => go(-1)} className="h-9 w-9 rounded-full border border-line transition hover:border-gold hover:text-gold">‹</button>
          {items.map((_, k) => (
            <button
              key={k}
              type="button"
              aria-label={`${k + 1}번째 후기`}
              onClick={() => { setAnim(true); setI(k); }}
              className={`h-2 rounded-full transition-all duration-500 ${k === i % n ? "w-6 bg-gold" : "w-2 bg-line"}`}
            />
          ))}
          <button type="button" aria-label="다음 후기" onClick={() => go(1)} className="h-9 w-9 rounded-full border border-line transition hover:border-gold hover:text-gold">›</button>
        </div>
      )}
    </div>
  );
}
