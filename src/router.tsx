import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { createI18n } from "./i18n";
import { getLocaleFromPath, localizePath, stripLocale } from "./i18n/config";
import { routeTree } from "./routeTree.gen";

const getPathname = createIsomorphicFn()
  .server(() => new URL(getRequest().url).pathname)
  .client(() => window.location.pathname);

export const getRouter = async () => {
  const queryClient = new QueryClient();
  // The URL decides the language, so the server and the browser always agree on it. A router keeps
  // one language for its whole life: switching language is a full page load.
  const locale = getLocaleFromPath(getPathname());
  const i18n = await createI18n(locale);

  const router = createRouter({
    routeTree,
    context: { queryClient, i18n },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Routes and <Link>s are written without a language prefix; it is added and removed here.
    rewrite: {
      input: ({ url }) => {
        url.pathname = stripLocale(url.pathname);
        return url;
      },
      output: ({ url }) => {
        url.pathname = localizePath(url.pathname, locale);
        return url;
      },
    },
  });

  return router;
};
