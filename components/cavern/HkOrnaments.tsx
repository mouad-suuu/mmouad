/* Hollow Knight-style typographic + ornament primitives (real fleur / divider sprites from the pack). */

/** Section divider: the game's ornate fleur flanked by fading hairlines. */
export function HkDivider() {
  return (
    <div className="my-16 flex items-center gap-4" role="separator" aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-700/70" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/hk/fleur-top.png"
        alt=""
        className="animate-fleur-breathe h-9 w-auto opacity-80"
      />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-700/70" />
    </div>
  );
}

/** Section title in the game's Trajan-style capitals, underlined by the pause-menu divider sprite. */
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-[19px] font-medium uppercase tracking-[0.24em] text-ivory">
        {children}
      </h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/hk/divider-line.png"
        alt=""
        className="mt-2.5 h-1.5 w-52 max-w-full opacity-70"
      />
    </div>
  );
}
