# ForLove 🎁

เว็บของขวัญวันเกิดแบบเปิดกล่อง — แตะกล่องแล้วเพลง **Lord Huron — The Night We Met**
จะเริ่มเล่นพร้อมข้อความที่เปลี่ยนตามจังหวะเพลง (58.03 BPM)

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev        # เปิดที่ http://localhost:5173
```

คำสั่งอื่น ๆ:

```bash
npm run build      # สร้างไฟล์ production ลง dist/
npm run preview    # ลองไฟล์ที่ build แล้ว
npm run typecheck  # ตรวจ TypeScript
npm run lint       # ตรวจ ESLint
npm run format     # ฟอร์แมตโค้ดทั้งโปรเจกต์ด้วย Prettier
```

## โครงสร้างไฟล์

```
.
├── index.html              # จุดเข้าเว็บ, ฟอนต์, meta/OG tags
├── vercel.json             # ตั้งค่า deploy บน Vercel
├── vite.config.ts          # Vite + Tailwind 4, alias @/ → src/
└── src/
    ├── main.tsx            # จุดเริ่ม React
    ├── App.tsx             # จัดการสถานะ + วงจรจังหวะเพลง (RAF loop)
    ├── content.ts          # ★ เนื้อหาทั้งหมด: ข้อความ, ฉาก, เพลง, BPM
    ├── hooks/
    │   └── useYouTube.ts   # โหลดและควบคุม YouTube IFrame API (ซ่อนไว้)
    ├── components/
    │   ├── GiftBox.tsx     # กล่องของขวัญ + โบว์ SVG (ไฟล์เดียว)
    │   ├── SceneView.tsx   # ฉากข้อความ + แสงพื้นหลัง
    │   ├── Particles.tsx   # ฝุ่นทองบน canvas ทั้งจอ
    │   └── AmbientParticles.tsx  # อนุภาคแสงลอยขึ้นหลังเปิดกล่อง
    └── styles/
        ├── index.css       # จุดรวม import
        ├── base.css        # ตัวแปรสี, เวที, vignette
        ├── scene.css       # ฉาก, ข้อความ, รูปพื้นหลัง
        ├── gift.css        # กล่อง, ฝา, โบว์, แสงฉาย, ประกาย
        └── controls.css    # แถบเพลง, ปุ่มเล่น/หยุด, ปุ่มดูอีกครั้ง
```

## รูปภาพ

รูปทั้งหมดมาจากโฟลเดอร์ Google Drive ของเจ้าของเว็บ (แปลง HEIC → JPEG
1080px แล้วเก็บไว้ที่ `public/photos/`) — ใส่ 13 รูปกระจายในฉากที่มี `image`
ใน `src/content.ts` (รูปโผล่พร้อมข้อความและหายพร้อมข้อความตามจังหวะเพลง),
อีก 5 รูปทำแถบความทรงจำตอนจบ

## แก้เนื้อหา

ทุกอย่างอยู่ที่ `src/content.ts` ไฟล์เดียว:

- `CONFIG.to` / `CONFIG.from` — ชื่อผู้รับและผู้ส่ง
- `CONFIG.youtubeId` / `duration` / `bpm` — เพลงและจังหวะ
  (เพลงนี้จังหวะที่รู้สึกได้คือหนึ่งคอร์ด ≈ 1.03 วิ = 58.03 BPM จาก 174 ÷ 3,
  ฉากวัดเป็น `groups` = จำนวนคอร์ด, `firstBeatSec` = จังหวะแรกของเพลง)
- `SCENES` — ข้อความแต่ละฉาก, จำนวนแท่งเพลง (`groups`) และโทนสีแสง (`glow`)
  ใช้ `{to}` / `{from}` ฝังชื่อลงในข้อความได้

ปรับแต่งต่อท้าย URL ได้โดยไม่ต้องแก้โค้ด:

| พารามิเตอร์ | ตัวอย่าง      | หมายเหตุ                 |
| --------- | ----------- | ----------------------- |
| `to`      | `?to=ฝน`    | ชื่อผู้รับ                   |
| `from`    | `?from=พี่`   | ชื่อผู้ส่ง                   |
| `offset`  | `?offset=2` | เลื่อนจุดเริ่มนับจังหวะ (วินาที) |

## Deploy บน Vercel

โปรเจกต์ถูกเชื่อมกับ GitHub repo `Zentrary/ForLove` บน Vercel แล้ว:

- **ทุกครั้งที่ push** — Vercel จะ build ให้อัตโนมัติและออก Preview URL
  (ดูผลแบบ real-time ได้เลย โดยไม่ต้องแตะ production)
- **push เข้า `main`** — deploy เป็น Production อัตโนมัติ
- ตั้งค่า build อยู่ใน `vercel.json` (framework: Vite, output: `dist`)

ถ้าต้องการตั้งใหม่เอง: Vercel Dashboard → Add New → Project → เลือก repo
`Zentrary/ForLove` → Deploy (ตรวจค่า Framework Preset = Vite, Output = `dist`)

> หมายเหตุ: เพลงโหลดผ่าน YouTube IFrame API ฝั่ง client ดังนั้นผู้ชมต้อง
> มีอินเทอร์เน็ต และเบราว์เซอร์อาจบล็อกเสียง autoplay ครั้งแรก —
> เว็บจะมีปุ่ม “แตะเพื่อเปิดเพลง” ปรากฏให้กดเองเมื่อจำเป็น
