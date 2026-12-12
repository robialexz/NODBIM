import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { QuoteForm } from "@/components/site/QuoteForm";
import { MobileCta } from "@/components/site/MobileCta";
import { PhoneLink } from "@/components/site/PhoneLink";
import { PriceEstimator } from "@/components/site/PriceEstimator";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import WorkflowShowcase from "@/components/site/WorkflowShowcase";
import { BimHomeScene } from "@/components/site/BimHomeScene";
import {
  site,
  whatsappLink,
  quoteContextForPath,
  hasWhatsapp,
  hasEmail,
  canonicalUrl,
  organizationId,
  phoneHref,
  phoneDisplay,
} from "@/lib/site-config";
import { process, faq } from "@/lib/home-content";
import { estimateLabel, offerSchema, rateLabel } from "@/lib/pricing";
import { trackConversion } from "@/lib/analytics";
import { hreflangLinks } from "@/lib/i18n";

import demoPlan from "@/assets/demo-plan.svg";
import demoPlanScan from "@/assets/demo-plan-scan.webp";
import demoPlanScan640 from "@/assets/demo-plan-scan-640.webp";
import realHeating from "@/assets/real-anonymized-01.jpg";
import realVentilation from "@/assets/real-anonymized-02.jpg";
import syntheticCoordination from "@/assets/synthetic-mep-coordination.svg";

const title = "Modelare 3D instalații în Revit — orice instalație · NOD BIM";
const description = `Desenăm în 3D, în Revit, orice instalație: ventilare, termice, sanitare, electrice, sprinklere, gaze. Planșe din model, RVT/DWG/PDF. Planșe complete ${estimateLabel("instalatii", 1)}.`;
const url = canonicalUrl("/");

/** Întrebările afișate pe pagină; aceleași intră în FAQPage. */
const homeFaq = faq.slice(0, 6);

const examples: {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  provenance: string;
  fit: string;
}[] = [
  {
    src: realHeating,
    alt: "Fragment anonimizat dintr-o planșă reală de instalații termice",
    width: 1200,
    height: 815,
    caption: "Instalații termice",
    provenance: "Fragment real anonimizat",
    fit: "object-contain",
  },
  {
    src: realVentilation,
    alt: "Fragment anonimizat dintr-o planșă reală de ventilație",
    width: 1200,
    height: 815,
    caption: "Ventilație",
    provenance: "Fragment real anonimizat",
    fit: "object-contain",
  },
  {
    src: syntheticCoordination,
    alt: "Schemă axonometrică sintetică de coordonare a traseelor MEP într-o clădire fictivă.",
    width: 1448,
    height: 1086,
    caption: "Coordonare MEP · schemă explicativă",
    provenance: "Diagramă sintetică · scenariu fictiv",
    fit: "object-contain",
  },
];

const projectGuides = [
  {
    title: "Cât costă cu adevărat o planșă de instalații? Anatomia unui preț",
    description: "Ce influențează oferta și ce intră în pregătirea unei planșe complete.",
    slug: "cat-costa-o-plansa-de-instalatii",
  },
  {
    title: "Ce fișiere să trimiți pentru modelare MEP — ghid pentru arhitecți și beneficiari",
    description: "Lista de verificare pentru RVT, DWG, PDF și schițe înainte de estimare.",
    slug: "ce-fisiere-trimiti-pentru-modelare-mep",
  },
  {
    title: "Cum verifici un model Revit primit de la altcineva — checklist de preluare",
    description: "Puncte de control înainte să preiei un model și să stabilești termenul.",
    slug: "cum-verifici-un-model-revit-primit",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ro_RO" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflangLinks("/")],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: site.businessName,
              url,
              inLanguage: ["ro-RO", "en"],
              publisher: { "@id": organizationId },
            },
            {
              "@type": "Service",
              name: "Modelare 3D în Revit pentru orice tip de instalație",
              description,
              url,
              provider: { "@id": organizationId },
              offers: [
                offerSchema("redesenare"),
                offerSchema("corectare"),
                offerSchema("instalatii"),
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: homeFaq.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

const wrap = "mx-auto max-w-[1200px] px-5 md:px-8";
const sectionPad = "py-16 md:py-24";
const h2 = "max-w-3xl text-3xl md:text-[2.6rem]";
const textLink =
  "font-medium underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary";
/** Punct de listă cu bifă desenată din două laturi de chenar. */
const check =
  "relative pl-7 before:absolute before:left-0 before:top-[0.45em] before:h-1.5 before:w-3 before:-rotate-45 before:border-b-2 before:border-l-2 before:border-primary";
const onGraphiteHover =
  "hover:border-graphite-foreground hover:bg-graphite-foreground hover:text-graphite";

function Home() {
  const waHref = whatsappLink(quoteContextForPath("/")?.whatsappMessage ?? "");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="continut">
        <BimHomeScene />
        <WorkflowShowcase en={false} />

        {/* DOVADĂ HVAC */}
        <section id="mostra-hvac" className="border-b border-border bg-sheet">
          <div
            className={`${wrap} ${sectionPad} grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}
          >
            <div className="min-w-0">
              <p className="tech-label text-primary">Mostră PDF · HVAC · date sintetice</p>
              <h2 className={`${h2} mt-4`}>Vezi cum arată o predare tehnică</h2>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                Mostra conține planul unei camere tehnice, o secțiune, tabelul echipamentelor,
                legendă și note de proiect. Este realizată pentru prezentare, fără date de client,
                și nu se folosește la execuție.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/resurse/nodbim-hvac-plant-room-sample.pdf"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Deschide mostra PDF
                </a>
                <Link to="/revit-mep" hash="pilot" className="btn">
                  Vezi scope-ul pilotului
                </Link>
              </div>
              <a
                href="/resurse/revit-mep-sheet-issue-checklist-ro.csv"
                className={`mt-4 inline-flex min-h-11 items-center ${textLink}`}
              >
                Descarcă checklistul de verificare a planșelor
              </a>
              <Link
                to="/revit-mep"
                hash="modelare-din-planuri"
                className={`mt-2 inline-flex min-h-11 items-center ${textLink}`}
              >
                Vezi fluxul de la plan 2D la model 3D și mostrele IFC/PDF
              </Link>
            </div>
            <figure
              data-ui="home-evidence"
              className="min-w-0 overflow-hidden border border-border-strong bg-white"
            >
              <img
                src="/resurse/nodbim-hvac-sample-preview.webp"
                alt="Previzualizare a mostrei HVAC: plan, tabel de echipamente, legendă și notă de proiect"
                width={960}
                height={679}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
              <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                Exemplu demonstrativ, cu date sintetice. Nu este proiect de client.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* DOUĂ INTRĂRI */}
        <section id="servicii" className={`${wrap} ${sectionPad}`}>
          <h2 className={h2}>Orice instalație, modelată 3D în Revit</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
            Ventilare și climatizare, încălzire, sanitare și canalizare, electrice și curenți slabi,
            stingere incendiu, gaze și fotovoltaice. Toate disciplinele în același model, cu
            planșele scoase din model. Lucrez pe soluția proiectantului, pentru birouri de
            proiectare, antreprenori și instalatori.
          </p>
          <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-[1.45fr_0.85fr]">
            <Link to="/revit-mep" className="service-card service-card--primary group grid gap-4">
              <p className="tech-label text-[#a9c4f5]">Modelare 3D în Revit</p>
              <h3 className="text-2xl md:text-[1.7rem]">
                Am nevoie de modelul 3D al instalațiilor
              </h3>
              <p className="max-w-prose leading-relaxed text-muted-foreground">
                Ai planurile 2D și soluția tehnică, dar nu și timp pentru modelare. Preiau modelarea
                tuturor instalațiilor și planșele, pe template-ul și standardele tale.
              </p>
              <span className="mt-auto inline-flex min-h-11 items-center font-medium text-[#b9cefb] underline decoration-[#b9cefb]/50 underline-offset-4">
                Vezi ce instalații modelez →
              </span>
            </Link>
            <Link
              to="/autocad-dwg"
              className="service-card service-card--secondary group grid gap-4"
            >
              <p className="tech-label text-primary">AutoCAD · PDF în DWG</p>
              <h3 className="text-2xl md:text-[1.7rem]">Am un plan de redesenat</h3>
              <p className="max-w-prose leading-relaxed text-muted-foreground">
                Ai un PDF, o scanare sau o schiță de mână și îți trebuie fișier DWG editabil, la
                scară, cu layere ordonate.
              </p>
              <span className="mt-2 font-medium transition-colors group-hover:text-primary">
                {`Redesenare: ${rateLabel("redesenare")} →`}
              </span>
            </Link>
          </div>
          <nav aria-label="Servicii pe discipline" className="mt-8 border-t border-border pt-6">
            <p className="tech-label text-muted-foreground">Modelare 3D pe discipline</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <li>
                <Link to="/hvac" className={textLink}>
                  Ventilare și climatizare
                </Link>
              </li>
              <li>
                <Link to="/instalatii-termice" className={textLink}>
                  Instalații termice
                </Link>
              </li>
              <li>
                <Link to="/instalatii-sanitare" className={textLink}>
                  Instalații sanitare și canalizare
                </Link>
              </li>
              <li>
                <Link to="/instalatii-electrice" className={textLink}>
                  Instalații electrice
                </Link>
              </li>
              <li>
                <Link to="/instalatii-stingere-incendiu" className={textLink}>
                  Stingere incendiu
                </Link>
              </li>
              <li>
                <Link to="/pdf-in-dwg" className={textLink}>
                  Redesenare PDF în DWG
                </Link>
              </li>
            </ul>
          </nav>
        </section>

        {/* COMPARAȚIE */}
        <section className="border-y border-border bg-sheet">
          <div
            className={`${wrap} ${sectionPad} grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16`}
          >
            <div className="min-w-0">
              <p className="tech-label text-muted-foreground">PDF în DWG</p>
              <h2 className={`${h2} mt-4`}>Dintr-o scanare neclară, un desen pe care poți lucra</h2>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                Mută glisorul ca să compari. Scanările le redesenez linie cu linie și le verific la
                scară; PDF-urile vectoriale le import și le curăț.
              </p>
              <ul className="mt-6 grid gap-3">
                <li className={check}>Scară verificată după cotele din original</li>
                <li className={check}>Layere denumite și separate pe tipuri de elemente</li>
                <li className={check}>Planșă pregătită pentru tipărit, cu indicator (cartuș)</li>
              </ul>
            </div>
            <BeforeAfter
              clean={demoPlan}
              scan={demoPlanScan}
              scanSrcSet={`${demoPlanScan640} 640w, ${demoPlanScan} 960w`}
              alt="Scanare înclinată și neclară a planului unui apartament cu două camere"
              cleanAlt="Același plan redesenat, cu linii clare, cote și indicator de planșă"
              note="Exemplu demonstrativ, desenat pentru această pagină."
            />
          </div>
        </section>

        {/* DIGITALIZARE */}
        <section className="blueprint-hero border-y border-border-strong">
          <div className={`${wrap} ${sectionPad}`}>
            <div className="blueprint-hero__copy max-w-3xl">
              <p className="tech-label">Nou · Dalux · n8n · Claude AI</p>
              <h2 className={`${h2} mt-4 text-graphite-foreground`}>
                Firma ta de instalații încă merge pe hârtie și WhatsApp?
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-graphite-foreground/80">
                Pun șantierul în Dalux și biroul pe automat: de la cerere la ofertă și factură, cu
                n8n și AI. Diagnosticul pornește de la 2.500 RON.
              </p>
              <Link to="/digitalizare-firme-instalatii" className="btn btn-primary mt-7">
                Vezi pachetele de digitalizare
              </Link>
            </div>
          </div>
        </section>

        {/* PREȚURI */}
        <section id="preturi" className="pricing-section border-y border-border">
          <div className={`${wrap} ${sectionPad}`}>
            <p className="tech-label text-primary">Tarif transparent</p>
            <h2 className={`${h2} mt-3`}>Află cam cât costă înainte să suni</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Alege numărul de planșe complete de instalații pentru un total orientativ. Tarifele
              pentru redesenare și corecturi CAD în România sunt afișate în RON.
            </p>
            <div className="mt-8 md:mt-12">
              <PriceEstimator defaultType="instalatii" jobTypes={["instalatii"]} />
            </div>
          </div>
        </section>

        {/* VIZUALURI DEMONSTRATIVE */}
        <section id="portofoliu" className="border-y border-border bg-sheet">
          <div className={`${wrap} ${sectionPad}`}>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div>
                <p className="tech-label text-primary">Portofoliu HVAC / MEP</p>
                <h2 className={`${h2} mt-3`}>Fragmente din lucrări reale și mostre</h2>
              </div>
              <Link to="/portofoliu" className={`inline-flex min-h-11 items-center ${textLink}`}>
                Vezi mostrele și PDF-ul
              </Link>
            </div>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
              Primele două imagini provin din același set real de planșe și sunt anonimizate. Schema
              de coordonare MEP este o demonstrație sintetică.
            </p>
            <div className="mt-8 grid gap-7 md:mt-12 md:grid-cols-12 md:gap-6">
              {examples.map((ex) => (
                <figure key={ex.caption} className="min-w-0 md:col-span-4">
                  <img
                    src={ex.src}
                    {...(ex.srcSet
                      ? {
                          srcSet: ex.srcSet,
                          sizes: "(min-width:768px) 370px, calc(100vw - 32px)",
                        }
                      : {})}
                    alt={ex.alt}
                    width={ex.width}
                    height={ex.height}
                    loading="lazy"
                    className={`w-full border border-border-strong bg-white ${ex.fit}`}
                  />
                  <figcaption className="mt-3 grid gap-1">
                    <span className="font-display text-xl font-semibold [font-stretch:88%]">
                      {ex.caption}
                    </span>
                    <span className="tech-label text-muted-foreground">{ex.provenance}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* GHIDURI PENTRU COLABORARE */}
        <section className={`${wrap} ${sectionPad}`}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
            <div className="min-w-0">
              <p className="tech-label text-primary">Ghiduri Revit MEP</p>
              <h2 className={`${h2} mt-3`}>Clarifică fișierele, verificările și oferta</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                Vezi ce pregătești pentru modelare, ce verifici la preluarea unui model și cum se
                construiește oferta pentru o planșă de instalații.
              </p>
              <p className="mt-4">
                <Link to="/revit-mep" className={`inline-flex min-h-11 items-center ${textLink}`}>
                  Vezi livrabilele și condițiile modelării →
                </Link>
              </p>
            </div>
            <ul className="border-y border-border-strong">
              {projectGuides.map((guide) => (
                <li key={guide.slug} className="border-b border-border last:border-b-0">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: guide.slug }}
                    className="group grid gap-2 px-4 py-5 hover:bg-sheet"
                  >
                    <span className="font-display text-xl font-semibold [font-stretch:88%] group-hover:text-primary">
                      {guide.title}
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {guide.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROCES */}
        <section className={`${wrap} ${sectionPad}`}>
          <h2 className={h2}>Patru pași, fără surprize la preț</h2>
          <ol className="mt-8 grid gap-y-8 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
            {process.map((step, i) => (
              <li key={step.title} className="process-step pr-6 pt-5">
                <span
                  className="font-display text-2xl font-semibold text-primary"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="mt-2 text-xl">{step.title}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* LUCREZI DIRECT CU MINE */}
        <section className="border-y border-border bg-sheet">
          <div className={`${wrap} ${sectionPad} grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
            <div className="min-w-0">
              <h2 className={h2}>Lucrezi direct cu mine</h2>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                Am 4 ani de experiență în Revit și AutoCAD și desenez personal fiecare planșă. Cine
                îți face oferta este și cine lucrează pe fișierele tale. NOD BIM este numele sub
                care ofer aceste servicii, nu o societate.
              </p>
              <p className="mt-4">
                <Link to="/despre" className={`inline-flex min-h-11 items-center ${textLink}`}>
                  Despre mine
                </Link>
              </p>
            </div>
            <ul className="grid content-start gap-5 text-lg leading-snug lg:pt-2">
              <li className={check}>
                Înainte de orice plată, oferta scrisă precizează livrabilele, prețul, termenul și
                documentele disponibile pentru contractare și plată.
              </li>
              <li className={check}>
                Fișierele tale nu sunt publicate și nu ajung la altcineva; la cerere semnez un acord
                de confidențialitate
              </li>
              <li className={check}>
                Desenez și modelez; calculele, verificarea și semnătura rămân la proiectantul
                autorizat
              </li>
            </ul>
          </div>
        </section>

        {/* ÎNTREBĂRI */}
        <section id="faq" className={`${wrap} ${sectionPad}`}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className={h2}>Întrebări frecvente</h2>
            <div>
              {homeFaq.map(([q, a], i) => (
                <details
                  key={q}
                  open={i === 0}
                  className="group border-t border-border-strong last:border-b"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {q}
                    <span
                      className="font-mono text-xl leading-none text-primary transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[60ch] pb-5 leading-relaxed text-muted-foreground">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* APEL FINAL CU FORMULAR */}
        <section id="estimare" className="blueprint-hero text-graphite-foreground">
          <div className={`${wrap} ${sectionPad} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
            <div className="blueprint-hero__copy min-w-0">
              <h2 className="display-xl text-4xl md:text-6xl">Ai de predat planșe sau un model?</h2>
              <p className="mt-6 max-w-md leading-relaxed text-graphite-foreground/75">
                Trimite un brief scurt; nu trebuie să încarci fișiere aici. După ce clarificăm
                scope-ul, le poți partaja prin canalul agreat. Primești oferta în scris, de regulă
                în 1–2 zile lucrătoare.
              </p>
              {(phoneHref || hasWhatsapp) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  <PhoneLink source="final_cta" className={`btn btn-primary ${onGraphiteHover}`}>
                    {`Sună: ${phoneDisplay}`}
                  </PhoneLink>
                  {hasWhatsapp && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={() => {
                        trackConversion("whatsapp_click", { source: "final_cta" });
                      }}
                      className={`btn border-graphite-foreground/50 text-graphite-foreground ${onGraphiteHover}`}
                    >
                      Scrie pe WhatsApp
                    </a>
                  )}
                </div>
              )}
              {hasEmail && (
                <p className="mt-5 text-sm text-graphite-foreground/75">
                  {phoneHref || hasWhatsapp ? "sau scrie" : "Scrie"} la{" "}
                  <a
                    href={`mailto:${site.email}`}
                    onClick={() => {
                      trackConversion("email_click", { source: "final_cta" });
                    }}
                    className="inline-flex min-h-11 items-center font-medium text-graphite-foreground underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                </p>
              )}
            </div>
            {/* Formularul este o planșă deschisă pe fundal grafit: își păstrează culorile. */}
            <div className="min-w-0 text-foreground [&_:focus-visible]:outline-primary">
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
