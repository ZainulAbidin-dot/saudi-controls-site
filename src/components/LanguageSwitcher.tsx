import { useRouterState } from "@tanstack/react-router";
import { Globe } from "lucide-react";

import { useI18n } from "@/i18n";
import { LOCALE_COOKIE, localizePath, type Locale } from "@/i18n/config";

const LANGUAGE_NAMES: Record<Locale, string> = { ar: "العربية", en: "English" };

/** Links to the same page in the other language and remembers the choice for a year. */
export function LanguageSwitcher() {
  const { locale } = useI18n();
  const location = useRouterState({ select: (s) => s.location });
  const other: Locale = locale === "ar" ? "en" : "ar";

  return (
    <a
      href={localizePath(location.pathname, other) + location.searchStr}
      lang={other}
      hrefLang={other}
      onClick={(event) => {
        document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
        event.currentTarget.hash = window.location.hash;
      }}
      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-foreground/10 bg-background/60 px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-background"
    >
      <Globe aria-hidden className="h-4 w-4" />
      {LANGUAGE_NAMES[other]}
    </a>
  );
}

export default LanguageSwitcher;
