import { createFileRoute } from "@tanstack/react-router";
import { PrivacyContent } from "@/components/site/PrivacyContent";
import { canonicalUrl } from "@/lib/site-config";
import { hreflangLinks } from "@/lib/i18n";

const title = "Politica de confidențialitate — NOD BIM";
const description =
  "Politica de confidențialitate NOD BIM: ce date colectez prin formularul de estimare, scopuri, temeiuri legale, destinatari și drepturile tale GDPR.";
const url = canonicalUrl("/politica-de-confidentialitate");

export const Route = createFileRoute("/politica-de-confidentialitate")({
  head: () => ({
    meta: [
      { title },
      { name: "robots", content: "noindex, follow" },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ro_RO" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflangLinks("/politica-de-confidentialitate")],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <PrivacyContent />;
}
