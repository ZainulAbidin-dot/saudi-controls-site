import { createStart, createMiddleware } from "@tanstack/react-start";

import { LOCALE_COOKIE, getLocaleFromPath, localizePath } from "./i18n/config";
import { renderErrorPage } from "./lib/error-page";

/**
 * Sends returning visitors who chose English to the English version of the page they open.
 * Links followed inside the site are left alone, so an explicit choice always wins.
 */
const localeMiddleware = createMiddleware().server(async ({ next, request }) => {
  const url = new URL(request.url);
  const prefersEnglish = new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=en(?:;|$)`).test(
    request.headers.get("cookie") ?? "",
  );

  if (
    prefersEnglish &&
    request.method === "GET" &&
    request.headers.get("accept")?.includes("text/html") &&
    request.headers.get("sec-fetch-site") !== "same-origin" &&
    getLocaleFromPath(url.pathname) !== "en"
  ) {
    return new Response(null, {
      status: 302,
      headers: {
        location: localizePath(url.pathname, "en") + url.search,
        "cache-control": "private, no-store",
      },
    });
  }

  return next();
});

const errorMiddleware = createMiddleware().server(async ({ next, request }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(getLocaleFromPath(new URL(request.url).pathname)), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, localeMiddleware],
}));
