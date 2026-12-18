import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site py-32 text-center">
      <p className="font-display text-6xl font-bold text-gold">404</p>
      <p className="mt-4">페이지를 찾을 수 없어요.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-night px-6 py-3 text-gold">홈으로</Link>
    </section>
  );
}
