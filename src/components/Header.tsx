"use client";
// 헤더: 로고 + 메인 메뉴(PC) / 햄버거 버튼 + 전체 화면 메뉴판(모바일) + 스크롤 진행률 표시줄
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, siteName, siteNameEn } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-night text-white shadow">
      <div className="container-site flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="leading-tight">
          <span className="block text-base font-bold text-gold lg:text-lg">{siteName}</span>
          <span className="block font-display text-[10px] tracking-wider text-white/50">{siteNameEn}</span>
        </Link>

        <nav aria-label="메인 메뉴" className="hidden lg:block">
          <ul className="flex gap-1">
            {mainNav.map((m) => {
              const active = pathname.startsWith(m.href);
              return (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    className={`group flex flex-col items-center rounded px-4 py-1 transition hover:text-gold ${active ? "text-gold" : ""}`}
                  >
                    <span className="font-medium">{m.label}</span>
                    <span className="font-display text-[10px] tracking-wider text-white/50 group-hover:text-gold/80">{m.sub}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="lg:hidden p-2"
          aria-label="메뉴 열기"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
        </button>
      </div>

      <div className="h-1 bg-white/10" aria-hidden>
        <div className="h-full bg-gold" style={{ width: `${progress}%` }} />
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <nav aria-label="모바일 메뉴" className="absolute right-0 top-0 h-full w-72 bg-night p-6">
            <button type="button" className="mb-6 text-2xl" aria-label="메뉴 닫기" onClick={() => setOpen(false)}>
              ×
            </button>
            <ul className="space-y-1">
              {mainNav.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} onClick={() => setOpen(false)} className="block rounded px-3 py-3 hover:bg-white/10">
                    <span className="font-medium text-gold">{m.label}</span>
                    <span className="ml-2 font-display text-xs text-white/50">{m.sub}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
