import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { canonicalUrl } from "@/lib/site-config";
import sprinklerePlan from "@/assets/synthetic-sprinklere-plan.svg";
import hero3d from "@/assets/hero-3d.webp";
import hero3d640 from "@/assets/hero-3d-640.webp";
import hero3d960 from "@/assets/hero-3d-960.webp";

const title = "Modelare 3D instalații de stingere incendiu în Revit · NOD BIM";
const description =
  "Modelez în 3D, în Revit, instalații de stingere a incendiilor: sprinklere, hidranți interiori și exteriori, stații de pompare. Planșe din model, RVT/DWG/PDF.";
const url = canonicalUrl("/instalatii-stingere-incendiu");

export const Route = createFileRoute("/instalatii-stingere-incendiu")({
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
      label="Stingere incendiu"
      offers={["instalatii"]}
      h1="Modelare 3D în Revit pentru instalații de stingere a incendiilor"
      intro="Modelez în Revit rețelele de sprinklere și hidranți după soluția proiectantului de specialitate și pregătesc planurile, secțiunile și schemele din același model."
      lead="Soluția, calculul hidraulic și conformitatea cu normativele rămân la proiectantul de specialitate. Eu transform soluția în model 3D coordonat și în planșe."
      sections={[
        {
          title: "Instalații de sprinklere",
          body: "Modelez conductele principale, ramificațiile și capetele de sprinkler pe pozițiile din proiect, la cota stabilită față de plafon sau tavanul fals.",
          items: [
            "conducte principale și ramificații",
            "capete sprinkler pe poziții",
            "posturi de control",
            "racorduri și reducții",
            "suporturi indicate în planșă",
          ],
        },
        {
          title: "Hidranți interiori și exteriori",
          body: "Amplasez hidranții și rețeaua care îi alimentează, cu coloanele și trecerile prin planșee, astfel încât planurile să arate clar traseele și pozițiile de montaj.",
          items: [
            "hidranți interiori",
            "hidranți exteriori",
            "coloane și distribuție",
            "rezervoare și racorduri",
          ],
        },
        {
          title: "Stații de pompare și camere tehnice",
          body: "Modelez echipamentele din stația de pompare și racordurile lor, ca planșa camerei tehnice să fie lizibilă pentru montaj.",
          items: ["grupuri de pompare", "colectoare", "vane și armături", "secțiuni prin cameră"],
        },
        {
          title: "Coordonare în același model",
          body: "Rețeaua de sprinklere se întâlnește cu tubulatura de ventilare, jgheaburile de cabluri și grinzile. În modelul comun, suprapunerile se văd în secțiune și se pot rezolva înainte de montaj.",
        },
      ]}
      images={[
        {
          src: sprinklerePlan,
          alt: "Plan explicativ cu rețea de sprinklere, conductă principală, ramificații și hidrant interior, scenariu fictiv",
          caption: "Plan sprinklere · ilustrativ",
          meta: "PSI-01",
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
        "model 3D Revit al rețelelor de stingere (RVT)",
        "planuri de nivel sprinklere și hidranți",
        "secțiuni prin zonele aglomerate",
        "export DWG și PDF gata de print",
        "IFC pentru coordonare, la cerere",
      ]}
      faq={[
        [
          "Modelezi instalații de sprinklere în Revit?",
          "Da. Modelez conductele, ramificațiile și capetele de sprinkler pe baza soluției primite de la proiectantul de specialitate.",
        ],
        [
          "Faci calculul hidraulic sau proiectul PSI?",
          "Nu. Calculul hidraulic, alegerea soluției și conformitatea cu normativele rămân la proiectantul de specialitate. Eu realizez modelul și planșele.",
        ],
        [
          "Poți modela hidranți și stația de pompare?",
          "Da. Hidranții interiori și exteriori, rețeaua care îi alimentează și echipamentele din stația de pompare pot intra în același model.",
        ],
        [
          "Poți coordona sprinklerele cu ventilația și electricele?",
          "Da. Când toate instalațiile sunt în același model Revit, suprapunerile se văd în secțiune și se semnalează proiectantului pentru decizie.",
        ],
      ]}
      related={["/revit-mep", "/hvac", "/instalatii-sanitare"]}
      note="Modelarea și desenarea se realizează pe baza soluției și a informațiilor tehnice furnizate. Documentațiile care necesită verificare, autorizare sau semnătură trebuie validate de profesioniști autorizați."
    >
      <p className="max-w-2xl text-base leading-relaxed text-foreground/80">
        Ai nevoie de toate instalațiile în același model? Vezi{" "}
        <Link
          to="/revit-mep"
          className="font-medium underline underline-offset-4 hover:text-primary"
        >
          modelarea 3D a tuturor instalațiilor în Revit
        </Link>{" "}
        și{" "}
        <Link
          to="/blog/$slug"
          params={{ slug: "clash-detection-ce-este" }}
          className="font-medium underline underline-offset-4 hover:text-primary"
        >
          cum se verifică suprapunerile într-un model
        </Link>
        .
      </p>
    </ServicePage>
  ),
});
