/**
 * Conținutul paginii principale (servicii, proces, FAQ) — separat de markup
 * ca să fie ușor de editat fără a atinge componenta.
 */
import type { ServicePath } from "@/components/site/ServicePage";

export type ServiceItem = {
  title: string;
  lead: string;
  items: string[];
};

export const services: ServiceItem[] = [
  {
    title: "Modelare 3D instalații în Revit",
    lead: "Orice tip de instalație, modelat în 3D în același model Revit, cu planșe scoase din model și livrate RVT / DWG / PDF / IFC.",
    items: [
      "ventilare, termice, sanitare, electrice",
      "stingere incendiu, gaze, fotovoltaice",
      "trasee MEP",
      "amplasare echipamente",
      "vederi",
      "secțiuni",
      "sheet-uri",
      "adnotări",
      "documentație 2D din model",
      "export RVT / DWG / PDF",
    ],
  },
  {
    title: "Ventilare și climatizare",
    lead: "Model 3D și planșe pentru ventilare, climatizare și desfumare.",
    items: [
      "tubulaturi",
      "echipamente",
      "grile",
      "anemostate",
      "ventilatoare",
      "introducere / evacuare aer",
      "secțiuni",
      "scheme",
    ],
  },
  {
    title: "Instalații termice",
    lead: "Model 3D, trasee, echipamente și planșe pentru instalații de încălzire.",
    items: [
      "conducte",
      "radiatoare",
      "centrale",
      "distribuitoare",
      "pompe",
      "încălzire în pardoseală",
      "scheme",
      "planuri și secțiuni",
    ],
  },
  {
    title: "Instalații sanitare",
    lead: "Model 3D și planșe pentru alimentare cu apă și canalizare.",
    items: [
      "apă rece și apă caldă",
      "recirculare",
      "canalizare menajeră",
      "canalizare pluvială",
      "coloane și pante",
      "scheme pe coloane",
      "planuri și secțiuni",
    ],
  },
  {
    title: "Instalații electrice",
    lead: "Model 3D și planșe pentru instalații electrice și curenți slabi.",
    items: [
      "corpuri de iluminat",
      "prize și consumatori",
      "circuite",
      "trasee",
      "tablouri",
      "simboluri",
      "legende",
      "scheme",
    ],
  },
  {
    title: "Stingere incendiu",
    lead: "Model 3D și planșe pentru sprinklere, hidranți și stații de pompare.",
    items: [
      "conducte principale și ramificații",
      "capete sprinkler",
      "hidranți interiori și exteriori",
      "stații de pompare",
      "coordonare cu ventilația și electricele",
    ],
  },
  {
    title: "AutoCAD / DWG",
    lead: "Redesenare, conversie PDF în DWG și curățarea documentației existente.",
    items: [
      "curățare DWG",
      "organizare layere",
      "redesenare",
      "layout / Paper Space",
      "cote și note",
      "conversii",
      "pregătire pentru print",
    ],
  },
  {
    title: "PDF în DWG",
    lead: "Plan în PDF sau scanat, redesenat manual, linie cu linie, în AutoCAD.",
    items: [
      "redesenare manuală, nu conversie automată",
      "DWG editabil, pe layere",
      "scară verificată după cote",
      "PDF de tipărit",
      "lista cotelor care nu au putut fi citite",
    ],
  },
  {
    title: "Familii Revit pentru echipamente",
    lead: "Echipamentul din fișa tehnică sau din desenul 2D, modelat 3D ca familie Revit, cu racorduri, parametri și mărimi.",
    items: [
      "geometrie 3D după cotele producătorului",
      "racorduri de aer, apă, canalizare și electrice",
      "parametri și tipuri pentru fiecare mărime",
      "simbol 2D pentru planuri",
      "spațiu de service, dacă apare în fișă",
      "fișier RFA, în versiunea Revit stabilită în ofertă",
    ],
  },
  {
    title: "Corectare & completare",
    lead: "Preluarea unui proiect început și ducerea documentației la formă finală.",
    items: [
      "preluare RVT / DWG existent",
      "implementarea observațiilor",
      "modificări",
      "completări",
      "reorganizare planșe",
      "refacerea documentației",
    ],
  },
];

export type ProcessStep = { title: string; body: string };

export const process: ProcessStep[] = [
  {
    title: "Trimiți fișierele",
    body: "PDF, DWG, RVT sau poze cu schița, pe WhatsApp ori e-mail.",
  },
  {
    title: "Primești oferta",
    body: "Ce se livrează, până când și cât costă, de regulă în 1–2 zile lucrătoare.",
  },
  {
    title: "Desenez și verific",
    body: "În AutoCAD sau Revit, după cum cere lucrarea.",
  },
  {
    title: "Primești planșele",
    body: "DWG sau RVT, plus PDF gata de tipărit. Rundele de modificări incluse sunt scrise în ofertă.",
  },
];

/** Prima pagină afișează și marchează în FAQPage doar primele 6 întrebări. */
export const faq: [string, string][] = [
  [
    "Ce tipuri de instalații modelezi în 3D?",
    "Orice instalație din clădire: ventilare și climatizare, încălzire, sanitare și canalizare, electrice și curenți slabi, stingere incendiu, gaze și fotovoltaice, toate în același model Revit.",
  ],
  [
    "Poți porni de la un PDF sau o poză?",
    "Da. Dacă originalul are cote lizibile, planul se redesenează la scară. Dacă lipsesc cote, îți spun înainte ce nu se poate garanta.",
  ],
  [
    "Cum se stabilește prețul?",
    "După numărul de planșe, complexitate și termen. Îl primești în scris înainte să încep.",
  ],
  [
    "În cât timp e gata?",
    "Depinde de volum. Termenul face parte din ofertă și se stabilește înainte de start.",
  ],
  [
    "Lucrezi și cu birouri din afara României?",
    "Da, complet online, în engleză, cu livrare RVT, DWG și PDF.",
  ],
  [
    "Lucrezi în Revit?",
    "Da. Revit MEP este principalul meu mediu de lucru pentru modelare și pregătirea planșelor.",
  ],
  [
    "Pot primi fișierul RVT?",
    "Da, atunci când livrarea fișierului editabil face parte din lucrare.",
  ],
  [
    "Pot primi și DWG?",
    "Da. Pot furniza exporturi sau fișiere DWG atunci când proiectul o necesită.",
  ],
  [
    "Poți lucra pe un proiect început de altcineva?",
    "Da. Pot prelua fișiere RVT, DWG sau documentații existente pentru corectări, completări și reorganizare.",
  ],
  [
    "Faci și proiectul sau calculele?",
    "Nu. Modelez și desenez pe soluția și datele primite. Dimensionarea, verificarea și semnătura rămân la proiectantul autorizat.",
  ],
  [
    "Poți lucra în template-ul și cu familiile biroului nostru?",
    "Da. Folosesc template-ul, standardele și familiile furnizate de birou, dacă le primesc la începutul lucrării.",
  ],
  [
    "Semnezi un NDA înainte de a primi fișierele?",
    "Da, la cerere. Fișierele primite nu sunt publicate și nu sunt transmise mai departe.",
  ],
  [
    "Cum se predau fișierele și observațiile?",
    "Online: prin email, WhatsApp sau link de transfer (WeTransfer, Google Drive, OneDrive).",
  ],
];

/** Linkuri interne crawlabile de la blocurile de servicii către paginile dedicate. */
export const serviceHref: Record<string, ServicePath | undefined> = {
  "Modelare 3D instalații în Revit": "/revit-mep",
  "Ventilare și climatizare": "/hvac",
  "Instalații termice": "/instalatii-termice",
  "Instalații sanitare": "/instalatii-sanitare",
  "Instalații electrice": "/instalatii-electrice",
  "Stingere incendiu": "/instalatii-stingere-incendiu",
  "AutoCAD / DWG": "/autocad-dwg",
  "PDF în DWG": "/pdf-in-dwg",
  "Familii Revit pentru echipamente": "/familii-revit",
};
