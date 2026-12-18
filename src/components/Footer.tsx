import Link from "next/link";
import { contact, copyrightYear, footerLinks, kakaoChatUrl, links, relatedOrgs, siteName, siteNameEn, slogan } from "@/data/site";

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
      <div className="container-site grid gap-8 py-10 text-sm leading-7 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-base font-bold text-gold">{siteName}</p>
          <p className="font-display text-xs text-white/40">{siteNameEn}</p>
          <p className="mt-3">{slogan}</p>
          <p className="mt-3">
            상담 전화 <a href={`tel:${contact.phone}`} className="font-bold text-white hover:text-gold">{contact.phone}</a>
          </p>
          <p>주소 {contact.address}</p>
          <p>운영 시간 {contact.hours}</p>
          {(kakaoChatUrl || links.blog) && (
            <p className="mt-3 flex gap-3">
              {kakaoChatUrl && <a href={kakaoChatUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#FEE500] px-3 py-1 text-xs font-bold text-[#191919]">카카오톡 상담</a>}
              {links.blog && <a href={links.blog} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#03C75A] px-3 py-1 text-xs font-bold text-white">네이버 블로그</a>}
            </p>
          )}
        </div>
        <div>
          <p className="font-bold text-white/90">함께하는 곳</p>
          <ul>{relatedOrgs.map((o) => <li key={o}>{o}</li>)}</ul>
        </div>
      </div>
      <p className="container-site pb-8 text-xs text-white/40">© {copyrightYear} {siteName}</p>
    </footer>
  );
}
