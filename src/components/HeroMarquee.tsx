"use client";
// 메인 첫 화면: 큰 제목 → 흘러가는 사진 띠(잡아서 밀 수 있음) → 짧은 소개 글과 밑줄 링크
// 사진 띠는 CSS 애니메이션이 아니라 requestAnimationFrame으로 움직입니다.
// 평소엔 왼쪽으로 천천히 흐르고, 잡아서 밀면 따라오고, 놓으면 미끄러지다가 다시 흐릅니다.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export type HeroPhoto = { src: string; alt: string; top?: boolean };
export type HeroLink = { label: string; href: string };

const SPEED = 0.8; // 60fps 기준 한 프레임에 0.8px
const DECAY = 0.95; // 손을 놓은 뒤 미끄러짐이 줄어드는 비율

export default function HeroMarquee({
  eyebrow,
  title,
  text,
  photos,
  bottomTitle,
  bottomText,
  bottomHighlight,
  bottomNote,
  links,
}: {
  eyebrow: string;
  title: string;
  text: string;
  photos: HeroPhoto[];
  bottomTitle: string;
  bottomText: string;
  bottomHighlight?: string;
  bottomNote?: string;
  links: HeroLink[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const s = useRef({ offset: 0, velocity: 0, dragging: false, startX: 0, startOffset: 0, lastX: 0, lastT: 0 });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let prev = performance.now();

    // 한 바퀴 길이 = 두 번째 묶음의 첫 사진이 시작하는 위치 (사이 간격까지 정확히 포함)
    const period = () => {
      const first = track.children[photos.length] as HTMLElement | undefined;
      return first ? first.offsetLeft : track.scrollWidth / 2;
    };

    const tick = (t: number) => {
      const st = s.current;
      const f = Math.min((t - prev) / 16.667, 4); // 화면 주사율이 달라도 같은 속도
      prev = t;
      if (!st.dragging) {
        if (Math.abs(st.velocity) > 0.1) {
          st.offset += st.velocity * f;
          st.velocity *= Math.pow(DECAY, f);
        } else {
          st.velocity = 0;
          if (!reduce) st.offset -= SPEED * f;
        }
      }
      const half = period();
      if (half > 0) {
        while (st.offset <= -half) st.offset += half;
        while (st.offset > 0) st.offset -= half;
      }
      track.style.transform = `translate3d(${st.offset}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [photos.length]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    st.dragging = true;
    st.velocity = 0;
    st.startX = st.lastX = e.clientX;
    st.startOffset = st.offset;
    st.lastT = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add("cursor-grabbing");
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.dragging) return;
    const now = performance.now();
    const dt = Math.max(now - st.lastT, 1);
    st.velocity = ((e.clientX - st.lastX) / dt) * 16;
    st.lastX = e.clientX;
    st.lastT = now;
    st.offset = st.startOffset + (e.clientX - st.startX);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    s.current.dragging = false;
    e.currentTarget.classList.remove("cursor-grabbing");
  };

  const loop = [...photos, ...photos];

  return (
    <div className="overflow-hidden bg-white">
      {/* 제목 */}
      <section className="px-4 pb-1 pt-12 text-center sm:px-6 sm:pt-16">
        <p className="text-sm font-medium tracking-wide text-gold sm:text-base">{eyebrow}</p>
        <h1 className="mx-auto mt-3 max-w-3xl whitespace-pre-line text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl break-keep text-base leading-relaxed text-ink/80 sm:mt-6 sm:text-lg md:text-xl">
          {/* 줄바꿈(\n)은 PC·태블릿에서만 적용, 모바일은 자연스럽게 이어서 */}
          {text.split("\n").map((line, k) => (
            <span key={k}>
              {k > 0 && <br className="hidden sm:inline" />}
              {k > 0 && " "}
              {line}
            </span>
          ))}
        </p>
      </section>

      {/* 사진 띠 */}
      <section className="relative overflow-hidden py-4" aria-label="학원 사진">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[80px] sm:h-[100px]" aria-hidden>
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full">
            <path d="M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z" fill="white" />
          </svg>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[80px] sm:h-[100px]" aria-hidden>
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full">
            <path d="M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z" fill="white" />
          </svg>
        </div>

        <div
          ref={trackRef}
          className="flex w-max cursor-grab touch-pan-y select-none gap-3 py-4 sm:gap-4"
          style={{ willChange: "transform" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {loop.map((p, i) => (
            <div
              key={i}
              className="relative h-80 w-60 flex-shrink-0 overflow-hidden rounded-2xl bg-mist sm:h-[32rem] sm:w-80"
              aria-hidden={i >= photos.length}
            >
              <Image
                src={p.src}
                alt={i < photos.length ? p.alt : ""}
                fill
                sizes="(max-width: 640px) 240px, 320px"
                draggable={false}
                className={`pointer-events-none object-cover ${p.top ? "object-[center_30%]" : ""}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 아래 소개 글 */}
      <section className="mx-auto max-w-2xl px-4 pb-12 pt-2 text-center sm:px-6 sm:pb-16">
        <p className="break-keep text-xl font-bold text-ink sm:text-2xl md:text-3xl">{bottomTitle}</p>
        <p className="mt-2 break-keep text-base leading-relaxed text-ink/80 sm:text-lg md:text-xl">
          {bottomHighlight && bottomText.includes(bottomHighlight) ? (
            <>
              {bottomText.split(bottomHighlight)[0]}
              <b className="text-gold">{bottomHighlight}</b>
              {bottomText.split(bottomHighlight).slice(1).join(bottomHighlight)}
            </>
          ) : (
            bottomText
          )}
        </p>
        {bottomNote && <p className="mt-3 break-keep text-sm leading-relaxed text-ink/60 sm:text-base">{bottomNote}</p>}
        <div className="mt-6 flex flex-col flex-wrap items-center justify-center gap-4 sm:mt-8 sm:flex-row sm:gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-gold"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
