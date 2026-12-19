// 학습 방식 13단계: 가운데 학원 내부 사진 + 13단계가 화살표로 사각형 테두리를 도는 사이클 (메인 · 프로그램 페이지 공용)
// PC·태블릿: 사각형 바깥에 단계 이름 / 휴대폰: 사각형에는 번호만, 아래에 단계 목록
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import { learningSteps, stepGroups } from "@/data/program";

// 가운데에 넣을 학원 내부 사진 (다른 사진으로 바꾸려면 이 줄만 고치면 됩니다)
const centerPhoto = { src: "/images/library-2.jpg", alt: "해리포터 읽는 영어도서관 내부 — 개인 열람석이 줄지어 있는 모습" };

const N = learningSteps.length;
// 전체 그림은 가로 160 × 세로 100 기준. 번호 원은 아래 사각형의 테두리를 따라 같은 간격으로 놓임
const W = 160, H = 100;
const R = { x1: 26, y1: 18, x2: 134, y2: 82 }; // 번호가 놓이는 사각형
const RW = R.x2 - R.x1, RH = R.y2 - R.y1;
const PERI = 2 * (RW + RH);
const START = RW / 2; // 1단계는 윗변 가운데에서 시작, 시계 방향
const DOT = 3.8; // 번호 원 반지름
const PHOTO = { x1: 38, y1: 29, x2: 122, y2: 71 }; // 가운데 사진 자리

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
const pos = (i: number) => START + (i * PERI) / N; // i번째 단계의 위치(테두리 길이)
const CORNERS = [0, RW, RW + RH, 2 * RW + RH]; // 모서리 위치
const f = (n: number) => n.toFixed(2);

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

// 단계 이름을 번호 바깥쪽에 놓기 (윗변은 위, 오른쪽 변은 오른쪽, 아랫변은 아래, 왼쪽 변은 왼쪽)
const side = (x: number, y: number) => (y <= R.y1 + 0.5 ? "top" : y >= R.y2 - 0.5 ? "bottom" : x >= R.x2 - 0.5 ? "right" : "left");

export default function LearningMethod({ className = "bg-mist" }: { className?: string }) {
  return (
    <section id="method" className={`scroll-mt-24 py-20 lg:py-28 ${className}`}>
      <div className="container-site">
        <SectionTitle eyebrow="HOW WE LEARN" title="학습 방식" desc="진단부터 칭찬까지, 13단계로 한 권의 책을 깊게 읽습니다." />

        <div className="relative mx-auto aspect-[16/10] w-full max-w-5xl">
          {/* 사각형 테두리를 도는 화살표와 번호 */}
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <defs>
              {Object.entries(stepGroups).map(([k, g]) => (
                <marker key={k} id={`arrow-${k}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                  <path d="M0 0 10 5 0 10z" fill={g.color} />
                </marker>
              ))}
            </defs>
            <rect x={R.x1} y={R.y1} width={RW} height={RH} rx="3" fill="none" stroke="currentColor" className="text-line" strokeWidth="0.4" strokeDasharray="1 1.2" />
            {learningSteps.map((s, i) => (
              <path
                key={`arc-${s.no}`}
                d={segment(i)}
                fill="none"
                stroke={stepGroups[s.group].color}
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd={`url(#arrow-${s.group})`}
              />
            ))}
            {learningSteps.map((s, i) => {
              const [x, y] = at(pos(i));
              const g = stepGroups[s.group];
              return (
                <g key={`dot-${s.no}`}>
                  <circle cx={f(x)} cy={f(y)} r={DOT} fill="white" stroke={g.color} strokeWidth="0.8" />
                  <text x={f(x)} y={f(y)} dy="1.3" textAnchor="middle" fontSize="3.6" fontWeight="700" fill={g.color}>
                    {s.no}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* 가운데 학원 내부 사진 */}
          <div
            className="absolute overflow-hidden rounded-xl border-4 border-white shadow-lg md:rounded-2xl"
            style={{
              left: `${(PHOTO.x1 / W) * 100}%`,
              top: `${(PHOTO.y1 / H) * 100}%`,
              width: `${((PHOTO.x2 - PHOTO.x1) / W) * 100}%`,
              height: `${((PHOTO.y2 - PHOTO.y1) / H) * 100}%`,
            }}
          >
            <Image src={centerPhoto.src} alt={centerPhoto.alt} fill sizes="(max-width: 768px) 55vw, 560px" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent px-2 pb-2 pt-6 text-center text-[10px] font-bold text-white sm:text-xs md:pb-4 md:text-sm">
              ↻ 한 권마다 다시 1단계로
            </div>
          </div>

          {/* 단계 이름 (PC·태블릿) */}
          {learningSteps.map((s, i) => {
            const [x, y] = at(pos(i));
            const g = stepGroups[s.group];
            const sd = side(x, y);
            const place =
              sd === "top"
                ? { left: `${(x / W) * 100}%`, bottom: `${((H - y + DOT + 1.5) / H) * 100}%`, transform: "translateX(-50%)", textAlign: "center" as const }
                : sd === "bottom"
                  ? { left: `${(x / W) * 100}%`, top: `${((y + DOT + 1.5) / H) * 100}%`, transform: "translateX(-50%)", textAlign: "center" as const }
                  : sd === "right"
                    ? { left: `${((x + DOT + 2) / W) * 100}%`, top: `${(y / H) * 100}%`, transform: "translateY(-50%)", textAlign: "left" as const }
                    : { right: `${((W - x + DOT + 2) / W) * 100}%`, top: `${(y / H) * 100}%`, transform: "translateY(-50%)", textAlign: "right" as const };
            return (
              <div key={`label-${s.no}`} className="absolute hidden w-max max-w-[11rem] leading-tight md:block" style={place} title={s.text}>
                <p className="text-sm font-bold lg:text-base" style={{ color: g.color }}>{s.en}</p>
                <p className="mt-0.5 text-xs text-ink/70">{s.ko}</p>
              </div>
            );
          })}
        </div>

        {/* 세 묶음 안내 */}
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {Object.values(stepGroups).map((g) => (
            <li key={g.label} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: g.color }} />
              {g.label}
            </li>
          ))}
        </ul>

        {/* 단계 목록 (휴대폰) */}
        <ol className="mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-2 text-sm md:hidden">
          {learningSteps.map((s) => {
            const g = stepGroups[s.group];
            return (
              <li key={s.no} className={`rounded-full px-3 py-1.5 ${g.bg}`} title={s.text}>
                <b style={{ color: g.color }}>{s.no}</b> {s.en} <span className="text-ink/60">· {s.ko}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
