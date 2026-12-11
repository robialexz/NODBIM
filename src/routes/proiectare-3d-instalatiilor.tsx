import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileCta } from "@/components/site/MobileCta";
import { CtaSection } from "@/components/site/CtaSection";
import { ArticleSections } from "@/components/site/ArticleSections";
import { canonicalUrl, organizationId, site } from "@/lib/site-config";
import { guide, guideFaq, guidePath } from "@/lib/guide-proiectare-3d";

const url = canonicalUrl(guidePath);
const title = `${guide.metaTitle} · NOD BIM`;
const updated = guide.updatedAt ?? guide.date;

export const Route = createFileRoute("/proiectare-3d-instalatiilor")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: guide.description },
      { property: "og:title", content: guide.title },
      { property: "og:description", content: guide.description },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "ro_RO" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: guide.title },
      { name: "twitter:description", content: guide.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          datePublished: guide.date,
          dateModified: updated,
          author: {
            "@type": "Organization",
            "@id": organizationId,
            name: site.businessName,
            url: canonicalUrl("/despre"),
          },
          publisher: {
            "@type": "Organization",
            "@id": organizationId,
            name: site.businessName,
            url: canonicalUrl("/"),
          },
          about: "Proiectarea 3D și modelarea BIM a instalațiilor",
          inLanguage: "ro-RO",
          mainEntityOfPage: url,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: "ro",
          mainEntity: guideFaq.map(([q, a]) => ({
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
            { "@type": "ListItem", position: 2, name: "Proiectare 3D instalații", item: url },
          ],
        }),
      },
    ],
  }),
  component: GuidePage,
});

const fmtDate = new Intl.DateTimeFormat("ro-RO", {
  timeZone: "UTC",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function GuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="continut" className="journal-page">
        <article className="mx-auto max-w-[760px] px-5 py-12 md:px-8 md:py-16">
          <nav aria-label="Breadcrumb" className="tech-label text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Acasă
            </Link>{" "}
            / Ghid
          </nav>
          <h1 className="display-xl mt-6 text-3xl md:text-5xl">{guide.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-border-strong pb-6">
            <time dateTime={updated} className="tech-label text-muted-foreground">
              Actualizat: {fmtDate.format(new Date(updated))}
            </time>
            <Link
              to="/despre"
              className="tech-label text-muted-foreground underline underline-offset-4 hover:text-primary"
            >
              Autor: {site.businessName}
            </Link>
            <span className="tech-label text-muted-foreground">
              {guide.readingTime} min de citit
            </span>
          </div>

          <ArticleSections sections={guide.sections} />

          <section aria-labelledby="ghid-faq" className="mt-12">
            <h2 id="ghid-faq" className="text-2xl md:text-3xl">
              Întrebări frecvente
            </h2>
            <div className="mt-5 space-y-6">
              {guideFaq.map(([question, answer]) => (
                <div key={question}>
                  <h3 className="text-lg font-medium">{question}</h3>
                  <p className="mt-2 text-base leading-relaxed text-foreground/85">{answer}</p>
                </div>
              ))}
            </div>
          </section>
        </article>

        <CtaSection
          title="Ai soluția, îți lipsește modelul?"
          description="Trimite planurile și disciplinele — primești scopul, termenul și costul modelării în Revit înainte de începere."
          source="ghid-proiectare-3d"
        />
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
