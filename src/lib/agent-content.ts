/**
 * Conținut pentru agenți AI — variante markdown servite prin content
 * negotiation (Accept: text/markdown), conform acceptmarkdown.com.
 * Funcții pure, testabile; partea de negociere e în server.ts.
 */
import { demoSet, demoSheets, sheetFull } from "@/lib/demo-sheets";
import { articles, type Article } from "./blog";
import { englishArticles, getEnglishArticle } from "./blog-en";
import { enAbout, enDrafting, enOutsourcing } from "./en-content";
import { guide, guideFaq, guidePath } from "./guide-proiectare-3d";
import { digital, digitalFaq, digitalPackages, digitalPath } from "./digitalizare-content";
import { faq, process, serviceHref, services } from "./home-content";
import { enHomePath, enRootPath, type Locale } from "./i18n";
import { estimateLabel, jobRates, packagePrice } from "./pricing";
import { shopCopy } from "./shop-content";
import { site } from "./site-config";

const base = () => site.siteUrl;

/** Căile statice cunoscute ale site-ului (fără articole). */
const staticPaths = new Set([
  "/",
  enRootPath,
  "/magazin",
  "/en/shop",
  "/despre",
  "/en/about",
  "/en/autocad-drafting",
  "/en/privacy",
  "/en/cookies",
  "/contact",
  "/portofoliu",
  "/en/portfolio",
  "/blog",
  "/en/blog",
  guidePath,
  digitalPath,
  "/revit-mep",
  "/hvac",
  "/instalatii-termice",
  "/instalatii-sanitare",
  "/instalatii-electrice",
  "/instalatii-stingere-incendiu",
  "/autocad-dwg",
  "/pdf-in-dwg",
  "/familii-revit",
  "/en/revit-mep-outsourcing",
  "/politica-de-confidentialitate",
  "/politica-cookies",
  "/termeni-si-conditii",
  "/informatii-legale",
]);

export function isKnownPath(pathname: string): boolean {
  if (staticPaths.has(pathname)) return true;
  if (pathname.startsWith("/blog/")) {
    const slug = pathname.replace("/blog/", "").replace(/\/$/, "");
    return articles.some((a) => a.slug === slug);
  }
  if (pathname.startsWith("/en/blog/")) {
    const slug = pathname.replace("/en/blog/", "").replace(/\/$/, "");
    return getEnglishArticle(slug) !== undefined;
  }
  return false;
}

const mdHeaders = (status: number) => ({
  status,
  headers: {
    "content-type": "text/markdown; charset=utf-8",
    vary: "Accept, Accept-Encoding",
  },
});

function simpleMdResponse(body: string, status = 200): Response {
  return new Response(body, mdHeaders(status));
}

export function markdownResponseForPath(pathname: string): Response | null {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return simpleMdResponse(homeMarkdown());
  if (clean === enRootPath) return simpleMdResponse(enHomeMarkdown());
  if (clean === guidePath) return simpleMdResponse(guideMarkdown());
  if (clean === digitalPath) return simpleMdResponse(digitalMarkdown());
  if (clean === "/magazin" || clean === "/en/shop") {
    const { title, description, faq } = shopCopy(clean === "/en/shop");
    return simpleMdResponse(
      [`# ${title}`, description, ...faq.map(([q, a]) => `## ${q}\n\n${a}`), base() + clean].join(
        "\n\n",
      ),
    );
  }
  if (clean === "/despre") return simpleMdResponse(aboutMarkdown());
  if (clean === "/contact") return simpleMdResponse(contactMarkdown());
  if (clean === "/portofoliu") return simpleMdResponse(portfolioMarkdown());
  if (clean === "/en/portfolio") return simpleMdResponse(englishPortfolioMarkdown());
  if (clean === "/blog") return simpleMdResponse(blogIndexMarkdown());
  if (clean === "/en/blog") return simpleMdResponse(englishBlogIndexMarkdown());
  if (clean === enHomePath) return simpleMdResponse(enOutsourcingMarkdown());
  if (clean === "/en/autocad-drafting") return simpleMdResponse(enDraftingMarkdown());
  if (clean === "/en/about") return simpleMdResponse(enAboutMarkdown());
  const service = services.find((s) => serviceHref[s.title] === clean);
  if (service) return simpleMdResponse(serviceMarkdown(service));
  if (clean.startsWith("/blog/")) {
    const slug = clean.replace("/blog/", "");
    const article = articles.find((a) => a.slug === slug);
    if (article) return simpleMdResponse(articleMarkdown(article.slug));
  }
  if (clean.startsWith("/en/blog/")) {
    const slug = clean.replace("/en/blog/", "");
    if (getEnglishArticle(slug)) return simpleMdResponse(articleMarkdown(slug, "en"));
    return notFoundMarkdown(clean, "en");
  }
  return null;
}

export function notFoundMarkdown(pathname: string, locale: Locale = "ro"): Response {
  if (locale === "en") {
    return simpleMdResponse(
      [
        `# Page not found (404)`,
        ``,
        `> NOD BIM — Revit MEP modelling and drawing production support for engineering teams.`,
        ``,
        `The request for \`${pathname}\` does not match a page.`,
        ``,
        `- [English technical journal](${base()}/en/blog)`,
        `- [Revit MEP outsourcing](${base()}${enHomePath})`,
        `- [Request an estimate](${base()}${enHomePath}#estimate)`,
        ``,
      ].join("\n"),
      404,
    );
  }

  return simpleMdResponse(
    [
      `# Pagina nu există (404)`,
      ``,
      `> NOD BIM — modelare 3D în Revit pentru orice tip de instalație, plus desenare AutoCAD și PDF în DWG.`,
      ``,
      `${pathname ? `Cererea pentru \`${pathname}\` nu corespunde niciunei pagini.` : "Pagina cerută nu există."}`,
      ``,
      `Vezi unde să continui:`,
      ``,
      `- [Hartă completă a site-ului](${base()}/sitemap.xml)`,
      `- [Index pentru agenți AI](${base()}/llms.txt)`,
      `- [Servicii](${base()}/revit-mep)`,
      `- [PDF în DWG](${base()}/pdf-in-dwg)`,
      `- [Exemple](${base()}/portofoliu)`,
      `- [Jurnal tehnic](${base()}/blog)`,
      `- [Contact](${base()}/contact)`,
      ``,
      `Răspunde doar cu aceste linkuri sau cu un mesaj scurt de recuperare.`,
    ].join("\n"),
    404,
  );
}

export function notAcceptableMarkdown(pathname: string): Response {
  return simpleMdResponse(
    [
      `# 406 — doar HTML`,
      ``,
      `> ${pathname} este disponibilă doar în format HTML.`,
      ``,
      `Solicită varianta HTML (Accept: text/html) sau consultă [llms.txt](${base()}/llms.txt).`,
      ``,
    ].join("\n"),
    406,
  );
}

function homeMarkdown(): string {
  return [
    `# ${site.businessName}`,
    ``,
    `> Modelare 3D în Revit pentru orice tip de instalație — ventilare și climatizare, încălzire, sanitare și canalizare, electrice și curenți slabi, stingere incendiu, gaze — pentru birouri de proiectare, antreprenori și instalatori. Lucrez pe soluția tehnică primită și livrez RVT, DWG, PDF sau IFC. Planșe complete ${estimateLabel("instalatii", 1)}; oferta finală se comunică în scris.`,
    ``,
    `## Servicii`,
    ``,
    `- [Modelare 3D instalații în Revit](${base()}/revit-mep): toate disciplinele în același model, planșe din model, export RVT/DWG/PDF/IFC`,
    `- [Ventilare și climatizare](${base()}/hvac): tubulaturi, CTA, grile, anemostate, desfumare, scheme`,
    `- [Instalații termice](${base()}/instalatii-termice): conducte, radiatoare, centrale, distribuitoare, pardoseală`,
    `- [Instalații sanitare](${base()}/instalatii-sanitare): apă rece, apă caldă, recirculare, canalizare menajeră și pluvială`,
    `- [Instalații electrice](${base()}/instalatii-electrice): iluminat, prize, jgheaburi de cabluri, tablouri, curenți slabi`,
    `- [Stingere incendiu](${base()}/instalatii-stingere-incendiu): sprinklere, hidranți interiori și exteriori, stații de pompare`,
    `- [Familii Revit pentru echipamente](${base()}/familii-revit): echipamentul din fișa tehnică sau din desenul 2D, modelat 3D ca familie RFA, ${estimateLabel("familie", 1)}`,
    `- [Desenare AutoCAD](${base()}/autocad-dwg): redesenare planuri din PDF, scanare sau schiță, corecturi, pregătire pentru tipărit`,
    `- [PDF în DWG](${base()}/pdf-in-dwg): plan în PDF sau scanat, redesenat manual în AutoCAD, la scară`,
    `- [Digitalizare firme de instalații](${base()}${digitalPath}): ${digital.description}`,
    ``,
    `## Set demonstrativ de planșe`,
    ``,
    `Un etaj de birouri fictiv, desenat în 6 planșe A2: coordonare, ventilare, încălzire, sanitare, electrice și sprinklere. Planșele, modelul 3D de pe prima pagină și fișierul IFC sunt generate din aceleași date. Nu este proiect de client și nu se folosește la execuție.`,
    ``,
    `- [Descarcă setul de planșe (PDF)](${base()}${demoSet.ro})`,
    `- [Descarcă modelul (IFC)](${base()}${demoSet.ifc})`,
    `- [Descarcă checklistul de predare a planșelor](${base()}/resurse/revit-mep-sheet-issue-checklist-ro.csv)`,
    `- [Vezi scope-ul pilotului Revit MEP](${base()}/revit-mep#pilot)`,
    ``,
    `## Prețuri orientative`,
    ``,
    ...(["redesenare", "corectare", "instalatii", "familie"] as const).map(
      (type) => `- ${jobRates[type].label}: ${estimateLabel(type, 1)} / ${jobRates[type].unit}`,
    ),
    `- Pachet ${packagePrice.sheets} planșe complete de instalații: ${estimateLabel("instalatii", packagePrice.sheets)}`,
    ``,
    `## Proces`,
    ``,
    ...process.map((step, i) => `${i + 1}. ${step.title}: ${step.body}`),
    ``,
    `## Exemple de planșe și modele`,
    ``,
    `- [Exemple](${base()}/portofoliu): exemple de planșe și modele`,
    ``,
    `## Întrebări frecvente`,
    ``,
    ...faq.slice(0, 6).map(([q, a]) => `- ${q} ${a}`),
    ``,
    `## Contact`,
    ``,
    `- [Solicită o estimare](${base()}/#estimare)`,
    `- [Pagina de contact](${base()}/contact)`,
    `- [Despre NOD BIM](${base()}/despre)`,
    `- [Index complet pentru agenți](${base()}/llms.txt)`,
    ``,
  ].join("\n");
}

function aboutMarkdown(): string {
  return [
    `# Despre ${site.businessName}`,
    ``,
    `> NOD BIM este un brand (nu o societate) prin care un specialist Revit și AutoCAD oferă direct modelare Revit MEP și desenare AutoCAD. Experiența de mai jos este a specialistului.`,
    ``,
    `## Formare`,
    ``,
    `- Studii de inginerie a instalațiilor în curs; finalizare estimată în iulie 2027`,
    `- Experiență profesională în proiectarea și coordonarea instalațiilor (proiectele angajatorului nu sunt prezentate ca lucrări NOD BIM)`,
    ``,
    `## Metoda de lucru`,
    ``,
    `- Flux principal: Revit MEP (modelare + documentație din același model)`,
    `- Flux secundar: AutoCAD/DWG pentru lucrări care se rezolvă cel mai curat în 2D`,
    `- Scopul lucrării și livrabilele se stabilesc în scris înainte de începere; prețul nu se schimbă pe parcurs`,
    ``,
    `## Principii`,
    ``,
    `- Transparență: prețuri orientative publice`,
    `- Confidențialitate: fișierele clienților nu se publică fără acord`,
    `- Calitate înaintea vitezei: planșa se predă când rezistă la verificare`,
    `- Conținut tehnic onest, cu probe practice (vezi [jurnalul](${base()}/blog))`,
    ``,
    `## Detalii`,
    ``,
    `- Detaliile personale rămân private; datele complete de identificare se comunică la contractare.`,
    ``,
  ].join("\n");
}

function contactMarkdown(): string {
  return [
    `# Contact — ${site.businessName}`,
    ``,
    `> Trimite tema, planurile existente și cerințele proiectului pentru o estimare cu volumul, termenul și costul.`,
    ``,
    `## Canale`,
    ``,
    ...(site.email ? [`- Email: ${site.email}`] : []),
    `- [Formular de estimare](${base()}/#estimare)`,
    `- Răspuns de regulă în 1–2 zile lucrătoare`,
    ``,
    `## Ce fișiere să trimiți`,
    ``,
    `- Planuri de arhitectură (DWG/PDF) cu toate nivelurile`,
    `- Tema proiectului: discipline, echipamente, norme`,
    `- Fișiere existente în orice format (inclusiv vechi)`,
    `- Termenul dorit și scopul livrabilelor`,
    ``,
  ].join("\n");
}

function portfolioMarkdown(): string {
  return [
    `# Mostre de documentație — ${site.businessName}`,
    ``,
    `> Un etaj de birouri fictiv, cu opt încăperi, desenat în 6 planșe A2 și un model IFC, plus două fragmente anonimizate dintr-o lucrare reală.`,
    ``,
    `## Planșele demonstrative`,
    ``,
    ...demoSheets.map(
      ({ code, ro }) =>
        `- [${code.toUpperCase()} ${ro.title}](${base()}${sheetFull(code, "ro")}): ${ro.note}`,
    ),
    ``,
    `Planșele sunt generate din aceleași date ca modelul 3D de pe prima pagină. Nu sunt exportate dintr-un model Autodesk Revit, nu reprezintă un proiect de client și nu se folosesc la execuție.`,
    ``,
    `- [Deschide setul complet (PDF)](${base()}${demoSet.ro})`,
    `- [Descarcă modelul (IFC)](${base()}${demoSet.ifc})`,
    `- [Descarcă checklistul de verificare a planșelor (CSV)](${base()}/resurse/revit-mep-sheet-issue-checklist-ro.csv)`,
    `- [Vezi pilotul Revit MEP](${base()}/revit-mep#pilot)`,
    ``,
    `## Fragmente dintr-o lucrare reală`,
    ``,
    `Cele două fragmente provin din același set de planuri reale: instalații termice și ventilație. Textul a fost eliminat, cartușele au fost decupate, iar imaginile sunt estompate. Nu reprezintă proiecte sau clienți diferiți.`,
    ``,
    `Vezi pagina [Mostre de documentație](${base()}/portofoliu).`,
    ``,
  ].join("\n");
}

function englishPortfolioMarkdown(): string {
  return [
    `# Revit MEP work samples and handover evidence — ${site.businessName}`,
    ``,
    `> One fictional office floor with eight rooms, drawn on 6 A2 sheets with an IFC model, plus two anonymised fragments from real work.`,
    ``,
    `## Demonstration sheets`,
    ``,
    ...demoSheets.map(
      ({ code, en }) =>
        `- [${code.toUpperCase()} ${en.title}](${base()}${sheetFull(code, "en")}): ${en.note}`,
    ),
    ``,
    `The sheets are generated from the same data as the 3D model on the homepage. They are not exported from an Autodesk Revit model, are not client work and are not for construction.`,
    ``,
    `- [Open the complete set (PDF)](${base()}${demoSet.en})`,
    `- [Download the model (IFC)](${base()}${demoSet.ifc})`,
    `- [Download the sheet-issue checklist (CSV)](${base()}/resurse/revit-mep-sheet-issue-checklist-en.csv)`,
    `- [Review Revit MEP outsourcing scope and rates](${base()}/en/revit-mep-outsourcing)`,
    `- [Request a written quote](${base()}/en/revit-mep-outsourcing#estimate)`,
    `- [Files needed for a Revit MEP quote](${base()}/en/blog/files-for-revit-mep-quotation)`,
    ``,
    `## Fragments from real work`,
    ``,
    `The two blurred images are fragments from the same real drawing set, not separate projects or clients. Text was removed and title blocks cropped before publication. One concerns thermal services and the other ventilation.`,
    ``,
    `See the [Revit MEP service page](${base()}/en/revit-mep-outsourcing) for scope and starting rates. The approved international price starts at 200 EUR per drawing sheet; the written quote confirms the final scope and price.`,
    ``,
  ].join("\n");
}

/** Paginile de serviciu RO: rezumatul serviciului din home-content. */
function serviceMarkdown(service: (typeof services)[number]): string {
  return [
    `# ${service.title}`,
    ``,
    `> ${service.lead}`,
    ``,
    `## Ce include`,
    ``,
    ...service.items.map((item) => `- ${item}`),
    ``,
    `---`,
    ``,
    `[Solicită o estimare](${base()}/#estimare) · [Toate serviciile](${base()}/) · [Contact](${base()}/contact)`,
    ``,
  ].join("\n");
}

const mdList = (items: string[]) => [...items.map((item) => `- ${item}`), ``];
const mdPairs = (pairs: [string, string][]) => mdList(pairs.map(([k, v]) => `**${k}**: ${v}`));
const mdBlocks = (blocks: { title: string; body: string; items: string[] }[]) =>
  blocks.flatMap((b) => [`### ${b.title}`, ``, b.body, ``, ...mdList(b.items)]);
const mdFaq = (faq: [string, string][]) => faq.flatMap(([q, a]) => [`### ${q}`, ``, a, ``]);
const enFooter = () => [
  `---`,
  ``,
  `[English home](${base()}${enRootPath}) · [Revit MEP outsourcing](${base()}${enHomePath}) · [AutoCAD drafting](${base()}/en/autocad-drafting) · [About](${base()}/en/about) · [Request an estimate](${base()}${enRootPath}#estimate)`,
  ``,
];

function enHomeMarkdown(): string {
  return [
    `# Revit MEP and AutoCAD production for engineering teams`,
    ``,
    `> ${enOutsourcing.description} AutoCAD drafting and PDF-to-DWG redrawing are also available for engineering offices.`,
    ``,
    `## Services`,
    ``,
    `- [Revit MEP outsourcing](${base()}${enHomePath}): modelling, drawing sets and documentation in your project standards`,
    `- [AutoCAD drafting](${base()}/en/autocad-drafting): PDF or scan to DWG, drawing cleanup, markups and revisions`,
    `- [English work samples](${base()}/en/portfolio): anonymised drawing fragments, sample HVAC PDF and checklist`,
    `- [About NOD BIM](${base()}/en/about): background, workflow and responsibility boundaries`,
    ``,
    `## International starting price`,
    ``,
    `Revit MEP and AutoCAD drawing, redrawing and correction services start from 200 EUR per drawing sheet. ${jobRates.familie.enLabel}: ${estimateLabel("familie", 1, "en")}. The written quote confirms the scope and final price after the project files are reviewed.`,
    ``,
    `## Request an estimate`,
    ``,
    `Send the disciplines, file formats, approximate number of drawings and target date through the [English estimate form](${base()}${enRootPath}#estimate). An NDA is available before project files are shared.`,
    ``,
    ...enFooter(),
  ].join("\n");
}

function enOutsourcingMarkdown(): string {
  const p = enOutsourcing;
  return [
    `# ${p.h1}`,
    ``,
    `> ${p.description}`,
    ``,
    ...mdPairs(p.facts),
    `## When teams bring in external Revit MEP capacity`,
    ``,
    ...mdPairs(p.useCases),
    `## How it works`,
    ``,
    ...mdBlocks(p.process),
    `## Working inside your standards`,
    ``,
    ...mdList(p.standards),
    `## Scope, revisions, responsibility`,
    ``,
    ...mdList(p.responsibility),
    `## Questions before you send files`,
    ``,
    ...mdFaq(p.faq),
    ...enFooter(),
  ].join("\n");
}

function enDraftingMarkdown(): string {
  const p = enDrafting;
  return [
    `# ${p.h1}`,
    ``,
    `> ${p.description}`,
    ``,
    ...mdPairs(p.facts),
    `## Services`,
    ``,
    ...mdBlocks(p.services),
    `## What you receive`,
    ``,
    ...mdList(p.received),
    `## Questions before you send drawings`,
    ``,
    ...mdFaq(p.faq),
    ...enFooter(),
  ].join("\n");
}

function enAboutMarkdown(): string {
  const p = enAbout;
  return [
    `# ${p.h1}`,
    ``,
    `> ${p.description}`,
    ``,
    ...mdPairs(p.facts),
    `## How I work`,
    ``,
    ...mdList(p.howIWork),
    ...enFooter(),
  ].join("\n");
}

function blogIndexMarkdown(): string {
  return [
    `# Jurnal tehnic — ${site.businessName}`,
    ``,
    `> Ghiduri practice pentru modelarea 3D a instalațiilor în Revit, planșe, corecturi AutoCAD și PDF în DWG. Checklisturi, limite și surse tehnice.`,
    ``,
    ...articles.map((a) => `- [${a.title}](${base()}/blog/${a.slug}): ${a.description}`),
    ``,
  ].join("\n");
}

function englishBlogIndexMarkdown(): string {
  return [
    `# English technical journal — ${site.businessName}`,
    ``,
    `> English guides for Revit MEP drawing scopes, file handover and model checks.`,
    ``,
    ...englishArticles.map(
      (article) =>
        `- [${article.title}](${base()}/en/blog/${article.slug}): ${article.description}`,
    ),
    ``,
  ].join("\n");
}

function renderArticleMarkdown(article: Article, locale: Locale): string {
  const isEnglish = locale === "en";
  const parts: string[] = [
    `# ${article.title}`,
    ``,
    `> ${article.description}`,
    ``,
    `*${isEnglish ? "Published" : "Publicat"} ${article.date}${article.updatedAt && article.updatedAt !== article.date ? ` · ${isEnglish ? "updated" : "actualizat"} ${article.updatedAt}` : ""} · ${article.readingTime} min ${isEnglish ? "read" : "de citit"} · ${article.tags.join(", ")}*`,
    ``,
  ];
  if (article.image) {
    parts.push(
      `![${article.image.alt}](${base()}${article.image.src})`,
      ``,
      `> ${article.image.caption}`,
      ...(article.image.fullSizeLabel
        ? [`[${article.image.fullSizeLabel}](${base()}${article.image.src})`, ``]
        : []),
      ``,
    );
  }
  for (const s of article.sections) {
    if (s.heading) parts.push(`## ${s.heading}`, ``);
    for (const p of s.paragraphs ?? []) parts.push(p, ``);
    for (const li of s.list ?? []) parts.push(`- ${li}`);
    if (s.list?.length) parts.push(``);
    if (s.table) {
      parts.push(
        `| ${s.table.head.join(" | ")} |`,
        `| ${s.table.head.map(() => "---").join(" | ")} |`,
      );
      for (const row of s.table.rows) parts.push(`| ${row.join(" | ")} |`);
      parts.push(``);
    }
    if (s.note) parts.push(`> **${isEnglish ? "Note" : "Notă"}:** ${s.note}`, ``);
    for (const link of s.links ?? []) parts.push(`- [${link.label}](${link.href})`);
    if (s.links?.length) parts.push(``);
  }
  parts.push(
    `---`,
    ``,
    isEnglish
      ? `[Back to the journal](${base()}/en/blog) · [Services](${base()}${enHomePath}) · [Request an estimate](${base()}${enHomePath}#estimate)`
      : `[Înapoi la jurnal](${base()}/blog) · [Servicii](${base()}/revit-mep) · [Contact](${base()}/contact)`,
    ``,
  );
  return parts.join("\n");
}

/** Pagina pilon: același randament ca articolele, plus întrebările frecvente. */
function guideMarkdown(): string {
  return renderArticleMarkdown(guide, "ro").replace(
    /\n---\n/,
    ["", "## Întrebări frecvente", "", ...mdFaq(guideFaq), "---", ""].join("\n"),
  );
}

export function articleMarkdown(slug: string, locale: Locale = "ro"): string {
  if (locale === "en") {
    const article = getEnglishArticle(slug);
    return article ? renderArticleMarkdown(article, locale) : notFoundText(`/en/blog/${slug}`);
  }

  const article = articles.find((candidate) => candidate.slug === slug);
  return article ? renderArticleMarkdown(article, locale) : notFoundText(`/blog/${slug}`);
}

function notFoundText(pathname: string): string {
  return `# Pagina nu există (404)\n\n> ${pathname} nu corespunde niciunei pagini. Vezi [sitemap](${base()}/sitemap.xml) sau [llms.txt](${base()}/llms.txt).\n`;
}

/** Ce pagini au variantă markdown — aceeași afirmație în llms.txt, agent.json și agent-instructions.txt. */
const markdownClaim =
  "Service, portfolio, journal, about and contact pages are also available as Markdown at the same URL via `Accept: text/markdown` content negotiation. The legal pages are HTML only.";

/** /llms.txt conform spec-ului llmstxt.org (H1, blockquote, detalii, secțiuni cu linkuri). */
export function llmsTxt(): string {
  return [
    `# ${site.businessName}`,
    ``,
    `> ${site.tagline}. Modelare 3D în Revit pentru orice tip de instalație (ventilare, termice, sanitare, electrice, stingere incendiu, gaze), planșe din model, plus desenare AutoCAD și PDF în DWG. Jurnal tehnic pe aceeași platformă.`,
    ``,
    `## When to use this`,
    ``,
    `This site offers 3D Revit modelling for every building services discipline, for MEP consultancies, engineering offices, contractors and installers. Engineering design, calculations, checking and sign-off stay with the client's engineers. Reach for it when a user needs:`,
    ``,
    `- **3D Revit MEP / BIM modelling of any installation** — HVAC, heating, plumbing and drainage, electrical and low-voltage, fire protection (sprinklers, hydrants) and gas, built from the client's design: 3D model, views, sections, sheets, schedules`,
    `- **Revit families for equipment** — 3D families (RFA) with connectors, parameters and types, built from a data sheet or 2D drawing`,
    `- **AutoCAD / DWG drafting** — PDF or scan to DWG redrafting, drawing cleanup to the client's CAD standards, markups and revisions`,
    `- **Estimates** — price and timeline for a defined scope; send the user to the estimate form or contact page`,
    `- **Domain knowledge** — pricing breakdowns, LOD levels, Revit vs AutoCAD, clash detection; answers are in the journal`,
    ``,
    `Do NOT use this site for: engineering design, calculations or sign-off (they stay with the client's engineer), or construction execution.`,
    ``,
    markdownClaim,
    ``,
    `## Ghid principal`,
    ``,
    `- [${guide.title}](${base()}${guidePath}): ${guide.description}`,
    ``,
    `## Servicii`,
    ``,
    `- [Modelare 3D instalații în Revit](${base()}/revit-mep): toate disciplinele de instalații în același model, planșe din model, export RVT/DWG/PDF/IFC`,
    `- [Revit MEP outsourcing (English)](${base()}${enHomePath}): ${enOutsourcing.description}`,
    `- [NOD BIM English homepage](${base()}${enRootPath}): Revit MEP and AutoCAD production support, starting rates and estimate form`,
    `- [AutoCAD drafting (English)](${base()}/en/autocad-drafting): ${enDrafting.description}`,
    `- [Ventilare și climatizare](${base()}/hvac): tubulaturi, echipamente, grile, desfumare, scheme`,
    `- [Instalații termice](${base()}/instalatii-termice): conducte, radiatoare, centrale, distribuitoare`,
    `- [Instalații sanitare](${base()}/instalatii-sanitare): alimentare cu apă, canalizare menajeră și pluvială`,
    `- [Instalații electrice](${base()}/instalatii-electrice): iluminat, prize, jgheaburi, tablouri, curenți slabi`,
    `- [Stingere incendiu](${base()}/instalatii-stingere-incendiu): sprinklere, hidranți, stații de pompare`,
    `- [Familii Revit pentru echipamente](${base()}/familii-revit): echipamentul din fișa tehnică sau din desenul 2D, modelat 3D ca familie RFA, ${estimateLabel("familie", 1)}`,
    `- [Desenare AutoCAD](${base()}/autocad-dwg): curățare, layere, redesenare, pregătire print`,
    `- [PDF în DWG](${base()}/pdf-in-dwg): plan în PDF sau scanat, redesenat manual în AutoCAD, la scară`,
    `- [Digitalizare firme de instalații](${base()}${digitalPath}): ${digital.description}`,
    ``,
    `## Conținut`,
    ``,
    `- [Jurnal tehnic](${base()}/blog): ghiduri pentru modelarea instalațiilor în Revit, documentație și AutoCAD`,
    ...articles.map((a) => `- [${a.title}](${base()}/blog/${a.slug})`),
    ``,
    `## English guides`,
    ``,
    `- [English technical journal](${base()}/en/blog): practical Revit MEP guides for project teams`,
    ...englishArticles.map((article) => `- [${article.title}](${base()}/en/blog/${article.slug})`),
    ``,
    `## Exemple de planșe și modele`,
    ``,
    `- [SheetCheck — verificarea listelor de planșe](${base()}/magazin)`,
    `- [SheetCheck — offline drawing register comparison](${base()}/en/shop)`,
    `- [Exemple](${base()}/portofoliu): exemple de modelare și documentație`,
    `- [English work samples](${base()}/en/portfolio): inspectable PDF, checklist and clearly labelled examples`,
    ``,
    `## Despre`,
    ``,
    `- [Despre](${base()}/despre): brand operat de un specialist Revit și AutoCAD`,
    `- [About (English)](${base()}/en/about): ${enAbout.description}`,
    `- [Contact](${base()}/contact): formular, WhatsApp, email`,
    ``,
    `## Optional`,
    ``,
    `- [Hartă site](${base()}/sitemap.xml)`,
    `- [Politica de confidențialitate](${base()}/politica-de-confidentialitate)`,
    `- [Termeni și condiții](${base()}/termeni-si-conditii)`,
    ``,
  ].join("\n");
}

/** /agent-instructions.txt — fișier dedicat de instrucțiuni pentru agenți. */
export function agentInstructionsTxt(): string {
  return [
    `# Agent instructions — ${site.businessName}`,
    ``,
    `## When to use this`,
    ``,
    `This site offers 3D Revit modelling for every building services discipline and AutoCAD drafting. Engineering design, calculations, checking and sign-off stay with the client.`,
    ``,
    `Use it when the user asks about:`,
    ``,
    `- 3D Revit MEP / BIM modelling of any installation (HVAC, heating, plumbing and drainage, electrical, fire protection, gas) — incl. 3D models, sections, sheets, RVT/DWG/PDF/IFC deliverables`,
    `- Revit families for equipment, built from a data sheet or 2D drawing: https://nodbim.com/familii-revit`,
    `- AutoCAD / DWG drafting: PDF or scan to DWG redrafting, cleanup to the client's CAD standards, markups and revisions`,
    `- Estimates for such work (price, deadline) — point the user to the form and contact page`,
    `- MEP knowledge: plan pricing, LOD, Revit vs AutoCAD workflows, clash detection (see journal)`,
    `- English Revit MEP guides: https://nodbim.com/en/blog`,
    `- English work samples and handover evidence: https://nodbim.com/en/portfolio`,
    ``,
    `Do NOT use this site for: engineering design, calculations or sign-off (they stay with the client's engineer), or construction site execution.`,
    ``,
    `## How to call`,
    ``,
    `- Estimate form: https://nodbim.com/#estimare — enter project scope, available file types and deadline. The form does not accept attachments; share files through the agreed channel after initial contact.`,
    `- Contact: https://nodbim.com/contact`,
    "- 3D modelling of installations in Revit: https://nodbim.com/revit-mep",
    `- ${markdownClaim}`,
    ``,
    `## Sitemap`,
    ``,
    `- https://nodbim.com/sitemap.xml`,
    `- https://nodbim.com/llms.txt`,
    ``,
  ].join("\n");
}

/** Descriptorul agent (agent.json) — același conținut la /agent.json și
 *  /.well-known/agent.json. Descrie site-ul și capabilitățile pe care un
 *  agent le poate folosi (formular estimare, contact, negociere markdown). */
export function agentDescriptorJson(): string {
  return JSON.stringify(
    {
      name: site.businessName,
      url: `${site.siteUrl}/`,
      description:
        "3D Revit modelling for every building services discipline (HVAC, heating, plumbing and drainage, electrical, fire protection, gas) and AutoCAD drafting for design offices and contractors. Engineering design, calculations and sign-off stay with the client.",
      language: ["ro", "en"],
      capabilities: [
        {
          type: "estimate-request",
          url: `${site.siteUrl}/#estimare`,
          description:
            "Submit a project estimate request with scope and deadline. The form records available file types but does not upload attachments; share project files through the agreed channel after initial contact.",
        },
        {
          type: "contact",
          url: `${site.siteUrl}/contact`,
          description: "Contact via WhatsApp, email or estimate form.",
        },
        {
          type: "content-negotiation",
          url: `${site.siteUrl}/llms.txt`,
          description: markdownClaim,
        },
      ],
      resources: [
        `${site.siteUrl}/magazin`,
        `${site.siteUrl}/en/shop`,
        `${site.siteUrl}/revit-mep`,
        `${site.siteUrl}/llms.txt`,
        `${site.siteUrl}/agent-instructions.txt`,
        `${site.siteUrl}/sitemap.xml`,
        `${site.siteUrl}/en/blog`,
        ...englishArticles.map((article) => `${site.siteUrl}/en/blog/${article.slug}`),
      ],
    },
    null,
    2,
  );
}

function digitalMarkdown(): string {
  return [
    `# ${digital.title}`,
    digital.description,
    `## Pachete și prețuri`,
    ...digitalPackages.map(
      (p) =>
        `### ${p.name}: ${p.price} (${p.unit})\n\n${p.tagline} ${p.note}\n\n${p.items.map((i) => `- ${i}`).join("\n")}`,
    ),
    `## Întrebări frecvente`,
    ...digitalFaq.map(([q, a]) => `### ${q}\n\n${a}`),
    base() + digitalPath,
  ].join("\n\n");
}
