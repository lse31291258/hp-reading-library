// 영어가 국어로 바뀌는 시간: 6세~9세(4년), 수업한 날 540일 × 하루 30분 = 270시간
import Reveal from "@/components/Reveal";

const facts = [
  { num: "4년", label: "6세 → 9세" },
  { num: "540일", label: "책을 읽은 날" },
  { num: "30분", label: "하루 책 읽기" },
];

export default function EnglishTime() {
  return (
    <section id="english-time" className="scroll-mt-24 bg-night py-20 text-white lg:py-28">
      <div className="container-site text-center">
        <p className="font-display text-sm tracking-[.3em] text-gold">OUR BELIEF</p>
        <h2 className="mt-3 text-3xl font-black lg:text-5xl">영어가 국어로 바뀌는 시간</h2>
        <p className="mt-4 text-lg text-white/80">
          6세부터 9세까지, <b className="text-gold">540일!</b> 하루 30분씩 책 읽기
        </p>

        <Reveal className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
            {facts.map((f, i) => (
              <div key={f.num} className="flex items-center gap-3 md:gap-5">
                <div className="w-28 rounded-2xl border border-white/15 bg-white/5 px-3 py-5 md:w-40 md:py-7">
                  <p className="text-3xl font-black text-gold md:text-4xl">{f.num}</p>
                  <p className="mt-1 text-xs text-white/70 md:text-sm">{f.label}</p>
                </div>
                {i < facts.length - 1 && <span className="hidden text-2xl text-white/40 md:inline">{i === 0 ? "·" : "×"}</span>}
              </div>
            ))}
            <span className="w-full text-2xl text-white/40 md:w-auto">=</span>
            <div className="w-full max-w-xs rounded-2xl bg-gold px-5 py-5 text-night md:w-auto md:py-7">
              <p className="whitespace-nowrap text-4xl font-black md:text-5xl">270시간</p>
              <p className="mt-1 text-sm font-bold">영어책과 함께한 시간</p>
            </div>
          </div>
        </Reveal>

        <p className="mx-auto mt-12 max-w-2xl leading-8 text-white/80">
          매일 조금씩 읽은 영어책이 쌓이면,
          <br className="hidden sm:block" /> 영어는 공부가 아니라 <b className="text-white">국어처럼 편한 말</b>이 됩니다.
        </p>
      </div>
    </section>
  );
}
