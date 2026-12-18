// 메인 페이지 — 원본 구조: 배너 → 소개 영상 → 목표 4개(지그재그) → 과정 탭 바 → 과정 섹션 4개 → 소식 카드
import Link from "next/link";
import BannerSlider from "@/components/BannerSlider";
import CardSlider from "@/components/CardSlider";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import Timeline from "@/components/Timeline";
import { banners, goals, intro, news, tracks } from "@/data/home";

export default function Home() {
  return (
    <>
      <BannerSlider items={banners} />

      {/* 소개 영상 */}
      <section className="py-20 lg:py-28">
        <div className="container-site text-center">
          <SectionTitle en={intro.title} ko={intro.text} />
          <div className="mx-auto aspect-video max-w-3xl overflow-hidden rounded-2xl bg-mist">
            {intro.videoId ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${intro.videoId}`}
                title="소개 영상"
                allow="accelerometer; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="grid h-full place-items-center border-2 border-dashed border-line text-ink/40">영상 자리</div>
            )}
          </div>
        </div>
      </section>

      {/* 목표 4개 — 좌우 지그재그 */}
      <section className="bg-parchment py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle en="Our Goals" ko="[목표 영역 설명]" />
          <ul className="space-y-6">
            {goals.map((g, i) => (
              <li key={g.title} className={`flex ${i % 2 ? "justify-end" : "justify-start"}`}>
                <Reveal className="w-full md:w-1/2">
                  <div className="rounded-2xl bg-white p-8 shadow-sm">
                    <h3 className="font-display text-xl font-bold" style={{ color: g.color }}>{g.title}</h3>
                    <p className="mt-2 text-ink/70">{g.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 과정 탭 바 — 스크롤해도 위에 붙어 있음 */}
      <nav aria-label="과정 바로가기" className="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-[84px]">
        <ul className="container-site grid grid-cols-4">
          {tracks.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="block py-4 text-center font-display text-sm font-bold" style={{ color: t.color }}>
                {t.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 과정 섹션 4개 — 같은 틀 반복 */}
      {tracks.map((t) => (
        <section key={t.id} id={t.id} className="scroll-mt-40">
          <div className="py-20 text-white" style={{ background: `linear-gradient(135deg, ${t.color}, #141a2e)` }}>
            <Reveal className="container-site">
              <p className="font-display tracking-[.3em] text-white/60">{t.name}</p>
              <h3 className="mt-2 font-display text-3xl font-bold lg:text-5xl">{t.headline}</h3>
            </Reveal>
          </div>

          <div className="bg-mist py-16">
            <div className="container-site space-y-4">
              {t.talks.map((talk, i) => (
                <Reveal key={i} className={`flex ${i % 2 ? "justify-end" : ""}`}>
                  <p className="max-w-md rounded-3xl bg-white px-6 py-4 shadow-sm">💬 {talk}</p>
                </Reveal>
              ))}
            </div>
            <div className="container-site mt-12">
              <CardSlider>
                {t.features.map((f) => (
                  <div key={f.title} className="rounded-xl bg-white p-6">
                    <ImageSlot ratio="aspect-[16/9]" />
                    <h4 className="mt-4 font-bold">{f.title}</h4>
                    <p className="text-sm text-ink/60">{f.text}</p>
                  </div>
                ))}
              </CardSlider>
            </div>
          </div>

          <div className="py-16">
            <div className="container-site">
              <h4 className="mb-6 text-center font-display text-2xl font-bold">A Day at School</h4>
              <Timeline items={t.schedule} color={t.color} />
              <div className="mt-10 text-center">
                <Link href="/courses" className="inline-block rounded-full border-2 px-6 py-3 font-bold" style={{ borderColor: t.color, color: t.color }}>
                  자세히 보기 →
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* 소식 카드 3개 */}
      <section className="bg-parchment py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle en="News" ko="[소식 영역 설명]" />
          <ul className="grid gap-6 md:grid-cols-3">
            {news.map((n) => (
              <li key={n.title}>
                <Link href={n.href} className="block overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1">
                  <ImageSlot className="rounded-none" />
                  <div className="p-5">
                    <p className="font-bold">{n.title}</p>
                    <p className="mt-1 text-sm text-ink/50">{n.date}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
