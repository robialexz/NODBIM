import { createFileRoute } from "@tanstack/react-router";
import { FamilyDemo } from "@/components/site/FamilyDemo";
import { ServicePage } from "@/components/site/ServicePage";
import { rateLabel } from "@/lib/pricing";
import { canonicalUrl } from "@/lib/site-config";

const title = "Familii Revit pentru echipamente, din 2D în 3D · NOD BIM";
const description = `Trimiți fișa tehnică sau desenul 2D al echipamentului și primești familia Revit 3D: racorduri, parametri și mărimi, în fișier RFA. Preț ${rateLabel("familie", "/")}.`;
const url = canonicalUrl("/familii-revit");

export const Route = createFileRoute("/familii-revit")({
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
      label="Familii Revit"
      h1="Familii Revit pentru echipamente, din 2D în 3D"
      intro="Trimiți fișa tehnică, DWG-ul sau un desen cotat al echipamentului. Primești familia Revit: model 3D la dimensiunile reale, cu racorduri, parametri și mărimile de care ai nevoie."
      lead="Fiecare echipament se face separat, așa că poți comanda și o singură familie. Prețul exact îl primești în scris după ce văd fișa."
      offers={["familie"]}
      sections={[
        {
          title: "Ce echipamente se pot modela",
          body: "Orice echipament de instalații care are un desen cu cote. Dacă lipsesc dimensiuni, îți spun ce trebuie cerut de la producător înainte să încep.",
          items: [
            "centrale de tratare a aerului",
            "recuperatoare",
            "ventilatoare",
            "ventiloconvectoare",
            "pompe",
            "cazane și boilere",
            "schimbătoare de căldură",
            "distribuitoare",
            "tablouri electrice",
          ],
        },
        {
          title: "Ce conține familia",
          body: "Carcasa și elementele care contează la coordonare, fără șuruburi și detalii care îngreunează proiectul. Racordurile sunt puse la poziția și diametrul din fișă, ca să poți lega tubulatura, conductele și circuitele direct de echipament.",
          items: [
            "geometrie 3D la dimensiunile din fișă",
            "racorduri de aer, apă, canalizare și electrice",
            "un tip pentru fiecare mărime comandată",
            "parametri pentru tabelele de cantități",
            "simbol 2D pentru planuri",
            "spațiu de service, dacă apare în fișă",
          ],
        },
        {
          title: "Cum o verific înainte de predare",
          body: "Încarc familia într-un proiect de probă, trec prin toate mărimile, leg câte un traseu la fiecare racord și compar cotele cu fișa tehnică.",
        },
      ]}
      images={[]}
      deliverables={[
        "fișier RFA editabil, în versiunea Revit stabilită în ofertă",
        "mărimile agreate, ca tipuri ale familiei",
        "lista datelor care lipsesc din fișa tehnică",
      ]}
      faq={[
        [
          "Ce trebuie să trimit?",
          "Fișa tehnică a producătorului în PDF sau un DWG cu vederi cotate, mărimile de care ai nevoie și versiunea de Revit. Dacă biroul are parametri partajați sau reguli de denumire, trimite-le de la început.",
        ],
        [
          "Nu găsesc familia direct la producător?",
          "Uneori da, și merită să cauți întâi acolo. Serviciul este pentru echipamentele fără familie, pentru familii prea grele sau fără racorduri și pentru echipamente mai vechi ori făcute la comandă.",
        ],
        [
          "Este o familie oficială a producătorului?",
          "Nu. Este modelată după documentele pe care le trimiți. Datele de performanță sunt cele din fișa tehnică; nu le calculez și nu le certific.",
        ],
        [
          "Poți modela după o poză?",
          "Doar dacă ai și dimensiunile principale și poziția racordurilor. Fără ele nu se poate garanta că echipamentul încape sau că racordurile sunt la locul lor.",
        ],
        [
          "Poți repara o familie pe care o am deja?",
          "Da. Pot adăuga racorduri, parametri sau mărimi și pot simplifica geometria. Prețul îl stabilesc după ce văd fișierul RFA.",
        ],
      ]}
      related={["/revit-mep", "/hvac"]}
    >
      <FamilyDemo />
    </ServicePage>
  ),
});
