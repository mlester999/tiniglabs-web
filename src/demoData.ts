import type {
  EmotionPreset,
  GlossaryEntry,
  IntegrationSnippets,
  MasteringPresetId,
  MasteringSettings,
  ScriptTemplate,
  VoiceProfile,
} from "./types";

export const NPM_PACKAGE_URL = "https://www.npmjs.com/package/tiniglabs";
export const GITHUB_REPO_URL = "https://github.com/mlester999/tiniglabs";
export const NPX_LAUNCH_CMD = "npx tiniglabs --open";

export const DEMO_VOICES: VoiceProfile[] = [
  {
    id: "jomar",
    name: "Jomar Villanueva",
    subtitle: "Witty Storyteller",
    category: "Storytelling & Comedy",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "mid-20s",
    description:
      "Friendly mid-20s Filipino storyteller with a smiling, natural voice. Shines in Director Mode with real pauses and expressive shifts.",
    defaultMastering: "story_warm",
    defaultEmotion: "kwela",
    audioPath: "voices/builtin/jomar.wav",
    audioUrl: "/voices/previews/jomar.mp3",
    avatarUrl: "/voices/avatars/jomar.webp",
    builtin: true,
    commercialSafe: true,
    pinned: true,
    sampleText:
      "Alam mo ba, noong 1521, bago pa dumating ang mga Kastila, may mga datu na sa Pilipinas na literal na balot sa ginto mula ulo hanggang paa? Parang teleserye lang diba?",
  },
  {
    id: "arturo",
    name: "Arturo Reyes",
    subtitle: "Senior News Anchor",
    category: "News & Commentary",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "50s",
    description:
      "Calm, authoritative 50s Filipino news anchor with a deep warm voice. Ideal for political commentary, explainers, and news breakdowns.",
    defaultMastering: "broadcast_warm",
    defaultEmotion: "serious",
    audioPath: "voices/builtin/arturo.wav",
    audioUrl: "/voices/previews/arturo.mp3",
    avatarUrl: "/voices/avatars/arturo.webp",
    builtin: true,
    commercialSafe: true,
    pinned: true,
    sampleText:
      "Sa ilalim ng 1987 Constitution ng Pilipinas, malinaw ang proseso ng checks and balances. Isa-isahin natin ang totoong detalye, walang kulay at walang kinikilingan.",
  },
  {
    id: "marco",
    name: "Marco Soriano",
    subtitle: "History & Trivia Host",
    category: "Storytelling & Comedy",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "30s",
    description:
      "Sharp, witty Filipino trivia and explainer host with playful timing and smooth conversational pacing.",
    defaultMastering: "story_warm",
    defaultEmotion: "amused",
    audioPath: "voices/builtin/marco.wav",
    audioUrl: "/voices/previews/marco.mp3",
    avatarUrl: "/voices/avatars/marco.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Oo, totoo yan, parang plot twist sa pelikula, pero totoong nakasulat yan sa kasaysayan natin.",
  },
  {
    id: "clarisse",
    name: "Clarisse Dizon",
    subtitle: "Crisp Podcast Host",
    category: "Female Hosts",
    language: "Tagalog / Taglish",
    gender: "female",
    ageGroup: "late 20s",
    description:
      "Warm, articulate Filipina podcast host with smooth studio resonance and natural conversational flow.",
    defaultMastering: "female_smooth",
    defaultEmotion: "warm",
    audioPath: "voices/builtin/clarisse.wav",
    audioUrl: "/voices/previews/clarisse.mp3",
    avatarUrl: "/voices/avatars/clarisse.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Magandang araw sa inyong lahat. Pag-usapan natin ngayon ang mga kwentong malapit sa puso ng bawat Pilipino.",
  },
  {
    id: "ramon",
    name: "Ramon dela Cruz",
    subtitle: "Broadcast Journalist",
    category: "News & Commentary",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "late 40s",
    description:
      "Punchy late-40s broadcast journalist with resonant chest voice and brisk news-desk pacing for breaking updates and explainers.",
    defaultMastering: "broadcast_warm",
    defaultEmotion: "serious",
    audioPath: "voices/builtin/ramon.wav",
    audioUrl: "/voices/previews/ramon.mp3",
    avatarUrl: "/voices/avatars/ramon.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Magandang gabi, Pilipinas. Hihimayin natin ngayong gabi ang mga detalye sa likod ng bagong panukalang batas.",
  },
  {
    id: "dante",
    name: "Dante Alcaraz",
    subtitle: "Documentary Narrator",
    category: "Documentary & Mystery",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "40s",
    description:
      "Calm cinematic Filipino documentary narrator with balanced studio warmth and clear, unhurried articulation.",
    defaultMastering: "broadcast_warm",
    defaultEmotion: "serious",
    audioPath: "voices/builtin/dante.wav",
    audioUrl: "/voices/previews/dante.mp3",
    avatarUrl: "/voices/avatars/dante.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Sa paglipas ng mga dekada, maraming kwento ang unti-unting nakalimutan ng panahon.",
  },
  {
    id: "miggy",
    name: "Miggy Santos",
    subtitle: "Upbeat Comedy Host",
    category: "Storytelling & Comedy",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "mid-20s",
    description:
      "Lively, smiling 25yo Filipino comedy host with bright tenor delivery suited for fun trivia, pop culture, and lifestyle Reels.",
    defaultMastering: "kwela_crisp",
    defaultEmotion: "kwela",
    audioPath: "voices/builtin/miggy.wav",
    audioUrl: "/voices/previews/miggy.mp3",
    avatarUrl: "/voices/avatars/miggy.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Wait lang, seryoso?! Mas wild pa pala sa teleserye ang totoong kuwento ng kasaysayan natin!",
  },
  {
    id: "benjie",
    name: "Benjie Castillo",
    subtitle: "Folklore & Audiobooks",
    category: "Storytelling & Comedy",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "30s",
    description:
      "Warm, heartfelt Filipino storyteller crafted for folklore, legends, essays, and long-form audiobooks.",
    defaultMastering: "story_warm",
    defaultEmotion: "warm",
    audioPath: "voices/builtin/benjie.wav",
    audioUrl: "/voices/previews/benjie.mp3",
    avatarUrl: "/voices/avatars/benjie.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Noong unang panahon, sa paanan ng tahimik na bundok, may isang kwentong ipinapasa mula lolo hanggang apo.",
  },
  {
    id: "ernesto",
    name: "Ernesto Velasco",
    subtitle: "Investigative Narrator",
    category: "News & Commentary",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "50s",
    description:
      "Deep, slow, dramatic narrator voice built for heavy investigative documentaries, exposes, and gripping intros.",
    defaultMastering: "deep_bass",
    defaultEmotion: "serious",
    audioPath: "voices/builtin/ernesto.wav",
    audioUrl: "/voices/previews/ernesto.mp3",
    avatarUrl: "/voices/avatars/ernesto.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Sa likod ng mga dokumentong matagal nang nakatago, may isang katotohanang kailangan nang malaman ng publiko.",
  },
  {
    id: "paolo",
    name: "Paolo Mendoza",
    subtitle: "High-Energy Host",
    category: "Storytelling & Comedy",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "late 20s",
    description:
      "Animated Filipino edutainment narrator with punchy pacing built for high-retention Reels and TikTok hooks.",
    defaultMastering: "kwela_crisp",
    defaultEmotion: "excited",
    audioPath: "voices/builtin/paolo.wav",
    audioUrl: "/voices/previews/paolo.mp3",
    avatarUrl: "/voices/avatars/paolo.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Huwag kang kukurap, dahil ibubunyag natin ngayon ang pinaka-wild na sikreto ng 1896!",
  },
  {
    id: "bong",
    name: "Bong Navarro",
    subtitle: "Comedy Radio DJ",
    category: "Storytelling & Comedy",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "late 20s",
    description:
      "Maximum-energy Filipino FM radio comedy host voice for punchy Shorts hooks, giveaways, and big reactions.",
    defaultMastering: "kwela_crisp",
    defaultEmotion: "excited",
    audioPath: "voices/builtin/bong.wav",
    audioUrl: "/voices/previews/bong.mp3",
    avatarUrl: "/voices/avatars/bong.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Grabe di ba?! Walang sinabi ang teleserye sa totoong eksena ng ating kasaysayan!",
  },
  {
    id: "lito",
    name: "Lito Mercado",
    subtitle: "Suspenseful Storyteller",
    category: "Documentary & Mystery",
    language: "Tagalog / Taglish",
    gender: "male",
    ageGroup: "40s",
    description:
      "Atmospheric hushed dark-baritone narrator for Philippine horror, urban legends, and unsolved true-crime stories.",
    defaultMastering: "deep_bass",
    defaultEmotion: "suspense",
    audioPath: "voices/builtin/lito.wav",
    audioUrl: "/voices/previews/lito.mp3",
    avatarUrl: "/voices/avatars/lito.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Alas-tres ng madaling araw nang biglang tumahimik ang buong barangay. Tanging yabag lang ang narinig sa hagdanan.",
  },
  {
    id: "trixie",
    name: "Trixie Bautista",
    subtitle: "Social Media & Reels",
    category: "Female Hosts",
    language: "Tagalog / Taglish",
    gender: "female",
    ageGroup: "mid-20s",
    description:
      "Bright, expressive young Filipina content creator with lively Taglish pacing for lifestyle, tips, and FB Reels.",
    defaultMastering: "female_smooth",
    defaultEmotion: "kwela",
    audioPath: "voices/builtin/trixie.wav",
    audioUrl: "/voices/previews/trixie.mp3",
    avatarUrl: "/voices/avatars/trixie.webp",
    builtin: true,
    commercialSafe: true,
    pinned: false,
    sampleText:
      "Uy alam mo ba? May bagong trick na sobrang dali lang gawin kahit nasa bahay ka lang!",
  },
];

export const DEMO_EMOTIONS: EmotionPreset[] = [
  { id: "curious", label: "Curious", shortDesc: "Leaning in, warm inviting hook", prompt: "", color: "#38BDF8" },
  { id: "suspense", label: "Suspense", shortDesc: "Soft, hushed, atmospheric slow pace", prompt: "", color: "#A855F7" },
  { id: "whisper", label: "Whisper", shortDesc: "Intimate quiet mystery & tension", prompt: "", color: "#6366F1" },
  { id: "amused", label: "Amused", shortDesc: "Wry smiling plot-twist banter", prompt: "", color: "#F59E0B" },
  { id: "kwela", label: "Kwela", shortDesc: "Witty Pinoy humor, smiling, non-OA", prompt: "", color: "#FB923C" },
  { id: "amazed", label: "Amazed", shortDesc: "Genuine enthusiastic reveal (no shouting)", prompt: "", color: "#EC4899" },
  { id: "serious", label: "Serious", shortDesc: "Grounded broadcast news authority", prompt: "", color: "#94A3B8" },
  { id: "sad", label: "Heartfelt", shortDesc: "Gentle empathetic somber delivery", prompt: "", color: "#60A5FA" },
  { id: "excited", label: "Excited", shortDesc: "Lively upbeat high-retention energy", prompt: "", color: "#EF4444" },
  { id: "warm", label: "Warm", shortDesc: "Friendly heartfelt storyteller close", prompt: "", color: "#10B981" },
  { id: "neutral", label: "Natural", shortDesc: "Pure voice timbre, no acting override", prompt: "", color: "#64748B" },
];

export const DEMO_MASTERING_PRESETS: Record<MasteringPresetId, MasteringSettings> = {
  broadcast_warm: { preset: "broadcast_warm", enabled: true, highpassHz: 68, warmthHz: 140, warmthDb: 1.0, antiMudDb: -1.4, presenceDb: 1.0, deessIntensity: 0.16, deessAmount: 0.25, sibilanceCutDb: -1.0, airDb: 1.2, compRatio: 1.9, lufs: -16 },
  story_warm: { preset: "story_warm", enabled: true, highpassHz: 65, warmthHz: 155, warmthDb: 1.2, antiMudDb: -1.2, presenceDb: 1.0, deessIntensity: 0.15, deessAmount: 0.24, sibilanceCutDb: -0.8, airDb: 1.2, compRatio: 1.8, lufs: -16 },
  kwela_crisp: { preset: "kwela_crisp", enabled: true, highpassHz: 70, warmthHz: 160, warmthDb: 1.2, antiMudDb: -1.2, presenceDb: 1.2, deessIntensity: 0.15, deessAmount: 0.24, sibilanceCutDb: -0.8, airDb: 1.4, compRatio: 1.9, lufs: -16 },
  deep_bass: { preset: "deep_bass", enabled: true, highpassHz: 70, warmthHz: 130, warmthDb: 0.0, antiMudDb: -1.8, presenceDb: 1.2, deessIntensity: 0.16, deessAmount: 0.25, sibilanceCutDb: -1.0, airDb: 1.2, compRatio: 1.8, lufs: -16 },
  female_smooth: { preset: "female_smooth", enabled: true, highpassHz: 80, warmthHz: 185, warmthDb: 1.0, antiMudDb: -1.2, presenceDb: 0.8, deessIntensity: 0.18, deessAmount: 0.26, sibilanceCutDb: -1.2, airDb: 1.0, compRatio: 1.8, lufs: -16 },
  raw: { preset: "raw", enabled: false, highpassHz: 20, warmthHz: 120, warmthDb: 0, antiMudDb: 0, presenceDb: 0, deessIntensity: 0, deessAmount: 0, sibilanceCutDb: 0, airDb: 0, compRatio: 1, lufs: -16 },
};

export const DEMO_TEMPLATES: ScriptTemplate[] = [
  {
    id: "jomar_1521_gold",
    name: "Jomar · 1521 Gold Datu Story",
    description: "Expressive 5-beat Filipino history Reel with dramatic pauses",
    channel: "History & Storytelling",
    defaultVoice: "jomar",
    defaultMastering: "story_warm",
    script:
      "[curious] Isipin mo ito...\n[pause 0.6]\n[suspense] Hatinggabi na noong 1521. Tahimik ang dalampasigan... habang unti-unting lumalapit ang mga barko ng mga Kastila.\n[pause 0.7]\n[amused] Akala nila, simpleng isla lang ang madadatnan nila. Yung tipong tahimik at walang-wala.\n[pause 0.6]\n[amazed] Pero nang humarap ang mga datu... literal na kumikinang sa ginto, mula ulo hanggang paa!\n[pause 0.5]\n[warm] Grabe, di ba? Parang eksena sa pelikula, pero totoong nangyari yan sa kasaysayan natin.",
  },
  {
    id: "arturo_1987_explainer",
    name: "Arturo · 1987 Constitution Explainer",
    description: "Grounded senior news anchor commentary & explainer",
    channel: "News & Commentary",
    defaultVoice: "arturo",
    defaultMastering: "broadcast_warm",
    script:
      "[serious] Sa ilalim ng 1987 Constitution ng Pilipinas, malinaw ang proseso kung paano gumagana ang checks and balances ng gobyerno.\n[pause 0.6]\n[curious] Pero ano nga ba talaga ang kapangyarihan ng Senado, ng Kongreso, at ng Korte Suprema?\n[pause 0.5]\n[serious] Isa-isahin natin ang mga batas at totoong detalye... walang kulay, at walang kinikilingan.",
  },
  {
    id: "arturo_jomar_debate",
    name: "Arturo × Jomar · 2-Host Taglish Reel",
    description: "Multi-voice Tagalog dialogue switching voices automatically",
    channel: "Multi-Voice Dialogue",
    defaultVoice: "arturo",
    defaultMastering: "broadcast_warm",
    script:
      "[voice: arturo] [serious] Maraming nagsasabi na mahirap intindihin ang kasaysayan ng ating batas.\n[pause 0.5]\n[voice: jomar] [amused] Eh kasi naman, puro petsa lang yung pinapakabisado sa atin noon... hindi yung totoong drama sa likod nito.\n[pause 0.5]\n[voice: arturo] [warm] Tama ka diyan, Jomar. Kaya ngayong araw, pagsasamahin natin ang malinaw na facts at ang totoong kwento.",
  },
  {
    id: "lito_late_night_mystery",
    name: "Lito · 3 AM Barangay Mystery",
    description: "Atmospheric hushed late-night Philippine mystery narration",
    channel: "Mystery & True Crime",
    defaultVoice: "lito",
    defaultMastering: "deep_bass",
    script:
      "[whisper] Alas-tres ng madaling araw... nang biglang tumahimik ang buong barangay.\n[pause 0.8]\n[suspense] Walang hangin. Walang tumatahol na aso. Tanging yabag lang sa lumang kahoy na hagdanan.\n[pause 0.7]\n[serious] Hanggang ngayon, walang makapagsabi kung ano talaga ang nangyari noong gabing iyon.",
  },
];

export const FILIPINO_GLOSSARY_PRESETS: Array<Omit<GlossaryEntry, "id">> = [
  { term: "DOTr", spoken: "D O T R", matchCase: false, wholeWord: true, enabled: true, note: "Department of Transportation" },
  { term: "DPWH", spoken: "D P W H", matchCase: false, wholeWord: true, enabled: true, note: "Public Works & Highways" },
  { term: "PAGASA", spoken: "Pah-gah-sah", matchCase: false, wholeWord: true, enabled: true, note: "Weather bureau pronunciation" },
  { term: "EDSA", spoken: "Ed-sah", matchCase: false, wholeWord: true, enabled: true, note: "Avoid letter-by-letter spelling" },
  { term: "LTO", spoken: "L T O", matchCase: false, wholeWord: true, enabled: true, note: "Land Transportation Office" },
  { term: "NBI", spoken: "N B I", matchCase: false, wholeWord: true, enabled: true, note: "National Bureau of Investigation" },
  { term: "BIR", spoken: "B I R", matchCase: false, wholeWord: true, enabled: true, note: "Bureau of Internal Revenue" },
  { term: "SSS", spoken: "S S S", matchCase: false, wholeWord: true, enabled: true, note: "Social Security System" },
  { term: "PhilHealth", spoken: "Fil-Health", matchCase: false, wholeWord: true, enabled: true, note: "Clear Filipino brand stress" },
  { term: "BSP", spoken: "B S P", matchCase: false, wholeWord: true, enabled: true, note: "Bangko Sentral ng Pilipinas" },
];

const portableMcpJson = JSON.stringify(
  {
    mcpServers: {
      tiniglabs: {
        command: "npx",
        args: ["-y", "tiniglabs", "mcp"],
      },
    },
  },
  null,
  2,
);

const installMdGithub = "https://github.com/mlester999/tiniglabs/blob/master/INSTALL.md";
const makePrompt = (agentName: string) =>
  `Set up TinigLabs (100% free open-source Filipino & Taglish AI Voice Studio) in ${agentName} using the guide at ${installMdGithub}. Register the TinigLabs MCP server with "npx -y tiniglabs mcp" and install the tiniglabs skill, then verify by calling tinig_list_voices.`;

export const DEMO_INTEGRATIONS: IntegrationSnippets = {
  localBinPath: "npx -y tiniglabs",
  installMdLocal: installMdGithub,
  installMdGithub,
  lastMcpActivity: null,
  prompts: {
    claude: { local: makePrompt("Claude Code"), github: makePrompt("Claude Code") },
    codex: { local: makePrompt("Codex"), github: makePrompt("Codex") },
    antigravity: { local: makePrompt("Antigravity"), github: makePrompt("Antigravity") },
    cursor: { local: makePrompt("Cursor"), github: makePrompt("Cursor") },
    other: { local: makePrompt("this coding agent"), github: makePrompt("this coding agent") },
  },
  testPrompt:
    "List my TinigLabs Filipino voices, then render a 15-second Taglish FB Reel intro using Jomar Villanueva with [curious] and [amused] beats and a [pause 0.6].",
  claudeCodeCli: "claude mcp add tiniglabs -- npx -y tiniglabs mcp",
  claudeCodeNpx: "claude mcp add tiniglabs -- npx -y tiniglabs mcp",
  claudeJson: portableMcpJson,
  codexCli: "codex mcp add tiniglabs -- npx -y tiniglabs mcp",
  codexToml: `[mcp_servers.tiniglabs]\ncommand = "npx"\nargs = ["-y", "tiniglabs", "mcp"]`,
  antigravityJson: portableMcpJson,
  cursorJson: portableMcpJson,
  skillsAddGithub: "npx skills add mlester999/tiniglabs --skill tiniglabs",
  skillsAddLocal: "npx skills add mlester999/tiniglabs --skill tiniglabs",
  tools: [
    { name: "tinig_generate_speech", desc: "Render Studio HD Tagalog/Taglish WAV/MP3 + CapCut .srt captions with Director Mode beats, emotions & pauses" },
    { name: "tinig_list_voices", desc: "List all 13 named Filipino commercial-safe & custom voices (Arturo, Jomar, Clarisse...)" },
    { name: "tinig_list_emotions", desc: "List all acting/emotion cues & Director Mode syntax" },
    { name: "tinig_preview_script", desc: "Dry-run parse a Director script into beats & duration" },
    { name: "tinig_design_voice", desc: "Create & save a new named Filipino Apache-2.0 voice from text" },
    { name: "tinig_remaster_audio", desc: "Instant (<0.5s) EQ, de-esser & LUFS remaster without GPU" },
    { name: "tinig_list_renders", desc: "Browse past rendered audio files, .srt captions, and local paths" },
    { name: "tinig_batch_queue", desc: "Queue multiple Reels/Shorts scripts for sequential overnight rendering" },
    { name: "tinig_manage_glossary", desc: "Read or update custom Filipino/Taglish pronunciation rules (e.g. DOTr, DPWH)" },
    { name: "tinig_health", desc: "Check GPU/CPU compatibility score, Vulkan GPU, VoxCPM2 weights & FFmpeg" },
  ],
};
