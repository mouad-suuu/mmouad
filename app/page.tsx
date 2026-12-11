"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import EditorialPortfolio from "@/components/cavern/EditorialPortfolio";
import CommandTerminal from "@/components/terminal/CommandTerminal";
import type { CertificationItem } from "@/data/portfolio";

export default function HomePage() {
  // Audio active by default (auto-unlocks on first browser interaction)
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [certPreview, setCertPreview] = useState<CertificationItem | null>(
    null
  );
  const certCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastCertTriggerRef = useRef<HTMLElement | null>(null);

  // Global Cmd+K / Ctrl+K shortcut for the resting-bench shell
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Escape-to-close + focus management for certificate lightbox
  useEffect(() => {
    if (!certPreview) {
      const prev = lastCertTriggerRef.current;
      if (prev && typeof prev.focus === "function") {
        prev.focus({ preventScroll: true });
        lastCertTriggerRef.current = null;
      }
      return;
    }
    lastCertTriggerRef.current = document.activeElement as HTMLElement | null;
    setTimeout(() => certCloseBtnRef.current?.focus(), 0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setCertPreview(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [certPreview]);

  return (
    <>
      <EditorialPortfolio
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onPreviewCert={setCertPreview}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <CommandTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Certificate Lightbox */}
      {certPreview && certPreview.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setCertPreview(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={certPreview.title}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl overflow-hidden rounded-lg border border-slate-800 bg-cavern-stone p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-ivory">
                  {certPreview.title}
                </h3>
                <p className="font-mono text-xs text-mist">
                  {certPreview.issuer} · {certPreview.date}
                </p>
              </div>
              <button
                ref={certCloseBtnRef}
                type="button"
                onClick={() => setCertPreview(null)}
                aria-label="Close certificate preview"
                className="rounded border border-slate-700 p-1.5 text-mist hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={certPreview.image}
              alt={certPreview.title}
              className="max-h-[75vh] w-full rounded object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
