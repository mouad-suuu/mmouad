"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal as TerminalIcon, X, CornerDownLeft } from "lucide-react";
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
} from "@/data/portfolio";

interface CommandTerminalProps {
  open: boolean;
  onClose: () => void;
}

interface LogLine {
  text: string;
  label?: string;
  href?: string;
  external?: boolean;
  tone?: "default" | "accent" | "muted" | "warn";
}

interface LogEntry {
  id: number;
  command?: string;
  lines: LogLine[];
}

const QUICK_COMMANDS = ["whoami", "ls", "go projects", "stack", "certs", "contact"];

const SECTION_TARGETS: Record<string, string> = {
  experience: "experience",
  exp: "experience",
  projects: "projects",
  proj: "projects",
  "open-source": "open-source",
  opensource: "open-source",
  oss: "open-source",
  credentials: "credentials",
  certs: "credentials",
  top: "top",
  home: "top",
};

export default function CommandTerminal({
  open,
  onClose,
}: CommandTerminalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState<LogEntry[]>([
    {
      id: 0,
      lines: [
        { text: "mouad@1337 — resting bench shell", tone: "accent" },
        { text: "Type 'help', 'ls', 'go projects', 'stack', 'certs', or 'contact'.", tone: "muted" },
      ],
    },
  ]);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const nextId = useRef(1);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      setTimeout(() => inputRef.current?.focus(), 60);
    } else if (!open && wasOpenRef.current) {
      const target = lastFocusedRef.current;
      if (target && typeof target.focus === "function") {
        setTimeout(() => target.focus({ preventScroll: true }), 0);
      }
    }
    wasOpenRef.current = open;
  }, [open]);

  // Keep Tab focus trapped inside the dialog while open
  useEffect(() => {
    if (!open) return;
    const onTab = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onTab);
    return () => window.removeEventListener("keydown", onTab);
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const pushEntry = (command: string, lines: LogEntry["lines"]) => {
    setEntries((prev) => [...prev, { id: nextId.current++, command, lines }]);
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    const arg = args.join("-");

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    if (cmd === "help") {
      pushEntry(trimmed, [
        { text: "whoami          — profile & engineering focus" },
        { text: "ls              — list flagship & open-source projects" },
        { text: "go <section>    — jump to experience, projects, open-source, credentials, top" },
        { text: "stack           — grouped technical stack" },
        { text: "certs           — certifications" },
        { text: "contact         — email, GitHub & LinkedIn" },
        { text: "clear           — clear terminal" },
      ]);
      return;
    }

    const navigateTo = (targetId: string) => {
      if (targetId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
      onClose();
    };

    if (cmd === "go" || cmd === "cd" || cmd === "goto") {
      const target = SECTION_TARGETS[arg];
      if (!target) {
        pushEntry(trimmed, [
          {
            text: "Usage: go <experience | projects | open-source | credentials | top>",
            tone: "warn",
          },
        ]);
        return;
      }
      pushEntry(trimmed, [{ text: `navigating to ${target}...`, tone: "accent" }]);
      navigateTo(target);
      return;
    }

    if (
      args.length === 0 &&
      (cmd === "experience" ||
        cmd === "projects" ||
        cmd === "open-source" ||
        cmd === "credentials" ||
        cmd === "top")
    ) {
      pushEntry(trimmed, [{ text: `navigating to ${cmd}...`, tone: "accent" }]);
      navigateTo(cmd);
      return;
    }

    if (cmd === "whoami") {
      pushEntry(trimmed, [
        { text: `${PROFILE.name} — ${PROFILE.role}`, tone: "accent" },
        { text: `${PROFILE.school} · ${PROFILE.location}` },
        { text: PROFILE.passionTagline, tone: "muted" },
      ]);
      return;
    }

    if (cmd === "ls") {
      pushEntry(
        trimmed,
        PROJECTS.map((p) => ({
          text: `${p.id.padEnd(18)} ${p.headlineMetric}`,
          tone: p.visibility === "open-source" ? "default" : "accent",
        }))
      );
      return;
    }

    if (cmd === "stack") {
      pushEntry(
        trimmed,
        STACK_GROUPS.map((g) => ({
          text: `${g.title}: ${g.items.join(", ")}`,
        }))
      );
      return;
    }

    if (cmd === "certs") {
      pushEntry(
        trimmed,
        CERTIFICATIONS.map((c) => ({
          label: `[${c.date}] `,
          text: `${c.title} — ${c.issuer}`,
          ...(c.url ? { href: c.url, external: true, tone: "accent" as const } : {}),
        }))
      );
      return;
    }

    if (cmd === "contact") {
      pushEntry(trimmed, [
        {
          label: "Email:    ",
          text: PROFILE.email,
          href: `mailto:${PROFILE.email}`,
          tone: "accent",
        },
        {
          label: "GitHub:   ",
          text: PROFILE.githubUrl,
          href: PROFILE.githubUrl,
          external: true,
        },
        {
          label: "LinkedIn: ",
          text: PROFILE.linkedinUrl,
          href: PROFILE.linkedinUrl,
          external: true,
        },
      ]);
      return;
    }

    pushEntry(trimmed, [
      { text: `command not found: ${cmd}. type 'help'.`, tone: "warn" },
    ]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      execute(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIndex - 1;
      if (next < 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive portfolio shell"
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[480px] w-full max-w-xl flex-col overflow-hidden rounded-lg border border-slate-800 bg-cavern-deep shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-cavern-stone px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-ivory/90">
                <TerminalIcon className="h-3.5 w-3.5 text-lantern" />
                <span>mouad@1337:~</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shell"
                className="rounded p-1 text-mist hover:text-ivory"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-slate-800/70 bg-cavern px-4 py-2">
              {QUICK_COMMANDS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => execute(q)}
                  className="rounded border border-slate-800 bg-cavern-stone px-2 py-0.5 font-mono text-[11px] text-mist transition-colors hover:border-soul/50 hover:text-soul"
                >
                  {q}
                </button>
              ))}
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.command && (
                    <div className="flex items-center gap-2 text-ivory">
                      <span className="text-lantern">$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  <div className="space-y-0.5 pl-4">
                    {entry.lines.map((line, i) => (
                      <div
                        key={i}
                        className={
                          line.tone === "accent"
                            ? "text-soul"
                            : line.tone === "muted"
                            ? "text-mist"
                            : line.tone === "warn"
                            ? "text-lantern"
                            : "text-ivory/85"
                        }
                      >
                        {line.href ? (
                          <>
                            {line.label && (
                              <span className="whitespace-pre text-mist">
                                {line.label}
                              </span>
                            )}
                            <a
                              href={line.href}
                              target={line.external ? "_blank" : undefined}
                              rel={line.external ? "noreferrer" : undefined}
                              className="underline decoration-current/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-current"
                            >
                              {line.text}
                            </a>
                          </>
                        ) : (
                          <>
                            {line.label && (
                              <span className="whitespace-pre text-mist">
                                {line.label}
                              </span>
                            )}
                            <span className="whitespace-pre-wrap">
                              {line.text}
                            </span>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-slate-800/90 bg-cavern-stone px-4 py-2.5 font-mono text-xs">
              <span className="text-lantern">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="type 'help' or 'ls'..."
                className="flex-1 bg-transparent text-ivory placeholder:text-mist-dim focus:outline-none"
                spellCheck={false}
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => {
                  execute(input);
                  setInput("");
                }}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-cavern px-2 py-1 text-[10px] text-mist hover:text-ivory"
              >
                <CornerDownLeft className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
