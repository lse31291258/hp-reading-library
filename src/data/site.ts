// 사이트 전체에서 쓰는 메뉴·푸터·퀵메뉴 데이터
// 글자를 바꾸려면 이 파일만 고치면 됩니다.

export type NavItem = { label: string; sub: string; href: string };

export const siteName = "Hogwarts English"; // TODO: 사이트 이름

export const mainNav: NavItem[] = [
  { label: "About", sub: "사이트 소개", href: "/about" },
  { label: "Guide", sub: "공부 방법", href: "/guide" },
  { label: "Courses", sub: "레벨별 코스", href: "/courses" },
  { label: "Map", sub: "장소로 배우는 영어", href: "/map" },
  { label: "Words", sub: "단어장", href: "/words" },
  { label: "Daily", sub: "오늘의 문장", href: "/daily" },
  { label: "Quiz", sub: "영어 퀴즈", href: "/quiz" },
  { label: "Sorting", sub: "기숙사 배정 테스트", href: "/sorting" },
];

export const quickMenu: NavItem[] = [
  { label: "Words", sub: "단어장", href: "/words" },
  { label: "Quiz", sub: "퀴즈", href: "/quiz" },
  { label: "Daily", sub: "오늘의 문장", href: "/daily" },
  { label: "Sorting", sub: "배정 테스트", href: "/sorting" },
];

export const footerLinks: NavItem[] = [
  { label: "About", sub: "", href: "/about" },
  { label: "Guide", sub: "", href: "/guide" },
  { label: "Courses", sub: "", href: "/courses" },
  { label: "Words", sub: "", href: "/words" },
  { label: "Quiz", sub: "", href: "/quiz" },
];

export const footerInfo = {
  // TODO: 운영자 정보
  lines: ["[운영자 / 연락처 자리]", "[저작권·출처 안내 자리]"],
  copyright: `© ${new Date().getFullYear()} ${siteName}`,
};
