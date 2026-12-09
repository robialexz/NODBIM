import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { canonicalUrl } from "@/lib/site-config";
import sanitareSchema from "@/assets/synthetic-sanitare-schema.svg";
import hero3d from "@/assets/hero-3d.webp";
import hero3d640 from "@/assets/hero-3d-640.webp";
import hero3d960 from "@/assets/hero-3d-960.webp";

const title = "Modelare 3D instalații sanitare și canalizare în Revit · NOD BIM";
const description =
  "Modelez în 3D, în Revit, instalații sanitare: apă rece, apă caldă, recirculare, canalizare menajeră și pluvială. Planșe și scheme pe coloane din model.";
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
      h1="Modelare 3D în Revit pentru instalații sanitare și canalizare"
      intro="Modelez în Revit rețelele de alimentare cu apă și de canalizare, după soluția proiectantului, și scot din același model planurile, secțiunile și schemele pe coloane."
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
      images={[
        {
          src: sanitareSchema,
          alt: "Schemă explicativă pe coloane: apă rece, apă caldă, recirculare și canalizare pe trei niveluri, scenariu fictiv",
          caption: "Schemă pe coloane · ilustrativ",
          meta: "SAN-01",
        },
        {
          src: hero3d,
          srcSet: `${hero3d640} 640w, ${hero3d960} 960w, ${hero3d} 1200w`,
          alt: "Ilustrație 3D: instalații din mai multe discipline în același model",
          caption: "Ilustrație · model multi-disciplinar",
          meta: "MEP-3D",
        },
      ]}
      deliverables={[
        "model 3D Revit al rețelelor sanitare (RVT)",
        "planuri de nivel apă și canalizare",
        "scheme pe coloane și secțiuni",
        "export DWG și PDF gata de print",
        "IFC pentru coordonare, la cerere",
      ]}
      faq={[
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
      <p className="max-w-2xl text-base leading-relaxed text-foreground/80">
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
