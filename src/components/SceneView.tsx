import type { SceneConfig } from "@/content";

interface Props {
  scene: SceneConfig;
  beatSec: number;
  leaving?: boolean;
  fill: (s: string) => string;
}

export default function SceneView({ scene, beatSec, leaving, fill }: Props) {
  const style = scene.style ?? "normal";
  const glow = scene.glow ?? ["#1b2a5c", "#0b1230"];
  const sceneDur = scene.groups * beatSec;

  /* ข้อความและรูปต้อง fade-in เสร็จก่อนฉากเปลี่ยน — คลิปดีเลย์ไม่ให้เกิน
     ความยาวของฉาก, รูปโผล่พร้อมบรรทัดแรก (ไม่ก่อน ไม่หลัง) */
  const lineDelay = (i: number) => {
    const base = beatSec * (1 + i * 3 + (scene.caption ? 1 : 0));
    return Math.min(base, Math.max(0.2, sceneDur - 1.9 - 0.15));
  };
  const photoDelay = lineDelay(0);

  return (
    <div className={`scene ${leaving ? "scene-out" : "scene-in"}`}>
      <div
        className="scene-glow"
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% 12%, ${glow[0]}cc, transparent 70%),
                       radial-gradient(ellipse 90% 60% at 50% 105%, ${glow[1]}ee, transparent 70%)`,
        }}
      />

      <div className={`scene-text ${scene.image ? "has-photo" : ""}`}>
        {scene.image && (
          <figure
            className="photo-card"
            aria-hidden="true"
            style={{ animationDelay: `${photoDelay}s` }}
          >
            <img
              src={scene.image}
              alt=""
              draggable={false}
              style={{ animationDuration: `${sceneDur}s` }}
            />
          </figure>
        )}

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
