// 사이트 전체에서 쓰는 이름·메뉴·연락처. 글자를 바꾸려면 이 파일만 고치면 됩니다.

export type NavItem = { label: string; sub: string; href: string };

export const siteName = "해리포터 읽는 영어도서관";
export const siteNameEn = "Harry Potter Reading English Library";
export const copyrightYear = 2026;
export const slogan = "영어는 많이 읽는 사람이 이기는 게임";

export const contact = {
  // TODO 확인: 광고물에는 "T.501-2128"로 되어 있어 부산 지역번호 051을 붙였습니다.
  phone: "051-501-2128",
  address: "[주소를 알려주세요]",
  hours: "[운영 시간을 알려주세요]",
};

// 블로그 · 카카오톡 채널 주소. 비워 두면 해당 버튼이 사이트에 보이지 않습니다.
export const links = {
  // 네이버 블로그 주소 (예: "https://blog.naver.com/아이디")
  blog: "https://blog.naver.com/readmore_",
  // 영어문해력 진단 시스템 주소 (비어 있으면 버튼이 "준비 중"으로 보임)
  diagnosis: "https://osori.org/",
  // 카카오톡 채널 주소 (예: "https://pf.kakao.com/_AbCdE"). 채팅 주소는 자동으로 만들어집니다.
  kakaoChannel: "",
};
export const kakaoChatUrl = links.kakaoChannel ? `${links.kakaoChannel.replace(/\/+$/, "")}/chat` : "";

export const mainNav: NavItem[] = [
  { label: "소개", sub: "About", href: "/about" },
  { label: "프로그램", sub: "Program", href: "/program" },
  { label: "성과", sub: "Results", href: "/results" },
  { label: "학부모 후기", sub: "Reviews", href: "/reviews" },
  { label: "소식", sub: "News", href: "/news" },
  { label: "상담 안내", sub: "Contact", href: "/contact" },
];

// 주소가 있는 항목만 보여 줍니다. 모바일 하단 바는 앞에서 4개만 씁니다.
export const quickMenu: NavItem[] = [
  kakaoChatUrl && { label: "카톡 상담", sub: "카카오톡", href: kakaoChatUrl },
  { label: "전화 상담", sub: "전화하기", href: `tel:${contact.phone}` },
  links.blog && { label: "블로그", sub: "네이버", href: links.blog },
  { label: "후기", sub: "학부모 후기", href: "/reviews" },
  { label: "성과", sub: "2026 결과", href: "/results" },
  { label: "오시는 길", sub: "위치", href: "/contact" },
].filter(Boolean) as NavItem[];

export const footerLinks: NavItem[] = mainNav;

export const relatedOrgs = [
  // TODO 확인: 자료(후기, 명함)에서 찾은 관련 기관입니다. 넣을지, 어떻게 적을지 알려주세요.
  "리더모아",
  "한국영어읽기클리닉 (ERCK)",
];
