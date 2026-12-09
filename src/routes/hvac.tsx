import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { canonicalUrl } from "@/lib/site-config";
import projHvac from "@/assets/proj-hvac.webp";
import projSectiune from "@/assets/proj-sectiune.webp";

const title = "Modelare 3D ventilare și climatizare în Revit · NOD BIM";
const description =
  "Modelez în 3D, în Revit, ventilare, climatizare și desfumare: tubulaturi, CTA, grile, secțiuni. Planșe din model pentru birouri și antreprenori.";
const url = canonicalUrl("/hvac");

export const Route = createFileRoute("/hvac")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ro_RO" },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: () => (
    <ServicePage
      label="Instalații HVAC"
      h1="Modelare 3D în Revit pentru ventilare și climatizare"
      intro="Modelare și desenare pentru instalații de ventilare și climatizare, realizate în Revit MEP, cu planșe scoase direct din model."
      sections={[
        {
          title: "Ventilare și climatizare",
          body: "Modelez rețelele de aer și componentele aferente pe baza soluției tehnice primite: trasee de introducere și evacuare, racorduri, treceri prin elemente de construcție și spațiile necesare pentru montaj.",
          items: [
            "tubulaturi rectangulare și circulare",
            "introducere aer",
            "evacuare aer",
            "grile",
            "anemostate",
            "clapete și piese speciale",
            "desfumare și clapete antifoc",
          ],
        },
        {
          title: "Echipamente",
          body: "Amplasez echipamentele conform temei și indic racordurile către rețea, astfel încât planșele să arate clar unde intervine montajul.",
          items: [
            "centrale de tratare aer",
            "ventilatoare",
            "unități interioare și exterioare",
            "recuperatoare",
            "tubulatură flexibilă de racord",
          ],
        },
        {
          title: "Planșe și documentație",
          body: "Din model rezultă planurile de nivel pe disciplina de ventilare, secțiunile prin zonele aglomerate și schemele necesare pentru înțelegerea rețelei.",
          items: [
            "planuri de nivel ventilare",
            "secțiuni prin trasee",
            "detalii de racord",
            "scheme",
            "legende și simboluri",
            "cote și note tehnice",
          ],
        },
        {
          title: "Coordonare cu celelalte discipline",
          body: "Traseele de aer ocupă cel mai mult spațiu în plafon, așa că le modelez în relație cu instalațiile termice și electrice, pentru a semnala din timp zonele unde apar suprapuneri.",
        },
      ]}
      images={[
        {
          src: projHvac,
          alt: "Plan de nivel instalații HVAC cu trasee de tubulatură, grile și legendă, realizat în Revit",
          caption: "HVAC · Plan nivel",
          meta: "Revit MEP",
        },
        {
          src: projSectiune,
          alt: "Secțiune 3D prin tubulaturile de ventilare dintr-un model Revit MEP",
          caption: "Secțiune ventilare",
          meta: "SEC-HVAC",
        },
      ]}
      deliverables={[
        "planuri de ventilare pe niveluri",
        "secțiuni prin traseele principale",
        "scheme și legende",
        "model 3D al rețelei de aer",
        "RVT / DWG / PDF, conform scopului lucrării",
      ]}
      faq={[
        [
          "Faci și dimensionarea instalației?",
          "Modelarea și desenarea se realizează pe baza soluției și a datelor tehnice furnizate. Calculele care necesită verificare sau semnătură de specialitate rămân în sarcina profesioniștilor autorizați.",
        ],
        [
          "Poți modela peste un plan de arhitectură existent?",
          "Da, acesta este cazul obișnuit. Trimite planul în DWG sau PDF și tema de ventilare.",
        ],
        [
          "Pot primi și secțiuni suplimentare?",
          "Da. Secțiunile se pot genera din model în zonele care necesită clarificare.",
        ],
      ]}
      related={["/revit-mep", "/instalatii-termice", "/instalatii-stingere-incendiu"]}
      note="Serviciul constă în modelare BIM și desenare tehnică pe baza informațiilor de proiect furnizate."
    >
      <p className="max-w-2xl text-base leading-relaxed text-foreground/80">
        Ai planuri DWG sau PDF și o temă de ventilare? Vezi{" "}
        <Link
          to="/revit-mep"
          hash="modelare-din-planuri"
          className="font-medium underline underline-offset-4 hover:text-primary"
        >
          cum trecem de la planul 2D la modelarea 3D în Revit MEP
        </Link>
        , ce date verificăm înainte de modelare și ce fișiere poți primi la predare.
      </p>
    </ServicePage>
  ),
});
