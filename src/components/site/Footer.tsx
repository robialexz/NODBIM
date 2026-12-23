import { Mail, Phone } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  site,
  disclaimer,
  whatsappLink,
  defaultWhatsappMessage,
  defaultWhatsappMessageEn,
  quoteContextForPath,
  hasWhatsapp,
  hasEmail,
  phoneHref,
  socialProfiles,
} from "@/lib/site-config";
import { enHomePath, enRootPath, useLocale } from "@/lib/i18n";
import { PhoneLink } from "@/components/site/PhoneLink";
import { trackConversion } from "@/lib/analytics";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

const copy = {
  ro: {
    tagline: site.tagline,
    description:
      "Modelare 3D în Revit pentru orice tip de instalație: ventilare, termice, sanitare, electrice, stingere incendiu și gaze. Plus desenare AutoCAD și PDF în DWG.",
    nav: "Navigație footer",
    social: "NOD BIM pe rețelele sociale",
    servicesTitle: "Servicii",
    services: [
      { label: "Modelare 3D instalații în Revit", href: "/revit-mep" },
      { label: "Ventilare și climatizare", href: "/hvac" },
      { label: "Instalații termice", href: "/instalatii-termice" },
      { label: "Instalații sanitare", href: "/instalatii-sanitare" },
      { label: "Instalații electrice", href: "/instalatii-electrice" },
      { label: "Stingere incendiu", href: "/instalatii-stingere-incendiu" },
      { label: "Familii Revit", href: "/familii-revit" },
      { label: "Desenare AutoCAD", href: "/autocad-dwg" },
      { label: "PDF în DWG", href: "/pdf-in-dwg" },
      { label: "Digitalizare firme de instalații", href: "/digitalizare-firme-instalatii" },
    ],
    siteTitle: "Site",
    site: [
      { label: "Exemple", href: "/portofoliu" },
      { label: "Ghid proiectare 3D instalații", href: "/proiectare-3d-instalatiilor" },
      { label: "Jurnal tehnic", href: "/blog" },
      { label: "Despre", href: "/despre" },
      { label: "Contact", href: "/contact" },
      { label: "Întrebări frecvente", href: "/#faq" },
    ],
    legal: [
      { label: "Politica de confidențialitate", href: "/politica-de-confidentialitate" },
      { label: "Politica de cookies", href: "/politica-cookies" },
      { label: "Termeni și condiții", href: "/termeni-si-conditii" },
      { label: "Informații legale", href: "/informatii-legale" },
    ],
    cookies: "Preferințe cookies",
    whatsapp: defaultWhatsappMessage,
    disclaimer,
  },
  en: {
    tagline: "BIM · REVIT MEP · CAD PRODUCTION",
    description:
      "Revit MEP outsourcing and BIM production support for engineering teams: models, drawings and documentation delivered as RVT, DWG and PDF.",
    nav: "Footer navigation",
    social: "NOD BIM on social media",
    servicesTitle: "",
    services: [],
    siteTitle: "Site",
    site: [
      { label: "Home", href: enRootPath },
      { label: "Revit MEP outsourcing", href: enHomePath },
      { label: "AutoCAD drafting", href: "/en/autocad-drafting" },
      { label: "Project guides", href: "/en/blog" },
      { label: "About", href: "/en/about" },
      { label: "Contact", href: `${enRootPath}#estimate` },
    ],
    legal: [
      { label: "Privacy policy", href: "/en/privacy" },
      { label: "Cookie policy", href: "/en/cookies" },
      { label: "Legal information (Romanian)", href: "/informatii-legale" },
    ],
    cookies: "Cookie preferences",
    whatsapp: defaultWhatsappMessageEn,
    disclaimer:
      "Services cover BIM modelling, drafting and documentation. Engineering design, calculations, checking and sign-off remain with the client's responsible engineer.",
  },
};

export function Footer() {
  const t = copy[useLocale()];
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const message = quoteContextForPath(pathname)?.whatsappMessage ?? t.whatsapp;
  return (
    <footer className="site-footer border-t border-border-strong bg-graphite pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-graphite-foreground lg:pb-0">
      <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              {site.businessName}
            </p>
            <p className="tech-label mt-3 text-graphite-foreground/60">{t.tagline}</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-graphite-foreground/70">
              {t.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label={t.social}>
              {socialProfiles.map((profile) => (
                <li key={profile.url}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener"
                    className="underline decoration-graphite-foreground/40 underline-offset-4 hover:decoration-graphite-foreground"
                  >
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="md:col-span-5" aria-label={t.nav}>
            <div className={`grid grid-cols-2 gap-8 ${t.services.length ? "sm:grid-cols-3" : ""}`}>
              {t.services.length > 0 && (
                <div>
                  <p className="tech-label text-graphite-foreground/60">{t.servicesTitle}</p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {t.services.map((l) => (
                      <li key={l.href}>
                        <Link to={l.href} className="hover:underline">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="tech-label text-graphite-foreground/60">{t.siteTitle}</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {t.site.map((l) => (
                    <li key={l.href}>
                      <a
                        href={
                          pathname === "/en/autocad-drafting" && l.href === `${enRootPath}#estimate`
                            ? "/en/autocad-drafting#estimate"
                            : l.href
                        }
                        className="hover:underline"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="tech-label text-graphite-foreground/60">Legal</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {t.legal.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="hover:underline">
                        {l.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event("nod:open-consent"))}
                      className="hover:underline"
                    >
                      {t.cookies}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
          {(phoneHref || hasWhatsapp || hasEmail) && (
            <div className="md:col-span-3">
              <p className="tech-label text-graphite-foreground/60">Contact</p>
              <ul className="mt-4 space-y-3 text-sm">
                {phoneHref && (
                  <li className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-graphite-foreground/25">
                      <Phone size={16} aria-hidden="true" />
                    </span>
                    <PhoneLink source="footer" className="hover:underline" />
                  </li>
                )}
                {hasWhatsapp && (
                  <li>
                    <a
                      href={whatsappLink(message)}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={() => trackConversion("whatsapp_click", { source: "footer" })}
                      className="group flex items-center gap-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-graphite-foreground/25">
                        <WhatsAppIcon />
                      </span>
                      <span className="group-hover:underline">WhatsApp</span>
                    </a>
                  </li>
                )}
                {hasEmail && (
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      onClick={() => trackConversion("email_click", { source: "footer" })}
                      className="group flex items-center gap-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-graphite-foreground/25">
                        <Mail size={16} />
                      </span>
                      <span className="group-hover:underline">{site.email}</span>
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-8 max-w-sm text-xs leading-relaxed text-graphite-foreground/55">
                {t.disclaimer}
              </p>
            </div>
          )}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-graphite-foreground/15 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="tech-label text-graphite-foreground/60">
            © {new Date().getFullYear()} {site.businessName}
          </p>
          <p className="tech-label text-graphite-foreground/60">RVT · DWG · PDF</p>
        </div>
      </div>
    </footer>
  );
}
