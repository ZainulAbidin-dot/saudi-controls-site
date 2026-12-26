import { DEFAULT_LOCALE, LOCALES, SITE_URL, localizePath, type Locale } from "./config";

function absoluteUrl(pathname: string, locale: Locale) {
  return SITE_URL + localizePath(pathname, locale);
}

/** Canonical and hreflang links for a page. `pathname` has no language prefix. */
export function alternateLinks(pathname: string, locale: Locale) {
  return [
    { rel: "canonical", href: absoluteUrl(pathname, locale) },
    ...LOCALES.map((l) => ({ rel: "alternate", hrefLang: l, href: absoluteUrl(pathname, l) })),
    { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(pathname, DEFAULT_LOCALE) },
  ];
}

/** Service and FAQ structured data for a solution page. */
export function solutionSchemas({
  pathname,
  locale,
  siteName,
  country,
  service,
  faqs,
}: {
  pathname: string;
  locale: Locale;
  siteName: string;
  country: string;
  service: { name: string; serviceType: string; description: string };
  faqs: { question: string; answer: string }[];
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.serviceType,
      provider: {
        "@type": "Organization",
        name: siteName,
        url: absoluteUrl("/", locale),
      },
      areaServed: { "@type": "Country", name: country },
      description: service.description,
      url: absoluteUrl(pathname, locale),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
}
