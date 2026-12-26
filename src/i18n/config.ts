/**
 * Locale rules shared by the server and the browser.
 *
 * Arabic is the default and lives at the plain URL (`/about`).
 * English lives under a prefix (`/en/about`).
 */
export const LOCALES = ["ar", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_COOKIE = "lang";
export const SITE_URL = "https://www.saudicontrols.com";

const EN_PREFIX = "/en";

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? "en" : DEFAULT_LOCALE;
}

/** `/en/about` → `/about`, `/en` → `/`. Paths without a prefix are returned as they are. */
export function stripLocale(pathname: string): string {
  if (getLocaleFromPath(pathname) === DEFAULT_LOCALE) return pathname;
  return pathname.slice(EN_PREFIX.length) || "/";
}

/** `/about` → `/en/about` for English, unchanged for Arabic. */
export function localizePath(pathname: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return pathname;
  return pathname === "/" ? EN_PREFIX : `${EN_PREFIX}${pathname}`;
}

export function getDir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
