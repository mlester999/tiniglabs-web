import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Clapperboard,
  Download,
  Home,
  ListChecks,
  Menu,
  MessageSquarePlus,
  Mic,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { api } from "./api";
import {
  DEMO_EMOTIONS,
  DEMO_INTEGRATIONS,
  DEMO_MASTERING_PRESETS,
  DEMO_TEMPLATES,
  DEMO_VOICES,
} from "./demoData";
import { HomePage } from "./components/HomePage";
import { DirectorStudio, scriptToBeats } from "./components/DirectorStudio";
import { VoiceLibrary } from "./components/VoiceLibrary";
import { BatchQueueView } from "./components/BatchQueueView";
import { McpHub } from "./components/McpHub";
import { InstallLocallyView } from "./components/InstallLocallyView";
import { RunLocallyModal } from "./components/RunLocallyModal";
import {
  GITHUB_ISSUES_URL,
  GitHubStarPill,
  SidebarGitHubCard,
} from "./components/GitHubStarWidget";
import {
  WaveformPlayer,
  type ActivePlayback,
  type PlayerTrack,
  type WaveformPlayerHandle,
} from "./components/WaveformPlayer";
import type {
  BatchQueueSnapshot,
  BeatCardData,
  GitHubRepoStats,
  MasteringSettings,
  VoiceProfile,
} from "./types";

type NavPage = "home" | "studio" | "voices" | "batch" | "mcp" | "install";

const PAGE_PATHS: Record<NavPage, string> = {
  home: "/",
  studio: "/director-studio",
  voices: "/voice-cast",
  batch: "/batch-queue",
  mcp: "/connect-agents",
  install: "/install",
};

const PAGE_TITLES: Record<NavPage, string> = {
  home: "TinigLabs | Free Open-Source Filipino & Taglish AI Voice Studio",
  studio: "Director Studio Preview | TinigLabs",
  voices: "17 Filipino & Regional Voices Demo | TinigLabs",
  batch: "Batch Script Queue Preview | TinigLabs",
  mcp: "Connect AI Agents (MCP) | TinigLabs",
  install: "Install Locally (npx tiniglabs) | TinigLabs",
};

function pathToPage(pathname: string): NavPage {
  const clean = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  if (clean === "/director-studio" || clean === "/studio") return "studio";
  if (clean === "/voice-cast" || clean === "/voices") return "voices";
  if (clean === "/batch-queue" || clean === "/batch" || clean === "/queue") return "batch";
  if (clean === "/connect-agents" || clean === "/mcp" || clean === "/agents") return "mcp";
  if (clean === "/install" || clean === "/hardware-and-gpu" || clean === "/settings") return "install";
  return "home";
}

const EMPTY_BATCH_SNAPSHOT: BatchQueueSnapshot = {
  running: false,
  paused: false,
  activeItemId: null,
  counts: { total: 0, queued: 0, running: 0, completed: 0, failed: 0, cancelled: 0 },
  items: [],
};

const TinigCrest: React.FC = () => (
  <span
    className="w-7 h-7 rounded-lg bg-[#171614] inline-flex items-center justify-center gap-[2.5px] shrink-0 shadow-2xs"
    aria-hidden="true"
  >
    <span className="w-[2.5px] h-2 rounded-full bg-[#FAF8F4]/70" />
    <span className="w-[2.5px] h-3.5 rounded-full bg-[#C84B31]" />
    <span className="w-[2.5px] h-2.5 rounded-full bg-[#FAF8F4]" />
  </span>
);

export const App: React.FC = () => {
  const [page, setPage] = useState<NavPage>(() => pathToPage(window.location.pathname));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem("tinig.leftSidebar") !== "hidden";
    } catch {
      return true;
    }
  });

  const [githubStats, setGithubStats] = useState<GitHubRepoStats | null>(null);
  const [primaryVoiceId, setPrimaryVoiceId] = useState<string>("jomar");
  const [beats, setBeats] = useState<BeatCardData[]>(() =>
    scriptToBeats(DEMO_TEMPLATES[0].script, DEMO_TEMPLATES[0].defaultVoice),
  );
  const [mastering, setMastering] = useState<MasteringSettings>({
    ...DEMO_MASTERING_PRESETS.story_warm,
  });

  const [playerTrack, setPlayerTrack] = useState<PlayerTrack | null>(() => {
    const jomar = DEMO_VOICES[0];
    return {
      id: `ref_${jomar.id}`,
      title: jomar.name,
      subtitle: `${jomar.subtitle} · Pre-recorded Studio Demo`,
      audioUrl: jomar.audioUrl,
      fileName: `${jomar.id}_demo.mp3`,
      badge: "Studio Demo",
    };
  });
  const [autoPlay, setAutoPlay] = useState(false);
  const [playNonce, setPlayNonce] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<WaveformPlayerHandle | null>(null);

  const [runModalState, setRunModalState] = useState<{
    open: boolean;
    actionLabel: string;
    voice?: VoiceProfile | null;
  }>({ open: false, actionLabel: "Generate Custom Voiceovers", voice: DEMO_VOICES[0] });

  useEffect(() => {
    api
      .getGitHubStats()
      .then((stats) => setGithubStats(stats))
      .catch(() => {});
  }, []);

  const toggleDesktopSidebar = useCallback(() => {
    setDesktopSidebarOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("tinig.leftSidebar", next ? "open" : "hidden");
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleDesktopSidebar();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleDesktopSidebar]);

  useEffect(() => {
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
    const canonical = PAGE_PATHS[page];
    if (window.location.pathname !== canonical) {
      window.history.replaceState({ page }, "", canonical);
    }
  }, [page]);

  useEffect(() => {
    const onPopState = () => {
      setPage(pathToPage(window.location.pathname));
      setMobileMenuOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((next: NavPage) => {
    setPage(next);
    setMobileMenuOpen(false);
    const targetPath = PAGE_PATHS[next];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: next }, "", targetPath);
    }
  }, []);

  const handlePlayTrack = (
    track: PlayerTrack,
    shouldAutoPlay = true,
    forceRestart = false,
  ) => {
    // Never show raw local filesystem paths on the public web showcase
    const webTrack: PlayerTrack = { ...track, filePath: undefined };
    if (
      !forceRestart &&
      shouldAutoPlay &&
      playerTrack &&
      playerTrack.audioUrl === webTrack.audioUrl
    ) {
      playerRef.current?.togglePlay();
      return;
    }
    setAutoPlay(shouldAutoPlay);
    setPlayerTrack(webTrack);
    setPlayNonce((n) => n + 1);
  };

  const playVoiceDemo = (v: VoiceProfile) => {
    handlePlayTrack(
      {
        id: `ref_${v.id}`,
        title: v.name,
        subtitle: `${v.subtitle} · Studio Booth Demo`,
        audioUrl: v.audioUrl,
        fileName: `${v.id}_demo.mp3`,
        badge: "Studio Demo",
      },
      true,
      true,
    );
  };

  const openRunModal = (actionLabel = "Generate Custom Voiceovers", voice?: VoiceProfile) => {
    setRunModalState({
      open: true,
      actionLabel,
      voice: voice || DEMO_VOICES.find((v) => v.id === primaryVoiceId) || DEMO_VOICES[0],
    });
  };

  const handleOpenStudioWith = (voiceId?: string, initialScript?: string) => {
    const vid = voiceId || primaryVoiceId;
    setPrimaryVoiceId(vid);
    const v = DEMO_VOICES.find((x) => x.id === vid);
    if (v && DEMO_MASTERING_PRESETS[v.defaultMastering]) {
      setMastering({ ...DEMO_MASTERING_PRESETS[v.defaultMastering] });
    }
    if (initialScript && initialScript.trim()) {
      setBeats(scriptToBeats(initialScript, vid));
    }
    navigate("studio");
  };

  const playback: ActivePlayback = {
    trackId: playerTrack?.id ?? null,
    audioUrl: playerTrack?.audioUrl ?? null,
    playing: isPlaying,
  };

  const navItems: Array<{
    id: NavPage;
    label: string;
    shortLabel: string;
    icon: React.ElementType;
    badge?: string;
  }> = [
    { id: "home", label: "Home", shortLabel: "Home", icon: Home },
    { id: "studio", label: "Director Studio", shortLabel: "Studio", icon: Clapperboard },
    { id: "voices", label: "Voice Cast", shortLabel: "Voices", icon: Mic, badge: String(DEMO_VOICES.length) },
    { id: "batch", label: "Batch Queue", shortLabel: "Queue", icon: ListChecks },
    { id: "mcp", label: "Connect Agents", shortLabel: "Agents", icon: Bot, badge: "MCP" },
    { id: "install", label: "Install Locally", shortLabel: "Install", icon: Download, badge: "npx" },
  ];

  const activeNav = navItems.find((n) => n.id === page) || navItems[0];

  const SidebarContent = (
    <div className="flex flex-col justify-between gap-6 h-full p-4 overflow-y-auto">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1 pt-0.5">
          <button
            onClick={() => navigate("home")}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <TinigCrest />
            <div className="leading-none">
              <div className="font-editorial text-[23px] leading-none tracking-[-0.02em] text-[#171614] flex items-center gap-1">
                <span>TinigLabs</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C84B31] mt-1" />
              </div>
              <div className="text-[9px] font-mono uppercase tracking-[0.14em] text-stone-500 mt-0.5">
                Live Web Demo
              </div>
            </div>
          </button>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-stone-500 hover:text-[#171614] hover:bg-black/[0.05] cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>

          <button
            onClick={toggleDesktopSidebar}
            className="hidden lg:flex p-1.5 rounded-lg text-stone-500 hover:text-[#171614] hover:bg-black/[0.05] transition cursor-pointer"
            title="Hide left sidebar (Ctrl+B)"
            aria-label="Hide left sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1">
          <div className="px-2 pb-1 text-[10px] font-mono uppercase tracking-[0.14em] text-stone-400">
            Workspace
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`relative w-full px-3 py-2 rounded-lg text-[13px] font-medium flex items-center justify-between transition cursor-pointer overflow-hidden ${
                  active
                    ? "bg-white text-[#171614] shadow-2xs ring-1 ring-[#DFD8CA]"
                    : "text-stone-600 hover:text-[#171614] hover:bg-black/[0.04]"
                }`}
              >
                {active && (
                  <span className="absolute left-0 inset-y-1.5 w-[2.5px] rounded-r bg-[#C84B31]" />
                )}
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 ${active ? "text-[#C84B31]" : "text-stone-400"}`}
                  />
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      active ? "bg-[#F3EFE7] text-[#171614]" : "text-stone-400"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5">
        <SidebarGitHubCard stats={githubStats} />

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span
            className="px-2 py-1 rounded-md bg-[#EAE4D8]/80 border border-[#DFD8CA] text-[9.5px] font-mono text-stone-600 whitespace-nowrap"
            title="TinigLabs v1.2 · Apache-2.0 Open-Source License"
          >
            Apache-2.0
          </span>
          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noreferrer"
            title="Suggest a new Filipino voice or feature on GitHub"
            className="group btn-press px-2.5 py-1 rounded-md bg-white hover:bg-[#171614] border border-[#DCD5C8] hover:border-[#171614] text-[10.5px] font-semibold text-[#171614] hover:text-[#FAF8F4] inline-flex items-center gap-1 shadow-2xs transition whitespace-nowrap shrink-0"
          >
            <MessageSquarePlus className="w-3 h-3 text-[#C84B31] group-hover:text-[#F2C57C] shrink-0 transition-colors" />
            <span>Request Voice</span>
            <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-stone-300 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-[100dvh] w-full max-w-full flex flex-col bg-[#FAF8F4] text-[#171614] overflow-hidden">
      {/* Mobile / Tablet Top Header (< lg) */}
      <header className="lg:hidden h-13 shrink-0 border-b border-[#E3DDD2] bg-[#FAF8F4] px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 -ml-1 rounded-lg hover:bg-[#EFEAE0] text-stone-700 cursor-pointer shrink-0"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate("home")}
            className="flex items-center gap-2 cursor-pointer shrink-0"
          >
            <TinigCrest />
            <span className="font-editorial text-[19px] sm:text-[20px] leading-none text-[#171614] whitespace-nowrap">
              TinigLabs
            </span>
          </button>
          <span className="text-[#D4CCB9] hidden min-[350px]:inline shrink-0">/</span>
          <span className="text-[11.5px] sm:text-xs font-medium text-stone-500 truncate hidden min-[350px]:inline">
            <span className="sm:hidden">{activeNav.shortLabel}</span>
            <span className="hidden sm:inline">{activeNav.label}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <GitHubStarPill stats={githubStats} compact />
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#171614]/35 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav className="relative w-[264px] max-w-[82vw] bg-[#F3EFE7] border-r border-[#E3DDD2] h-full z-10 shadow-xl">
            {SidebarContent}
          </nav>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {desktopSidebarOpen && (
          <nav className="hidden lg:block w-[236px] shrink-0 border-r border-[#E3DDD2] bg-[#F3EFE7]">
            {SidebarContent}
          </nav>
        )}

        <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden bg-[#FAF8F4]">
          {!desktopSidebarOpen && (
            <div className="hidden lg:flex h-12 shrink-0 border-b border-[#E3DDD2] bg-[#F3EFE7] px-4 xl:px-5 items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 xl:gap-3 min-w-0 flex-1">
                <button
                  onClick={toggleDesktopSidebar}
                  className="px-2.5 py-1.5 rounded-lg border border-[#DCD5C8] bg-white hover:bg-[#FAF8F4] text-xs font-medium text-[#171614] flex items-center gap-1.5 transition cursor-pointer shrink-0 whitespace-nowrap"
                  title="Show left sidebar (Ctrl+B)"
                  aria-label="Show left sidebar"
                >
                  <PanelLeftOpen className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">Sidebar</span>
                </button>
                <div className="flex items-center gap-2 pr-1 shrink-0">
                  <TinigCrest />
                  <span className="font-editorial text-xl leading-none text-[#171614] whitespace-nowrap">
                    TinigLabs
                  </span>
                </div>
                <div className="flex items-center gap-1 min-w-0 overflow-x-auto no-scrollbar">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.id)}
                      className={`px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                        page === item.id
                          ? "bg-white text-[#171614] shadow-2xs ring-1 ring-[#DFD8CA]"
                          : "text-stone-600 hover:text-[#171614]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden xl:inline-flex">
                  <GitHubStarPill stats={githubStats} />
                </span>
                <span className="inline-flex xl:hidden">
                  <GitHubStarPill stats={githubStats} compact />
                </span>
                <button
                  onClick={() => openRunModal("Generate Unlimited Voiceovers")}
                  className="px-3 xl:px-3.5 py-1.5 rounded-lg bg-[#171614] hover:bg-[#C84B31] text-xs font-medium text-white transition cursor-pointer shrink-0 whitespace-nowrap"
                >
                  npx tiniglabs
                </button>
              </div>
            </div>
          )}

          <main className="flex-1 flex min-w-0 min-h-0 overflow-hidden">
            <div key={page} className="page-enter flex-1 flex min-w-0 min-h-0 overflow-hidden">
              {page === "home" && (
                <HomePage
                  voices={DEMO_VOICES}
                  templates={DEMO_TEMPLATES}
                  health={null}
                  integrations={DEMO_INTEGRATIONS}
                  githubStats={githubStats}
                  playback={playback}
                  onOpenStudio={handleOpenStudioWith}
                  onLoadTemplate={(tpl) => {
                    setPrimaryVoiceId(tpl.defaultVoice);
                    setBeats(scriptToBeats(tpl.script, tpl.defaultVoice));
                    if (DEMO_MASTERING_PRESETS[tpl.defaultMastering]) {
                      setMastering({ ...DEMO_MASTERING_PRESETS[tpl.defaultMastering] });
                    }
                    navigate("studio");
                  }}
                  onOpenPage={(p) => navigate(p)}
                  onOpenRunLocally={openRunModal}
                  onPlayTrack={handlePlayTrack}
                />
              )}

              {page === "studio" && (
                <DirectorStudio
                  voices={DEMO_VOICES}
                  emotions={DEMO_EMOTIONS}
                  masteringPresets={DEMO_MASTERING_PRESETS}
                  templates={DEMO_TEMPLATES}
                  health={null}
                  primaryVoiceId={primaryVoiceId}
                  onChangePrimaryVoice={setPrimaryVoiceId}
                  beats={beats}
                  onChangeBeats={setBeats}
                  mastering={mastering}
                  onChangeMastering={setMastering}
                  activeRender={null}
                  playback={playback}
                  onPlayTrack={handlePlayTrack}
                  onRequireLocalRun={openRunModal}
                />
              )}

              {page === "voices" && (
                <VoiceLibrary
                  voices={DEMO_VOICES}
                  playback={playback}
                  onUseVoice={(id) => handleOpenStudioWith(id)}
                  onPlayTrack={handlePlayTrack}
                  onRequireLocalRun={openRunModal}
                />
              )}

              {page === "batch" && (
                <BatchQueueView
                  snapshot={EMPTY_BATCH_SNAPSHOT}
                  voices={DEMO_VOICES}
                  playback={playback}
                  onPlayTrack={handlePlayTrack}
                  onRequireLocalRun={openRunModal}
                />
              )}

              {page === "mcp" && <McpHub integrations={DEMO_INTEGRATIONS} />}

              {page === "install" && <InstallLocallyView githubStats={githubStats} />}
            </div>
          </main>
        </div>
      </div>

      {/* Persistent Studio Tape Transport Deck (Plays all 17 Filipino & Regional Studio HD Demos!) */}
      <WaveformPlayer
        ref={playerRef}
        track={playerTrack}
        autoPlay={autoPlay}
        playNonce={playNonce}
        onPlayingChange={setIsPlaying}
      />

      {/* Run Locally Modal (shows 1-click npx tiniglabs --open + live demo fallback) */}
      <RunLocallyModal
        open={runModalState.open}
        actionLabel={runModalState.actionLabel}
        voice={runModalState.voice}
        githubStats={githubStats}
        onClose={() => setRunModalState((s) => ({ ...s, open: false }))}
        onPlayVoiceDemo={playVoiceDemo}
        onOpenInstallGuide={() => navigate("install")}
      />
    </div>
  );
};
