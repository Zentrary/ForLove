import Bouquet from "@/components/Bouquet";
import type { SceneConfig } from "@/content";

interface Props {
  scene: SceneConfig;
  index?: number;
  beatSec: number;
  leaving?: boolean;
  ending?: boolean;
  /** ฉากจบ: ให้ช่อดอกไม้เรืองแสงบานอยู่ข้างหลังข้อความ */
  bouquet?: boolean;
  fill: (s: string) => string;
}

export default function SceneView({
  scene,
  index = 0,
  beatSec,
  leaving,
  ending,
  bouquet,
  fill,
}: Props) {
  const style = scene.style ?? "normal";
  const glow = scene.glow ?? ["#1b2a5c", "#0b1230"];
  const sceneDur = scene.groups * beatSec;

  /* ข้อความและรูปต้อง fade-in เสร็จก่อนฉากเปลี่ยน — คลิปดีเลย์ไม่ให้เกิน
     ความยาวของฉาก, รูปโผล่พร้อมบรรทัดแรก (ไม่ก่อน ไม่หลัง) */
  const lineDelay = (i: number) => {
    const base = beatSec * (1 + i * 3 + (scene.caption ? 1 : 0));
    return Math.min(base, Math.max(0.2, sceneDur - 1.9 - 0.15));
  };
  /* รูปขึ้นพร้อมฉาก (ไม่รอข้อความบรรทัดแรก) เพื่อให้รูปกับข้อความอยู่ในฉากเดียวกันจริง
     รูปที่สองตามมาช้าเล็กน้อย แต่ต้อง fade เสร็จก่อนฉากจบเสมอ */
  const photoDelay = Math.min(beatSec * 0.5, Math.max(0.2, sceneDur - 2.4));
  const photoDelayFor = (pi: number) =>
    Math.min(photoDelay + pi * 0.3, Math.max(0.2, sceneDur - 1.9));

  /* ประกายเล็ก ๆ รอบฉาก — ตำแหน่ง/จังหวะคำนวณจาก index ของฉาก
     (deterministic ไม่สุ่มทุก render) ให้ฉากไม่โล่งแต่ยังเรียบ ๆ */
  const sparkles = Array.from({ length: 8 }, (_, i) => {
    const r = (seed: number) => {
      const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    return {
      left: 5 + r(index * 13 + i * 7) * 90,
      top: 7 + r(index * 29 + i * 11) * 86,
      size: 3 + r(i + index * 3) * 5,
      delay: r(i * 3 + index) * 4,
      duration: 3 + r(i * 5 + index) * 3.5,
    };
  });

  return (
    <div className={`scene ${leaving ? "scene-out" : "scene-in"}`}>
      <div
        className="scene-glow"
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% 12%, ${glow[0]}cc, transparent 70%),
                       radial-gradient(ellipse 90% 60% at 50% 105%, ${glow[1]}ee, transparent 70%)`,
        }}
      />
      {bouquet && <Bouquet variant="finale" />}
      <div className="scene-halo" aria-hidden="true" />
      <div className="scene-sheen" aria-hidden="true" />
      <div className="scene-sparkles" aria-hidden="true">
        {sparkles.map((s, i) => (
          <span
            key={i}
            className="scene-sparkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* โซนรูปแยกจากข้อความ — โซนนี้ถูกกันพื้นที่ไว้ใน CSS
          ทุกขนาดจอ/แนวจอ จึงไม่ทับข้อความได้ */}
      {scene.images && scene.images.length > 0 && (
        <div className="photo-decor" aria-hidden="true">
          {scene.images.map((src, pi) => (
            <figure
              key={src}
              className={`photo-card ${ending ? "photo-card-out" : ""} ${
                scene.images!.length === 1
                  ? index % 2 === 0
                    ? "photo-side-left"
                    : "photo-side-right"
                  : pi === 0
                    ? "photo-side-left"
                    : "photo-side-right"
              }`}
              style={ending ? undefined : { animationDelay: `${photoDelayFor(pi)}s` }}
            >
              <img
                src={src}
                alt=""
                draggable={false}
                decoding="async"
                loading="eager"
                style={{ animationDuration: `${sceneDur}s` }}
              />
            </figure>
          ))}
        </div>
      )}

      <div className={`scene-text ${scene.images?.length ? "has-photo" : ""}`}>
        {scene.caption && (
          <p
            className="line caption"
            style={{
              animationDelay: `${Math.min(beatSec * 0.5, Math.max(0.2, sceneDur - 2.2 - 0.15))}s`,
            }}
          >
            {fill(scene.caption)}
          </p>
        )}
        {scene.lines.map((l, i) => {
          const isMain = i === 0;
          /* บรรทัดแรกเป็นประโยคหลักของฉาก (ตัวใหญ่/สว่าง)
             บรรทัดถัดมาเป็นคำขยาย (เล็กลง/จางลง) เพื่อให้อ่านแยกกันออก */
          const cls = isMain
            ? style === "title"
              ? "line t-title"
              : style === "whisper"
                ? "line t-whisper"
                : "line t-lead"
            : style === "whisper"
              ? "line t-whisper-sub"
              : "line t-sub";
          return (
            <p key={i} className={cls} style={{ animationDelay: `${lineDelay(i)}s` }}>
              {fill(l)}
            </p>
          );
        })}
      </div>
    </div>
  );
}
