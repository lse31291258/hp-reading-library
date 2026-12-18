// 하위 페이지 상단 띠 배너 (원본 section.s-visual)
export default function SubVisual({ title, sub, en }: { title: string; sub?: string; en?: string }) {
  return (
    <section className="bg-night bg-[radial-gradient(circle_at_70%_20%,rgba(201,162,39,.25),transparent_60%)] py-16 text-center text-white lg:py-24">
      <div className="container-site">
        {en && <p className="font-display text-xs tracking-[.3em] text-gold/80">{en}</p>}
        <h1 className="mt-2 text-3xl font-bold text-gold lg:text-5xl">{title}</h1>
        {sub && <p className="mt-3 text-white/70">{sub}</p>}
      </div>
    </section>
  );
}
