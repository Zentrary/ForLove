import { CONFIG, type SceneConfig } from "@/content";

interface Props {
  scene: SceneConfig;
  beatSec: number;
  leaving?: boolean;
  fill: (s: string) => string;
}

export default function SceneView({ scene, beatSec, leaving, fill }: Props) {
  const style = scene.style ?? "normal";
  const glow = scene.glow ?? ["#1b2a5c", "#0b1230"];

  /* ข้อความต้อง fade-in เสร็จก่อนฉากจะเปลี่ยน — คลิปดีเลย์ไม่ให้เกิน
     ความยาวของฉาก (กันกรณีตั้ง bars น้อยลงหรือเพิ่มบรรทัด) */
  const sceneDur = scene.bars * beatSec * CONFIG.beatsPerBar;
  const capDelay = Math.min(beatSec * 0.5, Math.max(0.2, sceneDur - 2.2 - 0.15));
  const lineDelay = (i: number) => {
    const base =
      beatSec * (1 + i * 3 + (scene.caption ? 1 : 0)) + (scene.image ? beatSec * 1.5 : 0);
    return Math.min(base, Math.max(0.2, sceneDur - 1.9 - 0.15));
  };

  return (
    <div className={`scene ${leaving ? "scene-out" : "scene-in"}`}>
      <div
        className="scene-glow"
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% 12%, ${glow[0]}cc, transparent 70%),
                       radial-gradient(ellipse 90% 60% at 50% 105%, ${glow[1]}ee, transparent 70%)`,
        }}
      />

      <div className="scene-text">
        {scene.image && (
          <figure className="photo-card" aria-hidden="true">
            <img src={scene.image} alt="" draggable={false} />
          </figure>
        )}

        {scene.caption && (
          <p className="line caption" style={{ animationDelay: `${capDelay}s` }}>
            {fill(scene.caption)}
          </p>
        )}
        {scene.lines.map((l, i) => {
          const isMain = i === 0;
          const cls =
            style === "title" && isMain
              ? "line t-title"
              : style === "whisper"
                ? "line t-whisper"
                : "line t-normal";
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
