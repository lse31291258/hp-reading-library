// 하위 페이지 데이터. TODO 글자를 자료로 바꿔 주세요.

export const aboutSections = {
  boxes: ["[핵심 1]", "[핵심 2]", "[핵심 3]"],
  skills: ["Reading", "Listening", "Speaking", "Writing"],
  self: ["[자기주도 1]", "[자기주도 2]", "[자기주도 3]"],
  programs: [1, 2, 3, 4].map((n) => ({ title: `[프로그램 ${n}]`, text: "[설명]" })),
  manage: ["[관리 1]", "[관리 2]", "[관리 3]", "[관리 4]"],
  experience: ["[체험 1]", "[체험 2]", "[체험 3]", "[체험 4]"],
};

export const guideSteps = [
  { title: "Step 1. [단계 제목]", points: ["[설명]", "[설명]"] },
  { title: "Step 2. [단계 제목]", points: ["[설명]", "[설명]"] },
  { title: "Step 3. [단계 제목]", points: ["[설명]", "[설명]"] },
];

export const courses = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  id: String(n),
  level: `Year ${n}`,
  title: `[${n}단계 코스 제목]`,
  text: "[코스 설명]",
  goals: ["[목표]", "[목표]", "[목표]"],
}));

export type Place = { id: string; name: string; area: string; phrases: string[]; x: number; y: number };
// x, y: 지도 이미지 위 위치(%)
export const places: Place[] = [
  { id: "p1", name: "[장소 1]", area: "Area A", phrases: ["[표현]", "[표현]"], x: 30, y: 35 },
  { id: "p2", name: "[장소 2]", area: "Area A", phrases: ["[표현]", "[표현]"], x: 55, y: 25 },
  { id: "p3", name: "[장소 3]", area: "Area B", phrases: ["[표현]", "[표현]"], x: 70, y: 60 },
  { id: "p4", name: "[장소 4]", area: "Area B", phrases: ["[표현]", "[표현]"], x: 40, y: 70 },
  { id: "p5", name: "[장소 5]", area: "Area C", phrases: ["[표현]", "[표현]"], x: 20, y: 55 },
];

export type Word = { id: string; word: string; meaning: string; example: string; level: string };
export const words: Word[] = Array.from({ length: 23 }, (_, i) => ({
  id: String(i + 1),
  word: `[word ${i + 1}]`,
  meaning: "[뜻]",
  example: "[예문]",
  level: `Year ${(i % 7) + 1}`,
}));

export const dailySentences = Array.from({ length: 9 }, (_, i) => ({
  id: String(i + 1),
  sentence: `[오늘의 문장 ${i + 1}]`,
  meaning: "[해석]",
  date: "2026-01-01",
}));

export const quizSteps = ["[퀴즈 방법 1]", "[퀴즈 방법 2]", "[퀴즈 방법 3]", "[퀴즈 방법 4]"];
export const quizItems = Array.from({ length: 6 }, (_, i) => ({
  q: `[문제 ${i + 1}]`,
  a: "[정답과 해설]",
}));

// 배정 테스트: 질문마다 보기 4개, 보기 순서 = 결과 4개 순서
export const sortingQuestions = [1, 2, 3, 4].map((n) => ({
  q: `[질문 ${n}]`,
  options: ["[보기 A]", "[보기 B]", "[보기 C]", "[보기 D]"],
}));
export const sortingResults = [
  { name: "[결과 A]", text: "[설명]", color: "#a4282f" },
  { name: "[결과 B]", text: "[설명]", color: "#2a6b3f" },
  { name: "[결과 C]", text: "[설명]", color: "#2c4f8a" },
  { name: "[결과 D]", text: "[설명]", color: "#c9a227" },
];
