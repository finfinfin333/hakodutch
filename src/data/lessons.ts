import { readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * レッスン写真の自動取得
 * 対応形式：jpg / jpeg / png / webp / gif / avif
 *
 * 写真の保存場所：
 * public/images/lessons/tuesday/
 * public/images/lessons/thursday/
 */

const getLessonImages = (day: string): string[] => {
  const folder = fileURLToPath(
    new URL(`../../public/images/lessons/${day}/`, import.meta.url)
  );

  if (!existsSync(folder)) {
    return [];
  }

  return readdirSync(folder, { encoding: "utf8" })
    .filter((file: string) => /\.(jpe?g|png|webp|gif|avif)$/i.test(file))
    .sort((a: string, b: string) => a.localeCompare(b))
    .map((file: string) => `/images/lessons/${day}/${file}`);
};

// 火曜日・木曜日の写真を取得
const tuesdayImages = getLessonImages("tuesday");
const thursdayImages = getLessonImages("thursday");


// レッスン情報の型
export interface LessonClass {
  time: string;
  name: string;
  target?: string;
}

export interface LessonDay {
  day: string;
  dayJa: string;
  location: string;
  address: string;
  note?: string;
  images: string[];
  classes: LessonClass[];
}


// レッスン情報
export const lessons: LessonDay[] = [
  {
    day: "TUESDAY",
    dayJa: "火曜日",
    location: "JOYFIT函館海岸町店",
    address: "〒040-0061 北海道函館市海岸町11-38",
    note: "小学生限定",

    // tuesdayフォルダの写真をすべて取得
    images: tuesdayImages,

    classes: [
      {
        time: "16:10 - 17:10",
        name: "初級クラス",
        target: "小学生",
      },
      {
        time: "17:20 - 18:20",
        name: "中級クラス",
        target: "小学生",
      },
      {
        time: "18:30 - 19:30",
        name: "上級クラス",
        target: "小学生",
      },
    ],
  },

  {
    day: "THURSDAY",
    dayJa: "木曜日",
    location: "キッズクラブえがお",
    address: "〒041-0806 北海道函館市美原3丁目42-8",

    // thursdayフォルダの写真をすべて取得
    images: thursdayImages,

    classes: [
      {
        time: "16:00 - 16:40",
        name: "低学年クラス",
        target: "低学年",
      },
      {
        time: "16:45 - 17:45",
        name: "中学年クラス",
        target: "中学年",
      },
      {
        time: "17:50 - 18:50",
        name: "高学年以上クラス",
        target: "高学年以上",
      },
    ],
  },
];
