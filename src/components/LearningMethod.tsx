// 학습 방식 13단계: 이미지 + 단계 이름 칩 (메인 · 프로그램 페이지 공용)
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import { learningSteps, stepGroups } from "@/data/program";

export default function LearningMethod({ className = "bg-mist" }: { className?: string }) {
  return (
    <section id="method" className={`scroll-mt-24 py-20 lg:py-28 ${className}`}>
      <div className="container-site">
        <SectionTitle eyebrow="HOW WE LEARN" title="학습 방식" desc="진단부터 칭찬까지, 13단계로 한 권의 책을 깊게 읽습니다." />
        <div className="relative mx-auto aspect-[1098/595] max-w-4xl overflow-hidden rounded-2xl shadow-md">
          <Image src="/images/learning-steps.jpg" alt="학습 방식 13단계: SR Test, Making a Plan, Listening, Shadow Reading, Writing, Vocabulary, Dictation, Fast Reading, Book Talking, AR Quiz, Book Bank, Articles, Points" fill sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
        </div>
        <ol className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2 text-sm">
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
