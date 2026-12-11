import type { Article } from "./blog";
import { estimateLabel } from "./pricing";

/**
 * Pagina pilon /proiectare-3d-instalatiilor — ghidul care răspunde complet la
 * „ce este, cum funcționează, cât costă” proiectarea 3D a instalațiilor.
 * Prima frază este definiția (citabilă de motoarele de căutare și de AI).
 * Prețurile vin doar din politica aprobată (pricing.ts); nu adăuga prețuri pe
 * m², durate sau studii de caz fără date reale confirmate de proprietar.
 */
export const guidePath = "/proiectare-3d-instalatiilor";

const sheetRate = estimateLabel("instalatii", 1);

export const guide: Article = {
  slug: "proiectare-3d-instalatiilor",
  title: "Proiectarea 3D a instalațiilor: ce înseamnă, cum funcționează și cât costă",
  metaTitle: "Proiectare 3D instalații: ghid complet (HVAC, sanitare, electrice)",
  description:
    "Ce este proiectarea 3D a instalațiilor, diferența față de modelarea BIM, nivelurile LOD, software-ul folosit, ce influențează costul și termenul. Ghid pentru HVAC, sanitare, electrice și stingere incendiu.",
  date: "2026-12-11",
  updatedAt: "2026-12-11",
  readingTime: 9,
  tags: ["Proiectare 3D", "BIM", "Revit MEP", "Instalații"],
  sections: [
    {
      paragraphs: [
        "Proiectarea 3D a instalațiilor este procesul de modelare digitală a instalațiilor HVAC, sanitare, electrice și de stingere a incendiilor într-un model BIM 3D, înainte de execuție, pentru a detecta conflictele dintre trasee, a extrage cantitățile de materiale și a genera planșe de șantier coerente între ele.",
        "Diferența față de desenul 2D clasic: planurile, secțiunile și listele de cantități nu mai sunt desenate separat, ci rezultă din același model. O modificare făcută în model apare în toate vederile, iar o conductă care trece prin grindă se vede pe ecran, nu pe șantier.",
      ],
    },
    {
      heading: "Proiectare 3D sau modelare BIM: care e diferența",
      paragraphs: [
        "În limbajul curent, „proiectare 3D” acoperă două activități diferite. Proiectarea propriu-zisă înseamnă soluția tehnică: dimensionarea, calculele, alegerea echipamentelor și semnătura proiectantului de specialitate. Modelarea BIM înseamnă transpunerea acestei soluții într-un model 3D cu informații (diametre, debite, sisteme, echipamente), din care se scot planșele.",
        "Cele două pot fi făcute de aceeași echipă sau separat. Un birou de proiectare care are soluția, dar nu are timp sau specialist Revit, poate externaliza modelarea și planșele; calculele, verificarea și semnătura rămân la proiectantul autorizat.",
      ],
      note: "NOD BIM face modelarea 3D în Revit și planșele din model, pe soluția primită de la proiectant. Nu face dimensionări, calcule sau semnătură de specialitate.",
    },
    {
      heading: "2D, 3D și BIM: comparație",
      table: {
        head: ["Abordare", "Ce obții", "Limite", "Efort relativ"],
        rows: [
          [
            "Desen 2D (AutoCAD)",
            "Planuri și secțiuni desenate separat, rapid de pornit",
            "Conflictele dintre discipline se văd greu; fiecare modificare se repetă pe mai multe planșe",
            "Cel mai mic la început, crește la revizii",
          ],
          [
            "Model 3D fără informații",
            "Vizualizare spațială a traseelor",
            "Fără date despre sisteme și cantități; planșele tot se desenează separat",
            "Mediu",
          ],
          [
            "Model BIM (Revit MEP)",
            "Model 3D cu sisteme, dimensiuni și echipamente; planșe, secțiuni și liste de cantități din același model; coordonare și clash detection",
            "Cere date de intrare clare, template și un nivel de detaliu (LOD) convenit",
            "Mai mare la modelare, mai mic la revizii și coordonare",
          ],
        ],
      },
    },
    {
      heading: "Cum funcționează, pas cu pas",
      list: [
        "Date de intrare: planurile de arhitectură și structură (RVT, DWG sau PDF), soluția tehnică, schemele și lista de echipamente.",
        "Stabilirea regulilor: template-ul, nivelul de detaliu (LOD), convențiile de denumire și lista de planșe de livrat.",
        "Modelarea pe discipline: ventilare, încălzire, sanitare, electrice, stingere incendiu, fiecare pe sistemele ei.",
        "Coordonarea: suprapunerea disciplinelor cu arhitectura și structura și verificarea conflictelor (clash detection).",
        "Planșele din model: vederi de nivel, secțiuni, detalii, legende și indicator, cu cote și adnotări.",
        "Reviziile: observațiile proiectantului se implementează în model și se propagă în toate planșele.",
        "Livrarea: RVT, DWG, PDF și, la cerere, IFC pentru coordonare în alte programe.",
      ],
    },
    {
      heading: "Ce înseamnă LOD 100, 200, 300, 350 și 400 la instalații",
      paragraphs: [
        "LOD (Level of Development) arată cât de definit și cât de sigur este fiecare element din model. Specificația BIMForum descrie nivelurile 100–400; LOD 500 apare în alte documente și înseamnă model verificat pe teren (as-built). Nivelul se stabilește pe tip de element, în planul de execuție BIM sau în contract, nu pentru tot modelul deodată.",
      ],
      table: {
        head: ["LOD", "Ce conține modelul", "Exemplu la instalații"],
        rows: [
          [
            "100",
            "Elemente conceptuale, reprezentate simbolic sau ca volume",
            "Zona tehnică și spațiul rezervat centralei de ventilare",
          ],
          [
            "200",
            "Elemente generice cu dimensiuni, poziții și cantități aproximative",
            "Traseu principal de tubulatură cu secțiune estimată",
          ],
          [
            "300",
            "Elemente specifice, cu dimensiuni, poziții și orientare precise",
            "Tubulatură și conducte la dimensiunile din proiect, echipamente amplasate",
          ],
          [
            "350",
            "LOD 300 plus interfețele cu alte sisteme și elemente de structură",
            "Suporți, goluri în pereți și planșee, spațiul de acces și de montaj",
          ],
          [
            "400",
            "Detaliu suficient pentru fabricație și montaj",
            "Tronsoane de tubulatură pentru fabricare, racorduri și suporți detaliați",
          ],
          [
            "500",
            "Model verificat pe teren după execuție (as-built)",
            "Releveul instalației montate",
          ],
        ],
      },
      links: [{ label: "BIMForum: specificația LOD", href: "https://bimforum.org/LOD/" }],
    },
    {
      heading: "Ce software se folosește",
      table: {
        head: ["Program", "La ce se folosește"],
        rows: [
          [
            "Autodesk Revit (MEP)",
            "Modelare BIM pe discipline, sisteme, planșe și liste de cantități din model",
          ],
          [
            "Autodesk Navisworks",
            "Federarea modelelor și verificarea conflictelor (clash detection) între discipline",
          ],
          [
            "MagiCAD",
            "Extensie pentru Revit și AutoCAD, cu biblioteci de produse și funcții de calcul pentru instalații",
          ],
          ["AutoCAD", "Desen 2D, planuri primite în DWG, detalii și scheme"],
          [
            "Format IFC",
            "Format deschis pentru schimbul modelului între programe diferite și pentru coordonare",
          ],
        ],
      },
    },
    {
      heading: "Cât costă proiectarea 3D a instalațiilor",
      paragraphs: [
        "Prețul depinde de ce anume se comandă: soluția tehnică cu calcule și semnătură, sau doar modelarea și planșele pe o soluție existentă. Pentru modelare, costul este dat în principal de numărul de planșe, de numărul de discipline, de nivelul de detaliu (LOD) și de calitatea datelor de intrare.",
        `La NOD BIM, modelarea 3D în Revit și documentarea din soluția aprobată pornesc ${sheetRate} pe planșă completă de instalații, pentru orice disciplină. Prețul final se confirmă în scris, după ce sunt văzute fișierele, înainte de începerea lucrării.`,
      ],
      list: [
        "numărul de planșe și formatul lor",
        "câte discipline se modelează (ventilare, sanitare, electrice etc.)",
        "nivelul de detaliu cerut (LOD 300, 350 sau 400)",
        "dacă există model de arhitectură în Revit sau doar PDF / DWG",
        "template-ul, familiile și standardele de birou cerute",
        "numărul de runde de revizii incluse",
      ],
      links: [
        {
          label: "Cât costă o planșă de instalații — detaliere",
          href: "/blog/cat-costa-o-plansa-de-instalatii",
        },
      ],
    },
    {
      heading: "Cât durează un model 3D de instalații",
      paragraphs: [
        "Nu există o durată standard pe metru pătrat. Termenul depinde de numărul de discipline și de planșe, de LOD, de cât de complete sunt datele de intrare și de numărul de revizii. Un model de arhitectură existent în Revit scurtează lucrarea; pornirea de la PDF-uri scanate o lungește.",
        "Pentru o estimare corectă, trimite planurile, disciplinele și lista de planșe. Răspunsul cu scopul, termenul și costul vine de regulă în 1–2 zile lucrătoare.",
      ],
      links: [
        {
          label: "Ce fișiere trimiți pentru o ofertă de modelare MEP",
          href: "/blog/ce-fisiere-trimiti-pentru-modelare-mep",
        },
      ],
    },
    {
      heading: "Clash detection: de ce contează coordonarea în 3D",
      paragraphs: [
        "Clash detection înseamnă verificarea automată a intersecțiilor dintre elementele modelului: tubulatură prin grindă, conductă prin jgheab de cabluri, sprinkler sub canal de ventilare. Un conflict găsit în model se rezolvă cu o modificare de traseu; același conflict găsit pe șantier înseamnă demontare și refacere.",
        "Verificarea are sens doar dacă include și izolația, suporții și spațiul de montaj, nu doar elementul gol.",
      ],
      links: [
        {
          label: "Clash detection: ce este și cum se folosește",
          href: "/blog/clash-detection-ce-este",
        },
        {
          label: "Exemplu calculat: tubulatură HVAC sub grindă",
          href: "/blog/revit-tubulatura-hvac-grinda-izolatie",
        },
      ],
    },
    {
      heading: "Proiectare 3D pe tipuri de instalații",
      links: [
        { label: "Modelare 3D în Revit pentru orice tip de instalație", href: "/revit-mep" },
        { label: "Ventilare și climatizare (HVAC)", href: "/hvac" },
        { label: "Instalații termice", href: "/instalatii-termice" },
        { label: "Instalații sanitare și canalizare", href: "/instalatii-sanitare" },
        { label: "Instalații electrice și curenți slabi", href: "/instalatii-electrice" },
        { label: "Instalații de stingere a incendiilor", href: "/instalatii-stingere-incendiu" },
        {
          label: "Documentație de instalații pentru DTAC și PT",
          href: "/blog/documentatie-instalatii-dtac-pt",
        },
      ],
    },
  ],
};

/** Întrebările frecvente — afișate pe pagină și emise ca FAQPage. */
export const guideFaq: [string, string][] = [
  [
    "Ce este proiectarea 3D a instalațiilor?",
    "Este modelarea digitală a instalațiilor HVAC, sanitare, electrice și de stingere a incendiilor într-un model BIM 3D, înainte de execuție, pentru a detecta conflictele, a extrage cantitățile și a genera planșe de șantier coerente.",
  ],
  [
    "Care e diferența dintre proiectare 3D și modelare BIM?",
    "Proiectarea cuprinde soluția tehnică, calculele și semnătura proiectantului de specialitate. Modelarea BIM transpune soluția într-un model 3D cu informații, din care rezultă planșele. Modelarea poate fi externalizată; calculele și semnătura rămân la proiectantul autorizat.",
  ],
  [
    "Cât costă proiectarea 3D a instalațiilor?",
    `Depinde de numărul de planșe, de discipline, de LOD și de datele de intrare. La NOD BIM, modelarea în Revit și planșele din soluția aprobată pornesc ${sheetRate} pe planșă completă de instalații; prețul final se confirmă în scris înainte de început.`,
  ],
  [
    "Ce înseamnă LOD 300 la instalații?",
    "La LOD 300, tubulatura, conductele și echipamentele sunt modelate la dimensiunile, pozițiile și orientarea din proiect. LOD 350 adaugă interfețele cu alte sisteme, cum sunt suporții și golurile, iar LOD 400 ajunge la detaliul de fabricație și montaj.",
  ],
  [
    "Ce software se folosește pentru proiectarea 3D a instalațiilor?",
    "Cel mai des Autodesk Revit pentru modelare și planșe, Navisworks pentru coordonare și clash detection, MagiCAD ca extensie cu biblioteci de produse și AutoCAD pentru desenele 2D. Formatul IFC se folosește pentru schimbul modelului între programe.",
  ],
  [
    "Ce trebuie să trimit pentru o ofertă?",
    "Planurile de arhitectură (RVT, DWG sau PDF), soluția tehnică sau schemele, disciplinele de modelat, lista de planșe, template-ul biroului, dacă există, și termenul dorit.",
  ],
];
