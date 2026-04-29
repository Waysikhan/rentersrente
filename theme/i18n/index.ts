// theme/i18n/index.ts
import { LOCALES } from "@/data/config";

export type Locale = string;

const DEFAULT_LOCALE = "nb";
const RTL_LOCALES = ["ar"];

// Eagerly load all locale JSON files
const modules = import.meta.glob<Record<string, string>>(
  "./locales/*.json",
  { eager: true }
);

function loadLocale(locale: string): Record<string, string> {
  const path = `./locales/${locale}.json`;
  if (modules[path]) return modules[path] as Record<string, string>;
  // fallback to default
  const fallback = `./locales/${DEFAULT_LOCALE}.json`;
  return (modules[fallback] ?? {}) as Record<string, string>;
}

const cache = new Map<string, Record<string, string>>();

function getTranslations(locale: string): Record<string, string> {
  if (cache.has(locale)) return cache.get(locale)!;
  const base = loadLocale(DEFAULT_LOCALE);
  const local = locale !== DEFAULT_LOCALE ? loadLocale(locale) : {};
  const merged = { ...base, ...local };
  cache.set(locale, merged);
  return merged;
}

export function useTranslations(locale: string) {
  const translations = getTranslations(locale);
  return function t(key: string, fallback?: string): string {
    return translations[key] ?? fallback ?? key;
  };
}

export function getLocaleFromParams(params: { locale?: string }): string {
  return params.locale ?? DEFAULT_LOCALE;
}

export function getDir(locale: string): "ltr" | "rtl" {
  return RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
}

export function getLocalizedUrl(locale: string, path: string = "/"): string {
  if (locale === DEFAULT_LOCALE) {
    return path.startsWith("/") ? path : `/${path}`;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${cleanPath}`;
}

export function getOgLocale(locale: string): string {
  const map: Record<string, string> = {
    nb: "nb_NO",
    en: "en_US",
    hi: "hi_IN",
    es: "es_ES",
    ru: "ru_RU",
    fr: "fr_FR",
    de: "de_DE",
    it: "it_IT",
    pt: "pt_BR",
    bn: "bn_BD",
    ja: "ja_JP",
    ko: "ko_KR",
    ms: "ms_MY",
    pl: "pl_PL",
    id: "id_ID",
    ar: "ar_SA",
    bg: "bg_BG",
    tr: "tr_TR",
    sv: "sv_SE",
  };
  return map[locale] ?? "nb_NO";
}

export function getStaticLocalesPaths() {
  return LOCALES.filter((l) => l.code !== DEFAULT_LOCALE).map((l) => ({
    params: { locale: l.code },
  }));
}

export { DEFAULT_LOCALE, RTL_LOCALES, LOCALES };
