import { useRouter } from "@tanstack/react-router";
import { Fragment, type ReactNode } from "react";

import { getDir, type Locale } from "./config";

/** `en.json` defines the shape; `ar.json` is checked against it in `loadMessages`. */
export type Messages = typeof import("./locales/en.json");

export type I18n = {
  locale: Locale;
  dir: "rtl" | "ltr";
  /** Multiply horizontal offsets by this so motion follows the reading direction. */
  flip: 1 | -1;
  /** Text for the active language. */
  m: Messages;
};

/** Only the active language is downloaded. */
async function loadMessages(locale: Locale): Promise<Messages> {
  if (locale === "en") return (await import("./locales/en.json")).default;
  return (await import("./locales/ar.json")).default;
}

export async function createI18n(locale: Locale): Promise<I18n> {
  const dir = getDir(locale);
  return { locale, dir, flip: dir === "rtl" ? -1 : 1, m: await loadMessages(locale) };
}

/** Works in every component, including the document shell and the error boundaries. */
export function useI18n(): I18n {
  return useRouter().options.context.i18n;
}

const TAG = /<br\/>|<(\w+)>(.*?)<\/\1>/g;

/**
 * Renders a message that contains simple tags, so each language can decide which words are
 * emphasised: `"Our <em>recent work</em>"`. Each tag is styled by the class name of the same name
 * in `styles`. Supports `<br/>`; tags can't be nested.
 */
export function Rich({ text, styles = {} }: { text: string; styles?: Record<string, string> }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TAG)) {
    const [whole, tag, inner] = match;
    parts.push(text.slice(last, match.index));
    parts.push(
      tag ? (
        <span key={match.index} className={styles[tag]}>
          {inner}
        </span>
      ) : (
        <br key={match.index} />
      ),
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/** Keeps phone numbers, emails and figures such as `+38%` in the right order inside Arabic text. */
export function Ltr({ children }: { children: ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>;
}
