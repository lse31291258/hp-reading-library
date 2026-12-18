"use client";
import { useEffect, useState } from "react";

export default function TopButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed bottom-20 right-4 z-40 rounded-md bg-gold px-4 py-2 font-display text-sm font-bold text-night shadow-lg lg:bottom-10 lg:right-10"
    >
      TOP ↑
    </button>
  );
}
