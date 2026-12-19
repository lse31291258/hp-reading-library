// 퀵메뉴: 지금은 사용하지 않음 (PC QUICK 상자·모바일 하단 바로가기 줄 모두 사용자 요청으로 뺌). 다시 쓰려면 layout.tsx에 <QuickMenu /> 추가
import SmartLink from "@/components/SmartLink";
import { quickMenu } from "@/data/site";

export default function QuickMenu() {
  return (
    <>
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
