// 메인 페이지 데이터. TODO 표시된 글자와 이미지를 자료로 바꿔 주세요.
// 이미지는 public/images 폴더에 넣고 "/images/파일이름.jpg" 형태로 적습니다.

export type Banner = { title: string; text: string; image?: string; href?: string };
export const banners: Banner[] = [
  { title: "[배너 제목 1]", text: "[배너 설명 1]", href: "/courses" },
  { title: "[배너 제목 2]", text: "[배너 설명 2]", href: "/words" },
  { title: "[배너 제목 3]", text: "[배너 설명 3]", href: "/quiz" },
];

export const intro = {
  title: "[소개 제목]",
  text: "[소개 글 — 이 사이트에서 무엇을 배우는지]",
  videoId: "", // 유튜브 영상 ID (비워 두면 영상 자리만 보임)
};

export const goals = [
  { title: "[목표 1] Reading", text: "[설명]", color: "#c9a227" },
  { title: "[목표 2] Listening", text: "[설명]", color: "#a4282f" },
  { title: "[목표 3] Speaking", text: "[설명]", color: "#2a6b3f" },
  { title: "[목표 4] Writing", text: "[설명]", color: "#2c4f8a" },
];

// 과정 섹션 4개 (메인의 탭 바와 섹션). 기숙사/레벨 등 원하는 기준으로 바꿔 쓰세요.
export type Track = {
  id: string;
  name: string;
  color: string;
  headline: string;
  talks: string[]; // 말풍선 3개
  features: { title: string; text: string }[]; // 특징 슬라이더
  schedule: { time: string; title: string }[]; // 하루 일과 카드
};

const sampleSchedule = [
  { time: "08:00", title: "[일과 1]" },
  { time: "09:00", title: "[일과 2]" },
  { time: "11:00", title: "[일과 3]" },
  { time: "13:00", title: "[일과 4]" },
  { time: "15:00", title: "[일과 5]" },
  { time: "17:00", title: "[일과 6]" },
  { time: "19:00", title: "[일과 7]" },
  { time: "21:00", title: "[일과 8]" },
];

const make = (id: string, name: string, color: string): Track => ({
  id,
  name,
  color,
  headline: `[${name} 소개 문구]`,
  talks: ["[영어 대화 1]", "[영어 대화 2]", "[영어 대화 3]"],
  features: [1, 2, 3, 4].map((n) => ({ title: `[특징 ${n}]`, text: "[설명]" })),
  schedule: sampleSchedule,
});

export const tracks: Track[] = [
  make("track1", "Track 1", "#a4282f"),
  make("track2", "Track 2", "#2a6b3f"),
  make("track3", "Track 3", "#2c4f8a"),
  make("track4", "Track 4", "#c9a227"),
];

export const news = [
  { title: "[소식 1]", date: "2026-01-01", href: "/daily" },
  { title: "[소식 2]", date: "2026-01-01", href: "/daily" },
  { title: "[소식 3]", date: "2026-01-01", href: "/daily" },
];
