import type PrismType from "prismjs";

export type PrismLanguage =
  | "bash"
  | "javascript"
  | "typescript"
  | "json"
  | "ini";

const LANGUAGE_LOADERS: Record<
  PrismLanguage,
  () => Promise<unknown>
> = {
  bash: () => import("prismjs/components/prism-bash"),
  javascript: () => import("prismjs/components/prism-javascript"),
  typescript: () => import("prismjs/components/prism-typescript"),
  json: () => import("prismjs/components/prism-json"),
  ini: () => import("prismjs/components/prism-ini"),
};

/** prismjs component scripts expect a global `Prism` binding. */
function assignPrismGlobal(Prism: typeof PrismType) {
  (globalThis as typeof globalThis & { Prism: typeof PrismType }).Prism = Prism;
}

let prismCore: Promise<typeof PrismType> | null = null;
const loadedLanguages = new Set<PrismLanguage>();

async function getPrismCore(): Promise<typeof PrismType> {
  if (!prismCore) {
    prismCore = import("prismjs").then((mod) => {
      assignPrismGlobal(mod.default);
      return mod.default;
    });
  }
  return prismCore;
}

async function ensurePrismLanguage(
  language: PrismLanguage,
): Promise<typeof PrismType> {
  const Prism = await getPrismCore();

  const chain: PrismLanguage[] =
    language === "typescript"
      ? ["javascript", "typescript"]
      : language === "json"
        ? ["json"]
        : [language];

  for (const lang of chain) {
    if (loadedLanguages.has(lang)) {
      continue;
    }
    await LANGUAGE_LOADERS[lang]();
    loadedLanguages.add(lang);
  }

  return Prism;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function highlightWithPrism(
  code: string,
  language: PrismLanguage,
): Promise<string> {
  const Prism = await ensurePrismLanguage(language);
  const grammar =
    Prism.languages[language] ??
    Prism.languages.typescript ??
    Prism.languages.javascript;
  return Prism.highlight(code, grammar, language);
}
