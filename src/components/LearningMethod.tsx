// 학습 방식 13단계: 가운데 학원 내부 사진 + 13단계가 화살표로 원을 그리며 도는 사이클 (메인 · 프로그램 페이지 공용)
// PC·태블릿: 원 바깥에 단계 이름 / 휴대폰: 원에는 번호만, 아래에 단계 목록
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import { learningSteps, stepGroups } from "@/data/program";

// 가운데에 넣을 학원 내부 사진 (다른 사진으로 바꾸려면 이 줄만 고치면 됩니다)
const centerPhoto = { src: "/images/library-2.jpg", alt: "해리포터 읽는 영어도서관 내부 — 개인 열람석이 줄지어 있는 모습" };

const N = learningSteps.length;
const RING = 30; // 번호 원이 놓이는 원의 반지름 (전체 100 기준)
const LABEL_X = 47; // 단계 이름이 놓이는 타원의 가로 반지름 (긴 영어 이름이 번호와 겹치지 않게)
const LABEL_Y = 41; // 세로 반지름
const DOT = 3.8; // 번호 원 반지름
const PHOTO = 21; // 가운데 사진 반지름

const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / N; // 1단계가 맨 위, 시계 방향
const pt = (r: number, a: number) => [50 + r * Math.cos(a), 50 + r * Math.sin(a)] as const;
const f = (n: number) => n.toFixed(2);

export default function LearningMethod({ className = "bg-mist" }: { className?: string }) {
  const gap = (DOT + 1.2) / RING; // 번호 원과 화살표 사이 여백 (라디안)
  return (
    <section id="method" className={`scroll-mt-24 py-20 lg:py-28 ${className}`}>
      <div className="container-site">
        <SectionTitle eyebrow="HOW WE LEARN" title="학습 방식" desc="진단부터 칭찬까지, 13단계로 한 권의 책을 깊게 읽습니다." />

        <div className="relative mx-auto -my-[12%] aspect-square w-full max-w-[22rem] sm:-my-16 md:my-0 sm:max-w-[30rem] md:max-w-[46rem]">
          {/* 원과 화살표, 번호 */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <defs>
              {Object.entries(stepGroups).map(([k, g]) => (
                <marker key={k} id={`arrow-${k}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                  <path d="M0 0 10 5 0 10z" fill={g.color} />
                </marker>
              ))}
            </defs>
            {/* 옅은 바탕 원 */}
            <circle cx="50" cy="50" r={RING} fill="none" stroke="currentColor" className="text-line" strokeWidth="0.4" strokeDasharray="1 1.2" />
            {learningSteps.map((s, i) => {
              const a1 = angle(i) + gap;
              const a2 = angle(i + 1) - gap - 0.03;
              const [x1, y1] = pt(RING, a1);
              const [x2, y2] = pt(RING, a2);
              return (
                <path
                  key={`arc-${s.no}`}
                  d={`M${f(x1)} ${f(y1)} A${RING} ${RING} 0 0 1 ${f(x2)} ${f(y2)}`}
                  fill="none"
                  stroke={stepGroups[s.group].color}
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  markerEnd={`url(#arrow-${s.group})`}
                />
              );
            })}
            {learningSteps.map((s, i) => {
              const [x, y] = pt(RING, angle(i));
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
            className="absolute overflow-hidden rounded-full border-4 border-white shadow-lg"
            style={{ left: `${50 - PHOTO}%`, top: `${50 - PHOTO}%`, width: `${PHOTO * 2}%`, height: `${PHOTO * 2}%` }}
          >
            <Image src={centerPhoto.src} alt={centerPhoto.alt} fill sizes="(max-width: 768px) 40vw, 320px" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent px-2 pb-[11%] pt-6 text-center text-[10px] font-bold text-white sm:text-xs md:text-sm">
              ↻ 한 권마다<br className="md:hidden" /> 다시 1단계로
            </div>
          </div>

          {/* 단계 이름 (PC·태블릿) */}
          {learningSteps.map((s, i) => {
            const x = 50 + LABEL_X * Math.cos(angle(i));
            const y = 50 + LABEL_Y * Math.sin(angle(i));
            const g = stepGroups[s.group];
            return (
              <div
                key={`label-${s.no}`}
                className="absolute hidden w-[19%] -translate-x-1/2 -translate-y-1/2 text-center leading-tight md:block"
                style={{ left: `${x}%`, top: `${y}%` }}
                title={s.text}
              >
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
