"use client";
// 스크롤해서 화면에 들어오면 아래에서 올라오며 나타나는 상자 (원본 wow.js 대체)
import { useEffect, useRef, type ReactNode } from "react";

// pop: 작게 있다가 앞으로 "툭" 튀어나오듯 커지며 나타남 / delay: 나타나기 전 기다리는 시간(초)
export default function Reveal({ children, className = "", pop = false, delay = 0 }: { children: ReactNode; className?: string; pop?: boolean; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${pop ? "reveal-pop" : ""} ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
