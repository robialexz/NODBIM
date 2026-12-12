/**
 * Pagina de vânzare /digitalizare-firme-instalatii — o singură sursă pentru
 * pagină, schema Offer și varianta Markdown. Prețuri aprobate de proprietar
 * pe 12 decembrie 2026; vezi docs/pricing-policy.md.
 */
export const digitalPath = "/digitalizare-firme-instalatii";

export const digital = {
  metaTitle: "Digitalizare firme de instalații: Dalux, n8n și AI",
  title: "Scoate-ți firma de instalații de pe hârtie și WhatsApp",
  description:
    "Digitalizare pentru firme de instalații și construcții: șantier în Dalux, automatizări n8n de la cerere la factură, AI cu Claude pentru oferte și rapoarte. Diagnostic de la 2.500 RON.",
  updatedAt: "2026-12-13",
};

export type DigitalPackage = {
  id: string;
  name: string;
  tagline: string;
  forWho: string;
  tools: string;
  items: string[];
  price: string;
  min: number;
  max: number;
  unit: string;
  note: string;
};

export const digitalPackages: DigitalPackage[] = [
  {
    id: "diagnostic",
    name: "Diagnostic digital",
    tagline: "Afli exact unde pierzi ore și bani. Fără să cumperi încă nimic.",
    forWho: "Orice firmă de instalații sau construcții care vrea să știe de unde să înceapă.",
    tools: "Analiză la sediu și pe șantier",
    items: [
      "1–2 zile cu tine, biroul și un șef de echipă",
      "harta fluxului actual: cerere → ofertă → execuție → factură",
      "lista pierderilor de timp și bani, pe etape",
      "plan de implementare cu costuri și licențe, în scris",
    ],
    price: "2.500–4.000 RON",
    min: 2500,
    max: 4000,
    unit: "diagnostic",
    note: "Se scade din implementare dacă mergi mai departe.",
  },
  {
    id: "automatizare",
    name: "De la cerere la factură",
    tagline: "Automatizări n8n și AI care fac munca de birou în locul tău.",
    forWho: "Firme de 5–50 de oameni care țin ofertele în Excel și comenzile pe WhatsApp.",
    tools: "n8n + Claude, legate de programele pe care le folosești deja",
    items: [
      "cererile de pe site, email sau formular ajung automat într-o listă, cu responsabil și termen",
      "Claude transformă notițele de la vizită în ciorna de ofertă, din prețurile tale",
      "reminder automat când clientul nu răspunde la ofertă",
      "ofertă acceptată → lucrare nouă cu folder, checklist și buget",
      "facturi neîncasate la scadență → alertă pentru tine, reminder pentru client",
      "raport săptămânal: oferte trimise, acceptate, bani de încasat",
      "instruire pentru echipă și ghid video scurt",
    ],
    price: "12.000–25.000 RON",
    min: 12000,
    max: 25000,
    unit: "implementare",
    note: "Plus mentenanță 800–1.500 RON/lună: repar ce se strică, ajustez fluxurile.",
  },
  {
    id: "santier",
    name: "Șantier digital Dalux",
    tagline: "Rapoarte, defecte și recepții din telefon, cu poză și locație pe plan.",
    forWho: "Firme care execută lucrări și vor șantierul sub control, nu în grupuri de WhatsApp.",
    tools: "Dalux, plus n8n pentru legătura cu biroul",
    items: [
      "proiect configurat în Dalux, cu planurile tale",
      "șabloane de checklist, liste de defecte și recepții",
      "echipa raportează din telefon, cu poze pe plan",
      "instruire pe șantier pentru șefii de echipă",
      "premium: modelul 3D BIM al instalațiilor, deschis în Dalux pe telefon",
    ],
    price: "8.000–15.000 RON",
    min: 8000,
    max: 15000,
    unit: "configurare pe proiect",
    note: "Modelul BIM se adaugă la tariful aprobat: de la 400 RON pe planșă completă.",
  },
];

/** Cifre verificate; fiecare are sursa lângă ea pe pagină. */
export const digitalStats = [
  {
    value: "52%",
    text: "din firmele de construcții și instalații pierd resurse din cauza modificărilor tehnice din execuție",
  },
  { value: "46%", text: "din instalatori sunt afectați de plăți întârziate" },
  {
    value: "33%",
    text: "din firmele de instalații spun că lipsa de personal e problema nr. 1",
  },
];

export const digitalStatsSource = {
  label: "Studiu MKOR pentru Uniprest Instal, 100 de decidenți, feb.–mar. 2026, via StartupCafe",
  href: "https://startupcafe.ro/piata-constructiilor-incetineste-62-dintre-firme-vad-scaderi-ale-lucrarilor-iar-lipsa-personalului-devine-principala-problema-din-industrie-studiu-97945",
};

export const digitalPains = [
  "Ofertele stau în Excel pe calculatorul unui singur om.",
  "Pozele de pe șantier se pierd prin grupuri de WhatsApp.",
  "Afli că o lucrare a ieșit pe minus abia la final.",
  "Facturile pleacă târziu, banii vin și mai târziu.",
  "Clientul a cerut o modificare „la telefon” și acum nu mai știe nimeni ce s-a stabilit.",
];

export const digitalFaq: [string, string][] = [
  [
    "Trebuie să schimb programele pe care le folosesc acum?",
    "Nu neapărat. Construiesc pe Dalux, n8n și Claude. n8n se leagă de programele pe care le ai deja (email, tabele, facturare) atunci când acestea permit conectarea. Nu vând și nu implementez alte platforme; dacă ceva nu se poate lega, îți spun la diagnostic.",
  ],
  [
    "Cât costă licențele?",
    "Licențele Dalux, n8n sau Claude le plătești direct furnizorului, pe numele firmei tale. Le primești estimate în planul din diagnostic, înainte să decizi.",
  ],
  [
    "Cine lucrează efectiv la implementare?",
    "Eu, direct. NOD BIM este un singur specialist, nu o agenție. De aceea iau puține implementări în paralel și îți spun de la început când pot începe.",
  ],
  [
    "Ce face concret AI-ul?",
    "Claude scrie ciorne: oferta din notițele de la vizită, rezumatul rapoartelor de șantier, răspunsul la o cerere. Un om din firma ta verifică și trimite. AI-ul nu semnează, nu aprobă și nu trimite nimic singur fără regula stabilită de tine.",
  ],
  [
    "Ce se întâmplă cu datele firmei?",
    "Datele rămân în conturile firmei tale (Dalux, n8n, Claude). Stabilim în scris ce date intră în automatizări înainte de implementare.",
  ],
  [
    "De ce să încep cu diagnosticul?",
    "Pentru că fără el ți-aș vinde ghicit. Diagnosticul îți arată unde pierzi cel mai mult și ce merită automatizat primul. Planul e al tău chiar dacă nu continui cu mine, iar dacă continui, costul lui se scade din implementare.",
  ],
];

export const digitalWhatsapp =
  "Salut! Am văzut pe site oferta de digitalizare pentru firme de instalații. Vreau să discutăm despre diagnostic.";
