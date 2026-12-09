import { useId, useState } from "react";
import { ArrowDown, FileDown } from "lucide-react";
import samplePreview from "@/assets/nodbim-hvac-sample-preview.webp";
import { buildProjectBrief, type ProjectBriefInput } from "@/lib/project-brief";

const sampleUrl = "/resurse/nodbim-hvac-plant-room-sample.pdf";

const copy = {
  ro: {
    title: "Începe cu o zonă din proiect",
    intro:
      "Alege o cameră tehnică, un etaj sau un pachet mic de planșe. Modelez în șablonul biroului tău, pe baza soluției aprobate de proiectant.",
    inputs: "Trimiți planul de referință, traseele aprobate și termenul dorit.",
    outputs: "Stabilim în scris modelul RVT, planșele PDF sau DWG, termenul și revizia inclusă.",
    repeat:
      "După predare, poți rezerva capacitate pentru următoarea etapă sau pentru un volum lunar.",
    quote: "Cere ofertă pentru o zonă",
    sample: "Descarcă mostra HVAC (PDF)",
    checklist: "Descarcă lista de verificare a planșelor (CSV)",
    builderTitle: "Construiește un brief pentru cererea de ofertă",
    builderIntro:
      "Completează ce știi. Brief-ul se generează aici, în browser; nu se salvează și nu se trimite automat.",
    projectArea: "Clădire, zonă și niveluri",
    designReference: "Referință aprobată, revizie și dată",
    sourceFiles: "Fișiere de referință disponibile",
    disciplines: "Discipline și zone incluse",
    equipment: "Echipamente, racorduri și cote de montaj",
    deliverables: "Livrabile și formate cerute",
    modelSetup: "Versiune Revit, șablon, coordonate sau modele legate",
    targetDate: "Termen dorit",
    openQuestions: "Constrângeri sau întrebări deschise",
    sourceOptions: ["RVT", "DWG", "PDF", "Schițe / imagini"],
    disciplineOptions: [
      "Ventilare / HVAC",
      "Instalații termice",
      "Instalații sanitare",
      "Instalații electrice",
      "Stingere incendiu",
      "Gaze",
    ],
    deliverableOptions: ["Model RVT", "Planșe PDF", "Planșe DWG"],
    generatedBrief: "Brief generat — copiază-l în descrierea cererii",
    copyBrief: "Copiază brief-ul",
    copied: "Brief copiat. Lipește-l în descrierea cererii de ofertă.",
    copyManual: "Selectează și copiază textul din câmpul de mai sus.",
    requestLink: "Mergi la formularul de ofertă",
    scopeNote:
      "Folosește referințe aprobate și marchează deciziile încă deschise; soluția și aprobarea tehnică rămân la proiectantul responsabil.",
    alt: "Planul schematic al camerei tehnice HVAC din mostra NOD BIM",
    caption: "Exemplu schematic de predare cu plan, secțiune și verificări. Pentru prezentare.",
  },
  en: {
    title: "Start with one area of your project",
    intro:
      "Choose a plant room, a floor or a small drawing package. I model it in your office template using your engineer’s approved design.",
    inputs: "Send the reference layout, approved routes and target date.",
    outputs:
      "We agree the RVT model, PDF or DWG sheets, delivery date and included revision in writing.",
    repeat: "After handover, you can reserve capacity for the next stage or a monthly workload.",
    quote: "Request a quote for one area",
    sample: "Download the HVAC sample (PDF)",
    checklist: "Download the sheet issue checklist (CSV)",
    builderTitle: "Build a project brief for your quote request",
    builderIntro:
      "Add the details you have. The brief is generated in this browser; it is not saved or sent automatically.",
    projectArea: "Building, area and levels",
    designReference: "Approved reference, revision and date",
    sourceFiles: "Available reference files",
    disciplines: "Disciplines and included areas",
    equipment: "Equipment, connections and installation heights",
    deliverables: "Required deliverables and formats",
    modelSetup: "Revit version, template, coordinates or linked models",
    targetDate: "Target date",
    openQuestions: "Constraints or open questions",
    sourceOptions: ["RVT", "DWG", "PDF", "Sketches / mark-ups"],
    disciplineOptions: [
      "HVAC",
      "Heating",
      "Plumbing / drainage",
      "Electrical",
      "Fire protection",
      "Gas",
    ],
    deliverableOptions: ["RVT model", "PDF sheets", "DWG sheets"],
    generatedBrief: "Generated brief — copy it into your request details",
    copyBrief: "Copy brief",
    copied: "Brief copied. Paste it into your quote request details.",
    copyManual: "Select and copy the text in the field above.",
    requestLink: "Go to the quote form",
    scopeNote:
      "Use approved references and flag open decisions; the responsible engineer retains design and technical approval.",
    alt: "Illustrative HVAC plant room plan from the NOD BIM sample",
    caption: "Illustrative handover with a plan, section and checks. For demonstration only.",
  },
};

export function RevitPilot({ lang = "ro" }: { lang?: "ro" | "en" }) {
  const t = copy[lang];
  const idPrefix = useId();
  const [brief, setBrief] = useState<ProjectBriefInput>({
    projectArea: "",
    designReference: "",
    sourceFiles: [],
    disciplines: [],
    equipment: "",
    deliverables: [],
    modelSetup: "",
    targetDate: "",
    openQuestions: "",
  });
  const [copyMessage, setCopyMessage] = useState("");

  const updateText = (
    field: keyof Omit<ProjectBriefInput, "sourceFiles" | "disciplines" | "deliverables">,
    value: string,
  ) => {
    setBrief((current) => ({ ...current, [field]: value }));
    setCopyMessage("");
  };

  const toggleSelection = (
    field: "sourceFiles" | "disciplines" | "deliverables",
    value: string,
  ) => {
    setBrief((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }));
    setCopyMessage("");
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildProjectBrief(brief, lang));
      setCopyMessage(t.copied);
    } catch {
      setCopyMessage(t.copyManual);
    }
  };

  return (
    <div
      id="pilot"
      className="grid scroll-mt-24 items-center gap-6 border border-border-strong bg-background p-6 md:p-8 lg:grid-cols-2 lg:gap-10"
    >
      <div>
        <h2 className="text-2xl md:text-3xl">{t.title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80">{t.intro}</p>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/80">
          <li>{t.inputs}</li>
          <li>{t.outputs}</li>
        </ul>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{t.repeat}</p>
        <details className="mt-5 border-t border-border-strong pt-4">
          <summary className="cursor-pointer text-sm font-semibold underline underline-offset-4 focus-visible:outline">
            {t.builderTitle}
          </summary>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80">
            {t.builderIntro}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm text-foreground/80">
              {t.projectArea}
              <input
                className="min-h-11 border border-border-strong bg-background px-3 text-foreground"
                type="text"
                value={brief.projectArea}
                onChange={(event) => updateText("projectArea", event.currentTarget.value)}
              />
            </label>
            <label className="grid gap-1 text-sm text-foreground/80">
              {t.designReference}
              <input
                className="min-h-11 border border-border-strong bg-background px-3 text-foreground"
                type="text"
                value={brief.designReference}
                onChange={(event) => updateText("designReference", event.currentTarget.value)}
              />
            </label>
            <fieldset className="grid gap-2 text-sm text-foreground/80">
              <legend>{t.sourceFiles}</legend>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {t.sourceOptions.map((option, index) => {
                  const id = `${idPrefix}-source-${index}`;
                  return (
                    <label className="flex items-center gap-2" htmlFor={id} key={option}>
                      <input
                        id={id}
                        type="checkbox"
                        checked={brief.sourceFiles.includes(option)}
                        onChange={() => toggleSelection("sourceFiles", option)}
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <fieldset className="grid gap-2 text-sm text-foreground/80">
              <legend>{t.disciplines}</legend>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {t.disciplineOptions.map((option, index) => {
                  const id = `${idPrefix}-discipline-${index}`;
                  return (
                    <label className="flex items-center gap-2" htmlFor={id} key={option}>
                      <input
                        id={id}
                        type="checkbox"
                        checked={brief.disciplines.includes(option)}
                        onChange={() => toggleSelection("disciplines", option)}
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <label className="grid gap-1 text-sm text-foreground/80">
              {t.equipment}
              <textarea
                className="min-h-20 border border-border-strong bg-background p-3 text-foreground"
                value={brief.equipment}
                onChange={(event) => updateText("equipment", event.currentTarget.value)}
              />
            </label>
            <fieldset className="grid gap-2 text-sm text-foreground/80">
              <legend>{t.deliverables}</legend>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {t.deliverableOptions.map((option, index) => {
                  const id = `${idPrefix}-deliverable-${index}`;
                  return (
                    <label className="flex items-center gap-2" htmlFor={id} key={option}>
                      <input
                        id={id}
                        type="checkbox"
                        checked={brief.deliverables.includes(option)}
                        onChange={() => toggleSelection("deliverables", option)}
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <label className="grid gap-1 text-sm text-foreground/80">
              {t.modelSetup}
              <input
                className="min-h-11 border border-border-strong bg-background px-3 text-foreground"
                type="text"
                value={brief.modelSetup}
                onChange={(event) => updateText("modelSetup", event.currentTarget.value)}
              />
            </label>
            <label className="grid gap-1 text-sm text-foreground/80">
              {t.targetDate}
              <input
                className="min-h-11 border border-border-strong bg-background px-3 text-foreground"
                type="text"
                value={brief.targetDate}
                onChange={(event) => updateText("targetDate", event.currentTarget.value)}
              />
            </label>
            <label className="grid gap-1 text-sm text-foreground/80 sm:col-span-2">
              {t.openQuestions}
              <textarea
                className="min-h-20 border border-border-strong bg-background p-3 text-foreground"
                value={brief.openQuestions}
                onChange={(event) => updateText("openQuestions", event.currentTarget.value)}
              />
            </label>
          </div>
          <label
            className="mt-4 grid gap-1 text-sm text-foreground/80"
            htmlFor={`${idPrefix}-generated`}
          >
            {t.generatedBrief}
            <textarea
              id={`${idPrefix}-generated`}
              className="min-h-56 border border-border-strong bg-background p-3 font-mono text-xs leading-relaxed text-foreground"
              readOnly
              value={buildProjectBrief(brief, lang)}
            />
          </label>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button type="button" className="btn btn-primary" onClick={copyBrief}>
              {t.copyBrief}
            </button>
            <a
              className="text-sm underline underline-offset-4"
              href={lang === "en" ? "#estimate" : "#estimare"}
            >
              {t.requestLink}
            </a>
          </div>
          {copyMessage ? (
            <p className="mt-3 text-sm text-muted-foreground" role="status" aria-live="polite">
              {copyMessage}
            </p>
          ) : null}
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {t.scopeNote}
          </p>
        </details>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={lang === "en" ? "#estimate" : "#estimare"} className="btn btn-primary">
            {t.quote} <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <a href={sampleUrl} download className="btn">
            <FileDown aria-hidden="true" className="size-4" /> {t.sample}
          </a>
          <a
            href={`/resurse/revit-mep-sheet-issue-checklist-${lang}.csv`}
            download
            className="btn max-w-full whitespace-normal"
          >
            <FileDown aria-hidden="true" className="size-4" /> {t.checklist}
          </a>
        </div>
      </div>
      <figure>
        <img
          src={samplePreview}
          alt={t.alt}
          width={960}
          height={679}
          loading="lazy"
          decoding="async"
          className="h-auto w-full border border-border"
        />
        <figcaption className="mt-2 text-xs text-muted-foreground">{t.caption}</figcaption>
      </figure>
    </div>
  );
}
