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
  /** รูปตกแต่งของฉาก (1–2 รูปต่อฉาก, รูปแรกคือรูปแฟน/รูปคู่เสมอ) */
  images?: string[];
}

export const CONFIG = {
  to: "ที่รัก",
  from: "ส่งจากไอหน้ามึน",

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

  boxCaption: "มีของขวัญชิ้นหนึ่งส่งมาถึง อ้วน",
  boxHint: "แตะที่กล่องเพื่อเปิด",
  boxTip: "🎧 เปิดเสียงและสวมหูฟังไว้นะ",
  boxLoading: "กำลังเตรียมของขวัญ…",
  boxAriaLabel: "เปิดกล่องของขวัญ",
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
    lines: ["หมูอ้วน"],
    groups: 6,
    style: "title",
    glow: DEEP_BLUE,
  },
  {
    lines: ["วันนี้วันที่ 26", "วันเกิดของอ้วน"],
    images: ["/photos/photo-23.jpg", "/photos/photo-04.jpg"],
    groups: 8,
    glow: INDIGO,
  },
  {
    lines: ["สุขสันต์วันเกิดนะ"],
    images: ["/photos/photo-21.jpg"],
    groups: 6,
    style: "title",
    glow: AMBER,
  },
  {
    lines: [
      "อะไรที่ดี อ้วนก็เก็บเอาไว้ อะไรที่ไม่ดีก็ลืมไปได้เลย",
      "แต่ยังไงเค้าก็รักอ้วนเสมอมา เพราะอ้วนเป็นคนที่ดีที่สุดสำหรับเค้า",
    ],
    images: ["/photos/photo-03.jpg", "/photos/photo-05.jpg"],
    groups: 8,
    glow: SLATE,
  },
  {
    lines: ["เลยอยากใช้วันที่สำคัญแบบนี้ส่งข้อความถึงอ้วน", "ที่เค้าทำตัวห่วย ๆ มันไม่สมกับที่อ้วนทำให้เค้าเลย"],
    images: ["/photos/photo-24.jpg", "/photos/photo-14.jpg"],
    groups: 8,
    glow: DEEP_BLUE,
  },
  {
    lines: ["เค้าขอโทษสำหรับทุกอย่างที่เค้าทำ"],
    groups: 6,
    style: "title",
    glow: WINE,
  },
  {
    lines: ["ขอโทษที่ทำให้อ้วนเสียใจ"],
    images: ["/photos/photo-22.jpg", "/photos/photo-06.jpg"],
    groups: 6,
    glow: WINE,
  },
  {
    lines: ["ขอโทษที่วันเกิดอ้วน เค้าไม่ได้อยู่ข้างอ้วน", "ทั้งที่อ้วนอยู่ข้างเค้าตลอด"],
    images: ["/photos/photo-23.jpg", "/photos/photo-01.jpg"],
    groups: 8,
    glow: INDIGO,
  },
  {
    lines: ["ขอโทษที่ปล่อยให้อ้วนอยู่คนเดียว", "เค้าน่าจะคิดให้ดีกว่านี้"],
    images: ["/photos/photo-21.jpg", "/photos/photo-11.jpg"],
    groups: 8,
    glow: SLATE,
  },
  {
    caption: "เค้ายังจำได้",
    lines: ["รักที่อ้วนให้เค้ามานั้นดีมากเลย แต่เค้ากลับไม่รักษาไว้"],
    images: ["/photos/photo-03.jpg", "/photos/photo-19.jpg"],
    groups: 8,
    glow: TEAL,
  },
  {
    lines: ["รอยยิ้มของอ้วน", "ยังเป็นสิ่งแรกที่เค้าคิดถึง ตอนที่เรายังไม่มีอะไรพร้อม แต่อ้วนก็ยิ้มอย่างมีความสุขเสมอ"],
    images: ["/photos/photo-23.jpg", "/photos/photo-22.jpg"],
    groups: 8,
    glow: TEAL,
  },
  {
    lines: ["และสิ่งสุดท้ายของทุกอย่าง", "เค้าอาจเห็นอ้วนเดินต่อไปอย่างมีความสุข ในที่ที่เหมาะสมกับสิ่งที่อ้วนควรจะได้รับ"],
    images: ["/photos/photo-24.jpg", "/photos/photo-20.jpg"],
    groups: 8,
    glow: DEEP_BLUE,
  },
  {
    lines: ["เรื่องดี ๆ ทั้งหมดที่อ้วนเคยมอบให้", "เค้าไม่เคยลืมเลย ถึงแม้เค้าจะให้อ้วนได้ไม่เท่ากับที่อ้วนให้เค้า"],
    images: ["/photos/photo-22.jpg", "/photos/photo-08.jpg"],
    groups: 8,
    glow: AMBER,
  },
  {
    lines: [
      "เค้าไม่อยากให้อ้วนเสียใจและเสียเวลากับเค้าเลย",
      "อ้วนควรไปเจอคนที่ดีและพร้อมกว่านี้ เพราะเค้ารู้สึกว่าเค้าไม่ได้ดีพอสำหรับอ้วนเลย",
    ],
    images: ["/photos/photo-03.jpg", "/photos/photo-10.jpg"],
    groups: 8,
    glow: INDIGO,
  },
  {
    lines: ["ถ้าย้อนเวลากลับไปได้", "เค้าจะเลือกกอดอ้วน แทนที่จะเถียง"],
    images: ["/photos/photo-23.jpg", "/photos/photo-13.jpg"],
    groups: 8,
    glow: WINE,
  },
  {
    lines: ["เค้ารู้ว่าคำขอโทษ", "ลบทุกอย่างไม่ได้"],
    images: ["/photos/photo-12.jpg", "/photos/photo-09.jpg"],
    groups: 8,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["เค้าอยากเป็นคนที่ดีสำหรับอ้วน แต่เค้ากลับทำไม่ได้", "เค้ากลัวที่จะบอกอ้วนเรื่องปัญหาต่างๆ"],
    images: ["/photos/photo-24.jpg", "/photos/photo-15.jpg"],
    groups: 8,
    glow: DEEP_BLUE,
  },
  {
    lines: ["ไม่จำเป็นต้องตอบเค้าหรือทักมาหาเค้าก็ได้"],
    groups: 6,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["แค่ขอให้วันเกิดปีนี้", "เป็นวันที่อ้วนมีความสุขที่สุด ได้ลืมปัญหาและความบอบช้ำ แล้วเริ่มต้นสิ่งใหม่ ๆ ในปีใหม่"],
    images: ["/photos/photo-23.jpg", "/photos/photo-19.jpg"],
    groups: 8,
    glow: AMBER,
  },
  {
    lines: [
      "เค้าขอให้อ้วนสมหวังกับสิ่งที่ต้องการทุกอย่าง",
      "การที่เค้าได้เห็นอ้วนเดินต่อไปได้ เค้าคิดว่ามันก็พอกับเค้าแล้ว",
      "อ้วนควรไปต่อในสิ่งที่สมควรจะได้ กับการที่อ้วนลงทุนลงแรงลงใจไป",
    ],
    images: ["/photos/photo-21.jpg", "/photos/photo-08.jpg"],
    groups: 10,
    glow: TEAL,
  },
  {
    lines: ["และขอให้ทุกอย่างที่อ้วนอยากได้ อยากเป็น หรืออยากมี", "เป็นจริง"],
    images: ["/photos/photo-17.jpg"],
    groups: 8,
    glow: INDIGO,
  },
  {
    lines: ["ไม่ว่าสุดท้ายแล้ว", "เค้ากับอ้วนจะไม่ได้คุยกันแล้ว"],
    images: ["/photos/photo-22.jpg", "/photos/photo-02.jpg"],
    groups: 8,
    style: "whisper",
    glow: SLATE,
  },
  {
    lines: ["เค้ารักอ้วนเสมอมา", "อ้วนคือคนที่ดี และให้ความรักที่ดีกับเค้าเสมอ"],
    images: ["/photos/photo-24.jpg"],
    groups: 6,
    style: "title",
    glow: WINE,
  },
  {
    lines: ["ขอบคุณที่อ้วนมาอยู่ในชีวิตเค้า", "แต่เค้าก็ขอโทษที่เค้าทำให้อ้วนเสียใจ"],
    images: ["/photos/photo-22.jpg", "/photos/photo-16.jpg"],
    groups: 8,
    glow: AMBER,
  },
  {
    caption: "สุขสันต์วันเกิดนะ",
    lines: [
      "หมูอ้วนตัวใหญ่ของเค้า",
      "ดูแลสุขภาพด้วยนะ ลดของหวานบ้าง ร่างกายจะได้แข็งแรง",
      "จาก ไอหน้ามึน — รักอ้วนเสมอมาและตลอดไป ❤️",
    ],
    images: ["/photos/photo-21.jpg", "/photos/photo-25.jpg"],
    groups: 11,
    style: "title",
    glow: AMBER,
  },
];
