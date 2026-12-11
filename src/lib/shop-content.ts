import { canonicalUrl } from "./site-config";
import { hreflangLinks } from "./i18n";

export function shopCopy(en: boolean) {
  return {
    path: en ? "/en/shop" : "/magazin",
    title: en
      ? "SheetCheck for Revit sheet lists | NOD BIM Shop"
      : "SheetCheck pentru liste de planșe Revit | Magazin NOD BIM",
    description: en
      ? "Compare a drawing register with a Revit sheet list offline. Find missing sheets, duplicate numbers, title and revision differences. Try the demo."
      : "Compară offline registrul de predare cu lista de planșe din Revit. Identifică lipsuri, numere duplicate, titluri și revizii diferite. Încearcă demonstrația.",
    faq: en
      ? [
          [
            "What do I get for €19?",
            "A single HTML file with a Romanian interface for a one-time payment. Open it in your browser and use it offline. You do not need Revit or a subscription.",
          ],
          [
            "How do I compare a Revit sheet list with Excel?",
            "Copy the approved register and the exported sheet list into the two boxes. Use tab-separated columns for sheet number, title and optional revision, without headers. Keep leading zeros. Compare the lists and print the report to PDF.",
          ],
          [
            "What does SheetCheck verify?",
            "It matches sheet numbers without regard to case, flags missing, extra or duplicate sheets and compares titles and revisions. It does not open RVT files or inspect drawing geometry. Two blank revisions match.",
          ],
          [
            "Where do my drawings go?",
            "The downloaded tool processes pasted rows in your browser. It does not upload project data.",
          ],
        ]
      : [
          [
            "Ce primesc pentru 19 EUR?",
            "Un fișier HTML cu interfață în română, printr-o plată unică. Îl deschizi în browser și îl poți folosi offline, fără Revit sau abonament.",
          ],
          [
            "Cum compar lista din Revit cu registrul din Excel?",
            "Copiază în cele două câmpuri registrul aprobat și lista exportată. Folosește coloanele număr, titlu și opțional revizie, separate prin Tab, fără antet. Păstrează zerourile inițiale. Compară listele și poți tipări raportul ca PDF.",
          ],
          [
            "Ce verifică SheetCheck?",
            "Compară numerele de planșă fără a diferenția majusculele, semnalează lipsuri, planșe în plus și duplicate, apoi compară titlurile și reviziile. Nu deschide fișiere RVT și nu verifică geometria. Două revizii goale sunt considerate egale.",
          ],
          [
            "Unde ajung datele proiectului?",
            "Instrumentul descărcat prelucrează rândurile local în browser. Nu trimite datele proiectului pe un server.",
          ],
        ],
  };
}

export function shopHead(en: boolean) {
  const { path, title, description, faq } = shopCopy(en);
  const url = canonicalUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: en ? "en_GB" : "ro_RO" },
      { name: "referrer", content: "no-referrer" },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflangLinks(path)],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: "NOD BIM SheetCheck",
              url,
              description,
              inLanguage: "ro",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web browser",
              offers: { "@type": "Offer", url, price: "19.00", priceCurrency: "EUR" },
            },
            {
              "@type": "FAQPage",
              inLanguage: en ? "en" : "ro",
              mainEntity: faq.map(([name, text]) => ({
                "@type": "Question",
                name,
                acceptedAnswer: { "@type": "Answer", text },
              })),
            },
          ],
        }),
      },
    ],
  };
}
