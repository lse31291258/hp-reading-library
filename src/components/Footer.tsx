import Link from "next/link";
import { footerInfo, footerLinks, siteName } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-night text-white/70">
      <nav aria-label="푸터 메뉴" className="border-b border-white/10">
        <ul className="container-site flex flex-wrap gap-x-6 gap-y-2 py-5 text-sm">
          {footerLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-gold">{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="container-site py-8 text-sm leading-7">
        <p className="font-display text-base text-gold">{siteName}</p>
        {footerInfo.lines.map((l) => <p key={l}>{l}</p>)}
        <p className="mt-3 text-white/40">{footerInfo.copyright}</p>
      </div>
    </footer>
  );
}
