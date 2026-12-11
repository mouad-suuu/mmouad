export type ProjectCategory = "all" | "ai-infra" | "systems" | "full-stack";

export interface StoreLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  visibility: "open-source" | "freelance";
  tagline: string;
  headlineMetric: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  storeLinks?: StoreLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
  storeLinks?: StoreLink[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image?: string;
  url?: string;
  category: "AI & ML" | "Systems & Backend" | "Management";
}

export const PROFILE = {
  name: "Mouad Mennioui",
  handle: "mouad@1337",
  role: "AI Infrastructure, Systems & Full-Stack Web",
  passionTagline:
    "Software enthusiast obsessed with how systems work under the hood — from Linux kernels and custom SQL engines to local LLMs and production web apps.",
  location: "Morocco",
  school: "1337 Coding School (42 Network)",
  email: "moad.menniui@gmail.com",
  githubUrl: "https://github.com/mouad-suuu",
  linkedinUrl: "https://www.linkedin.com/in/mouad-mennioui-040477264/",
  praxisUrl: "https://github.com/Praxis1337",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "kernelmap",
    slug: "kernelMap",
    title: "kernelMap",
    category: "systems",
    categoryLabel: "Systems & Full-Stack",
    visibility: "open-source",
    tagline:
      "Interactive visual explorer and DWARF/BTF verifier for large C codebases and the Linux kernel.",
    headlineMetric: "1,049/1,049 Linux 7.4 DWARF structs verified · 447 syscalls indexed",
    summary:
      "Parses C headers with libclang into a searchable SQLite/FTS5 knowledge base, renders struct relationships as interactive ER diagrams (FastAPI + React), and independently cross-checks indexed kernel structs against compiled ELF DWARF debug info.",
    highlights: [
      "Header-first libclang AST indexer with exact anonymous union/struct bit-offset flattening",
      "Independent ELF DWARF/BTF cross-checker verifying 1,049/1,049 structs with 0 mismatches",
    ],
    stack: ["Python", "libclang", "FastAPI", "SQLite FTS5", "React", "TypeScript"],
    githubUrl: "https://github.com/mouad-suuu/kernelMap",
  },
  {
    id: "codebase-rag",
    slug: "codebase-rag",
    title: "codebase-rag",
    category: "ai-infra",
    categoryLabel: "AI Infrastructure",
    visibility: "open-source",
    tagline:
      "Local Retrieval-Augmented Generation engine that indexes and answers technical questions over any source-code repository.",
    headlineMetric: "Code-aware BM25S retrieval · local Qwen3-0.6B · Recall@k evaluation",
    summary:
      "Repository-agnostic RAG pipeline built to retrieve and reason over fast-moving codebases without fine-tuning. Combines language-aware chunking, code-identifier BM25S search, and local Qwen3-0.6B inference — benchmarked on vLLM.",
    highlights: [
      "Language-aware boundary chunking preserving exact character-level offsets",
      "Code-aware BM25S lexical index decomposing camelCase, PascalCase, and snake_case identifiers",
    ],
    stack: ["Python", "BM25S", "Qwen3-0.6B", "PyTorch", "Fire CLI"],
    githubUrl: "https://github.com/mouad-suuu/codebase-rag",
  },
  {
    id: "13sql",
    slug: "13SQL",
    title: "13SQL",
    category: "systems",
    categoryLabel: "Database Internals",
    visibility: "open-source",
    tagline:
      "Self-contained, serverless SQL database engine built from scratch in C and C++ with Praxis1337 (#1 contributor).",
    headlineMetric: "#1 contributor · Custom SQL Parser, Query Planner & Persistent Storage",
    summary:
      "Embedded single-file relational database shipping as both a C static library (lib13sql.a) and an interactive SQL CLI. Designed the AST, SQL parser, query planner, and persistent schema catalog connecting parsed queries to the storage engine.",
    highlights: [
      "Designed the tagged-union AST, parser, query planner, and persistent schema catalog",
    ],
    stack: ["C", "C++", "SQL Internals", "Buffer Pool"],
    githubUrl: "https://github.com/Praxis1337/13SQL",
  },
  {
    id: "pacman-rl-arena",
    slug: "pacman-rl-arena",
    title: "pacman-rl-arena",
    category: "ai-infra",
    categoryLabel: "AI / Reinforcement Learning",
    visibility: "open-source",
    tagline:
      "Custom Pac-Man game engine and PyTorch reinforcement-learning arena training a CNN+GRU neural agent.",
    headlineMetric: "PyTorch ResNet CNN + GRU(128) · BPTT-PPO + Imitation Learning",
    summary:
      "Built a headless and rendered Pygame arcade engine paired with a Gymnasium-style RL arena, combining imitation learning warm-start, truncated BPTT-PPO training, and fixed-seed evaluation telemetry.",
    highlights: [
      "ResNet-style spatial CNN encoder fused with 65 engineered features and GRU(128)",
      "Truncated BPTT-PPO updates with GAE and behavioral cloning warm-start",
    ],
    stack: ["Python", "PyTorch", "PPO", "CNN + GRU", "Pygame"],
    githubUrl: "https://github.com/mouad-suuu/pacman-rl-arena",
  },
  {
    id: "sauron",
    slug: "Sauron",
    title: "Sauron",
    category: "systems",
    categoryLabel: "Systems · Rust",
    visibility: "open-source",
    tagline:
      "Security, privacy, and daily workflow companion for Linux workstations built in Rust for 1337 Rabat (#2 contributor).",
    headlineMetric: "#2 contributor · Native Linux x86_64 Rust",
    summary:
      "A fast native Rust workstation companion engineered with Praxis1337 to streamline Linux security hygiene and daily developer workflows.",
    highlights: ["Native Linux x86_64 binary written in Rust 1.88+"],
    stack: ["Rust", "Linux x86_64", "Security"],
    githubUrl: "https://github.com/Praxis1337/Sauron",
  },
  {
    id: "mepassword",
    slug: "mepassword-api",
    title: "mepassword-api",
    category: "full-stack",
    categoryLabel: "Security · Full-Stack Web",
    visibility: "open-source",
    tagline:
      "Zero-knowledge password manager (Next.js API + Browser Extension) with client-side RSA-4096 / AES-256 encryption.",
    headlineMetric: "RSA-4096 + AES-256 · Replay-Attack Protection",
    summary:
      "Client-side zero-knowledge encryption where plaintext never reaches the server, protected by signed headers and 5-minute replay windows.",
    highlights: ["Client-side RSA-4096 / AES-256 encryption and replay-attack middleware"],
    stack: ["Next.js", "TypeScript", "WebCrypto", "Browser Extension"],
    githubUrl: "https://github.com/mouad-suuu/mepassword-api",
  },
  {
    id: "42-reddit",
    slug: "42-reddit",
    title: "42-reddit",
    category: "full-stack",
    categoryLabel: "Full-Stack Web",
    visibility: "open-source",
    tagline:
      "Community, Markdown guide hub, and real-time campus peer-discovery platform for 42 Network students.",
    headlineMetric: "42 Intra OAuth · Redis API Caching · Bun",
    summary:
      "Centralizes project discussions, peer-written guides, and live campus peer discovery for 42 Network students.",
    highlights: ["42 Intra OAuth + Redis caching layer on Next.js, Bun, Prisma & PostgreSQL"],
    stack: ["Next.js", "TypeScript", "Bun", "Prisma", "Redis"],
    githubUrl: "https://github.com/mouad-suuu/42-reddit",
  },
  {
    id: "disksizer",
    slug: "DiskSizer",
    title: "DiskSizer",
    category: "systems",
    categoryLabel: "Systems · Go CLI",
    visibility: "open-source",
    tagline:
      "Fast parallel terminal disk usage analyzer and interactive TUI written in Go with directory caching.",
    headlineMetric: "Concurrent Go Traversal · Interactive TUI",
    summary:
      "A gdu-inspired terminal disk analyzer built in Go with parallel directory traversal and scan caching.",
    highlights: ["Concurrent Go directory walker with interactive TUI"],
    stack: ["Go", "Concurrency", "TUI", "Linux CLI"],
    githubUrl: "https://github.com/mouad-suuu/DiskSizer",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "bztamy",
    role: "Freelance AI Infrastructure & Backend Engineer",
    organization: "Bztamy",
    period: "2026 – Present",
    location: "Morocco",
    storeLinks: [
      { label: "App Store", url: "https://apps.apple.com/us/app/bztamy/id6788555858" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.bzta.my" },
    ],
    bullets: [
      "Built the production backend for a Moroccan personal-finance mobile app (TypeScript, Next.js, PostgreSQL/Prisma, Redis), supporting user accounts, expense tracking, savings groups, and AI workflows with secure token rotation and API rate limiting.",
      "Engineered a voice-to-expense AI pipeline for Moroccan Darija so users can log transactions by speaking: benchmarked 9 speech-recognition models and applied INT8 quantization (15x faster inference, 85% less memory) with structured LLM extraction.",
      "Built an Arabic/French legal search and Q&A engine (RAG) over 12,679 Moroccan government gazettes (1912–2026), combining multi-engine OCR ingestion with hybrid vector retrieval and reranking (FastAPI, pgvector, BGE-M3).",
    ],
    tags: ["Python", "INT8 ASR", "RAG", "PostgreSQL", "Redis", "TypeScript"],
  },
  {
    id: "freelance",
    role: "Freelance Full-Stack & Mobile Engineer",
    organization: "Rézaly & AFood",
    period: "2025 – 2026",
    location: "Remote",
    storeLinks: [
      { label: "Rézaly iOS", url: "https://apps.apple.com/us/app/rezaly/id6764468231" },
      { label: "Rézaly Android", url: "https://play.google.com/store/apps/details?id=com.rezalyusers.app" },
      { label: "Rézaly Pro iOS", url: "https://apps.apple.com/us/app/rezaly-pro/id6764472724" },
      { label: "Rézaly Pro Android", url: "https://play.google.com/store/apps/details?id=com.rezalyproviders.app" },
    ],
    bullets: [
      "Rézaly: Solo-built and published a two-app beauty salon booking and management platform (client app + salon Pro POS app) to both the App Store and Google Play, powering salon discovery, real-time booking conflict prevention, and push notifications (React Native, Expo, TypeScript, Firebase).",
      "AFood: Built a private 4-app food delivery suite (customer ordering, delivery driver tracking, kitchen POS thermal receipt printing, and daily sales reporting) with real-time order synchronization across mobile and Sunmi restaurant terminals.",
    ],
    tags: ["React Native", "TypeScript", "Expo", "FCM/APNs", "POS SDK"],
  },
  {
    id: "fevertokens",
    role: "Full-Stack Developer Intern",
    organization: "FeverTokens",
    period: "Jul – Dec 2024",
    location: "Paris (Remote)",
    bullets: [
      "Built and shipped production web features in Next.js and TypeScript for a Paris-based Web3 platform.",
      "Delivered sub-50ms full-text search by integrating MeiliSearch across MongoDB, DynamoDB, and Prisma backends.",
    ],
    tags: ["Next.js 14", "TypeScript", "MeiliSearch", "MongoDB", "DynamoDB", "Prisma"],
  },
  {
    id: "near",
    role: "NEAR Protocol Track — 3rd Place ($5,000)",
    organization: "Devpost Hackathon",
    period: "Nov 2024",
    location: "Remote",
    bullets: [
      "Placed 3rd out of global submissions in the NEAR Protocol track by building the React Native mobile app and integrating Whisper voice-to-text workflows.",
    ],
    tags: ["React Native", "Whisper", "Hackathon Winner"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nvidia-rag",
    title: "Building RAG Agents with LLMs",
    issuer: "NVIDIA",
    date: "Nov 2026",
    url: "https://learn.nvidia.com/certificates?id=62qnqyQYR2uSTjl5GxqJ8A",
    category: "AI & ML",
  },
  {
    id: "nvidia-llm",
    title: "Rapid Application Development with Large Language Models (LLMs)",
    issuer: "NVIDIA",
    date: "Oct 2026",
    url: "https://learn.nvidia.com/certificates?id=gOZj3p8ATPeSYKuBWo2yAw",
    category: "AI & ML",
  },
  {
    id: "google-pm",
    title: "Google Project Management Professional Certificate",
    issuer: "Google (Coursera)",
    date: "Aug 2024",
    url: "https://coursera.org/share/ce332834c9212738c278df0b17220cb5",
    category: "Management",
  },
  {
    id: "bootdev-docker",
    title: "Learn Docker",
    issuer: "Boot.dev",
    date: "2024",
    image: "/bootdev_Docker.png",
    category: "Systems & Backend",
  },
  {
    id: "bootdev-http",
    title: "Learn HTTP Clients & Networking",
    issuer: "Boot.dev",
    date: "2024",
    image: "/bootdev_HTTP.png",
    category: "Systems & Backend",
  },
  {
    id: "bootdev-js",
    title: "Learn JavaScript",
    issuer: "Boot.dev",
    date: "2024",
    image: "/bootdev_javascript.png",
    category: "Systems & Backend",
  },
];

export const STACK_GROUPS = [
  {
    title: "AI Infrastructure & ML",
    items: [
      "PyTorch",
      "RAG Pipelines (BM25S / pgvector)",
      "INT8 ASR Quantization",
      "RL (BPTT-PPO)",
      "Imitation Learning",
      "PaddleOCR / VLM",
      "FastAPI",
    ],
  },
  {
    title: "Systems & Databases",
    items: [
      "C",
      "C++",
      "Rust",
      "Go",
      "Linux (libclang / DWARF)",
      "SQL Internals",
      "PostgreSQL",
      "Redis",
      "SQLite FTS5",
      "Docker",
    ],
  },
  {
    title: "Full-Stack Web & Mobile",
    items: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Prisma",
      "React Native",
      "Expo",
      "CI/CD",
    ],
  },
];
