"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface MylaSidebarWidgetProps {
  soundEnabled: boolean;
}

const SHY_RADIUS = 115;

export default function MylaSidebarWidget({ soundEnabled }: MylaSidebarWidgetProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const reduced = useReducedMotion();
  const [isShy, setIsShy] = useState(false);
  const [sparkKey, setSparkKey] = useState(0);

  const singing = !isShy && !reduced;
  const shouldPlayRef = useRef(singing && soundEnabled);
  shouldPlayRef.current = singing && soundEnabled;

  // Preload static idle pose & animated GIF on mount so state swaps never flicker.
  useEffect(() => {
    ["/assets/hk/myla-m0.png", "/myla.gif"].forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  // Initialize Myla's real humming loop, autoplay unlock listeners, and visibility pause.
  useEffect(() => {
    const audio = new window.Audio("/Hollow_Knight_Myla_Humming.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.35;
    audioRef.current = audio;

    const detachUnlock = () => {
      window.removeEventListener("pointerdown", tryUnlock);
      window.removeEventListener("keydown", tryUnlock);
    };

    const tryUnlock = () => {
      if (!shouldPlayRef.current || document.hidden) return;
      if (!audio.paused) {
        detachUnlock();
        return;
      }
      audio.play().catch(() => {});
    };

    const onVisibility = () => {
      if (document.hidden) {
        audio.pause();
      } else if (shouldPlayRef.current) {
        audio.play().catch(() => {});
      }
    };

    audio.addEventListener("playing", detachUnlock, { once: true });
    window.addEventListener("pointerdown", tryUnlock, { passive: true });
    window.addEventListener("keydown", tryUnlock, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (shouldPlayRef.current && !document.hidden) {
      audio.play().catch(() => {});
    }

    return () => {
      detachUnlock();
      audio.removeEventListener("playing", detachUnlock);
      document.removeEventListener("visibilitychange", onVisibility);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  // Sync audio playback directly with singing & mute state.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (singing && soundEnabled && !document.hidden) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [singing, soundEnabled]);

  // Detect cursor proximity anywhere near Myla so she pauses & goes quiet when approached.
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = rootRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(
        e.clientX - (r.left + r.width * 0.38),
        e.clientY - (r.top + r.height * 0.55)
      );
      setIsShy(d < SHY_RADIUS);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Periodic crystal impact spark synced while Myla is mining & singing.
  useEffect(() => {
    if (!singing) return;
    const id = window.setInterval(() => {
      setSparkKey((k) => k + 1);
    }, 1850);
    return () => window.clearInterval(id);
  }, [singing]);

  return (
    <div ref={rootRef} className="relative h-24 w-full select-none" aria-hidden="true">
      <div className="absolute bottom-2.5 left-2 flex items-end">
        <div className="relative flex h-20 w-24 items-end justify-center">
          <div
            className="pointer-events-none absolute -top-2 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full transition-opacity duration-300"
            style={{
              opacity: singing ? 0.8 : 0.28,
              background:
                "radial-gradient(circle, rgba(252,211,77,0.35) 0%, rgba(232,178,93,0.08) 55%, transparent 75%)",
            }}
          />
          {singing && (
            <>
              <span className="animate-note-float pointer-events-none absolute -top-1 right-2 font-serif text-sm text-lantern">
                ♪
              </span>
              <span
                style={{ animationDelay: "0.95s" }}
                className="animate-note-float pointer-events-none absolute -top-3 left-3 font-serif text-xs text-soul"
              >
                ♫
              </span>
            </>
          )}
          {isShy && (
            <span className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-slate-700/80 bg-cavern/90 px-1.5 py-0.5 font-mono text-[9px] text-mist">
              ...
            </span>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={singing ? "/myla.gif" : "/assets/hk/myla-m0.png"}
            alt=""
            width={241}
            height={186}
            className="relative h-20 w-auto object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.75)]"
          />
        </div>

        {/* Crystal vein Myla is mining */}
        <div className="relative -ml-3 mb-0.5">
          {sparkKey > 0 && singing && (
            <span
              key={sparkKey}
              className="animate-spark-pop pointer-events-none absolute left-1 top-2 h-2 w-2 rounded-full bg-pink-200 shadow-[0_0_10px_rgba(244,114,182,0.95)]"
            />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/hk/crystal-ore.png"
            alt=""
            className="relative h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(244,114,182,0.35)]"
          />
        </div>
      </div>

      {/* Ground line only (no boxed background) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-repeat-x opacity-70"
        style={{
          backgroundImage: "url(/assets/hk/floor.png)",
          backgroundSize: "auto 12px",
          maskImage: "linear-gradient(to right, black 0%, black 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 70%, transparent 100%)",
        }}
      />
    </div>
  );
}
