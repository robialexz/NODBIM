import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { RevitPilot } from "@/components/site/RevitPilot";
import { estimateLabel } from "@/lib/pricing";
import { canonicalUrl } from "@/lib/site-config";
import { hreflangLinks } from "@/lib/i18n";
import hero3d from "@/assets/hero-3d.webp";
import hero3d640 from "@/assets/hero-3d-640.webp";
import hero3d960 from "@/assets/hero-3d-960.webp";
import projSectiune from "@/assets/proj-sectiune.webp";
import projSectiune640 from "@/assets/proj-sectiune-640.webp";
import projSheet from "@/assets/proj-sheet.webp";
import projSheet640 from "@/assets/proj-sheet-640.webp";

const title = "Modelare 3D instalații în Revit — orice tip de instalație · NOD BIM";
const description =
  "Modelez în 3D, în Revit, orice instalație: ventilare, termice, sanitare, electrice, sprinklere, gaze. Din planuri DWG sau PDF, cu planșe din model. Cere ofertă.";
const url = canonicalUrl("/revit-mep");

export const Route = createFileRoute("/revit-mep")({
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
    links: [{ rel: "canonical", href: url }, ...hreflangLinks("/revit-mep")],
  }),
  component: () => (
    <ServicePage
      label="Modelare 3D instalații"
      offers={["instalatii"]}
      h1="Modelare 3D în Revit pentru orice tip de instalație"
      intro="Ai planurile și soluția tehnică, dar nu ai timp de modelare? Desenez în 3D, în Revit, orice instalație din clădire și scot din model planșele convenite pentru predare."
      lead="Ventilare și climatizare, încălzire, sanitare și canalizare, electrice și curenți slabi, stingere incendiu, gaze, fotovoltaice. Pornesc de la RVT, DWG, PDF sau schițe, inclusiv de la proiecte începute de altcineva. Soluția tehnică și semnătura rămân la proiectant."
      sections={[
        {
          title: "Toate instalațiile, în același model",
          body: "Modelez fiecare disciplină pe soluția primită și le țin în același model coordonat, ca suprapunerile dintre trasee, grinzi și tavanul fals să se vadă înainte de șantier.",
          items: [
            "ventilare, climatizare, desfumare",
            "încălzire și răcire",
            "apă rece, apă caldă, canalizare, pluviale",
            "electrice, iluminat, curenți slabi",
            "sprinklere și hidranți",
            "gaze naturale",
            "fotovoltaice și jgheaburi de cabluri",
            "instalații tehnologice la cerere",
          ],
        },
        {
          title: "Ce pot realiza în Revit MEP",
          body: "Modelez trasee și echipamente pe baza planurilor de arhitectură și a informațiilor tehnice primite, apoi organizez documentația astfel încât planșele să poată fi citite și tipărite fără intervenții suplimentare.",
          items: [
            "model 3D instalații",
            "trasee tubulatură și conducte",
            "amplasare echipamente",
            "vederi de nivel",
            "secțiuni",
            "sheet-uri și indicator",
            "cote, adnotări, legende",
            "documentație 2D din model",
          ],
        },
        {
          title: "De la model la planșe",
          body: "Modelul și planșele trăiesc în același fișier: o modificare în model se reflectă în vederile și secțiunile plasate pe sheet-uri. Asta reduce erorile de coordonare între planșe și scurtează rundele de corectură.",
        },
        {
          title: "Preluarea unui model existent",
          body: "Pot continua un proiect început de altcineva. Preiau fișierul RVT sau documentația DWG / PDF existentă, verific structura modelului, implementez observațiile și duc documentația la formă finală.",
          items: [
            "preluare RVT existent",
            "corectări și completări",
            "implementarea observațiilor",
            "reorganizarea planșelor",
            "refacerea sheet-urilor",
          ],
        },
        {
          title: "Releveu de instalații existente (as-built)",
          body: "Desenez instalațiile existente, de orice tip, în Revit sau AutoCAD, pe baza măsurătorilor, fotografiilor și schițelor tale. Pentru birouri de proiectare, executanți și administratori de clădiri.",
        },
        {
          title: "Formate de lucru și livrare",
          body: "Fișierele de intrare pot fi RVT, DWG, PDF sau schițe. Livrarea se stabilește înainte de începerea lucrării și poate include fișierul editabil.",
          items: ["RVT", "DWG", "PDF", "IFC", "capturi 3D pentru prezentare"],
        },
      ]}
      images={[
        {
          src: hero3d,
          srcSet: `${hero3d640} 640w, ${hero3d960} 960w, ${hero3d} 1200w`,
          alt: "Model 3D Revit MEP cu trasee de ventilare, conducte și echipamente de instalații",
          caption: "Model 3D Revit MEP",
          meta: "MEP-3D-01",
        },
        {
          src: projSectiune,
          srcSet: `${projSectiune640} 640w, ${projSectiune} 1200w`,
          alt: "Secțiune printr-un model Revit MEP cu tubulaturi, conducte și susțineri",
          caption: "Secțiune din model",
          meta: "SEC-01",
        },
        {
          src: projSheet,
          srcSet: `${projSheet640} 640w, ${projSheet} 1600w`,
          alt: "Sheet Revit cu vederi, secțiuni, legende și indicator pentru instalații",
          caption: "Sheet organizat",
          meta: "SH-01",
        },
      ]}
      deliverables={[
        "fișier RVT editabil, când face parte din scopul lucrării",
        "planșe 2D exportate DWG",
        "PDF gata de print",
        "sheet-uri organizate cu indicator și legende",
        "vederi și secțiuni suplimentare, la cerere",
      ]}
      faq={[
        [
          "Ce trebuie să îți trimit ca să pot începe?",
          "Planurile de arhitectură (DWG sau PDF), tema tehnică și, dacă există, modelul RVT sau planșele începute. Util este și numărul de planșe și termenul dorit.",
        ],
        [
          `Ce înseamnă tariful ${estimateLabel("instalatii", 1)} pe planșă?`,
          "Este tariful de pornire pentru o planșă completă de instalații. De exemplu, o planșă de ventilare pentru un nivel poate include trasee, echipamente, cote și legendă, realizate după soluția tehnică transmisă. Oferta confirmă separat volumul de modelare, numărul de vederi și revizii și livrabilele RVT, DWG sau PDF.",
        ],
        [
          "Pot primi fișierul RVT la final?",
          "Da, atunci când livrarea fișierului editabil este stabilită în scopul lucrării.",
        ],
        [
          "Poți lucra pe un model Revit făcut de altcineva?",
          "Da. Preiau modelul, verific cum e structurat și continui modelarea sau documentația de acolo.",
        ],
        [
          "Faci și relevee de instalații existente?",
          "Da. Desenez instalațiile existente în AutoCAD sau Revit, pe baza măsurătorilor, fotografiilor și schițelor pe care le trimiți.",
        ],
        [
          "Ce tipuri de instalații modelezi?",
          "Orice instalație din clădire: ventilare și climatizare, încălzire, sanitare și canalizare, electrice și curenți slabi, stingere incendiu, gaze și fotovoltaice. Pentru instalații tehnologice spune-mi de la început ce echipamente intră în model.",
        ],
        [
          "Lucrezi și pentru antreprenori și instalatori, nu doar pentru birouri?",
          "Da. Pot face modelul 3D și planșele de execuție sau as-built după proiect și după modificările din șantier.",
        ],
      ]}
      related={[
        "/hvac",
        "/instalatii-termice",
        "/instalatii-sanitare",
        "/instalatii-electrice",
        "/instalatii-stingere-incendiu",
      ]}
      note="Modelarea și desenarea se realizează pe baza temei și a informațiilor tehnice furnizate. Documentațiile care necesită verificare, autorizare sau semnătură de specialitate trebuie validate de profesioniști autorizați."
    >
      <RevitPilot />
      <section
        id="modelare-din-planuri"
        aria-labelledby="modelare-din-planuri-heading"
        className="mt-10 scroll-mt-24 border border-border-strong bg-background p-6 md:p-8"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="tech-label text-primary">Flux de lucru · HVAC · exemplu demonstrativ</p>
            <h2 id="modelare-din-planuri-heading" className="mt-3 text-2xl md:text-3xl">
              De la plan 2D la model Revit MEP 3D
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/80 md:text-base">
              Pentru proiectul tău, pornim de la planurile de arhitectură DWG sau PDF, tema și
              soluția tehnică furnizate de proiectant. Clarificăm unitățile și scara, nivelurile,
              traseele și echipamentele, template-ul biroului și versiunea Revit înainte de
              modelare.
            </p>
            <h3 className="mt-6 text-lg">Exemplu HVAC: tubulatură și grindă</h3>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/80">
              În acest exemplu ilustrativ, un birou trimite planul unui etaj și traseul de
              ventilare. Pe plan, tubulatura traversează o grindă în proiecție, dar lipsește cota de
              montaj. Secțiunea din model face vizibil spațiul disponibil pentru traseul aprobat.
            </p>
            <ol className="mt-5 max-w-3xl list-decimal space-y-3 pl-5 text-sm leading-relaxed text-foreground/80">
              <li>
                <strong>Verific planurile:</strong> confirm scara sau unitățile, nivelurile și
                dimensiunile tubulaturii din tema de proiectare.
              </li>
              <li>
                <strong>Clarific trecerea:</strong> cer cota grinzii și cota tavanului fals. Dacă
                traseul intră în conflict cu grinda, trimit secțiunea proiectantului pentru decizie.
              </li>
              <li>
                <strong>Pregătesc livrarea:</strong> actualizez RVT-ul după confirmare și verific în
                planul și secțiunea exportate că traseul și cotele sunt consecvente.
              </li>
            </ol>
            <p className="mt-5 max-w-2xl text-xs leading-relaxed text-muted-foreground">
              Formatul IFC se stabilește în ofertă, dacă este necesar pentru schimbul de model.
              PDF-ul și IFC-ul de mai jos sunt exemple sintetice separate, nu exporturi pereche din
              același RVT și nu reprezintă un proiect de client.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#estimare" className="btn btn-primary">
                Cere ofertă pentru planurile tale
              </a>
              <a
                href="/resurse/nodbim-hvac-plant-room-sample.pdf"
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                Deschide mostra HVAC (PDF)
              </a>
              <a href="/resurse/nodbim-mep-demo.ifc" className="btn" download>
                Descarcă modelul demonstrativ (IFC)
              </a>
            </div>
          </div>
          <figure className="min-w-0 overflow-hidden border border-border-strong bg-white">
            <img
              src="/resurse/nodbim-hvac-sample-preview.webp"
              alt="Previzualizare a planșei HVAC demonstrative: plan de cameră tehnică, echipamente, legendă și notă de proiect"
              width={960}
              height={679}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              <strong>Proveniență:</strong> fișierele sunt create pentru prezentare, cu date
              sintetice. PDF-ul este o schemă grafică și precizează că nu a fost modelat sau validat
              în Revit. IFC-ul este un model HVAC separat, cu centrală de tratare a aerului,
              tubulaturi, conducte și suporturi; nu este conversia planșei PDF și nici un livrabil
              validat pentru execuție.
            </figcaption>
          </figure>
        </div>
      </section>
      <section aria-labelledby="hvac-traversare-heading" className="my-10">
        <h2 id="hvac-traversare-heading" className="text-2xl md:text-3xl">
          Plan, vedere 3D și secțiune pentru același traseu HVAC
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">
          Compară traseul în plan cu trecerea pe sub grindă. Secțiunea arată cotele tubulaturii și
          spațiul disponibil pentru izolație și suporturi.
        </p>
        <img
          src="/resurse/nodbim-hvac-traversare-grinda.png"
          alt="Plan 2D, vedere axonometrică și secțiune printr-o tubulatură de ventilare care trece sub grindă"
          width={1123}
          height={793}
          loading="lazy"
          decoding="async"
          className="mt-5 h-auto w-full max-w-4xl border border-border-strong"
        />
        <a href="/resurse/nodbim-hvac-traversare-grinda.pdf" className="btn mt-4" download>
          Descarcă planșa HVAC V-01 (PDF)
        </a>
      </section>
      <section aria-labelledby="pregatire-model-heading" className="my-10">
        <h2 id="pregatire-model-heading" className="text-2xl md:text-3xl">
          Pregătește modelul și cererea de ofertă
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">
          Clarifică fișierele de intrare, starea modelului și livrabilele înainte de începerea
          colaborării. Aceste ghiduri te ajută să trimiți un brief care poate fi estimat.
        </p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {(
            [
              ["ce-fisiere-trimiti-pentru-modelare-mep", "Ce fișiere trimiți pentru modelare MEP"],
              ["cum-verifici-un-model-revit-primit", "Cum verifici un model Revit primit"],
              [
                "revit-mep-model-planse-pdf-dwg-livrabile",
                "Ce primești: model RVT, planșe DWG și PDF",
              ],
            ] as const
          ).map(([slug, label]) => (
            <li key={slug}>
              <Link
                to="/blog/$slug"
                params={{ slug }}
                className="block h-full border border-border-strong p-5 text-sm underline underline-offset-4 transition-colors hover:text-primary"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <aside
        aria-labelledby="olx-revit-heading"
        className="grid gap-6 border border-border-strong bg-background p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8"
      >
        <div>
          <p className="tech-label text-muted-foreground">Anunț NOD BIM pe OLX</p>
          <h2 id="olx-revit-heading" className="mt-3 text-2xl md:text-3xl">
            Vezi serviciul Revit MEP pe OLX
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80">
            Consultă detaliile serviciului și exemplele de planșe din anunțul pentru modelare Revit
            MEP, instalații HVAC și termice.
          </p>
        </div>
        <a
          href="https://www.olx.ro/d/311453004/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary w-fit"
        >
          Deschide anunțul OLX
        </a>
      </aside>
    </ServicePage>
  ),
});
