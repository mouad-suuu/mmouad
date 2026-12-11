"use client";

import { useState } from "react";
import { playFloraGlow } from "@/lib/sound";

interface RestingBenchProps {
  soundEnabled: boolean;
  onBenchClick: () => void;
}

const PLANTS = [
  { id: "p1", left: "8%", src: "/assets/hk/mushroom-1.png", h: 34, mush: true },
  { id: "p2", left: "17%", src: "/assets/hk/grass-1.png", h: 28, mush: false },
  { id: "p3", left: "79%", src: "/assets/hk/grass-2.png", h: 28, mush: false },
  { id: "p4", left: "87%", src: "/assets/hk/mushroom-1.png", h: 30, mush: true },
];

/** Closing scene: the Dirtmouth bench + lamp. The only place the glowing flora live now. */
export default function RestingBench({ soundEnabled, onBenchClick }: RestingBenchProps) {
  const [lit, setLit] = useState<Record<string, boolean>>({});
  const [lampLit, setLampLit] = useState(false);

  return (
    <div className="relative mt-4 h-28 w-full select-none">
      {PLANTS.map((p, i) => {
        const on = !!lit[p.id];
        return (
          <div
            key={p.id}
            style={{ left: p.left }}
            onMouseEnter={() => {
              setLit((s) => ({ ...s, [p.id]: true }));
              playFloraGlow(soundEnabled, i);
            }}
            onMouseLeave={() => setLit((s) => ({ ...s, [p.id]: false }))}
            className="absolute bottom-5 z-10 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full transition-opacity duration-300"
              style={{
                opacity: on ? 1 : p.mush ? 0.14 : 0,
                background: p.mush
                  ? "radial-gradient(circle, rgba(254,240,138,0.45) 0%, rgba(94,234,212,0.2) 48%, transparent 75%)"
                  : "radial-gradient(circle, rgba(124,196,250,0.34) 0%, transparent 70%)",
              }}
            />
            {on && (
              <span className="animate-spore-rise pointer-events-none absolute -top-2 left-2 h-1.5 w-1.5 rounded-full bg-amber-100/90 shadow-[0_0_6px_rgba(254,240,138,0.9)]" />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt=""
              style={{
                height: p.h,
                filter: on
                  ? p.mush
                    ? "brightness(1.42) saturate(1.25) drop-shadow(0 0 9px rgba(254,240,138,0.7))"
                    : "brightness(1.35) drop-shadow(0 0 8px rgba(124,196,250,0.6))"
                  : "brightness(0.74)",
                transition: "filter 260ms ease",
              }}
              className="relative w-auto object-contain"
            />
          </div>
        );
      })}

      <button
        type="button"
        onClick={onBenchClick}
        onMouseEnter={() => {
          setLampLit(true);
          playFloraGlow(soundEnabled, 4);
        }}
        onMouseLeave={() => setLampLit(false)}
        title="Rest at the bench (opens the shell)"
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer items-end gap-2"
      >
        <div
          className="pointer-events-none absolute -top-8 left-1/2 h-28 w-36 -translate-x-1/2 rounded-full transition-opacity duration-300"
          style={{
            opacity: lampLit ? 1 : 0.5,
            background:
              "radial-gradient(circle, rgba(232,178,93,0.38) 0%, rgba(232,178,93,0.08) 55%, transparent 78%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/hk/lamp.png" alt="" className="relative h-20 w-auto object-contain opacity-90" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/hk/bench.png"
          alt="Rest at the bench"
          className="relative h-11 w-auto object-contain transition-all duration-300"
          style={{
            filter: lampLit
              ? "brightness(1.25) drop-shadow(0 0 10px rgba(232,178,93,0.55))"
              : "brightness(0.95)",
          }}
        />
      </button>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-repeat-x opacity-85"
        style={{
          backgroundImage: "url(/assets/hk/floor.png)",
          backgroundSize: "auto 24px",
          maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      />
    </div>
  );
}
