"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  type CertificationItem,
  type StoreLink,
} from "@/data/portfolio";
import TopLanternBar from "./TopLanternBar";
import MylaSidebarWidget from "./MylaSidebarWidget";
import RestingBench from "./RestingBench";
import { HkDivider, SectionTitle } from "./HkOrnaments";

interface EditorialPortfolioProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onPreviewCert: (cert: CertificationItem) => void;
  onOpenTerminal: () => void;
}

const SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "open-source", label: "Open Source" },
  { id: "credentials", label: "Credentials" },
];

function StoreLinkRow({
  links,
  className = "",
}: {
  links: StoreLink[];
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      {links.map((store) => (
        <a
          key={store.url}
          href={store.url}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-0.5 font-mono text-xs text-soul underline decoration-soul/35 underline-offset-4 transition-colors hover:decoration-soul"
        >
          <span>{store.label}</span>
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
    </div>
  );
}

export default function EditorialPortfolio({
  soundEnabled,
  onToggleSound,
  onPreviewCert,
  onOpenTerminal,
}: EditorialPortfolioProps) {
  const [activeSection, setActiveSection] = useState("experience");
  const [scrollPct, setScrollPct] = useState(0);

  // Live reading progress & active section tracker for the sticky left sidebar
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(
        Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
      );

      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.38) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const mainCerts = CERTIFICATIONS.filter((c) => c.issuer !== "Boot.dev");
  const bootdevCerts = CERTIFICATIONS.filter((c) => c.issuer === "Boot.dev");

  const featuredProjects = PROJECTS.filter((p) =>
    ["kernelmap", "codebase-rag", "13sql", "pacman-rl-arena"].includes(p.id)
  );

  const openSourceRepos = PROJECTS.filter((p) =>
    ["sauron", "mepassword", "42-reddit", "disksizer"].includes(p.id)
  );

  return (
    <div className="min-h-screen bg-cavern text-ivory">
      <TopLanternBar
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onOpenTerminal={onOpenTerminal}
      />

      {/* Mobile & Tablet Sticky Section Jump Bar */}
      <nav
        aria-label="Mobile section navigation"
        className="sticky top-14 z-30 border-b border-slate-800/80 bg-cavern/95 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1 overflow-x-auto px-4 sm:gap-2 sm:px-8">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`shrink-0 border-b-2 px-1.5 py-2.5 font-mono text-[11px] transition-colors sm:px-2 sm:text-xs ${
                  isActive
                    ? "border-soul font-medium text-soul"
                    : "border-transparent text-mist-dim hover:text-mist"
                }`}
              >
                {sec.label}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[310px_1fr] lg:gap-16 lg:pt-12">
        {/* ============================================================
            LEFT STICKY SIDEBAR — Identity, Progress, Myla & Contact
           ============================================================ */}
        <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100dvh-5.5rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
          <div>
            <h1 className="font-display text-[30px] font-bold uppercase leading-[1.1] tracking-[0.08em] text-ivory">
              {PROFILE.name}
            </h1>
            <p className="mt-1.5 font-mono text-xs text-soul">
              AI Infrastructure · Systems · Full-Stack
            </p>
            <p className="mt-0.5 font-mono text-xs text-mist-dim">
              {PROFILE.location}
            </p>

            <p className="mt-4 font-mono text-[13px] leading-[1.7] text-ivory/80">
              Software enthusiast building AI infrastructure, Linux kernel
              tooling, custom databases, and full-stack web applications —
              obsessed with how systems work under the hood.
            </p>

            {/* Education & current focus */}
            <div className="mt-4 space-y-2 font-mono text-xs text-mist">
              <div className="flex items-start gap-2">
                <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mist-dim" />
                <span>
                  1337 (42 Network) ·{" "}
                  <a
                    href={PROFILE.praxisUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lantern underline decoration-lantern/40 underline-offset-4 hover:decoration-lantern"
                  >
                    Praxis1337
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mist-dim" />
                <span>Kernel internals, local RAG &amp; quantized ASR</span>
              </div>
            </div>

            {/* Live Vertical Reading Progress Track */}
            <nav aria-label="Page sections" className="mt-5 hidden lg:block">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
                <span>Progress</span>
                <span className="text-soul">{Math.round(scrollPct)}%</span>
              </div>

              <div className="relative pl-5">
                <div className="absolute bottom-1 left-1.5 top-1 w-px bg-slate-800" />
                <div
                  className="absolute left-1.5 top-1 w-px bg-soul transition-[height] duration-100"
                  style={{ height: `calc(${scrollPct}% - 4px)` }}
                >
                  <span className="absolute -bottom-1 -left-[2.5px] h-1.5 w-1.5 rounded-full bg-soul shadow-[0_0_8px_rgba(124,196,250,0.95)]" />
                </div>

                <ul className="space-y-1.5">
                  {SECTIONS.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          aria-current={isActive ? "location" : undefined}
                          className={`block font-mono text-xs transition-colors ${
                            isActive
                              ? "font-medium text-ivory"
                              : "text-mist-dim hover:text-mist"
                          }`}
                        >
                          {sec.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </nav>
          </div>

          {/* Myla mining in the sticky sidebar (no background box) */}
          <div className="mt-4">
            <MylaSidebarWidget soundEnabled={soundEnabled} />

            {/* Contact Links */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/80 pt-3 font-mono text-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-lantern underline decoration-lantern/40 underline-offset-4 transition-colors hover:decoration-lantern"
              >
                Email
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-lantern underline decoration-lantern/40 underline-offset-4 transition-colors hover:decoration-lantern"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="text-lantern underline decoration-lantern/40 underline-offset-4 transition-colors hover:decoration-lantern"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="text-mist-dim underline decoration-slate-700 underline-offset-4 transition-colors hover:text-soul hover:decoration-soul/60"
              >
                Shell
              </button>
            </div>
          </div>
        </aside>

        {/* ============================================================
            RIGHT MAIN CONTENT COLUMN
           ============================================================ */}
        <main className="min-w-0">
          {/* EXPERIENCE (Client & Freelance engineering + live App Store / Google Play links) */}
          <section id="experience" className="scroll-mt-28 lg:scroll-mt-20">
            <SectionTitle>Experience</SectionTitle>

            <div className="mt-8 space-y-10">
              {EXPERIENCE.map((item) => {
                const isPresent = item.period.toLowerCase().includes("present");
                const parts = item.period.split("–");
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-2 sm:grid-cols-[132px_1fr] sm:gap-6"
                  >
                    <div className="font-mono text-xs text-mist-dim">
                      {isPresent && parts.length === 2 ? (
                        <>
                          {parts[0]}–{" "}
                          <span className="text-lantern">now</span>
                        </>
                      ) : (
                        item.period
                      )}
                    </div>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ivory">
                        {item.organization}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-mist">
                        {item.role} · {item.location}
                      </p>
                      {item.storeLinks && (
                        <StoreLinkRow links={item.storeLinks} className="mt-1.5" />
                      )}
                      <ul className="mt-3 space-y-2 font-mono text-[13px] leading-[1.7] text-ivory/75">
                        {item.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <HkDivider />

          {/* PROJECTS (4 flagship systems & AI engineering projects) */}
          <section id="projects" className="scroll-mt-28 lg:scroll-mt-20">
            <SectionTitle>Projects</SectionTitle>

            <div className="mt-8 space-y-10">
              {featuredProjects.map((proj) => (
                <article key={proj.id}>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    {proj.githubUrl ? (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 font-mono text-[15px] font-medium text-soul underline decoration-soul/35 underline-offset-4 transition-colors hover:decoration-soul"
                      >
                        <span>{proj.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[15px] font-medium text-ivory">
                        {proj.title}
                      </span>
                    )}

                    {proj.visibility === "freelance" && (
                      <span className="font-mono text-[11px] text-mist-dim">
                        Freelance
                      </span>
                    )}

                    {proj.storeLinks && <StoreLinkRow links={proj.storeLinks} />}
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-ivory/95">
                    {proj.tagline}
                  </p>

                  <p className="mt-2 font-mono text-[13px] leading-[1.7] text-mist">
                    {proj.summary}
                  </p>

                  <p className="mt-2 font-mono text-[11.5px] text-lantern/85">
                    {proj.headlineMetric}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <HkDivider />

          {/* OPEN SOURCE */}
          <section id="open-source" className="scroll-mt-28 lg:scroll-mt-20">
            <SectionTitle>Open Source</SectionTitle>

            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
              {openSourceRepos.map((repo, idx) => {
                const isLastOdd =
                  openSourceRepos.length % 2 === 1 &&
                  idx === openSourceRepos.length - 1;
                return (
                  <article
                    key={repo.id}
                    className={
                      isLastOdd
                        ? "sm:col-span-2 sm:border-t sm:border-slate-800/60 sm:pt-5"
                        : undefined
                    }
                  >
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 font-mono text-[15px] font-medium text-soul underline decoration-soul/35 underline-offset-4 transition-colors hover:decoration-soul"
                    >
                      <span>{repo.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <p className="mt-1.5 text-sm font-medium text-ivory/90">
                      {repo.tagline}
                    </p>
                    <p className="mt-1.5 font-mono text-[11.5px] text-mist">
                      {repo.headlineMetric}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          <HkDivider />

          {/* CREDENTIALS */}
          <section id="credentials" className="scroll-mt-28 lg:scroll-mt-20">
            <SectionTitle>Credentials</SectionTitle>

            <div className="mt-8 space-y-4">
              {mainCerts.map((cert) => (
                <div key={cert.id} className="grid grid-cols-1 gap-1 sm:grid-cols-[132px_1fr] sm:gap-6">
                  <div className="font-mono text-xs text-mist-dim">{cert.date}</div>
                  <div>
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline text-left font-mono text-[13.5px] text-soul underline decoration-soul/35 underline-offset-4 transition-colors hover:decoration-soul"
                      >
                        <span>{cert.title}</span>
                        <ArrowUpRight className="ml-1 inline-block h-3.5 w-3.5 align-text-bottom transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : cert.image ? (
                      <button
                        type="button"
                        onClick={() => onPreviewCert(cert)}
                        className="text-left font-mono text-[13.5px] text-soul underline decoration-soul/35 underline-offset-4 transition-colors hover:decoration-soul"
                      >
                        {cert.title}
                      </button>
                    ) : (
                      <span className="font-mono text-[13.5px] text-ivory/90">{cert.title}</span>
                    )}
                    <div className="mt-0.5 font-mono text-xs text-mist">{cert.issuer}</div>
                  </div>
                </div>
              ))}
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-[132px_1fr] sm:gap-6">
                <div className="font-mono text-xs text-mist-dim">2024</div>
                <div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[13.5px]">
                    {bootdevCerts.map((cert) => (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => onPreviewCert(cert)}
                        className="text-soul underline decoration-soul/35 underline-offset-4 transition-colors hover:decoration-soul"
                      >
                        {cert.title.replace("Learn ", "")}
                      </button>
                    ))}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-mist">Boot.dev</div>
                </div>
              </div>
            </div>
          </section>

          <HkDivider />
          <RestingBench soundEnabled={soundEnabled} onBenchClick={onOpenTerminal} />
          <p className="mt-2 text-center font-display text-[11px] uppercase tracking-[0.3em] text-mist-dim">
            Rest at the bench &middot; press Ctrl+K for the shell
          </p>
        </main>
      </div>

      {/* Floating quiet Back to Top control */}
      {scrollPct > 18 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-5 right-5 z-30 rounded-full border border-slate-800 bg-cavern/90 p-2.5 text-mist shadow-lg backdrop-blur-sm transition-colors hover:border-soul/50 hover:text-soul"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
