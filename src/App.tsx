import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CONFIG, SCENES } from "./config";
import { useYouTube } from "./hooks/useYouTube";
import GiftBox from "./components/GiftBox";
import Particles from "./components/Particles";
import SceneView from "./components/SceneView";

type Phase = "idle" | "opening" | "show" | "ended";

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

const params = new URLSearchParams(window.location.search);
const TO = params.get("to")?.trim() || CONFIG.to;
const FROM = params.get("from")?.trim() || CONFIG.from;
const OFFSET = Number(params.get("offset") ?? CONFIG.beatOffset) || 0;

const fill = (s: string) =>
  s.replace(/\{to\}/g, TO).replace(/\{from\}/g, FROM);

function AmbientParticles({ phase }: { phase: Phase }) {
  const [particles, setParticles] = useState<AmbientParticle[]>([]);
  useEffect(() => {
    if (phase === "idle") {
      setParticles([]);
      return;
    }
    const newParticles: AmbientParticle[] = [];
    for (let i = 0; i < 18; i++) {
      newParticles.push({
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
    setParticles(newParticles);
  }, [phase]);
  if (phase === "idle") return null;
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

export default function App() {
  const yt = useYouTube(CONFIG.youtubeId, "yt-holder");

  const [phase, setPhase] = useState<Phase>("idle");
  const [idx, setIdx] = useState(-1);
  const [prev, setPrev] = useState(-1);
  const [needSound, setNeedSound] = useState(false);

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

  const beatSec = 60 / CONFIG.bpm;
  const barSec = beatSec * CONFIG.beatsPerBar;

  const starts = useMemo(() => {
    let t = CONFIG.startBar * barSec + OFFSET;
    return SCENES.map((s) => {
      const st = t;
      t += s.bars * barSec;
      return st;
    });
  }, [barSec]);

  const setPhaseBoth = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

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
        t = ytT + Math.min(0.25, (now - lastYtPerf.current) / 1000);
        fallbackStart.current = null;
      } else {
        lastYt.current = -1;
        if (
          fallbackStart.current !== null &&
          st !== "paused" &&
          st !== "ended"
        ) {
          t = (now - fallbackStart.current) / 1000;
        }
      }
      lastT.current = t;

      const ph = phaseRef.current;
      const stage = stageRef.current;

      let env = 0;
      if (ph !== "idle" && st !== "paused" && t > 0) {
        const b = (t - OFFSET) / beatSec;
        const bi = Math.floor(b);
        const frac = b - bi;
        const strong = ((bi % CONFIG.beatsPerBar) + CONFIG.beatsPerBar) %
          CONFIG.beatsPerBar === 0
          ? 1
          : 0.5;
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
          prevTimer.current = window.setTimeout(() => setPrev(-1), 1300);
        }
        if (ph === "opening" && i >= 0) setPhaseBoth("show");
        if (
          ph === "show" &&
          (st === "ended" || t >= CONFIG.duration + 0.5)
        ) {
          setPhaseBoth("ended");
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [starts, beatSec]);

  useEffect(() => {
    if (yt.state === "ready" && phaseRef.current === "opening") yt.play();
    if (yt.state === "playing") setNeedSound(false);
  }, [yt.state]);

  const handleOpen = useCallback(() => {
    if (phaseRef.current !== "idle") return;
    setPhaseBoth("opening");
    yt.play();

    window.setTimeout(() => {
      if (yt.stateRef.current !== "playing" && fallbackStart.current === null) {
        fallbackStart.current = performance.now();
        setNeedSound(true);
      }
    }, 4500);
  }, [yt]);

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
      className="stage"
      style={{ ["--beat-s" as string]: `${beatSec}s` }}
    >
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

      <AmbientParticles phase={phase} />
      <Particles beatRef={beatRef} />

      {prevScene && (
        <SceneView
          key={`p${prev}`}
          scene={prevScene}
          beatSec={beatSec}
          fill={fill}
          leaving
        />
      )}
      {scene && (
        <SceneView
          key={`c${idx}`}
          scene={scene}
          beatSec={beatSec}
          fill={fill}
        />
      )}

      <div className="vignette" />

      <GiftBox
        opened={phase !== "idle"}
        gone={phase === "show" || phase === "ended"}
        onOpen={handleOpen}
        caption={fill(CONFIG.boxCaption)}
        hint={CONFIG.boxHint}
        tip={CONFIG.boxTip}
      />
      <div className={`gift-flash ${phase !== "idle" ? "go" : ""}`} />

      {(phase === "show" || phase === "ended") && (
        <div className="progress">
          <i ref={progressRef} />
        </div>
      )}
      {phase === "idle" && (
        <div className="progress" style={{ visibility: "hidden" }}>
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
        <button className="replay" onClick={handleReplay}>
          {CONFIG.replayText}
        </button>
      )}
    </div>
  );
}
