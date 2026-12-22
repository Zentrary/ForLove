export type SceneStyle = "normal" | "title" | "whisper";

export interface SceneConfig {
  lines: string[];
  bars: number;
  style?: SceneStyle;
  caption?: string;
  glow?: [string, string];
  image?: string;
}

export const CONFIG = {
  to: "ที่รัก",
  from: "คนที่รักเธอ",

  youtubeId: "KtlgYxa6BMU",
  songTitle: "Lord Huron — The Night We Met",

  duration: 208,

  bpm: 87,
  beatsPerBar: 3,

  beatOffset: 0,

  startBar: 2,

  boxCaption: "มีของขวัญชิ้นหนึ่ง ส่งมาถึง {to}",
  boxHint: "แตะที่กล่องเพื่อเปิด",
  boxTip: "🎧 เปิดเสียงและสวมหูฟังไว้นะ",
  replayText: "ดูอีกครั้ง",
};

const DEEP_BLUE: [string, string] = ["#1b2a5c", "#0b1230"];
const INDIGO: [string, string] = ["#2b1b5c", "#120a30"];
const WINE: [string, string] = ["#5c1b2e", "#2a0a14"];
const TEAL: [string, string] = ["#13404a", "#071a20"];
const SLATE: [string, string] = ["#2a2f3d", "#0c0e14"];
const AMBER: [string, string] = ["#6b4a1c", "#2a1a08"];

export const SCENES: SceneConfig[] = [
  {
    caption: "ถึง",
    lines: ["{to}"],
    bars: 3,
    style: "title",
    glow: DEEP_BLUE,
  },
  {
    lines: ["วันนี้วันที่ 26", "วันเกิดของเธอ"],
    bars: 4,
    glow: INDIGO,
  },
  {
    lines: ["สุขสันต์วันเกิดนะ"],
    bars: 4,
    style: "title",
    glow: AMBER,
  },
  {
    lines: ["ทั้งที่เราเพิ่งทะเลาะกัน", "แต่ฉันก็ยังคิดถึงเธอทุกวัน"],
    bars: 4,
    glow: SLATE,
  },
  {
    lines: ["เลยอยากใช้เวลาสั้น ๆ นี้", "พูดสิ่งที่ตอนนั้นฉันพูดไม่ออก"],
    bars: 4,
    glow: DEEP_BLUE,
  },
  {
    lines: ["ฉันขอโทษ"],
    bars: 3,
    style: "title",
    glow: WINE,
  },
  {
    lines: ["ขอโทษที่ทำให้เธอเสียใจ"],
    bars: 3,
    glow: WINE,
  },
  {
    lines: ["ขอโทษที่ฟังเธอน้อยไป", "ทั้งที่เธอพยายามบอกฉันมาตลอด"],
    bars: 4,
    glow: INDIGO,
  },
  {
    lines: ["ขอโทษที่ปล่อยให้ความโกรธ", "ดังกว่าความรักที่เรามี"],
    bars: 4,
    glow: SLATE,
  },
  {
    caption: "ฉันยังจำได้",
    lines: ["วันแรกที่เราได้เจอกัน"],
    bars: 4,
    glow: TEAL,
  },
  {
    lines: ["รอยยิ้มของเธอ", "ยังเป็นสิ่งแรกที่ฉันนึกถึงทุกเช้า"],
    bars: 3,
    glow: TEAL,
  },
  {
    lines: ["และเป็นสิ่งสุดท้าย", "ก่อนฉันหลับตาทุกคืน"],
    bars: 3,
    glow: DEEP_BLUE,
  },
  {
    lines: ["เรื่องดี ๆ ทั้งหมดที่เธอเคยมอบให้", "ฉันไม่เคยลืมเลยสักอย่าง"],
    bars: 4,
    glow: AMBER,
  },
  {
    lines: ["ฉันไม่ได้อยากชนะ", "ฉันแค่อยากมีเธออยู่ข้าง ๆ"],
    bars: 4,
    glow: INDIGO,
  },
  {
    lines: ["ถ้าย้อนเวลากลับไปได้", "ฉันจะเลือกกอดเธอ แทนที่จะเถียง"],
    bars: 4,
    glow: WINE,
  },
  {
    lines: ["ฉันรู้ว่าคำขอโทษ", "ลบทุกอย่างไม่ได้"],
    bars: 3,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["แต่ฉันจะพยายามทุกวัน", "ให้เธอกลับมาเชื่อใจฉันอีกครั้ง"],
    bars: 4,
    glow: DEEP_BLUE,
  },
  {
    lines: ["ไม่ต้องตอบตอนนี้ก็ได้นะ"],
    bars: 3,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["แค่ขอให้วันเกิดปีนี้", "เป็นวันที่เธอมีความสุขที่สุด"],
    bars: 4,
    glow: AMBER,
  },
  {
    lines: ["ขอให้สุขภาพแข็งแรง", "ได้หัวเราะเยอะ ๆ ทุกวัน"],
    bars: 4,
    glow: TEAL,
  },
  {
    lines: ["และขอให้ทุกความฝันของเธอ", "เป็นจริง"],
    bars: 3,
    glow: INDIGO,
  },
  {
    lines: ["ไม่ว่าสุดท้ายแล้ว", "เราจะเป็นอย่างไร"],
    bars: 4,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["ฉันรักเธอ"],
    bars: 4,
    style: "title",
    glow: WINE,
  },
  {
    lines: ["ขอบคุณที่เกิดมา", "ขอบคุณที่ยังอยู่ในใจฉันเสมอ"],
    bars: 4,
    glow: AMBER,
  },
  {
    caption: "สุขสันต์วันเกิดนะ",
    lines: ["{to}", "จาก {from}"],
    bars: 8,
    style: "title",
    glow: AMBER,
  },
];
