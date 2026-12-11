# PROJECT MAP — Mouad Mennioui Portfolio (`portfolio`)

## Purpose
2-column editorial developer portfolio on a deep cavern background (`#0A0E14`) pairing crisp monospace/Cinzel typography with authentic Hollow Knight sprite animations, ornate dividers, and an interactive `⌘K` shell.

## Stack
- **Framework:** Next.js 14 (App Router), React 18, TypeScript (strict)
- **Typography & Styling:** `Inter`, `JetBrains Mono`, `@fontsource/cinzel` (Trajan-style display capitals), Tailwind CSS
- **Assets & Audio:** Curated sprite/audio assets under `public/` (`myla.gif`, `Hollow_Knight_Myla_Humming.mp3`, `assets/hk/`) plus Web Audio API flora shimmer (`lib/sound.ts`)

## Directory Structure
```text
portfolio/
├── app/
│   ├── icon.svg                                # Cinzel 'M' monogram + Lumafly gold spark vector favicon
│   ├── icon.png                                # 192x192 PNG fallback favicon for Google Search & legacy browsers
│   ├── apple-icon.png                          # 180x180 full-bleed Apple Touch icon
│   ├── layout.tsx                              # Inter, JetBrains Mono & Cinzel fonts, SEO metadata & Person JSON-LD
│   ├── globals.css                             # Cavern palette & keyframe animations (prefers-reduced-motion aware)
│   ├── robots.ts                               # Robots.txt directives pointing to mmouad.vercel.app sitemap
│   ├── sitemap.ts                              # Canonical XML sitemap entry
│   └── page.tsx                                # Top-level state (sound, ⌘K shell, certificate lightbox)
├── data/
│   └── portfolio.ts                            # Canonical profile, experience, projects, certifications & stack
├── lib/
│   ├── sound.ts                                # Web Audio API flora shimmer (`playFloraGlow`)
│   ├── useReducedMotion.ts                     # Shared prefers-reduced-motion hook for JS sprite loops
│   └── utils.ts                                # Tailwind class merging helper
└── components/
    ├── cavern/
    │   ├── TopLanternBar.tsx                   # Sticky header with infinite-scrolling Knight + Lumafly lamp
    │   ├── MylaSidebarWidget.tsx               # Sticky sidebar Myla (/myla.gif mining + Hollow_Knight_Myla_Humming.mp3 loop, myla-m0.png when startled)
    │   ├── HkOrnaments.tsx                     # Authentic fleur-top section dividers & Cinzel SectionTitle headers
    │   ├── RestingBench.tsx                    # Closing Dirtmouth bench + glowing flora footer (click opens shell)
    │   └── EditorialPortfolio.tsx              # Sticky sidebar (progress, Myla, contact) + Experience, Projects, OSS & Credentials
    └── terminal/
        └── CommandTerminal.tsx                 # Interactive ⌘K shell (whoami, ls, go, stack, certs, clickable contact)
```
