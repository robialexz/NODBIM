import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ShopCheckout } from "./ShopCheckout";
import { ShopFaq } from "./ShopFaq";
import { site } from "@/lib/site-config";

export default function Shop({ en }: { en: boolean }) {
  const [checked, setChecked] = useState(false);
  const title = en ? "SheetCheck for Revit sheet lists" : "SheetCheck pentru liste de planșe Revit";
  const request = en
    ? "I would like to automate a Revit workflow.\nRepeated task:\nRevit version:\nInput files:\nExpected output:\nFrequency:"
    : "Aș vrea să automatizez un flux de lucru în Revit.\nOperațiune repetitivă:\nVersiune Revit:\nFișiere de intrare:\nRezultat dorit:\nFrecvență:";
  const rows = [
    ["HV-01", en ? "Ground floor" : "Plan parter", "02", "01"],
    ["HV-02", en ? "First floor" : "Plan etaj", "01", "01"],
    ["HV-03", en ? "Sections" : "Secțiuni", "01", "—"],
    ["HV-04", en ? "Details" : "Detalii", "—", "00"],
  ];
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="continut">
        <section className="border-b border-border bg-sheet">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 md:py-24 lg:grid-cols-[1.65fr_1fr] lg:items-center">
            <div>
              <p className="tech-label text-primary">
                {en ? "NOD BIM / Digital tools" : "NOD BIM / Instrumente digitale"}
              </p>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl">
                {title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">
                {en
                  ? "Before you issue a drawing set, compare the approved register with your Revit export. Catch missing sheets, duplicate numbers, changed titles and outdated revisions."
                  : "Înainte de predare, compară registrul aprobat cu lista exportată din Revit. Găsește planșele lipsă, numerele duplicate, titlurile schimbate și reviziile vechi."}
              </p>
              <a
                className="mt-6 inline-block py-3 font-medium underline underline-offset-4"
                href="#demo"
              >
                {en ? "Try the sample register ↓" : "Încearcă registrul demonstrativ ↓"}
              </a>
            </div>
            <ShopCheckout en={en} />
          </div>
        </section>
        <section id="demo" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-16 md:px-8">
          <p className="tech-label text-primary">
            {en ? "Sample data / HVAC" : "Date demonstrative / HVAC"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold">
            {en ? "Which sheets need a second look?" : "Ce planșe trebuie reverificate?"}
          </h2>
          <p className="my-4">
            {en
              ? "Compare the revision columns. A dash means the sheet is absent."
              : "Compară reviziile din cele două liste. Linia indică o planșă absentă."}
          </p>
          <table className="w-full text-left text-sm md:text-base">
            <thead className="border-y border-border bg-sheet">
              <tr>
                {[en ? "Sheet" : "Planșă", en ? "Register" : "Registru", "Revit"].map((item) => (
                  <th className="p-3" key={item}>
                    {item}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([id, name, expected, actual]) => (
                <tr
                  key={id}
                  className={
                    checked && expected !== actual
                      ? "border-b border-border bg-amber-100 text-amber-950"
                      : "border-b border-border"
                  }
                >
                  <td className="p-3">
                    <strong>{id}</strong> {name}
                  </td>
                  <td className="p-3 font-mono">{expected}</td>
                  <td className="p-3 font-mono">{actual}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            type="button"
            className="mt-6 min-h-12 bg-foreground px-6 py-3 font-medium text-background hover:bg-primary"
            onClick={() => setChecked(!checked)}
          >
            {checked
              ? en
                ? "Reset"
                : "Resetează"
              : en
                ? "Compare sample lists"
                : "Compară listele exemplu"}
          </button>
          <p role="status" className="mt-5 font-medium">
            {checked &&
              (en
                ? "3 differences. HV-01 has an older revision, HV-03 is missing and HV-04 is extra."
                : "3 diferențe. HV-01 are o revizie veche, HV-03 lipsește, iar HV-04 apare în plus.")}
          </p>
        </section>
        <section className="bg-graphite text-graphite-foreground">
          <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
            <h2 className="font-display text-3xl font-semibold">
              {en ? "Custom Revit automation" : "Automatizări Revit la comandă"}
            </h2>
            <p className="my-5 max-w-2xl leading-relaxed">
              {en
                ? "Do you rename sheets, prepare exports or check parameters by hand? Send an anonymised example and your expected output. We will scope a pilot and agree on the checks before quoting."
                : "Redenumești manual planșe, pregătești exporturi sau verifici parametri? Trimite un exemplu anonimizat și rezultatul dorit. Stabilim ce testăm într-un proiect pilot înainte de ofertare."}
            </p>
            <a
              className="inline-block border border-current px-5 py-3"
              href={
                "mailto:" +
                site.email +
                "?subject=Revit%20workflow&body=" +
                encodeURIComponent(request)
              }
            >
              {en ? "Request a workflow quote" : "Cere ofertă pentru automatizare"}
            </a>
          </div>
        </section>
        <ShopFaq en={en} />
      </main>
      <Footer />
    </div>
  );
}
