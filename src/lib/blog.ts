import { estimateLabel } from "./pricing";

/**
 * Articolele tehnice NOD BIM — conținut de inginerie cu probe practice,
 * nu umplutură SEO. Fiecare articol are o temă complicată, explicată
 * din experiența de lucru reală.
 */
export type ArticleSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  links?: { label: string; href: string }[];
  table?: { head: string[]; rows: string[][] };
  note?: string;
};

export type ArticleImage = {
  src: string;
  socialSrc?: string;
  alt: string;
  caption: string;
  fullSizeLabel?: string;
  width: number;
  height: number;
};

export type Article = {
  slug: string;
  title: string;
  /** Titlu scurt pentru <title>; `title` rămâne H1-ul articolului. */
  metaTitle: string;
  description: string;
  date: string;
  updatedAt?: string;
  readingTime: number;
  tags: string[];
  image?: ArticleImage;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "revit-tubulatura-hvac-grinda-izolatie",
    title: "Tubulatura HVAC încape sub grindă în Revit. Apoi vine izolația.",
    metaTitle: "Tubulatură HVAC sub grindă: verificare în Revit MEP",
    description:
      "Cum ajungi de la 60 mm liberi în model la un deficit de 70 mm la montaj. Exemplu calculat și verificări pentru secțiunea HVAC.",
    date: "2026-11-25",
    readingTime: 4,
    tags: ["Revit MEP", "HVAC", "Coordonare"],
    image: {
      src: "/resurse/duct-beam-clearance-20261125.webp",
      socialSrc: "/resurse/duct-beam-clearance-20261125.webp",
      width: 1200,
      height: 630,
      alt: "Tubulatură HVAC rectangulară izolată trecând aproape de o grindă de beton într-un coridor neterminat",
      caption:
        "Ilustrație generată cu AI pentru un șantier fictiv. Cotele din articol fac parte dintr-un exemplu separat.",
    },
    sections: [
      {
        paragraphs: [
          "În model ai 60 mm liberi sub grindă. La montaj mai ai nevoie de 70 mm. Primul calcul folosește tubulatura neizolată. Al doilea include gabaritul ansamblului și spațiul necesar instalării.",
          "Să luăm un coridor cu 360 mm între intradosul grinzii și partea de sus a structurii tavanului fals. Un canal de 300 mm încape în model. Verificăm apoi secțiunea unde, în exemplul nostru, traversa suportului se află în aceeași zonă cu înălțime limitată.",
        ],
      },
      {
        heading: "Unde dispar cei 60 mm",
        table: {
          head: ["Element în secțiunea verificată", "Înălțime"],
          rows: [
            ["Înălțime liberă disponibilă", "360 mm"],
            ["Tubulatură neizolată", "300 mm"],
            ["Izolație exterioară sus și jos (25 mm pe fiecare parte)", "+50 mm"],
            ["Traversa suportului sub tubulatura izolată", "+40 mm"],
            ["Spațiu pentru instalare (total sus și jos)", "+40 mm"],
            ["Înălțime necesară", "430 mm"],
            ["Deficit", "70 mm"],
          ],
        },
        note: "Cotele și poziția suportului sunt ipoteze ale exemplului. Verifică secțiunile reale la grinzi, îmbinări și suporturi. Dacă elementele ocupă același spațiu în secțiune, măsoară gabaritul exterior și evită numărarea lui de două ori.",
      },
      {
        heading: "Ce treci pe secțiunea de coordonare",
        list: [
          "Cotează din aceeași referință intradosul grinzii și partea de sus a structurii tavanului sau a obstacolului de dedesubt. Notează revizia fiecărui model legat.",
          "Arată gabaritul montat la grindă, la îmbinare și la suport. Folosește detaliile aprobate pentru izolație, flanșă și prinderi. Confirmă cu montatorul spațiul necesar asamblării.",
          "Scrie pe planșă cât loc ai, cât lipsește și cine poate aproba schimbarea traseului, a tavanului sau a secțiunii tubulaturii înainte de predare.",
        ],
        paragraphs: [
          "Autodesk arată că izolația tubulaturii poate fi luată în calcul la verificarea interferențelor în Revit. Confirmă că izolația și geometria relevantă există în model, apoi verifică separat spațiul de montaj pe secțiune.",
          "O tubulatură mai joasă este o opțiune de analizat cu proiectantul. Secțiunea revizuită trebuie verificată pentru debit, pierderi de presiune și zgomot. Echipa trebuie să verifice și impactul asupra celorlalte instalații.",
        ],
        links: [
          {
            label: "Autodesk Revit: adăugarea izolației pe tubulatură",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-GetStarted/files/GUID-BB1F39AE-1736-4E18-8916-3ADCFB03EF83.htm",
          },
          { label: "Vezi mostra HVAC și checklistul de planșe", href: "/portofoliu" },
          { label: "Solicită o ofertă pentru planșe Revit MEP", href: "/#estimare" },
        ],
      },
    ],
  },
  {
    slug: "culori-sisteme-hvac-filtre-revit-mep",
    title: "Culorile sistemelor HVAC în Revit MEP: cum ceri filtrele de vedere",
    metaTitle: "Filtre de vedere pentru sisteme HVAC în Revit MEP",
    description:
      "Află cum separi grafic sistemele HVAC în planșele Revit MEP prin filtre de vedere și ce standard trebuie aprobat înainte de predare.",
    date: "2026-11-20",
    updatedAt: "2026-11-22",
    readingTime: 5,
    tags: ["Revit MEP", "HVAC", "Filtre de vedere", "Planșe tehnice"],
    sections: [
      {
        paragraphs: [
          "Pe o planșă HVAC, echipa poate cere culori diferite pentru introducere, retur și evacuare. Înainte să colorezi traseele, stabilește după ce informație din model se face separarea. O culoare aplicată manual poate arăta corect într-o singură vedere, dar nu îți spune dacă elementele au fost selectate după tipul de sistem sau doar după poziția lor.",
          "În Revit, filtrele de vedere pot identifica elemente după categorie și valori de parametri, apoi pot modifica vizibilitatea sau reprezentarea grafică. Pentru tubulatură, proprietățile includ System Type și System Name. Acestea oferă reguli verificabile pentru afișare, dacă valorile din model respectă convenția proiectului.",
        ],
        links: [
          {
            label: "Autodesk Revit: filtre de vedere",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-145815E2-5699-40FE-A358-FFC739DB7C46.htm",
          },
          {
            label: "Autodesk Revit: proprietățile instanței de tubulatură",
            href: "https://help.autodesk.com/cloudhelp/2023/ENU/Revit-MEPEng/files/GUID-523E2F33-81ED-4CAF-9E93-63C3F417C6C1.htm",
          },
        ],
      },
      {
        heading: "Alege o regulă care corespunde legendei",
        paragraphs: [
          "Dacă vrei să distingi funcția sistemului, System Type poate fi criteriul filtrului: de exemplu, Supply Air, Return Air sau Exhaust Air. Dacă standardul proiectului cere separarea unor sisteme individuale, System Name poate fi relevant. Confirmă în model valorile reale și legenda aprobată; nu inventa denumiri sau culori pentru a completa golurile din date.",
          "Filtrele bazate pe reguli folosesc o categorie și parametri, operatori și valori. Parametrii disponibili depind de categoriile selectate; când alegi mai multe categorii, interfața poate limita regulile la parametrii comuni. Verifică separat fitting-urile și accesoriile înainte să presupui că aceeași regulă va colora întregul traseu.",
        ],
        table: {
          head: ["Element verificat", "Regulă de afișare posibilă", "Ce trebuie aprobat"],
          rows: [
            [
              "Tubulatură",
              "System Type = valoarea din convenția proiectului",
              "Culoarea și stilul de linie din legendă",
            ],
            [
              "Fitinguri",
              "Aceeași regulă numai dacă parametrul este disponibil",
              "Dacă păstrează stilul tubulaturii",
            ],
            [
              "Accesorii HVAC",
              "Categorie și valoare confirmate în model",
              "Dacă apar în plan și în legendă",
            ],
          ],
        },
        links: [
          {
            label: "Autodesk Revit: crearea unui filtru bazat pe reguli",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-B451C74B-9214-4974-9A49-2B46A9F6D822.htm",
          },
        ],
        note: "Tabelul este un exemplu de discuție pentru documentare, nu un standard de culori. Folosește legenda și valorile aprobate în proiect.",
      },
      {
        heading: "Aplică filtrele în vederile potrivite",
        paragraphs: [
          "Adaugă filtrul din Visibility/Graphics, fila Filters, și stabilește suprascrierile cerute pentru liniile proiectate sau tăiate, modelul de suprafață ori halftone. Un filtru adăugat astfel afectează vederea curentă. Pentru un set de vederi, folosește View Template-ul convenit și verifică dacă acesta controlează setările de vizibilitate și grafica.",
          "Dacă mai multe filtre se aplică acelorași elemente, ordinea lor contează: Revit acordă prioritate filtrului aflat mai sus în listă. Controlează ordinea și orice alte suprascrieri înainte să investighezi o culoare care nu corespunde. Păstrează o vedere pilot pentru test, apoi aplică regula în restul setului după confirmare.",
        ],
        links: [
          {
            label: "Autodesk Revit: aplicarea unui filtru și prioritatea filtrelor",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-FA7B0AD9-4F0F-4405-9DF7-35D30D7CBE7B.htm",
          },
        ],
      },
      {
        heading: "Verifică setările modelelor legate",
        paragraphs: [
          "Pentru un model RVT legat, verifică setarea Display Settings din fila Revit Links. Aceasta determină dacă filtrele și suprascrierile din vederea gazdă se folosesc și pentru elementele din modelul legat. Modul ales schimbă ce reguli de afișare sunt aplicate; nu presupune că un element legat lipsește din legendă din cauza unei valori System Type sau System Name înainte să verifici setarea linkului.",
          "Înainte să schimbi o regulă de parametri, inspectează setarea Revit Links pentru fiecare model relevant. Într-o vedere pilot, verifică o tubulatură, un fiting și un element neasignat în modelul gazdă și în linkurile incluse, apoi exportă PDF-ul la formatul de emitere și compară-l cu legenda aprobată.",
        ],
        table: {
          head: ["Setare Revit Links", "Cum se aplică filtrarea", "Ce verifici în vederea pilot"],
          rows: [
            [
              "By Host View",
              "Filtrele și setările grafice ale vederii gazdă se aplică elementelor din modelul gazdă, din modelul legat și din modelele imbricate.",
              "Verifică fiecare link și include un element legat și unul imbricat în comparația cu legenda.",
            ],
            [
              "By Linked View",
              "Filtrele vederii gazdă se aplică numai modelului gazdă; modelul legat și cele imbricate folosesc vederea selectată din modelul legat.",
              "Confirmă vederea legată selectată și verifică reprezentarea elementelor ei în planșa gazdă.",
            ],
            [
              "Custom",
              "Poți alege dacă modelul legat folosește filtrele vederii gazdă sau ale vederii legate; setările pentru linkurile imbricate se controlează separat.",
              "Notează sursa filtrelor și verifică separat fiecare link imbricat relevant.",
            ],
          ],
        },
        links: [
          {
            label: "Autodesk Revit: afișează modelul legat după vederea gazdă",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-A39798E1-7567-40EC-9D52-77CDF1B0EA43.htm",
          },
          {
            label: "Autodesk Revit: filtre de vedere pentru modele legate",
            href: "https://help.autodesk.com/cloudhelp/2023/ENU/Revit-Collaborate/files/GUID-8D67E40C-633D-4DD6-B854-6D045EE2616E.htm",
          },
        ],
      },
      {
        heading: "Verifică o planșă înainte de a multiplica regula",
        paragraphs: [
          "Alege o planșă reprezentativă și compară modelul cu legenda: fiecare tip de sistem trebuie să fie lizibil, traseele suprapuse nu trebuie să devină imposibil de urmărit, iar etichetele și fundalul arhitectural trebuie să rămână clare. Verifică aceeași vedere în PDF-ul exportat și la formatul de hârtie cerut; afișarea din Revit nu confirmă singură lizibilitatea la predare.",
          "Dacă sistemele nu au valorile așteptate, oprește aplicarea în masă și cere corectarea sau confirmarea modelului. Un filtru schimbă reprezentarea elementelor care corespund regulii; nu corectează conectivitatea, clasificarea ori soluția HVAC.",
        ],
      },
      {
        heading: "Ce să trimiți pentru o ofertă de documentare HVAC",
        paragraphs: [
          "Pentru evaluarea unei intervenții pe vederi sau planșe existente, trimite fișierul RVT și versiunea Revit, lista vederilor și foilor, legenda aprobată, valorile de System Type/Name care trebuie diferențiate și un PDF de referință. Include și View Template-ul sau regulile de proiect relevante, precum și persoana care aprobă culorile și conținutul tehnic.",
          "NOD BIM poate pregăti modelarea și documentația Revit MEP pentru soluții HVAC, termice și electrice furnizate sau aprobate de proiectant. Alegerea soluției, verificarea inginerească și semnătura rămân la specialiștii responsabili. Pentru scope și livrabile, vezi serviciul Revit MEP sau trimite fișierele pentru evaluare.",
        ],
        list: [
          "RVT-ul, versiunea Revit și modelul de referință folosit.",
          "Lista categoriilor, tipurilor de sistem și vederilor incluse.",
          "Legenda grafică și regulile de culoare/linie aprobate.",
          "PDF-ul de referință și criteriul de acceptare pentru planșa pilot.",
          "Numele responsabilului care confirmă regulile și emiterea finală.",
        ],
        links: [
          { label: "Modelare și documentație Revit MEP", href: "/revit-mep" },
          { label: "Trimite datele proiectului pentru evaluare", href: "/contact" },
          {
            label: "Tubulatura HVAC sub grindă: verificarea cu izolație",
            href: "/blog/revit-tubulatura-hvac-grinda-izolatie",
          },
        ],
      },
    ],
  },
  {
    slug: "revit-mep-model-planse-pdf-dwg-livrabile",
    title: "Model Revit MEP, planșe sau PDF/DWG? Definește livrabilele înainte de ofertă",
    metaTitle: "Model Revit MEP sau planșe? Definește livrabilele",
    description:
      "Delimitează un pachet Revit MEP: model RVT, planșe, PDF și DWG. Vezi ce să precizezi despre foi, setări de export, standarde și revizii.",
    date: "2026-11-09",
    readingTime: 7,
    tags: ["Revit MEP", "Livrabile BIM", "Documentație tehnică", "PDF", "DWG"],
    sections: [
      {
        paragraphs: [
          "Când soliciți ajutor pentru modelare Revit MEP, expresia „model final” poate însemna lucruri diferite: un fișier RVT pentru coordonare, planșe organizate în Revit sau fișiere PDF și DWG pentru transmitere. Dacă aceste rezultate nu sunt separate în cerere, oferta poate acoperi alt pachet decât cel necesar echipei tale.",
          "Definește mai întâi ce trebuie să poată face următorul utilizator cu fișierele. Apoi precizează disciplinele, planșele și formatele. Această delimitare reduce clarificările de la final și face revizuirea mai concretă.",
        ],
        links: [
          {
            label: "Serviciul NOD BIM de modelare Revit MEP",
            href: "https://nodbim.com/revit-mep",
          },
        ],
      },
      {
        heading: "Trei rezultate care nu sunt interschimbabile",
        table: {
          head: ["Pachet", "Potrivit când", "Precizează în cerere"],
          rows: [
            [
              "Model RVT",
              "Echipa continuă lucrul sau coordonează instalațiile în Revit.",
              "Versiunea și modelul de pornire, disciplinele, zonele și elementele incluse.",
            ],
            [
              "Model și planșe",
              "Ai nevoie de vederi și foi organizate în proiectul Revit.",
              "Lista foilor, vederile, scările, indicatorul, legendele și tabelele necesare.",
            ],
            [
              "Export PDF/DWG",
              "Destinatarul trebuie să revizuiască ori să folosească planșele în alte aplicații.",
              "Foile sau vederile de exportat, numele fișierelor, setările și standardul DWG.",
            ],
          ],
        },
        paragraphs: [
          "Un pachet poate include toate trei, dar nu presupune că exportul PDF sau DWG este automat inclus doar pentru că primești un model RVT. Notează explicit formatele și scopul lor. Dacă echipa va continua modelarea, fișierul RVT editabil poate fi important; dacă are nevoie doar de documente pentru o etapă de revizuire, lista de planșe și PDF-ul pot fi criteriul principal.",
        ],
      },
      {
        heading: "Planșa este un livrabil, nu doar o pagină exportată",
        paragraphs: [
          "În Revit, o foaie poate conține mai multe vederi, iar vederea este plasată ca viewport. Autodesk precizează că o vedere poate fi plasată pe o singură foaie; pentru a o folosi pe mai multe foi, se creează vederi duplicate. Legendele și tabelele pot apărea pe mai multe foi.",
          "De aceea, un număr de planșe nu descrie întotdeauna volumul. O cerere clară identifică numerele și titlurile planșelor, disciplinele, nivelurile sau zonele, scările și tipurile de vederi. Precizează și dacă sunt necesare secțiuni, detalii, legende ori tabele.",
        ],
        links: [
          {
            label: "Autodesk Revit Help: Add Views to a Sheet",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-D3E7FDC3-57AB-4497-AB87-D195476254C2.htm",
          },
        ],
      },
      {
        heading: "Stabilește separat cum livrezi PDF-ul",
        paragraphs: [
          "Exportul PDF din Revit poate include una sau mai multe vederi ori planșe. Poți selecta un set salvat, configura denumirea fișierelor și reuni selecțiile într-un singur PDF. În cererea de ofertă, scrie dacă vrei câte un PDF pe planșă sau un singur document cu întregul set și convenția de numire dorită.",
          "Dacă ai deja o regulă internă de publicare, oferă un exemplu de nume de fișier și indică planșele care intră în set. Un export verificabil începe cu lista exactă de planșe, nu cu formularea generală „PDF final”.",
        ],
        links: [
          {
            label: "Autodesk Revit Help: Export a PDF File",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-773AD069-024B-425E-8B9A-05D5246BDD16.htm",
          },
        ],
      },
      {
        heading: "Pentru DWG, conveniți setarea și compatibilitatea",
        paragraphs: [
          "Exportul DWG/DXF din Revit permite selectarea unei singure vederi sau planșe ori a unui set de vederi și planșe. Înainte de lucru, precizează versiunea AutoCAD dorită și dacă biroul folosește o configurare de export proprie.",
          "Setările pot controla maparea straturilor, tipurile de linie, modele de umplere, fonturi, culori, unități și coordonate. Dacă DWG-ul va intra într-un flux existent, trimite fișierul de configurare sau un exemplu acceptat de echipă. Cere și să se precizeze dacă linkurile Revit/DWG trebuie exportate ca referințe externe ori integrate în rezultatul desenului.",
        ],
        links: [
          {
            label: "Autodesk Revit Help: Export to DWG or DXF",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-42C75024-4D71-4831-8910-2747168624A3.htm",
          },
        ],
      },
      {
        heading: "Checklist pentru o cerere de ofertă",
        list: [
          "Scopul pachetului: coordonare în RVT, set de planșe sau transmitere PDF/DWG.",
          "Disciplina și limita lucrării: HVAC, termice sau electrice; niveluri, zone și sisteme incluse.",
          "Fișierele de pornire și tema tehnică aprobată pe care se bazează modelarea.",
          "Lista planșelor și vederilor, cu numere, titluri și scări, dacă sunt deja stabilite.",
          "Template-ul, indicatorul, familiile și convențiile biroului care trebuie păstrate.",
          "Formatele de predare, versiunea DWG, setarea de export și regula de numire.",
          "Rundele de observații incluse și persoana care confirmă soluția tehnică.",
        ],
        paragraphs: [
          "O metodă practică este să validezi întâi o planșă reprezentativă: verifici organizarea, adnotările, exportul și convenția de numire, apoi confirmi că aceeași regulă se aplică restului setului. Notează de la început ce înseamnă acceptarea: fișierele așteptate, setul de planșe, formatele și observațiile care trebuie rezolvate.",
        ],
      },
      {
        heading: "Delimitează documentarea de proiectare",
        paragraphs: [
          "Modelarea și planșele pot fi produse pe baza temei și a informațiilor tehnice furnizate. Calculele, alegerea soluției, verificarea inginerească și semnătura de specialitate trebuie să rămână la proiectantul autorizat. Dacă proiectul are informații incomplete sau conflicte între fișiere, marchează-le ca întrebări de clarificat înainte de emitere, nu ca decizii implicite ale desenatorului.",
        ],
        links: [
          {
            label: "Vezi serviciile și livrabilele Revit MEP NOD BIM",
            href: "https://nodbim.com/revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "instalatii-existente-revit-mep-date-limite",
    title: "Instalații existente în Revit: date pentru modelare",
    metaTitle: "Releveu instalații în Revit: date și limite",
    description:
      "Ai măsurători, fotografii și schițe ale instalațiilor existente? Vezi ce trimiți pentru modelare Revit MEP și cum se documentează zonele neconfirmate.",
    date: "2026-10-11",
    readingTime: 5,
    tags: ["Revit MEP", "Instalații existente", "Releveu", "Documentație"],
    sections: [
      {
        paragraphs: [
          "Ai nevoie de un model Revit al instalațiilor existente și ai măsurători, fotografii sau schițe din clădire. Înainte de externalizarea modelării, trebuie stabilit ce informații descriu situația observată și unde documentația rămâne incompletă.",
          "Pentru HVAC, instalații termice și electrice, un model util trebuie să păstreze această diferență. Un traseu desenat continuu poate părea confirmat chiar dacă o parte este ascunsă. Cererea de modelare trebuie să precizeze cum se reprezintă și se documentează astfel de zone.",
        ],
      },
      {
        heading: "Leagă măsurătorile de repere identificabile",
        paragraphs: [
          "Trimite planul de bază cu nivelurile și încăperile identificate. Pentru fiecare zonă, indică reperele folosite la măsurare, unitățile și cotele relevante: poziții față de pereți sau axe, înălțimi și dimensiuni ale elementelor observate.",
          "O listă de dimensiuni fără localizare lasă întrebări deschise. Numerotează schițele și folosește aceleași coduri în fotografii și pe plan. Indică data observațiilor și cine poate clarifica neconcordanțele. Nu cere modelatorului să aleagă între două cote contradictorii fără confirmarea sursei.",
        ],
      },
      {
        heading: "Fotografiile trebuie însoțite de informațiile măsurate",
        paragraphs: [
          "Include imagini de ansamblu și detalii ale echipamentelor, racordurilor și schimbărilor de direcție vizibile. Marchează poziția și orientarea fotografiei pe plan, ca persoana care modelează să poată identifica zona.",
          "Însoțește imaginile de dimensiunile cunoscute și de informațiile lizibile de pe etichete. Separă datele citite de cele presupuse. Dacă documentele vechi și fotografiile recente diferă, arată discrepanța și precizează ce sursă a fost confirmată pentru lucru.",
        ],
      },
      {
        heading: "Stabilește cum se tratează traseele ascunse",
        paragraphs: [
          "Precizează ce zone nu au fost accesibile și ce se cunoaște despre legăturile dintre elementele vizibile. O continuitate dedusă trebuie documentată ca atare. Nu transforma o presupunere într-un traseu prezentat drept măsurat.",
          "Poți conveni o clasificare simplă pentru preluarea datelor. Tabelul de mai jos este o propunere de organizare, adaptabilă procesului clientului.",
        ],
        table: {
          head: ["Stare propusă", "Ce se documentează", "Ce rămâne de clarificat"],
          rows: [
            [
              "Măsurat și localizat",
              "Dimensiunea, reperul și sursa măsurătorii.",
              "Eventualele contradicții între surse.",
            ],
            [
              "Vizibil, cu date incomplete",
              "Elementul și fotografia în care apare.",
              "Dimensiunile sau poziția care lipsesc.",
            ],
            [
              "Ascuns sau neconfirmat",
              "Zona afectată și informațiile disponibile.",
              "Continuitatea, configurația ori datele care nu au fost observate.",
            ],
          ],
        },
      },
      {
        heading: "Păstrează sursa și starea documentării",
        paragraphs: [
          "Informația poate fi păstrată într-un registru asociat modelului sau în parametrii agreați ai proiectului. Autodesk documentează folosirea parametrilor de proiect pentru liste, sortare și filtrare, cu aplicare la categoriile selectate și stocare pe tip ori pe instanță.",
          "Dacă urmărești observații diferite pentru fiecare element, discută cu modelatorul cum se păstrează acele valori individuale. Folosește câmpurile existente în template când sunt potrivite. Nu presupune că un parametru numit «confirmat» reprezintă o verificare efectuată: valoarea trebuie legată de o sursă și de cine a confirmat-o.",
        ],
        links: [
          {
            label: "Autodesk: parametrii de proiect și utilizarea lor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Model/files/GUID-28CBBEC2-6262-42D3-AE41-B36166E8318F.htm",
          },
        ],
      },
      {
        heading: "Separă situația existentă de intervențiile propuse",
        paragraphs: [
          "Dacă modelul include și o intervenție viitoare, stabilește fazele și documentele care trebuie să arate situația existentă, elementele eliminate sau propunerile. În Revit, elementele folosesc proprietățile Phase Created și Phase Demolished, iar vederile au Phase și Phase Filter.",
          "Statutul Existing este relativ la faza vederii: elementul a fost creat într-o fază anterioară. Filtrele de fază controlează afișarea elementelor după statutul lor. Aceste setări organizează reprezentarea; ele nu confirmă că poziția, dimensiunea sau existența unui element au fost verificate în clădire.",
        ],
        links: [
          {
            label: "Autodesk: proprietăți și statut de fază",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-602AB1FE-6C10-4A80-BD74-76ED77D4B601.htm",
          },
          {
            label: "Autodesk: filtrele de fază și afișarea elementelor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-DB104358-4D5A-494E-ACAE-BB8B4E72E572.htm",
          },
        ],
      },
      {
        heading: "Checklist înainte de cererea de modelare",
        list: [
          "Planul de bază, nivelurile, încăperile și unitățile sunt identificate.",
          "Măsurătorile indică reperele și zonele cărora le aparțin.",
          "Fotografiile și schițele pot fi asociate cu pozițiile de pe plan.",
          "Echipamentele și datele citite de pe etichete sunt identificate.",
          "Zonele inaccesibile, contradicțiile și ipotezele sunt semnalate.",
          "Este stabilit cine clarifică și confirmă informațiile.",
          "Scopul, nivelul de reprezentare și livrabilele sunt precizate.",
        ],
      },
      {
        heading: "Ce verifici în documentația primită",
        paragraphs: [
          "Compară câteva repere și dimensiuni cunoscute cu modelul și planșele rezultate. Cere ca zonele neconfirmate să poată fi identificate și ca lista întrebărilor deschise să fie livrată împreună cu documentația.",
          "Acceptarea trebuie raportată la sursele și limitele convenite. Aspectul complet al modelului nu este o măsurare suplimentară. Dacă apar observații noi din clădire, acestea trebuie transmise înainte de actualizarea reprezentării.",
        ],
      },
      {
        heading: "Întrebări frecvente",
        paragraphs: [
          "Se poate porni numai de la fotografii? Pot fi evaluate ca sursă, dar trebuie clarificate localizarea, dimensiunile și informațiile care lipsesc înainte de stabilirea lucrării.",
          "Modelarea include măsurători la fața locului? Serviciul descris aici pornește de la măsurătorile, fotografiile și schițele furnizate de client.",
          "Când poate fi predat ca as-built? Stabilește ce situație și ce nivel de confirmare trebuie să documenteze predarea. Zonele neobservate și ipotezele trebuie consemnate, chiar dacă fișierul este numit as-built.",
        ],
      },
      {
        heading: "Ai date despre instalațiile existente?",
        paragraphs: [
          "NOD BIM documentează instalații HVAC, termice și electrice în AutoCAD sau Revit pe baza măsurătorilor, fotografiilor și schițelor tale. Trimite sursele și rezultatul dorit pentru evaluarea scopului și a livrării RVT, DWG sau PDF. Soluțiile tehnice, calculele și semnătura de specialitate rămân la proiectanții responsabili.",
        ],
        links: [
          {
            label: "Modelare Revit MEP și documentarea instalațiilor existente",
            href: "/revit-mep",
          },
          {
            label: "Desenare și documentație AutoCAD",
            href: "/autocad-dwg",
          },
        ],
      },
    ],
  },
  {
    slug: "pdf-in-dwg-vectorial-scanare-scara-oferta",
    title: "Cum transformi un PDF în DWG: ce se convertește și ce se redesenează",
    metaTitle: "Cum transformi un PDF în DWG și când nu merge",
    description:
      "Ce importă AutoCAD dintr-un PDF vectorial, de ce o scanare trebuie redesenată și cum verifici scara în DWG. Ghid practic, înainte să ceri o ofertă.",
    date: "2026-10-03",
    readingTime: 4,
    tags: ["AutoCAD", "PDF în DWG", "Redesenare", "Pregătire fișiere"],
    sections: [
      {
        paragraphs: [
          "Ai un plan vechi în PDF și ai nevoie să modifici compartimentarea, să aplici observații sau să predai un DWG editabil. Prima întrebare este ce informație există în PDF. Două documente care arată asemănător pe ecran pot necesita lucrări diferite: import și curățare pentru geometrie vectorială, respectiv redesenare pentru o scanare.",
          "Înainte să ceri o ofertă, merită să clarifici sursa, dimensiunile de referință și rezultatul dorit. Astfel, estimarea se bazează pe documentația reală și pe modificările necesare.",
        ],
      },
      {
        heading: "PDF vectorial sau scanare: de ce contează",
        paragraphs: [
          "Un PDF vectorial poate conține trasee geometrice și text pe care AutoCAD le importă ca obiecte. O scanare conține o imagine formată din pixeli; funcția obișnuită PDFIMPORT poate atașa imaginea, dar nu o transformă automat în linii CAD editabile. Pentru serviciul de redesenare, imaginea devine o referință.",
          "Mărirea documentului poate oferi indicii: contururile pixelate sugerează o imagine. Verificarea vizuală nu este însă suficientă, iar aceeași pagină poate combina imagine, geometrie și text. Nu trebuie să identifici singur formatul înainte să ceri o evaluare; trimite PDF-ul original, fără capturi de ecran sau fotografii suplimentare.",
        ],
      },
      {
        heading: "De ce importul nu înseamnă recuperarea DWG-ului original",
        paragraphs: [
          "Autodesk explică faptul că exportul în PDF pierde informație și precizie. La import, cote, tabele sau hașuri pot deveni mai multe obiecte separate. Un număr vizibil pe plan nu garantează existența unei cote asociate geometriei.",
          "De aceea, solicită un rezultat descris clar: geometrie care poate fi modificată, layere organizate și texte verificate. Dacă ai și DWG-ul sursă, trimite-l. El poate evita reconstruirea unor informații pierdute în PDF. Un fișier care se deschide în AutoCAD trebuie evaluat și după felul în care poate fi folosit.",
        ],
      },
      {
        heading: "Scara se verifică după dimensiuni cunoscute",
        paragraphs: [
          "Mențiunea «1:100» de pe planșă descrie scara prevăzută pentru tipărire; nu dovedește dimensiunea geometriei importate. Documentul poate fi redimensionat la export sau la imprimare. Setarea unităților și compararea cu o cotă cunoscută sunt verificări separate.",
          "În AutoCAD, redimensionarea se poate face cu SCALE și opțiunea Reference, folosind o distanță existentă și lungimea corectă. Verifică apoi o altă cotă, într-o altă zonă a planului. Pentru o scanare, această a doua verificare este utilă pentru a observa diferențe care nu se rezolvă printr-o singură scalare.",
          "Ca exemplu ipotetic, dacă o distanță notată de 5 metri măsoară 4.800 de unități într-un DWG lucrat în milimetri, există o neconcordanță de clarificat. Nu modifica doar textul cotei. Geometria și dimensiunea de referință trebuie reconciliate înainte de continuarea desenului.",
        ],
      },
      {
        heading: "Ce trimiți pentru o ofertă de conversie sau redesenare",
        paragraphs: [
          "O cerere completă permite separarea importului, curățării și redesenării. Pentru evaluare, pregătește următoarele:",
        ],
        list: [
          "PDF-ul original, cu toate paginile relevante, și orice DWG disponibil. Precizează ce planșe intră în lucrare și care sunt doar referințe.",
          "Cotele lizibile și cel puțin o dimensiune de referință verificată. Dacă dimensiunile lipsesc sau se contrazic, menționează problema.",
          "Lista modificărilor: redesenare fidelă, corecturi punctuale, completări sau aplicarea observațiilor. Marchează clar observațiile pe o copie a planului.",
          "Livrabilul cerut: DWG editabil, PDF pentru tipărire, versiunea DWG necesară și eventuale reguli pentru layere, texte sau indicator.",
          "Termenul dorit și modul în care vrei să verifici rezultatul. Numărul de planșe și reviziile trebuie precizate în ofertă.",
          "Scopul utilizării: bază de lucru, documentație de coordonare ori actualizarea unui desen existent. Semnalează zonele neclare care necesită confirmare.",
        ],
      },
      {
        heading: "Ce verifici la predarea DWG-ului",
        paragraphs: [
          "Deschide fișierul și verifică dacă elementele necesare sunt editabile, dacă unitățile sunt cele convenite și dacă dimensiunile de referință corespund. Controlează și textele, layerele, lizibilitatea PDF-ului final și prezența eventualelor imagini externe.",
          "În fluxul obișnuit AutoCAD, geometria se desenează la dimensiunea reală în Model Space; scara vederilor pentru tipărire se stabilește în layout. Un DWG util trebuie să permită continuarea lucrului și reproducerea previzibilă a planșei.",
          "Redesenarea reproduce informația furnizată. Ea nu confirmă că planul descrie situația actuală din teren și nu înlocuiește calculele, verificarea sau semnătura proiectantului de specialitate.",
        ],
      },
      {
        heading: "Ai un PDF și ai nevoie de un DWG editabil?",
        paragraphs: [
          "Serviciile AutoCAD NOD BIM includ redesenare din PDF sau scanări, corectarea planșelor, organizarea layerelor și pregătirea PDF-ului pentru tipărire. Trimite documentația și descrierea rezultatului dorit pentru evaluare. Costul se stabilește după verificarea fișierelor, înainte de începerea lucrării.",
        ],
        links: [
          {
            label: "Servicii AutoCAD: redesenare PDF în DWG",
            href: "/autocad-dwg",
          },
          { label: "Redesenare PDF în DWG: serviciul", href: "/pdf-in-dwg" },
        ],
      },
      {
        heading: "Surse tehnice",
        links: [
          {
            label: "Autodesk: limitele importului PDF în AutoCAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-1202CC8A-364F-4E93-8E86-6F476CD83C72.htm",
          },
          {
            label: "Autodesk: opțiuni de import, scară și layere",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-F94D7059-5B4A-4396-97FE-765B1D037D56.htm",
          },
          {
            label: "Autodesk: calibrarea unei imagini sau a unui PDF după o cotă cunoscută",
            href: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/How-to-properly-scale-an-image-after-inserting-into-AutoCAD.html",
          },
          {
            label: "Autodesk: Model Space și Paper Space",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-MAC-Core/files/GUID-990538B6-DDA1-4190-BCC0-BB5BA94C9879.htm",
          },
        ],
      },
    ],
  },
  {
    slug: "cat-costa-o-plansa-de-instalatii",
    title: "Cât costă cu adevărat o planșă de instalații? Anatomia unui preț",
    metaTitle: "Cât costă cu adevărat o planșă de instalații",
    description: `Ce include o planșă de instalații și cum se stabilește oferta. La NOD BIM, o planșă completă pornește ${estimateLabel("instalatii", 1)}.`,
    date: "2026-08-21",
    updatedAt: "2026-11-23",
    image: {
      src: "/resurse/nodbim-hvac-sample-preview.webp",
      socialSrc: "/resurse/nodbim-hvac-sample-preview.png",
      alt: "Mostră demonstrativă NOD BIM cu plan HVAC, tabel de echipamente și legendă",
      caption:
        "Mostră PDF sintetică pentru prezentarea livrabilelor. Nu este proiect de client și nu se folosește la execuție.",
      width: 960,
      height: 679,
    },
    readingTime: 8,
    tags: ["Prețuri", "Revit MEP", "Proces"],
    sections: [
      {
        paragraphs: [
          "Un tarif de pornire oferă un reper, dar nu definește singur livrabilul. Oferta trebuie să precizeze disciplinele, conținutul planșelor, formatele și reviziile incluse. Ghidul folosește tariful public NOD BIM și explică ce informații influențează scope-ul, fără să pretindă că există un cost universal.",
        ],
      },
      {
        heading: "Ce se întâmplă cu fișierele tale, în ordine",
        paragraphs: [
          "O planșă „gata de predare” nu înseamnă doar desen. În spatele ei stau, în medie, aceste etape — proporțiile variază de la proiect la proiect, dar ordinea este aproape mereu aceeași:",
        ],
        list: [
          "Preluare și verificare fișiere (DWG/PDF/RVT): se verifică scara, unitățile, layerele, ce lipsește și ce trebuie refăcut de la zero.",
          "Pregătirea bazei de lucru: curățarea fișierelor primite, organizarea layere-lor, template-ul cu indicator, stiluri de linii, legende.",
          "Modelarea / desenarea propriu-zisă a instalațiilor: trasee, echipamente, adnotări, cote.",
          "Verificarea documentației față de scope-ul și instrucțiunile primite; soluția și calculele sunt confirmate de proiectantul responsabil.",
          "Predare: export în formatele cerute, verificarea printului, organizarea livrabilelor.",
        ],
      },
      {
        heading: "Factorii care schimbă prețul (mai mult decât crezi)",
        table: {
          head: ["Factor", "Impact real asupra prețului"],
          rows: [
            [
              "Starea fișierelor primite",
              "Un PDF scanat poate necesita trasare manuală. Un PDF vectorial poate păstra geometrie reutilizabilă, dar scara și conținutul se verifică înainte de folosire.",
            ],
            [
              "Numărul de discipline",
              "Mai multe discipline adaugă scope și verificări distincte; efortul depinde de conținutul planșelor și coordonarea cerută.",
            ],
            [
              "Nivelul de detaliu (LOD)",
              "Compară livrabilele cerute: schemă, model, vederi, planșe și tabele pot necesita pași diferiți de producție.",
            ],
            [
              "Numărul de planșe identice",
              "Repetiția poate reduce timpul de pregătire; prețul fiecărei planșe și scopul pachetului se confirmă în ofertă",
            ],
            [
              "Termenul",
              "Termenul și disponibilitatea se confirmă în ofertă; un termen scurt se discută înainte de acceptarea scope-ului.",
            ],
            [
              "Reviziile",
              "Numărul de runde incluse se stabilește în ofertă; schimbările majore de temă se evaluează separat",
            ],
          ],
        },
      },
      {
        heading: "De ce diferențe mari între oferte pentru aceeași lucrare",
        paragraphs: [
          "Ofertele pot diferi prin scope, formate, verificări de producție și revizii incluse. Cere ca oferta să precizeze aceste elemente și cine aprobă conținutul tehnic înainte de emitere.",
          "Regula mea simplă: dacă o ofertă nu îți spune ce primești (formate, număr de planșe, revizii incluse, termen), cere-i să o facă. Un preț fără scopul lucrării nu înseamnă nimic.",
        ],
        note: `La NOD BIM, o planșă completă de instalații pornește ${estimateLabel("instalatii", 1)}. Corecturile pe o planșă existentă sunt un serviciu separat. Volumul modelului și reviziile incluse se confirmă în ofertă.`,
      },
      {
        heading: "Concluzia practică",
        paragraphs: [
          "Prețul final se stabilește după verificarea fișierelor, disciplinelor, planșelor și standardului de predare. Trimite un brief și cere ca scope-ul, termenul și formatele să apară în ofertă.",
        ],
        links: [
          { label: "Modelare Revit MEP și planșe de instalații", href: "/revit-mep" },
          { label: "Descarcă mostra HVAC PDF", href: "/resurse/nodbim-hvac-plant-room-sample.pdf" },
          {
            label: "Vezi checklistul de predare a planșelor",
            href: "/resurse/revit-mep-sheet-issue-checklist-ro.csv",
          },
        ],
      },
    ],
  },
  {
    slug: "cum-verifici-un-model-revit-primit",
    title: "Cum verifici un model Revit primit de la altcineva — checklist de preluare",
    metaTitle: "Cum verifici un model Revit primit: checklist",
    description:
      "Checklist de preluare pentru un fișier RVT primit de la altcineva: ce verifici înainte de a promite termene și semnele unui model prost construit.",
    date: "2026-08-21",
    updatedAt: "2026-11-23",
    image: {
      src: "/resurse/revit-mep-handover-checklist-ro.png",
      alt: "Checklist vizual în patru pași pentru verificarea unui model Revit MEP la preluare",
      fullSizeLabel: "Deschide checklistul la dimensiune completă",
      caption:
        "Ghid vizual de verificare. Nu reprezintă rezultatele unei verificări de proiect real.",
      width: 1200,
      height: 760,
    },
    readingTime: 9,
    tags: ["Revit MEP", "Control calitate", "Preluare proiect"],
    sections: [
      {
        paragraphs: [
          "La preluarea unui model Revit, verifică dacă fișierul, referințele, convențiile și livrabilele cerute sunt disponibile înainte de a stabili continuarea. Aspectul unei vederi 3D nu confirmă singur că modelul respectă standardul proiectului. Notează ce este prezent, ce lipsește și ce trebuie clarificat.",
        ],
      },
      {
        heading: "Pasul 1 — Integritatea fișierului",
        list: [
          "Deschide o copie în versiunea Revit agreată și notează avertismentele, incompatibilitățile sau referințele care lipsesc.",
          "Verifică modelele legate, căile de acces, nivelurile, coordonatele și orientarea față de referințele agreate.",
          "Nu folosi dimensiunea fișierului ca prag de calitate. Înregistrează numai dacă mărimea ori timpul de deschidere afectează concret fluxul de lucru.",
          "Dacă protocolul proiectului cere Audit, rulează-l pe copia de verificare și consemnează ce a raportat, fără să suprascrii originalul.",
        ],
      },
      {
        heading: "Pasul 2 — Structura modelului",
        list: [
          "Verifică structura Browser-ului de proiect, vederile, planșele și reviziile necesare pentru următoarea emitere.",
          "Compară familiile, parametrii partajați și tabelele cu ce cere scope-ul și template-ul biroului.",
          "Notează fazele și convențiile care afectează vederile sau tabelele incluse în livrare.",
          "Înregistrează diferențele față de standardul primit; nu le trata ca defecte până când responsabilul proiectului nu confirmă cerința.",
        ],
      },
      {
        heading: "Pasul 3 — Calitatea modelării MEP",
        list: [
          "Verifică asignarea elementelor la sistemele cerute și notează elementele neconectate sau cu informații lipsă.",
          "Compară cote, pante, echipamente, etichete și tabele cu soluția aprobată și scope-ul convenit.",
          "Consultă coordonarea și problemele deschise consemnate de echipă; nu lua decizii de proiectare prin presupunere.",
          "Deschide PDF-ul de referință și verifică dacă planșele, legendele și notele corespund versiunii modelului primite.",
        ],
      },
      {
        heading: "Pasul 4 — Ce spui clientului înainte de a începe",
        paragraphs: [
          "Consemnează fiecare constatare cu referința la vedere, planșă sau element și separă problemele observate de deciziile de proiectare rămase deschise. Propune continuarea numai după ce echipa confirmă responsabilul, livrabilele, termenul și reviziile; orice scope suplimentar se cotează separat.",
          "Pentru o estimare inițială, trimite versiunea Revit, scopul următoarei livrări, lista referințelor disponibile și planșele cerute. Revizuirea de producție nu certifică proiectarea, calculele sau conformitatea.",
        ],
      },
      {
        heading: "Checklist de predare",
        paragraphs: [
          "Checklistul de planșe NOD BIM poate fi folosit pentru a consemna statusul, responsabilul și termenul fiecărui punct. Este un instrument de organizare a verificării, nu o certificare a soluției tehnice.",
        ],
        links: [
          {
            label: "Descarcă checklistul de verificare a planșelor (CSV)",
            href: "/resurse/revit-mep-sheet-issue-checklist-ro.csv",
          },
          { label: "Vezi serviciul de modelare Revit MEP", href: "/revit-mep" },
          {
            label: "Pregătește fișierele pentru ofertare",
            href: "/blog/ce-fisiere-trimiti-pentru-modelare-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "ce-fisiere-trimiti-pentru-modelare-mep",
    title: "Ce fișiere să trimiți pentru modelare MEP — ghid pentru arhitecți și beneficiari",
    metaTitle: "Ce fișiere trimiți pentru modelare MEP: ghid",
    description:
      "Ce se poate face din fiecare format (DWG, PDF, RVT, schițe), ce lipsește cel mai des și cum trimiți tema ca estimarea să fie corectă din prima.",
    date: "2026-08-21",
    updatedAt: "2026-11-30",
    image: {
      src: "/resurse/nodbim-hvac-sample-preview.webp",
      socialSrc: "/resurse/nodbim-hvac-sample-preview.png",
      alt: "Previzualizare a unui PDF vectorial demonstrativ cu plan HVAC, tabel de echipamente și legendă",
      caption:
        "Exemplu sintetic de PDF pentru revizuirea conținutului și a formatului. Nu este proiect de client și nu se folosește la execuție.",
      width: 960,
      height: 679,
    },
    readingTime: 7,
    tags: ["Proces", "Ghid", "Fișiere"],
    sections: [
      {
        paragraphs: [
          "Pentru o ofertă utilă, descrie lucrarea și trimite fișierele pe care le ai. Dacă lipsesc date, diferențiem ce poate fi estimat acum de întrebările care trebuie clarificate înainte de începere.",
        ],
      },
      {
        heading: "Ce se poate face din fiecare format",
        table: {
          head: ["Format", "Ce primești", "Ce nu primești"],
          rows: [
            [
              "RVT (Revit)",
              "Model complet editabil: cel mai bun punct de plecare",
              "Necesită versiune compatibilă; predarea se stabilește contractual",
            ],
            [
              "DWG (AutoCAD)",
              "Planuri vectoriale, la scară, cu layere",
              "Fără model 3D; calitatea depinde de organizarea layere-lor",
            ],
            [
              "PDF",
              "PDF-ul vectorial poate păstra linii; o scanare este imagine raster",
              "Verifică scara, unitățile și dacă vectorii pot fi reutilizați; uneori este necesară trasarea",
            ],
            [
              "Schițe / imagini",
              "Punct de pornire pentru concept",
              "Necesită interpretare și clarificări; risc mare de neînțelegeri",
            ],
          ],
        },
      },
      {
        heading: "Cele mai frecvente lipsuri (și de ce contează)",
        list: [
          "Arhitectura lipsește: fără planurile de arhitectură, instalațiile se modelează „în gol” — și se refac la prima suprapunere.",
          "Tema nu precizează disciplinele sau zonele: cereți confirmarea lor înainte de a fixa scope-ul și livrabilele.",
          "Fără informații despre echipamente: centrală, ventilație, tablouri — dacă nu există, se lucrează cu ipoteze care se plătesc la revizii.",
          "Fără termen și scop: planșe pentru autorizație vs. planșe pentru execuție sunt lucrări diferite.",
        ],
      },
      {
        heading: "Lista completă de trimitere",
        paragraphs: [
          "Ca regulă, o cerere completă conține: (1) planurile de arhitectură în DWG sau PDF, la scară, cu toate nivelurile; (2) tema proiectului — ce discipline, ce echipamente, ce norme; (3) fișierele existente în orice format, chiar și vechi — mai bine prea multe decât prea puține; (4) termenul dorit; (5) scopul livrabilelor (autorizație, execuție, predare către alt proiectant).",
          "Un brief scurt este suficient pentru a începe cererea. Formularul înregistrează tipurile de fișiere disponibile, dar nu încarcă atașamente. După discuția inițială, fișierele pot fi partajate prin canalul agreat. Dacă proiectul este confidențial, stabilește acordul înainte de transfer.",
        ],
      },
      {
        heading: "Exemplu de brief pentru o cameră tehnică HVAC",
        paragraphs: [
          "Intrare: plan DWG al camerei, o secțiune cu înălțimea liberă, trasee de introducere și extracție aprobate, fișa centralei de tratare a aerului și cotele racordurilor. Precizează nivelul și revizia planului care trebuie folosită.",
          "Livrare cerută: model RVT editabil, o vedere în plan și două secțiuni în PDF. Dacă trebuie să legi modelul într-un alt proiect, precizează punctul de referință și versiunea Revit. Pentru un export DWG, include convenția de layere a biroului.",
          "Clarificări înainte de ofertă: care trasee sunt aprobate, ce cote lipsesc și cine răspunde la întrebările de proiectare. Dacă acestea sunt încă deschise, notează-le în brief pentru a putea delimita ce se poate modela.",
        ],
      },
      {
        links: [
          {
            label: "Vezi fluxul de la plan 2D la model 3D Revit MEP",
            href: "/revit-mep#modelare-din-planuri",
          },
          {
            label: "Descarcă mostra PDF pentru camera tehnică HVAC",
            href: "/resurse/nodbim-hvac-plant-room-sample.pdf",
          },
          {
            label: "Descarcă checklistul de predare a planșelor",
            href: "/resurse/revit-mep-sheet-issue-checklist-ro.csv",
          },
          { label: "Cere ofertă pentru modelare Revit MEP", href: "/revit-mep#estimare" },
          {
            label: "Verifică un model Revit primit",
            href: "/blog/cum-verifici-un-model-revit-primit",
          },
        ],
      },
    ],
  },
  {
    slug: "clash-detection-ce-este",
    title: "Clash detection: ce se verifică de fapt într-un model și când devine o problemă",
    metaTitle: "Clash detection: ce se verifică într-un model MEP",
    description:
      "Clash detection (verificarea de coliziuni): ce tipuri de coliziuni există, ce se verifică într-un model MEP și cât costă prinsul lor târziu.",
    date: "2026-08-24",
    readingTime: 8,
    tags: ["Coordonare", "BIM", "Revit MEP"],
    sections: [
      {
        paragraphs: [
          "Clash detection înseamnă verificarea automată a intersectărilor dintre elementele modelului — nu doar între instalații, ci între instalații și structură sau arhitectură. O conductă de 200 mm care traversează un grinda... acelea nu se văd în plan 2D, dar se văd imediat în modelul coordonat.",
        ],
      },
      {
        heading: "Cele trei tipuri de coliziuni care contează",
        list: [
          "Hard clash: două obiecte care se intersectează fizic (conductă prin grindă). Este cel mai vizibil și cel mai frecvent prins.",
          "Soft clash: spațiu insuficient fără intersecție directă — curburi minim, spațiu de montaj, izolație, sarcini de mentenanță.",
          "Clearance: zonele de acces și serviciu — o vană care nu mai poate fi operată pentru că tabloul este în fața ei.",
        ],
        paragraphs: [
          "În coordonarea 2D, toate cele trei tipuri se verifică manual, vizual, desen cu desen. De aceea erorile apar exact în planurile aglomerate.",
        ],
      },
      {
        heading: "Cât costă o coliziune prinsă târziu",
        table: {
          head: ["Etapa în care se prinde", "Cost tipic de remediere", "Observații"],
          rows: [
            [
              "În model (înainte de predare)",
              "Nimic — se mutează traseul",
              "O singură modificare, toată documentația se actualizează",
            ],
            [
              "La execuție, înainte de montaj",
              "Săptămâni + materiale",
              "Reluări, neclarități, discuții între echipe",
            ],
            [
              "La montaj (pe șantier)",
              "Zile de oprire + reluare",
              "Cel mai scump scenariu, plus riscul de improvizații",
            ],
          ],
        },
      },
      {
        heading: "Ce se verifică într-un model MEP coordonat",
        list: [
          "Traseele de aer și conducte față de grinzi și goluri de montaj",
          "Spațiul de serviciu la vane, filtre și echipamente",
          "Gabaritele de întreținere (acces pentru schimbare de piese)",
          "Traverse și penetrații compartimentate",
          "Traseele electrice față de conducte de apă (regula de aur a coordonării)",
        ],
      },
      {
        heading: "Cum arată un raport de coordonare",
        paragraphs: [
          "Un raport serios nu e o listă de erori — e o hartă a priorităților: coliziunile critice (care blochează montajul), minore (cosmetice) și zonele de atenție. Fiecare cu poziție, schiță și remediere propusă.",
          "Dacă modelul tău vine de la altcineva, această verificare e primul lucru pe care îl fac înainte de orice termen promis — un model cu zeci de coliziuni moștenite costă mai mult de curățat decât de construit.",
        ],
      },
    ],
  },
  {
    slug: "documentatie-instalatii-dtac-pt",
    title: "Documentația de instalații pentru DTAC și PTh: conținut, roluri și predare",
    metaTitle: "Documentație instalații DTAC și PTh: roluri și predare",
    description:
      "DTAC sau PTh la instalații? Ghid despre conținut, coordonare și semnătura proiectantului. NOD BIM modelează pe baza soluției tehnice furnizate.",
    date: "2026-08-24",
    updatedAt: "2026-11-03",
    readingTime: 8,
    tags: ["DTAC", "Proiect tehnic", "Instalații"],
    sections: [
      {
        paragraphs: [
          "DTAC este documentația tehnică pentru autorizarea executării lucrărilor. Proiectul tehnic (PTh) dezvoltă soluția pentru etapa de execuție. La instalații, planșele, schemele și memoriile necesare depind de tema proiectului, soluția de specialitate, certificatul de urbanism și avizele aplicabile; o listă generică nu garantează un dosar complet.",
          "Legea nr. 50/1991 descrie conținutul-cadru al documentației pentru autorizare și responsabilitățile profesioniștilor care o elaborează și semnează. Mai jos găsești ce trebuie coordonat înainte de desenare și unde se termină serviciul de modelare sau redactare.",
        ],
        links: [
          {
            label: "Legea nr. 50/1991 — Portal Legislativ (art. 9 și anexa nr. 1)",
            href: "https://legislatie.just.ro/Public/DetaliiDocumentAfis/55794",
          },
        ],
      },
      {
        heading: "Ce se coordonează în documentația de instalații",
        paragraphs: [
          "Anexa nr. 1 la Legea nr. 50/1991 definește un conținut-cadru de piese scrise și desenate pentru documentația de autorizare. Pentru instalații, proiectantul stabilește piesele necesare în raport cu obiectivul, soluția tehnică și cerințele din certificatul de urbanism și avize.",
          "În funcție de proiect, setul coordonat poate cuprinde memorii de specialitate, planuri cu trasee și echipamente, scheme și detalii cerute de temă sau avize. Confirmă lista exactă cu proiectantul coordonator înainte să începi planșele; modelul Revit sau fișierul DWG nu stabilește singur ce trebuie depus.",
        ],
        list: [
          "Aceeași revizie a arhitecturii, aceleași niveluri și aceleași axe în toate disciplinele.",
          "Soluția tehnică și datele de intrare aprobate de proiectantul instalațiilor.",
          "Cerințele din certificatul de urbanism, avize și tema beneficiarului.",
          "Lista de piese, formatul, scara și regulile de cartuș cerute pentru predare.",
        ],
      },
      {
        heading: "DTAC și PTh au scopuri diferite",
        table: {
          head: ["", "DTAC", "PTh"],
          rows: [
            [
              "Scop",
              "Documentația pentru autorizarea lucrărilor",
              "Dezvoltarea soluției tehnice pentru execuție",
            ],
            [
              "Bază de lucru",
              "Certificat de urbanism, avize și soluția de specialitate",
              "Soluția aprobată și nivelul de detaliu cerut prin proiect",
            ],
            [
              "Ce se verifică",
              "Concordanța pieselor cu cerințele de autorizare",
              "Coordonarea informațiilor necesare executării lucrărilor",
            ],
            [
              "Responsabilitate",
              "Proiectanții de specialitate elaborează și semnează părțile care le revin",
              "Proiectanții de specialitate elaborează și semnează părțile care le revin",
            ],
          ],
        },
        note: "Tabelul arată diferența de scop, nu o listă universală de planșe. Conținutul exact se stabilește pentru fiecare proiect.",
      },
      {
        heading: "Greșeli care duc la revizii",
        paragraphs: [
          "Multe întârzieri apar când planșele sunt începute înainte ca informațiile de bază să fie stabilite. Verifică în special:",
        ],
        list: [
          "Arhitectura sau tema s-a schimbat, dar traseele și echipamentele au rămas pe o revizie veche.",
          "Planurile, schemele și listele folosesc denumiri ori date diferite pentru același echipament.",
          "Lipsesc scara, legenda, indicii de revizie sau formatul cerut pentru setul de predare.",
          "Un model de coordonare este prezentat ca proiect complet, deși nu a fost verificat și asumat de proiectantul responsabil.",
        ],
      },
      {
        heading: "Cine elaborează și semnează proiectul",
        paragraphs: [
          "Articolul 9 din Legea nr. 50/1991 prevede că documentațiile tehnice și proiectele tehnice sunt elaborate de colective tehnice de specialitate și însușite și semnate de personal tehnic cu pregătirea cerută pentru domeniul respectiv. Semnătura angajează răspunderea persoanelor prevăzute de lege.",
          "Prin urmare, o planșă DWG sau un model Revit nu devine documentație autorizată doar prin faptul că a fost desenat ori exportat. Confirmă cu proiectantul cine răspunde de soluție, calcule, verificări și semnare pentru fiecare disciplină.",
        ],
        links: [
          {
            label: "Legea nr. 50/1991 — art. 9, Portal Legislativ",
            href: "https://legislatie.just.ro/Public/DetaliiDocumentAfis/55794",
          },
        ],
      },
      {
        heading: "Ce poate livra NOD BIM",
        paragraphs: [
          "NOD BIM oferă modelare Revit MEP și pregătirea planșelor pe baza soluției și informațiilor tehnice furnizate de proiectant. Serviciul nu include proiect autorizat sau semnat, calcule de dimensionare ori verificare de specialitate. Responsabilitatea pentru soluție și documentația care se depune rămâne la proiectantul autorizat.",
          "Pentru o ofertă clară, trimite fișierul-sursă, revizia arhitecturală, tema și lista de livrabile. Poți vedea serviciile relevante pentru modelare MEP, instalații termice, electrice și HVAC.",
        ],
        links: [
          { label: "Modelare 3D instalații în Revit", href: "/revit-mep" },
          { label: "Planșe și modelare pentru instalații termice", href: "/instalatii-termice" },
          {
            label: "Planșe de instalații electrice în Revit și DWG",
            href: "/instalatii-electrice",
          },
          { label: "Modelare și coordonare HVAC", href: "/hvac" },
        ],
      },
      {
        heading: "Checklist înainte să înceapă desenarea",
        paragraphs: [
          "Înainte de predare, confirmă în scris scopul setului și persoana care validează rezultatul tehnic. Aceste clarificări reduc refacerea planșelor și separă suportul de modelare de proiectarea de specialitate.",
        ],
        list: [
          "Faza livrabilului: DTAC, PTh sau documentație de coordonare.",
          "Proiectul și revizia de arhitectură care vor fi folosite.",
          "Soluția, schemele, datele echipamentelor și notele primite de la proiectant.",
          "Lista de planșe, formatele cerute și convențiile de cartuș și revizie.",
          "Cine verifică, își însușește și semnează documentația fiecărei discipline.",
        ],
      },
    ],
  },
];

/**
 * Articolele trimise spre indexare (sitemap + index Google). Celelalte rămân
 * publice pentru cititori, cu `noindex, follow`, ca Google să evalueze site-ul
 * după ghidurile principale. Pentru a indexa din nou un articol, adaugă-i slug-ul.
 */
const indexedArticleSlugs: ReadonlySet<string> = new Set([
  "revit-tubulatura-hvac-grinda-izolatie",
  "culori-sisteme-hvac-filtre-revit-mep",
  "revit-mep-model-planse-pdf-dwg-livrabile",
  "instalatii-existente-revit-mep-date-limite",
  "pdf-in-dwg-vectorial-scanare-scara-oferta",
  "cat-costa-o-plansa-de-instalatii",
  "cum-verifici-un-model-revit-primit",
  "ce-fisiere-trimiti-pentru-modelare-mep",
  "clash-detection-ce-este",
  "documentatie-instalatii-dtac-pt",
]);

export function isArticleIndexed(slug: string): boolean {
  return indexedArticleSlugs.has(slug);
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

const broadRelatedTags = new Set([
  "revit mep",
  "autocad",
  "bim",
  "hvac",
  "dwg",
  "pdf",
  "documentație",
  "documentație tehnică",
]);
const articleTagFrequency = articles.reduce((counts, article) => {
  for (const tag of article.tags) {
    const normalizedTag = tag.toLowerCase();
    counts.set(normalizedTag, (counts.get(normalizedTag) ?? 0) + 1);
  }
  return counts;
}, new Map<string, number>());

export function getRelatedArticles(article: Article): Article[] {
  const topicTags = article.tags
    .map((tag) => tag.toLowerCase())
    .filter((tag) => !broadRelatedTags.has(tag) && (articleTagFrequency.get(tag) ?? 0) <= 3);
  const topicTagSet = new Set(topicTags);

  return articles
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => ({
      article: candidate,
      overlap: candidate.tags.filter((tag) => topicTagSet.has(tag.toLowerCase())).length,
    }))
    .filter(({ overlap }) => overlap > 0)
    .sort(
      (left, right) =>
        right.overlap - left.overlap ||
        (right.article.updatedAt ?? right.article.date).localeCompare(
          left.article.updatedAt ?? left.article.date,
        ),
    )
    .slice(0, 3)
    .map(({ article: relatedArticle }) => relatedArticle);
}
