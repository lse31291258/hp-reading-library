// 내부 주소는 Next.js Link, 전화·외부 주소는 <a> (외부는 새 창)로 엽니다.
import Link from "next/link";
import type { ReactNode } from "react";

export default function SmartLink({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  if (href.startsWith("/")) return <Link href={href} className={className} aria-label={label}>{children}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} aria-label={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
