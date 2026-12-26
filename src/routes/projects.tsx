import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  Sparkles,
  Plane,
  Building2,
  ShieldCheck,
  Radio,
  Zap,
  Trophy,
  MapPin,
  Handshake,
} from "lucide-react";

import heroImg from "@/assets/svc-bms-2.jpeg";
import imgEv from "@/assets/svc-ev.jpeg";
import imgSec from "@/assets/svc-security-3.png";

import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { Ltr, Rich, useI18n, type Messages } from "@/i18n";

import svcbms2 from "@/assets/svc-bms-2.jpeg";

export const Route = createFileRoute("/projects")({
  head: ({ match }) => {
    const { meta } = match.context.i18n.m.projects;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
      ],
    };
  },
  component: ProjectsPage,
});

const EASE = [0.16, 1, 0.3, 1] as const;
const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

type TimelineText = Messages["projects"]["timeline"];
type Category = keyof TimelineText["categories"];

type Milestone = {
  id: keyof TimelineText["items"];
  year: string;
  category: Exclude<Category, "All">;
  tag?: keyof TimelineText["tags"];
};

/** Newest first. Titles and descriptions are in the translation files, under the same id. */
const milestones: Milestone[] = [
  { id: "evRollout", year: "2024", category: "Mobility", tag: "flagship" },
  { id: "jizanAirport", year: "2024", category: "Aviation", tag: "flagship" },
  { id: "sportsDistrict", year: "2024", category: "Mobility" },
  { id: "heritageScada", year: "2024", category: "Industrial" },
  { id: "airbasePerimeter", year: "2023", category: "Security", tag: "defense" },
  { id: "academyBms11", year: "2022", category: "Buildings" },
  { id: "academyBms71", year: "2021", category: "Buildings", tag: "flagship" },
  { id: "perimeterIntrusion", year: "2021", category: "Security" },
  { id: "technologyAlliances", year: "2020", category: "Industrial" },
  { id: "diplomaticBms", year: "2020", category: "Buildings" },
  { id: "holyCityTraffic", year: "2019", category: "Mobility" },
  { id: "fireDetectionPoc", year: "2019", category: "Security" },
  { id: "securityHqBms", year: "2018", category: "Buildings" },
  { id: "cameraRollout", year: "2016", category: "Mobility" },
  { id: "capitalAtcs", year: "2015", category: "Mobility", tag: "flagship" },
  { id: "ptpBackhaul", year: "2015", category: "Mobility" },
  { id: "landForcesHq", year: "2014", category: "Buildings" },
  { id: "airbaseFaultLan", year: "2014", category: "Aviation" },
  { id: "projects300", year: "2013", category: "Industrial", tag: "milestone" },
  { id: "telepresence", year: "2013", category: "Security" },
  { id: "airForceUpgrade", year: "2010", category: "Aviation" },
  { id: "smartMinistryHq", year: "2009", category: "Buildings", tag: "first" },
  { id: "tunnelVentilation", year: "2007", category: "Industrial" },
  { id: "airportUpgrade", year: "2007", category: "Aviation" },
  { id: "nationalGuardWater", year: "2006", category: "Industrial" },
  { id: "energyLabBms", year: "2006", category: "Buildings" },
  { id: "energyFacilities", year: "2001", category: "Industrial" },
  { id: "hospitalityFm", year: "1999", category: "Buildings" },
  { id: "medicalCityBms", year: "1998", category: "Buildings" },
  { id: "airportDefenseCcms", year: "1997", category: "Aviation", tag: "foundingEra" },
  { id: "founded", year: "1997", category: "Industrial", tag: "origin" },
];

const categoryIcon: Record<Exclude<Category, "All">, typeof Plane> = {
  Aviation: Plane,
  Buildings: Building2,
  Mobility: Radio,
  Security: ShieldCheck,
  Industrial: Zap,
};

const categories: Category[] = [
  "All",
  "Aviation",
  "Buildings",
  "Mobility",
  "Security",
  "Industrial",
];

function Hero() {
  const t = useI18n().m.projects.hero;

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yOrb1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const yOrb2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-20 pb-24 md:pt-32 md:pb-22">
      <motion.div
        style={{ y: yOrb1 }}
        className="pointer-events-none absolute -top-32 -start-32 h-[28rem] w-[28rem] rounded-full bg-radial-mint opacity-70 blur-2xl"
      />
      <motion.div
        style={{ y: yOrb2 }}
        className="pointer-events-none absolute -top-10 end-0 h-[22rem] w-[22rem] rounded-full bg-radial-amber opacity-60 blur-2xl"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,oklch(from_var(--color-background)_l_c_h_/_0.9))]" />

      <motion.div style={{ y: yCopy }} className="relative mx-auto max-w-7xl px-6">
        <motion.div {...fadeUp}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-foreground/60 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="rtl:-scale-x-100 h-3.5 w-3.5" />
            {t.back}
          </Link>
        </motion.div>

        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mt-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-foreground/70 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            {t.pill}
          </span>
        </motion.div>

        <h1 className="mt-7 max-w-5xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]">
          <Rich text={t.title} styles={{ em: "italic text-accent", muted: "text-foreground/40" }} />
        </h1>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.25 }}
          className="mt-8 max-w-2xl text-lg text-foreground/65 leading-relaxed"
        >
          {t.intro}
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.35 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/10 md:grid-cols-4"
        >
          {t.stats.map((s) => (
            <div key={s.k} className="bg-background p-6">
              <div className="font-display text-3xl italic md:text-4xl">
                <Ltr>{s.k}</Ltr>
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-foreground/55">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          style={{ y: yImg }}
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: EASE }}
          className="relative mt-20 overflow-hidden rounded-[2.25rem] border border-foreground/10 shadow-[0_40px_120px_rgba(15,23,42,0.08)]"
        >
          <img
            src={heroImg}
            alt={t.imageAlt}
            className="h-[26rem] w-full object-cover transition-transform duration-[1300ms] ease-out hover:scale-[1.03] md:h-[34rem]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
          <div className="pointer-events-none absolute start-6 bottom-6 max-w-xl rounded-3xl bg-slate-950/20 px-4 py-3 text-sm text-white backdrop-blur-md md:start-8 md:px-5 md:py-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white">
              {t.spotlight}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{t.spotlightBody}</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

const featured = [
  { id: "ev", year: "2024", img: imgEv },
  { id: "jizan", year: "2024", img: svcbms2 },
  { id: "rcrc", year: "2023", img: imgSec },
] as const;

function Featured() {
  const t = useI18n().m.projects.featured;

  return (
    <section className="relative border-t border-foreground/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div {...fadeUp} className="flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-foreground/50">
              <span className="font-mono">01</span>
              <span className="h-px w-10 bg-foreground/20" />
              <Trophy className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </div>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              <Rich text={t.title} styles={{ em: "italic text-accent" }} />
            </h2>
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((f, i) => (
            <motion.article
              key={f.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
              className="group relative overflow-hidden rounded-3xl border border-foreground/10 bg-background shadow-lift hover-lift"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={f.img}
                  alt={t.items[f.id].title}
                  className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute start-5 top-5 flex items-center gap-2">
                  <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-foreground">
                    {f.year}
                  </span>
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white">
                    {t.items[f.id].tag}
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <h3 className="font-display text-2xl leading-tight">{t.items[f.id].title}</h3>
                  <p className="mt-2 text-sm text-white/80">{t.items[f.id].desc}</p>
                </div>
                <div className="absolute end-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-foreground opacity-0 transition-all group-hover:opacity-100">
                  <ArrowUpRight className="rtl:-scale-x-100 h-4 w-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const t = useI18n().m.projects.timeline;

  const [filter, setFilter] = useState<Category>("All");
  const filtered = useMemo(
    () => (filter === "All" ? milestones : milestones.filter((m) => m.category === filter)),
    [filter],
  );

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative border-t border-foreground/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-foreground/50">
              <span className="font-mono">02</span>
              <span className="h-px w-10 bg-foreground/20" />
              <MapPin className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              <Rich text={t.title} styles={{ em: "italic text-accent" }} />
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = filter === c;
              return (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-all ${active ? "border-foreground bg-foreground text-background" : "border-foreground/15 text-foreground/65 hover:border-foreground/40 hover:text-foreground"}`}
                >
                  {t.categories[c]}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div ref={ref} className="relative mt-16">
          <div className="pointer-events-none absolute start-4 top-0 h-full w-px bg-foreground/10 md:start-1/2" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="pointer-events-none absolute start-4 top-0 h-full w-px bg-gradient-to-b from-accent via-accent to-accent/40 md:start-1/2"
          />

          <ul className="space-y-12 md:space-y-20">
            {filtered.map((m, i) => {
              const Icon = categoryIcon[m.category];
              const text = t.items[m.id];
              const right = i % 2 === 1;
              return (
                <motion.li
                  key={m.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="relative grid grid-cols-1 gap-6 ps-12 md:grid-cols-2 md:gap-12 md:ps-0"
                >
                  <span className="absolute start-4 top-6 grid h-3 w-3 -translate-x-1/2 rtl:translate-x-1/2 place-items-center rounded-full bg-background ring-2 ring-accent md:start-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>

                  <div className={`${right ? "md:order-2 md:ps-12" : "md:pe-12 md:text-end"}`}>
                    <div
                      className={`flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-foreground/55 ${right ? "" : "md:justify-end"}`}
                    >
                      <span className="font-display text-3xl italic text-foreground md:text-4xl">
                        {m.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 px-2.5 py-1 text-[10px]">
                        <Icon className="h-3 w-3" />
                        {t.categories[m.category]}
                      </span>
                      {m.tag && (
                        <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[10px] text-accent">
                          {t.tags[m.tag]}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className={`${right ? "md:order-1 md:pe-12 md:text-end" : "md:ps-12"}`}>
                    <article className="group rounded-2xl border border-foreground/10 bg-background/60 p-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-lift">
                      <h3 className="font-display text-2xl leading-tight tracking-tight md:text-[1.65rem]">
                        {text.title}
                      </h3>
                      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-foreground/55">
                        {text.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-foreground/70 md:text-base">
                        {text.body}
                      </p>
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const t = useI18n().m.projects.partners;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="relative border-t border-foreground/10 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <motion.div
            {...fadeUp}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-foreground/50"
          >
            <span className="font-mono">03</span>
            <span className="h-px w-10 bg-foreground/20" />
            <Handshake className="h-3.5 w-3.5" />
            <span>{t.label}</span>
          </motion.div>
          <motion.h2
            {...fadeUp}
            className="mt-5 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl"
          >
            <Rich text={t.title} styles={{ em: "italic text-accent" }} />
          </motion.h2>
          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="mt-6 max-w-md text-base leading-relaxed text-foreground/65"
          >
            {t.body}
          </motion.p>
        </div>

        <motion.div style={{ y }} className="lg:col-span-7">
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/10 sm:grid-cols-2">
            {t.items.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                className="group flex items-center justify-between bg-background p-6 transition-all hover:bg-accent/5"
              >
                <span className="font-display text-lg md:text-xl">{p}</span>
                <ArrowUpRight className="rtl:-scale-x-100 h-4 w-4 text-foreground/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5 group-hover:text-foreground" />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  const t = useI18n().m.projects.cta;

  return (
    <section className="relative isolate overflow-hidden bg-foreground py-24 text-background md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 20% 30%, oklch(0.85 0.13 160 / 0.35), transparent), radial-gradient(50% 50% at 80% 70%, oklch(0.82 0.13 75 / 0.35), transparent)",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-12 md:items-end">
        <motion.div {...fadeUp} className="md:col-span-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-background/20 bg-background/10 px-3.5 py-1.5 text-xs uppercase tracking-[0.2em] text-background/80 backdrop-blur">
            {t.pill}
          </span>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            <Rich text={t.title} styles={{ em: "italic text-accent" }} />
          </h2>
        </motion.div>
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.15 }}
          className="md:col-span-4"
        >
          <p className="text-base leading-relaxed text-background/70">{t.body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="contact"
              className="group inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              {t.contact}
              <ArrowUpRight className="rtl:-scale-x-100 h-4 w-4 transition-transform group-hover:rotate-45 rtl:group-hover:-rotate-45" />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 rounded-full border border-background/25 px-5 py-3 text-sm text-background/85 transition-all hover:bg-background/10"
            >
              {t.explore}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <SiteNav />
      <Hero />
      <Featured />
      <Timeline />
      <Partners />
      <CTA />
      <SiteFooter />
    </main>
  );
}
