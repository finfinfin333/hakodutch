
export interface LessonClass {
  time: string;
  name: string;
  image?: string;
  description?: string;
  target?: string;
}

export interface LessonDay {
  day: string;
  dayJa: string;
  location: string;
  address: string;
  note?: string;
  classes: LessonClass[];
}

export const lessons: LessonDay[] = [
  {
    day: "TUESDAY",
    dayJa: "火曜日",
    location: "JOYFIT函館海岸町店",
    address: "〒040-0061 北海道函館市海岸町11-38",
    note: "小学生限定",
    classes: [
      {
        time: "16:10 - 17:10",
        name: "初級クラス",
        image: "/images/lessons/tuesday-beginner.jpg",
        description: "ダブルダッチの基礎から楽しくチャレンジ！",
        target: "小学生",
      },
      {
        time: "17:20 - 18:20",
        name: "クラス",
        image: "/images/lessons/tuesday-class-2.jpg",
        description: "楽しみながら技術を身につけよう！",
        target: "小学生",
      },
      {
        time: "18:30 - 19:30",
        name: "クラス",
        image: "/images/lessons/tuesday-class-3.jpg",
        description: "仲間と一緒にステップアップ！",
        target: "小学生",
      },
    ],
  },
  {
    day: "THURSDAY",
    dayJa: "木曜日",
    location: "キッズクラブえがお",
    address: "〒041-0806 北海道函館市美原3丁目42-8",
    classes: [
      {
        time: "16:00 - 16:40",
        name: "低学年クラス",
        image: "/images/lessons/thursday-lower.jpg",
        description: "遊びながらダブルダッチに挑戦！",
        target: "低学年",
      },
      {
        time: "16:45 - 17:45",
        name: "中学年クラス",
        image: "/images/lessons/thursday-middle.jpg",
        description: "基本の技や動きを身につけよう！",
        target: "中学年",
      },
      {
        time: "17:50 - 18:50",
        name: "高学年以上クラス",
        image: "/images/lessons/thursday-upper.jpg",
        description: "技術を磨いて、さらに高いレベルへ！",
        target: "高学年以上",
      },
    ],
  },
];
