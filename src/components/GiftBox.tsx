import { useEffect, useRef, useState } from "react";

interface Props {
  opened: boolean;
  gone: boolean;
  onOpen: () => void;
  caption: string;
  hint: string;
  tip: string;
  /** รูปแรก ๆ ที่จะบินออกจากกล่องตอนเปิด (โพลารอยด์เล็ก) */
  photos?: string[];
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  delay: number;
  size: number;
  duration: number;
}

interface Petal {
  id: number;
  dx: number;
  rot: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
  shape: "round" | "petal";
}

const PETAL_COLORS = ["#f5e6c8", "#e9c98a", "#d9ac5e", "#f0d49a", "#e8a7b0", "#f2c4cc"];

/**
 * โบว์ทองบนฝากล่อง — วาดเป็น SVG ทั้งใบ (สองปีก + ปม + หางสองเส้น)
 * สมมาตรจากต้นทาง ไม่ต้องพึ่งการ flip/rotate ของ CSS
 */
function GiftBow() {
  return (
    <svg className="gift-bow" viewBox="0 0 220 130" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bowGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e3b3" />
          <stop offset="0.45" stopColor="#e9c98a" />
          <stop offset="1" stopColor="#c99a4e" />
        </linearGradient>
        <linearGradient id="bowGoldDeep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9ac5e" />
          <stop offset="1" stopColor="#a97835" />
        </linearGradient>
        <linearGradient id="bowKnot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbeecb" />
          <stop offset="0.5" stopColor="#e9c98a" />
          <stop offset="1" stopColor="#b98b45" />
        </linearGradient>
      </defs>

      {/* หางริบบิ้นสองเส้นลงมาทับฝา */}
      <path
        d="M100 68 L76 122 L90 115 L98 126 L112 70 Z"
        fill="url(#bowGoldDeep)"
        stroke="#8a5f2a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M120 68 L144 122 L130 115 L122 126 L108 70 Z"
        fill="url(#bowGoldDeep)"
        stroke="#8a5f2a"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* ปีกซ้ายและปีกขวา — รูปเดียวกัน บทกลับด้าน */}
      <path
        d="M110 58 C 78 18, 34 8, 22 26 C 12 42, 34 72, 78 74 C 96 75, 108 68, 110 58 Z"
        fill="url(#bowGold)"
        stroke="#8a5f2a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M110 58 C 142 18, 186 8, 198 26 C 208 42, 186 72, 142 74 C 124 75, 112 68, 110 58 Z"
        fill="url(#bowGold)"
        stroke="#8a5f2a"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* รอยพับของผ้า บนแต่ละปีก */}
      <path
        d="M106 56 C 84 40, 52 36, 30 31"
        fill="none"
        stroke="#a97835"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M114 56 C 136 40, 168 36, 190 31"
        fill="none"
        stroke="#a97835"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* ปมตรงกลาง */}
      <ellipse cx="110" cy="60" rx="18" ry="13" fill="url(#bowKnot)" stroke="#8a5f2a" strokeWidth="2" />
      <ellipse cx="104" cy="54" rx="6" ry="3.5" fill="#fff" opacity="0.4" />
    </svg>
  );
}

export default function GiftBox({ opened, gone, onOpen, caption, hint, tip, photos = [] }: Props) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [burstPhotos, setBurstPhotos] = useState<string[]>([]);
  const burstTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!opened) {
      setSparkles([]);
      setPetals([]);
      setBurstPhotos([]);
      return;
    }

    const burst: Sparkle[] = [];
    for (let i = 0; i < 28; i++) {
      const angle = (Math.PI * 2 * i) / 28 + Math.random() * 0.3;
      const radius = 60 + Math.random() * 120;
      burst.push({
        id: i,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius - 40,
        delay: Math.random() * 0.6,
        size: 4 + Math.random() * 5,
        duration: 0.8 + Math.random() * 0.7,
      });
    }
    setSparkles(burst);

    // กลีบดอกไม้พัดออกจากปากกล่อง
    const confetti: Petal[] = [];
    for (let i = 0; i < 26; i++) {
      confetti.push({
        id: i,
        dx: (Math.random() - 0.5) * 420,
        rot: (Math.random() - 0.5) * 540,
        size: 6 + Math.random() * 8,
        delay: Math.random() * 0.25,
        duration: 1.9 + Math.random() * 0.7,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        shape: i % 2 === 0 ? "petal" : "round",
      });
    }
    setPetals(confetti);

    // รูปโพลารอยด์บินออกจากกล่อง (สูงสุด 3 รูป)
    setBurstPhotos(photos.slice(0, 3));

    burstTimer.current = window.setTimeout(() => {
      setSparkles([]);
      setPetals([]);
      setBurstPhotos([]);
    }, 2600);
    return () => {
      if (burstTimer.current !== undefined) window.clearTimeout(burstTimer.current);
    };
  }, [opened, photos]);

  return (
    <div className={`gift-stage ${opened ? "is-open" : ""} ${gone ? "is-gone" : ""}`}>
      <p className="gift-caption">{caption}</p>

      <button type="button" className="gift" onClick={onOpen} disabled={opened} aria-label="เปิดกล่องของขวัญ">
        <span className="gift-aura" aria-hidden="true" />
        <span className="gift-ring" aria-hidden="true" />
        <span className="gift-beam" aria-hidden="true" />
        <span className="gift-shadow" aria-hidden="true" />

        <span className="gift-body" aria-hidden="true">
          <span className="ribbon-v" />
          <span className="ribbon-h" />
          <span className="gift-shine" />
        </span>

        <span className="gift-lid" aria-hidden="true">
          <span className="ribbon-v" />
          <GiftBow />
        </span>
      </button>

      <div className="gift-texts">
        <p className="gift-hint">{hint}</p>
        <p className="gift-tip">{tip}</p>
      </div>

      {sparkles.map((s) => (
        <span
          key={`spark-${s.id}`}
          className="sparkle"
          aria-hidden="true"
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

      {petals.map((p) => (
        <span
          key={`petal-${p.id}`}
          className="petal"
          aria-hidden="true"
          style={{
            width: `${p.size}px`,
            height: `${p.size * (p.shape === "petal" ? 1.4 : 1)}px`,
            background: p.color,
            borderRadius: p.shape === "petal" ? "50% 50% 50% 50% / 62% 62% 38% 38%" : "50%",
            boxShadow: "0 0 8px rgba(233, 201, 138, 0.5)",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ["--dx" as string]: `${p.dx}px`,
            ["--rot" as string]: `${p.rot}deg`,
          }}
        />
      ))}

      {burstPhotos.map((src, i) => (
        <figure
          key={`fly-${src}`}
          className="fly-photo"
          aria-hidden="true"
          style={{
            animationDelay: `${0.25 + i * 0.14}s`,
            ["--dx" as string]: `${(i - 1) * 92}px`,
            ["--rot" as string]: `${(i - 1) * 13}deg`,
          }}
        >
          <img src={src} alt="" draggable={false} />
        </figure>
      ))}
    </div>
  );
}
