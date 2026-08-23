export type Lang = "es" | "en";

export const LANGS: readonly Lang[] = ["es", "en"] as const;

export const DEFAULT_LANG: Lang = "es";

export const LANG_LABELS: Record<Lang, string> = {
  es: "Español",
  en: "English",
};

export const LANG_LOCALES: Record<Lang, string> = {
  es: "es_VE",
  en: "en_US",
};

export const LANG_HTML_LOCALES: Record<Lang, string> = {
  es: "es",
  en: "en",
};

export const LANG_PATHS: Record<Lang, string> = {
  es: "/",
  en: "/en/",
};

export function isLang(value: string | undefined): value is Lang {
  return value === "es" || value === "en";
}