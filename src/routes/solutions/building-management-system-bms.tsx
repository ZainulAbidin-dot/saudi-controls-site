import { createFileRoute, Link } from "@tanstack/react-router";

import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { Ltr, Rich, useI18n } from "@/i18n";
import { solutionSchemas } from "@/i18n/head";

const PATH = "/solutions/building-management-system-bms";

export const Route = createFileRoute("/solutions/building-management-system-bms")({
  head: ({ match }) => {
    const { meta } = match.context.i18n.m.bms;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { name: "keywords", content: meta.keywords },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.ogDescription },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.twitterDescription },
      ],
    };
  },

  component: BuildingManagementSystemPage,
});

const pad = (n: number) => String(n).padStart(2, "0");

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 rtl:-scale-x-100"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 12H5M11 18l-6-6 6-6"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m5 12 4 4L19 6" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M4 21V8l8-5 8 5v13M8 21v-7h8v7M8 10h.01M12 10h.01M16 10h.01M8 6h.01M12 6h.01M16 6h.01"
      />
    </svg>
  );
}

function BuildingManagementSystemPage() {
  const { m, locale } = useI18n();
  const t = m.bms;
  const schemas = solutionSchemas({
    pathname: PATH,
    locale,
    siteName: m.site.name,
    country: m.shared.company.headquarters.country,
    service: t.schema,
    faqs: t.faq.items,
  });

  return (
    <>
      {schemas.map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="bg-background text-foreground">
        <SiteNav />

        <section className="relative isolate overflow-hidden pt-40 pb-28 md:pt-52 md:pb-36">
          <div className="pointer-events-none absolute -top-32 -start-32 h-[28rem] w-[28rem] rounded-full bg-radial-mint opacity-70 blur-2xl" />
          <div className="pointer-events-none absolute -top-10 end-0 h-[22rem] w-[22rem] rounded-full bg-radial-amber opacity-60 blur-2xl" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,oklch(from_var(--color-background)_l_c_h_/_0.9))]" />

          <div className="relative mx-auto max-w-7xl px-6">
            <div className="mb-6">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-foreground/60 transition-colors hover:text-foreground"
              >
                <ArrowIcon />
                {t.hero.back}
              </Link>
            </div>

            <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white/70 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/70 backdrop-blur-sm">
                  <BuildingIcon />
                  {t.hero.pill}
                </span>

                <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl lg:text-[5rem]">
                  {t.hero.title}
                </h1>

                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
                  {t.hero.lead}
                </p>

                <p className="mt-5 max-w-2xl text-base leading-7 text-foreground/65">
                  {t.hero.body}
                </p>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a
                    href="#bms-services"
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
                  >
                    {t.hero.explore}
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="rounded-[2rem] border border-foreground/10 bg-white/70 p-5 shadow-lift backdrop-blur-xl">
                  <div className="mb-5 flex items-center justify-between border-b border-foreground/10 pb-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/50">
                        {t.dashboard.label}
                      </p>
                      <p className="mt-1 text-lg font-medium text-foreground">
                        {t.dashboard.title}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-3 py-1.5 text-xs font-medium text-accent">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {t.dashboard.online}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {t.dashboard.tiles.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-foreground/10 bg-secondary p-4"
                      >
                        <p className="text-xs uppercase tracking-[0.18em] text-foreground/50">
                          {item.label}
                        </p>
                        <p className="mt-2 text-2xl font-display text-foreground">
                          <Ltr>{item.value}</Ltr>
                        </p>
                        <p className="mt-1 text-xs text-foreground/50">{item.note}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-foreground/10 bg-secondary/60 p-4">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-foreground/50">
                      <span>{t.dashboard.systems}</span>
                      <span>{t.dashboard.live}</span>
                    </div>

                    <div className="mt-4 space-y-3 text-sm text-foreground/75">
                      {t.dashboard.list.map((item) => (
                        <div key={item} className="flex items-center gap-3">
                          <CheckIcon />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.what.label}
              </div>

              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
                <Rich text={t.what.title} styles={{ em: "italic text-accent" }} />
              </h2>

              <p className="mt-6 text-base leading-relaxed text-foreground/65 md:text-lg">
                <Rich text={t.what.p1} styles={{ strong: "font-bold text-foreground" }} />
              </p>

              <p className="mt-5 text-base leading-relaxed text-foreground/65">{t.what.p2}</p>

              <p className="mt-5 text-base leading-relaxed text-foreground/65">{t.what.p3}</p>
            </div>

            <div className="rounded-[2rem] border border-foreground/10 bg-secondary/50 p-7 shadow-card">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-soft text-accent">
                  <BuildingIcon />
                </div>

                <div>
                  <h3 className="text-xl font-medium text-foreground">{t.what.integrates}</h3>
                  <p className="mt-1 text-sm text-foreground/60">{t.what.integratesNote}</p>
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {t.what.systems.map((system) => (
                  <div
                    key={system}
                    className="flex items-start gap-3 rounded-2xl border border-foreground/10 bg-background p-3 text-sm text-foreground/75"
                  >
                    <span className="mt-0.5 text-accent">
                      <CheckIcon />
                    </span>
                    <span>{system}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="bms-services"
          className="border-t border-foreground/10 bg-secondary/40 py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.services.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                <Rich text={t.services.title} styles={{ em: "italic text-accent" }} />
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.services.intro}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {t.services.items.map((service, i) => (
                <article
                  key={service.title}
                  className="group rounded-[1.75rem] border border-foreground/10 bg-card p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-soft text-sm font-bold text-accent">
                    {pad(i + 1)}
                  </div>
                  <h3 className="text-lg font-medium text-foreground">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-foreground/68">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.how.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                <Rich text={t.how.title} styles={{ em: "italic text-accent" }} />
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.how.intro}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {t.how.steps.map((step, i) => (
                <article
                  key={step.title}
                  className="rounded-[1.75rem] border border-foreground/10 bg-card p-6 shadow-card"
                >
                  <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
                    {pad(i + 1)}
                  </span>
                  <h3 className="mt-4 text-xl font-medium text-foreground">{step.title}</h3>
                  <p className="mt-3 leading-7 text-foreground/68">{step.text}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 overflow-hidden rounded-[2rem] bg-foreground p-6 text-background sm:p-8">
              <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.22em] text-background/70">
                {t.how.diagram}
              </p>

              <div className="grid items-center gap-4 text-center sm:grid-cols-5">
                <div className="rounded-2xl border border-background/15 bg-white/5 px-4 py-5 text-sm font-medium text-background">
                  <Rich text={t.how.sensors} />
                </div>
                <div className="hidden text-2xl text-accent sm:block">
                  <span className="inline-block rtl:-scale-x-100">→</span>
                </div>
                <div className="rounded-2xl border border-background/15 bg-white/5 px-4 py-5 text-sm font-medium text-background">
                  <Rich text={t.how.controllers} />
                </div>
                <div className="hidden text-2xl text-accent sm:block">
                  <span className="inline-block rtl:-scale-x-100">→</span>
                </div>
                <div className="rounded-2xl bg-accent px-4 py-5 text-sm font-medium text-background">
                  <Rich text={t.how.platform} />
                </div>
              </div>

              <div className="mt-6 text-center text-sm text-background/70">{t.how.flow}</div>
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-foreground py-24 text-background md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-background/70">
                {t.benefits.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                <Rich text={t.benefits.title} styles={{ em: "italic text-accent" }} />
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-background/70 md:text-lg">
                {t.benefits.intro}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {t.benefits.items.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-[1.75rem] border border-background/10 bg-white/5 p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <CheckIcon />
                  </div>
                  <h3 className="text-xl font-medium text-background">{benefit.title}</h3>
                  <p className="mt-3 leading-7 text-background/70">{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-3xl">
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.applications.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                <Rich text={t.applications.title} styles={{ em: "italic text-accent" }} />
              </h2>
              <p className="mt-5 text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.applications.intro}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {t.applications.items.map((application) => (
                <article
                  key={application.title}
                  className="group rounded-[1.75rem] border border-foreground/10 bg-secondary/50 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-soft text-accent transition group-hover:bg-accent/10">
                    <BuildingIcon />
                  </div>
                  <h3 className="text-xl font-medium text-foreground">{application.title}</h3>
                  <p className="mt-3 leading-7 text-foreground/68">{application.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-secondary/40 py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.integration.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
                <Rich text={t.integration.title} styles={{ em: "italic text-accent" }} />
              </h2>

              <p className="mt-6 text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.integration.p1}
              </p>

              <p className="mt-5 text-base leading-relaxed text-foreground/65">
                {t.integration.p2}
              </p>

              <p className="mt-5 text-base leading-relaxed text-foreground/65">
                {t.integration.p3}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.integration.groups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[1.75rem] border border-foreground/10 bg-card p-6 shadow-card"
                >
                  <h3 className="text-xl font-medium text-foreground">{group.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-foreground/75">
                        <span className="text-accent">
                          <CheckIcon />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.why.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
                <Rich text={t.why.title} styles={{ em: "italic text-accent" }} />
              </h2>

              <p className="mt-6 text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.why.p1}
              </p>

              <p className="mt-5 text-base leading-relaxed text-foreground/65">{t.why.p2}</p>

              <Link
                to="/"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
              >
                {t.why.learnMore}
                <span className="rotate-180">
                  <ArrowIcon />
                </span>
              </Link>
            </div>

            <div className="rounded-[2rem] border border-foreground/10 bg-foreground p-8 text-background shadow-lift">
              <h3 className="text-xl font-medium text-background">{t.why.capabilitiesTitle}</h3>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {t.why.capabilities.map((capability) => (
                  <div
                    key={capability}
                    className="flex gap-3 rounded-2xl border border-background/10 bg-white/5 p-3 text-sm text-background/80"
                  >
                    <span className="text-accent">
                      <CheckIcon />
                    </span>
                    {capability}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-secondary/40 py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-12 text-center">
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.faq.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                <Rich text={t.faq.title} styles={{ em: "italic text-accent" }} />
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.faq.intro}
              </p>
            </div>

            <div className="space-y-4">
              {t.faq.items.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-[1.5rem] border border-foreground/10 bg-card p-5 shadow-card"
                >
                  <summary className="cursor-pointer list-none font-medium text-foreground">
                    <span className="relative block pe-8">
                      {faq.question}
                      <span className="absolute end-0 top-0 text-xl font-normal text-accent transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-4 border-t border-foreground/10 pt-4 text-base leading-7 text-foreground/68">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-foreground/10 bg-foreground py-28 text-background md:py-32">
          <div className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 start-1/3 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <div className="text-xs font-medium uppercase tracking-[0.22em] text-background/70">
                {t.cta.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                <Rich text={t.cta.title} styles={{ em: "italic text-accent" }} />
              </h2>
              <p className="mt-5 text-base leading-relaxed text-background/70 md:text-lg">
                {t.cta.body}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-full border border-background/30 px-6 py-3.5 text-sm font-medium text-background/90 transition-colors hover:bg-background/10"
              >
                <ArrowIcon />
                {t.cta.back}
              </Link>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
