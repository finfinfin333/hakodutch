
export interface Event {
  id: string;
  date: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image?: string;
  status: "upcoming" | "completed";
  featured: boolean;
}

export const events: Event[] = [
  {
    id: "briddz-2026",
    date: "2026-11-14",
    title: "BRIDDZ 2026",
    category: "DOUBLE DUTCH BATTLE",
    location: "北海道北斗市",
    description: "函館エリアで開催したダブルダッチ1on1バトル。",
    status: "completed",
    featured: true,
  },
];
