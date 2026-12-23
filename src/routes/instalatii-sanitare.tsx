import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { ProjectScope, phaseNote } from "@/components/site/ProjectScope";
import { serviceImages } from "@/lib/demo-sheets";
import { canonicalUrl } from "@/lib/site-config";

const title = "Proiect instalații sanitare și canalizare: planșe Revit · NOD BIM";
const description =
  "Planșele proiectului de instalații sanitare, pentru casă sau clădire, modelate în Revit după soluția proiectantului: apă, canalizare, scheme pe coloane. De la 400 RON pe planșă completă.";

const roles: [string, string[]][] = [
  [
    "Proiectantul de instalații (autorizat)",
    [
      "calculul debitelor de apă și de canalizare",
      "dimensionarea conductelor, a pantelor și a echipamentelor",
      "alegerea soluției: sursa de apă, prepararea apei calde, racordurile",
      "memoriul tehnic, verificarea și semnătura",
    ],
  ],
  [
    "NOD BIM",
    [
      "modelul 3D al rețelelor de apă și canalizare, după soluția primită",
      "planuri pe niveluri, scheme pe coloane, secțiuni și detalii",
      "verificarea interferențelor cu structura și cu celelalte instalații",
      "actualizarea planșelor la fiecare revizie a proiectului",
    ],
  ],
];

const sheetTypes = [
  "planuri de alimentare cu apă rece, apă caldă și recirculare, pe niveluri",
  "planuri de canalizare menajeră și pluvială, cu pante și cote",
  "scheme pe coloane pentru apă și pentru canalizare",
  "plan de racord la rețelele exterioare sau la fosă / stație",
  "plan și detalii pentru camera tehnică (boiler, hidrofor, pompare)",
  "legende, note și indicator în formatul biroului tău",
];

const inputs = [
  "planurile de arhitectură, în DWG sau RVT (PDF doar dacă nu există altceva)",
  "soluția sau tema: obiectele sanitare, sursa de apă, prepararea apei calde",
  "rezultatele calculelor, dacă există deja (debite, diametre, pante)",
  "punctele de racord la rețelele exterioare, dacă sunt stabilite",
];
const url = canonicalUrl("/instalatii-sanitare");

export const Route = createFileRoute("/instalatii-sanitare")({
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
      label="Instalații sanitare"
      offers={["instalatii"]}
      h1="Planșele proiectului de instalații sanitare, modelate în Revit"
      intro="Proiectantul stabilește soluția și semnează. Eu modelez rețelele de apă și canalizare în Revit și scot planșele: planuri pe niveluri, scheme pe coloane, secțiuni. Lucrez după proiectul sau tema ta, pentru casă sau pentru clădiri mai mari; nu fac proiect autorizat sau semnat."
      lead="Pentru birouri de proiectare, antreprenori și instalatori care au nevoie de modelul 3D sau de planșe curate. Dimensionarea, verificarea și semnătura rămân la proiectantul autorizat."
      sections={[
        {
          title: "Alimentare cu apă rece și caldă",
          body: "Modelez rețeaua de distribuție de la racord sau de la camera tehnică până la obiectele sanitare, cu diametrele, pantele și armăturile indicate în tema tehnică.",
          items: [
            "apă rece și apă caldă de consum",
            "conductă de recirculare",
            "coloane și distribuție pe niveluri",
            "robinete, contoare, armături",
            "racorduri la obiecte sanitare",
            "izolații indicate în planșă",
          ],
        },
        {
          title: "Canalizare menajeră și pluvială",
          body: "Modelez colectoarele, coloanele și racordurile cu pantele cerute, astfel încât secțiunile din model să arate unde traseele trec pe sub grinzi sau prin planșee.",
          items: [
            "canalizare menajeră",
            "canalizare pluvială și receptori",
            "coloane cu ventilație primară",
            "pante și cote de radier",
            "piese de curățire",
            "racord la rețeaua exterioară",
          ],
        },
        {
          title: "Echipamente și camere tehnice",
          body: "Amplasez echipamentele din temă și leg racordurile la rețea, pentru ca planșa camerei tehnice să poată fi citită de echipa de montaj.",
          items: [
            "boilere și preparare apă caldă",
            "stații de hidrofor",
            "separatoare de grăsimi și hidrocarburi",
            "stații de pompare ape uzate",
          ],
        },
        {
          title: "Coordonare cu celelalte instalații",
          body: "Canalizarea cu pantă are cea mai mică libertate de traseu. Când toate instalațiile sunt în același model, conflictele cu ventilația, încălzirea sau structura se văd în secțiune înainte de șantier.",
        },
      ]}
      images={serviceImages("is-01")}
      deliverables={[
        "model 3D Revit al rețelelor sanitare (RVT)",
        "planuri de nivel apă și canalizare",
        "scheme pe coloane și secțiuni",
        "export DWG și PDF gata de print",
        "IFC pentru coordonare, la cerere",
      ]}
      faq={[
        [
          "Faci proiect de instalații sanitare complet, cu semnătură?",
          "Nu. Nu fac calculele de dimensionare și nu semnez. Lucrez împreună cu proiectantul tău: el stabilește soluția, eu fac modelul și planșele. Dacă nu ai încă un proiectant autorizat, de acolo trebuie pornit.",
        ],
        [
          "Cât costă planșele pentru un proiect de instalații sanitare?",
          "De la 400 RON pe planșă completă. Numărul de planșe depinde de niveluri, de câte rețele are clădirea și de câte scheme și detalii cere proiectul. Costul exact îl primești în ofertă, după ce văd fișierele.",
        ],
        [
          "Modelezi instalații sanitare și canalizare?",
          "Da. Modelez apă rece, apă caldă, recirculare, canalizare menajeră și pluvială, pe baza soluției și a datelor primite de la proiectant.",
        ],
        [
          "Faci și dimensionarea conductelor?",
          "Nu ca proiectant. Modelez diametrele și pantele din tema tehnică. Calculele, verificarea și semnătura rămân la proiectantul autorizat.",
        ],
        [
          "Poți porni de la planuri 2D în DWG sau PDF?",
          "Da, acesta este cazul obișnuit: planurile de arhitectură și planurile sau schemele sanitare existente devin modelul 3D în Revit.",
        ],
        [
          "Poți face și schema pe coloane?",
          "Da. Schemele și secțiunile se generează din model, astfel că rămân consecvente cu planurile.",
        ],
        [
          "Lucrezi și pentru antreprenori sau instalatori?",
          "Da. Pot pregăti modelul și planșele de execuție sau as-built pe baza proiectului și a modificărilor din șantier.",
        ],
      ]}
      related={["/revit-mep", "/instalatii-termice", "/instalatii-stingere-incendiu"]}
      note="Modelarea și desenarea se realizează pe baza soluției și a informațiilor tehnice furnizate. Documentațiile care necesită verificare, autorizare sau semnătură trebuie validate de profesioniști autorizați."
    >
      <ProjectScope
        heading="Proiect de instalații sanitare: cine ce face"
        intro="Un proiect de instalații sanitare, fie pentru o casă, fie pentru o clădire, are două părți distincte: soluția tehnică, asumată de un proiectant autorizat, și documentația desenată care o descrie. Eu preiau a doua parte, ca să poată proiectantul să se ocupe de calcule și de verificări."
        roles={roles}
        sheetTypes={sheetTypes}
        sheetsNote={phaseNote}
        inputs={inputs}
      />
      <p className="mt-12 max-w-2xl text-base leading-relaxed text-foreground/80">
        Lucrezi la tot proiectul de instalații? Vezi{" "}
        <Link
          to="/revit-mep"
          className="font-medium underline underline-offset-4 hover:text-primary"
        >
          modelarea 3D a tuturor instalațiilor în același model Revit
        </Link>{" "}
        și{" "}
        <Link
          to="/blog/$slug"
          params={{ slug: "ce-fisiere-trimiti-pentru-modelare-mep" }}
          className="font-medium underline underline-offset-4 hover:text-primary"
        >
          ce fișiere să trimiți pentru o ofertă rapidă
        </Link>
        .
      </p>
    </ServicePage>
  ),
});
