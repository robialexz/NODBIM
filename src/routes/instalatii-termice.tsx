import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { canonicalUrl } from "@/lib/site-config";
import projTermice from "@/assets/proj-termice.webp";
import projSheet from "@/assets/proj-sheet.webp";

const title = "Proiect instalații termice și încălzire: planșe în Revit · NOD BIM";
const description =
  "Planșele proiectului de instalații termice și de încălzire, modelate în Revit după soluția proiectantului: planuri pe niveluri, scheme, secțiuni. De la 400 RON pe planșă completă.";

const roles: [string, string[]][] = [
  [
    "Proiectantul de instalații (autorizat)",
    [
      "calculul necesarului de căldură",
      "dimensionarea conductelor și a echipamentelor",
      "alegerea soluției: sursă de căldură, corpuri de încălzire, pardoseală",
      "memoriul tehnic, verificarea și semnătura",
    ],
  ],
  [
    "NOD BIM",
    [
      "modelul 3D al traseelor și echipamentelor, după soluția primită",
      "planuri pe niveluri, schema coloanelor, secțiuni și detalii de racord",
      "verificarea interferențelor cu structura și cu celelalte instalații",
      "actualizarea planșelor la fiecare revizie a proiectului",
    ],
  ],
];

const sheetTypes = [
  "plan centrală termică sau punct termic",
  "planuri de încălzire pe niveluri, cu radiatoare sau ventiloconvectoare și trasee",
  "plan de încălzire în pardoseală, cu circuitele pe camere și distribuitoarele",
  "schema coloanelor și schema centralei termice",
  "secțiuni și detalii de montaj sau de racord",
  "legende, note și indicator în formatul biroului tău",
];

const inputs = [
  "planurile de arhitectură, în DWG sau RVT (PDF doar dacă nu există altceva)",
  "soluția sau tema: tipul sistemului, sursa de căldură, corpurile de încălzire",
  "rezultatele calculelor, dacă există deja (debite, diametre, puteri)",
  "template-ul, indicatorul și convențiile tale, dacă vrei planșele în formatul biroului",
];
const url = canonicalUrl("/instalatii-termice");

export const Route = createFileRoute("/instalatii-termice")({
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
      label="Instalații termice"
      h1="Planșele proiectului de instalații termice, modelate în Revit"
      intro="Proiectantul stabilește soluția și semnează. Eu modelez instalația de încălzire în Revit și scot planșele: planuri pe niveluri, schema coloanelor, secțiuni. Lucrez după proiectul sau tema ta; nu fac proiect autorizat sau semnat."
      offers={["instalatii"]}
      sections={[
        {
          title: "Trasee și conducte",
          body: "Modelez circuitele de tur și retur, cu diametrele și racordurile indicate în tema tehnică, inclusiv coloanele verticale și trecerile între niveluri.",
          items: [
            "tur / retur",
            "coloane",
            "distribuție pe niveluri",
            "racorduri",
            "izolații indicate în planșă",
          ],
        },
        {
          title: "Echipamente și corpuri de încălzire",
          body: "Amplasez corpurile de încălzire și echipamentele din centrala termică, cu identificarea necesară pentru citirea planșei și pentru listele de componente.",
          items: [
            "radiatoare",
            "centrale termice",
            "pompe",
            "distribuitoare / colectoare",
            "vase de expansiune",
            "armături",
          ],
        },
        {
          title: "Încălzire în pardoseală",
          body: "Pentru sistemele de încălzire în pardoseală desenez circuitele pe camere, cu marcarea distribuitorului și a lungimilor de circuit indicate în tema de proiect.",
          items: [
            "circuite pe camere",
            "poziția distribuitorului",
            "marcarea circuitelor",
            "legendă",
          ],
        },
        {
          title: "Planșe și scheme",
          body: "Documentația include planurile pe niveluri, secțiunile necesare și schema funcțională a instalației, în măsura în care informația tehnică este furnizată.",
          items: ["planuri de nivel", "secțiuni", "schemă coloane", "legende", "note tehnice"],
        },
      ]}
      images={[
        {
          src: projTermice,
          alt: "Plan nivel instalații termice realizat în Revit, cu trasee de conducte, radiatoare și distribuitoare",
          caption: "Termice · Plan nivel",
          meta: "Revit MEP",
        },
        {
          src: projSheet,
          alt: "Planșă tehnică de instalații termice cu legendă, indicator și note",
          caption: "Planșă cu indicator",
          meta: "SH-T01",
        },
      ]}
      deliverables={[
        "planuri de încălzire pe niveluri",
        "schemă a instalației, pe baza datelor furnizate",
        "secțiuni și detalii de racord",
        "model 3D al traseelor",
        "RVT · DWG · PDF",
      ]}
      faq={[
        [
          "Faci proiect de instalații termice complet, cu semnătură?",
          "Nu. Nu fac calculele de dimensionare și nu semnez. Lucrez împreună cu proiectantul tău: el stabilește soluția, eu fac modelul și planșele. Dacă nu ai încă un proiectant autorizat, de acolo trebuie pornit.",
        ],
        [
          "Cât costă planșele pentru un proiect de încălzire?",
          "De la 400 RON pe planșă completă. Numărul de planșe depinde de niveluri, de sistem și de câte scheme și detalii cere proiectul. Costul exact îl primești în ofertă, după ce văd fișierele.",
        ],
        [
          "Lucrezi pentru faza PT + DE?",
          "Da. Fac planșele pentru faza cerută de proiectant (DTAC, PT, DE sau as-built), cu conținutul pe care îl stabilește el pentru faza respectivă.",
        ],
        [
          "Pot trimite doar planul de arhitectură?",
          "Da, dar am nevoie și de tema tehnică: tipul sistemului, corpurile de încălzire dorite și eventualele calcule existente.",
        ],
        [
          "Poți corecta o documentație termică începută?",
          "Da. Preiau fișierele RVT sau DWG existente și implementez modificările sau completările necesare.",
        ],
        [
          "Livrezi și schema pe coloane?",
          "Da, atunci când informațiile de proiect permit realizarea ei corectă.",
        ],
      ]}
      related={["/revit-mep", "/instalatii-sanitare", "/hvac"]}
      note={
        "Serviciul principal constă în modelare și desenare tehnică pe baza soluției și " +
        "informațiilor de proiect furnizate. Calculul hidraulic preliminar din caseta de mai sus " +
        "este un serviciu separat."
      }
    >
      <div className="grid gap-12">
        <div>
          <h2 className="text-3xl md:text-4xl">Proiect de instalații termice: cine ce face</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/80 md:text-base">
            Un proiect de încălzire are două părți distincte: soluția tehnică, asumată de un
            proiectant autorizat, și documentația desenată care o descrie. Eu preiau a doua parte,
            ca să poată proiectantul să se ocupe de calcule și de verificări.
          </p>
          <div className="mt-8 grid gap-px bg-border-strong md:grid-cols-2">
            {roles.map(([who, tasks]) => (
              <div key={who} className="bg-background p-6">
                <h3 className="tech-label text-muted-foreground">{who}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/80">
                  {tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl md:text-3xl">Ce planșe intră de obicei</h2>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/80">
              {sheetTypes.map((t) => (
                <li key={t} className="border-b border-border pb-2">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Conținutul exact pe fiecare fază îl stabilește proiectantul. Diferențele dintre faze
              sunt explicate în{" "}
              <Link
                to="/blog/$slug"
                params={{ slug: "documentatie-instalatii-dtac-pt" }}
                className="underline underline-offset-4 hover:text-primary"
              >
                articolul despre documentația de instalații pentru DTAC și PT
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl">Ce îmi trimiți</h2>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/80">
              {inputs.map((t) => (
                <li key={t} className="border-b border-border pb-2">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Lista completă de fișiere este în{" "}
              <Link
                to="/blog/$slug"
                params={{ slug: "ce-fisiere-trimiti-pentru-modelare-mep" }}
                className="underline underline-offset-4 hover:text-primary"
              >
                ghidul despre ce trimiți pentru modelare MEP
              </Link>
              .
            </p>
          </div>
        </div>
        <aside
          aria-labelledby="olx-sizing-heading"
          className="grid gap-6 border border-border-strong bg-background p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8"
        >
          <div>
            <p className="tech-label text-muted-foreground">
              Serviciu separat · Anunț NOD BIM pe OLX
            </p>
            <h2 id="olx-sizing-heading" className="mt-3 text-2xl md:text-3xl">
              Calcul hidraulic preliminar pentru conducte de încălzire și răcire
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80">
              Separat de modelarea și desenarea planșelor din această pagină, ofer un calcul
              preliminar pentru conducte de apă în instalații de încălzire și răcire, pe baza
              datelor primite.
            </p>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-muted-foreground">
              Calculul preliminar nu este proiectare de specialitate sau proiect tehnic verificat
              ori semnat. Proiectantul autorizat validează soluția și își asumă dimensionarea
              finală.
            </p>
          </div>
          <a
            href="https://www.olx.ro/d/311452970/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-fit"
          >
            Detalii și condiții pe OLX
          </a>
        </aside>
      </div>
    </ServicePage>
  ),
});
