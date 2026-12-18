// 퀵메뉴: PC는 오른쪽에 고정된 세로 메뉴, 모바일은 하단 탭바
import SmartLink from "@/components/SmartLink";
import { quickMenu } from "@/data/site";

export default function QuickMenu() {
  return (
    <>
      <aside aria-label="바로가기" className="fixed right-6 top-36 z-40 hidden w-24 overflow-hidden rounded-xl border border-gold/40 bg-white shadow-lg xl:block">
        <p className="bg-night py-2 text-center font-display text-xs text-gold">QUICK</p>
        <ul>
          {quickMenu.map((q) => (
            <li key={q.href} className="border-t border-line first:border-t-0">
              <SmartLink href={q.href} className={`block px-2 py-3 text-center text-xs hover:bg-parchment ${q.href.includes("kakao") ? "bg-[#FEE500]" : ""}`}>
                <span className="block font-bold">{q.label}</span>
                <span className="text-[10px] text-ink/60">{q.sub}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </aside>
      <nav aria-label="바로가기" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white lg:hidden">
        <ul className="grid grid-cols-4">
          {quickMenu.slice(0, 4).map((q) => (
            <li key={q.href}>
              <SmartLink href={q.href} className={`block py-2.5 text-center text-xs ${q.href.includes("kakao") ? "bg-[#FEE500]" : ""}`}>
                <span className="block font-bold">{q.label}</span>
                <span className="text-[10px] text-ink/60">{q.sub}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
