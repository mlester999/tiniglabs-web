import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Package,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL, NPX_LAUNCH_CMD } from "../demoData";
import { GitHubStarPill } from "./GitHubStarWidget";
import type { GitHubRepoStats, VoiceProfile } from "../types";

interface Props {
  open: boolean;
  actionLabel?: string;
  voice?: VoiceProfile | null;
  githubStats: GitHubRepoStats | null;
  onClose: () => void;
  onPlayVoiceDemo?: (voice: VoiceProfile) => void;
  onOpenInstallGuide?: () => void;
}

export const RunLocallyModal: React.FC<Props> = ({
  open,
  actionLabel = "Generate Custom Voiceovers",
  voice,
  githubStats,
  onClose,
  onPlayVoiceDemo,
  onOpenInstallGuide,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(NPX_LAUNCH_CMD).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#171614]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="run-local-title"
      onClick={onClose}
    >
      <div
        className="modal-enter w-full max-w-[580px] max-h-[92dvh] flex flex-col surface-console rounded-2xl overflow-hidden bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Smoked-Espresso Hardware Bezel */}
        <div className="console-bezel px-4 sm:px-5 py-3 flex items-center justify-between gap-2 border-b border-[#2c2925] shrink-0">
          <div className="flex items-center gap-2 text-[10.5px] sm:text-[11px] font-mono min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#C84B31] tally-live shrink-0" />
            <span className="uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#FAF8F4] font-semibold truncate">
              Live Web Demo · Run Locally Free
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-stone-400 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-[#FAF8F4] p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[10px] sm:text-[10.5px] font-mono font-semibold text-emerald-800 max-w-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>100% Free · Zero Subscriptions · Runs on Your PC</span>
            </div>
            <h2 id="run-local-title" className="font-editorial text-[26px] sm:text-3xl text-[#171614] leading-tight">
              Run TinigLabs locally to{" "}
              <span className="italic text-[#C84B31]">{actionLabel.toLowerCase()}</span>.
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              You are viewing the live web showcase (all 17 Studio HD voice demos play instantly
              here). To synthesize unlimited custom Tagalog, Bisaya, Ilonggo, Ilocano &amp;
              Batangueño scripts, <code className="font-mono text-[#171614]">.srt</code> captions,
              and batch queues for free on your own GPU or CPU, launch TinigLabs in 1 command:
            </p>
          </div>

          {/* 1-Command Copy Console */}
          <div className="rounded-xl bg-[#171614] p-3.5 sm:p-4 text-[#FAF8F4] space-y-2.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.12em] text-stone-400">
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <Terminal className="w-3.5 h-3.5 text-[#E87A5D] shrink-0" />
                <span className="truncate">Windows PowerShell / macOS / Linux</span>
              </span>
              <span className="text-emerald-400 shrink-0">npm v1.2.0</span>
            </div>

            <div className="flex flex-col min-[380px]:flex-row min-[380px]:items-center justify-between gap-2 rounded-lg bg-white/[0.07] border border-white/10 px-3 sm:px-3.5 py-2.5">
              <div className="min-w-0 overflow-x-auto no-scrollbar">
                <code className="font-mono text-[13px] sm:text-[15px] text-white font-medium select-all whitespace-nowrap">
                  {NPX_LAUNCH_CMD}
                </code>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-press h-8 px-3 rounded-md bg-[#C84B31] hover:bg-[#B23F27] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 3-Step Visual Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { n: "01", title: "Run npx command", desc: "Opens local Studio at 127.0.0.1:4800" },
              { n: "02", title: "1-Click Setup", desc: "Downloads free VoxCPM2 model (3.6 GB)" },
              { n: "03", title: "Create Unlimited", desc: "Export Studio HD WAV/MP3 + CapCut .SRT" },
            ].map((s) => (
              <div
                key={s.n}
                className="rounded-xl bg-white border border-[#E3DDD2] p-3 space-y-0.5"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold text-[#C84B31]">{s.n}</span>
                  <span className="text-xs font-semibold text-[#171614]">{s.title}</span>
                </div>
                <p className="text-[11px] text-stone-500 leading-snug">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Instant Voice Demo CTA if a voice is selected */}
          {voice && onPlayVoiceDemo && (
            <div className="rounded-xl bg-white border border-[#DFD8CA] p-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-[#C84B31] shrink-0" />
                <span className="text-xs text-stone-700 truncate">
                  Want to hear <strong className="text-[#171614]">{voice.name}</strong> right now?
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onPlayVoiceDemo(voice);
                  onClose();
                }}
                className="btn-press h-8 px-3 rounded-lg bg-[#171614] hover:bg-[#C84B31] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shrink-0"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Play Studio Demo</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer Links */}
        <div className="px-4 sm:px-5 py-3 border-t border-[#E3DDD2] bg-white flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <GitHubStarPill stats={githubStats} />
            <a
              href={NPM_PACKAGE_URL}
              target="_blank"
              rel="noreferrer"
              className="h-7 px-2.5 rounded-lg bg-[#FAF8F4] hover:bg-[#F3EFE7] border border-[#DCD5C8] text-[11px] font-mono font-semibold text-[#171614] inline-flex items-center gap-1.5 transition"
            >
              <Package className="w-3 h-3 text-[#C84B31]" />
              <span>npm</span>
              <ExternalLink className="w-2.5 h-2.5 text-stone-400" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {onOpenInstallGuide && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInstallGuide();
                }}
                className="flex-1 sm:flex-initial h-8 px-3 rounded-lg border border-[#DCD5C8] hover:bg-[#F3EFE7] text-xs font-medium text-[#171614] inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#C84B31] shrink-0" />
                <span>Full Install Guide</span>
              </button>
            )}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial h-8 px-3.5 rounded-lg bg-[#171614] hover:bg-[#C84B31] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition whitespace-nowrap"
            >
              <span>View on GitHub</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
