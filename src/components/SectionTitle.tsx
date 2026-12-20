export default function SectionTitle({ eyebrow, title, desc, light = false }: { eyebrow?: string; title: string; desc?: string; light?: boolean }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && <p className="font-display text-xs tracking-[.3em] text-gold">{eyebrow}</p>}
      <h2 className={`mt-2 text-2xl font-bold lg:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {desc && <p className={`mt-3 whitespace-pre-line ${light ? "text-white/70" : "text-ink/60"}`}>{desc}</p>}
    </div>
  );
}
