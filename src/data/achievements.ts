
export interface Achievement {
  id: string;
  date: string;
  title: string;
  category: string;
  result: string;
  description: string;
  image?: string;
  featured: boolean;
}

export const achievements: Achievement[] = [
  {
    id: "2026-okinawa-u15",
    date: "2026-11-01",
    title: "FREELY FINAL",
    category: "U-15",
    result: "全国大会出場",
    description: "全国各地の予選を勝ち抜き、函館から全国の舞台へ挑戦。",
    featured: true,
  },
  {
  id: "2027-example",
  date: "2027-01-01",
  title: "大会名",
  category: "OPEN",
  result: "BEST4",
  description: "大会の紹介文。",
  featured: false,
  },
];
