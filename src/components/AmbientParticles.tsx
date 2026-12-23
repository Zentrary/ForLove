import { useEffect, useState } from "react";

interface AmbientParticle {
  id: number;
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  hue: number;
}

/**
 * อนุภาคแสงสีทองลอยขึ้นจากพื้นจอ — โชว์เฉพาะหลังเปิดกล่องแล้ว
 * (เดิมฝังอยู่ใน App, ย้ายออกมาเป็นคอมโพเนนต์ของตัวเอง)
 */
export default function AmbientParticles({ active }: { active: boolean }) {
  const [particles, setParticles] = useState<AmbientParticle[]>([]);

  useEffect(() => {
    if (!active) {
      setParticles([]);
      return;
    }
    const next: AmbientParticle[] = [];
    for (let i = 0; i < 18; i++) {
      next.push({
        id: i,
        left: Math.random() * 100,
        top: 100 + Math.random() * 20,
        size: 2 + Math.random() * 4,
        opacity: 0.15 + Math.random() * 0.25,
        duration: 12 + Math.random() * 18,
        delay: Math.random() * 5,
        hue: 38 + Math.random() * 24,
      });
    }
    setParticles(next);
  }, [active]);

  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
      {particles.map((p) => (
        <span
          key={p.id}
          className="ambient-particle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            background: `hsla(${p.hue}, 70%, 65%, ${p.opacity})`,
            boxShadow: `0 0 ${p.size * 2}px hsla(${p.hue}, 70%, 65%, ${p.opacity * 0.8})`,
          }}
        />
      ))}
    </div>
  );
}
