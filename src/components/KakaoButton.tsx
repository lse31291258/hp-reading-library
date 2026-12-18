// 화면 오른쪽 아래에 떠 있는 카카오톡 상담 버튼. 채널 주소가 없으면 보이지 않습니다.
import { kakaoChatUrl } from "@/data/site";

export function KakaoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.6c-.1.4.3.7.6.5l4.2-2.8c.5.1 1 .1 1.5.1 5.5 0 10-3.6 10-8S17.5 3 12 3z" />
    </svg>
  );
}

export default function KakaoButton() {
  if (!kakaoChatUrl) return null;
  return (
    <a
      href={kakaoChatUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="카카오톡으로 상담하기"
      className="fixed bottom-24 right-10 z-40 hidden items-center gap-2 rounded-full bg-[#FEE500] px-4 py-3 text-sm font-bold text-[#191919] shadow-lg transition hover:scale-105 lg:flex"
    >
      <KakaoIcon />
      <span className="hidden sm:inline">카톡 상담</span>
    </a>
  );
}
