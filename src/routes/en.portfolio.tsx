import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileCta } from "@/components/site/MobileCta";
import { PortfolioContent } from "@/components/site/PortfolioContent";
import { canonicalUrl } from "@/lib/site-config";
import { hreflangLinks } from "@/lib/i18n";

const path = "/en/portfolio";
const url = canonicalUrl(path);
const title = "Revit MEP work samples and handover evidence | NOD BIM";
const description =
  "A 6-sheet demonstration set for one fictional office floor: coordination, ventilation, heating, plumbing, electrical and sprinklers. Vector PDF and IFC model to download.";

export const Route = createFileRoute("/en/portfolio")({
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
      { property: "og:image", content: canonicalUrl("/resurse/plansa-hv-01-en-960.webp") },
      { property: "og:image:alt", content: "Ventilation sheet from NOD BIM's demonstration set" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: canonicalUrl("/resurse/plansa-hv-01-en-960.webp") },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflangLinks(path)],
  }),
  component: EnPortfolio,
});

function EnPortfolio() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="continut">
        <PortfolioContent locale="en" />
        <section className="border-y border-border-strong bg-sheet">
          <div className="mx-auto grid max-w-[1200px] gap-7 px-5 py-12 md:grid-cols-[1fr_auto] md:items-center md:px-8">
            <div>
              <p className="tech-label text-primary">Next step</p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight">
                Need Revit MEP production support?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                See the service scope and starting rate, or check what files to include with your
                enquiry before requesting a written quote.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <a
                  href="/en/blog/files-for-revit-mep-quotation"
                  className="text-primary underline underline-offset-4"
                >
                  Files needed for a Revit MEP quote
                </a>
                <Link
                  to="/en/revit-mep-outsourcing"
                  className="text-primary underline underline-offset-4"
                >
                  Revit MEP outsourcing scope and rates
                </Link>
              </div>
            </div>
            <Link to="/en/revit-mep-outsourcing" hash="estimate" className="btn btn-primary">
              Start a quote <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
