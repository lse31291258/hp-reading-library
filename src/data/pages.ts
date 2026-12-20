// 하위 페이지 데이터.

// 단계별 과정 (후기와 학습 기록에서 정리 — 학년 구분은 확인 필요)
export const stages = [
  {
    id: "phonics",
    name: "파닉스 · 첫 영어책",
    target: "유아 ~ 초등 저학년",
    color: "#2a6b3f",
    points: ["자체 개발 파닉스 교재로 소리와 글자 익히기", "사이트워드 · 학교 단어 매일 조금씩", "집중듣기로 원어민 발음에 익숙해지기", "얇은 리더스북부터 혼자 읽기 시작"],
  },
  {
    id: "reading",
    name: "영어 독서",
    target: "초등",
    color: "#c9a227",
    points: ["레벨과 취향에 맞춘 책 추천", "읽기 → 요약 Writing → Retelling", "AR 테스트로 이해도 확인", "매달 읽은 원서와 학습 상황 피드백"],
  },
  {
    id: "grammar",
    name: "독서 + 문법",
    target: "초등 5~6학년",
    color: "#2c4f8a",
    points: ["충분히 읽은 뒤 문법 특강 시작", "독서와 문법 수업 병행", "방학 특강", "좋아하는 분야의 원서로 넓히기"],
  },
  {
    id: "exam",
    name: "내신 · 수능",
    target: "중 · 고등",
    color: "#a4282f",
    points: ["긴 지문을 읽는 힘으로 내신 대비", "수능 영어 — 책보다 긴 지문은 없다", "독서로 다진 문해력과 어휘", "학교별 내신 대비"],
  },
];

// 2026 성과 (홍보물 내용, 이름은 가운데 글자를 가림)
export const headline2026 = {
  title: "2026 서울대학교 합격",
  school: "이사벨고",
  name: "김*림",
  quote: "8년 동안 해리포터만 다니고 서울대 갔어요!",
};
export const results2026 = [
  { school: "동인고", name: "조*호", result: "영어 전교 1등" },
  { school: "동래고", name: "송*진", result: "영어 1등급" },
  { school: "금정고", name: "정*찬", result: "영어 1등급" },
  { school: "성도고", name: "이*현", result: "영어 1등급" },
  { school: "사직고", name: "김*원", result: "영어 1등급" },
];

// 레벨 성장 사례 (학부모 후기에서)
export const growth = [
  { from: "0.9", to: "6", unit: "레벨", text: "초등 1학년 → 4학년, 하루 한 시간", reviewId: "1" },
  { from: "SR 3.2", to: "SR 6.8", unit: "", text: "초등 4학년 → 6학년, 숙제·테스트 없이", reviewId: "2" },
  { from: "AR 1.2", to: "AR 3~5", unit: "", text: "초등 1학년 2학기 → 3학년, 로알드 달 원서", reviewId: "7" },
  { from: "초4", to: "1등급", unit: "", text: "초등 4학년부터 고3까지, 영어 내신 1등급", reviewId: "3" },
];

export const news = [
  {
    id: "volunteer",
    date: "[날짜]",
    title: "산타원정대 봉사 활동",
    text: "한국영어읽기클리닉 선생님들이 산타원정대에 함께했습니다.",
    image: "/images/volunteer.jpg",
  },
  {
    id: "meeting",
    date: "[날짜]",
    title: "학부모 간담회",
    text: "도서관 시스템을 소개하고, 학부모님이 직접 영어 독서 경험을 나누는 간담회를 열었습니다.",
    image: "/images/library-3.jpg",
  },
  {
    id: "free-reading",
    date: "[날짜]",
    title: "아파트 무료 영어독서 공간",
    text: "아파트 안의 빈 공간을 무료 영어독서 공간으로 만들어 아이들의 독서를 돕고 있습니다.",
    image: "/images/books.jpg",
  },
];

// 메인 "책으로 가득한 공간" 사진 (첫 번째는 왼쪽에 크게)
export const libraryPhotos = [
  { src: "/images/hero/main-1.jpg", alt: "레벨별 원서가 가득한 원목 책장" },
  { src: "/images/hero/main-4.jpg", alt: "원서 책장과 개인 열람석" },
  { src: "/images/hero/main-5.jpg", alt: "유리문 너머로 보이는 열람실과 복도 책장" },
];

export const gallery = [
  { src: "/images/library-2.jpg", alt: "개인 열람석이 줄지어 있는 도서관 내부" },
  { src: "/images/library-3.jpg", alt: "레벨별로 정리된 원서 책장" },
  { src: "/images/library-1.jpg", alt: "책장과 열람석이 있는 복도" },
  { src: "/images/reading.jpg", alt: "헤드폰을 끼고 원서를 들으며 읽는 학생" },
  { src: "/images/books.jpg", alt: "레벨 1 리더스북과 워크북" },
];
