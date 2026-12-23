import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { ProjectScope, phaseNote } from "@/components/site/ProjectScope";
import { serviceImages } from "@/lib/demo-sheets";
import { canonicalUrl } from "@/lib/site-config";

const title = "Proiect ventilație și climatizare: planșe în Revit · NOD BIM";
const description =
  "Planșele proiectului de instalații de ventilare și climatizare, modelate în Revit după soluția proiectantului: tubulaturi, CTA, grile, secțiuni. De la 400 RON pe planșă completă.";

const roles: [string, string[]][] = [
  [
    "Proiectantul de instalații (autorizat)",
    [
      "calculul debitelor de aer și al sarcinilor termice",
      "dimensionarea tubulaturilor și alegerea echipamentelor",
      "alegerea soluției: CTA, recuperatoare, sistem de climatizare, desfumare",
      "memoriul tehnic, verificarea și semnătura",
    ],
  ],
  [
    "NOD BIM",
    [
      "modelul 3D al tubulaturilor și echipamentelor, după soluția primită",
      "planuri de ventilare pe niveluri, secțiuni prin plafon, detalii de racord",
      "verificarea interferențelor cu structura și cu celelalte instalații",
      "actualizarea planșelor la fiecare revizie a proiectului",
    ],
  ],
];

const sheetTypes = [
  "planuri de ventilare pe niveluri: introducere și evacuare",
  "planuri de climatizare, cu unitățile interioare și traseele frigorifice",
  "plan cameră tehnică sau terasă, cu CTA și echipamente",
  "secțiuni prin zonele aglomerate din plafon",
  "scheme de principiu ale rețelelor de aer",
  "legende, note și indicator în formatul biroului tău",
];

const inputs = [
  "planurile de arhitectură, în DWG sau RVT (PDF doar dacă nu există altceva)",
  "soluția sau tema: echipamentele, debitele pe încăperi, tipul de climatizare",
  "dimensiunile tubulaturilor, dacă sunt deja calculate",
  "înălțimile libere și plafoanele false, dacă nu reies din arhitectură",
];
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
      h1="Planșele proiectului de ventilare și climatizare, modelate în Revit"
      intro="Proiectantul stabilește soluția și semnează. Eu modelez instalația de ventilare și climatizare în Revit și scot planșele: planuri pe niveluri, secțiuni, scheme. Lucrez după proiectul sau tema ta; nu fac proiect autorizat sau semnat."
      offers={["instalatii"]}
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
      images={serviceImages("hv-01", "co-01")}
      deliverables={[
        "planuri de ventilare pe niveluri",
        "secțiuni prin traseele principale",
        "scheme și legende",
        "model 3D al rețelei de aer",
        "RVT / DWG / PDF, conform scopului lucrării",
      ]}
      faq={[
        [
          "Faci proiect de ventilație și climatizare complet, cu semnătură?",
          "Nu. Nu fac calculele de debite și sarcini și nu semnez. Lucrez împreună cu proiectantul tău: el stabilește soluția, eu fac modelul și planșele. Dacă nu ai încă un proiectant autorizat, de acolo trebuie pornit.",
        ],
        [
          "Cât costă planșele pentru un proiect de ventilație?",
          "De la 400 RON pe planșă completă. Numărul de planșe depinde de niveluri, de sistem și de câte secțiuni și detalii cere proiectul. Costul exact îl primești în ofertă, după ce văd fișierele.",
        ],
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
      <ProjectScope
        heading="Proiect de ventilare și climatizare: cine ce face"
        intro="Un proiect de instalații de ventilare și climatizare are două părți distincte: soluția tehnică, asumată de un proiectant autorizat, și documentația desenată care o descrie. Eu preiau a doua parte, ca să poată proiectantul să se ocupe de calcule și de verificări."
        roles={roles}
        sheetTypes={sheetTypes}
        sheetsNote={phaseNote}
        inputs={inputs}
      />
      <p className="mt-12 max-w-2xl text-base leading-relaxed text-foreground/80">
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
