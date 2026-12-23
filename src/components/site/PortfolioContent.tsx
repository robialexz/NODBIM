import { ArrowUpRight, FileDown } from "lucide-react";
import { SheetGallery } from "@/components/site/SheetGallery";
import { demoSet, demoSheets, sheetFull, sheetImage } from "@/lib/demo-sheets";
import type { Locale } from "@/lib/i18n";
import realSampleOne from "@/assets/real-anonymized-01.jpg";
import realSampleTwo from "@/assets/real-anonymized-02.jpg";

const copy = {
  ro: {
    h1: "Mostre de documentație Revit MEP",
    intro:
      "Un etaj de birouri cu opt încăperi, desenat până la capăt: ventilare, încălzire, sanitare, electrice și sprinklere, coordonate între ele. Clădirea este fictivă, iar cotele se pot verifica pe fiecare planșă.",
    pdf: "Deschide setul de 6 planșe",
    ifc: "Descarcă modelul IFC",
    featured: "Problema de la care pleacă setul",
    featuredBody:
      "Pe hol, canalul principal trece pe sub grindă. Între tavan și grindă sunt 300 mm, iar canalul de 400×250, izolat și cu suport, cere 350. Planșa CO-01 arată secțiunea, varianta care încape și ce trebuie să confirme proiectantul.",
    allTitle: "Același etaj, pe discipline",
    allBody:
      "Toate planșele sunt generate din aceleași date ca modelul 3D de pe prima pagină. Când se mută un traseu, se mută peste tot.",
    showsTitle: "Ce poți verifica",
    shows: [
      "scara, cotele și grosimile de linie",
      "debitele care se închid între introducere și evacuare",
      "înălțimile de montaj față de grinzi și tavan",
      "tabelele, legenda și indicatorul",
    ],
    limitsTitle: "Ce nu dovedesc",
    limits: [
      "nu sunt un proiect de client",
      "nu sunt exportate dintr-un fișier RVT",
      "nu înlocuiesc calculele și semnătura proiectantului",
      "nu se folosesc la execuție",
    ],
    checklist: "Descarcă checklistul de verificare a planșelor",
    realTitle: "Fragmente dintr-o lucrare reală",
    realBody:
      "Două fragmente din același set de planuri. Textul a fost eliminat, cartușele decupate și imaginile estompate, ca să nu poată fi recunoscut proiectul. De aceea nu se văd detaliile.",
    realOne: "Instalații termice, fragment real anonimizat și estompat",
    realTwo: "Ventilație, fragment real anonimizat și estompat",
  },
  en: {
    h1: "Revit MEP work samples and handover evidence",
    intro:
      "One office floor with eight rooms, drawn to completion: ventilation, heating, plumbing, electrical and sprinklers, coordinated with each other. The building is fictional and the dimensions can be checked on every sheet.",
    pdf: "Open the 6-sheet set",
    ifc: "Download the IFC model",
    featured: "The problem behind the set",
    featuredBody:
      "In the corridor, the main duct has to pass under a beam. There is 300 mm between ceiling and beam, but the 400×250 duct with insulation and support needs 350. Sheet CO-01 shows the section, the option that fits and what the designer has to confirm.",
    allTitle: "The same floor, by discipline",
    allBody:
      "All sheets are generated from the same data as the 3D model on the homepage. When a route moves, it moves everywhere.",
    showsTitle: "What you can check",
    shows: [
      "scale, dimensions and line weights",
      "air flows that balance between supply and extract",
      "installation heights against beams and ceiling",
      "schedules, legend and title block",
    ],
    limitsTitle: "What they do not prove",
    limits: [
      "they are not a client project",
      "they are not exported from an RVT file",
      "they do not replace engineering calculations or sign-off",
      "they are not for construction",
    ],
    checklist: "Download the sheet-issue checklist (CSV)",
    realTitle: "Fragments from real work",
    realBody:
      "Two fragments from the same drawing set. Text was removed, title blocks cropped and the images blurred so the project cannot be recognised. That is why the detail is not visible.",
    realOne: "Thermal services, real fragment, anonymised and blurred",
    realTwo: "Ventilation, real fragment, anonymised and blurred",
  },
} as const;

const wrap = "mx-auto max-w-[1200px] px-5 md:px-8";

export function PortfolioContent({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const coordinationText = demoSheets.find((sheet) => sheet.code === "co-01")?.[locale];
  return (
    <>
      <section className={`${wrap} py-14 md:py-20`}>
        <h1 className="display-xl max-w-4xl text-[2.7rem] sm:text-6xl lg:text-7xl">{t.h1}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">{t.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={demoSet[locale]} className="btn btn-primary" target="_blank" rel="noreferrer">
            {t.pdf} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={demoSet.ifc} className="btn" download>
            {t.ifc} <FileDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="mostra-pdf" className="bg-graphite text-graphite-foreground">
        <div
          className={`${wrap} grid gap-8 py-12 md:py-16 lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-14`}
        >
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.featured}
            </h2>
            <p className="mt-5 leading-relaxed text-graphite-foreground/85">{t.featuredBody}</p>
          </div>
          <a
            href={sheetFull("co-01", locale)}
            target="_blank"
            rel="noreferrer"
            className="block bg-white"
          >
            <img
              {...sheetImage("co-01", locale)}
              sizes="(min-width: 1200px) 710px, (min-width: 1024px) 60vw, calc(100vw - 40px)"
              alt={coordinationText?.alt ?? ""}
              decoding="async"
              className="block h-auto w-full"
            />
          </a>
        </div>
      </section>

      <section id="planse" className={`${wrap} py-14 md:py-20`}>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.allTitle}
        </h2>
        <p className="mt-4 mb-10 max-w-2xl leading-relaxed text-muted-foreground">{t.allBody}</p>
        <SheetGallery locale={locale} codes={["hv-01", "it-01", "is-01", "ie-01", "si-01"]} />
      </section>

      <section className="bg-sheet">
        <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-2 md:py-16`}>
          {[
            { title: t.showsTitle, items: t.shows },
            { title: t.limitsTitle, items: t.limits },
          ].map(({ title, items }) => (
            <div key={title}>
              <h2 className="font-display text-2xl font-semibold">{title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <a
            href={`/resurse/revit-mep-sheet-issue-checklist-${locale}.csv`}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline underline-offset-4 sm:col-span-2"
            download
          >
            <FileDown size={16} aria-hidden="true" />
            {t.checklist}
          </a>
        </div>
      </section>

      <section
        id="fragmente-reale"
        className={`${wrap} grid gap-8 py-14 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-14 md:py-16`}
      >
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {t.realTitle}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t.realBody}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { src: realSampleOne, alt: t.realOne },
            { src: realSampleTwo, alt: t.realTwo },
          ].map((image) => (
            <img
              key={image.src}
              {...image}
              width={1200}
              height={815}
              loading="lazy"
              decoding="async"
              className="h-auto w-full border border-border bg-white"
            />
          ))}
        </div>
      </section>
    </>
  );
}
