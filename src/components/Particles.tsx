import { useEffect, useRef } from "react";

interface Props {
  /** ค่าความแรงจังหวะเพลง (0–1) ที่ App อัปเดตทุกเฟรม */
  beatRef: { current: number };
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  a: number;
  tw: number;
  hue: number;
  type: "float" | "sparkle";
}

/** ฝุ่นทองลอยบน canvas ทั้งจอ — เต้นตามจังหวะเพลง */
export default function Particles({ beatRef }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let parts: Particle[] = [];

    const makeFloat = (): Particle => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.5,
      vy: -(Math.random() * 0.22 + 0.05),
      vx: (Math.random() - 0.5) * 0.1,
      a: Math.random() * 0.4 + 0.12,
      tw: Math.random() * Math.PI * 2,
      hue: 42 + Math.random() * 18,
      type: "float",
    });

    const makeSparkle = (): Particle => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2 + 0.3,
      vy: -(Math.random() * 0.4 + 0.15),
      vx: (Math.random() - 0.5) * 0.2,
      a: Math.random() * 0.6 + 0.3,
      tw: Math.random() * Math.PI * 2,
      hue: 48 + Math.random() * 12,
      type: "sparkle",
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const baseCount = Math.round(Math.min(100, Math.max(30, (w * h) / 16000)));
      const sparkleCount = Math.round(baseCount * 0.3);
      parts = [
        ...Array.from({ length: baseCount - sparkleCount }, makeFloat),
        ...Array.from({ length: sparkleCount }, makeSparkle),
      ];
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const beat = beatRef.current;
      for (const p of parts) {
        const speedMult = 1 + beat * (p.type === "sparkle" ? 2.5 : 1.8);
        p.y += p.vy * speedMult;
        p.x += p.vx * (1 + beat * 0.5);
        p.tw += 0.025;
        if (p.y < -6) {
          p.y = h + 6;
          p.x = Math.random() * w;
          p.r =
            Math.random() * (p.type === "sparkle" ? 1.2 : 1.8) + (p.type === "sparkle" ? 0.3 : 0.5);
          p.vy = -(
            Math.random() * (p.type === "sparkle" ? 0.4 : 0.22) +
            (p.type === "sparkle" ? 0.15 : 0.05)
          );
          p.a =
            Math.random() * (p.type === "sparkle" ? 0.6 : 0.4) +
            (p.type === "sparkle" ? 0.3 : 0.12);
        }
        if (p.x < -6) p.x = w + 6;
        if (p.x > w + 6) p.x = -6;
        const baseAlpha = p.a + Math.sin(p.tw) * (p.type === "sparkle" ? 0.15 : 0.08);
        const alpha = Math.min(1, baseAlpha * (0.6 + beat * (p.type === "sparkle" ? 2.2 : 1.8)));
        if (alpha <= 0) continue;
        ctx.beginPath();
        const glowIntensity = beat * (p.type === "sparkle" ? 0.8 : 0.4);
        ctx.shadowColor = `hsla(${p.hue}, 85%, 65%, ${glowIntensity})`;
        ctx.shadowBlur = p.r * 3 * (1 + beat);
        const lightness = p.type === "sparkle" ? 75 : 68;
        ctx.fillStyle = `hsla(${p.hue}, 85%, ${lightness}%, ${Math.max(0, alpha)})`;
        ctx.arc(p.x, p.y, p.r * (1 + beat * (p.type === "sparkle" ? 0.8 : 0.5)), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [beatRef]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 z-[2]" aria-hidden />;
}
