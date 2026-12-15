import iconRetro from "../assets/icon_128.png";
import iconRoutineDiary from "../assets/routine_diary_icon.png";

export const portfolioItems = [
  {
    id: 1,
    title: "레트로 숫자 야구",
    description:
      "온라인으로 즐기는 레트로 스타일 숫자 야구 게임입니다. 다양한 사람들과 경쟁하고 랭킹을 올려보세요.",
    tags: ["Game", "Pixel Art", "Casual", "보드게임"],
    status: "Released",
    icon: iconRetro,
    links: [{ label: "Web", url: "https://www.retrobaseballgame.com/" }],
  },
  {
    id: 3,
    title: "이루다 - 이루는 루틴 다이어리",
    description:
      "매일의 루틴을 기록하고 관리하는 다이어리 앱입니다. 작은 습관을 차곡차곡 쌓아 나만의 하루를 만들어 보세요. iOS와 Android로 출시 예정입니다.",
    tags: ["App", "Routine", "Diary", "iOS", "Android"],
    status: "In Development",
    icon: iconRoutineDiary,
    links: [],
  },
  {
    id: 2,
    title: "Jazz Flow (가제)",
    description: "Coming soon...",
    tags: ["App", "Productivity", "Music"],
    status: "In Development",
    icon: "🎷",
    links: [],
  },
];

export const companyInfo = {
  name: "STUDIO DOTE",
  tagline: "Navigating the Ocean of Inspiration",
  description:
    "STUDIO DOTE is a solo indie game and app development studio dedicated to turning imagination into reality.",
  email: "esso120194@gmail.com",
  socials: [{ label: "GitHub", url: "https://github.com/estotheso" }],
};
