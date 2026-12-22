import type { SceneConfig } from "../config";

interface Props {
  scene: SceneConfig;
  beatSec: number;
  leaving?: boolean;
  fill: (s: string) => string;
}

export default function SceneView({ scene, beatSec, leaving, fill }: Props) {
  const style = scene.style ?? "normal";
  const glow = scene.glow ?? ["#1b2a5c", "#0b1230"];

  return (
    <div className={`scene ${leaving ? "scene-out" : "scene-in"}`}>
      <div
        className="scene-glow"
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% 12%, ${glow[0]}cc, transparent 70%),
                       radial-gradient(ellipse 90% 60% at 50% 105%, ${glow[1]}ee, transparent 70%)`,
        }}
      />

      {scene.image && (
        <div className="scene-photo">
          <img src={scene.image} alt="" draggable={false} />
        </div>
      )}

      <div className="scene-text">
        {scene.caption && (
          <p
            className="line caption"
            style={{ animationDelay: `${beatSec * 0.5}s` }}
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
            <p
              key={i}
              className={cls}
              style={{
                animationDelay: `${beatSec * (1 + i * 3 + (scene.caption ? 1 : 0))}s`,
              }}
            >
              {fill(l)}
            </p>
          );
        })}
      </div>
    </div>
  );
}
