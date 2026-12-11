import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Box, DraftingCompass } from "lucide-react";
import WorkflowShowcase from "@/components/site/WorkflowShowcase";
import { BimHomeScene } from "@/components/site/BimHomeScene";
import { EnEstimate, EnFaq } from "@/components/site/EnSections";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MobileCta } from "@/components/site/MobileCta";
import { Reveal } from "@/components/site/Reveal";
import { englishArticles } from "@/lib/blog-en";
import { enDrafting, enOutsourcing } from "@/lib/en-content";
import { enFaqSchema, enMailHref } from "@/lib/en-page";
import { hreflangLinks } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/site-config";

const path = "/en";
const url = canonicalUrl(path);
const title = "Revit MEP Modelling and AutoCAD Drafting · NOD BIM";
const description =
  "Revit MEP modelling, drawing production and AutoCAD drafting support for engineering teams. Work to your design and standards; receive RVT, DWG and PDF files.";

const homeFaq: [string, string][] = [
  [
    "What kind of work can I request?",
    "3D Revit modelling and drawing documentation for any building services discipline — HVAC, heating, plumbing and drainage, electrical, fire protection and gas — plus AutoCAD drafting, PDF-to-DWG redrawing and drawing corrections.",
  ],
  [
    "Do you provide engineering design or calculations?",
    "No. The service covers BIM production, drafting and documentation based on the design your engineers provide. Engineering decisions, calculations, checking and sign-off remain with your responsible engineer.",
  ],
  [
    "What does the service cost?",
    "International Revit MEP and AutoCAD drawing services start from €200 per drawing sheet. The final scope and price are confirmed in writing after reviewing the project files.",
  ],
  [
    "Can I share project files under an NDA?",
    "Yes. An NDA can be signed before you share project files. Scope, deliverables and price are agreed in writing before work starts.",
  ],
];

export const Route = createFileRoute("/en/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_GB" },
      { property: "og:locale:alternate", content: "ro_RO" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflangLinks(path)],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          description,
          url,
          inLanguage: "en",
          isPartOf: {
            "@type": "WebSite",
            name: "NOD BIM",
            url: canonicalUrl("/"),
          },
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(enFaqSchema(homeFaq)) },
    ],
  }),
  component: EnglishHome,
});

function EnglishHome() {
  const mailHref = enMailHref("Revit MEP or AutoCAD project enquiry");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="continut">
        <BimHomeScene locale="en" />
        <WorkflowShowcase en={true} />

        <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-3xl">
            <p className="tech-label text-primary">BIM · Revit MEP · AutoCAD</p>
            <h2 className="mt-4 text-3xl md:text-5xl">Production support for engineering teams</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Add drawing and modelling capacity when your team needs it. Work starts from your
              approved design and project standards, with scope and deliverables agreed in writing.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-border-strong bg-sheet p-6 md:p-8">
              <Box aria-hidden="true" className="mb-4 size-7 text-primary" />
              <h3 className="text-2xl">Revit MEP modelling and drawings</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {enOutsourcing.description}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">HVAC · heating · electrical</p>
              <Link
                to="/en/revit-mep-outsourcing"
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:underline"
              >
                Explore Revit MEP support <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </article>

            <article className="rounded-xl border border-border-strong bg-sheet p-6 md:p-8">
              <DraftingCompass aria-hidden="true" className="mb-4 size-7 text-primary" />
              <h3 className="text-2xl">AutoCAD drafting and DWG</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{enDrafting.description}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                PDF and scan to DWG · cleanup · markups · revisions
              </p>
              <Link
                to="/en/autocad-drafting"
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:underline"
              >
                Explore AutoCAD drafting <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </article>
          </div>
        </section>

        <section className="border-y border-border-strong bg-graphite text-graphite-foreground">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-14 md:px-8 md:py-18 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="tech-label text-accent">International drawing services</p>
              <h2 className="mt-4 text-3xl md:text-4xl">From €200 per drawing sheet</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-graphite-foreground/75">
                This starting rate applies to Revit MEP and AutoCAD drawing, redrawing and
                correction work. The written quote confirms the project scope and final price after
                the files are reviewed.
              </p>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <a
                href="/en#estimate"
                className="tech-label inline-flex min-h-12 items-center border border-graphite-foreground bg-graphite-foreground px-6 text-graphite transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                Request a project estimate
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="tech-label text-primary">A clear handoff</p>
            <h2 className="mt-4 max-w-3xl text-3xl md:text-5xl">
              From your project input to issued files
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-px border border-border-strong bg-border-strong md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Share the brief",
                body: "Send the relevant RVT, DWG or PDF backgrounds, your design input, project standards and the deliverables you need.",
              },
              {
                number: "02",
                title: "Agree the scope",
                body: "The estimate confirms the files, drawing set, revision rounds, target date and price before work starts.",
              },
              {
                number: "03",
                title: "Receive the package",
                body: "Get editable RVT or DWG files and PDFs prepared to the agreed standards, with a note of assumptions and open questions.",
              },
            ].map((step) => (
              <article key={step.number} className="bg-background p-6 md:p-8">
                <p className="tech-label text-muted-foreground">{step.number}</p>
                <h3 className="mt-3 text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            BIM modelling and drafting follow your engineers’ design. Engineering calculations,
            checking and sign-off remain with the responsible engineer. An NDA is available before
            project files are shared.
          </p>
        </section>

        <section className="border-y border-border-strong bg-sheet">
          <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
            <Reveal>
              <p className="tech-label text-primary">Work samples</p>
              <h2 className="mt-4 text-3xl md:text-4xl">See what the published samples show</h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                Review anonymised fragments from one real drawing set, a sample HVAC PDF and a sheet
                issue checklist. Synthetic illustrations are labelled separately, with clear limits
                on what each example demonstrates.
              </p>
            </Reveal>
            <Link
              to="/en/portfolio"
              className="tech-label mt-6 inline-flex min-h-11 items-center gap-2 text-primary hover:underline"
            >
              Review samples and evidence <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>

        <section className="border-y border-border-strong bg-sheet">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="tech-label text-primary">About NOD BIM</p>
              <h2 className="mt-4 text-3xl md:text-4xl">
                One point of contact from estimate to issue
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                A Revit MEP and AutoCAD specialist handles both the project estimate and production,
                so scope questions and drawing decisions stay with the person doing the work.
              </p>
            </div>
            <Link
              to="/en/about"
              className="tech-label inline-flex min-h-11 items-center gap-2 lg:col-span-4 lg:justify-self-end"
            >
              About the specialist <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="tech-label text-primary">Project guides</p>
              <h2 className="mt-4 text-3xl md:text-4xl">Practical notes for Revit MEP teams</h2>
            </div>
            <Link to="/en/blog" className="min-h-11 font-medium text-primary hover:underline">
              Browse all guides <ArrowUpRight aria-hidden="true" className="ml-1 inline size-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {englishArticles.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                to="/en/blog/$slug"
                params={{ slug: article.slug }}
                className="sheet-frame block p-5 transition-colors hover:border-primary"
              >
                <h3 className="text-xl leading-snug">{article.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {article.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <EnFaq faq={homeFaq} title="Before you request an estimate" />
        <EnEstimate mailHref={mailHref} source="en_home_estimate" />
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
