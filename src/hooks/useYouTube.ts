import { useCallback, useEffect, useRef, useState } from "react";

/**
 * โหลด YouTube IFrame API และควบคุมเพลงแบบซ่อนไว้
 * (player จริงเป็น iframe ขนาด 200px โปร่งแสงที่มุมจอ)
 */

interface YTPlayer {
  destroy: () => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
}

interface YTPlayerState {
  PLAYING: number;
  PAUSED: number;
  ENDED: number;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, unknown>;
      events: {
        onReady: () => void;
        onStateChange: (event: { data: number }) => void;
        onError: () => void;
      };
    },
  ) => YTPlayer;
  PlayerState: YTPlayerState;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

function loadApi(): Promise<void> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<void>((resolve, reject) => {
    if (window.YT && window.YT.Player) {
      resolve();
      return;
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      apiPromise = null;
      reject(new Error("YouTube API failed to load"));
    };
    document.head.appendChild(s);
  });
  return apiPromise;
}

export type YTState = "idle" | "loading" | "ready" | "playing" | "paused" | "ended" | "error";

export function useYouTube(videoId: string, containerId: string) {
  const playerRef = useRef<YTPlayer | null>(null);
  const stateRef = useRef<YTState>("loading");
  const [state, setState] = useState<YTState>("loading");

  const update = (s: YTState) => {
    stateRef.current = s;
    setState(s);
  };

  useEffect(() => {
    let cancelled = false;
    // ถ้า 12 วิแล้วยังไม่พร้อม ให้เปิดกล่องได้โดยไม่มีเพลง (และไม่ให้เพลงแทรกมาทีหลัง)
    const giveUp = window.setTimeout(() => {
      if (stateRef.current !== "loading") return;
      cancelled = true;
      try {
        playerRef.current?.destroy?.();
      } catch {
        // ไม่ต้องสนใจ
      }
      playerRef.current = null;
      update("error");
    }, 12000);
    loadApi()
      .then(() => {
        if (cancelled) return;
        const host = document.getElementById(containerId);
        if (!host || !window.YT) return;
        host.innerHTML = "";
        const target = document.createElement("div");
        host.appendChild(target);
        playerRef.current = new window.YT.Player(target, {
          videoId,
          width: "200",
          height: "200",
          playerVars: {
            playsinline: 1,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            origin: window.location.origin.startsWith("http") ? window.location.origin : undefined,
          },
          events: {
            onReady: () => update("ready"),
            onStateChange: (e: { data: number }) => {
              const S = window.YT?.PlayerState;
              if (!S) return;
              if (e.data === S.PLAYING) update("playing");
              else if (e.data === S.PAUSED) update("paused");
              else if (e.data === S.ENDED) update("ended");
              // buffering / cued: คงสถานะเดิมไว้
            },
            onError: () => update("error"),
          },
        });
      })
      .catch(() => update("error"));

    return () => {
      cancelled = true;
      window.clearTimeout(giveUp);
      try {
        playerRef.current?.destroy?.();
      } catch {
        // player อาจถูกทำลายไปแล้ว — ไม่ต้องสนใจ
      }
      playerRef.current = null;
      const host = document.getElementById(containerId);
      if (host) host.innerHTML = "";
    };
  }, [videoId, containerId]);

  const play = useCallback(() => {
    try {
      playerRef.current?.setVolume?.(100);
      playerRef.current?.unMute?.();
      playerRef.current?.playVideo?.();
    } catch {
      // ignore errors
    }
  }, []);

  const pause = useCallback(() => {
    try {
      playerRef.current?.pauseVideo?.();
    } catch {
      // ignore errors
    }
  }, []);

  const restart = useCallback(() => {
    try {
      playerRef.current?.seekTo?.(0, true);
      playerRef.current?.playVideo?.();
    } catch {
      // ignore errors
    }
  }, []);

  const getTime = useCallback((): number => {
    try {
      return playerRef.current?.getCurrentTime?.() ?? 0;
    } catch {
      return 0;
    }
  }, []);

  return { state, stateRef, play, pause, restart, getTime };
}
