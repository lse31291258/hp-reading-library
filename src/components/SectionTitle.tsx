export default function SectionTitle({ en, ko, light = false }: { en: string; ko?: string; light?: boolean }) {
  return (
    <div className="mb-10 text-center">
      <h2 className={`font-display text-3xl font-bold lg:text-4xl ${light ? "text-gold" : "text-ink"}`}>{en}</h2>
      {ko && <p className={`mt-2 ${light ? "text-white/70" : "text-ink/60"}`}>{ko}</p>}
    </div>
  );
}
