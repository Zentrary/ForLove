import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CONFIG, PHOTOS, SCENES } from "@/content";
import { useYouTube } from "@/hooks/useYouTube";
import AmbientParticles from "@/components/AmbientParticles";
import Bouquet from "@/components/Bouquet";
import GiftBox from "@/components/GiftBox";
import Particles from "@/components/Particles";
import SceneView from "@/components/SceneView";

type Phase = "idle" | "opening" | "show" | "ended";

/* ---------- ปรับแต่งผ่าน URL: ?to=...&from=...&offset=... ---------- */

const params = new URLSearchParams(window.location.search);
const TO = params.get("to")?.trim() || CONFIG.to;
const FROM = params.get("from")?.trim() || CONFIG.from;
const OFFSET = Number(params.get("offset") ?? 0) || 0;
/** จุดยึดกริดจังหวะ: จังหวะแรกของเพลง + offset จาก URL */
const ANCHOR = CONFIG.firstBeatSec + OFFSET;

/** แทน {to} / {from} ในข้อความจาก content.ts */
const fill = (s: string) => s.replace(/\{to\}/g, TO).replace(/\{from\}/g, FROM);

export default function App() {
  const yt = useYouTube(CONFIG.youtubeId, "yt-holder");

  const [phase, setPhase] = useState<Phase>("idle");
  const [idx, setIdx] = useState(-1);
  const [prev, setPrev] = useState(-1);
  const [needSound, setNeedSound] = useState(false);

  /* รูปทุกใบถูก preload ตั้งแต่เปิดหน้า — กันอาการรูปไม่ขึ้น/ขึ้นช้า
     ในจังหวะที่ฉากเปลี่ยน (รูปจะพร้อมในแคชแล้วตอนถึงคิว) */
  useEffect(() => {
    const urls = Array.from(
      new Set([...SCENES.flatMap((s) => s.images ?? []), ...PHOTOS.filter(Boolean)]),
    );
    const start = () => {
      urls.forEach((u) => {
        const img = new Image();
        img.decoding = "async";
        img.src = u;
      });
    };
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    const id = ric ? ric(start) : window.setTimeout(start, 300);
    return () => {
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (ric && cic) cic(id as number);
      else window.clearTimeout(id as number);
    };
  }, []);

  const phaseRef = useRef<Phase>("idle");
  const idxRef = useRef(-1);
  const lastT = useRef(0);
  const lastYt = useRef(-1);
  const lastYtPerf = useRef(0);
  const fallbackStart = useRef<number | null>(null);
  const prevTimer = useRef<number | undefined>(undefined);

  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLElement>(null);
  const beatRef = useRef(0);

  const beatSec = 60 / CONFIG.bpm; // หนึ่งกลุ่ม (หนึ่งคอร์ด) ≈ 1.03 วิ

  /** เวลา (วินาที) ที่แต่ละฉากเริ่ม — ลงบนกริดกลุ่ม (หนึ่งคอร์ด)
     ใช้ ANCHOR เดียวกับวงจรจังหวะด้านล่าง จึงไม่เลื่อนกัน */
  const starts = useMemo(() => {
    let t = ANCHOR + CONFIG.startGroups * beatSec;
    return SCENES.map((s) => {
      const st = t;
      t += s.groups * beatSec;
      return st;
    });
  }, [beatSec]);

  const setPhaseBoth = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  /* วงจรหลัก: อ่านเวลาเพลง → คำนวณจังหวะ → เลือกฉาก + แถบ progress */
  useEffect(() => {
    let raf = 0;

    const tick = (now: number) => {
      const st = yt.stateRef.current;
      let t = lastT.current;

      if (st === "playing") {
        const ytT = yt.getTime();
        if (ytT !== lastYt.current) {
          lastYt.current = ytT;
          lastYtPerf.current = now;
        }
        // ใส่เวลาแบบเนียนระหว่างที่ YouTube อัปเดตเวลาเป็นขั้น ๆ
        t = ytT + Math.min(0.25, (now - lastYtPerf.current) / 1000);
        fallbackStart.current = null;
      } else {
        lastYt.current = -1;
        if (fallbackStart.current !== null && st !== "paused" && st !== "ended") {
          t = (now - fallbackStart.current) / 1000;
        }
      }
      lastT.current = t;

      const ph = phaseRef.current;
      const stage = stageRef.current;

      // ความแรงของจังหวะ: จุดจังหวะแรกของแท่งจะแรงกว่าจังหวะอื่น
      let env = 0;
      if (ph !== "idle" && st !== "paused" && t > 0) {
        const b = (t - ANCHOR) / beatSec;
        const bi = Math.floor(b);
        const frac = b - bi;
        const strong =
          ((bi % CONFIG.beatsPerBar) + CONFIG.beatsPerBar) % CONFIG.beatsPerBar === 0 ? 1 : 0.5;
        env = Math.exp(-frac * 4.2) * strong;
      }
      beatRef.current = env;
      if (stage) stage.style.setProperty("--beat", env.toFixed(3));

      if (progressRef.current) {
        progressRef.current.style.width = `${Math.min(100, (t / CONFIG.duration) * 100)}%`;
      }

      if (ph !== "idle") {
        let i = -1;
        for (let k = 0; k < starts.length; k++) {
          if (t >= starts[k]) i = k;
          else break;
        }
        if (i !== idxRef.current) {
          const old = idxRef.current;
          idxRef.current = i;
          setIdx(i);
          setPrev(old);
          window.clearTimeout(prevTimer.current);
          prevTimer.current = window.setTimeout(() => setPrev(-1), 1100);
        }
        if (ph === "opening" && i >= 0) setPhaseBoth("show");
        if (ph === "show" && (st === "ended" || t >= CONFIG.duration + 0.5)) {
          setPhaseBoth("ended");
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [starts, beatSec, yt]);

  useEffect(() => {
    if (yt.state === "ready" && phaseRef.current === "opening") yt.play();
    if (yt.state === "playing") setNeedSound(false);
  }, [yt]);

  const handleOpen = useCallback(() => {
    if (phaseRef.current !== "idle") return;
    setPhaseBoth("opening");
    yt.play();
    // ฉากจะเริ่มเมื่อเพลงเล่นจริงเท่านั้น (นาฬิกาสำรองใช้เฉพาะตอน YouTube ใช้งานไม่ได้)

    // ถ้าเพลงยังไม่เล่นหลัง 4.5 วิ (เบราว์เซอร์บล็อกเสียง) ให้บอกผู้ชมแตะเพื่อเปิดเสียง
    window.setTimeout(() => {
      if (yt.stateRef.current !== "playing") setNeedSound(true);
    }, 4500);
  }, [yt]);

  // YouTube ใช้งานไม่ได้: ให้ฉากเดินต่อด้วยนาฬิกาสำรองจากจุดเดิม
  useEffect(() => {
    if (yt.state === "error" && phase !== "idle" && fallbackStart.current === null) {
      fallbackStart.current = performance.now() - lastT.current * 1000;
    }
  }, [yt.state, phase]);

  const handleReplay = useCallback(() => {
    lastT.current = 0;
    lastYt.current = -1;
    idxRef.current = -1;
    setIdx(-1);
    setPrev(-1);
    setNeedSound(false);
    if (fallbackStart.current !== null) {
      fallbackStart.current = performance.now();
    } else {
      yt.stateRef.current = "loading";
    }
    setPhaseBoth("show");
    yt.restart();
  }, [yt]);

  const togglePlay = () => {
    if (yt.state === "playing") yt.pause();
    else yt.play();
  };

  const scene = idx >= 0 ? SCENES[idx] : null;
  const prevScene = prev >= 0 && prev !== idx ? SCENES[prev] : null;

  return (
    <div
      ref={stageRef}
      className={`stage ${phase === "ended" ? "is-ended" : ""} ${yt.state === "paused" ? "is-paused" : ""}`}
      style={{ ["--beat-s" as string]: `${beatSec}s` }}
    >
      {/* ซ่อน player ของ YouTube ไว้ — ใช้แค่เสียงและเวลา */}
      <div
        id="yt-holder"
        aria-hidden
        style={{
          position: "fixed",
          right: 0,
          bottom: 0,
          width: 200,
          height: 200,
          opacity: 0.01,
          pointerEvents: "none",
          zIndex: -1,
          overflow: "hidden",
        }}
      />

      <AmbientParticles active={phase !== "idle"} />
      <Particles beatRef={beatRef} />

      {/* ช่อกุหลาบเรืองแสง — หน้ากล่องของขวัญเท่านั้น (ฉากจบมีของตัวเองใน SceneView) */}
      {phase === "idle" && <Bouquet />}

      {prevScene && (
        <SceneView
          key={`s${prev}`}
          index={prev}
          scene={prevScene}
          beatSec={beatSec}
          fill={fill}
          leaving
        />
      )}
      {scene && (
        <SceneView
          key={`s${idx}`}
          index={idx}
          scene={scene}
          beatSec={beatSec}
          fill={fill}
          ending={phase === "ended"}
          bouquet={idx === SCENES.length - 1}
        />
      )}

      <div className="vignette" />

      <GiftBox
        opened={phase !== "idle"}
        gone={phase === "show" || phase === "ended"}
        onOpen={handleOpen}
        ready={yt.state !== "loading"}
        caption={fill(CONFIG.boxCaption)}
        hint={CONFIG.boxHint}
        tip={CONFIG.boxTip}
        loading={CONFIG.boxLoading}
        ariaLabel={CONFIG.boxAriaLabel}
      />
      <div className={`gift-flash ${phase !== "idle" ? "go" : ""}`} />

      {(phase === "show" || phase === "ended" || phase === "idle") && (
        <div className="progress" style={phase === "idle" ? { visibility: "hidden" } : undefined}>
          <i ref={progressRef} />
        </div>
      )}

      {phase === "show" && !needSound && yt.state !== "error" && (
        <button
          className="ctrl"
          onClick={togglePlay}
          aria-label={yt.state === "playing" ? "หยุดชั่วคราว" : "เล่นต่อ"}
        >
          {yt.state === "playing" ? "❚❚" : "▶"}
        </button>
      )}

      {needSound && yt.state !== "error" && phase !== "idle" && (
        <button className="soundhint" onClick={() => yt.play()}>
          🔊 แตะเพื่อเปิดเพลง
        </button>
      )}

      {phase === "ended" && (
        <div className="memory-strip" aria-hidden="true">
          {PHOTOS.slice(0, 5).map((src, i) => (
            <figure
              key={src}
              style={{ ["--tilt" as string]: `${(i % 2 ? 1 : -1) * (2 + i * 1.5)}deg` }}
            >
              <img src={src} alt="" draggable={false} />
            </figure>
          ))}
        </div>
      )}

      {phase === "ended" && (
        <button className="replay" onClick={handleReplay}>
          {CONFIG.replayText}
        </button>
      )}
    </div>
  );
}
