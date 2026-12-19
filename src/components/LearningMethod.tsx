"use client";
// 학습 방식: 탭 두 개 — [하루 한 시간] 8단계 / [전체 학습 과정] 13단계 (메인 · 프로그램 페이지 공용)
// 두 탭 모두 가운데 영상 + 단계가 화살표로 사각형 테두리를 도는 사이클
// PC·태블릿: 사각형 바깥에 단계 이름 / 휴대폰: 사각형에는 아이콘·번호만, 아래에 단계 목록
import Link from "next/link";
import { useRef, useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import { dailyProcess } from "@/data/home";
import { learningSteps, stepGroups } from "@/data/program";
import { dailyIcons, methodIcons } from "@/components/stepIcons";

// 가운데 영상: 소리 없이 자동 반복 재생 (영상을 바꾸려면 public/videos 파일과 이 줄만 고치면 됩니다)
const centerVideo = { src: "/videos/reading-class.mp4", poster: "/videos/reading-class.jpg", label: "노트북 앞에서 영어로 이야기하는 학생 영상" };

type Step = { no: number; head: string; sub: string; color: string; icon: string[]; chip: string; tip?: string };

const GOLD = "#b08a1e";
const tabs: { key: string; label: string; desc: string; steps: Step[]; legend: boolean }[] = [
  {
    key: "daily",
    label: "하루 한 시간",
    desc: "매일 한 시간, 이렇게 읽어요. 아이 수준과 성향에 맞춰 선생님이 과정을 조절합니다.",
    legend: false,
    steps: dailyProcess.map((d, i) => ({ no: i + 1, head: d.time, sub: d.title, color: GOLD, icon: dailyIcons[i] ?? dailyIcons[0], chip: "bg-[#fdf6d8]" })),
  },
  {
    key: "method",
    label: "전체 학습 과정",
    desc: "진단부터 칭찬까지, 13단계로 한 권의 책을 깊게 읽습니다.",
    legend: true,
    steps: learningSteps.map((s, i) => ({
      no: s.no,
      head: s.en,
      sub: s.ko,
      color: stepGroups[s.group].color,
      icon: methodIcons[i] ?? methodIcons[0],
      chip: stepGroups[s.group].bg,
      tip: s.text,
    })),
  },
];

// 전체 그림은 가로 160 × 세로 100 기준. 단계 원은 아래 사각형의 테두리를 따라 같은 간격으로 놓임
const W = 160, H = 100;
const R = { x1: 26, y1: 18, x2: 134, y2: 82 };
const RW = R.x2 - R.x1, RH = R.y2 - R.y1;
const PERI = 2 * (RW + RH);
const START = RW / 2; // 1단계는 윗변 가운데에서 시작, 시계 방향
const DOT = 4.4; // 단계 원 반지름
const PHOTO = { x1: 38, y1: 29, x2: 122, y2: 71 }; // 가운데 영상 자리
const CORNERS = [0, RW, RW + RH, 2 * RW + RH];
const f = (n: number) => n.toFixed(2);

// 사각형 테두리 위에서 왼쪽 위 모서리부터 시계 방향으로 d만큼 간 점
const at = (d: number) => {
  d = ((d % PERI) + PERI) % PERI;
  if (d <= RW) return [R.x1 + d, R.y1] as const;
  d -= RW;
  if (d <= RH) return [R.x2, R.y1 + d] as const;
  d -= RH;
  if (d <= RW) return [R.x2 - d, R.y2] as const;
  d -= RW;
  return [R.x1, R.y2 - d] as const;
};

// 단계 이름을 원 바깥쪽에 놓기 (윗변은 위, 오른쪽 변은 오른쪽, 아랫변은 아래, 왼쪽 변은 왼쪽)
const side = (x: number, y: number) => (y <= R.y1 + 0.5 ? "top" : y >= R.y2 - 0.5 ? "bottom" : x >= R.x2 - 0.5 ? "right" : "left");

// 가운데 영상: 처음엔 소리 없이 자동 반복 재생 → 가운데 재생 버튼을 누르면 처음부터 소리와 함께 재생
// (브라우저는 소리 나는 자동 재생을 막기 때문에, 소리는 버튼을 눌러야 들려요)
function CenterVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const [started, setStarted] = useState(false); // 재생 버튼을 한 번 눌렀는지

  const playWithSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    void v.play();
    setSound(true);
    setStarted(true);
  };
  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setSound(!v.muted);
  };

  return (
    <>
      <video
        ref={ref}
        src={centerVideo.src}
        poster={centerVideo.poster}
        aria-label={centerVideo.label}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
      />
      {!started ? (
        <button
          type="button"
          onClick={playWithSound}
          aria-label="소리와 함께 영상 보기"
          className="group absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-night/10 transition hover:bg-night/25"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-night shadow-lg transition group-hover:scale-110 md:h-16 md:w-16">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 md:h-8 md:w-8" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="rounded-full bg-night/70 px-3 py-1 text-[10px] font-bold text-white sm:text-xs md:text-sm">소리와 함께 보기</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={sound ? "소리 끄기" : "소리 켜기"}
          className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-night/70 text-white shadow transition hover:bg-night md:right-3 md:top-3 md:h-10 md:w-10"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M11 5 6 9H2v6h4l5 4z" />
            {sound ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="m22 9-6 6M16 9l6 6" />}
          </svg>
        </button>
      )}
    </>
  );
}

function Cycle({ steps, id }: { steps: Step[]; id: string }) {
  const n = steps.length;
  const pos = (i: number) => START + (i * PERI) / n;
  // 두 단계 사이 화살표: 모서리를 지나가면 꺾어서 그림
  const segment = (i: number) => {
    const gap = DOT + 1.3;
    const a = pos(i) + gap;
    const b = pos(i + 1) - gap - 0.6;
    const pts = [at(a)];
    for (const base of [0, PERI]) for (const c of CORNERS) if (c + base > a && c + base < b) pts.push(at(c));
    pts.push(at(b));
    return pts.map(([x, y], k) => `${k ? "L" : "M"}${f(x)} ${f(y)}`).join(" ");
  };
  const colors = [...new Set(steps.map((s) => s.color))];

  return (
    <div className="relative mx-auto aspect-[16/10] w-full max-w-5xl">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <defs>
          {colors.map((c, k) => (
            <marker key={c} id={`${id}-arrow-${k}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
              <path d="M0 0 10 5 0 10z" fill={c} />
            </marker>
          ))}
        </defs>
        <rect x={R.x1} y={R.y1} width={RW} height={RH} rx="3" fill="none" stroke="currentColor" className="text-line" strokeWidth="0.4" strokeDasharray="1 1.2" />
        {steps.map((s, i) => (
          <path
            key={`arc-${s.no}`}
            d={segment(i)}
            fill="none"
            stroke={s.color}
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            markerEnd={`url(#${id}-arrow-${colors.indexOf(s.color)})`}
          />
        ))}
        {steps.map((s, i) => {
          const [x, y] = at(pos(i));
          const k = 5.6 / 24; // 아이콘 크기
          return (
            <g key={`dot-${s.no}`}>
              <circle cx={f(x)} cy={f(y)} r={DOT} fill="white" stroke={s.color} strokeWidth="0.7" />
              <g transform={`translate(${f(x - 2.8)} ${f(y - 2.8)}) scale(${k})`} fill="none" stroke={s.color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                {s.icon.map((d) => <path key={d} d={d} />)}
              </g>
              {/* 번호 표 */}
              <circle cx={f(x + 3.3)} cy={f(y - 3.3)} r="1.9" fill={s.color} />
              <text x={f(x + 3.3)} y={f(y - 3.3)} dy="0.8" textAnchor="middle" fontSize="2.3" fontWeight="700" fill="white">
                {s.no}
              </text>
            </g>
          );
        })}
      </svg>

      {/* 가운데 영상 */}
      <div
        className="absolute overflow-hidden rounded-xl border-4 border-white shadow-lg md:rounded-2xl"
        style={{
          left: `${(PHOTO.x1 / W) * 100}%`,
          top: `${(PHOTO.y1 / H) * 100}%`,
          width: `${((PHOTO.x2 - PHOTO.x1) / W) * 100}%`,
          height: `${((PHOTO.y2 - PHOTO.y1) / H) * 100}%`,
        }}
      >
        <CenterVideo />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent px-2 pb-2 pt-6 text-center text-[10px] font-bold text-white sm:text-xs md:pb-4 md:text-sm">
          ↻ 한 권마다 다시 1단계로
        </div>
      </div>

      {/* 단계 이름 (PC·태블릿) */}
      {steps.map((s, i) => {
        const [x, y] = at(pos(i));
        const sd = side(x, y);
        const off = DOT + 1.5;
        const place =
          sd === "top"
            ? { left: `${(x / W) * 100}%`, bottom: `${((H - y + off) / H) * 100}%`, transform: "translateX(-50%)", textAlign: "center" as const }
            : sd === "bottom"
              ? { left: `${(x / W) * 100}%`, top: `${((y + off) / H) * 100}%`, transform: "translateX(-50%)", textAlign: "center" as const }
              : sd === "right"
                ? { left: `${((x + off + 0.5) / W) * 100}%`, top: `${(y / H) * 100}%`, transform: "translateY(-50%)", textAlign: "left" as const }
                : { right: `${((W - x + off + 0.5) / W) * 100}%`, top: `${(y / H) * 100}%`, transform: "translateY(-50%)", textAlign: "right" as const };
        return (
          <div key={`label-${s.no}`} className="absolute hidden w-max max-w-[11rem] break-keep leading-tight md:block" style={place} title={s.tip}>
            <p className="text-sm font-bold lg:text-base" style={{ color: s.color }}>{s.head}</p>
            <p className="mt-0.5 text-xs text-ink/70">{s.sub}</p>
          </div>
        );
      })}
    </div>
  );
}

export default function LearningMethod({ className = "bg-mist", showProgramLink = false }: { className?: string; showProgramLink?: boolean }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <section id="method" className={`scroll-mt-24 py-20 lg:py-28 ${className}`}>
      <div className="container-site">
        <SectionTitle eyebrow="HOW WE LEARN" title="학습 방식" />

        {/* 탭 */}
        <div role="tablist" aria-label="학습 방식 보기" className="-mt-4 flex justify-center gap-2">
          {tabs.map((t, i) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`tab-${t.key}`}
              aria-selected={i === active}
              aria-controls={`panel-${t.key}`}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition sm:text-base ${
                i === active ? "bg-night text-gold shadow" : "border border-line bg-white text-ink/70 hover:border-gold hover:text-ink"
              }`}
            >
              {t.label}
              <span className="ml-1.5 text-xs font-medium opacity-70">{t.steps.length}단계</span>
            </button>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-xl break-keep text-center text-ink/60">{tab.desc}</p>

        <div role="tabpanel" id={`panel-${tab.key}`} aria-labelledby={`tab-${tab.key}`} className="mt-12 md:mt-16">
          <Cycle key={tab.key} steps={tab.steps} id={tab.key} />

          {/* 세 묶음 안내 (전체 학습 과정) */}
          {tab.legend && (
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {Object.values(stepGroups).map((g) => (
                <li key={g.label} className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: g.color }} />
                  {g.label}
                </li>
              ))}
            </ul>
          )}

          {/* 단계 목록 (휴대폰) */}
          <ol className="mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-2 text-sm md:hidden">
            {tab.steps.map((s) => (
              <li key={s.no} className={`rounded-full px-3 py-1.5 ${s.chip}`} title={s.tip}>
                <b style={{ color: s.color }}>{s.no}</b> {tab.key === "daily" ? s.sub : s.head} {tab.key === "daily" ? null : <span className="text-ink/60">· {s.sub}</span>}
              </li>
            ))}
          </ol>
        </div>

        {showProgramLink && (
          <div className="mt-12 text-center">
            <Link href="/program" className="inline-block rounded-full border-2 border-gold px-6 py-3 font-bold text-ink">프로그램 자세히 보기 →</Link>
          </div>
        )}
      </div>
    </section>
  );
}
