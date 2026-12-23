import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileCta } from "@/components/site/MobileCta";
import { PortfolioContent } from "@/components/site/PortfolioContent";
import { CtaSection } from "@/components/site/CtaSection";
import { canonicalUrl } from "@/lib/site-config";
import { hreflangLinks } from "@/lib/i18n";

const title = "Mostre de documentație Revit MEP | NOD BIM";
const description =
  "Set demonstrativ de 6 planșe pentru un etaj fictiv: coordonare, ventilare, încălzire, sanitare, electrice și sprinklere. PDF vectorial și model IFC de descărcat.";
const url = canonicalUrl("/portofoliu");

export const Route = createFileRoute("/portofoliu")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ro_RO" },
      { property: "og:url", content: url },
      { property: "og:image", content: canonicalUrl("/resurse/plansa-hv-01-ro-960.webp") },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflangLinks("/portofoliu")],
  }),
  component: Portofoliu,
});

function Portofoliu() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="continut">
        <PortfolioContent locale="ro" />
        <CtaSection
          title="Ai un proiect de terminat?"
          description="Trimite planurile și cerințele, iar eu îți pot spune ce presupune lucrarea, termenul și costul."
          source="portofoliu"
        />
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
