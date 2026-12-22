import { useEffect, useRef, useState } from "react";

interface Props {
  opened: boolean;
  gone: boolean;
  onOpen: () => void;
  caption: string;
  hint: string;
  tip: string;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  delay: number;
  size: number;
  duration: number;
}

export default function GiftBox({ opened, gone, onOpen, caption, hint, tip }: Props) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const sparkleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!opened) {
      setSparkles([]);
      return;
    }
    const newSparkles: Sparkle[] = [];
    for (let i = 0; i < 28; i++) {
      const angle = (Math.PI * 2 * i) / 28 + Math.random() * 0.3;
      const radius = 60 + Math.random() * 120;
      newSparkles.push({
        id: i,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius - 40,
        delay: Math.random() * 0.6,
        size: 4 + Math.random() * 5,
        duration: 0.8 + Math.random() * 0.7,
      });
    }
    setSparkles(newSparkles);
    sparkleTimer.current = window.setTimeout(() => setSparkles([]), 2000) as unknown as ReturnType<typeof setTimeout>;
    return () => {
      if (sparkleTimer.current) window.clearTimeout(sparkleTimer.current);
    };
  }, [opened]);

  return (
    <div className={`gift-stage ${opened ? "is-open" : ""} ${gone ? "is-gone" : ""}`}>
      <p className="gift-caption">{caption}</p>

      <button
        type="button"
        className="gift"
        onClick={onOpen}
        disabled={opened}
        aria-label="เปิดกล่องของขวัญ"
      >
        <span className="gift-aura" />
        <span className="gift-beam" />

        <span className="gift-body">
          <span className="ribbon-v" />
          <span className="gift-shine" />
        </span>

        <span className="gift-lid">
          <span className="ribbon-v" />
          <span className="bow">
            <i className="loop l" />
            <i className="loop r" />
            <b className="knot" />
          </span>
        </span>
      </button>

      <div className="gift-texts">
        <p className="gift-hint">{hint}</p>
        <p className="gift-tip">{tip}</p>
      </div>

      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle"
          style={{
            left: `calc(50% + ${s.x}px)`,
            top: `calc(55% + ${s.y}px)`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            transformOrigin: "center center",
          }}
        />
      ))}
    </div>
  );
}
