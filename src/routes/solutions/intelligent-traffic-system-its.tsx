import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  CloudCog,
  Cpu,
  Gauge,
  Globe2,
  HardHat,
  Layers3,
  MapPin,
  MapPinned,
  Network,
  Radar,
  Radio,
  Settings2,
  ShieldCheck,
  Signal,
  TimerReset,
  TrafficCone,
  Truck,
  Video,
  Wrench,
  Zap,
} from "lucide-react";

import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { Ltr, useI18n } from "@/i18n";
import { solutionSchemas } from "@/i18n/head";

const PATH = "/solutions/intelligent-traffic-system-its";

export const Route = createFileRoute("/solutions/intelligent-traffic-system-its")({
  head: ({ match }) => {
    const { meta } = match.context.i18n.m.its;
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

  component: IntelligentTrafficSystemPage,
});

const technologies = [
  { id: "monitoring", icon: Video },
  { id: "anpr", icon: Radar },
  { id: "incidents", icon: CircleDot },
  { id: "signals", icon: TrafficCone },
  { id: "messageSigns", icon: Radio },
  { id: "controlCenters", icon: Network },
] as const;

/** Icons and bar widths for lists whose text is in the translation files, in the same order. */
const CENTER_BARS = ["86%", "86%", "77%", "77%"];
const CAPABILITY_ICONS = [MapPinned, Signal, CarFront, Gauge];
const WHY_ICONS = [ShieldCheck, Gauge, Zap, Signal];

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

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${
            light ? "text-blue-400" : "text-blue-600"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p className={`mt-5 text-lg leading-8 ${light ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

function IntelligentTrafficSystemPage() {
  const { m, locale, flip } = useI18n();
  const t = m.its;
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
            <motion.div {...fadeUp} className="mb-6">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-foreground/60 transition-colors hover:text-foreground"
              >
                <ArrowIcon />
                {t.hero.back}
              </Link>
            </motion.div>

            <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
              <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground/70 backdrop-blur">
                  <TrafficCone className="h-3.5 w-3.5" />
                  {t.hero.pill}
                </div>

                <h1 className="mt-7 max-w-3xl text-5xl font-bold tracking-tight md:text-6xl lg:text-[4.5rem]">
                  {t.hero.title}
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-8 text-foreground/70">{t.hero.body}</p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#its-services"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-all hover:-translate-y-0.5"
                  >
                    {t.hero.explore}
                    <ArrowRight className="rtl:-scale-x-100 h-4 w-4" />
                  </a>
                  <Link
                    to="/"
                    hash="contact"
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-5 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/5"
                  >
                    {t.hero.talk}
                  </Link>
                </div>

                <dl className="mt-10 grid max-w-xl grid-cols-3 gap-5">
                  {t.hero.stats.map(({ value, label }, index) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      className="rounded-2xl border border-foreground/10 bg-background/70 p-4 backdrop-blur-sm"
                    >
                      <dt className="text-2xl font-bold tracking-tight text-foreground">
                        <Ltr>{value}</Ltr>
                      </dt>
                      <dd className="mt-1 text-xs uppercase tracking-[0.12em] text-foreground/55">
                        {label}
                      </dd>
                    </motion.div>
                  ))}
                </dl>
              </motion.div>

              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.2 }}
                className="relative"
              >
                <div className="overflow-hidden rounded-[2rem] border border-foreground/10 bg-secondary/50 p-5 shadow-card">
                  <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
                        {t.center.label}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-foreground">
                        {t.center.title}
                      </h2>
                    </div>
                    <div className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      {t.center.online}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {t.center.rows.map((item, i) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-foreground/10 bg-background/80 p-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm text-foreground/60">{item.label}</span>
                          <span className="text-sm font-semibold text-foreground">
                            {item.value.startsWith("-") ? <Ltr>{item.value}</Ltr> : item.value}
                          </span>
                        </div>
                        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-foreground/5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width: CENTER_BARS[i],
                            }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full rounded-full bg-gradient-to-r rtl:bg-gradient-to-l from-emerald-500 via-cyan-500 to-blue-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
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
                {t.what.title}
              </h2>

              <p className="mt-6 text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.what.p1}
              </p>

              <p className="mt-5 text-base leading-relaxed text-foreground/65">{t.what.p2}</p>

              <p className="mt-5 text-base leading-relaxed text-foreground/65">{t.what.p3}</p>
            </div>

            <div className="rounded-[2rem] border border-foreground/10 bg-secondary/50 p-7 shadow-card">
              <div className="grid gap-4 sm:grid-cols-2">
                {t.what.tiles.map((label, i) => {
                  const Icon = CAPABILITY_ICONS[i];
                  return (
                    <div
                      key={label}
                      className="rounded-2xl border border-foreground/10 bg-background/80 p-5"
                    >
                      <Icon className="h-7 w-7 text-foreground" />
                      <p className="mt-4 text-sm font-medium text-foreground/80">{label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          id="its-services"
          className="border-t border-foreground/10 bg-secondary/40 py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading
              eyebrow={t.services.label}
              title={t.services.title}
              description={t.services.intro}
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {t.services.items.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="rounded-[1.75rem] border border-foreground/10 bg-background p-6 shadow-card"
                >
                  <div className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/45">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-foreground/65">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading
              eyebrow={t.technology.label}
              title={t.technology.title}
              description={t.technology.intro}
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {technologies.map((item, index) => {
                const Icon = item.icon;
                const text = t.technology.items[item.id];

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: index * 0.06 }}
                    className="rounded-[1.5rem] border border-foreground/10 bg-secondary/30 p-6"
                  >
                    <div className="mb-4 inline-flex rounded-full bg-background p-3 text-foreground shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{text.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-foreground/65">{text.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading
              eyebrow={t.systems.label}
              title={t.systems.title}
              description={t.systems.intro}
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {t.systems.items.map((system, index) => (
                <motion.div
                  key={system}
                  initial={{ opacity: 0, x: -10 * flip }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.04 }}
                  className="rounded-[1.5rem] border border-foreground/10 bg-secondary/30 p-5 text-start"
                >
                  <div className="mb-4 inline-flex rounded-full bg-white p-2 text-foreground shadow-sm">
                    <CheckIcon />
                  </div>
                  <p className="text-base font-medium text-foreground/80">{system}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 overflow-hidden rounded-[2rem] bg-foreground p-6 text-background sm:p-8">
              <div className="grid gap-6 md:grid-cols-3">
                {t.systems.stats.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="rounded-2xl border border-background/10 bg-background/5 p-5"
                  >
                    <div className="text-4xl font-bold tracking-tight text-background">
                      {item.value}
                    </div>
                    <p className="mt-2 text-sm text-background/70">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-24 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading
              eyebrow={t.roads.label}
              title={t.roads.title}
              description={t.roads.intro}
              light
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-7 text-2xl font-semibold text-white">{t.roads.urbanTitle}</h3>
                <p className="mt-4 leading-7 text-slate-300">{t.roads.urbanBody}</p>
                <ul className="mt-7 space-y-3">
                  {t.roads.urban.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-200">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Truck className="h-5 w-5" />
                </div>
                <h3 className="mt-7 text-2xl font-semibold text-white">{t.roads.highwayTitle}</h3>
                <p className="mt-4 leading-7 text-slate-300">{t.roads.highwayBody}</p>
                <ul className="mt-7 space-y-3">
                  {t.roads.highway.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-200">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-foreground py-24 text-background md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading eyebrow={t.benefits.label} title={t.benefits.title} light />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {t.benefits.items.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6"
                >
                  <div className="mb-4 inline-flex rounded-full bg-white/10 p-2">
                    <Zap className="h-5 w-5 text-cyan-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
                {t.applications.label}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t.applications.title}
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {t.applications.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-foreground/10 bg-secondary/30 p-6"
                >
                  <div className="mb-4 inline-flex rounded-full bg-background p-2 text-foreground">
                    <TimerReset className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-foreground/65">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-secondary/40 py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/50">
                {t.why.label}
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
                {t.why.title}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/65 md:text-lg">
                {t.why.p1}
              </p>
              <p className="mt-5 text-base leading-relaxed text-foreground/65">{t.why.p2}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.why.tiles.map(({ title, text }, i) => {
                const Icon = WHY_ICONS[i];
                return (
                  <div
                    key={title}
                    className="rounded-[1.5rem] border border-foreground/10 bg-background p-5 shadow-card"
                  >
                    <Icon className="h-7 w-7 text-foreground" />
                    <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-foreground/60">{text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/10 bg-background py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
                {t.faq.label}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t.faq.title}
              </h2>
            </div>

            <div className="space-y-4">
              {t.faq.items.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-[1.5rem] border border-foreground/10 bg-secondary/30 p-5"
                >
                  <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
                  <p className="mt-3 text-base leading-7 text-foreground/65">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-foreground/10 bg-foreground py-28 text-background md:py-32">
          <div className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 start-1/3 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                {t.cta.label}
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{t.cta.title}</h2>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/"
                hash="contact"
                className="group inline-flex items-center gap-3 rounded-full bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5"
              >
                {t.cta.start}
                <span className="grid h-7 w-7 place-items-center rounded-full bg-foreground/10 transition-transform group-hover:rotate-45 rtl:group-hover:-rotate-45">
                  <ArrowRight className="rtl:-scale-x-100 h-4 w-4" />
                </span>
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-full border border-background/30 px-6 py-3.5 text-sm font-medium text-background/90 transition-colors hover:bg-background/10"
              >
                <ArrowIcon />
                {t.cta.all}
              </Link>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
