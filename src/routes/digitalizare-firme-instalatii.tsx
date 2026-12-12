import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileCta } from "@/components/site/MobileCta";
import { PhoneLink } from "@/components/site/PhoneLink";
import {
  canonicalUrl,
  hasWhatsapp,
  organizationId,
  phoneDisplay,
  whatsappLink,
} from "@/lib/site-config";
import { trackConversion } from "@/lib/analytics";
import {
  digital,
  digitalFaq,
  digitalPackages,
  digitalPains,
  digitalPath,
  digitalStats,
  digitalStatsSource,
  digitalWhatsapp,
} from "@/lib/digitalizare-content";

const url = canonicalUrl(digitalPath);
const title = `${digital.metaTitle} · NOD BIM`;
const label = "Digitalizare firme de instalații";

export const Route = createFileRoute("/digitalizare-firme-instalatii")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: digital.description },
      { property: "og:title", content: digital.title },
      { property: "og:description", content: digital.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ro_RO" },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: label,
          name: digital.title,
          description: digital.description,
          provider: { "@id": organizationId },
          areaServed: { "@type": "Country", name: "România" },
          offers: digitalPackages.map((p) => ({
            "@type": "Offer",
            name: p.name,
            priceCurrency: "RON",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "RON",
              minPrice: p.min,
              maxPrice: p.max,
            },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: "ro",
          mainEntity: digitalFaq.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Acasă", item: canonicalUrl("/") },
            { "@type": "ListItem", position: 2, name: label, item: url },
          ],
        }),
      },
    ],
  }),
  component: DigitalPage,
});

const wrap = "mx-auto max-w-[1200px] px-5 md:px-8";
const h2 = "max-w-3xl text-3xl md:text-[2.6rem]";
const check =
  "relative pl-7 before:absolute before:left-0 before:top-[0.45em] before:h-1.5 before:w-3 before:-rotate-45 before:border-b-2 before:border-l-2 before:border-primary";

function Ctas({ source }: { source: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {hasWhatsapp && (
        <a
          href={whatsappLink(digitalWhatsapp)}
          target="_blank"
          rel="noreferrer noopener"
          onClick={() => trackConversion("whatsapp_click", { source })}
          className="btn btn-primary"
        >
          Rezervă diagnosticul pe WhatsApp
        </a>
      )}
      <PhoneLink source={source} className="btn btn-on-dark">
        {`Sună acum: ${phoneDisplay}`}
      </PhoneLink>
      <Link to="/contact" className="btn btn-on-dark">
        Scrie-mi
      </Link>
    </div>
  );
}

function DigitalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header ctaHref="#pachete" />
      <main id="continut">
        <section className="blueprint-hero border-b border-border-strong">
          <div className={`${wrap} py-12 md:py-20`}>
            <div className="blueprint-hero__copy max-w-4xl">
              <nav aria-label="Breadcrumb" className="tech-label text-graphite-foreground/65">
                <Link to="/" className="hover:text-white">
                  Acasă
                </Link>
                <span className="px-2">/</span>
                <span className="text-graphite-foreground">{label}</span>
              </nav>
              <p className="mt-6 tech-label">Dalux · n8n · Claude AI</p>
              <h1 className="display-xl mt-4 text-[2.2rem] text-graphite-foreground sm:text-5xl lg:text-[4rem]">
                {digital.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-graphite-foreground/85 md:text-xl">
                Fiecare ofertă scrisă de mână, fiecare poză căutată prin telefon, fiecare factură
                trimisă cu o săptămână întârziere te costă bani. Pun șantierul în Dalux și biroul pe
                automat, cu n8n și AI. Tu te ocupi de lucrări.
              </p>
              <Ctas source="digitalizare_hero" />
              <p className="mt-5 text-sm text-graphite-foreground/70">
                Primul pas: diagnosticul, 2.500–4.000 RON, scăzut din implementare dacă mergi mai
                departe.
              </p>
            </div>
          </div>
        </section>

        <section className={`${wrap} py-16 md:py-24`}>
          <p className="tech-label text-primary">Sună cunoscut?</p>
          <h2 className={`${h2} mt-3`}>Nu ai doar o problemă de oameni. Ai una de hârtie.</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {digitalPains.map((pain) => (
              <li key={pain} className={`${check} text-lg`}>
                {pain}
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {digitalStats.map((s) => (
              <div key={s.value} className="border border-border-strong bg-card p-6">
                <p className="display-xl text-5xl text-primary">{s.value}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Sursa:{" "}
            <a
              href={digitalStatsSource.href}
              target="_blank"
              rel="noreferrer noopener"
              className="underline underline-offset-4 hover:text-primary"
            >
              {digitalStatsSource.label}
            </a>
            .
          </p>
        </section>

        <section id="pachete" className="border-y border-border bg-sheet">
          <div className={`${wrap} py-16 md:py-24`}>
            <p className="tech-label text-primary">Trei pachete, prețuri afișate</p>
            <h2 className={`${h2} mt-3`}>Începi mic. Plătești doar ce îți aduce ore înapoi.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Lucrez doar cu trei unelte pe care le stăpânesc: Dalux pentru șantier, n8n pentru
              automatizări și Claude pentru AI. Prețul exact îl primești în scris, înainte să
              începem. Licențele le plătești direct furnizorului.
            </p>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {digitalPackages.map((p, i) => (
                <article
                  key={p.id}
                  id={p.id}
                  className={`flex flex-col border border-border-strong p-6 md:p-8 ${
                    i === 1 ? "bg-graphite text-graphite-foreground" : "bg-card"
                  }`}
                >
                  <p className="tech-label text-primary">
                    {`Pasul ${i + 1}`}
                    {i === 1 ? " · produsul principal" : ""}
                  </p>
                  <h3 className="mt-3 text-2xl">{p.name}</h3>
                  <p className="mt-2 font-medium">{p.tagline}</p>
                  <p className="display-xl mt-6 text-3xl">{p.price}</p>
                  <p className="text-sm opacity-75">{p.unit}</p>
                  <p className="mt-2 text-sm opacity-85">{p.note}</p>
                  <ul className="mt-6 grid gap-2 text-[0.95rem]">
                    {p.items.map((item) => (
                      <li key={item} className={check}>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm opacity-75">
                    <strong>Pentru cine:</strong> {p.forWho}
                  </p>
                  <p className="mt-1 text-sm opacity-75">
                    <strong>Cu ce:</strong> {p.tools}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${wrap} py-16 md:py-24`}>
          <p className="tech-label text-primary">De ce eu</p>
          <h2 className={`${h2} mt-3`}>
            Nu sunt o agenție IT. Știu ce e un șantier de instalații.
          </h2>
          <ul className="mt-8 grid max-w-3xl gap-3">
            <li className={check}>
              Lucrez cu proiecte de instalații în Revit, AutoCAD și Dalux. Vorbim aceeași limbă:
              situații, recepții, PV-uri, modificări în execuție.
            </li>
            <li className={check}>
              Lucrezi direct cu mine, nu cu un vânzător și apoi cu altcineva. Un singur specialist,
              de la diagnostic la predare.
            </li>
            <li className={check}>
              Nu îți vând un ERP de care nu ai nevoie. Automatizez ce te doare, legat de ce
              folosești deja.
            </li>
            <li className={check}>
              Ai nevoie de modele 3D pentru coordonare? Le fac tot eu:{" "}
              <Link to="/revit-mep" className="underline underline-offset-4 hover:text-primary">
                modelare 3D în Revit
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className="border-t border-border bg-sheet">
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className={h2}>Întrebări frecvente</h2>
            <div className="mt-8 grid max-w-3xl gap-6">
              {digitalFaq.map(([q, a]) => (
                <div key={q}>
                  <h3 className="text-lg font-medium">{q}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/85">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="blueprint-hero border-t border-border-strong">
          <div className={`${wrap} py-16 md:py-24`}>
            <div className="blueprint-hero__copy max-w-3xl">
              <h2 className="display-xl text-4xl text-graphite-foreground md:text-6xl">
                Fiecare lună pe hârtie e o lună de bani pierduți.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite-foreground/80">
                Sună sau scrie azi. În diagnostic vezi negru pe alb unde pierzi și cât costă să
                repari. Planul rămâne al tău.
              </p>
              <Ctas source="digitalizare_final" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
