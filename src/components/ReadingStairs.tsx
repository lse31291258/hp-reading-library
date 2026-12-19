// 독서 계단: 영어독서 → 어휘·문장 감각 → 문법 → 독해 → 쓰기 (메인 화면)
// 문구는 아래 steps에서 고칩니다.
import SectionTitle from "@/components/SectionTitle";

type IconName = "books" | "word" | "grammar" | "read" | "write";

const steps: { icon: IconName; title: string; desc: string }[] = [
  { icon: "books", title: "영어독서", desc: "매일 한 시간 읽기" },
  { icon: "word", title: "어휘·문장 감각", desc: "문장이 귀와 눈에 익어요" },
  { icon: "grammar", title: "문법", desc: "책 속 문장으로 규칙 이해" },
  { icon: "read", title: "독해", desc: "긴 지문도 두렵지 않아요" },
  { icon: "write", title: "쓰기", desc: "읽은 만큼 쓸 수 있어요" },
];

const colors = ["#2a3350", "#3b3f55", "#6b5a2e", "#9a7d27", "#c9a227"];

function Icon({ name, size = 48 }: { name: IconName; size?: number }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      {name === "books" && (
        <g {...common}>
          <rect x="6" y="30" width="36" height="9" rx="1.5" /><rect x="9" y="21" width="32" height="9" rx="1.5" /><rect x="7" y="12" width="30" height="9" rx="1.5" />
          <path d="M12 30v9M14 21v9M12 12v9" />
        </g>
      )}
      {name === "word" && (
        <>
          <path {...common} d="M8 10h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H22l-9 7v-7H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" />
          <text x="24" y="28" textAnchor="middle" fontSize="13" fontWeight="900" fill="currentColor" fontFamily="Georgia,serif">Aa</text>
        </>
      )}
      {name === "grammar" && (
        <>
          <g {...common}><rect x="3" y="16" width="12" height="16" rx="3" /><rect x="18" y="16" width="12" height="16" rx="3" /><rect x="33" y="16" width="12" height="16" rx="3" /></g>
          <g fill="currentColor" fontSize="10" fontWeight="900" fontFamily="Georgia,serif" textAnchor="middle"><text x="9" y="28">S</text><text x="24" y="28">V</text><text x="39" y="28">O</text></g>
          <path d="M9 12c0-5 30-5 30 0" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 3" />
        </>
      )}
      {name === "read" && (
        <g {...common}>
          <path d="M4 11c9-3 15-2 20 3 5-5 11-6 20-3v27c-9-3-15-2-20 3-5-5-11-6-20-3z" />
          <path d="M24 14v27M9 18c4-1 8-1 11 1M9 24c4-1 8-1 11 1M28 19c3-2 7-2 11-1M28 25c3-2 7-2 11-1" />
        </g>
      )}
      {name === "write" && (
        <g {...common}>
          <path d="M31 6l9 9-21 21-11 2 2-11z" /><path d="M27 10l9 9M10 27l9 9" /><path d="M6 43h36" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export default function ReadingStairs() {
  return (
    <section id="reading-stairs" className="scroll-mt-24 bg-parchment py-20 lg:py-28">
      <div className="container-site">
        <SectionTitle eyebrow="THE READING STAIRS" title="읽은 만큼, 한 계단씩 올라갑니다" desc="영어독서가 쌓이면 문법·독해·쓰기까지 자연스럽게 이어집니다." />

        {/* PC · 태블릿: 계단 */}
        <div className="relative mx-auto hidden max-w-5xl md:block" style={{ height: 560 }}>
          <svg viewBox="0 0 1000 560" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="none">
            <path d="M60 470 C300 400 600 240 950 40" fill="none" stroke="#c9a227" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid h-full grid-cols-5 items-end gap-1.5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col items-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-gold bg-white text-night shadow-md">
                  <Icon name={s.icon} />
                </div>
                <div className="w-full rounded-t-xl px-3 pt-5 text-center text-white" style={{ background: colors[i], height: 110 + i * 70 }}>
                  <p className="font-display text-xs tracking-widest text-white/60">STEP {i + 1}</p>
                  <h3 className="mt-1 text-xl font-black">{s.title}</h3>
                  <p className="mt-1 text-sm text-white/85">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* 모바일: 아래에서 위로 쌓이는 세로 계단 */}
        <ol className="mx-auto flex max-w-sm flex-col-reverse gap-2 md:hidden">
          {steps.map((s, i) => (
            <li key={s.title} className="flex items-center gap-4 rounded-xl p-4 text-white" style={{ background: colors[i], marginLeft: `${(4 - i) * 0}px`, width: `${70 + i * 7.5}%`, alignSelf: "flex-end" }}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-white text-night"><Icon name={s.icon} size={30} /></span>
              <span>
                <span className="block font-display text-[10px] tracking-widest text-white/60">STEP {i + 1}</span>
                <span className="block font-black">{s.title}</span>
                <span className="block text-xs text-white/85">{s.desc}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
