import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { ProjectScope } from "@/components/site/ProjectScope";
import { canonicalUrl } from "@/lib/site-config";
import { hreflangLinks } from "@/lib/i18n";
import { sheetDetail } from "@/lib/demo-sheets";

const title = "Desenator tehnic AutoCAD: desenare la comandă pentru firme";
const description =
  "Desenator tehnic AutoCAD pentru birouri de proiectare și firme: desenare la comandă după schiță, redesenare din PDF, corecturi pe DWG. Prețul îl primești înainte de start.";

const roles: [string, string[]][] = [
  [
    "Tu sau proiectantul tău",
    [
      "soluția, dimensiunile și conținutul desenului",
      "schița, planul vechi sau observațiile de corectat",
      "verificarea și semnătura, când documentația le cere",
    ],
  ],
  [
    "NOD BIM",
    [
      "desenul în AutoCAD, după informațiile primite",
      "layere, stiluri, cote și hașuri unitare",
      "layout-uri la scară, indicator și PDF de print",
      "corecturile la fiecare rundă de observații",
    ],
  ],
];

const sheetTypes = [
  "planuri redesenate după scanări, PDF-uri sau planuri vechi",
  "planșe desenate după schiță de mână sau după releveu",
  "corecturi și completări pe DWG-uri existente",
  "DWG-uri curățate și organizate pe layere",
  "layout-uri de print cu indicatorul tău",
];

const inputs = [
  "schița, scanarea, PDF-ul sau DWG-ul de la care pornesc",
  "cotele și dimensiunile, dacă nu se citesc din sursă",
  "observațiile de implementat, marcate pe planșă sau într-o listă",
  "indicatorul și convențiile tale de layere, dacă le ai",
];
const url = canonicalUrl("/autocad-dwg");

export const Route = createFileRoute("/autocad-dwg")({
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
    links: [{ rel: "canonical", href: url }, ...hreflangLinks("/autocad-dwg")],
  }),
  component: () => (
    <ServicePage
      label="AutoCAD / DWG"
      h1="Desenator tehnic AutoCAD: desenare la comandă pentru firme"
      intro="Ai o schiță, un plan vechi sau un DWG de corectat? Lucrez ca desenator tehnic AutoCAD pentru birouri de proiectare, arhitecți și firme de execuție, dar și pentru persoane fizice: desenare la comandă, redesenare planuri și corecturi pe planșe existente. Desenez după informațiile tale; nu fac proiectare autorizată."
      lead="Costul îl stabilesc după ce văd fișierele, înainte de începere. Primești DWG editabil, organizat pe layere, plus PDF gata de tipărit."
      offers={["corectare", "redesenare"]}
      sections={[
        {
          title: "Curățare și organizare DWG",
          body: "Fișierele primite de la terți sunt adesea greu de folosit. Le aduc într-o formă în care se poate lucra și tipări previzibil.",
          items: [
            "curățare geometrie inutilă",
            "organizare layere",
            "stiluri de linie și text unitare",
            "blocuri și referințe externe",
            "purge și verificare fișier",
          ],
        },
        {
          title: "Redesenare și corectări",
          body: "Redesenez planuri pornind de la scanări, PDF-uri sau desene incomplete și implementez observațiile primite pe documentațiile existente.",
          items: [
            "redesenare plan",
            "completări",
            "implementarea observațiilor",
            "cote și note",
            "hașuri și legende",
          ],
        },
        {
          title: "Layout, print și conversii",
          body: "Pregătesc fișierul pentru livrare: layout-uri în Paper Space, scări corecte, indicator și export controlat.",
          items: [
            "layout / Paper Space",
            "viewport-uri și scări",
            "indicator",
            "PDF pregătit de print",
            "PDF către DWG, când documentul permite",
          ],
        },
        {
          title: "Legătura cu fluxul Revit",
          body: "Când proiectul este modelat în Revit, exportul DWG rămâne un livrabil pentru colaboratori. Când primești DWG de la alții, îl pot pregăti pentru a fi folosit ca bază în model.",
        },
      ]}
      images={[
        {
          ...sheetDetail("ar-01", "ro"),
          alt: "Plan de arhitectură desenat pe layere, cu pereți, uși, cote și tabelul de layere",
          caption: "Plan pe layere",
          meta: "AutoCAD",
        },
      ]}
      deliverables={[
        "fișier DWG curat, organizat pe layere",
        "layout-uri configurate la scară",
        "PDF gata de print",
        "planșe redesenate sau corectate",
      ]}
      faq={[
        [
          "Faci și proiectul complet, cu semnătură?",
          "Nu. Desenez după proiectul, schița sau observațiile tale. Soluția, verificarea și semnătura rămân la proiectantul autorizat.",
        ],
        [
          "Cât costă desenarea în AutoCAD?",
          "Corectura unei planșe pornește de la 250 RON, iar redesenarea unui plan după PDF sau scanare costă între 350 și 800 RON, după complexitate și calitatea sursei. Costul exact îl primești în ofertă, după ce văd fișierele.",
        ],
        [
          "Cauți un proiectant AutoCAD?",
          "Fac desenarea, nu proiectarea autorizată: desenez după proiectul, schița sau observațiile tale.",
        ],
        [
          "Poți converti un PDF în DWG?",
          "Depinde de PDF. Un export vectorial se poate converti util; o scanare se redesenează, iar în acest caz estimarea se face în funcție de volum.",
        ],
        [
          "Faci doar corectări mici?",
          "Da. Modificările punctuale pe planșe existente sunt un tip de lucrare frecvent.",
        ],
        [
          "De ce recomanzi Revit în locul AutoCAD?",
          "Pentru proiecte cu multe vederi și modificări, modelul reduce erorile între planșe. Pentru o planșă izolată, AutoCAD e adesea soluția potrivită.",
        ],
      ]}
      related={["/pdf-in-dwg", "/revit-mep", "/instalatii-sanitare"]}
    >
      <ProjectScope
        heading="Desenare AutoCAD la comandă: cine ce face"
        intro="Ca desenator tehnic preiau partea de desen: transform informația pe care o ai într-un DWG curat și în planșe gata de print. Conținutul tehnic și răspunderea pentru el rămân la tine sau la proiectantul tău."
        roles={roles}
        sheetsHeading="Ce desenez de obicei"
        sheetTypes={sheetTypes}
        inputs={inputs}
        filesGuide={false}
      />
    </ServicePage>
  ),
});
