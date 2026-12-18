// 프로그램 페이지: 학습 방식 13단계 · 학원 자체 제작 교재. 설명은 원장님 말투로 고쳐 주세요.

export const learningSteps = [
  { no: 1, en: "SR Test", ko: "읽기 레벨 진단", text: "미국 표준 읽기 레벨 진단으로 지금 수준을 정확히 확인합니다.", group: "plan" },
  { no: 2, en: "Making a Plan", ko: "개인 독서 계획", text: "진단 결과에 맞춰 아이마다 읽을 책과 속도를 정합니다.", group: "plan" },
  { no: 3, en: "Listening", ko: "음원 듣기", text: "원어민 음원으로 책을 먼저 들으며 소리에 익숙해집니다.", group: "input" },
  { no: 4, en: "Shadow Reading", ko: "따라 읽기", text: "음원을 따라 소리 내어 읽으며 발음과 리듬을 익힙니다.", group: "input" },
  { no: 5, en: "Writing", ko: "쓰기", text: "읽은 내용을 영어 문장으로 정리합니다.", group: "input" },
  { no: 6, en: "Vocabulary", ko: "어휘", text: "책 속 핵심 단어를 문맥과 함께 익힙니다.", group: "input" },
  { no: 7, en: "Dictation", ko: "받아쓰기", text: "듣고 받아 쓰며 소리와 철자를 연결합니다.", group: "input" },
  { no: 8, en: "Fast Reading", ko: "속독", text: "읽은 책을 다시 빠르게 읽으며 유창성을 기릅니다.", group: "output" },
  { no: 9, en: "Book Talking", ko: "북 토킹", text: "선생님과 책 내용을 영어로 이야기합니다.", group: "output" },
  { no: 10, en: "AR Quiz", ko: "AR 퀴즈", text: "읽은 책의 이해도를 퀴즈로 확인합니다.", group: "output" },
  { no: 11, en: "Book Bank", ko: "독서 기록", text: "읽은 책을 차곡차곡 기록해 성장을 눈으로 봅니다.", group: "output" },
  { no: 12, en: "Articles", ko: "기사 읽기", text: "영어 기사와 지문으로 읽기의 폭을 넓힙니다.", group: "output" },
  { no: 13, en: "Points", ko: "포인트", text: "꾸준히 읽은 만큼 포인트로 칭찬하고 동기를 줍니다.", group: "output" },
] as const;

export const stepGroups = {
  plan: { label: "진단 · 계획", color: "#7a6a2a", bg: "bg-[#fdf6d8]" },
  input: { label: "듣고 · 읽고 · 쓰기", color: "#2f6f9f", bg: "bg-[#e3f1fb]" },
  output: { label: "확인 · 넓히기 · 칭찬", color: "#b2475a", bg: "bg-[#fbe6ea]" },
} as const;

export const textbooks = [
  {
    title: "열려라 파닉스 1",
    image: "/images/book-phonics-1.jpg",
    width: 677,
    height: 778,
    desc: "알파벳 소리부터 차근차근. 귀여운 캐릭터 친구들과 함께 소리로 영어책 읽기를 시작합니다.",
  },
  {
    title: "한 달 완성 열려라 파닉스",
    image: "/images/book-phonics-month.jpg",
    width: 579,
    height: 830,
    desc: "한 달 동안 파닉스 규칙을 집중해서 익히고, 바로 첫 영어책 읽기로 이어집니다.",
  },
];

export const textbookPoints = ["소리로 시작하는 영어책 읽기", "미국 표준 읽기 레벨 진단", "한국형 진단 “오소리(Ohsori)” 적용", "학원에서 직접 만든 교재"];
