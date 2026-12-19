// 메인 페이지 데이터. 출처: 「행복한 영어 책 읽기」 PDF, 학부모 후기, 2026 성과 홍보물.

export type Banner = { eyebrow: string; title: string; text: string; image?: string; href?: string; cta?: string };
export const banners: Banner[] = [
  {
    eyebrow: "30년 영어책 읽기 지도 전문",
    title: "오직 한 아이를 위한\n영어책 읽기",
    text: "아이 한 명 한 명의 수준과 속도에 맞춰, 영어책이 국어처럼 편해질 때까지 함께 읽습니다.",
    image: "/images/library-3.jpg",
    href: "/about#teachers",
    cta: "원장님 · 선생님 소개",
  },
  {
    eyebrow: "HAPPY ENGLISH READING",
    title: "영어는 많이 읽는 사람이\n이기는 게임",
    text: "숙제 지옥도, 레벨테스트도 없이 — 매일 한 시간, 원서를 한글책처럼 편안하게 읽습니다.",
    image: "/images/library-2.jpg",
    href: "/about",
    cta: "교육 철학 보기",
  },
  {
    eyebrow: "2026 RESULTS",
    title: "8년 동안 해리포터만 다니고\n서울대 갔어요!",
    text: "2026 서울대학교 합격, 그리고 영어 전교 1등 · 1등급 소식을 전합니다.",
    image: "/images/library-1.jpg",
    href: "/results",
    cta: "성과 보기",
  },
  {
    eyebrow: "REVIEWS",
    title: "\"영어책도 재밌고,\n해리포터 학원도 재밌어\"",
    text: "아이들이 직접 하는 말, 학부모님이 직접 쓴 후기를 읽어 보세요.",
    image: "/images/reading.jpg",
    href: "/reviews",
    cta: "후기 읽기",
  },
];

// 원장님의 교육 방향 (PDF)
export const philosophy = [
  { no: "01", title: "모든 교육의 기본은 독서", text: "한글 독서가 바탕이 되어야 영어 독서도 깊어집니다." },
  { no: "02", title: "원서를 한글책처럼", text: "영어 원서를 부담 없이, 편안하게 읽는 아이로 키웁니다." },
  { no: "03", title: "영화를 자막 없이", text: "많이 듣고 많이 읽으면 귀와 눈이 함께 열립니다." },
  { no: "04", title: "문법·입시는 초5~6부터", text: "읽기의 바다에 충분히 빠진 뒤 문법과 입시를 더해도 늦지 않습니다." },
];

// 아이가 직접 말한 영어독서의 장점 (PDF)
export const benefits = [
  { title: "문법이 쉬워져요", text: "책을 많이 읽어서 문법이 쉽게 학습되었어요.", color: "#c9a227" },
  { title: "단어를 외우지 않아도", text: "단어나 숙어를 힘들게 외우지 않아도 문맥으로 이해가 돼요.", color: "#a4282f" },
  { title: "긴 지문도 저절로", text: "모의고사나 긴 글을 읽을 때 읽으면서 저절로 해석이 돼요.", color: "#2a6b3f" },
  { title: "Listening", text: "CD를 계속 들어서 원어민의 발음과 속도에 익숙해졌어요.", color: "#2c4f8a" },
  { title: "Speaking", text: "책 속 대화로 영어권에서 실제로 쓰는 표현을 알게 됐어요.", color: "#7a4a9a" },
  { title: "Writing", text: "지문을 통해 Writing도 자연스럽게 익혀요.", color: "#b5651d" },
];

// 하루 한 시간 독서 프로세스 (후기·학습 기록에서 정리)
export const dailyProcess = [
  { time: "STEP 1", title: "레벨에 맞는 책 추천" },
  { time: "STEP 2", title: "집중듣기 (음원 + 눈으로 따라가기)" },
  { time: "STEP 3", title: "쉐도우 리딩 · 소리 내어 읽기" },
  { time: "STEP 4", title: "책 읽기 (음원 없이 혼자)" },
  { time: "STEP 5", title: "Writing · 책 내용 요약" },
  { time: "STEP 6", title: "Retelling · 북토킹" },
  { time: "STEP 7", title: "AR 테스트" },
  { time: "STEP 8", title: "흘려듣기 · 영화 보기" },
];

export const promises = ["숙제 지옥 없음", "레벨테스트 부담 없음", "영어공부 + 독서 습관 + 문해력", "문법 · 방학특강 병행", "수능 — 책보다 긴 지문은 없다"];

// 첫 화면(사진 띠) — 기존 배너 4장의 문구와 링크를 그대로 옮겨 씀
export const hero = {
  eyebrow: banners[0].eyebrow,
  title: banners[0].title,
  text: banners[0].text,
  // 아래 소개 글 — 「영어가 국어로 바뀌는 시간」 섹션의 글을 옮겨 씀 (그 섹션은 메인에서 뺌)
  bottomTitle: "영어가 국어로 바뀌는 시간",
  bottomText: "6세부터 9세까지, 540일! 하루 30분씩 책 읽기",
  bottomHighlight: "540일!",
  bottomNote: "매일 조금씩 읽은 영어책이 쌓이면, 영어는 공부가 아니라 국어처럼 편한 말이 됩니다.",
  links: banners.filter((b) => b.href && b.cta).map((b) => ({ label: b.cta!, href: b.href! })),
  photos: [
    { src: "/images/quiz/quiz-1.jpg", alt: "퀴즈를 통과한 학생" },
    { src: "/images/library-2.jpg", alt: "개인 열람석이 줄지어 있는 도서관 내부" },
    { src: "/images/quiz/quiz-2.jpg", alt: "퀴즈를 통과한 학생", top: true },
    { src: "/images/quiz/quiz-3.jpg", alt: "퀴즈를 통과한 학생" },
    { src: "/images/reading.jpg", alt: "헤드폰을 끼고 원서를 들으며 읽는 학생" },
    { src: "/images/quiz/quiz-4.jpg", alt: "퀴즈를 통과한 학생", top: true },
    { src: "/images/quiz/quiz-5.jpg", alt: "퀴즈를 통과한 학생" },
    { src: "/images/library-3.jpg", alt: "레벨별로 정리된 원서 책장" },
    { src: "/images/quiz/quiz-6.jpg", alt: "퀴즈를 통과한 학생", top: true },
    { src: "/images/quiz/quiz-7.jpg", alt: "퀴즈를 통과한 학생" },
    { src: "/images/books.jpg", alt: "영어 원서" },
    { src: "/images/quiz/quiz-8.jpg", alt: "퀴즈를 통과한 학생" },
    { src: "/images/quiz/quiz-9.jpg", alt: "퀴즈를 통과한 학생" },
    { src: "/images/library-1.jpg", alt: "책장과 열람석이 있는 복도" },
    { src: "/images/quiz/quiz-10.jpg", alt: "퀴즈를 통과한 학생" },
  ],
};
