import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { useI18n, type I18n } from "@/i18n";
import { SITE_URL, localizePath } from "@/i18n/config";
import { alternateLinks } from "@/i18n/head";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import PageTransition from "@/components/PageTransition";
import ScrollToTop from "@/components/ScrollToTop";
import logoAsset from "../assets/logo.png";

function NotFoundComponent() {
  const { errors } = useI18n().m;
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{errors.notFoundTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{errors.notFoundBody}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {errors.goHome}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const { locale, m } = useI18n();
  const { errors } = m;
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {errors.errorTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{errors.errorBody}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {errors.tryAgain}
          </button>
          <a
            href={localizePath("/", locale)}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {errors.goHome}
          </a>
        </div>
      </div>
    </div>
  );
}

const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6657f9cc-5e89-43ed-89a0-b54d74bdea31/id-preview-0a4b1891--0ed63f24-8992-4fa1-92a8-bd89a96326c8.lovable.app-1781969074834.png";

const FONTS = {
  ar: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap",
  en: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap",
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient; i18n: I18n }>()({
  head: ({ match, matches }) => {
    const { locale, m } = match.context.i18n;
    const notFound = matches.some((x) => x.globalNotFound || x.status === "notFound");
    const pathname = matches[matches.length - 1].pathname.replace(/(.)\/$/, "$1");
    const title = notFound ? `${m.errors.notFoundTitle} — ${m.site.name}` : m.site.name;

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title },
        { name: "description", content: m.site.description },
        { property: "og:title", content: title },
        { property: "og:description", content: m.site.description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: m.site.name },
        { property: "og:locale", content: locale === "ar" ? "ar_SA" : "en_US" },
        { property: "og:locale:alternate", content: locale === "ar" ? "en_US" : "ar_SA" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: m.site.description },
        { property: "og:image", content: OG_IMAGE },
        { name: "twitter:image", content: OG_IMAGE },
        ...(notFound
          ? [{ name: "robots", content: "noindex" }]
          : [{ property: "og:url", content: SITE_URL + localizePath(pathname, locale) }]),
      ],
      links: [
        ...(notFound ? [] : alternateLinks(pathname, locale)),
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: FONTS[locale] },
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: logoAsset, type: "image/png" },
        { rel: "apple-touch-icon", href: logoAsset, type: "image/png" },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { locale, dir } = useI18n();

  return (
    <html lang={locale} dir={dir}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <PageTransition>
        <Outlet />
      </PageTransition>
      <ScrollToTop />
    </QueryClientProvider>
  );
}
