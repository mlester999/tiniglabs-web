import {
  DEMO_EMOTIONS,
  DEMO_INTEGRATIONS,
  DEMO_MASTERING_PRESETS,
  DEMO_TEMPLATES,
  DEMO_VOICES,
  FILIPINO_GLOSSARY_PRESETS,
  GITHUB_REPO_URL,
} from "./demoData";
import type {
  GitHubRepoStats,
  GlossaryEntry,
} from "./types";

const GLOSSARY_STORAGE_KEY = "tiniglabs.demoGlossary.v1";
const GH_CACHE_KEY = "tiniglabs.ghStats.v1";

const ONES = [
  "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function twoDigitWords(n: number): string {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? TENS[t] : `${TENS[t]}-${ONES[o]}`;
}

function yearToSpokenEnglish(year: number): string {
  if (!Number.isInteger(year) || year < 1100 || year > 2099) return String(year);
  if (year === 2000) return "two thousand";
  if (year > 2000 && year < 2010) return `two thousand ${ONES[year - 2000]}`;
  const hi = Math.floor(year / 100);
  const lo = year % 100;
  const hiWords = twoDigitWords(hi);
  if (lo === 0) return `${hiWords} hundred`;
  if (lo < 10) return `${hiWords} oh-${ONES[lo]}`;
  return `${hiWords} ${twoDigitWords(lo)}`;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeFilipinoSpeechClient(raw: string, entries: GlossaryEntry[]): string {
  let text = raw
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, " ")
    .trim();

  const active = entries
    .filter((e) => e.enabled && e.term.trim() && e.spoken.trim())
    .sort((a, b) => b.term.length - a.term.length);

  for (const entry of active) {
    const escaped = escapeRegex(entry.term);
    const startsWord = /^[a-zA-Z0-9_]/.test(entry.term);
    const endsWord = /[a-zA-Z0-9_]$/.test(entry.term);
    const lb = entry.wholeWord !== false && startsWord ? "\\b" : "";
    const rb = entry.wholeWord !== false && endsWord ? "\\b" : "";
    const re = new RegExp(`${lb}${escaped}${rb}`, entry.matchCase ? "g" : "gi");
    text = text.replace(re, () => entry.spoken);
  }

  const magMap: Record<string, string> = { k: "thousand", m: "million", b: "billion", t: "trillion" };
  text = text.replace(
    /(?:₱|php\.?\s*)(\d[\d,]*(?:\.\d+)?)\s*([kmbt])\b/gi,
    (_m, num: string, unit: string) => `${num} ${magMap[unit.toLowerCase()] || unit} pesos`,
  );
  text = text.replace(/(?:₱|php\.?\s*)(\d[\d,]*(?:\.\d+)?)/gi, "$1 pesos");
  text = text.replace(/(\d+(?:\.\d+)?)\s*%/g, "$1 percent");
  text = text.replace(
    /(?<![\d₱$#:/-]|[.,]\d)\b(1[1-9]\d{2}|20\d{2})\b(?![\d:/%-]|[.,]\d|\s*(?:pesos|php|usd|dollars|gb|mb|kb|tb|hz|khz|px|ms|am|pm)\b)/gi,
    (_m, yr: string) => yearToSpokenEnglish(Number(yr)),
  );
  text = text.replace(/\bdiba\b/gi, (m) => (m[0] === m[0].toUpperCase() ? "Di ba" : "di ba"));
  text = text.replace(
    /(\S+\s+\S+)(?<![,;:!?.\-])\s+(di ba|hindi ba|tama ba|dili ba|indi bala|saan kadi|hindi ga)\s*(\?+!*)$/i,
    "$1, $2$3",
  );
  return text.trim();
}

function loadDemoGlossary(): GlossaryEntry[] {
  try {
    const raw = localStorage.getItem(GLOSSARY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as GlossaryEntry[];
    }
  } catch {
    // ignore
  }
  // Pre-seed 4 popular Filipino examples so visitors immediately see it working live!
  return FILIPINO_GLOSSARY_PRESETS.slice(0, 4).map((p, i) => ({ ...p, id: `demo_g_${i}` }));
}

export const api = {
  getVoices: async () => DEMO_VOICES,
  getEmotions: async () => DEMO_EMOTIONS,
  getMasteringPresets: async () => DEMO_MASTERING_PRESETS,
  getTemplates: async () => DEMO_TEMPLATES,
  getIntegrations: async () => DEMO_INTEGRATIONS,

  getGitHubStats: async (): Promise<GitHubRepoStats> => {
    const fallback: GitHubRepoStats = {
      repo: "mlester999/tiniglabs",
      url: GITHUB_REPO_URL,
      stars: null,
      forks: null,
      license: "Apache-2.0",
      fetchedAt: null,
    };

    try {
      const cachedRaw = sessionStorage.getItem(GH_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw) as { expiresAt: number; data: GitHubRepoStats };
        if (cached.expiresAt > Date.now()) return cached.data;
      }
    } catch {
      // ignore
    }

    try {
      const res = await fetch("https://api.github.com/repos/mlester999/tiniglabs", {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return fallback;
      const d = (await res.json()) as {
        stargazers_count?: number;
        forks_count?: number;
        license?: { spdx_id?: string } | null;
      };
      const fresh: GitHubRepoStats = {
        repo: "mlester999/tiniglabs",
        url: GITHUB_REPO_URL,
        stars: typeof d.stargazers_count === "number" ? d.stargazers_count : null,
        forks: typeof d.forks_count === "number" ? d.forks_count : null,
        license: d.license?.spdx_id || "Apache-2.0",
        fetchedAt: new Date().toISOString(),
      };
      try {
        sessionStorage.setItem(
          GH_CACHE_KEY,
          JSON.stringify({ expiresAt: Date.now() + 15 * 60 * 1000, data: fresh }),
        );
      } catch {
        // ignore
      }
      return fresh;
    } catch {
      return fallback;
    }
  },

  getGlossary: async () => ({
    entries: loadDemoGlossary(),
    presets: FILIPINO_GLOSSARY_PRESETS,
  }),

  saveGlossary: async (entries: Array<Partial<GlossaryEntry>>) => {
    const clean: GlossaryEntry[] = entries
      .filter((e) => e.term?.trim() && e.spoken?.trim())
      .map((e, i) => ({
        id: e.id || `demo_g_${Date.now()}_${i}`,
        term: e.term!.trim(),
        spoken: e.spoken!.trim(),
        note: e.note?.trim() || undefined,
        enabled: e.enabled !== false,
        wholeWord: e.wholeWord !== false,
        matchCase: Boolean(e.matchCase),
      }));
    try {
      localStorage.setItem(GLOSSARY_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // ignore
    }
    return { entries: clean };
  },

  previewGlossary: async (text: string, entries?: GlossaryEntry[]) => ({
    original: text,
    spoken: normalizeFilipinoSpeechClient(text, entries ?? loadDemoGlossary()),
  }),
};
