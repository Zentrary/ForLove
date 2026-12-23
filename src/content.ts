/**
 * เนื้อหาทั้งหมดของเว็บอยู่ไฟล์นี้ไฟล์เดียว
 * — ข้อความ, ลำดับฉาก, เพลง และจังหวะ (BPM)
 * แก้ตรงนี้แล้วเซฟ รัน `npm run dev` ดูผลทันที
 */

export type SceneStyle = "normal" | "title" | "whisper";

export interface SceneConfig {
  /** บรรทัดที่โชว์เป็นข้อความหลัก */
  lines: string[];
  /** จำนวน "กลุ่ม" (หนึ่งคอร์ด ≈ 1.03 วิ) ที่ฉากนี้อยู่บนจอ */
  groups: number;
  style?: SceneStyle;
  /** ข้อความเล็ก ๆ ด้านบนของฉาก (ถ้ามี) */
  caption?: string;
  /** สีแสงพื้นหลัง [บน, ล่าง] */
  glow?: [string, string];
  /** รูปพื้นหลังของฉาก (ถ้ามี) */
  image?: string;
}

export const CONFIG = {
  to: "ที่รัก",
  from: "คนที่รักเธอ",

  youtubeId: "KtlgYxa6BMU",
  songTitle: "Lord Huron — The Night We Met",

  /** ความยาวเพลงทั้งหมด (วินาที) — ใช้กับแถบ progress */
  duration: 208,

  /** จังหวะเพลง (เช็กจากแหล่งข้อมูลหลายแห่ง: 174 BPM eighth-note ÷ 3)
     → จังหวะที่รู้สึกได้คือหนึ่งคอร์ด ≈ 1.03 วิ = 58.03 BPM
     beatsPerBar = 3 กลุ่มต่อแท่ง 9/8 (จังหวะแรกของแท่งจะแรงกว่า) */
  bpm: 58.03,
  beatsPerBar: 3,

  /** เวลาของจังหวะแรกในวิดีโอ (วินาที) — วัดจาก 0:00 ของเพลง */
  firstBeatSec: 0,

  /** เริ่มฉากแรกที่กลุ่มที่เท่าไร (กลุ่มที่ 4 = 4.14 วิ) */
  startGroups: 4,

  boxCaption: "มีของขวัญชิ้นหนึ่ง ส่งมาถึง {to}",
  boxHint: "แตะที่กล่องเพื่อเปิด",
  boxTip: "🎧 เปิดเสียงและสวมหูฟังไว้นะ",
  replayText: "ดูอีกครั้ง",
};


/* ---------- รูปในเว็บ (แปลงจาก Google Drive โฟลเดอร์รูปแฟน แล้วเก็บไว้ที่ public/photos/) ---------- */

export const PHOTOS: string[] = [
  "/photos/photo-19.jpg",
  "/photos/photo-23.jpg",
  "/photos/photo-22.jpg",
  "/photos/photo-03.jpg",
  "/photos/photo-21.jpg",
  "/photos/photo-08.jpg",
  "/photos/photo-24.jpg",
];

/* ---------- พาเลตแสงพื้นหลังของแต่ละฉาก ---------- */

const DEEP_BLUE: [string, string] = ["#1b2a5c", "#0b1230"];
const INDIGO: [string, string] = ["#2b1b5c", "#120a30"];
const WINE: [string, string] = ["#5c1b2e", "#2a0a14"];
const TEAL: [string, string] = ["#13404a", "#071a20"];
const SLATE: [string, string] = ["#2a2f3d", "#0c0e14"];
const AMBER: [string, string] = ["#6b4a1c", "#2a1a08"];

/* ---------- ลำดับฉาก: ข้อความแต่ละฉากจะเปลี่ยนตามจังหวะเพลง ---------- */

export const SCENES: SceneConfig[] = [
  {
    caption: "ถึง",
    lines: ["{to}"],
    groups: 6,
    style: "title",
    glow: DEEP_BLUE,
  },
  {
    lines: ["วันนี้วันที่ 26", "วันเกิดของเธอ"],
    image: "/photos/photo-04.jpg",
    groups: 8,
    glow: INDIGO,
  },
  {
    lines: ["สุขสันต์วันเกิดนะ"],
    groups: 8,
    style: "title",
    glow: AMBER,
  },
  {
    lines: ["ทั้งที่เราเพิ่งทะเลาะกัน", "แต่ฉันก็ยังคิดถึงเธอทุกวัน"],
    groups: 8,
    glow: SLATE,
  },
  {
    lines: ["เลยอยากใช้เวลาสั้น ๆ นี้", "พูดสิ่งที่ตอนนั้นฉันพูดไม่ออก"],
    image: "/photos/photo-14.jpg",
    groups: 8,
    glow: DEEP_BLUE,
  },
  {
    lines: ["ฉันขอโทษ"],
    groups: 6,
    style: "title",
    glow: WINE,
  },
  {
    lines: ["ขอโทษที่ทำให้เธอเสียใจ"],
    groups: 6,
    glow: WINE,
  },
  {
    lines: ["ขอโทษที่ฟังเธอน้อยไป", "ทั้งที่เธอพยายามบอกฉันมาตลอด"],
    groups: 8,
    glow: INDIGO,
  },
  {
    lines: ["ขอโทษที่ปล่อยให้ความโกรธ", "ดังกว่าความรักที่เรามี"],
    image: "/photos/photo-06.jpg",
    groups: 8,
    glow: SLATE,
  },
  {
    caption: "ฉันยังจำได้",
    lines: ["วันแรกที่เราได้เจอกัน"],
    image: "/photos/photo-19.jpg",
    groups: 8,
    glow: TEAL,
  },
  {
    lines: ["รอยยิ้มของเธอ", "ยังเป็นสิ่งแรกที่ฉันนึกถึงทุกเช้า"],
    image: "/photos/photo-23.jpg",
    groups: 6,
    glow: TEAL,
  },
  {
    lines: ["และเป็นสิ่งสุดท้าย", "ก่อนฉันหลับตาทุกคืน"],
    image: "/photos/photo-24.jpg",
    groups: 6,
    glow: DEEP_BLUE,
  },
  {
    lines: ["เรื่องดี ๆ ทั้งหมดที่เธอเคยมอบให้", "ฉันไม่เคยลืมเลยสักอย่าง"],
    image: "/photos/photo-22.jpg",
    groups: 8,
    glow: AMBER,
  },
  {
    lines: ["ฉันไม่ได้อยากชนะ", "ฉันแค่อยากมีเธออยู่ข้าง ๆ"],
    image: "/photos/photo-03.jpg",
    groups: 8,
    glow: INDIGO,
  },
  {
    lines: ["ถ้าย้อนเวลากลับไปได้", "ฉันจะเลือกกอดเธอ แทนที่จะเถียง"],
    groups: 8,
    glow: WINE,
  },
  {
    lines: ["ฉันรู้ว่าคำขอโทษ", "ลบทุกอย่างไม่ได้"],
    groups: 6,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["แต่ฉันจะพยายามทุกวัน", "ให้เธอกลับมาเชื่อใจฉันอีกครั้ง"],
    image: "/photos/photo-13.jpg",
    groups: 8,
    glow: DEEP_BLUE,
  },
  {
    lines: ["ไม่ต้องตอบตอนนี้ก็ได้นะ"],
    groups: 6,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["แค่ขอให้วันเกิดปีนี้", "เป็นวันที่เธอมีความสุขที่สุด"],
    image: "/photos/photo-20.jpg",
    groups: 8,
    glow: AMBER,
  },
  {
    lines: ["ขอให้สุขภาพแข็งแรง", "ได้หัวเราะเยอะ ๆ ทุกวัน"],
    groups: 8,
    glow: TEAL,
  },
  {
    lines: ["และขอให้ทุกความฝันของเธอ", "เป็นจริง"],
    groups: 6,
    glow: INDIGO,
  },
  {
    lines: ["ไม่ว่าสุดท้ายแล้ว", "เราจะเป็นอย่างไร"],
    groups: 8,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["ฉันรักเธอ"],
    image: "/photos/photo-21.jpg",
    groups: 8,
    style: "title",
    glow: WINE,
  },
  {
    lines: ["ขอบคุณที่เกิดมา", "ขอบคุณที่ยังอยู่ในใจฉันเสมอ"],
    image: "/photos/photo-16.jpg",
    groups: 8,
    glow: AMBER,
  },
  {
    caption: "สุขสันต์วันเกิดนะ",
    image: "/photos/photo-08.jpg",
    lines: ["{to}", "จาก {from}"],
    groups: 16,
    style: "title",
    glow: AMBER,
  },
];
