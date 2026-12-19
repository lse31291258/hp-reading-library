// 원장님 · 선생님 소개. 대괄호 [ ] 부분을 실제 내용으로 바꿔 주세요.
// 사진은 public/images 폴더에 넣고 photo에 경로를 적습니다. 사진이 없으면 photo를 빈 문자열로 두세요.

export type Person = {
  role: string;
  name: string;
  photo: string;
  message: string;
  career: string[];
  tags?: string[];
};

export const directorBadge = "30년 영어책 읽기 지도 전문";

export const director: Person = {
  role: "원장",
  name: "고영하",
  photo: "/images/director-ko.jpg",
  message:
    "모든 교육의 바탕은 독서입니다. 아이가 스스로 책을 펼치는 즐거움을 알게 되면, 영어는 공부가 아니라 매일 쓰는 언어가 됩니다. 한 아이 한 아이의 속도에 맞춰 오래 함께 읽겠습니다.",
  career: ["30년 영어책 읽기 지도 전문", "[학력을 알려주세요]", "[자격 · 연구 활동을 알려주세요]"],
  tags: ["영어 독서 지도", "학부모 상담", "입시 영어"],
};

export const teachers: Person[] = [
  {
    role: "영어독서 전문 지도",
    name: "성미리",
    photo: "/images/teacher-sung-2.jpg",
    message: "[아이들에게 전하는 한마디를 알려주세요]",
    career: ["영어독서 지도", "[경력]"],
  },
  {
    role: "담임 선생님",
    name: "[선생님 성함]",
    photo: "",
    message: "[아이들에게 전하는 한마디를 알려주세요]",
    career: ["[담당 반 · 과목]", "[경력]"],
  },
  {
    role: "문법 · 수능 · 내신 전문",
    name: "서유진",
    photo: "/images/teacher-seo-2.jpg",
    message: "[아이들에게 전하는 한마디를 알려주세요]",
    career: ["문법 · 수능 · 내신 지도", "[경력]"],
  },
];
