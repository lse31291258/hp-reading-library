// 매일 한 시간 과정 (메인): 8단계를 화살표로 이어 흐름이 보이게 하고, 단계마다 아이콘을 붙임
// 자동으로 넘어가는 강조와 이전/정지/다음 버튼은 없앰 (프로그램 페이지의 Timeline은 그대로)

// 단계별 아이콘 (선 굵기 1.8의 단순한 선 그림)
const icons: string[][] = [
  ["M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z", "M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"], // 책 추천
  ["M3 14v-2a9 9 0 0 1 18 0v2", "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z", "M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"], // 집중듣기
  ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v3"], // 소리 내어 읽기
  ["M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z", "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"], // 혼자 읽기
  ["M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z", "M15 5l4 4"], // Writing
  ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", "M8 9h8", "M8 13h5"], // Retelling
  ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4 12 14.01l-3-3"], // AR 테스트
  ["M2 7h20v13H2z", "M17 2l-5 5-5-5"], // 흘려듣기·영화
];

export default function DailySteps({ items }: { items: { time: string; title: string }[] }) {
  const n = items.length;
  return (
    <ol className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
      {items.map((it, idx) => {
        // 다음 칸으로 가는 화살표: 휴대폰(2칸)은 왼쪽 칸에만, PC(4칸)는 줄 끝을 뺀 칸에만
        const arrow = `${idx % 2 === 0 ? "flex" : "hidden"} ${idx % 4 !== 3 && idx !== n - 1 ? "lg:flex" : "lg:hidden"}`;
        return (
          <li key={idx} className="relative">
            <div className="flex h-full flex-col items-center rounded-2xl border border-line bg-white px-3 py-6 text-center transition hover:-translate-y-1 hover:border-gold hover:shadow-md">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {(icons[idx] ?? icons[0]).map((d) => <path key={d} d={d} />)}
                </svg>
              </span>
              <p className="mt-3 font-display text-sm font-bold tracking-wider text-gold">{it.time}</p>
              <p className="mt-1 break-keep text-sm font-medium leading-6 text-ink lg:text-base">{it.title}</p>
            </div>
            <span
              className={`${arrow} absolute -right-5 top-1/2 z-10 h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-xs font-bold text-white shadow lg:-right-6`}
              aria-hidden
            >
              →
            </span>
          </li>
        );
      })}
    </ol>
  );
}
