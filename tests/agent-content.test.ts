import { describe, expect, test } from "bun:test";

import {
  articleMarkdown,
  isKnownPath,
  llmsTxt,
  markdownResponseForPath,
  notFoundMarkdown,
  agentInstructionsTxt,
  agentDescriptorJson,
} from "../src/lib/agent-content";
import { articles } from "../src/lib/blog";

describe("agent-content — negotiere markdown", () => {
  test("sitemap known paths sunt recunoscute", () => {
    expect(isKnownPath("/")).toBe(true);
    expect(isKnownPath("/en")).toBe(true);
    expect(isKnownPath("/magazin")).toBe(true);
    expect(isKnownPath("/recomandari")).toBe(true);
    expect(isKnownPath("/despre")).toBe(true);
    expect(isKnownPath("/en/about")).toBe(true);
    expect(isKnownPath("/en/portfolio")).toBe(true);
    expect(isKnownPath("/en/privacy")).toBe(true);
    expect(isKnownPath("/pdf-in-dwg")).toBe(true);
    expect(isKnownPath("/cursuri-revit")).toBe(true);
    expect(isKnownPath("/n-avem-asa-ceva")).toBe(false);
  });

  test("pagina cursurilor Revit este disponibilă pentru citire și indexarea AI", async () => {
    const response = markdownResponseForPath("/cursuri-revit");
    expect(response?.status).toBe(200);

    const body = response ? await response.text() : "";
    expect(body).toContain("Cursuri Revit");
    expect(body).toContain("de la zero");
    expect(body).toContain("Dynamo");
    expect(llmsTxt()).toContain("https://nodbim.com/cursuri-revit");
    expect(agentInstructionsTxt()).toContain("https://nodbim.com/cursuri-revit");
    expect(agentInstructionsTxt()).not.toContain("Revit training courses.");

    const descriptor = JSON.parse(agentDescriptorJson()) as { resources?: string[] };
    expect(descriptor.resources).toContain("https://nodbim.com/cursuri-revit");
  });

  test("portofoliul distinge fragmentele reale, mostra PDF și ilustrațiile sintetice", async () => {
    const response = markdownResponseForPath("/portofoliu");
    expect(response).not.toBeNull();
    const body = await response!.text();
    expect(body).toContain("același set de planuri reale");
    expect(body).toContain("Textul a fost eliminat");
    expect(body).toContain("ilustrații generate cu AI pentru scenarii HVAC fictive");
    expect(body).toContain("Niciun model Autodesk Revit nu a fost creat, deschis sau validat");
    expect(body).toContain("/resurse/nodbim-hvac-plant-room-sample.pdf");
    expect(body).not.toContain("Toate imaginile au fost create de la zero");
  });

  test("portofoliul EN oferă Markdown cu mostre, limite și traseu de ofertă", async () => {
    const response = markdownResponseForPath("/en/portfolio");
    expect(response?.status).toBe(200);
    expect(response?.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    const body = response ? await response.text() : "";
    expect(body).toContain("same real drawing set");
    expect(body).toContain("No Autodesk Revit model was created or validated");
    expect(body).toContain("/resurse/revit-mep-sheet-issue-checklist-en.csv");
    expect(body).toContain("/en/revit-mep-outsourcing#estimate");
    expect(body).toContain("200 EUR per drawing sheet");
    expect(body).not.toContain("Mostră HVAC");
  });

  test("homepage-ul englez are Markdown propriu și tariful internațional aprobat", async () => {
    const response = markdownResponseForPath("/en");
    expect(response?.status).toBe(200);
    expect(response?.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    const body = response ? await response.text() : "";
    expect(body).toContain("# Revit MEP and AutoCAD production for engineering teams");
    expect(body).toContain("200 EUR per drawing sheet");
    expect(body).toContain("/en/revit-mep-outsourcing");
    expect(body).toContain("/en/autocad-drafting");
    expect(body).toContain("/en/portfolio");
    expect(body).toContain("/en#estimate");
    expect(body).not.toContain("RON");
  });

  test("slug-urile de articol din blog sunt recunoscute", () => {
    expect(isKnownPath(`/blog/${articles[0]!.slug}`)).toBe(true);
    expect(isKnownPath("/blog/inexistent")).toBe(false);
  });

  test("blogul englez și articolele traduse au markdown fără fallback românesc", async () => {
    const paths = [
      "/en/blog",
      "/en/blog/mep-drawing-pricing",
      "/en/blog/files-for-revit-mep-quotation",
      "/en/blog/revit-mep-model-handover-checklist",
    ];

    for (const path of paths) {
      expect(isKnownPath(path), path).toBe(true);
      const response = markdownResponseForPath(path);
      expect(response?.status, path).toBe(200);
      expect(response?.headers.get("content-type"), path).toBe("text/markdown; charset=utf-8");
    }

    const index = await markdownResponseForPath("/en/blog")?.text();
    expect(index).toContain("# English technical journal");
    for (const path of paths.slice(1)) expect(index).toContain(path);
    expect(index).not.toContain("Jurnal tehnic");

    const article = await markdownResponseForPath(paths[1]!)?.text();
    expect(article).toMatch(/^# [A-Z]/);
    expect(article).toContain("[Back to the journal](https://nodbim.com/en/blog)");
    expect(article).toContain("min read");
    expect(article).not.toContain("Înapoi la jurnal");
    expect(article).not.toContain("min de citit");

    const quoteGuide = articleMarkdown("files-for-revit-mep-quotation", "en");
    expect(quoteGuide).toContain("/en/portfolio");
    expect(quoteGuide).toContain("/en/revit-mep-outsourcing#estimate");
  });

  test("un articol EN necunoscut este 404 și nu este considerat o rută cunoscută", async () => {
    const path = "/en/blog/slug-neexistenta";
    const response = markdownResponseForPath(path);
    expect(isKnownPath(path)).toBe(false);
    expect(response?.status).toBe(404);
    expect(await response?.text()).toContain("slug-neexistenta");
  });

  test("răspunsurile markdown au tipul și Vary-ul corect", () => {
    const res = markdownResponseForPath("/");
    expect(res).not.toBeNull();
    expect(res!.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(res!.headers.get("vary")).toContain("Accept");
  });

  test("acasa markdown conține titlul serviciului și linkurile principale", () => {
    const res = markdownResponseForPath("/");
    const body = res?.text ? "" : "";
    void body;
    return res!.text().then((t) => {
      expect(t).toContain("# NOD BIM");
      expect(t).toContain("/revit-mep");
      expect(t).toContain("/llms.txt");
    });
  });

  test("articolul markdown conține titlul și secțiunile", async () => {
    const article = articles[0]!;
    const md = articleMarkdown(article.slug);
    expect(md).toContain(`# ${article.title}`);
    expect(md).toContain("## ");
    expect(md).toContain("[Înapoi la jurnal]");
  });

  test("articolul PDF în DWG păstrează serviciul și sursele în varianta Markdown", () => {
    const slug = "pdf-in-dwg-vectorial-scanare-scara-oferta";
    expect(isKnownPath(`/blog/${slug}`)).toBe(true);
    const md = articleMarkdown(slug);
    expect(md).toContain("[Servicii AutoCAD: redesenare PDF în DWG](/autocad-dwg)");
    expect(md).toContain("https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/");
  });

  test("404 markdown conține sitemap și llms.txt și status 404", () => {
    const res = notFoundMarkdown("/nu-exista");
    expect(res.status).toBe(404);
    return res.text().then((t) => {
      expect(t).toContain("/sitemap.xml");
      expect(t).toContain("/llms.txt");
    });
  });

  test("llms.txt urmează spec-ul: H1, blockquote, secțiuni și secțiune Optional", () => {
    const txt = llmsTxt();
    expect(txt).toMatch(/^# NOD BIM/m);
    expect(txt).toContain("> ");
    expect(txt).toContain("## Servicii");
    expect(txt).toContain("## Optional");
    expect(txt).toContain("## When to use this");
    expect(txt).toContain("Do NOT use this site for");
    expect(txt).toContain("/sitemap.xml");
    expect(txt).toContain("Accept: text/markdown");
    expect(txt).toContain("https://nodbim.com/en/blog");
    expect(txt).toContain("https://nodbim.com/en/blog/mep-drawing-pricing");
  });

  test("recomandările afiliate au pagină Markdown separată de magazin", async () => {
    const markdown = await markdownResponseForPath("/recomandari")?.text();
    const shop = await markdownResponseForPath("/magazin")?.text();
    expect(markdown).toContain("FreeMaint CMMS");
    expect(markdown).toContain("linkul afiliat");
    expect(markdown).toContain("?via=bsx7y7fx2v58");
    expect(markdown).toContain(
      "https://freemaint.com/academy/implementing-a-cmms?via=nodbim-academy",
    );
    expect(markdown).toContain("10 lecții și aproximativ 90 de minute");
    expect(shop).toContain("/recomandari");
    expect(shop).not.toContain("?via=bsx7y7fx2v58");
  });

  test("ghidul CMMS este accesibil din HVAC și din jurnalul Markdown", async () => {
    const guide = "/blog/mentenanta-hvac-excel-sau-cmms";
    const hvac = await markdownResponseForPath("/hvac")?.text();
    const revit = await markdownResponseForPath("/revit-mep")?.text();
    const journal = await markdownResponseForPath("/blog")?.text();
    expect(hvac).toContain(guide);
    expect(revit).not.toContain(guide);
    expect(journal).toContain(guide);
    expect(journal).toContain("organizarea mentenanței");
  });

  test("agent-instructions.txt conține ghidul când/cum să folosești site-ul", () => {
    const txt = agentInstructionsTxt();
    expect(txt).toContain("# Agent instructions");
    expect(txt).toContain("## When to use this");
    expect(txt).toContain("## How to call");
    expect(txt).toContain("Do NOT use this site for");
    expect(txt).toContain("/llms.txt");
  });

  const htmlOnly = [
    "/modelare-revit",
    "/politica-de-confidentialitate",
    "/politica-cookies",
    "/termeni-si-conditii",
    "/informatii-legale",
    "/en/privacy",
    "/en/cookies",
  ];

  test("paginile de serviciu și cele EN au variantă markdown din conținutul paginii", async () => {
    for (const path of [
      "/revit-mep",
      "/hvac",
      "/instalatii-termice",
      "/instalatii-electrice",
      "/autocad-dwg",
      "/pdf-in-dwg",
      "/en/revit-mep-outsourcing",
      "/en/autocad-drafting",
      "/en/about/",
    ]) {
      const res = markdownResponseForPath(path);
      expect(res?.status, path).toBe(200);
      expect(await res?.text(), path).toMatch(/^# \S/);
    }
    const en = await markdownResponseForPath("/en/revit-mep-outsourcing")?.text();
    expect(en).toContain("### Do you provide engineering design or calculations?");
  });

  test("afirmația despre markdown corespunde comportamentului", () => {
    for (const path of htmlOnly) {
      expect(isKnownPath(path), path).toBe(true);
      expect(markdownResponseForPath(path), path).toBeNull();
    }
    // Orice pagină legată din llms.txt servește markdown sau e numită ca excepție.
    const linked = [...llmsTxt().matchAll(/\]\(https:\/\/nodbim\.com(\/[^)#]*)\)/g)]
      .map((m) => m[1] ?? "")
      .filter((path) => path !== "/sitemap.xml");
    expect(linked).toContain("/en/autocad-drafting");
    expect(linked).toContain("/en/about");
    expect(linked).toContain("/modelare-revit");
    expect(linked).toContain("/pdf-in-dwg");
    for (const path of linked) {
      expect(markdownResponseForPath(path) !== null || htmlOnly.includes(path), path).toBe(true);
    }
    const claim = "/modelare-revit and the legal pages are HTML only.";
    expect(llmsTxt()).toContain(claim);
    expect(agentInstructionsTxt()).toContain(claim);
    expect(agentDescriptorJson()).toContain(claim);
  });

  test("poziționarea: producție BIM externalizată, fără proiectare și fără sanitare", () => {
    for (const txt of [llmsTxt(), agentInstructionsTxt(), agentDescriptorJson()]) {
      expect(txt).not.toMatch(/freelance/i);
      expect(txt).not.toContain("mechanical, electrical, plumbing");
      expect(txt).toContain("production outsourcing");
      expect(txt).toContain("sign-off stay with the client");
    }
  });

  test("agent.json descriptor descrie site-ul și capabilitățile", () => {
    const parsed = JSON.parse(agentDescriptorJson()) as {
      name?: string;
      capabilities?: { type?: string }[];
      resources?: string[];
    };
    expect(parsed.name).toBe("NOD BIM");
    expect(parsed.capabilities?.some((c) => c.type === "estimate-request")).toBe(true);
    expect(parsed.resources?.some((r) => r.includes("/llms.txt"))).toBe(true);
    expect(parsed.resources).toContain("https://nodbim.com/en/blog");
    expect(parsed.resources).toContain("https://nodbim.com/en/blog/mep-drawing-pricing");
  });
});

test("ghidurile de preț nu contrazic tariful planșelor complete", () => {
  for (const slug of [
    "cat-costa-o-plansa-de-instalatii",
    "cat-costa-modelarea-bim-pe-tip-de-cladire",
  ]) {
    const body = articleMarkdown(slug);
    expect(body).toContain("de la 400 RON");
    expect(body).not.toContain("de la 200 EUR");
    expect(body).not.toContain("de la 300 lei");
    expect(body).not.toContain("800 – 1.500 lei");
  }
});
