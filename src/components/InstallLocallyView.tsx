import React, { useState } from "react";
import {
  Check,
  Copy,
  Cpu,
  ExternalLink,
  HardDrive,
  Package,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL, NPX_LAUNCH_CMD } from "../demoData";
import { GitHubStarPill } from "./GitHubStarWidget";
import { PronunciationGlossaryCard } from "./PronunciationGlossaryCard";
import type { GitHubRepoStats } from "../types";

interface Props {
  githubStats: GitHubRepoStats | null;
}

export const InstallLocallyView: React.FC<Props> = ({ githubStats }) => {
  const [osTab, setOsTab] = useState<"win" | "mac" | "linux">("win");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = (key: string, val: string) => {
    navigator.clipboard.writeText(val).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const ffmpegCmd =
    osTab === "win"
      ? "winget install Gyan.FFmpeg"
      : osTab === "mac"
        ? "brew install ffmpeg"
        : "sudo apt update && sudo apt install -y ffmpeg";

  const cloneCmd =
    "git clone https://github.com/mlester999/tiniglabs.git && cd tiniglabs && npm install && npm run build && node bin/tiniglabs.js serve --open";

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-7 bg-[#FAF8F4]">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E3DDD2] pb-5">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#C84B31] font-semibold">
              100% Free Local Installation · Windows, macOS &amp; Linux
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#171614]">
              Install TinigLabs Locally
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl">
              Run the full Studio HD voice generator privately on your own GPU or CPU with zero
              monthly fees, zero API keys, and automatic CapCut{" "}
              <code className="font-mono text-[#171614]">.srt</code> captions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <GitHubStarPill stats={githubStats} />
            <a
              href={NPM_PACKAGE_URL}
              target="_blank"
              rel="noreferrer"
              className="h-7 px-2.5 rounded-lg bg-white hover:bg-[#171614] hover:text-white border border-[#DCD5C8] text-[11px] font-mono font-semibold text-[#171614] inline-flex items-center gap-1.5 transition shadow-2xs"
            >
              <Package className="w-3 h-3 text-[#C84B31]" />
              <span>tiniglabs@1.2.0</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>
          </div>
        </div>

        {/* 1-Command Quick Launch Hero */}
        <div className="stage-dark rounded-2xl p-5 sm:p-6 text-[#FAF8F4] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10.5px] font-mono font-semibold text-emerald-300">
              <Terminal className="w-3 h-3" />
              <span>Option 1 · Fastest (1 Command via npx)</span>
            </span>
            <span className="text-[11px] font-mono text-stone-400">Requires Node.js 20+ &amp; FFmpeg</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-white/[0.07] border border-white/10 p-3.5 min-w-0">
            <div className="min-w-0 overflow-x-auto no-scrollbar">
              <code className="font-mono text-sm sm:text-base text-white font-semibold whitespace-nowrap">
                $ {NPX_LAUNCH_CMD}
              </code>
            </div>
            <button
              type="button"
              onClick={() => copy("npx_main", NPX_LAUNCH_CMD)}
              className="btn-press h-9 px-4 rounded-lg bg-[#C84B31] hover:bg-[#B23F27] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition whitespace-nowrap"
            >
              {copiedKey === "npx_main" ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Command</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-stone-300 leading-relaxed">
            Your browser opens <code className="font-mono text-white">http://127.0.0.1:4800</code>{" "}
            automatically. On your first visit, click{" "}
            <strong className="text-white">Download Engine &amp; Model (3.6 GB)</strong> right
            inside the Web UI. No manual model setup needed.
          </p>
        </div>

        {/* 2 Free Prerequisites */}
        <div className="rounded-2xl surface-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-[#C84B31]" />
              <h2 className="text-sm font-semibold text-[#171614]">
                2 Free Prerequisites (One-Time)
              </h2>
            </div>

            <div className="flex items-center bg-[#F3EFE7] border border-[#E3DDD2] rounded-lg p-0.5">
              {(
                [
                  { id: "win", label: "Windows" },
                  { id: "mac", label: "macOS" },
                  { id: "linux", label: "Linux" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setOsTab(t.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition ${
                    osTab === t.id ? "bg-white text-[#171614] shadow-2xs" : "text-stone-600"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#FAF8F4] border border-[#E7E1D6] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#171614]">01. Node.js 20+ (LTS)</span>
                <a
                  href="https://nodejs.org"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-semibold text-[#C84B31] hover:underline inline-flex items-center gap-1"
                >
                  <span>nodejs.org</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Download and install the free LTS installer from nodejs.org so the{" "}
                <code className="font-mono text-[#171614]">npx</code> command works in your
                terminal.
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF8F4] border border-[#E7E1D6] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#171614]">02. FFmpeg (Audio Polish)</span>
                <button
                  type="button"
                  onClick={() => copy("ffmpeg", ffmpegCmd)}
                  className="text-[11px] font-semibold text-[#C84B31] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === "ffmpeg" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === "ffmpeg" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <code className="block rounded-lg bg-white border border-[#E3DDD2] px-3 py-2 text-xs font-mono text-[#171614] overflow-x-auto">
                {ffmpegCmd}
              </code>
            </div>
          </div>

          <div className="pt-2 border-t border-[#EFEAE0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs text-stone-600">
              Prefer cloning from GitHub source instead of <code className="font-mono">npx</code>?
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copy("clone", cloneCmd)}
                className="h-8 px-3 rounded-lg bg-[#F3EFE7] hover:bg-[#EAE4D8] border border-[#DCD5C8] text-xs font-medium text-[#171614] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {copiedKey === "clone" ? <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" /> : <Copy className="w-3.5 h-3.5 text-stone-500 shrink-0" />}
                <span>{copiedKey === "clone" ? "Copied git clone!" : "Copy GitHub Clone Command"}</span>
              </button>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="h-8 px-3 rounded-lg bg-white hover:bg-[#F3EFE7] border border-[#DCD5C8] text-xs font-semibold text-[#171614] inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>GitHub Repo</span>
                <ExternalLink className="w-3 h-3 text-stone-400 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Hardware Speed Table */}
        <div className="rounded-2xl surface-card p-5 space-y-3.5">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#C84B31]" />
            <h2 className="text-sm font-semibold text-[#171614]">
              Will My Computer Run TinigLabs?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                tier: "Fast · Studio GPU",
                badgeClass: "bg-emerald-50 border-emerald-200 text-emerald-800",
                hw: "Dedicated GPU (6 GB+ VRAM)",
                eta: "30 to 60s per 15s Reel",
                note: "AMD Vulkan, NVIDIA, or Apple Silicon. Auto-detected on launch.",
              },
              {
                tier: "Decent · iGPU",
                badgeClass: "bg-amber-50 border-amber-200 text-[#8A6320]",
                hw: "Integrated GPU / 4 GB VRAM",
                eta: "1 to 2 min per 15s Reel",
                note: "Works cleanly for FB Reels, YT Shorts, and TikTok narration.",
              },
              {
                tier: "CPU Fallback Mode",
                badgeClass: "bg-[#F3EFE7] border-[#DCD5C8] text-stone-700",
                hw: "CPU Only (8+ GB RAM)",
                eta: "2 to 4 min per 15s Reel",
                note: "No graphics card needed. Automatically enabled on CPU-only laptops.",
              },
            ].map((row) => (
              <div
                key={row.tier}
                className="rounded-xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 space-y-2"
              >
                <span className={`inline-block px-2 py-0.5 rounded-md border text-[10.5px] font-mono font-semibold ${row.badgeClass}`}>
                  {row.tier}
                </span>
                <div className="text-xs font-semibold text-[#171614]">{row.hw}</div>
                <div className="text-[11px] font-mono font-semibold text-[#C84B31]">{row.eta}</div>
                <p className="text-[11px] text-stone-500 leading-relaxed">{row.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Interactive Filipino Pronunciation Glossary Demo (Works right in browser!) */}
        <PronunciationGlossaryCard />

        {/* Commercial Safe Strip */}
        <div className="rounded-2xl surface-linen p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-xs text-stone-700 leading-relaxed">
              <strong className="text-[#171614]">100% Commercial-Safe Apache-2.0 Stack:</strong>{" "}
              TinigLabs runs official open-source VoxCPM2-GGUF (Apache-2.0) and llama.cpp (MIT)
              with 17 original synthetic Filipino &amp; regional voices. Free to monetize on FB Reels, YouTube,
              TikTok, podcasts, and client work.
            </p>
          </div>
          <GitHubStarPill stats={githubStats} className="self-start sm:self-center" />
        </div>
      </div>
    </div>
  );
};
