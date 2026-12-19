// 메인 페이지 — 배너 → 교육 방향 4가지 → 영어독서의 장점(지그재그) → 하루 한 시간 → 2026 성과 → 후기 → 시설 → 소식 → 상담
import Image from "next/image";
import Link from "next/link";
import BannerSlider from "@/components/BannerSlider";
import CardSlider from "@/components/CardSlider";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { director, directorBadge } from "@/data/teachers";
import LearningMethod from "@/components/LearningMethod";
import Textbooks from "@/components/Textbooks";
import ReadingStairs from "@/components/ReadingStairs";
import EnglishTime from "@/components/EnglishTime";
import QuizGallery from "@/components/QuizGallery";
import Timeline from "@/components/Timeline";
import { banners, benefits, dailyProcess, philosophy, promises } from "@/data/home";
import { gallery, headline2026, news, results2026 } from "@/data/pages";
import { reviews } from "@/data/reviews";
import ContactActions from "@/components/ContactActions";

export default function Home() {
  return (
    <>
      <BannerSlider items={banners} />

      {/* 약속 띠 */}
      <section className="border-b border-line bg-parchment">
        <ul className="container-site flex flex-wrap justify-center gap-x-8 gap-y-2 py-5 text-sm font-medium">
          {promises.map((p) => <li key={p}>✦ {p}</li>)}
        </ul>
      </section>

      {/* 교육 방향 */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="OUR PHILOSOPHY" title="행복한 영어 책 읽기" desc="재미있고 쉽게, 영어를 잘할 수 있는 길이 있습니다." />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((p) => (
              <li key={p.no}>
                <Reveal className="h-full rounded-2xl border border-line p-7">
                  <p className="font-display text-3xl font-bold text-gold">{p.no}</p>
                  <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 독서 계단 — 영어독서가 문법·독해·쓰기로 이어짐 */}
      <ReadingStairs />

      {/* 영어가 국어로 바뀌는 시간 — 학원의 생각 */}
      <EnglishTime />

      {/* 영어독서의 장점 — 좌우 지그재그 */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="FROM OUR STUDENTS" title="아이가 직접 말한 영어독서의 장점" />
          <ul className="space-y-5">
            {benefits.map((g, i) => (
              <li key={g.title} className={`flex ${i % 2 ? "justify-end" : "justify-start"}`}>
                <Reveal className="w-full md:w-[55%]">
                  <div className="flex gap-5 rounded-2xl bg-white p-6 shadow-sm">
                    <span className="font-display text-2xl font-bold" style={{ color: g.color }}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-lg font-bold" style={{ color: g.color }}>{g.title}</h3>
                      <p className="mt-1 text-ink/70">💬 {g.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 하루 한 시간 */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="ONE HOUR A DAY" title="매일 한 시간, 이렇게 읽어요" desc="아이 수준과 성향에 맞춰 선생님이 과정을 조절합니다." />
          <Timeline items={dailyProcess} color="#c9a227" />
          <div className="mt-10 text-center">
            <Link href="/program" className="inline-block rounded-full border-2 border-gold px-6 py-3 font-bold text-ink">프로그램 자세히 보기 →</Link>
          </div>
        </div>
      </section>

      {/* 학습 방식 · 자체 제작 교재 (자세한 내용은 /program) */}
      <LearningMethod />
      <Textbooks />

      {/* 오늘도 퀴즈 통과! — 아이들 사진 (얼굴은 이모티콘으로 가림) */}
      <QuizGallery />

      {/* 2026 성과 */}
      <section className="bg-night py-20 text-white lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="2026 RESULTS" title={headline2026.title} light />
          <Reveal className="mx-auto max-w-2xl rounded-3xl border border-gold/50 bg-white/5 p-8 text-center">
            <p className="text-white/60">{headline2026.school} · {headline2026.name}</p>
            <p className="mt-3 text-2xl font-bold text-gold lg:text-3xl">&ldquo;{headline2026.quote}&rdquo;</p>
          </Reveal>
          <ul className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {results2026.map((r) => (
              <li key={r.school} className="rounded-xl bg-white/10 px-5 py-4">
                <p className="text-sm text-white/60">🏅 {r.school} · {r.name}</p>
                <p className="mt-1 font-bold text-gold">{r.result}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link href="/results" className="inline-block rounded-full bg-gold px-6 py-3 font-bold text-night">성과 더 보기 →</Link>
          </div>
        </div>
      </section>

      {/* 학부모 후기 */}
      <section className="bg-parchment py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="REVIEWS" title="학부모님 후기" desc="학부모님이 직접 써 주신 글입니다." />
          <CardSlider>
            {reviews.map((r) => (
              <Link key={r.id} href={`/reviews/${r.id}`} className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1">
                {r.level && <p className="mb-2 inline-block self-start rounded-full bg-gold-light px-3 py-1 text-xs font-bold">{r.level}</p>}
                <h3 className="font-bold leading-snug">{r.title}</h3>
                <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-ink/70">{r.body[0]}</p>
                <p className="mt-4 text-xs text-ink/50">{r.who}</p>
              </Link>
            ))}
          </CardSlider>
        </div>
      </section>

      {/* 시설 */}
      {/* 원장님 인사 — 자세한 소개는 /about#teachers */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site grid items-center gap-10 md:grid-cols-[2fr_3fr]">
          <Reveal className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-full border-4 border-gold">
            <Image src={director.photo} alt={`${director.role} ${director.name}`} fill sizes="(max-width: 768px) 80vw, 320px" className="object-cover object-[center_25%]" />
          </Reveal>
          <div>
            <p className="font-display text-sm tracking-widest text-gold">FROM THE DIRECTOR</p>
            <h2 className="mt-2 text-3xl font-bold">원장님 인사</h2>
            <blockquote className="mt-6 text-lg leading-8 text-ink/80">&ldquo;{director.message}&rdquo;</blockquote>
            <p className="mt-4 font-bold">— {director.role} {director.name} <span className="ml-1 text-sm font-medium text-gold">· {directorBadge}</span></p>
            <Link href="/about#teachers" className="mt-8 inline-block rounded-full bg-night px-6 py-3 font-bold text-gold">원장님 · 선생님 소개 보기 →</Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="OUR LIBRARY" title="책으로 가득한 공간" desc="레벨별로 정리된 원서와 혼자 집중할 수 있는 개인 열람석" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
            {gallery.slice(0, 5).map((g, i) => (
              <div key={g.src} className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[4/3]"}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 소식 */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <SectionTitle eyebrow="NEWS" title="소식" />
          <ul className="grid gap-6 md:grid-cols-3">
            {news.map((n) => (
              <li key={n.id}>
                <Link href="/news" className="block overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1">
                  <div className="relative aspect-[4/3]">
                    <Image src={n.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="font-bold">{n.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-ink/60">{n.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 상담 */}
      <section className="bg-gold py-16 text-center text-night">
        <div className="container-site">
          <p className="text-2xl font-bold lg:text-3xl">우리 아이에게 맞는 책, 상담으로 시작하세요</p>
          <div className="mt-6"><ContactActions /></div>
        </div>
      </section>
    </>
  );
}
