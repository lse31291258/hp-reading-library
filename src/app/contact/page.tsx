// 상담 안내 — 상담 절차 + 자주 묻는 질문 + 연락처
import type { Metadata } from "next";
import Accordion from "@/components/Accordion";
import SectionTitle from "@/components/SectionTitle";
import SubVisual from "@/components/SubVisual";
import ContactActions from "@/components/ContactActions";
import { contact } from "@/data/site";

export const metadata: Metadata = { title: "상담 안내" };

const steps = ["전화 상담 예약", "방문 상담 · 독서 습관 이야기", "아이 수준 확인 · 첫 책 추천", "등원 시작 · 매달 피드백"];

// 학부모 후기에 자주 나온 걱정을 바탕으로 만든 질문입니다. 답변은 원장님 말투로 다듬어 주세요.
const faq = [
  { q: "도서관에서 책만 읽어도 정말 영어 실력이 느나요?", a: "매일 한 시간 꾸준히 읽은 아이들이 대형 어학원 레벨테스트에서 상위 반을 받고, 고등학교에서 영어 1등급을 받고 있습니다. 학부모님 후기에서 실제 사례를 확인해 보세요." },
  { q: "숙제나 단어 시험이 있나요?", a: "숙제와 레벨테스트 부담이 거의 없습니다. 필요한 시기에는 학교 단어 · 사이트워드 · 스펠링 테스트를 아이에게 맞게 조금씩 진행합니다." },
  { q: "문법은 언제부터 하나요?", a: "충분히 읽은 뒤 초등 5~6학년 무렵부터 문법 특강과 방학 특강을 병행합니다." },
  { q: "스피킹은 어떻게 하나요?", a: "음원을 듣고 쉐도우 리딩을 하고, 책 내용을 요약해 Retelling · 북토킹으로 말해 봅니다. 많이 듣고 읽은 것이 자연스러운 스피킹으로 이어집니다." },
  { q: "영어를 처음 시작하는 아이도 다닐 수 있나요?", a: "알파벳 정도만 아는 아이도 자체 파닉스부터 시작해 차근차근 책 읽기로 넘어갑니다." },
  { q: "한글 독서도 중요한가요?", a: "네. 모든 교육의 바탕은 독서이고, 영어 독서를 잘 하려면 한글 독서가 먼저 잘 되어야 합니다. 상담 때 아이의 한글 독서 습관도 함께 이야기 나눕니다." },
];

export default function ContactPage() {
  return (
    <>
      <SubVisual en="CONTACT" title="상담 안내" sub="아이에게 맞는 첫 책을 함께 찾아요" />
      <section className="py-16">
        <div className="container-site">
          <SectionTitle eyebrow="HOW TO START" title="상담 절차" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s} className="rounded-2xl bg-parchment p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-night font-display font-bold text-gold">{i + 1}</span>
                <p className="mt-4 font-medium">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-16">
        <div className="container-site max-w-3xl">
          <SectionTitle eyebrow="FAQ" title="자주 묻는 질문" />
          <Accordion items={faq} />
        </div>
      </section>
      <section className="bg-night py-16 text-white">
        <div className="container-site mb-10 text-center">
          <p className="mb-6 text-xl font-bold">편하신 방법으로 상담하세요</p>
          <ContactActions dark />
        </div>
        <div className="container-site grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/15 p-6">
            <p className="text-sm text-white/50">상담 전화</p>
            <a href={`tel:${contact.phone}`} className="mt-1 block text-2xl font-bold text-gold">{contact.phone}</a>
          </div>
          <div className="rounded-2xl border border-white/15 p-6">
            <p className="text-sm text-white/50">주소</p>
            <p className="mt-1">{contact.address}</p>
          </div>
          <div className="rounded-2xl border border-white/15 p-6">
            <p className="text-sm text-white/50">운영 시간</p>
            <p className="mt-1">{contact.hours}</p>
          </div>
        </div>
      </section>
    </>
  );
}
