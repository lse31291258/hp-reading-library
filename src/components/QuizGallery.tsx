// 오늘도 퀴즈 통과! — 책 한 권을 다 읽고 AR 퀴즈를 통과한 아이들 (얼굴은 이모티콘으로 가림)
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";

const photos: { n: number; book: string; top?: boolean }[] = [
  { n: 1, book: "The Berenstain Bears and the Bully" },
  { n: 2, top: true, book: "Junie B. Jones and a Little Monkey Business" },
  { n: 3, book: "Franny K. Stein: Frantastic Voyage" },
  { n: 4, top: true, book: "Just Me and My Little Brother" },
  { n: 5, book: "The First Day of School" },
  { n: 6, top: true, book: "A New Efficient Water Filter" },
  { n: 7, book: "I Am the Artist!" },
  { n: 8, book: "India Has a Festival of Lights" },
  { n: 9, book: "Sam Battles the Machine!" },
  { n: 10, book: "We Are in a Book!" },
];

export default function QuizGallery() {
  return (
    <section id="quiz-pass" className="scroll-mt-24 bg-mist py-20 lg:py-28">
      <div className="container-site">
        <SectionTitle eyebrow="I PASSED THE QUIZ!" title="오늘도 퀴즈 통과!" desc="한 권을 끝까지 읽고, AR 퀴즈까지 통과한 날의 기쁨이에요." />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {photos.map((p) => (
            <li key={p.n} className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-sm">
              <Image src={`/images/quiz/quiz-${p.n}.jpg`} alt={`『${p.book}』를 읽고 퀴즈를 통과한 학생`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw" className={`object-cover transition duration-500 group-hover:scale-105 ${p.top ? "object-[center_30%]" : ""}`} />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent px-3 pb-2 pt-6 text-[11px] font-bold leading-tight text-white">📖 {p.book}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-ink/50">아이들 얼굴은 이모티콘으로 가렸어요.</p>
      </div>
    </section>
  );
}
