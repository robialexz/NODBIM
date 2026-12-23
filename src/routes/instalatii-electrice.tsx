import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { ProjectScope, phaseNote } from "@/components/site/ProjectScope";
import { serviceImages } from "@/lib/demo-sheets";
import { canonicalUrl } from "@/lib/site-config";

const title = "Proiect instalații electrice interioare: planșe Revit · NOD BIM";
const description =
  "Planșele proiectului de instalații electrice interioare, desenate în Revit sau AutoCAD după soluția proiectantului: iluminat, prize, tablouri, trasee. De la 400 RON pe planșă completă.";

const roles: [string, string[]][] = [
  [
    "Proiectantul de instalații electrice (autorizat)",
    [
      "bilanțul de putere și calculul circuitelor",
      "dimensionarea cablurilor și a protecțiilor",
      "alegerea soluției: tablouri, iluminat, împământare, paratrăsnet",
      "memoriul tehnic, verificarea și semnătura",
    ],
  ],
  [
    "NOD BIM",
    [
      "amplasarea consumatorilor și a tablourilor, după soluția primită",
      "planuri de iluminat și prize, cu circuitele și traseele marcate",
      "scheme monofilare și tabele de circuite, pe baza datelor primite",
      "actualizarea planșelor la fiecare revizie a proiectului",
    ],
  ],
];

const sheetTypes = [
  "planuri de iluminat pe niveluri, cu circuitele marcate",
  "planuri de prize și consumatori dedicați",
  "planuri de trasee: jgheaburi de cabluri, tuburi, treceri",
  "scheme monofilare ale tablourilor, pe baza datelor primite",
  "planuri de curenți slabi (date, voce, alarmă), când fac parte din temă",
  "legende de simboluri, tabele de circuite și indicator",
];

const inputs = [
  "planurile de arhitectură, în DWG sau RVT (PDF doar dacă nu există altceva)",
  "soluția sau tema: consumatorii, poziția tablourilor, tipurile de corpuri de iluminat",
  "schemele sau calculele existente (circuite, secțiuni de cablu, protecții)",
  "simbolurile și indicatorul tău, dacă vrei planșele în formatul biroului",
];
const url = canonicalUrl("/instalatii-electrice");

export const Route = createFileRoute("/instalatii-electrice")({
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
      label="Instalații electrice"
      h1="Planșele proiectului de instalații electrice, desenate în Revit"
      intro="Proiectantul stabilește soluția și semnează. Eu desenez instalația electrică interioară în Revit sau AutoCAD și scot planșele: iluminat, prize, trasee, tablouri și curenți slabi, coordonate cu celelalte instalații. Lucrez după proiectul sau tema ta; nu fac proiect autorizat sau semnat."
      offers={["instalatii"]}
      sections={[
        {
          title: "Amplasări și consumatori",
          body: "Desenez poziția corpurilor de iluminat, a prizelor și a celorlalți consumatori conform soluției transmise, cu simbolurile folosite consecvent în toate planșele.",
          items: [
            "corpuri de iluminat",
            "prize",
            "întrerupătoare",
            "consumatori dedicați",
            "aparataj de comandă",
          ],
        },
        {
          title: "Circuite și trasee",
          body: "Marchez circuitele și traseele astfel încât legătura dintre tablou și consumator să fie clară pe planșă, cu numerotare unitară.",
          items: [
            "numerotarea circuitelor",
            "trasee pe plan",
            "grupare pe zone",
            "marcaje și note",
          ],
        },
        {
          title: "Tablouri, simboluri și legende",
          body: "Pregătesc reprezentarea tablourilor și schemele aferente pe baza datelor primite, împreună cu legenda simbolurilor folosite în planșe.",
          items: [
            "tablouri electrice",
            "scheme monofilare pe baza datelor primite",
            "legendă simboluri",
            "tabele de circuite",
          ],
        },
        {
          title: "Limitele serviciului",
          body: "Lucrarea acoperă desenarea și modelarea documentației. Dimensionările, verificările și avizele care necesită competență autorizată rămân în sarcina specialiștilor cu drept de semnătură.",
        },
      ]}
      images={serviceImages("ie-01")}
      deliverables={[
        "planuri de iluminat și prize",
        "marcarea circuitelor și traseelor",
        "legendă de simboluri",
        "tabele și note tehnice",
        "DWG · PDF, iar RVT când lucrarea se face în Revit",
      ]}
      faq={[
        [
          "Faci proiect de instalații electrice complet, cu semnătură?",
          "Nu. Nu fac calculele, nu dimensionez cablurile și protecțiile și nu semnez. Lucrez împreună cu proiectantul tău: el stabilește soluția, eu fac modelul și planșele. Dacă nu ai încă un proiectant autorizat, de acolo trebuie pornit.",
        ],
        [
          "Cât costă planșele pentru un proiect de instalații electrice?",
          "De la 400 RON pe planșă completă. Numărul de planșe depinde de niveluri, de câte sisteme intră în temă și de câte scheme cere proiectul. Costul exact îl primești în ofertă, după ce văd fișierele.",
        ],
        [
          "Semnezi documentația electrică?",
          "Nu. Ofer desenare și modelare tehnică pe baza informațiilor de proiect furnizate. Documentațiile care necesită verificare sau semnătură se validează de profesioniști autorizați.",
        ],
        [
          "Poți desena după o schiță de mână?",
          "Da, dacă schița conține informația necesară. Îți semnalez ce lipsește înainte de a începe.",
        ],
        [
          "Lucrezi în Revit sau în AutoCAD pentru electrice?",
          "În Revit când proiectul este modelat, în AutoCAD când documentația este strict 2D.",
        ],
      ]}
      related={["/revit-mep", "/hvac", "/instalatii-stingere-incendiu"]}
      note="Desenare și modelare tehnică pe baza temei și a informațiilor de proiect furnizate. Nu se oferă proiectare electrică autorizată sau semnătură de specialitate."
    >
      <ProjectScope
        heading="Proiect de instalații electrice: cine ce face"
        intro="Un proiect de instalații electrice interioare are două părți distincte: soluția tehnică, asumată de un proiectant autorizat, și documentația desenată care o descrie. Eu preiau a doua parte, ca să poată proiectantul să se ocupe de calcule și de verificări."
        roles={roles}
        sheetTypes={sheetTypes}
        sheetsNote={phaseNote}
        inputs={inputs}
      />
    </ServicePage>
  ),
});
