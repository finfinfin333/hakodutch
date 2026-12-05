
export interface Event {
  id: string;
  date: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image?: string;
  instagramUrl?: string;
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
    instagramUrl: 'https://www.instagram.com/p/DfwYMqQpQW3/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    id: "briddz-2025",
    date: "2025-11-15",
    title: "BRIDDZ 2025",
    category: "DOUBLE DUTCH BATTLE",
    location: "北海道函館市",
    description: "函館エリアで開催したダブルダッチ1on1バトル。",
    status: "completed",
    featured: false,
    instagramUrl: 'https://www.instagram.com/p/DRHnsuQidz0/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    id: "freely-2026",
    date: "2026-06-27",
    title: "freely HAKODATE ROUND 2026",
    category: "DOUBLE DUTCH BATTLE",
    location: "北海道函館市",
    description: "U-15 No.1プレイヤーを決める大会「freely」が初めて函館で開催。",
    status: "completed",
    featured: false,
    instagramUrl: 'https://www.instagram.com/p/DaHY9n4mQNu/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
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
    instagramUrl: 'https://www.instagram.com/p/DMm2X6Lp2k3/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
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
    instagramUrl: 'https://www.instagram.com/p/DT7BCIJkbus/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    id: "jump-for-all-ws-2026",
    date: "2026-06-27",
    title: "JUMP FOR ALL WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "北海道ダブルダッチ界のパイオニア、「りゅうたろう」率いるなわとび・ダブルダッチスクール「JUMP FOR ALL」の講師陣によるワークショップ。",
    status: "completed",
    featured: false,
    instagramUrl: 'https://www.instagram.com/p/DaHY9n4mQNu/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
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
    instagramUrl: 'https://www.instagram.com/p/DbFw_PbGYE-/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    id: "tatsuya-ws-2026-09",
    date: "2026-09-23",
    title: "TATSUYA WS",
    category: "DOUBLE DUTCH WORKSHOP",
    location: "北海道函館市",
    description: "世界大会優勝4回の実績を持つ「TATSUYA」によるワークショップ。昨年に引き続き2年連続での開催。",
    status: "completed",
    featured: false,
    instagramUrl: 'https://www.instagram.com/p/DdoglzDmev9/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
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
    instagramUrl: 'https://www.instagram.com/p/DRMhbo4E65X/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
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
    instagramUrl: 'https://www.instagram.com/p/Dfw97gwmaRm/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
  },
];
