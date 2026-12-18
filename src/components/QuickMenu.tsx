// 퀵메뉴: PC는 오른쪽에 고정된 세로 메뉴, 모바일은 하단 탭바
import Link from "next/link";
import { quickMenu } from "@/data/site";

function Item({ href, label, sub, small = false }: { href: string; label: string; sub: string; small?: boolean }) {
  const cls = small ? "block py-2.5 text-center text-xs" : "block px-2 py-3 text-center text-xs hover:bg-parchment";
  const inner = (
    <>
      <span className="block font-bold">{label}</span>
      <span className="text-[10px] text-ink/60">{sub}</span>
    </>
  );
  return href.startsWith("tel:") ? <a href={href} className={cls}>{inner}</a> : <Link href={href} className={cls}>{inner}</Link>;
}

export default function QuickMenu() {
  return (
    <>
      <aside aria-label="바로가기" className="fixed right-6 top-36 z-40 hidden w-24 overflow-hidden rounded-xl border border-gold/40 bg-white shadow-lg xl:block">
        <p className="bg-night py-2 text-center font-display text-xs text-gold">QUICK</p>
        <ul>
          {quickMenu.map((q) => (
            <li key={q.href} className="border-t border-line first:border-t-0"><Item {...q} /></li>
          ))}
        </ul>
      </aside>
      <nav aria-label="바로가기" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white lg:hidden">
        <ul className="grid grid-cols-4">
          {quickMenu.map((q) => <li key={q.href}><Item {...q} small /></li>)}
        </ul>
      </nav>
    </>
  );
}
