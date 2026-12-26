import { Link } from "@tanstack/react-router";
import { Ltr, useI18n, type Messages } from "@/i18n";
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";
import logoAsset from "../assets/logo.png";

type Col = {
  h: string;
  links: {
    label: string;
    /** Always written left to right: phone numbers and email addresses. */
    ltr?: boolean;
    to?: string;
    hash?: string;
    href?: string;
  }[];
};

const getColumns = ({ nav, footer }: Messages): Col[] => [
  {
    h: footer.company,
    links: [
      { label: nav.about, to: "/about" },
      { label: nav.solutions, to: "/solutions" },
      { label: nav.projects, to: "/projects" },
      { label: footer.contact, to: "/", hash: "contact" },
    ],
  },
  {
    h: footer.practices,
    links: [
      { label: footer.its, to: "/solutions", hash: "its" },
      { label: footer.bms, to: "/solutions", hash: "bie" },
      { label: footer.security, to: "/solutions", hash: "fire" },
      { label: footer.iot, to: "/solutions", hash: "iot" },
    ],
  },
  {
    h: footer.contact,
    links: [
      { label: EMAIL, href: EMAIL_HREF, ltr: true },
      { label: PHONE_DISPLAY, href: PHONE_HREF, ltr: true },
      { label: footer.location },
    ],
  },
];

export function SiteFooter() {
  const { m } = useI18n();
  const { nav, footer } = m;

  return (
    <footer className="bg-foreground py-14 text-background/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center" aria-label={nav.homeLink}>
            <span className="inline-flex rounded-xl bg-background p-3">
              <img src={logoAsset} alt={nav.logoAlt} className="h-12 w-auto object-contain" />
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm text-background/60">{footer.blurb}</p>
        </div>

        {getColumns(m).map((c) => (
          <div key={c.h}>
            <div className="text-xs uppercase tracking-[0.2em] text-background/40">{c.h}</div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map((l) => {
                const cls = "text-background/80 transition-colors hover:text-background";
                if (l.to) {
                  return (
                    <li key={l.label}>
                      <Link to={l.to} hash={l.hash} className={cls}>
                        {l.label}
                      </Link>
                    </li>
                  );
                }
                if (l.href) {
                  return (
                    <li key={l.label}>
                      <a href={l.href} className={cls}>
                        {l.ltr ? <Ltr>{l.label}</Ltr> : l.label}
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={l.label} className="text-background/80">
                    {l.label}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-start justify-between gap-3 border-t border-background/10 px-6 pt-6 text-xs text-background/50 sm:flex-row sm:items-center">
        <span>
          © {new Date().getFullYear()} {footer.rights}
        </span>
        <span>{footer.slogan}</span>
      </div>
    </footer>
  );
}

export default SiteFooter;
