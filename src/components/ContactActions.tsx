// 상담 버튼 묶음: 카카오톡(있으면) · 전화 · 블로그(있으면)
import { KakaoIcon } from "@/components/KakaoButton";
import { contact, kakaoChatUrl, links } from "@/data/site";

export default function ContactActions({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {kakaoChatUrl && (
        <a href={kakaoChatUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#FEE500] px-7 py-4 text-lg font-bold text-[#191919]">
          <KakaoIcon /> 카카오톡 상담
        </a>
      )}
      <a href={`tel:${contact.phone}`} className={`inline-flex items-center gap-2 rounded-full px-7 py-4 text-lg font-bold ${dark ? "bg-gold text-night" : "bg-night text-gold"}`}>
        📞 {contact.phone}
      </a>
      {links.blog && (
        <a href={links.blog} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#03C75A] px-7 py-4 text-lg font-bold text-white">
          <span className="font-display">N</span> 블로그
        </a>
      )}
    </div>
  );
}
