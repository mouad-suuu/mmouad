"use client";

import { useEffect, useState } from "react";
import { Terminal, Volume2, VolumeX } from "lucide-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface TopLanternBarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenTerminal: () => void;
}

const KNIGHT_FRAMES = [
  "/assets/hk/knight-walk-1.png",
  "/assets/hk/knight-walk-2.png",
  "/assets/hk/knight-walk-3.png",
  "/assets/hk/knight-walk-4.png",
];

export default function TopLanternBar({
  soundEnabled,
  onToggleSound,
  onOpenTerminal,
}: TopLanternBarProps) {
  const [frame, setFrame] = useState(0);
  const reduced = useReducedMotion();

  // Smooth 8fps Knight walking animation
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % KNIGHT_FRAMES.length);
    }, 125);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-cavern/[0.97] backdrop-blur-md shadow-[0_6px_20px_rgba(10,14,20,0.85)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-5 px-5 sm:px-8">
        {/* Clean personal mark (no copycat domain naming) */}
        <a
          href="#"
          className="shrink-0 font-display text-[13px] font-medium uppercase tracking-[0.22em] text-ivory/90 transition-colors hover:text-soul"
        >
          M. Mennioui
        </a>

        {/* Infinite-scrolling Dirtmouth treadmill with The Knight walking forward */}
        <div
          aria-hidden="true"
          className="relative hidden h-12 flex-1 overflow-hidden sm:block"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          {/* Slowly drifting background props (lamps & grass silhouettes) */}
          <div className="animate-bg-prop-scroll pointer-events-none absolute inset-y-0 left-0 flex w-[200%] items-end pb-2 opacity-30">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="relative flex h-full w-1/2 items-end justify-around"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/hk/lamp.png"
                  alt=""
                  className="h-9 w-auto object-contain"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/hk/grass-1.png"
                  alt=""
                  className="h-4 w-auto object-contain"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/hk/mushroom-1.png"
                  alt=""
                  className="h-4 w-auto object-contain"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/hk/lamp.png"
                  alt=""
                  className="h-9 w-auto object-contain"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/hk/grass-2.png"
                  alt=""
                  className="h-4 w-auto object-contain"
                />
              </div>
            ))}
          </div>

          {/* Infinitely scrolling cobblestone ground strip */}
          <div
            className="animate-ground-scroll pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-repeat-x opacity-85"
            style={{
              backgroundImage: "url(/assets/hk/floor.png)",
              backgroundSize: "224px 12px",
            }}
          />

          {/* The Knight — walking forward continuously in place with warm Lumafly Lantern glow */}
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2">
            <div className="relative flex items-center">
              <span
                className="pointer-events-none absolute -right-3 top-1.5 h-5 w-5 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(252,211,77,0.95) 0%, rgba(232,178,93,0.3) 55%, rgba(232,178,93,0) 100%)",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={KNIGHT_FRAMES[frame]}
                alt=""
                width={20}
                height={34}
                className="h-8 w-auto object-contain drop-shadow-[0_0_6px_rgba(232,178,93,0.45)]"
                style={{ transform: "scaleX(-1)" }}
              />
            </div>
          </div>
        </div>

        {/* Minimal utility controls */}
        <div className="ml-auto flex shrink-0 items-center gap-2 font-mono text-xs text-mist">
          <button
            type="button"
            onClick={onToggleSound}
            title={
              soundEnabled
                ? "Mute Myla's humming & flora sounds"
                : "Enable Myla's humming & flora sounds"
            }
            className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-1.5 rounded border px-2 py-1 transition-colors sm:min-h-0 sm:min-w-0 ${
              soundEnabled
                ? "border-lantern/40 bg-lantern/10 text-lantern"
                : "border-slate-800 text-mist-dim hover:border-slate-700 hover:text-mist"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden md:inline text-[11px]">
              {soundEnabled ? "audio on" : "audio"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open interactive shell (Ctrl+K)"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-1.5 rounded border border-slate-800 px-2 py-1 text-[11px] text-mist transition-colors hover:border-soul/50 hover:text-soul sm:min-h-0 sm:min-w-0"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden md:inline">⌘K</span>
          </button>
        </div>
      </div>
    </header>
  );
}
