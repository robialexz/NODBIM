import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { canonicalUrl } from "@/lib/site-config";
import projTermice from "@/assets/proj-termice.webp";
import projSheet from "@/assets/proj-sheet.webp";

const title = "Modelare 3D instalații termice în Revit · planșe · NOD BIM";
const description =
  "Modelez în 3D, în Revit, instalații termice: centrale, distribuitoare, conducte, radiatoare, încălzire în pardoseală. Planșe din model. Ofertă în 1–2 zile.";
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
      h1="Modelare 3D în Revit pentru instalații termice"
      intro="Desenez și modelez după proiectul tău; nu fac proiect autorizat sau semnat. Trasee, echipamente și planșe pentru instalații de încălzire, în Revit și AutoCAD."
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
            preliminar pentru conducte de apă în instalații de încălzire și răcire, pe baza datelor
            primite.
          </p>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-muted-foreground">
            Calculul preliminar nu este proiectare de specialitate sau proiect tehnic verificat ori
            semnat. Proiectantul autorizat validează soluția și își asumă dimensionarea finală.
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
    </ServicePage>
  ),
});
