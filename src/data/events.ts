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
    {
    id: "briddz-2025",
    date: "2025-11-15",
    title: "BRIDDZ 2025",
    category: "DOUBLE DUTCH BATTLE",
    location: "北海道函館市",
    description: "函館エリアで開催したダブルダッチ1on1バトル。",
    status: "completed",
    featured: true,
  },
      {
    id: "freely-2026",
    date: "2026-06-27",
    title: "freely HAKODATE ROUND 2026",
    category: "DOUBLE DUTCH BATTLE",
    location: "北海道函館市",
    description: "U-15 No.1プレイヤーを決める大会「freely」が初めて函館で開催。",
    status: "completed",
    featured: true,
  },
  {
    id: "usu-zero-ws-2025",
    date: "2025-07-27",
    title: "USU zero WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "freely2025 HOKKAIDO ROUNDを完全制覇した「USU zero」によるHakoDutch初となるワークショップ。",
    status: "completed",
    featured: false,
  },
  {
    id: "chega-ws-2026",
    date: "2026-01-25",
    title: "CHEGA WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "HARIBOW CREW初期メンバーとして世界各国で活躍するプロパフォーマー「CHEGA」によるワークショップ。DOUBLE DUTCH ONE'S BEST4、大学生ソロバトル日本一などNORTH地区を代表するプレイヤー。",
    status: "completed",
    featured: false,
  },
  {
    id: "jump-for-all-ws-2026",
    date: "2026-06-27",
    title: "JUMP FOR ALL WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "北海道ダブルダッチ界のパイオニア、「りゅうたろう」率いる。なわとび・ダブルダッチスクール「JUMP FOR ALL」の講師陣によるワークショップ。",
    status: "completed",
    featured: false,
  },
  {
    id: "junya-ws-2026",
    date: "2026-07-21",
    title: "JUNYA WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "プロダブルダッチチームHARIBOW所属の「JUNYA」によるワークショップ。Britain's Got Talentで日本人初のオーディエンス・ゴールデンブザーを獲得した、2025年の世界チャンピオン。",
    status: "completed",
    featured: false,
  },
  {
    id: "tatsuya-ws-2025-09",
    date: "2026-09-23",
    title: "TATSUYA WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "世界大会優勝4回の実績を持つ「TATSUYA」によるワークショップ。昨年に引き続き2年連続での開催。",
    status: "completed",
    featured: false,
  },
  {
    id: "tatsuya-ws-2025-11",
    date: "2025-11-15",
    title: "TATSUYA WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "世界大会優勝4回の実績を持つ「TATSUYA」によるワークショップ。世界チャンピオン初の来訪。",
    status: "completed",
    featured: false,
  },
  {
    id: "erina-ws-2026",
    date: "2026-11-15",
    title: "映梨那 WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "チーム・個人の両方で世界チャンピオンの実績を持つ「映梨那」によるワークショップ。HIPHOPをベースにJAZZやSOULを融合したダンスを持ち味とし、ダンサー・俳優・振付師・アーティストとして幅広く活躍。",
    status: "completed",
    featured: false,
  },
];