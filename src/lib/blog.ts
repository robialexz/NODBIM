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
            label: "Verifică sistemele de tubulatură înainte de predare",
            href: "https://nodbim.com/blog/verificare-sisteme-tubulatura-revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "grosimi-linii-autocad-pdf-ctb-stb",
    title: "PDF-ul AutoCAD are linii prea groase sau toate la fel? Verifică CTB și STB",
    metaTitle: "Grosimi linii AutoCAD în PDF: verifică CTB și STB",
    description:
      "Vezi cum influențează tabelele CTB și STB, setările de plotare și previzualizarea grosimile liniilor din PDF-ul exportat din AutoCAD.",
    date: "2026-11-18",
    readingTime: 5,
    tags: ["AutoCAD", "PDF", "DWG", "CTB", "STB", "Plotare", "Grosimi linii"],
    sections: [
      {
        paragraphs: [
          "Un traseu de instalații, conturul clădirii și fundalul arhitectural pot ajunge în PDF cu o greutate vizuală neașteptată: liniile par aproape identice, unele se îngroașă sau detaliile fine devin greu de citit. Aspectul din ecranul AutoCAD nu confirmă singur cum va fi trasată planșa. Înainte să modifici obiectele, verifică layoutul și setările folosite la plotare.",
          "În AutoCAD, grosimea rezultată poate depinde de proprietățile obiectelor și straturilor, de tabelul de stiluri de plotare alocat layoutului și de opțiunile de ieșire. Fără DWG-ul folosit, tabelul CTB sau STB și PDF-ul de referință, o pagină exportată nu arată care dintre aceste setări a produs diferența.",
        ],
      },
      {
        heading: "CTB și STB stabilesc stiluri de plotare în moduri diferite",
        paragraphs: [
          "O tabelă CTB este dependentă de culoare: stilul de plotare, inclusiv grosimea configurată, este ales în funcție de culoarea obiectului. Obiectele de aceeași culoare folosesc aceeași intrare CTB. O tabelă STB folosește stiluri numite, care pot fi atribuite obiectelor sau straturilor; două obiecte de aceeași culoare pot avea stiluri de plotare diferite.",
          "De aceea, nu deduce tabelul corect doar din culorile vizibile într-un DWG. Cere autorului tabelul folosit și verifică ce CTB sau STB este alocat layoutului care trebuie predat. Un tabel cu același nume, dar conținut diferit, poate produce alt rezultat.",
        ],
        links: [
          {
            label: "Autodesk: cum funcționează tabelele CTB și STB",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-2FD01085-DDD8-49D2-A910-E63EA45A7FED.htm",
          },
        ],
      },
      {
        heading: "Verifică setările layoutului înainte de a schimba grosimile",
        paragraphs: [
          "În Page Setup sau în dialogul Plot, verifică numele tabelului atribuit layoutului și opțiunea Plot with Plot Styles. Autodesk precizează că, atunci când aceasta este activată, desenul se trasează cu stilurile de plotare și cu grosimile de linie; dacă este dezactivată, se folosesc proprietățile atribuite obiectelor, fără suprascrierile din stiluri.",
          "Controlează și Plot Object Lineweights dacă planșa se bazează pe grosimi atribuite direct obiectelor sau straturilor. Setarea Scale Lineweights modifică felul în care grosimile sunt raportate la scara de plotare; nu o activa sau dezactiva fără să știi convenția planșei. Aceste opțiuni sunt distincte de ceea ce vezi în Model Space.",
        ],
        links: [
          {
            label: "Autodesk: opțiunile care afectează obiectele plotate",
            href: "https://help.autodesk.com/cloudhelp/2027/ENG/AutoCAD-Core/files/GUID-5C44F977-EE00-44EE-A4E1-5A3AC10886A6.htm",
          },
          {
            label: "Autodesk: dialogul Plot, stiluri și grosimi de linie",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-264D3513-0D22-4461-82D6-14F391BC5CDE.htm",
          },
        ],
      },
      {
        heading: "Folosește previzualizarea ca verificare, nu ca ghicire",
        paragraphs: [
          "Alege layoutul și formatul de hârtie convenite, verifică tabela lui de plotare și deschide Preview. Compară fundalul, traseul principal, traseele secundare, simbolurile și textele cu un PDF de referință acceptat. Apoi exportă un singur PDF de probă și verifică pagina la formatul original; o mărire pe ecran poate ascunde diferențe de grosime sau lizibilitate.",
          "Dacă rezultatul nu corespunde, notează ce element diferă și în ce layout. Schimbă o singură setare confirmată odată și repetă proba. Nu edita în masă proprietățile layerelor sau CTB-ul înainte să confirmi dacă regula vine din standardul biroului, din fișierul primit ori din configurația locală de plotare.",
        ],
        links: [
          {
            label: "Autodesk: Preview și setările dialogului Plot",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-264D3513-0D22-4461-82D6-14F391BC5CDE.htm",
          },
        ],
      },
      {
        heading: "Ce fișiere și cerințe să trimiți pentru reproducerea planșei",
        paragraphs: [
          "Pentru o corectură sau pregătirea unui PDF din DWG, transmite intrările care determină rezultatul, nu numai o captură de ecran:",
        ],
        list: [
          "DWG-ul și revizia exactă folosită pentru plotare, plus numele layoutului vizat;",
          "fișierul CTB sau STB asociat și, dacă folosești un plotter configurat separat, PC3-ul relevant;",
          "PDF-ul de referință acceptat și formatul de hârtie pe care trebuie verificat;",
          "elementele care trebuie să iasă mai discret sau mai accentuat și orice cerință de culoare ori screening;",
          "scara solicitată și dacă PDF-ul trebuie tipărit la dimensiunea originală sau este destinat doar consultării pe ecran;",
          "persoana care aprobă convenția grafică și conținutul tehnic al planșei.",
        ],
        note: "Grosimile și contrastul se aleg după convenția de proiect și cerința de predare. Nu există o singură valoare potrivită pentru toate planșele.",
      },
      {
        heading: "Unde se termină corectura CAD și începe decizia de proiectare",
        paragraphs: [
          "Un desenator poate pregăti layoutul, seta plotarea și reproduce convențiile furnizate pentru planșele DWG/PDF. Soluția tehnică, sensul unei linii contradictorii și aprobarea conținutului rămân la proiectantul responsabil. Dacă DWG-ul nu conține o regulă clară și nu există un PDF aprobat, cere confirmarea înainte să alegi singur ce traseu sau notă trebuie să primească prioritate.",
          "Pentru verificări și corecturi AutoCAD ori pregătirea unui PDF din fișierele primite, vezi serviciul de documentație AutoCAD. Ghidul despre scara viewporturilor explică separat controlul scării la predarea DWG și PDF.",
        ],
        links: [
          { label: "Corecturi AutoCAD și PDF în DWG", href: "/autocad-dwg" },
          {
            label: "Scara viewporturilor AutoCAD la predarea DWG și PDF",
            href: "https://nodbim.com/blog/scara-viewporturilor-autocad-dwg-pdf",
          },
        ],
      },
    ],
  },
  {
    slug: "izolatia-tubulaturii-hvac-revit-mep",
    title: "Cum ceri modelarea izolației tubulaturii HVAC în Revit MEP",
    metaTitle: "Modelarea izolației tubulaturii HVAC în Revit MEP",
    description:
      "Ce dimensiune cotezi, cum tratezi coturile și ce verifici în secțiune când comanzi modelarea izolației de tubulatură HVAC în Revit MEP.",
    date: "2026-11-19",
    readingTime: 3,
    tags: ["Revit MEP", "HVAC", "Tubulatură", "Izolație"],
    sections: [
      {
        paragraphs: [
          "Un canal de ventilație trece pe sub o grindă. Planul indică 500 × 300 mm, iar specificația cere izolație exterioară. Cât loc mai rămâne până la grindă? Pentru a răspunde, trebuie să știi ce reprezintă cei 300 mm și de la ce suprafață s-a măsurat distanța. Aceleași două întrebări merită puse când ceri o ofertă pentru modelul Revit.",
        ],
      },
      {
        heading: "Ce strat vrei să poți măsura în model?",
        paragraphs: [
          "Izolația exterioară ocupă spațiu în jurul tubulaturii. Căptușeala, numită Duct Lining în Revit, se aplică la interior. Revit le tratează ca elemente distincte, asociate tubulaturii. Când proiectul le prevede pe amândouă, indică pentru fiecare tipul, grosimea și porțiunea de traseu unde se aplică.",
          "În Revit poți alege tipul și grosimea izolației și o poți aplica pe segmente drepte, coturi și tubulatură flexibilă. Dacă ai nevoie și de căptușeală interioară, precizeaz-o separat: ea este o cerință diferită de izolația exterioară. Spune dacă vrei nota în planșă, elementele inspectabile în RVT sau ambele livrabile.",
        ],
        links: [
          {
            label: "Autodesk Revit: aplicarea izolației și a căptușelii pe tubulatură",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-4F20DFB4-613C-4D5E-B51E-F57718223FBD.htm",
          },
          {
            label: "Autodesk Revit API: izolație și căptușeală asociate conductelor și tubulaturii",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-API/files/Revit_API_Developers_Guide/Discipline_Specific_Functionality/MEP_Engineering/MEP_Element_Creation/Revit_API_Revit_API_Developers_Guide_Discipline_Specific_Functionality_MEP_Engineering_MEP_Element_Creation_Create_Pipes_and_Ducts_html.html",
          },
        ],
      },
      {
        heading: "Cum se schimbă distanța până la grindă",
        paragraphs: [
          "Într-un exemplu simplificat, un tronson drept măsoară la exteriorul tablei 500 × 300 mm. Dacă specificația indică un strat exterior uniform de 25 mm pe fiecare față, conturul izolat măsoară 550 × 350 mm. Dacă între tablă și grindă sunt 40 mm, deasupra izolației rămân 15 mm.",
          "Aceste valori ilustrează cum se citesc cotele. Pentru proiectul tău, compară distanța rezultată cu spațiul liber cerut în acea zonă. Dacă în secțiune intră o flanșă sau o susținere, cere să fie identificat punctul cel mai apropiat de grindă și precizează dacă piesa intră în modelarea comandată.",
        ],
      },
      {
        heading: "Ce trimiți pentru o ofertă comparabilă",
        list: [
          "Planul sau modelul de bază și extrasul din specificație, fiecare cu revizia folosită.",
          "Sistemele și limitele de aplicare, inclusiv unde se schimbă grosimea și ce coturi ori reducții intră în lucrare.",
          "Convenția de cotare a biroului și o secțiune de referință în zona care trebuie verificată.",
          "Livrabilele așteptate. Dacă dorești și suprafețe de izolație în m², precizează dacă piesele trebuie raportate separat de tronsoanele drepte.",
        ],
      },
      {
        heading: "Cum formulezi cererea și verifici predarea",
        paragraphs: [
          "„La etajul 1, pentru sistemul V-01, modelează izolația exterioară din specificația revizia 3 pe tronsoanele și coturile marcate. Predă modelul RVT și o secțiune PDF sub grinda G4, cu distanța dintre fața izolației și grindă. Semnalează porțiunile pentru care lipsește grosimea.”",
          "La primire, urmărește același tronson și cotul vecin în RVT, compară grosimea cu specificația și citește distanța în PDF. Dacă există o diferență, indică nivelul, sistemul și piesa în observația de corectură. Poți trimite planul marcat și specificația prin pagina de modelare Revit MEP.",
        ],
        links: [
          { label: "Solicită o ofertă pentru modelare și planșe Revit MEP", href: "/revit-mep" },
        ],
      },
    ],
  },
  {
    slug: "revit-mep-cote-conducte-nivel-offset-panta",
    title: "Conducte Revit MEP: clarifică nivelul, offset-ul și panta înainte de planșe",
    metaTitle: "Cote conducte Revit MEP: nivel, offset și pantă",
    description:
      "Ce trebuie confirmat despre nivel, offset și pantă când soliciți modelarea conductelor în Revit MEP, înainte ca traseele să ajungă în planșe.",
    date: "2026-11-16",
    readingTime: 4,
    tags: ["Revit MEP", "Conducte", "Cote", "Modelare HVAC", "Planșe tehnice"],
    sections: [
      {
        paragraphs: [
          "Un traseu de conducte poate părea corect în plan și totuși să ridice întrebări în secțiune: la ce nivel este modelat, față de ce reper se măsoară elevația și în ce direcție trebuie să coboare conducta? Sunt date diferite. Dacă nu sunt stabilite înainte de modelare, două persoane pot produce geometrii coerente în Revit, dar la cote diferite.",
          "Autodesk documentează separat nivelul de referință și elevația conductei. Câmpul Level specifică nivelul de referință în vederi 3D, secțiuni și elevații; Middle Elevation indică elevația verticală față de nivelul curent. În timpul desenării unei conducte verticale, aplicarea unui offset nou poate crea segmentul vertical dintre elevația inițială și cea nouă.",
        ],
        links: [
          {
            label: "Autodesk: setările barei de opțiuni pentru conducte",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-7341C32F-F84D-436E-89BC-B4C475D42322.htm",
          },
          {
            label: "Autodesk: desenarea conductelor verticale",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-5AAC229E-7FB7-45B4-A408-08B5877E5A0E.htm",
          },
        ],
      },
      {
        heading: "Nivelul de referință nu înlocuiește cota cerută de proiect",
        paragraphs: [
          "Înainte de preluare, stabilește nivelul de referință folosit în model și felul în care cotele furnizate se raportează la el. Confirmă și convenția proiectului: ce valoare trebuie introdusă în model și unde se verifică în planșă sau în secțiune.",
          "Nu deduce nivelul dintr-o vedere în plan și nu copia offset-ul unui tronson asemănător fără confirmare. Dacă planul indică traseul orizontal, dar nu oferă cote, cere clarificarea proiectantului responsabil înainte să fixezi elevațiile.",
        ],
        list: [
          "nivelul de referință și reperul de cotare folosit;",
          "cotele de început și de capăt, dacă sunt definite;",
          "offset-ul cerut pentru tronsoanele relevante;",
          "punctele de urcare, coborâre și racordare;",
          "vederea sau secțiunea în care se verifică fiecare zonă;",
          "cine confirmă o cotă lipsă sau contradictorie.",
        ],
      },
      {
        heading: "Offset-ul poate crea o tranziție verticală",
        paragraphs: [
          "Documentația Revit arată că, la desenarea unei conducte în plan, schimbarea offset-ului poate crea automat un segment vertical de la valoarea inițială la cea nouă. Asta descrie comportamentul instrumentului; nu confirmă dacă tranziția respectă soluția tehnică a proiectului.",
          "Nu trata o linie vizibilă în plan drept dovadă că traseul este complet. Verifică zona într-o secțiune sau vedere 3D și compară geometria cu punctele de racordare și cotele aprobate. Dacă un echipament sau fitting are conectori suprapuși, Revit poate cere selectarea conectorului potrivit; alegerea trebuie să urmeze soluția furnizată, nu o presupunere vizuală.",
        ],
      },
      {
        heading: "Panta are un capăt de referință",
        paragraphs: [
          "Revit permite aplicarea pantei din comenzile de desenare, prin controalele unui segment sau cu Slope Editor. Documentația Autodesk precizează că punctul de pornire devine capătul de referință pentru panta aplicată. Când schimbi panta cu aceste controale, capătul de referință își păstrează elevația. Pentru pante mari, Autodesk recomandă desenarea în secțiune sau elevație.",
          "În brief, notează capătul de la care se măsoară panta și cota care trebuie păstrată. Dacă traseul se conectează la o conductă existentă, clarifică dacă racordarea trebuie să respecte panta curentă sau să se conecteze direct. Revit oferă opțiuni pentru ambele comportamente, iar alegerea modifică geometria traseului.",
        ],
        links: [
          {
            label: "Autodesk: desenarea conductelor cu pantă",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-23F109EE-7230-4CB5-B0DC-C03AF2FF1A49.htm",
          },
        ],
      },
      {
        heading: "Verifică traseul în plan, secțiune și 3D",
        paragraphs: [
          "Pentru conducte HVAC sau termice, urmărește aceleași puncte în fiecare vedere:",
          "Clarifică și dacă modelul conține conducte finale sau placeholder pipes. Autodesk le descrie ca geometrie cu o singură linie, folosită pentru poziția aproximativă a unui traseu ori pentru o etapă în care sistemul nu este încă dimensionat; ele nu au fittings. Dacă livrabilul cere un model detaliat, stabilește dacă placeholder-ele trebuie înlocuite și ce nivel de completare se așteaptă.",
        ],
        list: [
          "în plan, traseul și punctele de racordare corespund planului de referință;",
          "în secțiune sau elevație, nivelul și offset-ul corespund cotelor aprobate;",
          "în 3D, urcările, coborârile și segmentele în pantă sunt vizibile și se conectează la componentele indicate;",
          "după o modificare de pantă, capătul de referință și cota lui rămân cele convenite;",
          "după o modificare de offset, segmentul vertical rezultat este intenționat, nu doar moștenit dintr-o setare.",
        ],
        links: [
          {
            label: "Autodesk: instrumentele Pipe și conductele placeholder",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-EEB121ED-6C1F-4728-A615-B3AF36DD6A61.htm",
          },
        ],
      },
      {
        heading: "Ce poate fi externalizat și ce rămâne la proiectant",
        paragraphs: [
          "Un prestator Revit MEP poate transpune în model și planșe nivelurile, offset-urile, pantele și racordurile deja furnizate sau aprobate. Pentru o ofertă clară, trimite versiunea RVT, vederea de referință, nivelurile folosite, cotele aprobate, punctele de conectare, traseele de verificat și formatul de predare.",
          "Modelarea nu stabilește singură cotele de proiect și nu înlocuiește proiectarea, calculele sau aprobarea tehnică. Dacă două planuri dau cote incompatibile sau lipsește cota unui racord, cere o decizie documentată proiectantului responsabil înainte de a continua zona respectivă.",
          "Pentru sprijin de modelare și documentație pe baza soluției tehnice aprobate, vezi serviciul Revit MEP și ghidurile conexe despre verificarea sistemelor și intrările pentru dimensionarea conductelor.",
        ],
        links: [
          { label: "Serviciul Revit MEP", href: "https://nodbim.com/revit-mep" },
          {
            label: "Verificarea sistemelor de tubulatură Revit MEP",
            href: "https://nodbim.com/blog/verificare-sisteme-tubulatura-revit-mep",
          },
          {
            label: "Date de confirmat înainte de dimensionarea conductelor",
            href: "https://nodbim.com/blog/dimensionare-conducte-revit-mep-ipoteze-verificare",
          },
        ],
      },
    ],
  },
  {
    slug: "simboluri-etichete-revit-mep-scara-planse",
    title: "Simbolurile și etichetele Revit MEP se citesc corect la scara planșei?",
    metaTitle: "Etichete Revit MEP la scara planșei: ce verifici",
    description:
      "Vezi ce trebuie confirmat despre scara vederii, nivelul de detaliu și etichetele Revit MEP înainte de predarea planșelor.",
    date: "2026-11-17",
    readingTime: 4,
    tags: ["Revit MEP", "Etichete", "Simboluri", "Planșe tehnice"],
    sections: [
      {
        paragraphs: [
          "O planșă poate conține traseele și echipamentele corecte, dar să fie greu de citit după export: etichete suprapuse, simboluri prea dense sau o vedere care arată alt nivel de detaliu decât se așteaptă biroul. Înainte să ceri modelarea ori pregătirea planșelor, merită să stabilești scara fiecărei vederi și standardul grafic pe care trebuie să îl urmeze.",
          "În Revit, o etichetă este o adnotare atașată unui element și poate afișa valori ale parametrilor acelui element. Simbolurile și etichetele au rol grafic în documentație; ele nu înlocuiesc geometria sau soluția tehnică furnizată de proiectant.",
        ],
      },
      {
        heading: "Scara vederii și nivelul de detaliu controlează lucruri diferite",
        paragraphs: [
          "Scara stabilește cum apare vederea pe planșă. Nivelul de detaliu — coarse, medium sau fine — controlează ce geometrie de familie este vizibilă în acea vedere. De aceea, schimbarea scării nu trebuie tratată ca soluție automată pentru simboluri care se suprapun sau pentru echipamente care apar prea schematic.",
          "Adnotările Revit sunt dimensionate în raport cu scara de tipărire, astfel încât să păstreze dimensiunea pe foaie. Dacă o etichetă sau un simbol nu se așază bine în plan, verifică vederea și compoziția planșei, nu doar dimensiunea modelului.",
        ],
      },
      {
        heading: "Checklist înainte de exportul PDF",
        list: [
          "Confirmă scara cerută pentru fiecare plan sau secțiune și dimensiunea foii pe care va fi așezată vederea.",
          "Verifică nivelul de detaliu al vederii și modul în care familiile relevante își schimbă geometria la coarse, medium sau fine.",
          "Confirmă că etichetele folosesc familiile și stilurile cerute de birou și că textul lor afișează parametrii conveniți.",
          "Compară planșa cu un exemplu aprobat: denumiri, simboluri, unități, organizarea vederilor și spațiul disponibil pentru note.",
          "Deschide PDF-ul la dimensiunea de tipărire planificată și verifică lizibilitatea, suprapunerile și marginile înainte de predare.",
        ],
      },
      {
        heading: "Ce să incluzi în cererea de lucru",
        paragraphs: [
          "Pentru o estimare clară, transmite versiunea fișierului RVT, lista planșelor și scara fiecărei vederi, standardul de etichetare și un PDF de referință aprobat. Include familiile de taguri sau template-ul biroului dacă trebuie respectate. Specifică separat livrabilele cerute — model RVT, PDF și, dacă este necesar, export DWG — și reviziile așteptate.",
          "NOD BIM poate prelua modelarea și pregătirea planșelor Revit MEP pe baza soluției și a informațiilor tehnice aprobate de proiectant. Scopul, disponibilitatea și prețul se confirmă după evaluarea fișierelor și a livrabilelor. Vezi [serviciul de modelare Revit MEP](/revit-mep).",
        ],
      },
      {
        heading: "Surse tehnice",
        links: [
          {
            label: "Autodesk Revit Help — scara și nivelul de detaliu ale vederii",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-8BEBCEF0-CE2C-4635-8C7C-9D03503C0B79.htm",
          },
          {
            label: "Autodesk Revit Help — etichetele și valorile parametrilor afișate",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-0BF5C1C2-445E-43E6-9680-40C2818A8BAF.htm",
          },
          {
            label:
              "Autodesk Revit Help — redimensionarea textului adnotărilor pentru scara de tipărire",
            href: "https://help.autodesk.com/cloudhelp/2024/ENU/Revit-GetStarted/files/GUID-E1664999-4EEB-4526-9096-1B92646218FD.htm",
          },
          {
            label: "Autodesk Revit Help — stilurile pentru text, cote, etichete și simboluri",
            href: "https://help.autodesk.com/view/RVT/2027/ENU/?guid=GUID-35D18439-3E77-42A5-8459-E72FFCC6CD4C",
          },
        ],
      },
    ],
  },
  {
    slug: "dimensionare-conducte-revit-mep-ipoteze-verificare",
    title: "„Revit a ales diametrul” nu înseamnă că instalația e verificată",
    metaTitle: "Dimensionarea conductelor în Revit: ce trebuie verificat",
    description:
      "Calculatorul Revit propune conducte după criteriile introduse. Află ce trebuie confirmat de proiectant înainte ca diametrele să ajungă în model și în planșe.",
    date: "2026-11-14",
    readingTime: 7,
    tags: ["Revit MEP", "Instalații termice", "Dimensionarea conductelor", "Documentație tehnică"],
    sections: [
      {
        paragraphs: [
          "Dacă un click în Revit actualizează diametrul unei conducte, e ușor să citești rezultatul ca pe o decizie tehnică deja verificată. Dar calculatorul nu a ales în gol: lucrează cu debitul, proprietățile fluidului, criteriile de frecare și viteză, limitele și catalogul disponibile în proiect. Cine a ales aceste valori?",
          "Revit 2027.2 a adăugat un calculator MEP pentru dimensionarea conductelor. Utilitatea lui este reală: filtrează dimensiuni care respectă criteriile configurate. Diferența importantă pentru o predare este că o listă de dimensiuni candidate nu transferă către modelator responsabilitatea proiectantului pentru date, metoda și acceptarea soluției.",
        ],
        links: [
          {
            label: "Noutățile din Revit 2027: calculatorul pentru conducte",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-WhatsNew/files/GUID-C81929D7-02CB-4BF7-A637-9B98EC9EB38B.htm",
          },
          {
            label: "Documentația Autodesk: folosirea MEP Sizing Calculator",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-89D54FC4-7B1A-459F-98D1-1C6B0E4E40BB.htm",
          },
        ],
      },
      {
        heading: "Ce face calculatorul și ce îi furnizează proiectul",
        paragraphs: [
          "În calculatorul de conducte, debitul volumetric poate veni din conducta selectată sau poate fi introdus de utilizator. Dimensionarea se poate raporta la frecare, viteză sau la ambele, cu o toleranță configurabilă. Rugozitatea, densitatea și vâscozitatea pot fi preluate din proprietățile conductei și ale fluidului sau pot fi definite de utilizator.",
          "Revit afișează dimensiunile care satisfac criteriile setate. Pentru conducte, lista de opțiuni provine din Mechanical Settings și catalogul de piese de fabricație. Utilizatorul selectează o dimensiune și o aplică segmentului. Rezultatul depinde, așadar, atât de criterii, cât și de ce conducte și proprietăți sunt configurate în proiect.",
        ],
        table: {
          head: ["Intrare", "Ce trebuie confirmat", "Întrebarea pentru responsabilul tehnic"],
          rows: [
            [
              "Debit volumetric",
              "Sursa valorii: sistemul modelat sau o valoare furnizată separat",
              "Este debitul de proiect aprobat pentru acest tronson?",
            ],
            [
              "Viteză și frecare",
              "Criteriul folosit, toleranța și dacă se aplică unul sau ambele",
              "Ce limite acceptă proiectul și pe ce bază?",
            ],
            [
              "Fluid",
              "Valorile de densitate și vâscozitate folosite în calcul",
              "Ce fluid și ce condiții de lucru sunt aprobate?",
            ],
            [
              "Rugozitate",
              "Proprietatea conductei sau valoarea definită de utilizator",
              "Materialul și tipul conductei din catalog corespund soluției?",
            ],
            [
              "Catalog de dimensiuni",
              "Segmentele, materialele, tipurile și dimensiunile permise",
              "Catalogul este cel cerut pentru proiect și furnizare?",
            ],
            [
              "Limite geometrice",
              "Diametrul interior minim și maxim permis",
              "Există limite de spațiu sau de sistem care restrâng alegerea?",
            ],
          ],
        },
      },
      {
        heading: "Un catalog greșit poate produce un rezultat coerent, dar nepotrivit",
        paragraphs: [
          "Segmentele de conductă au material, Schedule/Type, rugozitate și un interval de dimensiuni. În setări, dimensiunile pot apărea în liste, pot participa la dimensionare sau pot avea ambele utilizări. Dacă proiectul folosește un catalog care nu reflectă materialul ori tipul convenit, calculatorul va filtra în continuare dimensiunile disponibile — doar că lista nu va reprezenta automat specificația acceptată.",
          "De aceea, verifică catalogul înainte să interpretezi primul diametru afișat drept alegerea finală. Confirmă dacă dimensiunile permise, diametrul interior și caracteristicile segmentului corespund proiectului. O listă calculată corect în raport cu setările existente nu repară o configurare neverificată.",
        ],
        links: [
          {
            label: "Autodesk: segmentele și dimensiunile conductelor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-DE0E0267-30AF-4551-B42B-FFCDC4EFD08F.htm",
          },
        ],
      },
      {
        heading: "O listă de diametre nu este același lucru cu pierderea de presiune a buclei",
        paragraphs: [
          "Dimensionarea după criterii și calculul pierderii de presiune sunt lucruri legate, dar nu identice. Documentația Revit descrie pierderile din conducte pe baza geometriei și rugozității, a densității fluidului și a vâscozității dinamice. Pentru acestea, Revit folosește ecuația Darcy–Weisbach și oferă metodele Haaland sau Colebrook pentru factorul de frecare.",
          "Într-o rețea hidronică închisă, Revit poate agrega debitul și pierderea de presiune la pompă pentru a calcula pierderea pe traseul critic al buclei. Documentația descrie o astfel de rețea ca având o pompă sau un circulator, consumatori și segmente pe tur și retur. Rezultatul depinde de geometria și proprietățile reprezentate în model și de configurarea rețelei.",
          "Prin urmare, nu accepta doar o captură cu diametrul propus. Cere criteriul, datele folosite și rezultatul de verificare pe circuitul relevant, dacă acestea fac parte din scopul proiectului.",
        ],
        links: [
          {
            label: "Autodesk: calculul pierderii de presiune",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-B3A3BB94-5223-4318-8DB4-E1CDE4EFD08F.htm",
          },
        ],
      },
      {
        heading: "Ce aprobă proiectantul înainte ca dimensiunile să intre în planșe",
        paragraphs: [
          "La începutul lucrului, responsabilul disciplinei trebuie să confirme datele care justifică dimensionarea. Dacă lipsește debitul de proiect, regimul de temperatură sau proprietatea fluidului, modelatorul nu ar trebui să deducă aceste valori dintr-o captură sau dintr-un tronson asemănător.",
        ],
        list: [
          "debitul și sursa lui pentru fiecare tronson sau sistem;",
          "fluidul și valorile de densitate și vâscozitate aplicabile;",
          "criteriile și limitele acceptate pentru viteză și frecare;",
          "materialul, rugozitatea, tipul și catalogul de dimensiuni;",
          "geometria circuitului, echipamentele, fitingurile și accesoriile care intră în verificare;",
          "cine aprobă dimensiunile finale și ce rezultat păstrează în dosarul proiectului.",
        ],
        note: "Aceste confirmări țin de proiectantul responsabil. Documentația Revit face vizibile valorile și rezultatele introduse; nu validează automat că ipotezele sunt cele aprobate pentru proiect.",
      },
      {
        heading: "Testează un circuit reprezentativ înainte de a extinde regula",
        paragraphs: [
          "Pentru un proiect care urmează să fie documentat în Revit, alege împreună cu proiectantul o buclă reprezentativă și verifică rezultatul înainte de aplicarea unei reguli în întregul model. Compară dimensiunile propuse cu criteriile de proiect, catalogul permis și configurația circuitului. Dacă rezultatul se schimbă după corectarea datelor, documentează ce ipoteză a fost actualizată și cine a confirmat-o.",
          "Această verificare-pilot stabilește ce înseamnă «gata de predare»: dimensiuni aprobate, conducte modelate în catalogul corect, circuite conectate după soluția furnizată și planșe care arată informația cerută. Nu confunda aspectul curat al modelului cu aprobarea tehnică a dimensionării.",
        ],
      },
      {
        heading: "Ce poți externaliza și ce rămâne la inginer",
        paragraphs: [
          "Un prestator BIM poate modela și documenta soluția de încălzire primită: poate aplica dimensiunile aprobate, organiza sistemele și vederile, completa tag-uri sau programe și pregăti fișierele convenite. Pentru asta are nevoie de criteriile și datele confirmate, nu de instrucțiunea ambiguă «dimensionează tu instalația».",
          "NOD BIM oferă modelare și documentație Revit MEP pentru soluții HVAC, termice și electrice furnizate de proiectant. Dimensionarea, calculele inginerești, verificarea soluției și semnătura rămân la specialiștii responsabili. Pentru o ofertă, transmite modelul sau planurile de referință, catalogul și standardele biroului, dimensiunile aprobate, circuitele incluse și livrabilele cerute.",
        ],
        list: [
          "modelul RVT și versiunea Revit;",
          "schema sau planul de referință și circuitul reprezentativ;",
          "criteriile, debitele și dimensiunile deja aprobate;",
          "catalogul de segmente, tipurile și materialele cerute;",
          "template-ul, familiile, tag-urile și convențiile de planșă;",
          "numărul de vederi și planșe, formatele RVT/DWG/PDF și criteriul de acceptare.",
        ],
        links: [
          {
            label: "Serviciul de modelare și documentație Revit MEP",
            href: "https://nodbim.com/revit-mep",
          },
          {
            label: "Verificarea sistemelor de tubulatură conectate în Revit MEP",
            href: "https://nodbim.com/blog/verificare-sisteme-tubulatura-revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "etichete-revit-mep-parametri-model-planse",
    title: "Etichete Revit MEP: ce parametri trebuie confirmați înainte de planșe",
    metaTitle: "Etichete Revit MEP: verifică parametrii și tag-urile",
    description:
      "Etichetele Revit citesc parametri ai elementelor. Află ce tag-uri, familii, valori și verificări să incluzi când soliciți documentație MEP.",
    date: "2026-11-13",
    readingTime: 6,
    tags: ["Revit MEP", "Etichete Revit", "Parametri BIM", "Planșe tehnice"],
    sections: [
      {
        paragraphs: [
          "Pe o planșă MEP, o etichetă pare uneori doar text lângă un echipament sau un traseu. În Revit, însă, un tag poate afișa valori din parametrii elementului la care este atașat. Dacă primești un model și ceri completarea planșelor, trebuie să știi ce valori provin din element, ce valori sunt introduse manual și ce convenție grafică trebuie folosită.",
          "Clarificarea aceasta evită o neînțelegere de livrabil: o notă scrisă manual, un tag care citește un parametru și un program de echipamente pot arăta informații asemănătoare, dar nu au aceeași legătură cu modelul. Stabilește ce trebuie să fie consecvent și verificabil în RVT și în planșele emise.",
        ],
        links: [
          {
            label: "Autodesk Revit 2027 Help: About Tag Labels",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-C524A9F5-B014-4917-AC1A-96EF56E224D5.htm",
          },
        ],
      },
      {
        heading: "Un tag afișează un parametru al elementului",
        paragraphs: [
          "Familia de tag conține etichete configurate să citească unul sau mai mulți parametri ai categoriei pentru care a fost creată. De exemplu, un tag poate arăta numele tipului, un marcaj sau o valoare introdusă în câmpul Comments, dacă parametrul respectiv este disponibil și familia îl folosește. Revit actualizează automat unele valori; altele depind de datele completate de utilizator.",
          "De aceea, un text vizibil nu confirmă singur că informația este conectată la model. Când o valoare trebuie să urmărească elementul, cere tag-ul potrivit și confirmă parametrul pe care îl citește. Când este o instrucțiune generală sau o excepție punctuală, precizează dacă se va folosi o notă separată și cine o aprobă.",
        ],
        table: {
          head: ["Informația cerută", "Ce confirmi în model", "Ce verifici pe planșă"],
          rows: [
            [
              "Identificatorul elementului",
              "Numele parametrului și formatul convenit",
              "Valoarea afișată pentru elementul etichetat",
            ],
            [
              "Tipul de echipament",
              "Tipul/familia și parametrul folosit de tag",
              "Dacă descrierea corespunde convenției proiectului",
            ],
            [
              "Notă sau excepție",
              "Dacă este parametru sau text de adnotare separat",
              "Cine furnizează și validează formularea",
            ],
          ],
        },
      },
      {
        heading: "Numele câmpului și familia tag-ului contează",
        paragraphs: [
          "Un tag trebuie să corespundă categoriei elementului și parametrului dorit. În funcție de template, unele familii sunt deja încărcate; pentru altele trebuie adăugată familia potrivită în proiect. Dacă biroul folosește un tag propriu, transmite fișierul sau indică o foaie acceptată ca referință, nu doar o captură mică a simbolului.",
          "Când există un parametru cu nume similar în mai multe locuri, nu alege după denumire fără confirmare. Cere proprietarul valorii, dacă ea se aplică instanței sau tipului de familie și sursa corectă. Dacă parametrul nu există în categoria sau familia folosită, aceasta devine o clarificare de configurare, nu un motiv să inventezi o valoare în tag.",
        ],
        links: [
          {
            label: "Autodesk Revit 2027 Help: Tags",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-0BF5C1C2-445E-43E6-9680-40C2818A8BAF.htm",
          },
        ],
      },
      {
        heading: "Folosește o vedere pilot înainte de aplicarea în set",
        paragraphs: [
          "Înainte să ceri etichetarea tuturor vederilor, selectează o planșă reprezentativă și confirmă câteva elemente: un caz obișnuit, unul cu valoare lipsă și unul care folosește o excepție. Verifică dacă tag-ul se atașează categoriei potrivite și afișează câmpurile aprobate. Aprobarea acestei mostre fixează convenția pentru restul lucrării.",
          "Dacă lipsește un tag, furnizează familia necesară sau confirmă ce versiune din biblioteca proiectului se folosește. Dacă valoarea este goală, păstreaz-o ca întrebare pentru responsabilul care furnizează datele; nu completa dintr-o imagine sau dintr-o presupunere.",
        ],
        list: [
          "categoria elementului și familia Revit folosită;",
          "familia de tag sau o planșă de referință aprobată;",
          "parametrul citit de fiecare etichetă și formatarea cerută;",
          "valorile furnizate și persoana care le confirmă;",
          "vederea pilot, inclusiv nivelul și disciplina;",
          "excepțiile, notele și regulile pentru valori lipsă.",
        ],
      },
      {
        heading: "Tag All Not Tagged ajută la acoperire, nu validează datele",
        paragraphs: [
          "Revit poate aplica tag-uri elementelor netag-uite dintr-o vedere într-o singură operație. Poți limita selecția la elementele selectate, la obiectele vizibile în vederea curentă ori poți include elemente din fișiere legate. Familiile dorite trebuie încărcate în proiect; dacă vizibilitatea categoriei sau un view template o împiedică, Revit afișează un mesaj legat de această setare.",
          "Comanda reduce pașii repetați, dar nu verifică dacă parametrii sunt corecți, dacă toate elementele cerute sunt vizibile în vedere sau dacă tag-ul este lizibil după plasare. După aplicare, verifică valorile și zonele aglomerate, apoi compară planșa cu lista de livrare și cu instrucțiunea aprobată.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: Tag All Not Tagged",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-13EA386B-E613-4126-B634-67BEC622177E.htm",
          },
        ],
      },
      {
        heading: "Confirmă aspectul și poziția tag-ului",
        paragraphs: [
          "Conținutul corect poate deveni greu de citit dacă eticheta se suprapune cu alt text sau ascunde geometria. Stabilește orientarea, folosirea unei linii indicatoare și dacă aceasta se atașează elementului ori este repoziționată liber, conform standardului biroului. Acestea sunt setări grafice ale instanței de tag și trebuie verificate pe foaia pilot la scara de predare.",
          "Pentru lucru în serie, aprobă un exemplu cu situațiile obișnuite și aglomerate înainte ca regula să fie extinsă. Specifică în observații dacă se corectează doar poziția adnotării sau se schimbă și informația citită din model; cele două modificări au scop diferit.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: Tag Instance Properties",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-AB361E4D-B3DE-4CC2-A658-88DACCA978EC.htm",
          },
        ],
      },
      {
        heading: "Ce să incluzi în cererea de ofertă",
        paragraphs: [
          "O cerere suficient de clară îi permite prestatorului să estimeze configurarea și verificarea, nu doar numărul de planșe. Atașează fișierul sursă sau un extras reprezentativ și separă valorile deja aprobate de cele care așteaptă confirmare.",
        ],
        list: [
          "modelul Revit, versiunea și template-ul care trebuie păstrat;",
          "familiile/echipamentele incluse și categoriile care trebuie etichetate;",
          "familia de tag, biblioteca sau exemplul grafic al biroului;",
          "parametrii ceruți, formatele valorilor și sursa lor;",
          "vederile și planșele incluse, nivelurile și zonele de lucru;",
          "cazurile cu date lipsă, excepțiile și persoana care răspunde la clarificări;",
          "formatele de predare și criteriul de acceptare al planșei pilot.",
        ],
        links: [
          {
            label: "Familii Revit MEP pentru echipamente: parametri și conectori",
            href: "https://nodbim.com/blog/familii-revit-mep-conectori-echipamente",
          },
        ],
      },
      {
        heading: "Documentarea nu stabilește date tehnice neaprobate",
        paragraphs: [
          "NOD BIM poate evalua modelarea și documentarea Revit MEP pe baza soluției și a informațiilor furnizate de proiectant. Etichetarea organizează și prezintă datele acceptate; nu confirmă debitul, dimensionarea, performanța sau alegerea echipamentului. Valorile tehnice necompletate ori contradictorii rămân întrebări pentru responsabilul proiectului.",
          "Pentru evaluarea serviciului, trimite modelul, tag-urile de referință, lista parametrilor și planșa pilot așteptată. Proiectarea instalației, calculele, verificarea inginerească și semnătura rămân la specialiștii responsabili.",
        ],
        links: [
          {
            label: "Serviciul NOD BIM de modelare și documentație Revit MEP",
            href: "https://nodbim.com/revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "model-ifc-revit-mep-referinta-inainte-de-modelare",
    title: "Model IFC într-un proiect Revit MEP: ce verifici înainte să-l folosești ca referință",
    metaTitle: "Model IFC în Revit MEP: verificări înainte de modelare",
    description:
      "Dacă primești un IFC pentru un proiect Revit MEP, clarifică dacă îl legi ca referință, cum se potrivesc coordonatele și ce se întâmplă la actualizare.",
    date: "2026-11-12",
    readingTime: 7,
    tags: ["Revit MEP", "IFC", "Model legat", "Predare tehnică"],
    sections: [
      {
        paragraphs: [
          "Un fișier IFC poate fi folosit în Revit în două moduri diferite: îl deschizi pentru a crea un model nou pornind de la datele IFC sau îl legi într-un proiect Revit existent ca referință. Alegerea schimbă fluxul de lucru. La deschiderea/importul IFC, modificările ulterioare ale fișierului original nu se reflectă în modelul creat; la legare, modelul Revit poate fi actualizat din sursa IFC.",
          "Pentru o cerere de modelare sau documentare MEP, precizează mai întâi ce rol are IFC-ul: referință geometrică, suport pentru coordonare sau sursă din care trebuie redactate elemente Revit editabile. Un link IFC oferă o referință în proiect; nu înseamnă că elementele lui devin automat componente native Revit MEP. Această distincție trebuie stabilită în scopul livrării, nu dedusă după ce începe modelarea.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: Using IFC Files",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-C61C2E42-0561-48C9-8459-3EAC10EC8E16.htm",
          },
        ],
      },
      {
        heading: "Alege între referință și model nou",
        table: {
          head: ["Flux", "Ce obții", "Ce trebuie confirmat"],
          rows: [
            [
              "Link IFC într-un proiect Revit existent",
              "O referință IFC vizibilă în modelul gazdă; sursa poate fi reîncărcată când se actualizează.",
              "Modelul gazdă, scopul referinței și cine va aproba elementele MEP modelate separat.",
            ],
            [
              "Deschiderea/importul IFC",
              "Un model Revit nou pornit din datele IFC; schimbările ulterioare ale sursei nu sunt preluate automat.",
              "Dacă este într-adevăr cerut un model nou și ce date/editabilitate trebuie să conțină.",
            ],
          ],
        },
        paragraphs: [
          "Documentația Autodesk descrie linkul IFC ca referință pentru continuarea lucrului într-un alt model. Elementele linkului sunt read-only în proiectul gazdă. Poți folosi anumite referințe geometrice pentru dimensionare, snap sau aliniere, însă acest lucru nu transformă linkul într-un set de elemente MEP editabile.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: About Linking to IFC Files",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-BAA2ED9C-5107-4F21-ABE1-1ACF609AEEE3.htm",
          },
        ],
      },
      {
        heading: "Verifică template-ul, clasele IFC și datele disponibile",
        paragraphs: [
          "Înainte de a lega fișierul, verifică opțiunile IFC: template-ul Revit folosit, maparea claselor IFC la categorii Revit și geometria de care ai nevoie pentru scopul efectiv. Dacă nu este ales un template implicit pentru IFC, Revit folosește primul template din lista File Locations din Options. Acest detaliu poate influența configurația modelului intermediar și faza atribuită elementelor IFC.",
          "Nu presupune că un obiect vizibil conține toate proprietățile ori geometria cerută de următorul pas. Cere fișierul IFC original, un extras al setărilor de export dacă este disponibil și confirmarea asupra elementelor care trebuie doar consultate față de cele care trebuie modelate separat în Revit.",
        ],
        list: [
          "template-ul IFC și vederea de pornire folosite la legare;",
          "maparea claselor IFC la categoriile Revit, dacă este configurată;",
          "elementele și proprietățile IFC necesare pentru referință;",
          "faza atribuită elementelor IFC și Phase/Phase Filter ale vederilor MEP;",
          "fișierul și versiunea IFC care constituie sursa de referință.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: Link an IFC File",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-DE8B322A-A507-4E03-93EC-AA21F354E43B.htm",
          },
          {
            label: "Autodesk Revit 2026 Help: About Linking to IFC Files",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-BAA2ED9C-5107-4F21-ABE1-1ACF609AEEE3.htm",
          },
        ],
      },
      {
        heading: "Confirmă poziționarea înainte de planșe",
        paragraphs: [
          "La Link IFC, Revit oferă opțiuni de poziționare. Autodesk indică Auto - Origin to Origin în majoritatea cazurilor; dacă modelul gazdă folosește coordonate partajate, documentația indică Auto - By Shared Coordinates. Aplică regula stabilită pentru proiect și verifică rezultatul într-o vedere de control înainte de a documenta instalațiile.",
          "O suprapunere vizuală aparent bună nu stabilește singură originea sau coordonatele proiectului. Dacă IFC-ul și modelul gazdă nu se aliniază conform referinței agreate, consemnează diferența și cere instrucțiunea responsabilului BIM/proiectantului; nu muta linkul ca să maschezi o problemă de coordonare.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: Link an IFC File — Positioning",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-DE8B322A-A507-4E03-93EC-AA21F354E43B.htm",
          },
        ],
      },
      {
        heading: "Stabilește cum se actualizează referința",
        paragraphs: [
          "La actualizarea unui link IFC, Revit compară timestampul și dimensiunea fișierului; când detectează o sursă modificată, folosește GUID-urile IFC pentru a potrivi entitățile, apoi poate adăuga, actualiza sau elimina elemente. În practică, o revizie nouă nu este doar un fișier cu același nume: stabilește cine o transmite, când se reîncarcă și ce model gazdă trebuie verificat după reload.",
          "Dacă geometria IFC se schimbă, referințele deja stabilite în Revit — de exemplu dimensiuni sau aliniamente — pot necesita verificare. Autodesk mai avertizează să nu modifici direct modelul Revit intermediar creat din IFC, deoarece actualizarea ulterioară din sursa IFC poate să nu mai funcționeze corect.",
        ],
        list: [
          "nume, dată și revizie pentru IFC-ul folosit la modelare;",
          "cine notifică și furnizează revizia următoare;",
          "vederile, planșele și referințele care trebuie reverificate după reload;",
          "regula de arhivare a IFC-urilor precedente și a modelului gazdă;",
          "persoana care decide dacă o schimbare geometrică modifică soluția MEP.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: About Linking to IFC Files — Updating the IFC File",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-BAA2ED9C-5107-4F21-ABE1-1ACF609AEEE3.htm",
          },
        ],
      },
      {
        heading: "Ce să incluzi într-o cerere de ofertă",
        paragraphs: ["Pentru ca modelarea și planșele să poată fi evaluate, transmite:"],
        list: [
          "fișierul IFC și data/revizia lui;",
          "modelul Revit gazdă și versiunea Revit, dacă există;",
          "scopul IFC-ului: referință, coordonare sau sursă pentru lucru Revit separat;",
          "convenția de coordonate și o vedere/reper pentru control;",
          "disciplinele, zonele, nivelurile, vederile și planșele solicitate;",
          "template-ul, maparea de clase și faza/vederea de pornire, dacă sunt impuse;",
          "revizia de soluție aprobată și persoana care răspunde la întrebări tehnice;",
          "formatele de predare cerute: RVT, planșe PDF sau DWG.",
        ],
      },
      {
        heading: "Modelarea MEP rămâne separată de soluția de proiectare",
        paragraphs: [
          "NOD BIM poate evalua modelarea și documentarea Revit MEP pe baza fișierelor de referință și a informațiilor aprobate pentru proiect. Linkarea IFC-ului nu stabilește traseele, dimensiunile sau echipamentele instalației și nu confirmă compatibilitatea elementelor cu soluția tehnică. Dacă un element lipsește, este neclar sau diferă între revizii, păstrează-l ca întrebare pentru proiectantul responsabil.",
          "La cerere, include modelul IFC, modelul gazdă, convenția de coordonate și lista livrabilelor. Calculele, alegerea soluției, verificarea inginerească și semnătura rămân la specialiștii responsabili.",
        ],
        links: [
          {
            label: "Serviciul NOD BIM de modelare și documentație Revit MEP",
            href: "https://nodbim.com/revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "faze-modele-revit-legate-mapare-planse-mep",
    title: "Faze în modele Revit legate: ce verifici înaintea planșelor MEP",
    metaTitle: "Maparea fazelor Revit legate înaintea planșelor MEP",
    description:
      "Când modelul MEP și legătura Revit folosesc faze diferite, verifică maparea, Phase și Phase Filter înainte să pregătești vederile și planșele.",
    date: "2026-11-11",
    readingTime: 6,
    tags: ["Revit MEP", "Faze Revit", "Modele legate", "Documentație tehnică"],
    sections: [
      {
        paragraphs: [
          "Într-un proiect de renovare, modelul MEP poate folosi o listă de faze diferită de modelul Revit arhitectural legat. Chiar dacă ambele fișiere au vederi denumite „existent”, „demolare” sau „nou”, denumirile nu confirmă singure că fiecare fază dintr-un model corespunde etapei dorite în celălalt.",
          "În Revit, fazele legate se pot mapa inițial după numele lor. Dacă organizarea diferă între gazdă și link, maparea trebuie verificată și, unde este cazul, configurată manual. Înainte de modelare sau documentare, biroul care furnizează soluția trebuie să confirme ce faze corespund și ce trebuie să arate fiecare vedere. Maparea fazelor este separată de poziționarea geometrică a linkului: o suprapunere corectă în plan nu confirmă și reprezentarea corectă a etapelor.",
        ],
      },
      {
        heading: "Gazda și linkul pot numi diferit aceeași etapă",
        paragraphs: [
          "Modelul în care lucrezi este gazda; arhitectura, structura sau altă disciplină poate fi un model Revit legat. Autodesk precizează că fazele din gazdă se mapează inițial după numele fazelor din modelul legat. Când numele sau structura etapelor diferă, poți defini manual corespondența în proprietățile linkului.",
          "De exemplu, gazda MEP poate folosi denumiri interne precum „Faza 1” și „Faza 2”, iar arhitectura poate avea alte nume pentru etapele proiectului. Compară lista fiecărui model cu fazele aprobate și confirmă echivalențele înainte să pregătești vederile. Autodesk cere păstrarea ordinii cronologice în mapare.",
        ],
        table: {
          head: ["În gazda MEP", "În modelul legat", "Confirmare necesară"],
          rows: [
            ["Numele fazei", "Faza corespondentă", "Descriu aceeași etapă aprobată?"],
            ["Faza următoare", "Faza următoare", "Ordinea este cronologică?"],
            [
              "Fază fără corespondent clar",
              "Nu se deduce automat",
              "Cine stabilește tratarea în vederi?",
            ],
          ],
        },
        links: [
          {
            label: "Autodesk Revit 2026 Help: About Phases and Linked Models",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-82A23FCD-DC5B-4BD5-A2D2-87ACFC36C91B.htm",
          },
        ],
      },
      {
        heading: "Maparea linkului nu stabilește ce se demolează",
        paragraphs: [
          "Fiecare element Revit are proprietăți Phase Created și Phase Demolished. Faza vederii și aceste proprietăți determină statutul elementului în acea vedere: nou, existent, demolat sau temporar. Phase Filter controlează apoi modul în care aceste statute sunt afișate.",
          "Maparea fazelor între gazdă și link stabilește corespondența dintre etapele celor două fișiere. Nu este o decizie de proiectare și nu confirmă că un traseu, echipament sau element arhitectural trebuie păstrat ori eliminat. Aceste informații trebuie să vină din documentația și instrucțiunile aprobate.",
          "Autodesk mai precizează că, dacă marchezi un element ca demolat într-o vedere, el este marcat astfel în toate vederile care folosesc aceeași fază. Înainte de această modificare, verifică faza activă și confirmă că acțiunea este intenționată.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: About Phase Properties",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-602AB1FE-6C10-4A80-BD74-76ED77D4B601.htm",
          },
        ],
      },
      {
        heading: "Verifică separat faza vederii și filtrul ei",
        paragraphs: [
          "Fiecare vedere Revit are proprietățile Phase și Phase Filter. Phase indică etapa la care se referă vederea; Phase Filter controlează ce statute de elemente se afișează. Poți copia o vedere pentru altă fază, dar copia are propriile proprietăți, care trebuie verificate înainte de emitere.",
          "În Visibility/Graphics, setările linkului pot folosi vederea gazdă. Pentru o afișare personalizată, Autodesk indică opțiunea By Host View la setarea Phase a linkului. Verifică rezultatul în fiecare vedere relevantă; nu presupune că toate vederile folosesc aceeași setare.",
        ],
        list: [
          "faza setată pentru vedere;",
          "filtrul de fază și statutele pe care le afișează;",
          "maparea fazei din link către faza gazdei;",
          "setarea de afișare a linkului în vederea gazdă;",
          "denumirea vederii, astfel încât etapa să fie identificabilă în Browser și pe planșă.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: Map Phases Between Linked Models",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-97E3F329-B78A-4854-841D-CDE2EAA1FD73.htm",
          },
          {
            label: "Autodesk Revit 2026 Help: About Phase Filters",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-DB104358-4D5A-494E-ACAE-BB8B4E72E572.htm",
          },
        ],
      },
      {
        heading: "Flux scurt înainte de documentare",
        list: [
          "Confirmă lista și ordinea fazelor stabilite de echipa de proiect; nu crea etape noi pentru a corecta o neconcordanță de afișare.",
          "Compară gazda MEP cu modelul legat și notează denumirile exacte și etapele fără corespondent evident.",
          "Cere aprobarea mapării și configurează manual corespondența numai pe baza echivalenței confirmate.",
          "Controlează Phase și Phase Filter pentru fiecare vedere care ajunge pe planșă.",
          "Verifică o vedere reprezentativă și planșa, conform convenției proiectului și setării cerute pentru link.",
          "Păstrează ca întrebare orice element sau etapă pentru care încă lipsește o decizie aprobată.",
        ],
        paragraphs: [
          "Revit 2026 permite și folosirea parametrilor Phase Created și Phase Demolished în filtre de vedere pentru control grafic mai flexibil, inclusiv pentru afișarea unor faze viitoare. Această opțiune nu înlocuiește maparea fazelor linkului și nici convenția de proiect.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: View Filter Enhancements",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-WhatsNew/files/GUID-0602B9A7-BE60-408B-B422-51BD1B6F008A.htm",
          },
        ],
      },
      {
        heading: "Ce să transmiți pentru o cerere de modelare Revit MEP",
        paragraphs: ["Pentru ca scopul și livrabilele să fie clare, pregătește:"],
        list: [
          "fișierul gazdă MEP și linkurile Revit relevante, cu versiunile și reviziile folosite;",
          "lista fazelor din fiecare model și ordinea aprobată;",
          "corespondența dintre fazele gazdei și cele ale linkurilor, dacă diferă;",
          "vederile și planșele care trebuie documentate pentru fiecare etapă;",
          "filtrele și convențiile grafice cerute pentru existent, nou și demolat;",
          "etapele sau elementele pentru care încă lipsește o decizie;",
          "persoana care aprobă întrebările de proiectare și schimbările de fază.",
        ],
      },
      {
        heading: "Modelare din faze și soluții aprobate",
        paragraphs: [
          "NOD BIM poate evalua modelarea și documentarea Revit MEP pe baza modelelor, fazelor și instrucțiunilor confirmate de biroul de proiectare. Munca de modelare nu stabilește ce instalații se păstrează, se mută sau se demolează. Soluția tehnică, calculele, validarea inginerească și semnătura rămân la specialiștii responsabili.",
          "Pentru evaluare, pregătește fișierul gazdă, linkurile relevante, tabelul de mapare aprobat și lista vederilor sau planșelor dorite. Dacă problema ține de poziția linkului, verifică separat originea și coordonatele: fazele și coordonatele răspund la întrebări diferite.",
        ],
        links: [
          {
            label: "Serviciul de modelare și documentație Revit MEP",
            href: "https://nodbim.com/revit-mep",
          },
          {
            label: "Ghid NOD BIM despre coordonatele linkurilor Revit MEP",
            href: "https://nodbim.com/blog/coordonate-linkuri-revit-mep-externalizare",
          },
          {
            label: "Date necesare pentru modelarea instalațiilor existente",
            href: "https://nodbim.com/blog/instalatii-existente-revit-mep-date-limite",
          },
        ],
      },
    ],
  },
  {
    slug: "etaje-tip-revit-mep-modelare-repetitiva",
    title: "Etaje tip în Revit MEP: ce clarifici înainte de modelarea repetitivă",
    metaTitle: "Etaje tip în Revit MEP: clarificări înainte de modelare",
    description:
      "Pentru clădiri cu niveluri similare, stabilește ce se repetă, ce diferă pe fiecare nivel și cine confirmă excepțiile înainte să ceri modelarea Revit MEP.",
    date: "2026-11-10",
    readingTime: 6,
    tags: ["Revit MEP", "Modelare Revit", "Etaj tip", "Documentație tehnică"],
    sections: [
      {
        paragraphs: [
          "Într-o clădire cu mai multe etaje, planurile de arhitectură pot părea identice. Asta nu confirmă însă că instalațiile se repetă integral: un nivel poate avea altă destinație, alte echipamente, o străpungere diferită sau o ramificație care nu apare pe etajul vecin. Înainte să externalizezi modelarea Revit MEP, separă nivelurile standard de excepții și arată din ce revizie de proiect se lucrează.",
          "Clarificarea nu este doar despre metoda de copiere din Revit. Este despre a nu transforma o presupunere de repetitivitate într-o modificare tehnică pe care modelatorul ar decide-o în locul proiectantului.",
        ],
      },
      {
        heading: "Definește etajul tip pe disciplină și pe revizie",
        paragraphs: [
          "Folosește termenul „etaj tip” doar pentru nivelurile pe care proiectantul le-a identificat ca repetabile. Un plan arhitectural asemănător nu este suficient pentru a deduce că traseele, echipamentele sau datele tehnice sunt identice.",
          "În brief, consemnează nivelurile incluse în fiecare tip, cotele lor, revizia planului sau a modelului de referință, soluția MEP aprobată pentru zona repetată, nivelurile cu abateri și documentul care descrie abaterea. Notează și cine răspunde la întrebările despre soluția tehnică.",
          "Dacă soluția diferă între HVAC, termice și electrice, listează tipurile de etaj separat pentru fiecare disciplină. O matrice simplă evită formulări ca „se repetă peste tot”, care nu arată nici unde începe excepția, nici pe ce informație se bazează.",
          "Completează matricea cu nivelurile și documentele proiectului. Tabelul este un instrument de clarificare, nu o soluție tehnică.",
        ],
        table: {
          head: ["Grup de niveluri", "Referință", "Diferențe confirmate", "Cine confirmă"],
          rows: [
            [
              "Niveluri standard",
              "Model/planșă și revizie",
              "Niciuna sau lista exactă",
              "Proiectantul disciplinei",
            ],
            [
              "Parter / zone publice",
              "Referință separată",
              "Echipamente, înălțimi sau trasee proprii",
              "Proiectantul disciplinei",
            ],
            [
              "Ultimul nivel / tehnic",
              "Referință separată",
              "Racorduri, echipamente sau trasee proprii",
              "Proiectantul disciplinei",
            ],
          ],
        },
      },
      {
        heading: "Ce face Revit Groups și ce nu confirmă",
        paragraphs: [
          "Autodesk descrie grupurile Revit ca o metodă de a plasa repetat un ansamblu de elemente; etajele repetate sunt un exemplu de utilizare. Între instanțele aceluiași grup există asociere: modificarea unui element din grup se poate propaga la celelalte instanțe.",
          "Revit distinge grupurile de model, care pot conține elemente de model, de grupurile de detalii, care conțin elemente specifice unei vederi. Grupurile sunt o posibilitate de organizare, nu o regulă pentru toate modelele MEP. Alegerea depinde de structura fișierului, elementele care se repetă și diferențele aprobate. Nu promite reutilizarea integrală înainte de a vedea modelul și lista excepțiilor.",
        ],
        links: [
          {
            label: "Autodesk Revit 2027 Help: Groups of Elements",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Model/files/GUID-52612B0F-43AA-47AF-A76C-BB0E3DD24E34.htm",
          },
        ],
      },
      {
        heading: "O diferență locală poate afecta toate instanțele",
        paragraphs: [
          "Adăugarea sau eliminarea unui element dintr-un grup influențează toate instanțele acelui grup. De aceea, o diferență locală nu trebuie introdusă ca și cum ar fi o modificare generală. Confirmă dacă nivelul rămâne în tipul standard, folosește un tip diferit sau se tratează separat înainte să actualizezi grupul.",
          "Dacă o observație se aplică doar unui nivel, înregistrează nivelul, documentul de referință și confirmarea proiectantului. Astfel, schimbarea nu se extinde din greșeală la restul etajelor.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 Help: Add or Remove Elements in a Group",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-69AACF6E-4130-4499-8160-25DE412D2C97.htm",
          },
        ],
      },
      {
        heading: "Repetiția grafică nu validează fiecare nivel",
        list: [
          "poziția și înălțimea elementelor față de nivelul de referință;",
          "legătura cu echipamentele și traseele aprobate pentru nivel;",
          "planul și secțiunea cerute pentru zonele diferite;",
          "etichetele, codurile și notele care identifică nivelul;",
          "corespondența dintre planșa emisă, revizie și nivel.",
        ],
        paragraphs: [
          "Chiar dacă geometria se repetă, stabilește ce se controlează la predare. Alege niveluri reprezentative și verifică separat nivelurile cu abateri; faptul că vederile provin dintr-un grup nu confirmă că toate sunt corecte.",
          "Aceste verificări privesc consistența modelului și a planșelor cu datele furnizate. Ele nu înlocuiesc calculul, alegerea soluției sau verificarea inginerească a instalației.",
        ],
      },
      {
        heading: "Exemplu ipotetic: șase niveluri, trei categorii",
        paragraphs: [
          "Imaginează-ți, doar ca exemplu de organizare, o clădire cu parter, patru etaje de birouri și un etaj tehnic. Proiectantul confirmă că etajele 1–4 au aceeași bază de modelare; parterul și etajul tehnic au planuri distincte. Etajele de birouri folosesc două revizii arhitecturale diferite.",
          "Un brief bun nu spune doar „copiază etajul 1 la toate”. El atașează referința aprobată, numește nivelurile care pot fi modelate pe baza aceleiași configurații și marchează nivelurile care așteaptă o decizie. Dacă apar diferențe noi, ele se clarifică înainte să fie introduse peste tot.",
        ],
      },
      {
        heading: "Checklist pentru cererea de modelare",
        paragraphs: [
          "Înainte să ceri o ofertă, pregătește:",
          "Pentru scop, livrabile și revizii, stabilește pachetul în ofertă înainte de începere. Ghidul despre formatele RVT, planșe, PDF și DWG completează această listă.",
        ],
        list: [
          "modelul sau planurile sursă și revizia lor;",
          "lista nivelurilor, cu denumiri și cote;",
          "gruparea nivelurilor considerate standard, pe fiecare disciplină;",
          "planurile, notele sau instrucțiunile aprobate pentru excepții;",
          "persoana care validează întrebările de proiectare;",
          "numărul de niveluri, planșe și zone cu diferențe;",
          "formatul Revit și conținutul cerut la predare.",
        ],
        links: [
          {
            label: "Ghid NOD BIM: definirea livrabilelor RVT, planșe, PDF și DWG",
            href: "https://nodbim.com/blog/revit-mep-model-planse-pdf-dwg-livrabile",
          },
        ],
      },
      {
        heading: "Modelare din soluția aprobată",
        paragraphs: [
          "NOD BIM poate evalua modelarea și documentarea Revit MEP pe baza fișierelor și a soluției tehnice furnizate de proiectant. Numărul de niveluri nu este suficient pentru estimare dacă nu se știe care se repetă și ce excepții sunt aprobate. Proiectarea, calculele, verificarea inginerească și semnătura rămân la specialistul responsabil.",
          "Pentru evaluare, pregătește versiunea sursei, lista nivelurilor standard și excepțiilor, disciplinele incluse și rezultatul solicitat.",
        ],
        links: [
          {
            label: "Serviciul NOD BIM de modelare și documentație Revit MEP",
            href: "https://nodbim.com/revit-mep",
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
    slug: "autocad-2027-1-pdfimport-pdfattach-probleme",
    title:
      "PDFIMPORT se blochează în AutoCAD? Ce rezolvă update-ul 2027.1 și când trebuie redesenat DWG-ul",
    metaTitle: "PDFIMPORT și AutoCAD 2027.1: verificări pentru PDF în DWG",
    description:
      "Autodesk documentează o remediere pentru blocări ocazionale la PDFIMPORT și PDFATTACH în AutoCAD 2027.1. Verifică versiunea, scara și ce obiecte a preluat importul.",
    date: "2026-11-08",
    readingTime: 7,
    tags: ["AutoCAD", "PDF în DWG", "PDFIMPORT", "DWG", "Documentație CAD"],
    sections: [
      {
        paragraphs: [
          "Ai un plan PDF pe care trebuie să-l predai în format DWG editabil, dar AutoCAD se închide când rulezi PDFIMPORT sau PDFATTACH? În notele AutoCAD 2027.1, Autodesk consemnează o remediere pentru blocări ocazionale la importul sau atașarea anumitor fișiere PDF.",
          "Remedierea privește blocarea aplicației. Nu înseamnă că orice PDF va deveni automat un DWG curat, la scară și ușor de editat. Separă mai întâi o închidere neașteptată de un import care se termină, dar produce geometrie fragmentată, imagini raster sau text transformat în contururi.",
        ],
        links: [
          {
            label: "Autodesk: remedieri incluse în AutoCAD 2027.1",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-ReleaseNotes/files/autocad_2027_updates/AUTOCAD_2027_1_FIXED_ISSUES.html",
          },
        ],
      },
      {
        heading: "Ce confirmă actualizarea AutoCAD 2027.1",
        paragraphs: [
          "Notele Autodesk sunt datate 27 iulie 2026 și includ între problemele remediate închiderile ocazionale la importul sau atașarea anumitor PDF-uri prin PDFIMPORT sau PDFATTACH. Formularea este limitată la anumite fișiere și la o problemă ocazională; nu promite că update-ul rezolvă orice eroare de import.",
          "La verificarea din 8 noiembrie 2026, pagina Autodesk pentru actualizările AutoCAD 2027 listează 2027.1 Update. După aplicare, produsul afișează versiunea X.118.0.0 AutoCAD 2027.1 în fereastra About. Pentru AutoCAD MEP, Electrical și celelalte toolset-uri, Autodesk indică instalarea și a update-urilor aplicabile produselor respective.",
        ],
        table: {
          head: ["Ce verifici", "Ce indică Autodesk"],
          rows: [
            ["Data notelor", "27 iulie 2026"],
            ["Versiunea AutoCAD 2027.1", "X.118.0.0 în fereastra About"],
            [
              "Problema PDF",
              "Blocări ocazionale la PDFIMPORT sau PDFATTACH pentru anumite PDF-uri",
            ],
            [
              "Eliminarea update-ului",
              "Nu se dezinstalează separat; pentru revenire trebuie dezinstalat și reinstalat AutoCAD",
            ],
          ],
        },
        note: "Pentru un proiect în lucru, testează mai întâi pe o copie și coordonează instalarea cu administratorul stației. Notele Autodesk descriu o remediere, nu certifică rezultatul unui anumit fișier.",
        links: [
          {
            label: "Autodesk: AutoCAD Updates și versiunea afișată după update",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-ReleaseNotes/files/AUTOCAD_2027_UPDATES.html",
          },
          {
            label: "Autodesk: lista de remedieri AutoCAD 2027.1",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-ReleaseNotes/files/autocad_2027_updates/AUTOCAD_2027_1_FIXED_ISSUES.html",
          },
        ],
      },
      {
        heading: "Diagnostică problema înainte să refaci desenul",
        paragraphs: [
          "Notează produsul și versiunea din fereastra About, apoi observă când apare problema: la atașarea PDF-ului, în timpul PDFIMPORT sau după ce importul s-a încheiat. Dacă ai AutoCAD 2027, compară versiunea instalată cu X.118.0.0. Pentru altă versiune sau alt produs, nu presupune că aceeași remediere se aplică.",
          "Păstrează PDF-ul original și salvează DWG-ul de lucru sub alt nume. Repetă importul pe o singură pagină, într-o copie. Dacă aplicația se închide, ai notat un simptom de stabilitate. Dacă rămâne deschisă, dar desenul rezultat nu corespunde cerinței, verifică scara, textul și tipurile de obiecte înainte să concluzionezi că fișierul trebuie refăcut complet.",
        ],
        table: {
          head: ["Ce observi", "Ce verifici în continuare"],
          rows: [
            [
              "AutoCAD se închide la atașare sau import",
              "Versiunea produsului și reproducerea problemei într-o copie; pentru AutoCAD 2027 verifică dacă apare X.118.0.0",
            ],
            [
              "Planul apare ca imagine, fără linii DWG editabile",
              "PDF-ul poate conține date raster; AutoCAD 2027 le salvează ca PNG și le atașează desenului",
            ],
            [
              "Textul apare ca multe contururi",
              "Textul SHX poate fi reprezentat în PDF ca geometrie, nu ca text AutoCAD",
            ],
            [
              "Dimensiunile nu corespund",
              "Compară o dimensiune cunoscută și verifică factorul de scară din dialogul PDF Import",
            ],
          ],
        },
        links: [
          {
            label: "Autodesk AutoCAD 2027: Import PDF Dialog Box",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-F94D7059-5B4A-4396-97FE-765B1D037D56.htm",
          },
          {
            label: "Autodesk AutoCAD 2027: PDFIMPORT",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-02D97F82-47EC-4EE8-9429-E9CF6198EF34.htm",
          },
        ],
      },
      {
        heading: "Verifică scara, textul și obiectele importate",
        paragraphs: [
          "La importul unei pagini PDF, AutoCAD nu folosește valoarea INSUNITS pentru a stabili scara. Dialogul PDF Import permite setarea factorului de scalare. Compară rezultatul cu o dimensiune cunoscută din documentația aprobată înainte să folosești geometria în alte planșe.",
          "PDF-ul poate păstra unele informații, dar nu toate obiectele ajung în DWG în forma în care au fost create inițial. Autodesk descrie importul geometriei vectoriale, al umpluturilor, imaginilor raster și textului TrueType. Textul cu font SHX este tratat ca geometrie; o imagine raster este atașată ca PNG. Aceste rezultate cer verificări separate, chiar dacă PDFIMPORT se execută fără eroare.",
          "După import, verifică cel puțin o cotă cunoscută, straturile folosite, lizibilitatea textului și dacă desenul conține linii editabile sau doar imaginea de referință. Pentru un PDF cu mai multe pagini, selectează pagina necesară și verific-o separat.",
        ],
        list: [
          "Lucrează pe o copie a DWG-ului și păstrează PDF-ul original.",
          "Importă o pagină de probă și compară o dimensiune verificabilă cu planul primit.",
          "Controlează dacă textul este text editabil ori contur geometric.",
          "Confirmă că elementele necesare sunt obiecte CAD și nu doar imagine raster atașată.",
          "Verifică straturile și aspectul la tipărire înainte de predare.",
        ],
        links: [
          {
            label: "Autodesk AutoCAD 2027: setări de scară, text, geometrie și raster",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-F94D7059-5B4A-4396-97FE-765B1D037D56.htm",
          },
          {
            label: "Autodesk AutoCAD 2027: comanda PDFIMPORT",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-02D97F82-47EC-4EE8-9429-E9CF6198EF34.htm",
          },
        ],
      },
      {
        heading: "Când conversia cere redesenare sau curățare manuală",
        paragraphs: [
          "Dacă pagina este o scanare, PDFIMPORT poate păstra imaginea în desen ca raster, dar asta nu o transformă în linii CAD editabile. Dacă ai nevoie de geometrie care poate fi modificată, poate fi necesară redesenarea elementelor după documentația primită.",
          "Un PDF vectorial poate produce obiecte CAD, dar elemente compuse precum hașuri, texte sau linii pot ajunge în forme diferite de obiectele originale. Dacă scopul este o planșă editabilă și organizată, verifică ce trebuie păstrat, ce se poate curăța și ce trebuie redesenat. Remedierea din 2027.1 privește blocările ocazionale raportate, nu acuratețea conversiei sau validarea proiectului.",
          "Dacă problema persistă după ce ai identificat versiunea și ai reprodus-o într-o copie, păstrează mesajul de eroare și pagina PDF care o declanșează. Documentația consultată nu permite atribuirea automată a fiecărei blocări persistente aceleiași cauze.",
        ],
        links: [
          {
            label: "Autodesk: lista de remedieri AutoCAD 2027.1",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-ReleaseNotes/files/autocad_2027_updates/AUTOCAD_2027_1_FIXED_ISSUES.html",
          },
          {
            label: "Autodesk: obiecte recunoscute în dialogul PDF Import",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-F94D7059-5B4A-4396-97FE-765B1D037D56.htm",
          },
        ],
      },
      {
        heading: "Ce să pregătești pentru o ofertă PDF → DWG",
        paragraphs: [
          "Pentru desenare sau corecturi AutoCAD, trimite PDF-ul original și precizează ce trebuie să poți edita în DWG, ce scară sau dimensiune de referință trebuie respectată și dacă ai nevoie și de PDF pregătit pentru tipărire. Dacă există o soluție tehnică aprobată, aceasta trebuie să rămână baza documentației.",
          "NOD BIM poate evalua fișierele furnizate și stabili costul înainte de începerea lucrării. Serviciul este pentru desenare și documentare; nu include proiectarea sau aprobarea tehnică a soluției.",
        ],
        links: [
          {
            label: "Serviciul AutoCAD: planșe, corecturi și PDF către DWG",
            href: "/autocad-dwg",
          },
          { label: "Redesenare PDF în DWG", href: "/pdf-in-dwg" },
        ],
      },
      {
        heading: "Surse Autodesk",
        paragraphs: [
          "Notele AutoCAD 2027.1 și documentația AutoCAD 2027 au fost verificate la 8 noiembrie 2026. Notele de lansare sunt datate 27 iulie 2026; paginile de ajutor pentru PDF Import sunt documentația curentă a versiunii 2027.",
        ],
        links: [
          {
            label: "AutoCAD 2027.1 Update: remedieri PDFIMPORT/PDFATTACH, 27 iulie 2026",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-ReleaseNotes/files/autocad_2027_updates/AUTOCAD_2027_1_FIXED_ISSUES.html",
          },
          {
            label: "AutoCAD Updates: versiunea afișată după update și disponibilitatea",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-ReleaseNotes/files/AUTOCAD_2027_UPDATES.html",
          },
          {
            label: "Import PDF Dialog Box: scară, text, geometrie și raster",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-F94D7059-5B4A-4396-97FE-765B1D037D56.htm",
          },
          {
            label: "PDFIMPORT: importul paginii PDF sau al unei zone dintr-un underlay",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-02D97F82-47EC-4EE8-9429-E9CF6198EF34.htm",
          },
        ],
      },
    ],
  },
  {
    slug: "revit-2027-3-autodesk-assistant-dynamo",
    title:
      "Revit 2027.3 poate genera grafuri Dynamo dintr-un prompt. Cum îl testezi pe documentația MEP?",
    metaTitle: "Revit 2027.3: AI în Dynamo pentru documentația MEP",
    description:
      "Autodesk Assistant poate crea și modifica grafuri Dynamo în Revit 2027.3. Vezi versiunile necesare, un test de nomenclatură MEP și verificările înainte de producție.",
    date: "2026-11-05",
    readingTime: 8,
    tags: ["Revit MEP", "Dynamo", "Autodesk Assistant", "Automatizare BIM"],
    sections: [
      {
        paragraphs: [
          "În Revit 2027.3, Autodesk Assistant poate lucra direct în spațiul Dynamo și poate crea sau modifica grafuri pe baza unei instrucțiuni scrise în limbaj natural. Asta schimbă un pas concret din automatizare: poți descrie rezultatul urmărit, apoi inspectezi graful vizibil și editabil înainte să îl rulezi.",
          "Noutatea merită testată pentru sarcini repetitive de documentare, dar nu trebuie confundată cu proiectarea automată a instalațiilor. Un graf generat de AI rămâne o automatizare care cere verificare, iar modelul Revit nu se schimbă până când graful nu este rulat.",
        ],
        links: [
          {
            label:
              "Autodesk Support: crearea grafurilor Dynamo cu Autodesk Assistant în Revit 2027",
            href: "https://help.autodesk.com/view/RVT/2027/ENU/?caas=caas/sfdcarticles/sfdcarticles/Create-Dynamo-graphs-with-Autodesk-Assistant-in-Revit-2027-3.html",
          },
        ],
      },
      {
        heading: "Ce s-a schimbat în Revit 2027.3",
        paragraphs: [
          "În documentația Autodesk datată 23 septembrie 2026, schimbarea este descrisă astfel: în versiunea inițială Revit 2027, Assistant putea oferi îndrumare din Help despre grafuri Dynamo, dar nu putea genera graful propriu-zis. Începând cu Revit 2027.3 și Dynamo 4.2.x, poate lucra direct cu spațiul Dynamo pentru a crea sau modifica grafuri pornind de la o cerere în limbaj natural.",
          "Documentația Autodesk folosește ca exemplu redenumirea tuturor vederilor de plan cu prefixul „AR_”. Graful rezultat rămâne la vedere, astfel încât poți inspecta nodurile, rafina pașii și valida automatizarea înainte de rulare. Autodesk precizează că nu este necesară instalarea separată a DynamoMCP.",
        ],
        links: [
          {
            label: "Autodesk Support: capabilități, pași și limite pentru Assistant în Dynamo",
            href: "https://help.autodesk.com/view/RVT/2027/ENU/?caas=caas/sfdcarticles/sfdcarticles/Create-Dynamo-graphs-with-Autodesk-Assistant-in-Revit-2027-3.html",
          },
          {
            label: "Autodesk: noutățile Dynamo 4.2.1",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-WhatsNew/files/GUID-ECD5B134-5A8A-4223-9DBA-565D708A4F47.htm",
          },
        ],
      },
      {
        heading: "Verifică versiunile și accesul înainte să începi",
        paragraphs: [
          "Înainte să formulezi cererea, verifică instalarea efectivă. Funcția descrisă de Autodesk cere Revit 2027.3 sau o versiune ulterioară compatibilă și Dynamo for Revit 4.2.x sau o versiune ulterioară. Interfața Autodesk Assistant și funcțiile AI pot varia în funcție de regiune.",
        ],
        table: {
          head: ["Verificare", "Cerință documentată"],
          rows: [
            ["Revit", "Revit 2027.3 sau o versiune ulterioară compatibilă."],
            ["Dynamo", "Dynamo for Revit 4.2.x sau mai recent."],
            [
              "Conexiune",
              "Este necesar acces la rețea; Assistant nu funcționează când Dynamo este setat pe NoNetworkMode.",
            ],
            [
              "Pachete externe",
              "Assistant poate folosi nodurile pachetelor deja instalate, dar nu poate instala sau actualiza pachete.",
            ],
          ],
        },
        links: [
          {
            label: "Autodesk Support: cerințe și limitări",
            href: "https://help.autodesk.com/view/RVT/2027/ENU/?caas=caas/sfdcarticles/sfdcarticles/Create-Dynamo-graphs-with-Autodesk-Assistant-in-Revit-2027-3.html",
          },
        ],
      },
      {
        heading: "Un test MEP util: nomenclatura vederilor",
        paragraphs: [
          "Redenumirea vederilor este exemplul oficial Autodesk și poate deveni un test mic pentru standardul unui birou MEP. În loc să pornești pe proiectul activ, duplică fișierul de test și stabilește dinainte ce vederi trebuie incluse, ce prefix cere standardul și ce nume trebuie păstrate neschimbate.",
          "O cerere-pilot poate suna astfel: „În această copie, pregătește un graf care adaugă prefixul convenit numai vederilor de plan MEP care nu îl au deja. Păstrează restul numelui și exclude celelalte vederi. Arată-mi selecția și pașii grafului înainte să îl rulezi.” Este un scenariu de test propus aici, nu un rezultat verificat de NOD BIM și nici un exemplu garantat de Autodesk pentru nomenclatura MEP.",
          "Dacă Assistant nu identifică exact vederile cerute sau nu poate exprima regula de denumire în noduri ușor de inspectat, oprește testul și clarifică selecția. Nu compensa o regulă ambiguă printr-o rulare pe toate vederile proiectului.",
        ],
      },
      {
        heading: "Ce verifici în graf și după rulare",
        paragraphs: [
          "Autodesk recomandă revizuirea și validarea fluxurilor generate de AI înainte de folosirea în producție. Pentru testul de nomenclatură, criteriile de acceptare trebuie stabilite de birou înainte de execuție:",
        ],
        list: [
          "Graful selectează numai vederile prevăzute de standard și exclude vederile arhitecturale sau alte categorii care nu fac parte din test.",
          "Prefixul nu se dublează la vederile care îl au deja, iar restul numelui rămâne intact.",
          "Poți urmări în graful editabil ce valori sunt citite și ce parametri sunt modificați.",
          "După rulare, compari lista de nume înainte și după și confirmi fiecare diferență în modelul de test.",
          "Abia după verificarea rezultatului decizi dacă graful poate fi refolosit într-un flux controlat de birou.",
        ],
        note: "Criteriile de mai sus sunt o metodă de verificare propusă pentru pilotul MEP. Autodesk nu certifică prin generarea grafului că regulile interne ale unui birou au fost înțelese corect.",
        links: [
          {
            label:
              "Autodesk Support: graful rămâne editabil și trebuie testat înainte de producție",
            href: "https://help.autodesk.com/view/RVT/2027/ENU/?caas=caas/sfdcarticles/sfdcarticles/Create-Dynamo-graphs-with-Autodesk-Assistant-in-Revit-2027-3.html",
          },
        ],
      },
      {
        heading: "Unde se oprește automatizarea",
        paragraphs: [
          "Assistant poate explica și depana grafuri, conecta noduri, manipula date și construi geometrie. Aceste capabilități accelerează pregătirea unei automatizări; nu confirmă dacă soluția HVAC, termică sau electrică este corectă pentru proiect și nu înlocuiesc verificarea proiectantului responsabil.",
          "Păstrează graful într-o copie de test până când logica, selecția și rezultatul sunt clare. Dacă automatizarea folosește noduri din pachete externe, acestea trebuie să fie deja instalate. Conexiunea la rețea și disponibilitatea funcției în regiunea utilizatorului sunt și ele condiții reale, nu detalii de ignorat.",
        ],
        links: [
          {
            label: "Autodesk: capabilitățile Assistant în Dynamo 4.2.1",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-WhatsNew/files/GUID-ECD5B134-5A8A-4223-9DBA-565D708A4F47.htm",
          },
          {
            label: "Autodesk Support: validare, rețea și pachete instalate",
            href: "https://help.autodesk.com/view/RVT/2027/ENU/?caas=caas/sfdcarticles/sfdcarticles/Create-Dynamo-graphs-with-Autodesk-Assistant-in-Revit-2027-3.html",
          },
        ],
      },
      {
        heading: "Ce înseamnă noutatea pentru un set de planșe MEP",
        paragraphs: [
          "Pentru un birou de proiectare, valoarea nu este „AI în Revit” în abstract, ci timpul și controlul asupra unei sarcini repetitive concrete. Începe cu un singur flux cu reguli explicite, număr mic de vederi și rezultat ușor de comparat. Dacă pilotul economisește pași fără să ascundă modificările, poate fi documentat și repetat de echipă; dacă regulile rămân ambigue, automatizarea nu este încă pregătită pentru modelul de producție.",
          "NOD BIM poate pregăti modelare și documentație Revit MEP pe baza soluției și informațiilor furnizate de proiectant. Serviciul nu include proiectarea instalațiilor, calcule, validarea de specialitate sau semnarea proiectului.",
        ],
        links: [
          {
            label: "Modelare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "revit-2026-5-1-net10-checklist-addin-mep",
    title: "Revit 2026.5.1 înainte de predarea planșelor MEP: verifică add-in-urile și exportul",
    metaTitle: "Revit 2026.5.1 și .NET 10: checklist MEP",
    description:
      "Revit 2026.5 a trecut la .NET 10, iar suportul Microsoft pentru .NET 8 și .NET 9 se încheie la 10 noiembrie 2026. Verifică add-in-urile și exportul MEP înainte de actualizare.",
    date: "2026-11-06",
    readingTime: 7,
    tags: ["Revit MEP", "Revit 2026", ".NET 10", "Add-in Revit", "Predare BIM"],
    sections: [
      {
        paragraphs: [
          "Dacă un model Revit MEP este aproape de predare, actualizarea stației poate afecta un pas practic: încărcarea unui add-in folosit la verificarea modelului, organizarea planșelor sau export. Autodesk a trecut Revit 2026 la .NET 10 în versiunea 2026.5; actualizarea 2026.5.1, lansată la 27 octombrie 2026, este cumulativă și include această tranziție.",
          "Microsoft încheie suportul pentru .NET 8 și .NET 9 la 10 noiembrie 2026. Aceasta este o dată de suport pentru platformele .NET, nu o garanție că un anumit add-in va eșua sau că un model Revit va deveni inaccesibil. Verifică versiunea Revit și instrumentele folosite înainte să actualizezi stația pe care se finalizează documentația.",
        ],
        links: [
          {
            label: "Autodesk: cerințe Revit pentru tranziția la .NET 10",
            href: "https://help.autodesk.com/view/RVT/2025/ENU/?caas=caas/sfdcarticles/sfdcarticles/Revit--Requirements-for-products-affected-by-the-Microsoft--NET-10-transition.html",
          },
          {
            label: "Microsoft Lifecycle: datele de suport pentru .NET",
            href: "https://learn.microsoft.com/en-us/lifecycle/products/microsoft-net-and-net-core",
          },
        ],
      },
      {
        heading: "Identifică runtime-ul după versiunea Revit",
        paragraphs: [
          "Verifică versiunea și build-ul din Help > About; anul din numele produsului nu este suficient pentru a alege varianta unui add-in. Autodesk indică .NET 10 pentru Revit 2026.5 și versiunile ulterioare, iar cerințele de sistem listează .NET 8 pentru versiunile anterioare din seria 2026.",
          "Revit 2026.5.1 afișează build-ul 26.5.10.38. Tranziția a început în 2026.5, nu în 2026.5.1; update-ul .5.1 este cumulativ.",
        ],
        table: {
          head: ["Versiune Revit", "Runtime documentat", "Verificare"],
          rows: [
            [
              "Revit 2026.4.2 și versiunile anterioare din seria 2026",
              ".NET 8",
              "Folosește varianta add-in-ului compatibilă cu versiunea instalată.",
            ],
            [
              "Revit 2026.5 / 2026.5.1",
              ".NET 10",
              "Verifică suportul add-in-urilor pentru .NET 10.",
            ],
            ["Revit 2027", ".NET 10", "Runtime-ul .NET 10 este inclus în Revit 2027."],
          ],
        },
        links: [
          {
            label: "Autodesk Revit 2026.5.1: note de lansare și build",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitReleaseNotes/files/2026updates/RevitReleaseNotes_2026updates_2026_5_1_html.html",
          },
          {
            label: "Autodesk: cerințe de sistem Revit 2026 și .NET",
            href: "https://help.autodesk.com/view/RVT/2026/ENU/?caas=caas/sfdcarticles/sfdcarticles/System-requirements-for-Revit-2026-products.html",
          },
          {
            label: "Autodesk: migrarea Revit 2027 la .NET 10",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-WhatsNew/files/GUID-8D7A4715-EAF8-4BD1-BE78-061F900D0BCE.htm",
          },
        ],
      },
      {
        heading: "Compatibilitatea add-in-urilor nu este universală",
        paragraphs: [
          "Autodesk spune că tranziția nu schimbă API-ul produselor desktop: se schimbă runtime-ul de la .NET 8 la .NET 10. Add-in-urile existente ar trebui în general să continue să funcționeze; cele afectate de schimbări de runtime pot necesita recompilare și retargetare la .NET 10. Nu presupune nici că toate add-in-urile se vor defecta, nici că fiecare combinație a fost deja verificată pentru stația ta.",
          "Pentru unele add-in-uri Autodesk există versiuni separate. Autodesk identifică varianta .NET 8 prin „Legacy”, iar pe cea .NET 10 prin „2026.5” sau „2025.5”. Pentru add-in-uri terțe ori dezvoltate intern, verifică suportul la autor. Dacă Revit se închide sau un instrument nu se încarcă, izolează problema într-un mediu de test înainte de a-l reactiva pe stația de producție.",
        ],
        list: [
          "Inventariază add-in-urile folosite la verificarea modelului, pregătirea planșelor și exportul livrabilelor.",
          "Notează versiunea fiecăruia și confirmă explicit suportul pentru Revit 2026.5 / .NET 10.",
          "Verifică dacă un add-in Autodesk are variante marcate „Legacy” și „2026.5”.",
          "Nu instala varianta .NET 10 pe Revit 2026.4 presupunând că versiunile sunt interschimbabile.",
        ],
        links: [
          {
            label: "Autodesk Developer Blog: actualizarea .NET 10 pentru produsele desktop",
            href: "https://blog.autodesk.io/autodesk-desktop-products-2025-2026-net-10-updates/",
          },
          {
            label: "Autodesk: variantele .NET 8 și .NET 10 pentru add-in-uri Revit",
            href: "https://help.autodesk.com/view/RVT/2025/ENU/?caas=caas/sfdcarticles/sfdcarticles/Revit--Requirements-for-products-affected-by-the-Microsoft--NET-10-transition.html",
          },
        ],
      },
      {
        heading: "Ce s-a reparat pentru fluxurile MEP în 2026.5.1",
        paragraphs: [
          "Notele Autodesk includ două remedieri practice pentru MEP: editarea circuitelor pe modele cu sisteme electrice mari are performanță îmbunătățită, iar în anumite vederi cu MEP Hidden lines a fost corectată lipsa conturului exterior al unei conducte, al unui canal sau al unui fir la imprimare ori export vectorial, când era paralel cu un element aflat la altă înălțime și în interiorul distanței specificate.",
          "Remedierea nu înseamnă că fiecare proiect va avea o diferență vizibilă. Dacă editarea circuitelor sau această configurație de vedere face parte din predarea ta, compară un rezultat reprezentativ înainte și după update și confirmă-l față de cerința proiectului.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026.5.1: remedieri pentru circuite și MEP Hidden lines",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitReleaseNotes/files/2026updates/RevitReleaseNotes_2026updates_2026_5_1_html.html",
          },
        ],
      },
      {
        heading: "Checklist înainte de rollout",
        paragraphs: [
          "Testează actualizarea pe o stație pilot și pe o copie de model pregătită conform procedurii biroului. 2026.5.1 nu poate fi dezinstalat pentru a readuce instalarea Revit la starea anterioară update-ului, deci aprobă rollout-ul numai după ce fluxurile necesare au trecut testul.",
        ],
        list: [
          "Înregistrează build-ul Revit și add-in-urile folosite la livrare.",
          "Instalează update-ul și versiunile de add-in confirmate pentru stația pilot.",
          "Deschide copia modelului și verifică încărcarea add-in-urilor și disponibilitatea comenzilor necesare.",
          "Dacă editarea circuitelor intră în flux, verifică un model care conține sistemele relevante.",
          "Exportă o planșă MEP reprezentativă în PDF și inspectează liniile, mai ales când folosești MEP Hidden lines și export vectorial.",
          "Dacă folosești Navisworks 2026, verifică perechea documentată de Autodesk: Navisworks 2026.3 și Revit Interoperability 2026.5 sau o versiune ulterioară.",
          "Notează build-ul, add-in-urile verificate și rezultatul pilotului înainte să actualizezi celelalte stații.",
        ],
        links: [
          {
            label: "Autodesk: compatibilitatea Revit Interoperability și Navisworks",
            href: "https://help.autodesk.com/view/RVT/2025/ENU/?caas=caas/sfdcarticles/sfdcarticles/Revit--Requirements-for-products-affected-by-the-Microsoft--NET-10-transition.html",
          },
          {
            label: "Autodesk Revit 2026.5.1: nota privind dezinstalarea",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitReleaseNotes/files/2026updates/RevitReleaseNotes_2026updates_2026_5_1_html.html",
          },
        ],
      },
      {
        heading: "Documentația MEP rămâne legată de soluția proiectantului",
        paragraphs: [
          "Compatibilitatea stației și testarea add-in-urilor țin de mediul software; nu confirmă soluția de instalații. NOD BIM poate pregăti modelare și documentație Revit MEP pe baza soluției și informațiilor furnizate de proiectant. Proiectarea, calculele, verificarea de specialitate și semnătura rămân responsabilitatea proiectantului autorizat.",
        ],
        links: [
          {
            label: "Modelare și documentație Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "dwg-legat-revit-mep-vizibilitate-straturi",
    title:
      "DWG-ul legat nu apare corect în planul Revit MEP? Verifică vederea, straturile și poziția",
    metaTitle: "DWG în Revit MEP: verifică vizibilitatea și poziția",
    description:
      "Un checklist pentru fundalurile DWG care lipsesc dintr-o vedere Revit MEP, au straturi absente, scară greșită sau poziție neașteptată.",
    date: "2026-11-05",
    readingTime: 7,
    tags: ["Revit MEP", "DWG", "Legături CAD", "Coordonare BIM"],
    sections: [
      {
        paragraphs: [
          "Un DWG folosit ca fundal pentru documentația MEP poate lipsi dintr-un plan, poate afișa numai o parte din desen sau poate apărea la o scară ori într-o poziție neașteptată. Aceste simptome au verificări diferite: identifică mai întâi vederea în care a fost plasat fișierul, apoi straturile încărcate, unitățile și regula de poziționare.",
          "Ghidul tratează legătura CAD ca referință pentru modelare și documentare. Un fundal DWG nu confirmă soluția de proiectare, calculele de instalații sau conformitatea tehnică.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: legarea unui fișier CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitLT-Model/files/GUID-5A021344-77C9-449B-8428-EA5C8B786E09.htm",
          },
          {
            label: "Autodesk Revit 2026: importarea și legarea fișierelor CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-630EC38E-37FE-41BC-8369-2238825BF4F6.htm",
          },
        ],
      },
      {
        heading: "Confirmă dacă DWG-ul a fost legat în vederea așteptată",
        paragraphs: [
          "Selectează DWG-ul în vederea în care ar trebui să apară și verifică proprietățile instanței. Opțiunea „Current view only” limitează legătura la vederea curentă; fișierul introdus astfel nu apare automat în celelalte vederi. Dacă desenul lipsește doar dintr-un plan sau dintr-o secțiune, verifică această opțiune și vederea în care a fost plasat.",
          "Pentru o referință folosită în mai multe vederi 2D, verifică dacă DWG-ul a fost legat fără limitarea la vederea curentă. Înainte să îl adaugi din nou, stabilește dacă trebuie să apară în mai multe vederi sau numai pe planșa respectivă.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: opțiunile de import și legare CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-D184A004-D0BF-44D1-9C02-99480B129CAD.htm",
          },
        ],
      },
      {
        heading: "Verifică dacă straturile necesare au fost încărcate",
        paragraphs: [
          "La legare, Revit permite încărcarea tuturor straturilor, numai a celor vizibile sau a unei selecții. Dacă straturile arhitecturale ori de instalații necesare nu apar, verifică opțiunea aleasă la inserare și confirmă în DWG că geometria se află pe straturile așteptate.",
          "Dacă legătura a fost creată cu straturile vizibile sau cu o selecție specificată, reîncărcarea fișierului nu adaugă straturile omise la prima legare. Pentru a include altele, Autodesk indică eliminarea legăturii și reluarea ei cu selecția potrivită. Înainte de această schimbare, notează setările de plasare și verifică efectul în vederea de lucru.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: opțiunile pentru straturi la import și legare",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-D184A004-D0BF-44D1-9C02-99480B129CAD.htm",
          },
          {
            label: "Autodesk Revit 2026: referință pentru importul și legarea CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-8B4759B9-4E81-4980-AF92-20F1D64D1A03.htm",
          },
        ],
      },
      {
        heading: "Compară unitățile DWG cu unitatea aleasă în Revit",
        paragraphs: [
          "O scară vizibil greșită poate proveni din unitățile desenului sau din unitatea aleasă la import și legare. Verifică unitățile declarate în fișierul DWG și compară-le cu opțiunea din Revit. Dacă unitatea este stabilită prin standardul proiectului, selecteaz-o explicit; folosește detectarea automată numai când este potrivită sursei primite.",
          "Nu corecta dimensiunea prin redimensionări succesive înainte să afli dacă fișierul sursă este desenat în milimetri, centimetri, metri sau altă unitate. O scalare manuală poate ascunde nepotrivirea și poate afecta verificările ulterioare.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: unități și opțiuni de import/legare CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-D184A004-D0BF-44D1-9C02-99480B129CAD.htm",
          },
        ],
      },
      {
        heading: "Alege poziționarea în funcție de coordonatele convenite",
        paragraphs: [
          "Opțiunea de poziționare stabilește relația dintre geometria CAD și modelul gazdă. „Auto - Origin to Origin” aliniază originea WCS a fișierului CAD cu originea internă Revit. „Auto - Center to Center” folosește centrele cutiilor geometriei vizibile în vederea activă; poate fi util când originea sursei nu este cunoscută, dar centrul calculat se poate schimba dacă se modifică extinderea geometriei. Coordonatele partajate sunt potrivite când echipa a convenit deja aceeași poziție între fișiere.",
          "Dacă DWG-ul apare într-un loc neașteptat, confirmă regula de coordonate agreată pentru proiect și opțiunea folosită la legare. Nu muta desenul după un reper ales doar vizual atunci când poziționarea trebuie să respecte coordonatele partajate.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: poziționarea geometriei CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-C922A152-0A30-4E27-BED2-BCE9FF2E5E30.htm",
          },
        ],
      },
      {
        heading: "Folosește simptomele pentru a restrânge verificarea",
        table: {
          head: ["Simptom", "Verificare inițială"],
          rows: [
            [
              "DWG-ul lipsește din alte vederi",
              "Verifică dacă a fost legat cu „Current view only”.",
            ],
            [
              "Unele categorii de desen lipsesc",
              "Verifică straturile alese la legare; reîncărcarea nu readaugă straturile omise.",
            ],
            [
              "Desenul apare prea mare sau prea mic",
              "Compară unitățile DWG cu unitatea setată în Revit.",
            ],
            ["Desenul apare deplasat", "Verifică metoda de poziționare și coordonatele convenite."],
            [
              "Este necesară o revizie DWG",
              "Verifică starea și calea din Manage Links; reîncarcă versiunea salvată când sursa a fost actualizată.",
            ],
          ],
        },
        paragraphs: [
          "Manage Links arată starea legăturii și calea salvată a fișierului. Aceste verificări izolează cauza probabilă, dar nu înlocuiesc confirmarea reviziei și coordonatelor de către echipa care furnizează sursa.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: administrarea legăturilor CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-630EC38E-37FE-41BC-8369-2238825BF4F6.htm",
          },
          {
            label: "Autodesk Revit 2026: Manage Links Dialog",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-06B93886-3D55-4967-ABE2-4B6B262663CD.htm",
          },
        ],
      },
      {
        heading: "Păstrează referința și predarea verificabile",
        paragraphs: [
          "Când sunt așteptate revizii ale DWG-ului, legarea păstrează o referință externă pe care o poți administra și reîncărca. Autodesk descrie legarea drept potrivită când trebuie menținută conexiunea cu fișierul; importarea este o alegere diferită și nu oferă același flux de actualizare prin reîncărcarea legăturii.",
          "La predare, consemnează fișierul sursă și revizia primită, vederea sau vederile în care se folosește, straturile relevante, unitățile și regula de poziționare agreată. Dacă sursa se schimbă, aceste informații ajută la compararea noii versiuni și la confirmarea rezultatului în documentație.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: despre importarea și legarea CAD",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-630EC38E-37FE-41BC-8369-2238825BF4F6.htm",
          },
        ],
      },
      {
        heading: "Modelare și documentare pe baza surselor furnizate",
        paragraphs: [
          "Pentru pregătirea unui model Revit MEP și a planșelor, NOD BIM poate lucra pe baza fișierelor și indicațiilor tehnice furnizate, cu referința DWG documentată potrivit setărilor convenite. Activitatea de modelare și documentare rămâne separată de proiectarea instalațiilor, calcule, verificarea de specialitate și semnarea documentației.",
        ],
        links: [{ label: "Servicii Revit MEP", href: "/revit-mep" }],
      },
    ],
  },
  {
    slug: "proprietati-revit-mep-blocate-view-template",
    title: "Proprietățile unei vederi Revit MEP sunt blocate? Verifică View Template",
    metaTitle: "Proprietăți Revit MEP blocate: verifică View Template",
    description:
      "Află de ce o proprietate Revit apare gri, când modifici View Template-ul și când îl elimini sau aplici doar setările pentru o singură vedere.",
    date: "2026-11-04",
    readingTime: 6,
    tags: ["Revit MEP", "View Template", "Vederi Revit", "Planșe MEP"],
    sections: [
      {
        paragraphs: [
          "Într-o vedere Revit MEP, o proprietate afișată cu gri nu indică neapărat o eroare a fișierului. O cauză posibilă este că vederea este controlată de un View Template. Înainte să schimbi setările sau să refaci vederea, verifică proprietatea View Template și ce parametri include.",
          "Diferența contează când pregătești mai multe planuri, secțiuni sau vederi de documentație: o modificare făcută în template-ul atribuit poate ajunge și în celelalte vederi care depind de el.",
        ],
      },
      {
        heading: "Identifică vederea și proprietatea care nu se poate edita",
        paragraphs: [
          "Selectează vederea din Project Browser sau din Properties Palette și notează proprietatea care apare blocată. Verifică mai întâi dacă setarea vizată este controlată de View Template.",
          "Nu schimba imediat template-ul doar pentru a face activ un câmp. Confirmă că lucrezi pe vederea și proprietatea care trebuie corectate, mai ales când setul conține planuri pentru discipline sau scopuri diferite.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: View Properties",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitLT-DocumentPresent/files/GUID-8BEBCEF0-CE2C-4635-8C7C-9D03503C0B79.htm",
          },
          {
            label: "Autodesk: Cannot Change a View Property",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitLT-Troubleshoot/files/GUID-3FD6E8C6-AA45-4A46-814C-859278455FD9.htm",
          },
        ],
      },
      {
        heading: "Verifică dacă template-ul controlează acea proprietate",
        paragraphs: [
          "Deschide setările View Template și consultă lista View Properties. Coloana Include arată ce proprietăți sunt preluate de template. Dacă proprietatea vizată este inclusă, template-ul o controlează; poți modifica valoarea acolo sau poți elimina acea proprietate din setul controlat.",
          "Proprietățile excluse din template nu sunt suprascrise la aplicare, deci pot rămâne specifice fiecărei vederi. Alege această variantă numai dacă standardul proiectului permite diferențe între vederi.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: creează și configurează un View Template",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitLT-Customize/files/GUID-A84B0E96-DD75-4D3E-AB24-C723839873FD.htm",
          },
        ],
      },
      {
        heading: "Alege unde trebuie să se aplice corectura",
        paragraphs: [
          "Dacă setarea trebuie să fie consecventă în toate vederile asociate, modifică template-ul atribuit și verifică impactul înainte de confirmare. Autodesk precizează că o schimbare în template poate afecta și celelalte vederi dependente de el.",
          "Dacă vederea are nevoie de o setare locală, verifică dacă proprietatea poate fi scoasă din Include. Poți și să alegi None la View Template: vederea păstrează setările curente, dar nu va mai primi modificările viitoare ale template-ului.",
          "După o schimbare locală, compară vederea cu planșele similare. O abatere intenționată trebuie să fie clară pentru persoana care verifică setul.",
        ],
        links: [
          {
            label: "Autodesk: opțiuni când o proprietate de vedere este blocată",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitLT-Troubleshoot/files/GUID-3FD6E8C6-AA45-4A46-814C-859278455FD9.htm",
          },
        ],
      },
      {
        heading: "Nu confunda Apply cu Assign",
        paragraphs: [
          "Apply Template Properties to Current View copiază setările template-ului în vederea selectată, dar nu atribuie acel template ca proprietate a vederii. Modificările viitoare ale template-ului nu se transmit automat acelei vederi.",
          "Assign leagă vederea de template. Modificările ulterioare ale proprietăților controlate se aplică vederilor asociate. Folosește Apply pentru o aplicare punctuală și Assign când vederea trebuie să urmeze standardul comun al proiectului.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: Apply a View Template",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Customize/files/GUID-DA062846-32C9-4FFF-9BC1-BBB548868ACA.htm",
          },
        ],
      },
      {
        heading: "Verifică și regula pentru vederile nou create",
        paragraphs: [
          "Un tip de vedere poate avea un View Template configurat pentru vederile noi. Verifică și opțiunea New views are dependent on template: ea stabilește dacă template-ul este atribuit vederilor noi și dacă modificările ulterioare se transmit la acestea.",
          "Această verificare ajută când vederile noi primesc setări diferite de cele existente sau când schimbările de standard nu ajung la toate vederile așteptate.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: View Type Properties",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-7A68686B-2DA4-4ED0-AEF5-6BFBCDA93C89.htm",
          },
        ],
      },
      {
        heading: "Checklist înainte să predai planșele MEP",
        paragraphs: [
          "Înainte să închizi o rundă de corecturi, verifică setările în contextul întregului set de documentație:",
        ],
        list: [
          "Numele vederii și template-ul atribuit.",
          "Proprietatea blocată și dacă este inclusă în template.",
          "Dacă modificarea este comună mai multor vederi sau doar locală.",
          "Dacă a fost folosit Apply sau Assign și ce se așteaptă la reviziile următoare.",
          "Vederile nou create și regula template-ului din tipul lor.",
          "Afișarea și tipărirea planurilor și secțiunilor relevante pe planșe.",
        ],
        note: "Un View Template organizează proprietățile și grafica vederii; nu verifică soluția tehnică, calculele sau dimensionarea instalației.",
      },
      {
        heading: "Ai nevoie de corecturi în documentația Revit MEP?",
        paragraphs: [
          "Pentru o preluare clară, trimite fișierul RVT sau planurile de referință, vederea vizată, template-ul și setarea care trebuie schimbată. NOD BIM poate pregăti modelul și planșele HVAC, termice sau electrice pe baza soluției și a informațiilor furnizate. Proiectarea, calculele și verificarea de specialitate rămân la proiectantul responsabil.",
        ],
        links: [
          {
            label: "Modelare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
          {
            label: "Ce trebuie să conțină un template Revit MEP",
            href: "/blog/template-revit-mep-bun",
          },
        ],
      },
    ],
  },
  {
    slug: "spatii-mep-revit-incaperi-arhitectura",
    title:
      "În Revit MEP, spațiile nu corespund încăperilor din arhitectură? Verifică limitele și fazele",
    metaTitle: "Spații MEP în Revit: verifică limitele și fazele",
    description:
      "Verifică Room Bounding, fazele, limitele verticale și Space Naming când spațiile MEP nu corespund încăperilor din modelul arhitectural legat.",
    date: "2026-11-03",
    readingTime: 7,
    tags: ["Revit MEP", "Spații Revit", "Room Bounding", "Model arhitectural", "Coordonare BIM"],
    sections: [
      {
        paragraphs: [
          "Într-un proiect Revit, încăperile arhitecturale (Rooms) și spațiile MEP (Spaces) sunt componente diferite. Modelul arhitectural poate conține Rooms, iar Spaces se creează în modelul MEP pentru cerințele stabilite de proiect. Dacă numerele, limitele sau vizibilitatea nu se potrivesc, verifică întâi legătura dintre modele, fazele și poziția fiecărui Space.",
          "Pașii de mai jos țin de organizarea modelului și a documentației. Prezența unui Space sau a unui număr preluat din arhitectură nu confirmă dimensionarea instalației ori rezultatul unei analize de sarcini.",
        ],
        links: [
          {
            label: "Autodesk Revit 2027: About Spaces",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-B876A6F6-4091-40CA-ADCD-AA5D0EFC5EE3.htm",
          },
          {
            label: "Autodesk Revit 2026: informații Room/Space între discipline",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-ArchDesign/files/GUID-C58613B6-1792-4273-8F92-0309ABBF2CE8.htm",
          },
        ],
      },
      {
        heading: "Verifică dacă modelul arhitectural poate delimita spațiile",
        paragraphs: [
          "Spaces se află în fișierul gazdă MEP, chiar dacă pereții sau alte elemente de delimitare vin dintr-un model Revit legat. În modelul MEP, selectează linkul arhitectural și verifică în Type Properties opțiunea Room Bounding. Autodesk indică faptul că proprietatea este dezactivată implicit; fără ea, elementele linkului nu delimitează Spaces în gazdă.",
          "Confirmă că ai selectat linkul și revizia așteptate și că elementele arhitecturale relevante trebuie să participe la delimitare. Activarea proprietății nu repară automat un model-sursă cu lipsuri sau cu limite diferite de tema proiectului.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: setează modelul legat ca Room-Bounding",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-7974F425-C353-450A-B4EF-6068EC045D8D.htm",
          },
          {
            label: "Autodesk Revit 2026: Spaces într-un model legat",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-42349A39-EF63-430A-A8EB-866A9B50DF15.htm",
          },
        ],
      },
      {
        heading: "Potrivește faza Space-ului cu încăperea și vederea",
        paragraphs: [
          "Într-un flux cu model arhitectural legat, faza Space-ului trebuie să corespundă fazei Room-ului pe care îl reprezintă. Dacă denumirile fazelor diferă între proiecte, verifică maparea lor. Verifică și faza vederii gazdă: faza Space-ului trebuie să corespundă fazei vederii, iar schimbarea fazei vederii poate face Space-ul să nu mai apară în acea vedere.",
          "Dacă lipsește doar dintr-o anumită planșă, compară mai întâi fazele linkului, Space-ului și vederii. Nu schimba faza proiectului doar pentru a face simbolul vizibil, fără să confirmi starea pe care trebuie să o documenteze planșa.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: faze și Spaces",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-523B69EB-738E-4AC4-991F-B78994A51CCC.htm",
          },
          {
            label: "Autodesk Revit 2026: Spaces într-un model legat",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-42349A39-EF63-430A-A8EB-866A9B50DF15.htm",
          },
        ],
      },
      {
        heading: "Controlează conturul și înălțimea în plan și secțiune",
        paragraphs: [
          "Verifică fiecare zonă într-un plan și într-o secțiune care trece prin ea. În secțiune poți observa dacă limita verticală a Space-ului corespunde nivelului, plafonului sau offsetului cerut și dacă au rămas goluri ori fâșii neacoperite. Autodesk recomandă verificarea limitelor verticale și a contururilor Space-urilor, inclusiv după crearea lor automată.",
          "La coordonarea cu arhitectura, ține cont că Spaces folosesc înălțimea de calcul definită în modelul arhitectural și sunt măsurate față de fața finisată a peretelui. Dacă un Space pare deplasat sau are o arie diferită, confirmă aceste reguli și limitele din plan înainte să corectezi geometria. Spaces se verifică în plan și secțiune; lipsa lor dintr-o vedere 3D nu dovedește singură că lipsesc din model.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: verificarea Spaces în plan și secțiune",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-20A10350-9EC3-4CE9-9533-35B79B3C1DC5.htm",
          },
          {
            label: "Autodesk Revit 2026: limitele unui Space până la nivelul superior",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-0B44335B-1EE7-4FCA-8A3D-AC71C32BB1A9.htm",
          },
          {
            label: "Autodesk Revit 2026: informații Room/Space între discipline",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-ArchDesign/files/GUID-C58613B6-1792-4273-8F92-0309ABBF2CE8.htm",
          },
        ],
      },
      {
        heading: "Preia numele și numerele după ce verifici pozițiile",
        paragraphs: [
          "Instrumentul Space Naming poate atribui spațiilor MEP numele și numerele încăperilor arhitecturale. Poți actualiza numele, numerele sau ambele și poți alege toate nivelurile ori numai nivelurile indicate. Folosește-l după ce ai confirmat că pozițiile și fazele Spaces corespund cerințelor.",
          "Revit raportează Room-ul asociat Space-ului pe baza poziției relative, nu printr-o legătură către un ID unic al Room-ului. Mai multe Spaces pot raporta identitatea aceluiași Room. De aceea, un nume copiat corect nu este suficient ca dovadă că spațiul ocupă conturul sau nivelul dorit.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: atribuie nume din modelul arhitectural",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-8EC27F94-BFDC-42D1-B3B8-7FA750F4F39A.htm",
          },
          {
            label: "Autodesk Revit 2026: informații Room/Space între discipline",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-ArchDesign/files/GUID-C58613B6-1792-4273-8F92-0309ABBF2CE8.htm",
          },
        ],
      },
      {
        heading: "Reverifică spațiile după o revizie arhitecturală",
        paragraphs: [
          "O schimbare în modelul arhitectural nu șterge automat Spaces din modelul MEP. Unele pot rămâne fără contur, redundante sau ambigue. Confirmă ce revizie a linkului este încărcată, actualizează legătura conform fluxului biroului și verifică din nou conturul și fazele în plan și secțiune.",
          "Într-un flux cu modele legate în ambele direcții, Autodesk notează că modificările nu se propagă automat; modelul MEP poate necesita deschidere, salvare și reîncărcarea legăturii pentru a reflecta schimbările arhitecturale. Păstrează separat lista reviziilor și criteriul folosit pentru acceptarea documentației.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: Spaces într-un model legat",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-42349A39-EF63-430A-A8EB-866A9B50DF15.htm",
          },
          {
            label: "Autodesk Revit 2026: informații Room/Space între discipline",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-ArchDesign/files/GUID-C58613B6-1792-4273-8F92-0309ABBF2CE8.htm",
          },
        ],
      },
      {
        heading: "Checklist pentru preluarea modelului MEP",
        paragraphs: [
          "Înainte de modelare sau de refacerea documentației, confirmă împreună cu biroul care furnizează modelul arhitectural:",
        ],
        list: [
          "Fișierul RVT, versiunea și revizia arhitecturală care trebuie folosite.",
          "Nivelurile și corespondența fazelor între modelul arhitectural, modelul MEP și vederi.",
          "Elementele care definesc limitele și dacă linkul trebuie să fie Room-Bounding.",
          "Limitele verticale, înălțimea de calcul și eventualele spații separate care trebuie reprezentate.",
          "Regulile de nume și numerotare, plus nivelurile pe care se aplică Space Naming.",
          "Planul sau secțiunea de referință și fișierele de predare cerute: RVT, DWG și/sau PDF.",
        ],
        note: "Modelarea urmează tema și informațiile tehnice furnizate. Spațiile și listele din Revit nu înlocuiesc proiectarea, calculul sau verificarea de specialitate, care rămân la proiectantul responsabil.",
      },
      {
        heading: "Predă modelul după criterii clare",
        paragraphs: [
          "Când ai nevoie de modelare și planșe Revit MEP pe baza unui proiect arhitectural existent, trimite fișierul-sursă, revizia, faza și regulile de documentare înainte de începere. Poți consulta serviciul de modelare Revit MEP și ghidul despre transferul standardelor de proiect Revit MEP.",
        ],
        links: [
          {
            label: "Modelare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
          {
            label: "Transferul standardelor de proiect Revit MEP",
            href: "/blog/standarde-proiect-revit-mep-transfer",
          },
        ],
      },
    ],
  },
  {
    slug: "predare-revit-mep-ifc-setari-export",
    title: "Predarea unui model Revit MEP în IFC: ce verifici înainte de export",
    metaTitle: "Predare Revit MEP în IFC: checklist de export",
    description:
      "Checklist pentru exportul unui model Revit MEP în IFC: setul de export, linkurile, proprietățile, coordonatele și verificarea fișierului în aplicația destinatarului.",
    date: "2026-11-02",
    readingTime: 7,
    tags: ["Revit MEP", "IFC", "Predare BIM", "Export model"],
    sections: [
      {
        paragraphs: [
          "IFC este un format de schimb folosit pentru a transmite informații despre model către aplicații care nu lucrează cu fișierul RVT. Exportul nu este doar o conversie de geometrie: setarea aleasă influențează categoriile, proprietățile, linkurile și poziționarea care ajung în fișier.",
          "Înainte să exporți, cere echipei care primește modelul să confirme versiunea IFC, aplicația și scopul schimbului. Un fișier destinat coordonării poate avea alte cerințe decât unul destinat unui flux de transfer al proiectului.",
        ],
      },
      {
        heading: "1. Confirmă versiunea IFC și scopul schimbului",
        paragraphs: [
          "Nu alege automat cea mai nouă versiune din listă. Notează ce versiune IFC și ce Exchange Requirement acceptă aplicația destinatarului. Dacă proiectul cere IFC4 Reference View pentru MEP, verifică în Revit dacă opțiunea este disponibilă: Autodesk indică suport pentru Revit 2025–2027 după instalarea celor mai recente actualizări și a IFC add-in-ului necesar. Din Revit 2026 este disponibilă și IFC4x3 ADD2 Reference View.",
          "Confirmă dacă fișierul este un model de referință pentru coordonare sau dacă pachetul de predare cere alte informații. Nu presupune că o alegere potrivită pentru un proiect poate fi reutilizată fără verificare în altul.",
        ],
        links: [
          {
            label: "Autodesk Support — compatibilitatea IFC MVD pentru MEP în Revit",
            href: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Compatibility-and-availability-of-IFC-with-the-Revit-Model-View-Definition-MVD-for-MEP.html",
          },
          {
            label: "Autodesk Revit 2026 — Export a Model to IFC",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-14037C31-EBAD-41A8-9099-E6DD65BB626E.htm",
          },
        ],
      },
      {
        heading: "2. Folosește un set de export identificabil",
        paragraphs: [
          "În dialogul Export IFC poți modifica In-Session Setup pentru exportul curent. Autodesk precizează că modificările acestui set temporar nu se păstrează între sesiuni. Dacă proiectul va fi exportat repetat, creează sau duplică un set numit și confirmă că echipa folosește setul convenit.",
          "Înainte de export, notează numele setului, versiunea IFC și opțiunile specifice proiectului. După export, păstrează și fișierul de log produs de Revit: ajută la urmărirea rezultatului operației.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 — Customize the IFC Setup",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-587E3CB5-CA76-4F06-B8E6-08F0C71945F6.htm",
          },
          {
            label: "Autodesk Revit 2026 — Export a Model to IFC",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-14037C31-EBAD-41A8-9099-E6DD65BB626E.htm",
          },
        ],
      },
      {
        heading: "3. Verifică maparea categoriilor",
        paragraphs: [
          "Setarea de category mapping stabilește ce IFC Class și Predefined Type se asociază categoriilor Revit. Dacă destinatarul are cerințe proprii pentru anumite categorii sau familii, confirmă maparea înainte de export; nu atribui o clasă doar pentru a elimina o avertizare.",
          "Păstrează tabelul de mapare al proiectului și orice modificare convenită. Un export care se deschide nu confirmă singur că elementele au ajuns în clasele cerute.",
        ],
        links: [
          {
            label: "Autodesk Revit 2025 — IFC Export Setup Options",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-E029E3AD-1639-4446-A935-C9796BC34C95.htm",
          },
          {
            label: "Autodesk Revit 2026 — Manage IFC Export Mapping Settings",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-15D37541-CEAD-4797-9B6E-5267534CC2C0.htm",
          },
        ],
      },
      {
        heading: "4. Stabilește ce proprietăți trebuie să ajungă în fișier",
        paragraphs: [
          "Export Setup include opțiuni separate pentru proprietățile Revit, IFC common property sets, cantități de bază, schedule-uri exportate ca property sets și proprietăți definite de utilizator. Cere lista câmpurilor necesare și verifică numele parametrilor în model înainte să configurezi exportul.",
          "Începând cu Revit 2026.3, Autodesk documentează o interfață pentru maparea parametrilor la IFC property sets. Versiunile anterioare folosesc fișiere text pentru seturile de proprietăți definite de utilizator. Notează versiunea Revit și metoda de mapare, ca să nu presupui că setările pot fi replicate identic pe o instalare mai veche.",
        ],
        links: [
          {
            label: "Autodesk Revit 2025 — IFC Export Setup Options",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-E029E3AD-1639-4446-A935-C9796BC34C95.htm",
          },
          {
            label: "Autodesk Revit LT 2027 — Export User Defined Properties to IFC",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/RevitLT-DocumentPresent/files/GUID-0968B3FF-832B-4155-8B36-E848ACC97B95.htm",
          },
        ],
      },
      {
        heading: "5. Decide cum se exportă linkurile și vederea activă",
        paragraphs: [
          "Setările IFC permit omiterea fișierelor legate, exportarea lor ca fișiere IFC separate sau includerea lor în același IFCProject ori IFCSite. Confirmă cu destinatarul dacă modelul arhitectural sau alte linkuri trebuie să fie prezente și în ce formă; nu dubla intenționat geometria fără o cerință clară.",
          "Dacă activezi Export only elements visible in view, exportul depinde de vederea selectată, iar faza acesteia poate controla faza exportată. Autodesk precizează că elementele ascunse temporar cu Temporary Hide/Isolate nu sunt exportate. Verifică vederea și lista de includere înainte să tratezi fișierul ca export complet al modelului.",
        ],
        links: [
          {
            label: "Autodesk Revit 2025 — IFC Export Setup Options",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-E029E3AD-1639-4446-A935-C9796BC34C95.htm",
          },
        ],
      },
      {
        heading: "6. Confirmă coordonatele și spațiile",
        paragraphs: [
          "Setarea Coordinate Base determină modul în care Revit calculează coordonatele de export: opțiunile includ Shared Coordinates, Survey Point, Project Base Point și Internal Origin. Pentru IFC4, documentația listează și setarea Projected Coordinate System Reference. Cere destinatarului baza de coordonate așteptată și verific-o pe modelul exportat.",
          "Dacă sunt cerute spații, stabilește nivelul space boundaries: none, first level sau second level. Autodesk descrie diferențele dintre aceste variante; alegerea trebuie să corespundă livrabilului solicitat.",
        ],
        links: [
          {
            label: "Autodesk Revit 2025 — IFC Export Setup Options",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-E029E3AD-1639-4446-A935-C9796BC34C95.htm",
          },
        ],
      },
      {
        heading: "7. Verifică un export de probă în aplicația destinatarului",
        paragraphs: [
          "Înainte de predarea setului complet, exportă o versiune de probă și verifică împreună cu destinatarul dacă modelul se deschide în aplicația și fluxul convenite. Compară poziționarea, câteva elemente MEP reprezentative, clasele IFC, proprietățile și linkurile cerute. Reține observațiile și actualizează setul de export numai pe baza cerințelor aprobate.",
          "Un checklist de predare poate include:",
        ],
        list: [
          "versiunea Revit și versiunea IFC convenită;",
          "Exchange Requirement și numele setului de export;",
          "categoriile și mapările IFC aprobate;",
          "parametrii și property sets cerute;",
          "baza de coordonate și comportamentul linkurilor;",
          "faza, vederea și spațiile incluse;",
          "fișierul IFC, logul exportului și aplicația folosită la verificare.",
        ],
        links: [
          { label: "Modelare și documentație Revit MEP", href: "/revit-mep" },
          { label: "Trimite datele proiectului pentru evaluare", href: "/contact" },
        ],
        note: "Exportul IFC transmite modelul conform setărilor alese; nu validează soluția de proiectare sau dimensionarea instalațiilor. NOD BIM poate pregăti modelarea și documentația pe baza datelor aprobate; deciziile de proiectare și semnătura rămân la proiectantul responsabil.",
      },
    ],
  },
  {
    slug: "standarde-proiect-revit-mep-transfer",
    title: "Standarde de proiect Revit MEP: ce verifici înainte să le transferi",
    metaTitle: "Transferă standardele Revit MEP cu atenție",
    description:
      "Checklist pentru transferul setărilor Revit între proiecte: ce standarde MEP poți copia, ce tipuri depind unele de altele și ce nu se transferă.",
    date: "2026-11-01",
    readingTime: 6,
    tags: ["Revit MEP", "Standarde BIM", "View Templates", "Predare model"],
    sections: [
      {
        paragraphs: [
          "Când un model Revit MEP trebuie documentat după standardul unui birou, tentația este să copiezi toate setările dintr-un șablon sau dintr-un proiect mai vechi. Transferul poate aduce tipuri și setări utile, dar poate modifica tipuri existente sau poate omite elemente de care planșele au nevoie.",
          "Înainte de transfer, compară proiectul-sursă cu modelul-țintă și stabilește cu responsabilul BIM ce standarde sunt aprobate pentru proiectul curent. Transfer Project Standards copiază setări selectate; nu înlocuiește verificarea proiectului sau aprobarea schimbărilor.",
        ],
      },
      {
        heading: "1. Identifică ce vrei să preiei",
        paragraphs: [
          "Documentația Autodesk enumeră printre elementele transferabile tipuri de familii de sistem, greutăți de linie, materiale, view templates, object styles, setări mecanice, de țevi și electrice, stiluri de adnotare și setări de imprimare. Familiile încărcate nu sunt incluse în transferul standardelor.",
          "Fă o listă scurtă cu standardele necesare pentru scopul lucrării: de exemplu, setări mecanice sau electrice, șabloanele aprobate pentru vederi și configurațiile de imprimare. Nu presupune că selectarea unui șablon de proiect mută automat toate familiile încărcate sau foile.",
        ],
        links: [
          {
            label: "Autodesk Revit — Transfer Project Standards",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-Customize/files/GUID-2A49FE80-1B07-4C95-A0FE-42CE2001F3C2.htm",
          },
        ],
      },
      {
        heading: "2. Pornește transferul din modelul-țintă",
        paragraphs: [
          "Autodesk descrie fluxul astfel: deschide proiectul-sursă și proiectul-țintă, apoi în proiectul-țintă folosește Manage → Settings → Transfer Project Standards. Selectează sursa în câmpul Copy from și alege numai categoriile aprobate.",
          "În loc să folosești Check All din reflex, verifică selecția față de cerințele modelului. Dacă nu știi care proiect este sursa canonică pentru standarde, oprește transferul și cere confirmarea BIM lead-ului înainte să copiezi setări.",
        ],
        links: [
          {
            label: "Autodesk Revit — Transfer standards from a template",
            href: "https://help.autodesk.com/view/RVT/2026/ENU/?caas=caas/sfdcarticles/sfdcarticles/Revit-How-to-transfer-project-standards-from-a-template-to-an-existing-project.html",
          },
        ],
      },
      {
        heading: "3. Păstrează împreună elementele dependente",
        paragraphs: [
          "Unele standarde depind de alte tipuri. Ghidul Autodesk recomandă transferul simultan al view templates și al filtrelor asociate. În mod similar, stilurile de text și de cotare pot depinde de săgeți și de alte tipuri folosite împreună.",
          "Compară întâi setul din sursă cu cel din modelul-țintă. Dacă există șabloane sau filtre cu aceleași nume, nu le șterge și nu le suprascrie fără să clarifici cu responsabilul modelului care versiune trebuie păstrată.",
        ],
        links: [
          {
            label: "Autodesk Revit LT 2026 — Tips for Transferring Project Standards",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitLT-Customize/files/GUID-CC21A1E8-4B33-4109-B382-59A667B87469.htm",
          },
        ],
      },
      {
        heading: "4. Decide ce faci cu tipurile care au același nume",
        paragraphs: [
          "Dacă apare dialogul Duplicate Types, Autodesk oferă opțiunile Overwrite, New Only sau Cancel. Overwrite înlocuiește tipurile duplicate; New Only ignoră tipurile duplicate; Cancel oprește transferul. Alegerea afectează modelul-țintă, deci verifică tipurile și aprobarea înainte de a continua.",
          "Global Parameters cu același nume pot ajunge în proiectul-țintă ca duplicate cu sufixul [1]. După transfer, inspectează denumirile și relațiile acestor parametri înainte să îi folosești în documentație.",
        ],
        links: [
          {
            label: "Autodesk Revit — Duplicate Types and transfer behavior",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-Customize/files/GUID-2A49FE80-1B07-4C95-A0FE-42CE2001F3C2.htm",
          },
        ],
      },
      {
        heading: "5. Verifică separat ce nu se transferă",
        paragraphs: [
          "Transfer Project Standards nu transferă vederile. Referința Autodesk pentru Revit 2026 mai listează tipurile de plan, planșeu și secțiune, precum și setările de vizibilitate ale linkurilor Revit, ca elemente care nu se transferă prin această comandă.",
          "Dacă pachetul de lucru depinde de vederi, foile existente sau afișarea linkurilor, tratează aceste elemente ca verificări separate. Nu presupune că apar corect în modelul-țintă doar pentru că ai copiat view templates sau setările MEP.",
        ],
        links: [
          {
            label: "Autodesk Revit — transferul standardelor din șablon",
            href: "https://help.autodesk.com/view/RVT/2026/ENU/?caas=caas/sfdcarticles/sfdcarticles/Revit-How-to-transfer-project-standards-from-a-template-to-an-existing-project.html",
          },
          {
            label: "Autodesk Revit LT 2026 — Tips for Transferring Project Standards",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/RevitLT-Customize/files/GUID-CC21A1E8-4B33-4109-B382-59A667B87469.htm",
          },
        ],
      },
      {
        heading: "6. Închide transferul cu o verificare pe o vedere pilot",
        paragraphs: [
          "După transfer, verifică o vedere de control și o foaie reprezentativă din modelul-țintă. Confirmă că tipurile și setările MEP cerute sunt disponibile, că șabloanele și filtrele au relațiile așteptate și că setările de imprimare corespund convenției biroului.",
          "Pentru o preluare externă a documentației, transmite modelul RVT și versiunea Revit, proiectul-sursă al standardelor, categoriile care pot fi transferate, foile incluse și persoana care aprobă modificările. NOD BIM poate pregăti modelarea și documentația Revit MEP conform informațiilor aprobate.",
        ],
        list: [
          "Modelul RVT și versiunea Revit folosită.",
          "Fișierul-sursă al standardelor și categoriile aprobate.",
          "Setările mecanice, de țevi sau electrice din scope.",
          "Familiile încărcate și tipurile care trebuie livrate separat.",
          "Vederile, foile și setările de link ce necesită verificare distinctă.",
          "Responsabilul care aprobă schimbările și foaia pilot.",
        ],
        links: [
          { label: "Modelare și documentație Revit MEP", href: "/revit-mep" },
          { label: "Trimite datele proiectului pentru evaluare", href: "/contact" },
        ],
        note: "Transferul standardelor organizează setările modelului; nu validează proiectarea sau dimensionarea instalațiilor. Modificările tehnice, verificarea și semnătura rămân la proiectantul responsabil.",
      },
    ],
  },
  {
    slug: "verificare-sisteme-tubulatura-revit-mep",
    title: "Sisteme de tubulatură neconectate în Revit MEP: ce verifici înainte de predare",
    metaTitle: "Verifică sistemele HVAC conectate în Revit MEP",
    description:
      "Checklist pentru verificarea sistemelor de tubulatură în Revit: componente neasignate, rețele întrerupte și avertizări de debit înainte de pregătirea documentației.",
    date: "2026-10-31",
    readingTime: 5,
    tags: ["Revit MEP", "HVAC", "Sisteme de tubulatură", "Predare model"],
    sections: [
      {
        paragraphs: [
          "Un traseu poate părea continuu în plan, dar componentele sale să nu aparțină aceluiași sistem logic în Revit. Difuzorul, tubulatura și echipamentul pot apărea în vedere fără ca modelul să confirme că formează o singură rețea conectată. Înainte de emiterea planșelor, verifică apartenența și conexiunile în model.",
          "Verificarea este utilă la preluarea unui model sau la pregătirea documentației HVAC. Ea semnalează probleme ale modelului, dar nu confirmă că soluția, debitul sau dimensionarea au fost aprobate de proiectantul responsabil.",
        ],
      },
      {
        heading: "1. Caută componentele care nu sunt asignate",
        paragraphs: [
          "Deschide System Browser și selectează afișarea Systems. Browserul organizează componentele pe discipline și sisteme și ajută la găsirea elementelor care nu sunt asignate unui sistem. Extinde folderul Mechanical și compară terminalele și echipamentele relevante cu lista din model.",
          "Selectează componenta din Browser pentru a o evidenția și în vedere. Asta ajută la localizarea elementelor care lipsesc din rețeaua așteptată, fără să deduci cauza doar din aspectul grafic.",
        ],
        links: [
          {
            label: "Autodesk Revit — About the System Browser",
            href: "https://help.autodesk.com/cloudhelp/2024/ENU/Revit-MEPEng/files/GUID-66FB7394-007F-47F4-9107-A2DAAB533C77.htm",
          },
        ],
      },
      {
        heading: "2. Rulează Check Duct Systems",
        paragraphs: [
          "Într-o vedere mecanică, folosește Analyze → Check Systems → Check Duct Systems. Autodesk descrie verificări pentru sisteme neconectate într-o singură rețea fizică, nepotriviri între debit și cerere și nepotriviri ale direcției de curgere.",
          "Marker-ele și liniile de avertizare apar în vederea curentă. Selectează fiecare avertizare și citește mesajul asociat; notează componenta, sistemul și zona din model înainte de a modifica ceva. Un avertisment arată ce trebuie investigat, nu care este soluția de proiectare.",
        ],
        links: [
          {
            label: "Autodesk Revit — Check Duct Systems",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-MEPEng/files/GUID-F70AE6D6-8AF4-496F-8175-1BBD737FF8C2.htm",
          },
        ],
      },
      {
        heading: "3. Confirmă tipul și numele sistemului",
        paragraphs: [
          "La crearea unui sistem nou, verifică System Type și System Name conform convenției proiectului. Pentru tubulatură, Revit oferă implicit Supply Air, Return Air și Exhaust Air; tipul terminalului selectat poate determina valoarea propusă. Tipurile personalizate pot exista, așa că nu schimba denumirea doar pentru a uniformiza afișarea.",
          "Compară sistemul cu documentația aprobată și cu regulile BIM ale biroului. Dacă apartenența unei componente este neclară, cere confirmare înainte de reasignare sau de unirea unor rețele.",
        ],
        links: [
          {
            label: "Autodesk Revit — Create Supply, Return, and Exhaust Duct Systems",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-MEPEng/files/GUID-63CD36A5-10F8-4A9D-B858-03DD3989A9AF.htm",
          },
        ],
      },
      {
        heading: "4. Folosește System Inspector numai după conectare",
        paragraphs: [
          "Pentru un sistem de tubulatură sau conducte bine conectat, System Inspector poate afișa direcția de curgere și proprietăți precum debitul, presiunea statică și pierderea de presiune pe secțiuni. Autodesk precizează că sistemul trebuie să fie bine conectat pentru a folosi instrumentul; acesta nu este disponibil pentru sistemele Fire Protection.",
          "Tratează valorile afișate ca informații ale modelului care trebuie verificate de persoana responsabilă cu proiectarea. Nu ajusta trasee sau echipamente numai pentru a elimina avertismente ori pentru a obține o valoare calculată.",
        ],
        links: [
          {
            label: "Autodesk Revit — Use the System Inspector",
            href: "https://help.autodesk.com/cloudhelp/2023/ENU/Revit-MEPEng/files/GUID-FBC3FA4D-6725-42CF-B757-C3EF857F508A.htm",
          },
        ],
      },
      {
        heading: "5. Pregătește un pachet verificabil pentru predare",
        paragraphs: [
          "Înainte de export, verifică sistemele afectate în model și într-o vedere de control. Notează avertismentele rămase, foile care depind de acele sisteme și confirmările primite de la proiectant. Exportă o foaie pilot în PDF și compar-o cu informațiile aprobate; aspectul corect al planșei nu validează conectivitatea sau soluția tehnică.",
          "Pentru preluarea externă a documentației, transmite fișierul RVT și versiunea Revit, sistemele și foile din scope, avertismentele observate, convenția de denumire și persoana care aprobă modificările. NOD BIM poate evalua modelarea și pregătirea documentației HVAC, termice sau electrice pe baza informațiilor aprobate.",
        ],
        list: [
          "Modelul RVT și versiunea Revit convenită.",
          "Lista sistemelor și foilor incluse în pachet.",
          "Avertismentele și componentele care trebuie investigate.",
          "Convenția biroului pentru tipurile și numele sistemelor.",
          "Persoana care aprobă orice schimbare tehnică și emiterea finală.",
        ],
        links: [
          { label: "Modelare și documentație Revit MEP", href: "/revit-mep" },
          { label: "Trimite datele proiectului pentru evaluare", href: "/contact" },
        ],
        note: "Modelarea și documentarea urmează soluția aprobată. Proiectarea, calculele, verificarea tehnică și semnătura rămân la proiectantul responsabil.",
      },
    ],
  },
  {
    slug: "tubulatura-hvac-revit-mep-vizibilitate-plan",
    title: "Tubulatura HVAC nu apare în planul Revit? Verifică vederea înainte de export",
    metaTitle: "Ducte Revit MEP nevizibile: verifică vederea de plan",
    description:
      "Checklist pentru birourile MEP: verifică disciplina vederii, View Range și template-ul înainte de a corecta sau exporta planșele HVAC din Revit.",
    date: "2026-10-30",
    readingTime: 5,
    tags: ["Revit MEP", "HVAC", "View Range", "Planșe Revit"],
    sections: [
      {
        paragraphs: [
          "Dacă o tubulatură apare în modelul 3D, dar lipsește dintr-un plan HVAC, geometria nu este neapărat pierdută. Vederea de plan are propriile reguli de afișare: disciplina, intervalul vertical de vizualizare și template-ul pot schimba ce se vede pe foaie. Verifică vederea plasată pe planșă înainte să redesenezi traseul sau să modifici modelul.",
          "Pașii de mai jos sunt un control de documentare. Proiectantul responsabil confirmă soluția, cotele și emiterea oficială; o corecție de vedere sau de foaie nu înlocuiește verificarea tehnică.",
        ],
      },
      {
        heading: "1. Deschide vederea exactă de pe foaie",
        paragraphs: [
          "Din foaia emisă, deschide viewport-ul în care lipsește tubulatura. Notează dacă este Floor Plan sau Ceiling Plan, nivelul asociat, zona decupată și scara. Apoi verifică același loc într-o vedere 3D și într-un plan de referință care afișează corect instalația.",
          "Comparația trebuie făcută între vederi ale aceluiași model și ale aceleiași zone. Dacă folosești o vedere temporară pentru diagnostic, nu o confunda cu vederea de livrare și nu schimba conținutul tehnic pentru a obține doar o captură mai clară.",
        ],
        list: [
          "Confirmă că viewport-ul de pe foaie indică vederea așteptată.",
          "Verifică nivelul, decupajul și zona în care ar trebui să apară traseul.",
          "Compară cu o vedere 3D și cu o vedere de plan cunoscută ca fiind corectă.",
        ],
      },
      {
        heading: "2. Verifică disciplina vederii",
        paragraphs: [
          "În proprietățile vederii, verifică Discipline și Sub-Discipline. Revit folosește disciplina pentru a controla afișarea și reprezentarea elementelor; Autodesk documentează separat comportamentul vederilor Mechanical, Electrical și Piping. Folosește setarea cerută de standardul biroului și compară cu o vedere MEP aprobată din același proiect.",
          "Nu schimba disciplina la întâmplare pentru a forța apariția unei categorii. Notează setarea inițială, testează pe o copie sau pe o vedere de control și cere confirmarea BIM lead-ului dacă standardul proiectului nu este clar.",
        ],
        links: [
          {
            label: "Autodesk Revit — View Discipline",
            href: "https://help.autodesk.com/cloudhelp/2024/ENU/Revit-DocumentPresent/files/GUID-5D8831F6-6F15-4BF3-ACEB-06FBC14A5491.htm",
          },
        ],
      },
      {
        heading: "3. Compară cota tubulaturii cu View Range",
        paragraphs: [
          "Într-o vedere de plan, View Range stabilește limitele verticale relevante pentru afișare: Top, Cut Plane, Bottom și View Depth. Compară aceste valori cu nivelul și cotele reale ale tubulaturii, apoi verifică modul de reprezentare a elementului în vederea respectivă. O valoare schimbată fără raportare la cota elementului poate ascunde alte obiecte sau poate produce o planșă greu de citit.",
          "Plan Regions pot ajusta local intervalul pentru elementele pe care Revit le tratează ca elemente de model obișnuite, însă Autodesk precizează că nu controlează elementele MEP. Dacă problema privește tubulatura, verifică intervalul vederii și regulile MEP, nu crea regiuni repetate ca remediu automat.",
        ],
        links: [
          {
            label: "Autodesk Revit — View Range",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-58711292-AB78-4C8F-BAA1-0855DDB518BF.htm",
          },
        ],
      },
      {
        heading: "4. Inspectează template-ul și filtrele",
        paragraphs: [
          "Identifică View Template-ul aplicat și verifică dacă el controlează scara, disciplina, nivelul de detaliu sau Visibility/Graphics. Compară proprietățile cu template-ul unei vederi funcționale din același set. Uită-te în special la categoriile de tubulatură, filtrele vederii și setările modelelor legate, dacă sunt folosite în proiect.",
          "Dacă proprietatea este controlată de template, o modificare făcută direct în vedere poate să nu rămână sau să fie suprascrisă la următoarea aplicare. Confirmă cu responsabilul standardului dacă este permisă modificarea template-ului; pentru o abatere temporară, consemnează vederea și setarea aprobată.",
        ],
        links: [
          {
            label: "Autodesk Revit — View Templates",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/Revit-Customize/files/GUID-C3B5FB82-3247-48F6-82F0-73011A0F8027.htm",
          },
        ],
      },
      {
        heading: "5. Testează o foaie înainte de exportul complet",
        paragraphs: [
          "După o corecție aprobată a vederii, verifică o singură foaie în PDF. Confirmă că tubulatura este lizibilă, că etichetele nu se suprapun și că alte categorii nu au dispărut. Compară PDF-ul cu vederea din model și cu comentariile primite; apoi extinde schimbarea numai la foile incluse în scope.",
          "Pentru o preluare externă, transmite modelul și versiunea Revit convenită, foile afectate, standardul de vedere, observațiile validate de proiectant și persoana care aprobă emiterea. Clarifică separat orice solicitare de schimbare a traseului sau a soluției.",
        ],
        list: [
          "Vederea și foaia în care apare problema.",
          "Nivelul și cotele aprobate ale traseului.",
          "Setările Discipline și View Range cerute de birou.",
          "Template-ul și categoriile ce pot fi modificate.",
          "PDF-ul pilot și responsabilul care aprobă pachetul final.",
        ],
        links: [
          { label: "Modelare și documentație Revit MEP", href: "/revit-mep" },
          { label: "Trimite datele proiectului pentru evaluare", href: "/contact" },
        ],
        note: "Documentarea poate urma numai informația și soluția aprobate de proiectant; calculele, proiectarea, verificarea și semnătura rămân la profesioniștii responsabili.",
      },
    ],
  },
  {
    slug: "revizii-revit-numere-planse",
    title: "Reviziile în Revit: verifică numerotarea și programul din planșe înainte de emitere",
    metaTitle: "Revizii Revit: numerotare și verificarea planșelor",
    description:
      "Checklist pentru birourile MEP: convenția de numerotare a reviziilor, nori și etichete, programul de revizii și lista foilor înainte de emiterea unui set HVAC sau electric.",
    date: "2026-10-29",
    readingTime: 5,
    tags: ["Revit MEP", "Revizii Revit", "Planșe", "Predare documentație"],
    sections: [
      {
        paragraphs: [
          "Un set de planșe HVAC sau electrice poate arăta coerent, dar să prezinte revizii diferite între cartuș, nori și programul de revizii. Înainte să emiți PDF-urile sau să delegi actualizarea documentației, stabilește regula de numerotare și verifică ce revizie este asociată fiecărei foi.",
          "Acest checklist privește pregătirea documentației în Revit. Proiectantul responsabil aprobă conținutul tehnic, schimbările de soluție și emiterea oficială; modelarea sau actualizarea foilor nu transferă responsabilitatea de proiectare ori semnătură.",
        ],
      },
      {
        heading: "1. Stabilește regula înainte să înceapă setul",
        paragraphs: [
          "Revit poate numerota reviziile la nivel de proiect sau separat pe fiecare planșă. În varianta pe proiect, secvența este comună tuturor foilor; în varianta pe planșă, fiecare foaie își poate avea propria secvență. Alege regula din convenția biroului și din cerințele proiectului înainte de a crea sau emite revizii.",
          "Nu schimba setarea doar pentru a face cartușele să arate uniform. Autodesk avertizează că schimbarea modului de numerotare poate modifica numerotarea existentă, inclusiv pe planșe deja emise. Dacă proiectul are istoric de emitere, cere aprobarea responsabilului și păstrează o evidență a numerelor publicate înainte de intervenție.",
        ],
        links: [
          {
            label: "Autodesk Revit API 2026.4 — RevisionNumbering și efectul schimbării",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-API-MainReference/files/html/b9ba5975-0cb1-c724-e624-8495c49a6999.htm",
          },
        ],
      },
      {
        heading: "2. Verifică înregistrarea, norul și eticheta",
        paragraphs: [
          "O revizie are informații proprii, precum număr, descriere și dată, iar norii de revizie indică schimbarea pe vedere. Fluxul Autodesk leagă înregistrarea reviziei de marcarea schimbării, asocierea reviziei cu foaia, etichetarea norului și verificarea programului înainte de emitere.",
          "Pentru fiecare foaie pilot, compară descrierea aprobată cu norii vizibili și etichetele lor. Confirmă că revizia corectă este asociată foii și că forma etichetei corespunde standardului biroului. Nu deduce aprobarea tehnică din prezența unui nor: marcarea grafică documentează o schimbare, dar nu validează soluția instalată.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 — fluxul de lucru pentru revizii",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-312CD63E-12FD-4CA7-A05B-CD7DADBAACA7.htm",
          },
        ],
      },
      {
        heading: "3. Controlează ce apare în programul de revizii",
        paragraphs: [
          "Programul de revizii listează implicit reviziile asociate norilor de pe foaie. Autodesk permite și includerea altor revizii în program, deci rândurile afișate nu se verifică doar prin numărarea norilor. Selectează foile reprezentative și compară programul cu registrul de emitere sau cu cerința aprobată a proiectului.",
          "La o selecție de mai multe foi, starea unei revizii poate fi bifată, nebifată sau nedeterminată, în funcție de asocierea ei pe foi. Verifică foile individuale când programul trebuie să fie identic; o setare comună nu garantează că fiecare foaie are aceeași istorie.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 — alegerea reviziilor afișate în program",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-9A72F51F-6DE4-4353-93E3-1D62B036AAE6.htm",
          },
        ],
      },
      {
        heading: "4. Folosește lista de planșe ca index al pachetului",
        paragraphs: [
          "O listă de planșe poate funcționa ca tabel de conținut pentru setul de livrare. Configurează câmpurile, filtrele, ordinea și formatarea după standardul biroului, apoi compară lista cu exportul PDF: numărul și titlul fiecărei foi trebuie să indice pachetul convenit.",
          "Dacă proiectul urmărește emiterea sau statutul foii, folosește numai parametrii și valorile convenite efectiv în model. Nu presupune că un câmp generic «issued» există ori că un program personalizat înlocuiește registrul oficial al proiectului.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 — crearea unei liste de planșe",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-9E7032E7-62D7-4A72-AE0A-2E665A0E249F.htm",
          },
        ],
      },
      {
        heading: "5. Fă o verificare pilot înainte de emiterea completă",
        paragraphs: [
          "Alege o foaie cu o revizie nouă și una fără schimbări recente. Verifică numărul din cartuș, norii și etichetele, programul de revizii, titlul foii și includerea în lista de livrare. Exportă PDF-ul pilot și compară-l cu foaia din model înainte de a procesa întregul pachet.",
          "Pentru o actualizare externalizată, transmite modelul și versiunea Revit convenită, lista exactă de foi, schema de numerotare, descrierile și datele aprobate ale reviziilor, precum și cine aprobă emiterea. Delimitează separat orice modificare tehnică față de editarea documentației. NOD BIM poate evalua un pachet de modelare sau pregătire a planșelor pe baza acestor intrări; volumul, compatibilitatea și termenul se confirmă pentru proiectul concret.",
        ],
        list: [
          "Regula de numerotare: per proiect sau per planșă, confirmată de birou.",
          "Descrierea, data și ordinea reviziilor aprobate pentru pachet.",
          "Asocierea norilor și etichetelor cu foile afectate.",
          "Programul de revizii și lista finală comparate cu PDF-ul pilot.",
          "Responsabilul care aprobă conținutul și emiterea oficială.",
        ],
        links: [
          { label: "Modelare și documentație Revit MEP", href: "/revit-mep" },
          { label: "Trimite datele proiectului pentru evaluare", href: "/contact" },
        ],
      },
    ],
  },
  {
    slug: "versiune-revit-preluare-model-mep",
    title: "Versiunea Revit la preluarea unui model MEP: ce trebuie convenit înainte de lucru",
    metaTitle: "Versiunea Revit pentru preluare și predare MEP",
    description:
      "Cum stabilești versiunea Revit, copiile de siguranță și responsabilitatea pentru upgrade înainte să externalizezi modelarea sau planșele MEP.",
    date: "2026-10-27",
    readingTime: 5,
    tags: ["Revit MEP", "Preluare model", "Versiune Revit", "Predare RVT"],
    sections: [
      {
        paragraphs: [
          "Un birou trimite un model pentru actualizarea planșelor HVAC și cere înapoi un RVT editabil. Dacă fișierul este salvat într-o versiune Revit mai nouă decât cea folosită de destinatar, predarea poate deveni inutilizabilă în fluxul lui curent. Versiunea de lucru trebuie stabilită înainte de ofertă, nu dedusă din extensia .rvt.",
          "Ghidul privește organizarea modelării și documentației. Nu înlocuiește procedura BIM a proiectului, decizia administratorului modelului sau responsabilitatea proiectantului pentru soluții, calcule și semnătură.",
        ],
      },
      {
        heading: "1. Scrie versiunea cerută în brief",
        paragraphs: [
          "Autodesk precizează că un model creat ori salvat într-o versiune Revit mai nouă nu poate fi deschis sau convertit într-o versiune anterioară. Regula privește și familiile și template-urile. O promisiune de tipul «lucrez în ultima versiune și salvez la final pentru versiunea ta» nu este un plan de predare valid pentru fișierul nativ.",
          "Cere confirmarea versiunii folosite de birou și de partenerii care trebuie să editeze modelul. Notează separat versiunea sursei, versiunea convenită pentru lucru și cea acceptată la predare. Dacă nu coincid, oprește editarea până când responsabilul proiectului stabilește traseul.",
        ],
        links: [
          {
            label: "Autodesk Support — compatibilitatea cu versiuni Revit mai vechi",
            href: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Convertion-or-downgrade-of-file-into-older-former-version-of-Revit.html",
          },
        ],
      },
      {
        heading: "2. Separă actualizarea planșelor de upgrade-ul proiectului",
        paragraphs: [
          "O comandă pentru corecturi după observații nu presupune automat permisiunea de a migra proiectul. Propune două decizii distincte: lucrul în versiunea existentă sau un upgrade aprobat, cu verificări și responsabil desemnat. Nu schimba originalul primit pentru a afla dacă migrarea funcționează.",
          "Pentru ofertare, stabilește cine furnizează mediul de lucru compatibil și cine poate aproba schimbarea de versiune. Faptul că un colaborator are acces la o versiune mai nouă nu rezolvă compatibilitatea celorlalte discipline. Orice limită trebuie comunicată înainte de începerea pachetului.",
        ],
        list: [
          "Identifică modelul de referință și revizia exactă.",
          "Păstrează sursa primită separat de copia pe care se lucrează.",
          "Definește cine aprobă upgrade-ul și ce fișiere intră în el.",
          "Consemnează ce se predă: RVT editabil, foi PDF și eventual DWG.",
        ],
      },
      {
        heading: "3. Include linkurile în decizia de versiune",
        paragraphs: [
          "Un model gazdă se poate deschide cu un link mai vechi care este actualizat temporar la încărcare. Conform Autodesk, salvarea gazdei nu salvează această actualizare în fișierul linkului. Actualizarea permanentă a linkului necesită deschiderea și salvarea lui separat în versiunea nouă.",
          "De aceea, mesajul de upgrade care reapare nu dovedește singur că s-a pierdut ultima revizie. Cere lista modelelor legate și identifică responsabilul fiecăruia. Nu modifica modelul arhitectural al altui autor doar pentru a elimina mesajul, fără acordul lui și fără un plan comun.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 — linkuri care necesită upgrade",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-5DEE0468-9BB9-49BF-8605-9B3C8F1CE939.htm",
          },
        ],
      },
      {
        heading: "4. Pentru modelul central, coordonează o fereastră de migrare",
        paragraphs: [
          "Pentru worksharing bazat pe fișiere, Autodesk recomandă o copie de siguranță a centralului și sincronizarea, eliberarea elementelor și închiderea copiilor locale înainte de upgrade. După migrare, utilizatorii creează copii locale noi în versiunea convenită. Actualizarea unei copii locale și salvarea ei nu permite continuarea sincronizării cu centralul vechi.",
          "Aceste operații trebuie coordonate de responsabilul modelului. Pentru proiecte cloud sau Revit Server se aplică fluxurile specifice mediului respectiv; pașii pentru un central pe fișiere nu trebuie copiați automat. Durata și verificarea migrării se stabilesc după evaluarea proiectului, fără termen garantat doar din mărimea fișierului.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 — upgrade pentru proiecte workshared",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-3A96685A-13B4-4ED0-9160-C84E95650370.htm",
          },
        ],
      },
      {
        heading: "5. Acceptă predarea în mediul destinatarului",
        paragraphs: [
          "Include în acceptare deschiderea copiei de predare în versiunea stabilită și verificarea foilor reprezentative, a linkurilor și a listei de fișiere. Un PDF lizibil nu demonstrează că RVT-ul poate fi editat de birou. Dacă predarea cere și DWG, verificarea lui rămâne un control separat.",
          "Pentru o cerere de modelare Revit MEP, trimite versiunea sursei, mediul de colaborare, lista disciplinelor și foilor, observațiile și termenul dorit. NOD BIM poate evalua un pachet delimitat de modelare sau pregătire a planșelor din input aprobat; disponibilitatea, compatibilitatea și condițiile se confirmă pentru proiectul concret.",
        ],
        links: [
          {
            label: "Modelare și documentație Revit MEP",
            href: "/revit-mep",
          },
          {
            label: "Central, local sau copie independentă la predare",
            href: "/blog/predare-model-revit-mep-central-local-copie",
          },
          {
            label: "Checklist pentru exportul Revit în DWG",
            href: "/blog/export-revit-dwg-standard-birou",
          },
          {
            label: "Trimite datele proiectului pentru evaluare",
            href: "/contact",
          },
        ],
      },
    ],
  },
  {
    slug: "export-revit-dwg-standard-birou",
    title: "Export Revit în DWG: ce stabilește biroul înainte de predare",
    metaTitle: "Export Revit în DWG după standardul biroului",
    description:
      "Ce ceri înaintea unui export Revit în DWG: layere, vederi, probă de acceptare și lista fișierelor. Checklist pentru birouri de proiectare MEP.",
    date: "2026-10-26",
    readingTime: 5,
    tags: ["Revit MEP", "AutoCAD", "Export DWG", "Predare documentație"],
    sections: [
      {
        paragraphs: [
          "Când un birou cere RVT, DWG și PDF, cele trei fișiere au roluri diferite. Modelul păstrează organizarea Revit, DWG-ul trebuie să poată fi folosit în fluxul CAD al destinatarului, iar PDF-ul fixează prezentarea planșei. O predare utilă începe cu criterii comune, înainte de exportul întregului set.",
          "Checklistul de mai jos este o propunere de organizare a predării. Nu certifică proiectarea instalațiilor: soluția tehnică, dimensionarea și semnătura rămân la proiectantul responsabil.",
        ],
      },
      {
        heading: "1. Cere un exemplu de fișier acceptat",
        paragraphs: [
          "Solicită un DWG de referință pe care biroul îl poate partaja, o planșă PDF și regulile de denumire. Stabilește dacă se cer foi complete sau vederi separate, ce versiune DWG poate deschide destinatarul și ce document are prioritate când apar diferențe. Un exemplu aprobat reduce interpretările dintre autor și verificator.",
        ],
        list: [
          "Lista foilor și revizia care intră în predare.",
          "Unitățile și cotele de control pentru proba de acceptare.",
          "Denumirea layerelor și convențiile grafice cerute.",
          "Fișierele suport permise și regula de împachetare.",
        ],
      },
      {
        heading: "2. Verifică maparea categoriilor către layere",
        paragraphs: [
          "La export, categoriile și subcategoriile Revit sunt asociate unor layere CAD. Setările implicite pot fi schimbate, iar pentru DWG/DXF maparea este păstrată într-un export setup. Cere standardul biroului și confruntă câteva categorii relevante cu un fișier de probă; numele implicit al layerului nu dovedește că cerința clientului este îndeplinită.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026 — maparea layerelor la export",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-4E9A70CA-ACEE-49D4-B70C-8D912650C35C.htm",
          },
        ],
      },
      {
        heading: "3. Investighează layerele suplimentare înainte să le ștergi",
        paragraphs: [
          "Autodesk documentează o situație în care suprascrierile grafice din vedere, împreună cu opțiunea de creare a unor layere noi pentru overrides, produc layere suplimentare numerotate. O altă opțiune exportă proprietățile categoriei BYLAYER și suprascrierile BYENTITY. Alegerea trebuie verificată pe proba cerută de birou; schimbarea ei poate modifica modul în care se editează grafic elementele în CAD.",
        ],
        links: [
          {
            label: "Autodesk Support — layere suplimentare în DWG exportat din Revit",
            href: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Additional-layers-are-created-when-exporting-DWG-from-Revit.html",
          },
        ],
      },
      {
        heading: "4. Aprobă o planșă pilot înaintea setului complet",
        paragraphs: [
          "Alege o foaie reprezentativă: o zonă cu trasee, echipamente, adnotări și cel puțin o secțiune dacă aceasta face parte din livrabil. Deschide DWG-ul în aplicația destinatarului și compară-l cu PDF-ul de referință. Verificarea în altă aplicație este o etapă de acceptare, nu o presupunere bazată pe faptul că exportul s-a încheiat.",
        ],
        table: {
          head: ["Control", "Ce consemnezi"],
          rows: [
            ["Conținut", "Vederile și disciplina solicitate sunt prezente"],
            ["Geometrie", "Cotele de control corespund referinței"],
            ["Prezentare", "Textele, simbolurile și grosimile sunt lizibile"],
            ["Editare", "Layerele și obiectele pot fi utilizate în fluxul convenit"],
            ["Fișiere suport", "Destinatarul poate deschide pachetul primit"],
          ],
        },
      },
      {
        heading: "5. Predă o listă clară a fișierelor și limitelor",
        paragraphs: [
          "Însoțește pachetul de lista foilor, revizia, data și formatele livrate. Notează observațiile rămase și separă o problemă de export de o modificare a soluției tehnice. Dacă biroul cere o schimbare de standard după aprobarea probei, stabilește impactul asupra setului și termenului înainte de refacere.",
          "Pentru o ofertă, trimite disciplina, numărul de foi, versiunea Revit, standardul CAD și termenul. NOD BIM poate pregăti modelarea și documentația pe baza soluției aprobate, cu livrabilele și reviziile convenite în scris.",
        ],
        links: [
          { label: "Modelare Revit MEP pentru birouri", href: "/revit-mep" },
          { label: "Corecturi și documentație AutoCAD", href: "/autocad-dwg" },
          { label: "Cere evaluarea fișierelor", href: "/contact" },
        ],
      },
    ],
  },
  {
    slug: "circuit-electric-tablou-revit-mep-checklist",
    title: "Circuitul electric și tabloul în Revit: ce verifici înainte de predare",
    metaTitle: "Circuite electrice și tablouri în Revit MEP",
    description:
      "Un circuit apare în Revit, dar tabelul tabloului nu este gata de predare? Verifică legătura la panou, datele de intrare, parametrii și foaia exportată.",
    date: "2026-10-23",
    readingTime: 6,
    tags: [
      "Revit MEP",
      "Instalații electrice",
      "Circuite electrice",
      "Tablouri electrice",
      "Panel Schedule",
      "Documentație Revit",
    ],
    sections: [
      {
        paragraphs: [
          "Într-un model Revit, dispozitivele pot fi plasate corect în plan, dar circuitul poate rămâne asociat cu alt panou, tabelul poate afișa câmpuri nepotrivite sau simbolurile și traseele pot aglomera foaia. Verifică separat datele modelului, conexiunea logică la panou și prezentarea tabelului.",
          "Acest ghid privește modelarea și documentația. Tensiunile, numărul de poli, atribuirea circuitelor, sarcinile și criteriile electrice trebuie furnizate ori aprobate de proiectantul responsabil; Revit nu înlocuiește această decizie.",
        ],
      },
      {
        heading: "Cere datele electrice înainte să creezi circuitul",
        paragraphs: [
          "Înainte de conectarea dispozitivelor, confirmă cu proiectantul panoul care alimentează circuitul și distribuția prevăzută. Panourile și transformatoarele trebuie configurate pentru un sistem de distribuție înainte să poată fi folosite cu circuite; Revit creează circuite pentru componente electrice compatibile, apoi le conectează la echipament.",
          "Pentru circuitele de putere și iluminat, notează și valorile aprobate pentru tensiune și numărul de poli. Nu le deduce din aspectul simbolului sau dintr-un circuit asemănător din alt proiect.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: configurarea echipamentelor electrice și a circuitelor",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-D9575C51-F666-4617-9FF0-B3FBE52370EA.htm",
          },
          {
            label: "Autodesk Revit 2026: circuite de putere și iluminat",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-267A4006-80D3-4306-A404-0AF77F3D49A8.htm",
          },
        ],
      },
      {
        heading: "Separă circuitul logic de traseul de cablaj",
        paragraphs: [
          "După crearea circuitului, Revit îl poate reprezenta printr-o linie întreruptă între componente. Această relație logică păstrează informația sistemului chiar dacă proiectul nu conține cablaj permanent desenat. Adăugarea cablajului este opțională și trebuie decisă după livrabilul cerut.",
          "Prin urmare, o linie întreruptă nu dovedește că traseul de cablu sau tubulatură este modelat. Dacă se cere și documentarea traseelor, precizează separat reprezentarea, nivelul de detaliu și ce trebuie să apară în RVT sau pe planșe.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: circuite logice și cablaj permanent",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-267A4006-80D3-4306-A404-0AF77F3D49A8.htm",
          },
        ],
      },
      {
        heading: "Rulează verificarea circuitelor și urmărește avertizările",
        paragraphs: [
          "Comanda Check Circuits examinează dacă fiecare circuit este conectat corespunzător la un panou. Când găsește erori, poți deschide detaliul avertizării și evidenția dispozitivul în vedere pentru a investiga legătura.",
          "Rezolvă avertizările cu informațiile aprobate pentru proiect, apoi rulează verificarea din nou. Rezultatul acestei comenzi privește conexiunea circuitelor la panouri; nu confirmă proiectarea, dimensionarea sau conformitatea instalației.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: Check Circuits",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-MEPEng/files/GUID-1EF3CCFF-5F15-4DEC-AAD5-235BBCE5F71E.htm",
          },
        ],
      },
      {
        heading: "Verifică datele din tabelul tabloului",
        paragraphs: [
          "Un panel schedule afișează informații despre panou, circuitele conectate și sarcinile corespunzătoare. Tabelul are patru părți: antet, tabelul circuitelor, rezumatul sarcinilor și subsol. Compară panoul selectat și circuitul atribuit cu tema și planșa de referință înainte să consideri tabelul gata.",
          "Valorile afișate provin din model și din setările de calcul. Un tabel completat vizual nu este, de unul singur, verificare inginerească; confirmarea sarcinilor și a criteriilor electrice rămâne la proiectantul responsabil.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: ce informații afișează un panel schedule",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-3D2D0E77-ED17-4FBF-AAE4-CB9185A3F779.htm",
          },
        ],
      },
      {
        heading: "Confirmă că șablonul include parametrii ceruți",
        paragraphs: [
          "Dacă tabelul nu conține câmpul așteptat, verifică șablonul panel schedule și categoria parametrului. Autodesk permite parametri din Electrical Equipment, Electrical Circuits și Project Information, însă fiecare parte a șablonului acceptă categorii diferite: parametrii circuitelor intră în tabelul circuitelor, iar rezumatul sarcinilor acceptă parametri ai echipamentelor electrice.",
          "Compară antetul, coloanele, unitățile și ordinea circuitelor cu standardul biroului. Etichetele scrise în șablon sunt text static; nu presupune că ele reprezintă automat valoarea unui parametru.",
        ],
        links: [
          {
            label: "Autodesk Revit 2026: adăugarea parametrilor în șablonul tabloului",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-3136A502-5E67-4A51-AC05-80F8C761B26D.htm",
          },
        ],
      },
      {
        heading: "Controlează foaia și fișierele care se predau",
        paragraphs: [
          "Deschide foaia la scara de predare și verifică dacă tabelul poate fi citit, dacă numele panoului și numerele circuitelor corespund planului și dacă notele nu sunt tăiate. Compară PDF-ul exportat cu foaia din Revit; confirmă formatul și versiunea care trebuie transmise.",
          "Înainte de închidere, stabilește dacă livrabilul include model RVT, foi PDF și eventual DWG, precum și regulile de denumire și revizie. Un export reușit nu aprobă datele electrice; păstrează identificarea reviziei și responsabilul pentru verificarea tehnică.",
        ],
      },
      {
        heading: "Checklist pentru cererea de modelare Revit MEP",
        paragraphs: [
          "Pentru o cerere clară, transmite modelul și criteriile după care va fi acceptată documentația:",
        ],
        list: [
          "Fișierul RVT de pornire, șablonul și standardul de denumire aplicabil.",
          "Lista panourilor și sistemele de distribuție configurate sau confirmate de proiectant.",
          "Dispozitivele care aparțin fiecărui circuit, panoul de destinație și valorile aprobate pentru circuit.",
          "Parametrii obligatorii, aspectul tabelului, regulile de numerotare și un exemplu de planșă acceptată.",
          "Dacă se cere doar circuitul logic sau și cablajul/traseele desenate.",
          "Lista foilor și formatele finale: RVT, PDF și/sau DWG, inclusiv revizia care trebuie predată.",
        ],
        note: "Modelarea și verificarea documentației urmează datele și criteriile primite. Proiectarea, calculul și aprobarea soluției electrice rămân la inginerul responsabil.",
      },
      {
        heading: "Delimitează serviciul și criteriul de acceptare",
        paragraphs: [
          "Pot prelua modelarea Revit MEP și organizarea planșelor pe baza temei și a fișierelor aprobate. Delimitează de la început circuitele care trebuie reprezentate, informația cerută în tabele și fișierele de predare. Proiectantul responsabil validează atribuirea și datele electrice.",
        ],
        links: [
          {
            label: "Modelare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
          {
            label: "Articol conex: familii Revit MEP și conectori de echipamente",
            href: "/blog/familii-revit-mep-conectori-echipamente",
          },
        ],
      },
    ],
  },
  {
    slug: "afisare-link-revit-mep-planse",
    title: "Linkul arhitectural în Revit MEP: cum stabilești afișarea în planșe",
    metaTitle: "Afișarea linkului Revit în planșele MEP",
    description:
      "Linkul arhitectural este aliniat, dar aglomerează planșele MEP? Află când folosești By Host View, By Linked View sau Custom și ce clarifici înainte de predare.",
    date: "2026-10-18",
    readingTime: 7,
    tags: [
      "Revit MEP",
      "Link Revit",
      "Vizibilitate Revit",
      "Planșe MEP",
      "View Templates",
      "Documentație Revit",
    ],
    sections: [
      {
        paragraphs: [
          "Ai un model Revit MEP legat de arhitectură, dar planșele nu se citesc la fel: într-o vedere linkul este prea încărcat, în alta lipsesc elemente sau apar grile și adnotări care nu sunt necesare. Înainte de corecturi, separă problema de poziționare a modelului de felul în care este afișat linkul în fiecare vedere.",
          "Dacă poziția linkului este corectă, controlează-i vizibilitatea în vederea gazdă prin Visibility/Graphics și fila Revit Links. Revit oferă trei moduri de afișare — By Host View, By Linked View și Custom — iar alegerea trebuie verificată pe planșa pe care o vei preda.",
        ],
      },
      {
        heading: "Confirmă poziția înainte să schimbi grafica",
        paragraphs: [
          "Dacă modelul arhitectural pare deplasat sau rotit față de proiect, clarifică mai întâi reperul și regula de poziționare. Ascunderea categoriilor ori schimbarea stilului grafic nu corectează coordonatele.",
          "Dacă poziția este corectă, dar linkul lipsește sau este prea încărcat numai în anumite vederi, deschide Visibility/Graphics și verifică fila Revit Links. Vizibilitatea linkului se controlează pe vedere. Dacă același model are mai multe instanțe, setarea părintelui afectează toate instanțele, iar setarea unei instanțe afectează numai acea copie.",
        ],
        links: [
          {
            label: "Autodesk: vizibilitatea modelelor Revit legate",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-EB571589-C335-4525-A8BE-CF1A2493B2F5.htm",
          },
          {
            label: "Articol conex: coordonatele și poziționarea linkurilor Revit MEP",
            href: "/blog/coordonate-linkuri-revit-mep-externalizare",
          },
        ],
      },
      {
        heading: "By Host View: aplici regulile vederii MEP",
        paragraphs: [
          "By Host View este setarea implicită. Ea aplică linkului și modelelor imbricate filtrele și alte suprascrieri grafice definite în vederea gazdă. Este o opțiune de verificat când vrei ca linkul arhitectural să urmeze regulile grafice ale vederii MEP.",
          "Există o limită tehnică importantă: setările Hidden Lines aplicate prin By Host View nu schimbă afișarea modelelor legate. Dacă o muchie ascunsă nu se comportă cum te aștepți, testează separat vederea și modul de afișare al linkului înainte să extinzi regula la planșe.",
        ],
        links: [
          {
            label: "Autodesk: afișarea unui model legat după vederea gazdă",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-A39798E1-7567-40EC-9D52-77CDF1B0EA43.htm",
          },
        ],
      },
      {
        heading: "By Linked View: folosești o vedere din modelul arhitectural",
        paragraphs: [
          "By Linked View folosește afișarea unei vederi selectate din modelul legat. Dacă acea vedere are un filtru aplicat, filtrul se aplică linkului din vederea gazdă. Opțiunea poate fi utilă când biroul arhitectural pregătește o vedere pentru coordonare sau pentru planșele MEP.",
          "Notează numele exact al vederii și confirmă cu responsabilul arhitectural că reprezintă categoriile și adnotările dorite. O vedere cu nume asemănător poate avea alte setări sau alt scop; aprobă rezultatul pe un exemplu înainte să-l folosești în mai multe planșe.",
        ],
        links: [
          {
            label: "Autodesk: afișarea unui model legat după vederea selectată",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-62DD9C0C-C689-4D08-B9E2-4CE53A993B27.htm",
          },
        ],
      },
      {
        heading: "Custom: reglezi categoriile necesare planșei",
        paragraphs: [
          "Când setările generale nu corespund planșei, Custom permite controlul afișării linkului pe categorii. Separă elementele modelului de adnotări și importuri: de exemplu, stabilește dacă pereții și ușile rămân vizibile, iar grilele sau anumite adnotări trebuie ascunse ori afișate discret.",
          "Păstrează schimbările în modelul MEP și precizează dacă se aplică numai unor vederi. Pentru adnotări și categorii importate, Revit permite suprascrieri de proiecție și suprafață, nu toate setările disponibile pentru categoriile de model.",
        ],
        links: [
          {
            label: "Autodesk: suprascrierea afișării categoriilor, inclusiv în linkuri",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-CFE335EC-D17A-447C-999D-4D2E91C62C77.htm",
          },
        ],
      },
      {
        heading: "Folosește șabloane pentru vederi consecvente",
        paragraphs: [
          "Setările de vizibilitate ale linkului sunt legate de vedere. Dacă mai multe planuri, secțiuni sau vederi de coordonare trebuie să arate arhitectura după aceleași reguli, verifică dacă proiectul folosește view templates și dacă acestea controlează setările Revit Links.",
          "Aprobă câte un exemplu pentru fiecare tip de vedere înainte să aplici regula pe toate planșele. O vedere de coordonare poate necesita mai multe categorii decât planul MEP destinat predării.",
        ],
        links: [
          {
            label: "Autodesk: vizibilitatea linkurilor și șabloanele de vedere",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-EB571589-C335-4525-A8BE-CF1A2493B2F5.htm",
          },
        ],
      },
      {
        heading: "Checklist pentru cererea de modelare și documentare",
        paragraphs: [
          "Pentru ca afișarea să poată fi estimată și verificată, trimite fișierele și criteriile care descriu rezultatul așteptat:",
        ],
        list: [
          "Modelul gazdă MEP și fiecare link Revit relevant, cu revizia folosită în proiect.",
          "Lista vederilor și planșelor care trebuie continuate sau create; atașează câte un exemplu pentru plan, secțiune sau coordonare, după caz.",
          "Modul de afișare dorit pentru link: By Host View, By Linked View cu numele vederii selectate sau reguli Custom.",
          "Categoriile arhitecturale și adnotările care trebuie afișate, estompate ori ascunse în fiecare tip de vedere.",
          "Șablonul de vedere și standardul biroului care trebuie urmate, dacă există.",
          "Livrabilele cerute: RVT, PDF și/sau DWG, inclusiv lista de planșe și setările de export aprobate.",
        ],
        note: "Modelul și planșele se verifică după scopul transmis. Afișarea corectă a linkului nu validează soluția tehnică sau coordonatele proiectului.",
      },
      {
        heading: "Verifică separat PDF-ul și exportul DWG",
        paragraphs: [
          "Nu valida planșa doar în zona de desen a Revit. Verifică o foaie reprezentativă și PDF-ul la dimensiunea de predare, ca să confirmi că linkul, adnotările și traseele MEP rămân lizibile împreună.",
          "Dacă se cere și DWG, confirmă setarea de export și maparea layerelor. La exportul DWG/DXF, un link afișat By Host View este tratat ca suprascriere; Autodesk documentează opțiunile de export care păstrează, ignoră sau mută suprascrierile grafice pe layere noi. Cere și verifică un DWG de probă înainte de predarea finală.",
        ],
        links: [
          {
            label: "Autodesk: maparea layerelor la exportul DWG/DXF din Revit",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-3541F82B-9E25-47C5-BE52-3F6C6F40DA02.htm",
          },
        ],
      },
      {
        heading: "Delimitează serviciul Revit MEP și criteriul de acceptare",
        paragraphs: [
          "Pot prelua modelarea Revit MEP și organizarea documentației pe baza temei și a fișierelor primite. Înainte de începere, stabilește modelul de referință, vederile, aspectul linkului și livrabilele. Soluția tehnică și aprobarea finală rămân la proiectantul responsabil.",
        ],
        links: [
          {
            label: "Modelare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
          {
            label: "Articol conex: coordonatele linkurilor Revit MEP",
            href: "/blog/coordonate-linkuri-revit-mep-externalizare",
          },
        ],
      },
    ],
  },
  {
    slug: "comparatie-revizii-dwg-autocad",
    title: "Cum compari două revizii DWG în AutoCAD înainte de predare",
    metaTitle: "Compară două revizii DWG în AutoCAD înainte de predare",
    description:
      "Primești două versiuni DWG și nu știi ce s-a schimbat? Vezi cum folosești DWG Compare, ce verifici manual și ce trimiți pentru corecturi.",
    date: "2026-10-16",
    readingTime: 6,
    tags: [
      "AutoCAD",
      "DWG Compare",
      "Revizii DWG",
      "Comparație desene",
      "Predare DWG",
      "Corecturi AutoCAD",
    ],
    sections: [
      {
        paragraphs: [
          "Ai primit două fișiere DWG pentru aceeași planșă, însă nota din cartuș nu arată clar ce s-a modificat? În AutoCAD, DWG Compare poate evidenția diferențele dintre două desene, grupându-le în zone pe care le poți parcurge. Rezultatul te ajută să localizezi schimbările și să ceri clarificări înainte de a continua desenul sau de a emite PDF-ul.",
          "Comparația este un instrument vizual pentru revizuirea fișierelor. Nu stabilește singură care versiune este aprobată și nu confirmă dacă o modificare reprezintă soluția tehnică corectă. Aceste decizii trebuie să vină de la persoana responsabilă de proiect.",
        ],
      },
      {
        heading: "Identifică desenul de bază și versiunea care trebuie revizuită",
        paragraphs: [
          "Înainte să deschizi comparația, identifică ambele fișiere după numărul reviziei, data emiterii și informația din cartuș. Cere confirmarea responsabilului asupra desenului care trebuie păstrat ca versiune curentă. O dată de modificare mai recentă sau un nume de fișier diferit nu dovedește, singure, că documentul a fost acceptat.",
          "Păstrează fișierele primite separat și lucrează pe copii dacă urmează să imporți obiecte sau să faci corecturi. Notează care fișier este deschis ca desen curent și care va fi selectat pentru comparație; orientarea lor determină cum se citesc culorile.",
        ],
      },
      {
        heading: "Pornește COMPARE și citește diferențele după fișierul curent",
        paragraphs: [
          "Pentru două fișiere DWG distincte, deschide desenul pe care îl tratezi drept curent și rulează comanda COMPARE. Selectează al doilea fișier în fereastra de comparație. Documentația Autodesk pentru AutoCAD 2025 descrie acest flux și arată diferențele în desenul curent; verifică disponibilitatea comenzii în produsul și versiunea instalate înainte să te bazezi pe ea.",
          "În configurarea implicită, obiectele comune celor două desene apar cu gri, obiectele existente numai în desenul selectat pentru comparație apar cu roșu, iar cele existente numai în desenul curent apar cu verde. Schimbă perspectiva dacă ai deschis întâi versiunea mai veche: roșu și verde descriu fișierul de comparație față de cel curent, nu înlocuiesc etichetele de revizie. AutoCAD poate încadra diferențele în nori de revizie și îți permite să treci la următoarea zonă din bara DWG Compare.",
        ],
        links: [
          {
            label: "Autodesk: compararea diferențelor dintre desene DWG",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-Core/files/GUID-2D69E78D-5C82-464F-B864-CD29D5720EB9.htm",
          },
          {
            label: "Autodesk: pașii și comenzile DWG Compare",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-Core/files/GUID-744D8A49-D582-4C06-80B1-6B0313E92CA2.htm",
          },
        ],
      },
      {
        heading: "Parcurge toate zonele și verifică setările care pot ascunde diferențe",
        paragraphs: [
          "Folosește săgețile de navigare pentru a inspecta fiecare grup de diferențe, apoi mărește desenul în zona respectivă. Textul și hașurile pot fi ascunse prin filtrele comparației, iar elementele de pe layere oprite sau înghețate în desenul curent nu intră în rezultatul DWG Compare. Dacă te aștepți să găsești modificări care lipsesc, verifică întâi starea layerelor și filtrele active.",
          "O schimbare apropiată de alte obiecte poate apărea în același grup, iar diferențele nu sunt o listă de observații aprobate. Notează separat ce ai identificat, ce trebuie confirmat și ce urmează să fie desenat. Pentru o copie de revizie, funcția Export Snapshot creează un DWG nou care păstrează reprezentarea comparației și include cele două desene ca blocuri.",
        ],
        links: [
          {
            label: "Autodesk: navigarea, filtrele și exportul unui snapshot",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-Core/files/GUID-744D8A49-D582-4C06-80B1-6B0313E92CA2.htm",
          },
        ],
      },
      {
        heading: "Nu folosi comparația ca verificare completă a planșei",
        paragraphs: [
          "DWG Compare operează în Model Space și acceptă fișiere DWG; dacă alegi un desen salvat într-un layout, AutoCAD trece la fila Model. Prin urmare, comparația nu verifică automat fiecare layout, încadrarea pe foaie sau PDF-ul emis. Verifică separat pagina, scara de plotare, textele și legendele în documentele care vor fi predate.",
          "Autodesk precizează și că unele elemente nu sunt comparate, între care imaginile, norii de puncte, modelele de coordonare și referințele externe care nu sunt DWG. DWG Compare nu detectează nici schimbările de proprietate ByBlock sau ByLayer din blocuri imbricate. Dacă desenul depinde de asemenea obiecte sau proprietăți, cere o verificare separată; un rezultat fără diferențe vizibile nu demonstrează că toate datele au fost comparate.",
        ],
        links: [
          {
            label: "Autodesk: limitele funcției DWG Compare",
            href: "https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-Core/files/GUID-3D918CC7-4FB7-4951-8F04-C2434DFD04A2.htm",
          },
        ],
        note: "Comparația vizuală localizează diferențe între fișiere; nu aprobă soluția, valorile tehnice sau revizia care trebuie emisă.",
      },
      {
        heading: "Clarifică ce se revizuiește și ce intră în corectură",
        paragraphs: [
          "Înainte de ofertare, precizează dacă ai nevoie doar de localizarea diferențelor, de aplicarea unor observații confirmate sau de o planșă DWG/PDF pregătită pentru predare. Trimite ambele versiuni și explică ce fișier este baza. O listă de modificări numerotată, legată de zonele sau planșele afectate, ajută la separarea observațiilor deja aprobate de cele care încă cer răspuns.",
        ],
        list: [
          "Cele două fișiere DWG, cu revizia și data emiterii cunoscute; indică desenul care trebuie folosit ca bază.",
          "PDF-ul sau planșa de referință, dacă trebuie verificată separat încadrarea și rezultatul pentru tipărire.",
          "Lista diferențelor de investigat și instrucțiunile aprobate pentru modificările care se aplică.",
          "Layouturile, formatul foilor și livrabilele cerute: DWG, PDF sau ambele.",
          "Persoana care confirmă informațiile tehnice și versiunea finală pentru emitere.",
        ],
        note: "Nu deduce dimensiuni, valori sau schimbări de soluție din norii de revizie; cere confirmarea proiectantului responsabil.",
      },
      {
        heading: "Ai nevoie de comparație și corecturi pe DWG?",
        paragraphs: [
          "NOD BIM poate evalua corecturi pe planșe AutoCAD existente, implementarea observațiilor primite și pregătirea fișierelor DWG și PDF pentru predare. Trimite versiunile disponibile, schimbările aprobate și formatul dorit pentru a putea delimita lucrarea înainte de începere. Desenarea urmează proiectul și informațiile transmise; proiectarea, calculele, verificarea și semnătura de specialitate rămân la proiectantul responsabil.",
        ],
        links: [
          {
            label: "Servicii AutoCAD: planșe, corecturi DWG și layouturi",
            href: "/autocad-dwg",
          },
          {
            label: "Articol conex: scara viewporturilor la predarea DWG și PDF",
            href: "/blog/scara-viewporturilor-autocad-dwg-pdf",
          },
        ],
      },
    ],
  },
  {
    slug: "familii-revit-mep-conectori-echipamente",
    title: "Familii Revit MEP pentru echipamente: ce clarifici înainte de modelare",
    metaTitle: "Familii Revit MEP pentru echipamente: checklist",
    description:
      "Ce date clarifici despre echipamentele HVAC, termice și electrice, familii Revit și conectori înainte de externalizarea modelării MEP.",
    date: "2026-10-15",
    readingTime: 7,
    tags: [
      "Revit MEP",
      "Familii Revit",
      "Conectori MEP",
      "Echipamente HVAC",
      "RFA",
      "Modelare Revit",
      "Documentație tehnică",
      "BIM",
    ],
    sections: [
      {
        paragraphs: [
          "Când un model Revit MEP trebuie să includă echipamente, o geometrie 3D asemănătoare produsului nu este suficientă pentru orice scop. Familia trebuie să corespundă informațiilor proiectului și modului în care elementul va fi folosit în vederi, liste și sisteme. Înainte de externalizarea modelării, clarifică dacă este suficient un tip din biblioteca biroului, trebuie adaptată o familie RFA existentă sau se cere o familie nouă.",
        ],
      },
      {
        heading: "Familia Revit nu este doar geometria vizibilă",
        paragraphs: [
          "O familie Revit reunește o reprezentare grafică și proprietăți comune. În funcție de utilizare, aceste proprietăți pot susține diferențierea tipurilor, completarea parametrilor și afișarea elementului în model și în documentație. O reprezentare care arată corect în 3D nu confirmă singură că familia are datele sau comportamentul MEP cerut.",
          "De aceea, descrie separat forma necesară și informația care trebuie să rămână utilizabilă în fișier. Dacă echipamentul apare în liste, precizează câmpurile și convenția de denumire aprobate de birou; dacă trebuie conectat la un sistem, notează cerințele MEP confirmate de proiectant.",
        ],
        links: [
          {
            label: "Autodesk: familiile Revit și proprietățile lor",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-4EBB97AD-C7B6-4828-91EB-BC0E99B81E43.htm",
          },
          {
            label: "Autodesk: proprietăți de tip și de instanță",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-GetStarted/files/GUID-7AEC5D66-C2E0-40E2-9504-3CC13781B87A.htm",
          },
        ],
      },
      {
        heading: "Verifică întâi familiile existente, apoi decide dacă este nevoie de una nouă",
        paragraphs: [
          "Autodesk recomandă să identifici familiile necesare și să cauți în biblioteca Revit, pe web, în template-urile Revit sau în template-ul biroului. Dacă găsești o familie potrivită, dar lipsește tipul cerut, poți porni de la un tip nou; dacă există una similară, poate fi adaptată. O familie nouă se justifică atunci când opțiunile existente nu acoperă cerința.",
          "Pentru ofertare, separă aceste cazuri: folosirea unei familii existente, modificarea unui RFA și crearea unei familii noi pot însemna scopuri diferite. Nu presupune că un obiect descărcat de la producător este deja pregătit pentru template-ul și sistemele proiectului.",
        ],
        links: [
          {
            label: "Autodesk: fluxul de lucru pentru familii încărcabile",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-5987A3C5-C2F2-438B-AA4D-58322F8E61BB.htm",
          },
        ],
      },
      {
        heading: "Stabilește cum trebuie să arate și să se comporte echipamentul",
        paragraphs: [
          "Înainte de modelare, confirmă variantele dimensionale, vederile în care elementul trebuie să apară, existența unei gazde, nivelul de detaliu și punctul de inserție. Aceste alegeri influențează geometria, vizibilitatea și felul în care familia se plasează în proiect. O vedere de plan pentru documentație poate cere altă reprezentare decât o vedere 3D folosită la coordonare.",
          "Pentru un echipament cu mai multe variante, trimite lista tipurilor și dimensiunile aprobate. Precizează și parametrii care trebuie să fie de tip sau de instanță, dacă proiectul folosește aceste valori în etichete ori schedule-uri. Valorile tehnice se preiau din documentația confirmată de proiectant, nu se deduc dintr-o imagine sau din forma carcasei.",
        ],
        links: [
          {
            label: "Autodesk: ce planifici înainte de a crea o familie încărcabilă",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Customize/files/GUID-AB5F6B3C-663F-4E0C-941E-E661A2914CDA.htm",
          },
        ],
      },
      {
        heading: "Conectorii contează când familia trebuie să participe într-un sistem MEP",
        paragraphs: [
          "În Revit, o componentă fără conectori nu poate participa în topologia unui sistem MEP. Dacă echipamentul trebuie conectat, clarifică disciplina fiecărui conector — de exemplu tubulatură, conducte sau electric — împreună cu poziția, dimensiunea și orientarea aprobate. Revit folosește dimensiunea și orientarea conectorului pentru a stabili ce componente compatibile se pot conecta.",
          "Pentru conectorii de tubulatură sau conductă, săgeata indică direcția în care este creat segmentul pentru completarea conexiunii, nu sensul curgerii. Nu folosi o captură 3D drept validare a sistemului. Responsabilul tehnic trebuie să confirme tipul, valorile și comportamentul cerute pentru proiect.",
        ],
        links: [
          {
            label: "Autodesk: conectorii din familiile MEP",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-92B74F31-03EB-4D14-93A1-BD4E4294A629.htm",
          },
          {
            label: "Autodesk: dimensiunea și orientarea conectorilor",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Customize/files/GUID-BE4F1954-1049-46EC-BCB2-D03D27B4C77A.htm",
          },
          {
            label: "Autodesk: sensul săgeții unui conector",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Customize/files/GUID-3181AA1C-7D3E-4D2F-8E06-ED74E6EEEFF5.htm",
          },
        ],
      },
      {
        heading: "Checklist: ce trimiți și ce decizii ceri înainte de începere",
        paragraphs: [
          "Atașează informațiile disponibile și marchează explicit ce trebuie confirmat de proiectant. O cerere clară poate include:",
        ],
        list: [
          "Echipamentul și varianta cerută, cu documentația tehnică sau fișierul furnizorului pe care proiectantul îl aprobă pentru modelare.",
          "Dimensiunile, punctul de inserție, poziția și orientarea în model, precum și nivelul de detaliu necesar în plan, secțiune și 3D.",
          "Familiile existente, template-ul biroului, versiunea Revit și regulile de numire sau de parametri care trebuie urmate.",
          "Pentru conectare: disciplina, numărul și poziția conectorilor, dimensiunile și celelalte valori confirmate pentru sistemul proiectat.",
          "Tipurile, parametrii și coloanele de schedule care intră în livrare, cu valorile de referință aprobate.",
          "Dacă scopul cere doar plasarea echipamentului în RVT sau include și modificarea/crearea familiei RFA; precizează dacă fișierul RFA se predă separat.",
          "Livrabilele cerute — RVT, planșe DWG și/sau PDF — și persoana care confirmă datele tehnice și acceptarea modelului.",
        ],
        note: "Nu completa prin presupunere dimensiunile, conexiunile, performanțele sau parametrii tehnici care nu au fost transmiși și aprobați.",
      },
      {
        heading: "Verifică familia în contextul în care va fi folosită",
        paragraphs: [
          "La predare, verifică elementul în fișierul și template-ul convenite: tipul și valorile cerute apar corect, reprezentarea este lizibilă în vederile agreate, iar câmpurile cerute sunt prezente în proprietăți și utilizabile în lista convenită. Dacă familia trebuie să se conecteze, controlul ei se face în contextul sistemului și al cerințelor aprobate, nu doar prin inspectarea formei 3D.",
          "Notează separat ce a fost modelat, ce date au fost furnizate și ce așteaptă confirmare. Acest control urmărește conformitatea livrabilului cu scopul scris; nu înlocuiește verificarea soluției de instalații, calculele sau aprobarea proiectantului responsabil.",
        ],
      },
      {
        heading: "Delimitează modelarea și documentația Revit MEP",
        paragraphs: [
          "NOD BIM preia modelarea Revit MEP și planșele HVAC, termice și electrice pe baza temei și a informațiilor tehnice primite. Dacă echipamentul necesită o familie RFA nouă ori modificată, include această cerință explicit în scop pentru evaluare; livrarea fișierului editabil se stabilește înainte de începere. Proiectarea, calculele, verificarea și semnătura de specialitate rămân la proiectantul responsabil.",
          "Pentru modelare și documentație Revit MEP, vezi serviciul și pregătește fișierele și criteriile de acceptare înainte de preluare.",
        ],
        links: [
          {
            label: "Modelare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
          {
            label: "Articol conex: ce conține un template Revit MEP bun",
            href: "/blog/template-revit-mep-bun",
          },
        ],
      },
    ],
  },
  {
    slug: "scara-viewporturilor-autocad-dwg-pdf",
    title: "Scara viewporturilor AutoCAD: ce confirmi la predarea DWG și PDF",
    metaTitle: "Scara viewporturilor AutoCAD la predarea DWG și PDF",
    description:
      "Află cum se deosebesc scara viewportului și scara de plot, ce blochează viewport lock și ce confirmi pentru un DWG și PDF la scară.",
    date: "2026-10-14",
    readingTime: 6,
    tags: [
      "AutoCAD",
      "DWG",
      "Layout",
      "Paper Space",
      "Model Space",
      "Viewport",
      "Scară de plot",
      "PDF",
    ],
    sections: [
      {
        paragraphs: [
          "Un DWG poate arăta corect în zona de desen și totuși să iasă pe hârtie la altă scară dacă se confundă dimensiunea modelului, scara fiecărui viewport și setarea de plotare. Pentru predarea DWG-ului împreună cu PDF-ul, clarifică separat scara vederilor și formatul paginii, apoi controlează rezultatul exportat.",
        ],
      },
      {
        heading: "Model Space păstrează geometria, Paper Space pregătește foaia",
        paragraphs: [
          "În fluxul obișnuit, desenezi geometria în Model Space la dimensiunea reală, folosind unitățile convenite. De exemplu, dacă unitatea aleasă este milimetrul, o distanță de 1 m înseamnă 1.000 de unități. În Paper Space, fiecare layout reprezintă o foaie; cartușul, notele și viewporturile sunt așezate în raport cu dimensiunea acelei foi.",
          "Un desen început de altcineva poate avea unități sau convenții care trebuie confirmate. Cere unitatea folosită și o dimensiune de referință validată înainte de a trata scara afișată drept dovadă că modelul este corect dimensionat.",
        ],
        links: [
          {
            label: "Autodesk: Model Space și Paper Space",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-990538B6-DDA1-4190-BCC0-BB5BA94C9879.htm",
          },
        ],
      },
      {
        heading: "Scara viewportului stabilește cât din model încape pe foaie",
        paragraphs: [
          "Viewportul este fereastra din layout prin care vezi o porțiune din Model Space. Scara sa raportează dimensiunea modelului la dimensiunea de pe foaie. Dacă unitățile modelului și ale foii sunt ambele milimetri, la 1:100 fiecare milimetru de pe foaie corespunde la 100 mm din model.",
          "Fiecare viewport poate avea propria scară, de exemplu o vedere generală la 1:100 și un detaliu la 1:20. Redimensionarea conturului viewportului schimbă zona vizibilă sau forma ferestrei, dar nu schimbă prin ea însăși scara vederii. Verifică proprietatea Standard Scale sau valoarea personalizată pentru fiecare viewport cerut.",
        ],
        links: [
          {
            label: "Autodesk: scara vederilor din viewporturile layoutului",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-LT-MAC/files/GUID-0DA94ACE-29D0-41C5-8B68-186EF463A734.htm",
          },
          {
            label: "Autodesk: modificarea scării unui viewport de layout",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-9929178F-64E4-4B76-BDE2-00BFDAEFC8B6.htm",
          },
        ],
      },
      {
        heading: "Scara de plotare controlează ieșirea paginii, nu vederea din viewport",
        paragraphs: [
          "Într-un layout există două relații de scară. Viewportul raportează modelul la foaie; scara de plotare raportează layoutul întreg la hârtie. Pentru o planșă la scară exactă, configurația obișnuită este scara cerută în viewport și plotarea layoutului la 1:1 pe formatul de hârtie convenit.",
          "La plotarea directă din Model Space, scara se stabilește la etapa de plotare. Opțiunea Fit to Paper încadrează zona aleasă în format și poate modifica factorul rezultat; nu o folosi dacă planșa trebuie măsurată la o scară fixă. Dacă documentul se predă ca PDF pentru consultare vizuală, spune asta separat de cerința unei scări fizice exacte. În dialogul documentat de Autodesk, Fit to Paper nu este disponibil când Plot Area este setat la Layout.",
        ],
        links: [
          {
            label: "Autodesk: cum se stabilește scara de plotare",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-89604826-0B55-4994-8214-1CA93FA66985.htm",
          },
          {
            label: "Autodesk: opțiunile din dialogul Plot",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-MAC-Core/files/GUID-D2820944-F8F0-4810-9E85-C41604FF58D9.htm",
          },
        ],
      },
      {
        heading: "Viewport lock păstrează scara după ce a fost aleasă",
        paragraphs: [
          "După ce ai setat și verificat scara unui viewport, activează Display Locked pentru a reduce riscul ca un zoom accidental să o schimbe. Autodesk precizează că, atunci când viewportul este blocat, zoomul se aplică întregului layout, iar scara viewportului rămâne neschimbată.",
          "Blocarea nu validează valoarea inițială și nu fixează formatul ori setările de plotare. Confirmă scara mai întâi, apoi blochează separat fiecare viewport relevant.",
        ],
        links: [
          {
            label: "Autodesk: blocarea scării unui viewport de layout",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-F9A37755-68A8-489D-B508-253EDD88F356.htm",
          },
        ],
      },
      {
        heading: "Ce confirmi înainte să ceri predarea DWG și PDF",
        paragraphs: [
          "O cerere completă îi permite desenatorului să pregătească planșele după scopul tău, fără să ghicească unitățile sau scara de pe fiecare vedere. Confirmă în scris următoarele:",
        ],
        list: [
          "DWG-ul de bază și emiterea pe care se lucrează; dacă există o dimensiune de control, transmite valoarea confirmată și unitatea.",
          "Layouturile care intră în livrare și formatul fizic al fiecărei foi, de exemplu A3 sau A1, împreună cu orientarea.",
          "Scara cerută pentru fiecare viewport sau vedere; precizează separat detaliile care folosesc altă scară.",
          "Dacă PDF-ul trebuie să păstreze scara când este tipărit la dimensiunea originală sau este doar pentru citire pe ecran.",
          "Dacă predarea include DWG editabil, PDF, sau ambele, și cine aprobă dimensiunile și informațiile tehnice afișate.",
          "Convenția de unități a desenului și orice excepție față de template-ul folosit de biroul tău.",
        ],
        note: "Scările, dimensiunile și conținutul cu semnificație tehnică trebuie confirmate de client sau de proiectantul responsabil.",
      },
      {
        heading: "Verifică fiecare viewport în DWG și fiecare pagină în PDF",
        paragraphs: [
          "În DWG, selectează viewporturile din layout și verifică scara din proprietăți, apoi confirmă Display Locked pentru cele a căror scară a fost aprobată. Înainte de export, deschide previzualizarea de plotare și verifică formatul, orientarea, zona Layout și încadrarea paginii.",
          "Deschide PDF-ul exportat și compară dimensiunea paginii și conținutul cu cerința convenită. Dacă este importantă scara pe hârtie, tipărește pagina la dimensiunea originală, fără redimensionarea de tip Fit, și compară o distanță de referință aprobată. Mărirea pe ecran nu înlocuiește controlul paginii tipărite la scara cerută.",
        ],
        links: [
          {
            label: "Autodesk: previzualizare și scara implicită la plotarea unui layout",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-MAC-Core/files/GUID-D2820944-F8F0-4810-9E85-C41604FF58D9.htm",
          },
        ],
      },
      {
        heading: "Ai nevoie de layouturi AutoCAD pregătite pentru predare?",
        paragraphs: [
          "Serviciile AutoCAD NOD BIM includ desenare și corecturi pe planșe existente, layouturi cu viewporturi și scări, precum și pregătirea fișierelor DWG și PDF. Trimite desenul, formatul foilor, scările solicitate și livrabilele dorite pentru evaluarea lucrării. Desenarea urmează informațiile furnizate; proiectarea, calculele, verificarea și semnătura de specialitate rămân la proiectantul responsabil.",
        ],
        links: [
          {
            label: "Servicii AutoCAD: planșe, corecturi DWG și layouturi",
            href: "/autocad-dwg",
          },
          {
            label: "Articol conex: ce clarifici la predarea unui DWG corectat",
            href: "/blog/corecturi-dwg-pdf-redline-layout-predare",
          },
        ],
      },
    ],
  },
  {
    slug: "coordonate-linkuri-revit-mep-externalizare",
    title: "Coordonatele linkurilor Revit MEP: ce clarifici înainte de externalizare",
    metaTitle: "Coordonate Revit MEP: poziționarea linkurilor",
    description:
      "Ce clarifici despre origini, coordonate partajate și controlul linkurilor Revit înainte de externalizarea modelării MEP.",
    date: "2026-10-13",
    readingTime: 7,
    tags: ["Revit MEP", "Coordonate partajate", "Legături Revit", "Externalizare", "BIM"],
    sections: [
      {
        paragraphs: [
          "Într-un model Revit MEP legat de arhitectură, structură sau topografie, traseele și planșele depind de poziția și orientarea referinței. Înainte de externalizare, biroul de proiectare trebuie să precizeze ce model este reperul și cum se așteaptă să fie poziționat în fișierul MEP.",
          "Revit oferă mai multe reguli de plasare. Numele opțiunii nu confirmă singur că două fișiere folosesc același reper. Fără fișierul gazdă, legăturile relevante și reperul confirmat de proiectant, nu se poate stabili dinainte care metodă aliniază corect proiectul.",
        ],
      },
      {
        heading: "Separă originea internă de punctele proiectului și ale topografiei",
        paragraphs: [
          "Revit folosește un sistem de coordonate al proiectului și unul de topografie. Project Base Point definește originea sistemului proiectului, iar Survey Point indică un reper în sistemul de topografie și oferă contextul amplasamentului. Internal Origin stă la baza sistemelor. Project Base Point poate fi mutat, deci nu presupune că mai coincide cu originea internă.",
          "Coordonatele partajate descriu poziția relativă a fișierelor legate. În cererea de modelare, precizează dacă reperul convenit este originea internă, un punct comun din model sau coordonatele de topografie.",
        ],
        links: [
          {
            label: "Autodesk: Project Base Point și Survey Point",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Model/files/GUID-68611F67-ED48-4659-9C3B-59C5024CE5F2.htm",
          },
          {
            label: "Autodesk: sistemele de coordonate în Revit",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Model/files/GUID-E67ED082-2556-475B-84A7-4605329F612F.htm",
          },
        ],
      },
      {
        heading: "Origin to Origin folosește origini interne aliniate",
        paragraphs: [
          "Opțiunea Auto - Origin to Origin plasează originea geometriei primite la originea internă a modelului gazdă. Într-un fișier Revit, aceasta nu înseamnă automat alinierea Project Base Point-urilor: punctul de bază poate fi mutat față de originea internă.",
          "Metoda este potrivită când fișierele au fost pregătite în jurul unui punct de origine comun. Autodesk o indică drept alegere uzuală în multe cazuri, dar recomandă By Shared Coordinates când modelul gazdă folosește coordonate partajate. Alege regula după convenția proiectului, nu doar după cum arată prima vedere.",
        ],
        links: [
          {
            label: "Autodesk: poziționarea importurilor și a legăturilor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Model/files/GUID-C922A152-0A30-4E27-BED2-BCE9FF2E5E30.htm",
          },
          {
            label: "Autodesk: legarea unui model Revit la alt model",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Collaborate/files/GUID-3D79F9CC-005B-4C4D-9F47-60CEAAE65638.htm",
          },
        ],
      },
      {
        heading: "By Shared Coordinates folosește o relație coordonată între fișiere",
        paragraphs: [
          "Auto - By Shared Coordinates poziționează geometria folosind coordonatele partajate. Folosește-o când relația dintre modelul gazdă și legături a fost definită și confirmată de echipa proiectului. Pentru proiecte cu mai multe legături, Autodesk recomandă coordonarea aceleiași poziții cu participanții proiectului.",
          "Dacă un model Revit legat nu împarte coordonate cu gazda, opțiunea poate folosi poziționarea Center to Center. Prin urmare, selectarea By Shared Coordinates nu creează singură coordonate comune și nu este dovadă că amplasarea corespunde ridicării sau modelului de referință.",
        ],
        links: [
          {
            label: "Autodesk: poziționarea partajată a modelelor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Collaborate/files/GUID-049BE99D-249F-4D1F-A79C-A348955AB49C.htm",
          },
          {
            label: "Autodesk: reguli pentru poziționarea importurilor și a legăturilor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Model/files/GUID-C922A152-0A30-4E27-BED2-BCE9FF2E5E30.htm",
          },
        ],
      },
      {
        heading: "Checklist: ce să clarifice biroul înainte de predare",
        paragraphs: [
          "Trimite instrucțiuni legate de legătura dintre modelele proiectului, nu doar o captură în care par să se suprapună. Include următoarele informații atunci când sunt relevante:",
        ],
        list: [
          "Care fișier este gazda și care este modelul de referință: arhitectură, structură sau topografie; indică revizia pe care trebuie să se bazeze lucrul.",
          "Ce regulă de plasare este convenită: Origin to Origin sau By Shared Coordinates; notează cine confirmă reperul de coordonate.",
          "Dacă se folosesc coordonate partajate, indică amplasamentul/site-ul denumit și sursa sa. Atașează datele de topografie aprobate dacă fac parte din proiect.",
          "Marchează un punct comun identificabil și poziția/orientarea așteptată. Menționează nivelurile și relația dintre Project North și True North dacă proiectul le diferențiază.",
          "Precizează versiunea Revit salvată pentru modelul gazdă și fiecare legătură, precum și dacă este permisă conversia unui fișier la o versiune mai nouă.",
          "Dacă modelele au faze diferite, indică ce corespondență de faze și ce vedere trebuie folosite pentru verificarea vizuală.",
        ],
      },
      {
        heading: "Verifică legătura în plan și în 3D",
        paragraphs: [
          "După plasare, compară modelul legat cu reperul confirmat în cel puțin o vedere de plan și într-o vedere 3D sau de elevație. Verifică punctul comun, orientarea și nivelurile, apoi afișează punctele de bază și de topografie ale legăturii pentru a vedea relația dintre sisteme.",
          "Dacă legătura nu apare în vedere, verifică mai întâi vizibilitatea și disciplina vederii. Autodesk indică disciplina Coordination pentru afișarea elementelor din toate disciplinele. Dacă geometria pare deplasată, notează vederea și reperul așteptat și cere confirmarea sursei; nu trage linkul până când suprapunerea pare convenabilă.",
        ],
        links: [
          {
            label: "Autodesk: legarea unui model și afișarea coordonatelor de bază",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/Revit-Collaborate/files/GUID-3D79F9CC-005B-4C4D-9F47-60CEAAE65638.htm",
          },
        ],
      },
      {
        heading: "Acquire și Publish schimbă relația coordonatelor",
        paragraphs: [
          "În proprietățile unei legături, Acquire preia coordonatele linkului în modelul gazdă, iar Publish transmite coordonatele gazdei către link. Autodesk arată că operația schimbă sistemul de coordonate folosit de unul dintre modele și cere reconcilierea pozițiilor.",
          "Aceste comenzi nu sunt o corecție vizuală fără efecte asupra fișierelor. Folosește-le numai după ce responsabilul proiectului confirmă modelul de referință și autorizează modificarea relației dintre fișiere.",
          "În Revit Cloud Worksharing nu se pot publica coordonate partajate către modelul legat; Autodesk permite preluarea lor prin Acquire. Convenția trebuie clarificată și în funcție de modul de colaborare al proiectului.",
        ],
        links: [
          {
            label: "Autodesk: Acquire sau Publish prin proprietățile legăturii",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-008933F3-DE4C-471F-890A-1A4B82D9C808.htm",
          },
        ],
      },
      {
        heading: "Versiunea și faza se verifică separat de poziționare",
        paragraphs: [
          "Cere versiunea Revit a gazdei și a fiecărui fișier legat. La legarea unui model care necesită upgrade, Revit afișează un mesaj. Upgrade-ul făcut pentru legare este temporar și nu salvează linkul odată cu gazda; actualizarea permanentă cere deschiderea și salvarea separată a modelului legat. După upgrade și salvare, modelul nu mai poate fi deschis cu versiunea anterioară. Clarifică dinainte cu proprietarul dacă este permisă această conversie.",
          "Fazele contează numai când proiectul trebuie să afișeze stări diferite ale lucrării. Pentru un link Revit cu mai multe faze, verifică Phase Mapping și setările vederii; ele controlează corespondența și afișarea fazelor, nu stabilesc coordonatele comune.",
        ],
        links: [
          {
            label: "Autodesk: legături Revit care necesită upgrade",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-5DEE0468-9BB9-49BF-8605-9B3C8F1CE939.htm",
          },
          {
            label: "Autodesk: maparea fazelor între modele legate",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-97E3F329-B78A-4854-841D-CDE2EAA1FD73.htm",
          },
        ],
      },
      {
        heading: "Coordonatele și proiectarea rămân la responsabilul proiectului",
        paragraphs: [
          "Modelarea Revit MEP poate urma fișierele, coordonatele și standardele confirmate de biroul de proiectare. Alegerea reperului de topografie, validarea poziției proiectului și deciziile tehnice rămân la proiectantul responsabil. Un link care se suprapune vizual nu verifică soluția tehnică și nu ține loc de măsurători sau de validarea coordonatelor.",
          "Pentru modelare și documentație HVAC, termică sau electrică în Revit, consultă serviciul și clarifică fișierele și scopul proiectului înainte de preluare.",
        ],
        links: [
          {
            label: "Modelare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
          {
            label: "Ce fișiere trimiți pentru modelarea Revit MEP",
            href: "/blog/ce-fisiere-trimiti-pentru-modelare-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "mentenanta-hvac-excel-sau-cmms",
    title: "Mentenanța HVAC: Excel sau un CMMS?",
    metaTitle: "Mentenanță HVAC: Excel sau CMMS?",
    description:
      "Află când ajunge un tabel pentru echipamente și revizii HVAC și când un CMMS ajută la ordine de lucru, scadențe, responsabili și istoric.",
    date: "2026-10-12",
    readingTime: 7,
    tags: ["HVAC", "Mentenanță", "CMMS", "Excel", "Mentenanță preventivă"],
    sections: [
      {
        paragraphs: [
          "Pentru mentenanța HVAC, alegerea dintre Excel și un CMMS ține mai puțin de numărul de funcții și mai mult de felul în care sunt urmărite echipamentele, scadențele și intervențiile. Un tabel poate fi suficient dacă există puține active, un responsabil clar și un mod consecvent de a înregistra fiecare lucrare. Un CMMS devine util când lucrările recurente, mai mulți oameni sau mai multe locații fac dificilă păstrarea aceleiași imagini.",
          "Un CMMS este un sistem de administrare a mentenanței. El poate centraliza activele, solicitările, ordinele de lucru și planurile preventive. Nu stabilește singur intervalul tehnic potrivit unui anumit echipament și nu înlocuiește documentația producătorului ori deciziile responsabilului de mentenanță.",
        ],
        links: [
          {
            label: "DOE/FEMP: Operations & Maintenance Best Practices Guide, Release 3.0",
            href: "https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf",
          },
        ],
      },
      {
        heading: "Când ajunge Excel și când merită un CMMS",
        paragraphs: [
          "Înainte să migrezi datele, descrie fluxul real: cine observă o problemă, cine aprobă lucrarea, cine o execută, cum afli că este terminată și unde rămân constatările. Ghidul DOE/FEMP recomandă evaluarea nevoilor și a funcțiilor necesare înaintea alegerii unui CMMS; avertizează și asupra funcțiilor prea complexe pentru ce poate administra echipa.",
        ],
        table: {
          head: ["Situație", "Excel poate ajunge", "Un CMMS poate fi mai potrivit"],
          rows: [
            [
              "Responsabili și locații",
              "Un singur responsabil actualizează același registru, iar versiunea curentă este ușor de găsit.",
              "Mai mulți tehnicieni sau administratori trebuie să vadă aceeași lucrare și să-i schimbe responsabilul ori starea.",
            ],
            [
              "Scadențe",
              "Revizuirea periodică a unei liste de termene este ușor de făcut și verificat.",
              "Există multe lucrări recurente și este util ca planurile să genereze ordine de lucru și să apară într-un calendar.",
            ],
            [
              "Istoric",
              "Intervențiile pot fi adăugate ca rânduri noi fără să fie suprascris istoricul.",
              "Trebuie căutate rapid lucrările, constatările și atașamentele pentru un echipament sau o locație.",
            ],
            [
              "Complexitate",
              "Procesul este stabil, iar formulele și câmpurile pot fi menținute fără automatizări fragile.",
              "Urmărirea manuală produce sarcini dublate, date lipsă sau neclaritate privind ce este în lucru.",
            ],
          ],
        },
        links: [
          {
            label: "Ghidul DOE/FEMP despre evaluarea nevoii și funcțiile CMMS",
            href: "https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf",
          },
        ],
      },
      {
        heading: "Descarcă două registre pentru a începe în Excel",
        paragraphs: [
          "Poți începe fără un abonament: descarcă registrul de echipamente și registrul de ordine de lucru, apoi folosește același cod de echipament în ambele. Fișierele CSV sunt gratuite, cu separator punct și virgulă și diacritice UTF-8. În Excel, dacă datele apar într-o singură coloană, importă fișierul și selectează separatorul punct și virgulă.",
          "Șterge rândul DEMO înainte de utilizare și completează numai datele verificate ale echipamentelor tale. Fiecare intervenție primește un rând nou în registrul de ordine de lucru, pentru a păstra istoricul. Sursa intervalului și scadențele se completează după documentația modelului și procedura aplicabilă.",
        ],
        note: "Sunt șabloane independente pentru organizarea datelor. Nu reprezintă un plan tehnic de mentenanță și nu este garantat importul lor direct în FreeMaint sau alt CMMS.",
        links: [
          {
            label: "Descarcă registrul de echipamente HVAC (CSV pentru Excel)",
            href: "/resurse/registru-echipamente-hvac.csv",
          },
          {
            label: "Descarcă registrul de ordine de lucru HVAC (CSV pentru Excel)",
            href: "/resurse/registru-ordine-de-lucru-hvac.csv",
          },
        ],
      },
      {
        heading: "Începe cu un registru de echipamente folositor",
        paragraphs: [
          "Indiferent de instrument, registrul trebuie să lege fiecare intervenție de echipamentul corect. Folosește un identificator unic și păstrează informațiile utile pentru localizare, identificare și planificare. Nu completa după presupuneri câmpurile necunoscute; marchează-le pentru verificare la echipament sau în documentația existentă.",
        ],
        list: [
          "Identificator stabil și denumire ușor de recunoscut, de exemplu CTA-01 sau Split-Oficiu-02.",
          "Clădirea, nivelul și încăperea ori zona în care este montat echipamentul.",
          "Tipul echipamentului, producătorul, modelul și seria, când sunt disponibile.",
          "Linkul sau locația manualului potrivit modelului și reviziei echipamentului.",
          "Planul sau procedura aplicabilă, cu sursa intervalului și persoana care validează revizia.",
          "Data ultimei lucrări, lucrarea efectuată, responsabilul, starea și următoarea scadență.",
        ],
        links: [
          {
            label: "FreeMaint Docs: înregistrarea unui activ și câmpurile sale",
            href: "https://freemaint.com/docs/assets/registering",
          },
        ],
      },
      {
        heading: "Separă planul preventiv de ordinul de lucru",
        paragraphs: [
          "Un plan preventiv descrie ce lucrare se repetă și după ce regulă se planifică. Un ordin de lucru este intervenția concretă: ce trebuie făcut, pentru ce activ și locație, cine răspunde, care este termenul și ce documente sau constatări se atașează. O solicitare de intervenție poate porni, la rândul ei, o lucrare corectivă în afara calendarului preventiv.",
          "În Excel, păstrează registrul activelor separat de istoricul lucrărilor sau folosește foi legate prin același identificator. Într-un CMMS, verifică dacă activul și locația sunt asociate ordinului, dacă poți atribui responsabilul și dacă stările reflectă fluxul folosit în realitate. Nu suprascrie rândul ultimei revizii cu o dată nouă: adaugă o înregistrare nouă pentru a păstra istoricul.",
        ],
        links: [
          {
            label: "FreeMaint Docs: ce conține și cum se urmărește o ordine de lucru",
            href: "https://freemaint.com/docs/getting-started/create-work-order",
          },
          {
            label: "DOE/FEMP: CMMS și istoricul lucrărilor",
            href: "https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf",
          },
        ],
      },
      {
        heading: "Intervalul se preia din documentația echipamentului",
        paragraphs: [
          "Înregistrează sursa intervalului, nu doar frecvența introdusă într-un calendar. Ghidul DOE/FEMP precizează că îndrumările sale generale nu înlocuiesc specificațiile și recomandările producătorului. Pentru un aparat HVAC, verifică manualul potrivit modelului și reviziei, apoi notează cerința și locul din document din care a fost preluată. Dacă intervalul trebuie adaptat condițiilor de exploatare, consemnează cine l-a verificat și pe ce bază.",
          "Un plan calendaristic poate urmări o periodicitate exprimată în timp. Dacă sarcina depinde de ore de funcționare sau de alte citiri, verifică dacă instrumentul și planul ales pot folosi acel tip de declanșare. Software-ul poate calcula următoarea scadență după regula introdusă; nu validează că regula este corectă pentru echipament.",
        ],
        links: [
          {
            label: "DOE/FEMP: recomandările producătorului și programul preventiv",
            href: "https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf",
          },
          {
            label:
              "FreeMaint Docs: programarea mentenanței pe timp și recomandarea de pornire de la intervalul producătorului",
            href: "https://freemaint.com/docs/preventive-maintenance/optimizing",
          },
          {
            label: "FreeMaint Docs: planuri preventive calendaristice",
            href: "https://freemaint.com/docs/preventive-maintenance/time-based",
          },
        ],
      },
      {
        heading: "Exemplu ipotetic: o clădire mică, un responsabil",
        paragraphs: [
          "Imaginează-ți o clădire cu o unitate rooftop și câteva aparate split, iar o singură persoană ține registrul și verifică termenele. Într-un tabel, fiecare echipament are un cod și o locație; manualul corect este atașat sau localizat; periodicitatea este introdusă numai după verificarea cerinței pentru modelul respectiv; fiecare intervenție se adaugă ca înregistrare nouă, cu dată, responsabil și observații.",
          "Dacă aceeași persoană poate verifica lista la intervalul stabilit, tabelul poate rămâne suficient. Dacă lucrările ajung să fie împărțite între tehnicieni, locațiile se înmulțesc ori nimeni nu mai știe ce ordin este deschis, testează un CMMS pe câteva active reprezentative. Acesta este un exemplu de proces, nu o măsurare a economiilor sau a performanței.",
        ],
      },
      {
        heading: "Ce oferă FreeMaint la data verificării",
        paragraphs: [
          "La consultarea paginii oficiale de prețuri din 12 octombrie 2026, FreeMaint afișa Core la 0 USD și Starter de la 29 USD pe companie pe lună, cu taxele aplicabile calculate la checkout. Pagina listează în Core utilizatori, active și ordine de lucru nelimitate, planuri preventive calendaristice, solicitări și locații. Starter adaugă, între altele, contoare și declanșatoare preventive bazate pe citiri, plus export PDF/Excel. Prețul și funcțiile sunt un instantaneu al paginii consultate și trebuie reverificate înaintea unei decizii.",
        ],
        links: [
          {
            label: "FreeMaint: prețuri și comparația planurilor",
            href: "https://freemaint.com/pricing",
          },
          {
            label: "FreeMaint Docs: declanșatoare de mentenanță pe contoare",
            href: "https://freemaint.com/docs/preventive-maintenance/meter-based",
          },
        ],
      },
      {
        heading: "Testează exportul și planul înainte de migrare",
        paragraphs: [
          "Exportul merită verificat pe modulul, formatul și planul de care ai nevoie, nu doar printr-o afirmație generală că datele pot fi exportate. La verificarea read-only din 7 octombrie 2026, exportul Assets în format Excel/CSV din contul Core a afișat mesajul că funcția bulk export cere Starter. Pe 8 octombrie, arhiva JSON a workspace-ului existent s-a descărcat; testul respectiv a confirmat acea cale de arhivare, nu toate exporturile individuale.",
          "La consultarea din 12 octombrie, tabelul de planuri FreeMaint pune exportul PDF/Excel în Starter, dar FAQ-ul menționează CSV import/export în Core, iar paginile de documentație despre export și portabilitate descriu exporturi CSV/Excel fără o limitare de plan. Aceste afirmații nu se potrivesc complet cu mesajul observat în modulul Assets. Înainte de a migra, verifică din contul propriu formatul exact, modulul, volumul și permisiunile necesare; păstrează separat o copie verificată a datelor.",
        ],
        links: [
          {
            label: "FreeMaint: comparația planurilor și FAQ-ul",
            href: "https://freemaint.com/pricing",
          },
          {
            label: "FreeMaint Docs: exportul din module",
            href: "https://freemaint.com/docs/import-export/data-export",
          },
          {
            label: "FreeMaint Docs: formate și portabilitatea datelor",
            href: "https://freemaint.com/docs/import-export/data-portability",
          },
        ],
      },
      {
        heading: "O verificare practică înainte să alegi",
        list: [
          "Numără echipamentele și locațiile, apoi identifică cine va administra registrul și cine va închide lucrările.",
          "Ia câteva active diferite și confirmă că manualul, modelul și intervalul sunt asociați corect fiecăruia.",
          "Încearcă un caz preventiv și unul corectiv: planificare, atribuire, stare, atașament și păstrarea istoricului.",
          "Verifică dacă aplicația oferă calendarul sau declanșatorul cerut de procedură, fără să presupui că toate tipurile de plan sunt disponibile în fiecare abonament.",
          "Exportă date de test din exact ecranul și formatul de care depinzi, apoi deschide fișierul și confirmă că identificatorii și câmpurile utile sunt păstrate.",
          "Compară funcțiile cu nevoia reală și timpul disponibil pentru administrare; un CMMS folosit parțial poate lăsa același gol de evidență ca un tabel neactualizat.",
        ],
        links: [
          {
            label: "DOE/FEMP: evaluarea nevoii și a capacității de utilizare a unui CMMS",
            href: "https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf",
          },
        ],
      },
      {
        heading: "Transparență privind recomandarea",
        paragraphs: [
          "FreeMaint este un produs furnizat de FreeMaint, nu un serviciu de mentenanță HVAC livrat de NOD BIM. Pagina NOD BIM de recomandări conține linkul afiliat; dacă alegi oferta prin acea pagină, NOD BIM poate primi comision pentru plățile eligibile. Contul gratuit nu generează comision. Alegerea unui CMMS rămâne opțională: folosește instrumentul care permite echipei tale să păstreze corect registrul și istoricul.",
        ],
        links: [
          {
            label: "Vezi oferta FreeMaint și condițiile afișate de NOD BIM",
            href: "/recomandari",
          },
          {
            label: "FreeMaint: pagina oficială a programului de afiliere",
            href: "https://freemaint.com/affiliates/kit",
          },
        ],
      },
      {
        heading: "Surse primare consultate la 12 octombrie 2026",
        paragraphs: [
          "Pentru organizarea mentenanței am folosit ghidul DOE/FEMP Operations & Maintenance Best Practices Guide, Release 3.0. Pentru funcțiile și limitele produsului am verificat pagina FreeMaint de prețuri și documentația oficială despre active, ordine de lucru, planuri preventive și export. Capturile și notele interne consemnează testele read-only din 7–8 octombrie 2026.",
        ],
        links: [
          {
            label: "DOE/FEMP: Operations & Maintenance Best Practices Guide, Release 3.0",
            href: "https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf",
          },
          {
            label: "FreeMaint: prețuri și funcții pe planuri",
            href: "https://freemaint.com/pricing",
          },
          {
            label: "FreeMaint Docs: active, ordine de lucru, planuri preventive și export",
            href: "https://freemaint.com/docs",
          },
        ],
      },
    ],
  },
  {
    slug: "corectare-atribute-blocuri-autocad-dwg",
    title: "Blocuri AutoCAD cu atribute: cum corectezi valorile din DWG",
    metaTitle: "Corectare atribute de bloc în AutoCAD și DWG",
    description:
      "Ai identificatori sau texte greșite în blocurile unui DWG? Vezi ce modifici la o singură inserție, ce ține de definiția blocului și ce trimiți pentru o corectură clară.",
    date: "2026-10-12",
    readingTime: 5,
    tags: ["AutoCAD", "DWG", "Blocuri", "Atribute", "Corecturi"],
    sections: [
      {
        paragraphs: [
          "Un DWG poate afișa același simbol în mai multe locuri, dar fiecare inserție poate avea o valoare proprie: un cod, un număr de încăpere sau un câmp din cartuș. Dacă etichetele sunt goale, greșite ori formatate diferit, cererea de corectură trebuie să precizeze dacă se schimbă o singură inserție sau structura blocului.",
          "Distincția contează înainte de estimare: modificarea unui text punctual nu implică redesenarea planșei, iar sincronizarea definiției unui bloc nu înlocuiește automat valorile individuale.",
        ],
      },
      {
        heading: "Verifică dacă textul este atribut sau text obișnuit",
        paragraphs: [
          "Definiția blocului păstrează geometria comună, iar fiecare inserție din desen este o referință la acea definiție. Un atribut este un câmp al blocului a cărui valoare poate varia între referințe. Autodesk folosește drept exemple numărul unei încăperi și informațiile dintr-un cartuș.",
          "Textul obișnuit inclus în definiție se repetă în fiecare inserție. De aceea, înainte să ceri schimbarea unui cod, verifică dacă este atribut, text fix sau geometrie desenată. Aspectul din plan nu arată singur cum este construit.",
        ],
        links: [
          {
            label: "Autodesk: blocuri, referințe și atribute",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-OnBoarding/files/ACD_FOUNDATIONS_MAIN11.html",
          },
        ],
      },
      {
        heading: "Alege nivelul corect al corecturii",
        paragraphs: [
          "Descrie problema în funcție de ce trebuie să se schimbe. O listă de valori noi nu indică neapărat dacă se modifică o singură inserție, toate referințele aceluiași bloc sau chiar geometria simbolului.",
        ],
        table: {
          head: ["Problema observată", "Ce trebuie clarificat", "Ce să transmiți"],
          rows: [
            [
              "Un singur cod sau o singură denumire este greșită",
              "Care inserție și care atribut se modifică?",
              "Planșa, zona, eticheta și perechea valoare veche–valoare aprobată.",
            ],
            [
              "Eticheta ori afișarea este greșită în bloc",
              "Se schimbă definiția? Se aplică referințelor existente?",
              "Numele blocului, aspectul dorit și inserțiile vizate.",
            ],
            [
              "Mai multe coduri individuale trebuie corectate",
              "Care este lista confirmată pentru fiecare inserție?",
              "Un tabel cu poziția blocului și valoarea aprobată pentru fiecare câmp.",
            ],
            [
              "Simbolul sau geometria este greșită",
              "Este necesară o intervenție grafică separată?",
              "O observație marcată și sursa care confirmă geometria cerută.",
            ],
          ],
        },
        note: "Tabelul este o propunere pentru delimitarea cererii. Valorile și geometria cu semnificație tehnică trebuie confirmate de proiectantul responsabil.",
      },
      {
        heading: "ATTEDIT și Block Attribute Manager fac schimbări diferite",
        paragraphs: [
          "Pentru valoarea dintr-o anumită referință de bloc, comanda ATTEDIT deschide editarea atributelor acelei referințe. Este potrivită când se corectează, de exemplu, un singur cod identificat pe planșă.",
          "Block Attribute Manager modifică definiția atributului: tagul, promptul, valoarea implicită, modul de afișare și alte proprietăți. Înainte de aplicare, stabilește dacă modificarea se aplică inserțiilor existente sau doar celor noi.",
        ],
        links: [
          {
            label: "Autodesk: ATTEDIT pentru valorile unei referințe",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-AB03D5EE-6B27-492A-8147-671D0F536CB5.htm",
          },
          {
            label: "Autodesk: modificarea definițiilor atributelor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-F351FDBB-2731-40C1-A186-1B1F47779E32.htm",
          },
        ],
      },
      {
        heading: "Sincronizarea definiției nu rescrie valorile",
        paragraphs: [
          "Block Attribute Manager poate sincroniza referințele existente cu definiția curentă. Autodesk precizează că Sync actualizează proprietățile atributelor, dar nu schimbă valorile atribuite fiecărei referințe. Schimbarea tagului, a promptului sau a valorii implicite nu înlocuiește automat valorile deja completate.",
          "Prin urmare, dacă mai multe coduri sunt incorecte, sincronizarea nu este o înlocuire în masă a codurilor. Pregătește separat lista valorilor aprobate și leagă fiecare valoare de inserția corectă. Dacă managerul evidențiază taguri duplicate, clarifică structura înainte de redenumirea lor.",
        ],
        links: [
          {
            label: "Autodesk: editarea și sincronizarea atributelor existente",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-Core/files/GUID-889213DA-A3AF-4020-89F0-1E5049AD26EC.htm",
          },
        ],
      },
      {
        heading: "Pregătește lista înainte de corectarea multor inserții",
        paragraphs: [
          "Pentru un desen cu multe blocuri, valorile atributelor pot fi extrase într-un tabel sau într-un fișier CSV. Compară lista cu datele aprobate de proiectant și notează diferențele care trebuie corectate. Exportul arată valorile existente; nu confirmă că sunt corecte tehnic.",
          "Înainte de modificare, păstrează desenul de bază și verifică o inserție reprezentativă. După intervenție, compară valorile și aspectul cu lista aprobată și deschide PDF-ul rezultat pentru a controla ce se vede pe planșă.",
        ],
        links: [
          {
            label: "Autodesk: stocarea și extragerea valorilor atributelor",
            href: "https://help.autodesk.com/cloudhelp/2027/ENU/AutoCAD-OnBoarding/files/ACD_FOUNDATIONS_MAIN11.html",
          },
        ],
      },
      {
        heading: "Checklist înainte să ceri corectura",
        list: [
          "Trimite DWG-ul de lucru și identifică emiterea folosită ca bază.",
          "Marchează planșa și poziția fiecărei inserții vizate.",
          "Indică tagul și valoarea actuală, apoi valoarea aprobată.",
          "Precizează dacă se schimbă o singură inserție sau definiția blocului.",
          "Confirmă cine aprobă valorile și geometria cu semnificație tehnică.",
          "Stabilește livrabilele: DWG editabil, PDF sau ambele.",
        ],
        note: "Checklistul organizează preluarea și verificarea desenului; nu înlocuiește verificarea proiectantului responsabil.",
      },
      {
        heading: "Corecturi AutoCAD pe un DWG existent",
        paragraphs: [
          "Serviciile AutoCAD NOD BIM includ corecturi pe DWG-uri existente și organizarea blocurilor. Trimite desenul, valorile confirmate și cerințele de livrare pentru evaluarea lucrării; costul se stabilește după verificarea fișierelor și înainte de începere. Desenarea și documentarea nu înlocuiesc soluțiile tehnice, calculele sau semnătura proiectantului responsabil.",
        ],
        links: [
          {
            label: "Servicii AutoCAD: corecturi și pregătire DWG/PDF",
            href: "/autocad-dwg",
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
    slug: "predare-model-revit-mep-central-local-copie",
    title: "Model Revit MEP la predare: worksharing sau copie independentă?",
    metaTitle: "Predare model Revit MEP: worksharing sau copie independentă",
    description:
      "Înainte să trimiți un model Revit MEP, stabilește dacă destinatarul continuă lucrul în proiectul partajat sau are nevoie de o copie independentă.",
    date: "2026-10-10",
    readingTime: 5,
    tags: ["Revit MEP", "Worksharing", "Predare model", "RVT"],
    sections: [
      {
        paragraphs: [
          "Ai primit un fișier RVT și trebuie să continui modelarea sau planșele. Înainte să începi, clarifică dacă fișierul face parte dintr-un proiect cu worksharing și ce fel de predare așteaptă proprietarul. O copie locală folosită în worksharing nu este automat o copie independentă: poate aparține încă fluxului de sincronizare cu modelul central.",
          "Diferența contează când mai multe persoane lucrează pe același proiect, când există elemente cu proprietari diferiți sau când se cere o versiune separată pentru verificare. Cere tipul de acces și rezultatul dorit înainte să schimbi modelul.",
        ],
      },
      {
        heading: "Ce rol au modelul central și copia locală?",
        paragraphs: [
          "Într-un proiect workshared, modelul central păstrează proiectul comun și informațiile despre cine deține workset-urile și elementele. Fiecare participant lucrează în propria copie locală; prin Synchronize with Central publică modificările către modelul comun și primește schimbările celorlalți.",
          "Prin urmare, simpla trimitere a unui fișier local nu confirmă că destinatarul poate continua colaborarea. Trebuie clarificat accesul la modelul central, starea ultimei sincronizări și dacă modificările locale au fost deja publicate.",
        ],
        links: [
          {
            label: "Autodesk: fluxul unui proiect workshared",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-D9797137-09C7-4F92-AFC3-670202D043E2.htm",
          },
          {
            label: "Autodesk: lucrul într-un proiect în echipă",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-D2579433-CBF9-4853-8BE6-1D6013CD3BFC.htm",
          },
        ],
      },
      {
        heading: "Când trebuie să continue aceeași colaborare",
        paragraphs: [
          "Dacă modificările trebuie să ajungă în același proiect, stabilește cu proprietarul cum se oferă accesul la modelul central și ce rol primește fiecare persoană. Nu lucra pe o copie paralelă prezentată drept modelul curent: schimbările făcute acolo nu ajung automat la ceilalți participanți.",
          "Înainte de intervenție, cere confirmarea că modelul a fost sincronizat și că sursele de care depinde — de exemplu modele Revit legate — sunt disponibile în contextul proiectului. Dacă nu ai accesul sau fișierele necesare, marchează limita și cere clarificare; nu repoziționa ori înlocui legături doar ca să dispară avertismentele.",
        ],
      },
      {
        heading: "Când este necesară o copie independentă",
        paragraphs: [
          "Pentru o verificare sau editare separată, proprietarul poate pregăti o copie detașată de modelul central. Autodesk explică faptul că, după Detach from Central, copia nu mai păstrează calea și informațiile de permisiuni ale modelului inițial și nu poate sincroniza schimbări înapoi către acesta. La salvare, ea devine un model separat.",
          "La detașare trebuie aleasă și păstrarea sau eliminarea workset-urilor. Eliminarea lor șterge workset-urile, atribuirea elementelor și setările de vizibilitate asociate; acestea nu pot fi recuperate. Alegerea aparține persoanei responsabile de proiect. Nu detașa și nu elimina workset-uri fără acordul proprietarului și fără să fie clar ce se întâmplă cu rezultatul.",
        ],
        links: [
          {
            label: "Autodesk: deschiderea independentă a unui model workshared",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-2B3E48F7-96A3-4379-BF6B-538D8C9ED5EF.htm",
          },
          {
            label: "Autodesk: detașarea și eliminarea workset-urilor",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-6A3C4C65-ED01-4F73-8F7E-5D63F205CF9B.htm",
          },
        ],
      },
      {
        heading: "Checklist înainte de predarea fișierului",
        list: [
          "Este modelul workshared sau un proiect RVT obișnuit?",
          "Destinatarul trebuie să continue sincronizarea în proiectul existent sau să lucreze separat?",
          "Care este ultima versiune confirmată și există modificări locale nesincronizate?",
          "Cine aprobă accesul, detașarea și alegerea privind workset-urile?",
          "Ce modele legate și alte surse sunt necesare pentru contextul de lucru?",
          "Ce se predă la final: modificări în proiectul comun, un RVT independent, planșe sau documente exportate?",
        ],
        note: "Checklistul delimitează predarea; nu înlocuiește regulile de colaborare stabilite de proprietarul proiectului.",
      },
      {
        heading: "Înainte de continuarea modelării Revit MEP",
        paragraphs: [
          "Odată stabilite accesul, starea modelului și livrabilele, poți descrie clar partea de modelare sau documentație care trebuie continuată. Ghidurile conexe te ajută să verifici modelul și să pregătești fișierele pentru evaluare.",
          "NOD BIM preia lucrări delimitate de modelare și planșe Revit MEP după clarificarea fișierelor și a cerințelor. Soluția tehnică și semnarea proiectului rămân la proiectanții responsabili.",
        ],
        links: [
          {
            label: "Cum verifici un model Revit primit",
            href: "/blog/cum-verifici-un-model-revit-primit",
          },
          {
            label: "Ce fișiere trimiți pentru modelare MEP",
            href: "/blog/ce-fisiere-trimiti-pentru-modelare-mep",
          },
          {
            label: "Servicii de modelare și documentație Revit MEP",
            href: "/revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "xref-lipsa-autocad-preluare-dwg",
    title: "DWG cu Xref lipsă: ce verifici înainte de preluare",
    metaTitle: "Xref lipsă în AutoCAD: preluarea corectă a DWG-ului",
    description:
      "Ai primit un DWG cu referințe externe lipsă? Vezi cum clarifici sursele, căile și poziționarea înainte de a cere continuarea desenării în AutoCAD.",
    date: "2026-10-08",
    readingTime: 5,
    tags: ["AutoCAD", "Xref", "Preluare DWG", "Referințe externe"],
    sections: [
      {
        paragraphs: [
          "Ai primit un DWG care se deschide, dar lipsesc pereți, echipamente sau o parte din plan. Înainte să ceri redesenarea elementelor absente, verifică dacă desenul depinde de alte fișiere. Uneori, problema este o referință externă lipsă sau o legătură către un folder care exista numai pe calculatorul expeditorului.",
          "Pentru continuarea desenării în AutoCAD, trebuie stabilit ce conține fișierul principal, ce vine din surse externe și unde sunt permise modificările. Această verificare ajută la definirea lucrării înainte de ofertă.",
        ],
      },
      {
        heading: "Un Xref păstrează legătura cu un alt DWG",
        paragraphs: [
          "În terminologia AutoCAD, un Xref este o referință externă către un fișier DWG. Desenul gazdă afișează conținutul din Model Space al sursei, printr-o legătură. Actualizările sursei salvate se reflectă la redeschiderea gazdei sau la reîncărcarea referinței.",
          "Prin urmare, un plan vizibil în DWG-ul principal poate aparține altui fișier. Pentru o corectură, precizează dacă se schimbă desenul gazdă ori sursa referențiată. Cere păstrarea legăturilor dacă sursele trebuie actualizate ulterior; integrarea permanentă prin Bind este o decizie separată, de confirmat cu proprietarul documentației.",
        ],
        links: [
          {
            label: "Autodesk: legătura dintre desenul gazdă și Xref",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-A987D2FF-45BD-474E-99C1-E6316A42F667.htm",
          },
        ],
      },
      {
        heading: "Identifică fișierul de lucru și sursele acceptate",
        paragraphs: [
          "Mai multe DWG-uri cu nume asemănătoare nu explică automat care este versiunea acceptată pentru lucru. Indică desenul principal, emiterea folosită ca bază și responsabilul care confirmă sursele. Data salvării poate ajuta la identificare, însă nu înlocuiește această confirmare.",
          "Trimite și un PDF de referință care arată configurația așteptată. Acesta permite compararea vizuală a planului deschis cu documentul transmis. Marchează separat sursele care trebuie doar afișate și fișierele în care sunt autorizate corecturi. Astfel, repararea unei legături nu se confundă cu modificarea desenului altui colaborator.",
        ],
      },
      {
        heading: "Starea referinței arată ce trebuie investigat",
        paragraphs: [
          "Paleta External References, deschisă și prin comanda EXTERNALREFERENCES, listează referințele și starea lor. Tree View arată și fișierele referențiate în interiorul altor surse. Nu trata toate elementele absente ca fișiere pierdute.",
        ],
        table: {
          head: ["Stare", "Semnificație", "Ce clarifici înainte de lucru"],
          rows: [
            [
              "Unloaded",
              "Referința este neîncărcată temporar; legătura este păstrată.",
              "Trebuia păstrată ascunsă sau trebuie reîncărcată?",
            ],
            [
              "Not Found",
              "Fișierul nu este găsit în căile de căutare valide.",
              "Lipsește sursa sau trebuie corectată calea?",
            ],
            [
              "Unresolved",
              "Fișierul referențiat nu poate fi citit.",
              "Este disponibilă o sursă care poate fi deschisă?",
            ],
            [
              "Orphaned",
              "Referința depinde de alta neîncărcată, negăsită sau necitibilă.",
              "Care este problema referinței părinte?",
            ],
          ],
        },
        note: "Saved Path este calea memorată în desen; Found At este locația efectivă a fișierului găsit. Compară-le pentru a confirma că se folosește sursa dorită, mai ales când există copii cu același nume.",
        links: [
          {
            label: "Autodesk: stările și căile din External References",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-7947385D-1A5D-4474-9AB9-FD5E46ADEF53.htm",
          },
        ],
      },
      {
        heading: "Păstrează structura folderelor la preluare",
        paragraphs: [
          "AutoCAD permite căi absolute, relative sau fără cale salvată. O cale relativă poate permite mutarea setului pe alt calculator dacă relația dintre foldere se păstrează. Mutarea numai a desenului principal poate rupe această relație.",
          "Cere arhiva cu structura originală și evită reunirea arbitrară a tuturor fișierelor într-un singur folder. Înainte de schimbarea unei căi, identifică sursa corectă. Dacă două emiteri au același nume de fișier, o legătură reparată către copia greșită poate afișa un plan diferit de cel acceptat.",
        ],
        links: [
          {
            label: "Autodesk: căile către desenele referențiate",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-164C2548-91E6-476D-AFDF-6257340C2EE2.htm",
          },
        ],
      },
      {
        heading: "Attachment și Overlay controlează propagarea referinței",
        paragraphs: [
          "Referințele DWG pot fi atașate ca Attachment sau Overlay. Un Overlay este vizibil în gazda lui, dar nu este inclus când acea gazdă este referențiată într-un alt desen.",
          "Exemplu ipotetic: instalatii.dwg afișează arhitectura.dwg, iar sinteza.dwg referențiază instalatii.dwg. Dacă arhitectura este Overlay în instalatii.dwg, nu se propagă prin această legătură în sinteza.dwg. Ca Attachment, poate apărea ca referință imbricată. Alegerea trebuie să corespundă organizării desenelor cerute de client; schimbarea tuturor referințelor în Attachment nu este o soluție universală pentru lipsurile din plan.",
        ],
        links: [
          {
            label: "Autodesk: referințe imbricate și Overlay",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-0D7D1315-B58A-4BCD-9953-282FF578B144.htm",
          },
        ],
      },
      {
        heading: "O sursă găsită trebuie verificată și în poziție",
        paragraphs: [
          "Dialogul de atașare permite stabilirea punctului de inserție, a factorilor de scară și a rotației. El afișează și informațiile despre unități și factorul de conversie calculat din acestea. Faptul că referința s-a încărcat nu confirmă singur alinierea.",
          "Transmite unitățile, reperele comune și poziționarea cerută, dacă sunt cunoscute. Verifică o dimensiune și câteva repere convenite cu proiectantul. Dacă sursa apare deplasată, rotită sau la o dimensiune neașteptată, clarifică setările înainte să fie mutată manual pentru a semăna cu PDF-ul.",
        ],
        links: [
          {
            label: "Autodesk: inserție, scară, rotație și unități pentru Xref",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-53030EDD-1D1D-40C4-922E-9B964A048ED9.htm",
          },
        ],
      },
      {
        heading: "Checklist pentru continuarea desenării în AutoCAD",
        list: [
          "Desenul principal și sursele externe sunt identificate prin fișier și emitere.",
          "Structura folderelor este păstrată, inclusiv dependențele imbricate.",
          "Lipsurile și referințele neîncărcate intenționat sunt semnalate separat.",
          "PDF-ul de referință permite verificarea configurației așteptate.",
          "Unitățile și reperele de poziționare sunt confirmate sau marcate pentru clarificare.",
          "Este precizat ce fișiere pot fi modificate și cine acceptă schimbările.",
          "Lista intervențiilor și livrabilele DWG/PDF sunt definite.",
        ],
        note: "Checklistul este o propunere de organizare a preluării, adaptabilă procesului clientului.",
      },
      {
        heading: "Ai nevoie de pregătirea unui DWG primit?",
        paragraphs: [
          "NOD BIM oferă corecturi AutoCAD, organizarea layerelor, blocurilor și referințelor externe, plus pregătirea documentelor DWG/PDF. Trimite fișierele și cerințele pentru evaluarea lucrării; costul se stabilește după verificarea documentației, înainte de începere. Calculele, soluțiile tehnice și semnătura de specialitate rămân la proiectanții responsabili.",
        ],
        links: [
          {
            label: "Servicii AutoCAD: pregătire DWG și referințe externe",
            href: "/autocad-dwg",
          },
        ],
      },
    ],
  },
  {
    slug: "liste-cantitati-revit-mep-campuri-filtre-verificare",
    title: "Liste de cantități Revit MEP: ce ceri și cum le verifici",
    metaTitle: "Liste de cantități Revit MEP: câmpuri și verificare",
    description:
      "Ce stabilești pentru listele dintr-un model Revit MEP: categorii, parametri, filtre, unități și modele legate, înainte de externalizarea documentației.",
    date: "2026-10-07",
    readingTime: 5,
    tags: ["Revit MEP", "Liste de cantități", "Parametri", "Documentație"],
    sections: [
      {
        paragraphs: [
          "Ai nevoie ca modelul Revit MEP să vină și cu o listă de echipamente sau de cantități? Cererea «vreau toate cantitățile» nu precizează ce trebuie extras și cum vei verifica rezultatul. Un tabel poate fi lizibil și totuși să includă alte elemente decât cele așteptate.",
          "Pentru un birou care externalizează modelarea HVAC, termică sau electrică, lista trebuie definită ca livrabil: categorii, informații, limite și format. Acest ghid explică ce merită stabilit înainte de lucru și ce verifici în tabelul primit.",
        ],
      },
      {
        heading: "Definește lista după scopul în care o vei folosi",
        paragraphs: [
          "O listă pentru identificarea echipamentelor are alte coloane decât una pentru totalizarea lungimilor. În Revit, crearea unui Schedule/Quantities presupune selectarea categoriei și a fazei, apoi configurarea câmpurilor, filtrelor și grupării.",
          "Exemplele de mai jos sunt orientative; câmpurile disponibile depind de categoria și informațiile modelului.",
        ],
        table: {
          head: ["Lista cerută", "Informații de precizat", "Control util"],
          rows: [
            [
              "Echipamente",
              "Cod, familie/tip, număr de instanțe",
              "Identificarea elementelor din model",
            ],
            [
              "Trasee",
              "Categorie, tip/dimensiune, lungime și unitate",
              "Separarea traseelor de alte componente",
            ],
            [
              "Accesorii sau fitinguri",
              "Categorie, tip și număr",
              "Regulile de grupare și excluderile",
            ],
          ],
        },
        links: [
          {
            label: "Autodesk: crearea unui Schedule/Quantities",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-6D4DBBDA-3611-40CD-9A45-BE40EB07188A.htm",
          },
        ],
      },
      {
        heading: "Cere parametri care identifică elementul",
        paragraphs: [
          "Stabilește denumirea coloanelor și informația pe care trebuie să o conțină. Un cod intern de echipament, un tip și o denumire comercială nu sunt neapărat același parametru. O coloană intitulată convenabil nu demonstrează că valorile sale sunt completate corect.",
          "Revit permite selectarea câmpurilor și folosirea parametrilor de tip sau de instanță. Transmite definițiile parametrilor folosiți de birou și indică ce valori lipsă trebuie raportate. Nu cere completarea lor prin presupuneri.",
          "Documentația Autodesk avertizează că, atunci când introduci parametri partajați într-un tabel, categoriile care nu au parametrul selectat nu sunt afișate. Absența unui rând trebuie investigată înainte să concluzionezi că elementul nu există.",
        ],
        links: [
          {
            label: "Autodesk: selectarea câmpurilor unui tabel",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-F7D48874-EDB0-454B-8E5B-19C551A78978.htm",
          },
          {
            label: "Autodesk: categorii și parametri partajați",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-6D4DBBDA-3611-40CD-9A45-BE40EB07188A.htm",
          },
        ],
      },
      {
        heading: "Verifică filtrele și modelele din care se extrag datele",
        paragraphs: [
          "Un tabel poate afișa numai o parte din model. Notează faza, filtrele și eventualele limite de zonă sau sistem, folosind parametrii disponibili. Revit cere îndeplinirea tuturor filtrelor configurate pentru ca datele să fie afișate; filtrele de text sunt sensibile la litere mari și mici.",
          "Un câmp poate fi ascuns în tabel și totuși folosit pentru filtrare. De aceea, verificarea coloanelor vizibile nu este suficientă pentru a înțelege ce a fost exclus.",
          "Clarifică separat modelul gazdă și modelele legate. Pentru includerea elementelor din legături, Autodesk documentează opțiunea Include elements in links. Cere să fie consemnat dacă este folosită în tabelul respectiv și care sunt fișierele sursă, pentru a evita omisiuni sau includeri nedorite.",
        ],
        links: [
          {
            label: "Autodesk: filtrarea datelor dintr-un tabel",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-C5140A8E-EDB3-4C99-84F0-9299D5136369.htm",
          },
          {
            label: "Autodesk: includerea elementelor din modele legate",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-F7D48874-EDB0-454B-8E5B-19C551A78978.htm",
          },
        ],
      },
      {
        heading: "Un rând grupat poate reprezenta mai multe elemente",
        paragraphs: [
          "Cere explicit dacă vrei fiecare instanță pe un rând sau un sumar pe tipuri. Opțiunea Itemize every instance afișează instanțele individual; când este dezactivată, mai multe instanțe se pot reuni în același rând, potrivit câmpurilor de sortare.",
          "Într-o listă grupată, numărul de rânduri nu este numărul de echipamente. Verifică valoarea Count și regulile grupării. Dacă elementele grupate au valori diferite pentru un parametru, afișarea depinde de setările pentru valori multiple.",
          "Pentru control, poate fi util un tabel detaliat alături de sumar. Aceasta este o recomandare de organizare, nu o cerință obligatorie Autodesk.",
        ],
        links: [
          {
            label: "Autodesk: sortarea și gruparea câmpurilor",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-3ED9C7F0-C340-4317-BCE6-327638ED4A39.htm",
          },
        ],
      },
      {
        heading: "Unitățile și totalurile trebuie să fie explicite",
        paragraphs: [
          "Precizează unitatea și precizia de afișare pentru coloanele numerice. Revit permite formatarea câmpurilor numerice cu unități și ajustarea acesteia separat de setările proiectului.",
          "Totalizarea este disponibilă pentru câmpurile care pot fi însumate și depinde de configurarea tabelului. Cere să fie indicat dacă primești valori pe element, subtotaluri ori un total general. Nu însuma manual o coloană fără să înțelegi ce reprezintă fiecare rând și ce categorii au fost excluse.",
        ],
        links: [
          {
            label: "Autodesk: formatarea câmpurilor și a totalurilor",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-44DD5F85-F715-450B-B98D-1AB23D5F5074.htm",
          },
        ],
      },
      {
        heading: "Checklist pentru primirea listei de cantități",
        list: [
          "Fișierul și data modelului sursă sunt identificate, împreună cu legăturile incluse.",
          "Categoriile, faza, filtrele și excluderile corespund cererii de lucru.",
          "Coloanele au parametri definiți, iar valorile lipsă sunt semnalate.",
          "Instanțele individuale și rândurile grupate se pot distinge; Count este interpretat corect.",
          "Unitățile, precizia și regulile totalurilor sunt explicite.",
          "Câteva elemente selectate pot fi urmărite din tabel până la model.",
          "Formatul primit și lista întrebărilor deschise corespund scopului convenit.",
        ],
      },
      {
        heading: "Cantitățile din model au limitele documentației modelate",
        paragraphs: [
          "Un tabel descrie elementele și informațiile pe care modelul le conține și pe care configurația le include. El nu stabilește singur că documentația este completă pentru achiziție sau că toate componentele necesare au fost modelate.",
          "Orice adaosuri, rezerve sau elemente nemodelate trebuie definite separat de responsabilul documentației. Calculul soluției, verificarea și acceptarea tehnică rămân la proiectant. Lista extrasă nu înlocuiește acest control.",
        ],
      },
      {
        heading: "Pregătești externalizarea documentației Revit MEP?",
        paragraphs: [
          "NOD BIM realizează modelare și documentație HVAC, termică și electrică pe tema biroului de proiectare. Dacă ai nevoie și de tabele din model, include exemplul de listă, parametrii și regulile de extragere în cerere, pentru evaluare și stabilirea livrabilelor. Trimite fișierele și cerințele înainte de începerea lucrării.",
        ],
        links: [
          {
            label: "Externalizare Revit MEP pentru birouri de proiectare",
            href: "/revit-mep",
          },
        ],
      },
    ],
  },
  {
    slug: "corecturi-dwg-pdf-redline-layout-predare",
    title: "Corecturi DWG după PDF redline: ce ceri înainte de predare",
    metaTitle: "Corecturi DWG după PDF redline: layout și predare",
    description:
      "Ai un DWG și observații pe PDF? Vezi ce trimiți pentru corecturi AutoCAD, cum se verifică layouturile și ce trebuie să conțină predarea.",
    date: "2026-10-05",
    readingTime: 5,
    tags: ["AutoCAD", "Corecturi DWG", "Layout", "Predare documentație"],
    sections: [
      {
        paragraphs: [
          "Ai deja desenul DWG, dar proiectantul sau beneficiarul a trimis un PDF cu observații: texte de corectat, elemente de mutat, cote de actualizat sau planșe de reorganizat. Acest PDF comentat este numit adesea redline. Lucrarea pornește de la fișierul editabil existent și cere aplicarea observațiilor, apoi controlul documentelor predate.",
          "Pentru o ofertă clară, descrie atât modificările, cât și rezultatul dorit: DWG editabil, layouturi pregătite și PDF-uri care pot fi verificate. Corectarea desenului și pregătirea tipăririi sunt etape distincte ale aceleiași livrări.",
        ],
      },
      {
        heading: "Ce trimiți pentru corecturi AutoCAD",
        paragraphs: [
          "Indică fișierul de bază și PDF-ul căruia îi corespund observațiile. Un comentariu făcut pe o emitere mai veche poate cere o schimbare deja aplicată sau poate contrazice desenul curent.",
        ],
        list: [
          "DWG-ul de lucru și fișierele la care se referă: alte DWG-uri, imagini ori PDF-uri atașate.",
          "PDF-ul redline complet, cu data sau codul emiterii și observații lizibile pe planșele afectate.",
          "Lista modificărilor și informațiile aprobate pentru implementare; marchează separat întrebările încă deschise.",
          "Template-ul, indicatorul și regulile pentru layere, texte, cote și denumirea fișierelor, dacă există.",
          "Lista layouturilor de predat, formatele de hârtie, scările cerute și setările de tipărire disponibile.",
          "Versiunea DWG necesară, termenul dorit și persoana care confirmă rezultatul înainte de emitere.",
        ],
      },
      {
        heading: "O observație utilă spune ce se schimbă și unde",
        paragraphs: [
          "Numerotează comentariile și precizează planșa, zona și intervenția cerută. «Corectează planul» lasă prea multe interpretări. O cerere precum «actualizează denumirea echipamentului în această vedere și în legendă» permite verificarea rezultatului în locurile relevante.",
          "Separă modificarea geometrică de schimbarea unui text. Dacă o observație cere o altă dimensiune, trebuie clarificat dacă se modifică elementul desenat, cota sau ambele. Valorile și soluțiile tehnice se transmit de către persoana responsabilă de proiectare; nu se deduc dintr-o săgeată ambiguă.",
          "O listă cu stări precum «de aplicat», «în clarificare» și «verificat» poate ajuta. Este o propunere de organizare, adaptabilă procesului clientului. Închiderea unui comentariu trebuie să indice și documentul în care poate fi controlat.",
        ],
      },
      {
        heading: "Layoutul trebuie verificat împreună cu geometria",
        paragraphs: [
          "În fluxul standard AutoCAD, geometria din Model Space se desenează la dimensiunea reală, în unitățile stabilite. Layoutul din Paper Space organizează foaia, indicatorul și vederile modelului. Scara unei vederi se stabilește prin viewport; schimbarea dimensiunii foii nu justifică scalarea întregii geometrii.",
          "După o corectură, verifică dacă zona modificată rămâne vizibilă în toate layouturile necesare. Controlează încadrarea, scara, textele, cotele, legenda și indicatorul. O modificare corectă în Model Space poate apărea tăiată sau greu de citit pe foaia predată.",
          "După stabilirea scării, blocarea afișării viewportului previne schimbarea accidentală a acesteia la zoom. Autodesk precizează că zoomul se aplică atunci întregului layout, păstrând scara din viewport. Confirmă setarea fiecărui viewport relevant, nu doar a primei planșe.",
        ],
        links: [
          {
            label: "Autodesk: Model Space și Paper Space",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-MAC-Core/files/GUID-990538B6-DDA1-4190-BCC0-BB5BA94C9879.htm",
          },
          {
            label: "Autodesk: blocarea scării unui layout viewport",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-F9A37755-68A8-489D-B508-253EDD88F356.htm",
          },
        ],
      },
      {
        heading: "Compararea DWG-urilor ajută, dar nu verifică întreaga predare",
        paragraphs: [
          "DWG Compare poate evidenția obiecte adăugate, eliminate sau modificate între două desene. Compararea fișierului inițial cu cel corectat este utilă pentru identificarea intervențiilor și a schimbărilor neintenționate.",
          "Există însă o limită importantă: instrumentul operează numai în Model Space. Layouturile trebuie controlate separat. De asemenea, layerele oprite sau înghețate în desenul curent nu intră în rezultatul comparației. Un rezultat fără diferențe vizibile nu demonstrează că toate observațiile sunt rezolvate.",
          "Folosește comparația împreună cu lista comentariilor și verificarea PDF-urilor finale, nu drept confirmare automată a acceptării documentației.",
        ],
        links: [
          {
            label: "Autodesk: DWG Compare și limitele comparației",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-2D69E78D-5C82-464F-B864-CD29D5720EB9.htm",
          },
        ],
      },
      {
        heading: "Predă un pachet care poate fi deschis și tipărit",
        paragraphs: [
          "Un DWG poate depinde de referințe externe și de fișiere pentru afișare sau tipărire. eTransmit ajută la pregătirea unui pachet de transmitere. Verifică lista efectivă a fișierelor incluse și evită amestecarea unor versiuni vechi cu documentația curentă.",
          "Documentația Autodesk enumeră între fișierele adăugate automat referințe DWG, imagini, PDF-uri atașate și fișiere CTB, STB sau PC3 folosite de desene. Aceeași referință listează fonturile SHX și TTF între tipurile care nu sunt adăugate automat. Nu presupune că arhiva conține tot ce este necesar; controlează dependențele și eventualele lipsuri.",
          "Include o listă a planșelor, modificările aplicate și întrebările rămase. Această notă permite clientului să verifice pachetul fără să caute explicații în conversații separate.",
        ],
        links: [
          {
            label: "Autodesk: fișierele incluse într-un pachet eTransmit",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-C32FA153-88D6-41D9-B868-0DFF59509CD2.htm",
          },
        ],
      },
      {
        heading: "Checklist înainte de acceptarea corecturilor",
        list: [
          "Fiecare comentariu are o intervenție verificabilă sau o clarificare explicită.",
          "DWG-ul corectat se deschide, iar referințele necesare sunt disponibile.",
          "Geometria, cotele, textele și legendele corespund observațiilor confirmate.",
          "Layouturile păstrează formatul, scara și încadrarea cerute.",
          "PDF-urile finale au fost deschise și controlate pentru lizibilitate și conținut.",
          "Codurile din indicator și denumirile fișierelor identifică aceeași emitere.",
          "Lista livrabilelor precizează ce a fost inclus și ce rămâne de confirmat.",
        ],
      },
      {
        heading: "Ai un DWG cu observații de implementat?",
        paragraphs: [
          "Serviciile AutoCAD NOD BIM includ corecturi pe planșe existente, implementarea observațiilor, organizarea layerelor și pregătirea layouturilor pentru predarea DWG/PDF. Trimite desenul, PDF-ul comentat și cerințele de livrare pentru evaluarea lucrării. Scopul și costul se stabilesc după verificarea documentației; calculele, verificarea și semnătura de specialitate rămân la proiectanții responsabili.",
        ],
        links: [
          {
            label: "Servicii AutoCAD: corecturi DWG și layouturi",
            href: "/autocad-dwg",
          },
        ],
      },
    ],
  },
  {
    slug: "revizii-revit-mep-observatii-predare-rvt-dwg-pdf",
    title: "Revizii Revit MEP: de la observații la predarea RVT, DWG și PDF",
    metaTitle: "Revizii Revit MEP: observații și predare RVT, DWG, PDF",
    description:
      "Cum organizezi observațiile într-un model Revit MEP, marchezi reviziile și verifici predarea RVT, DWG și PDF pentru biroul de proiectare.",
    date: "2026-10-04",
    readingTime: 5,
    tags: ["Revit MEP", "Revizii", "Documentație", "RVT DWG PDF"],
    sections: [
      {
        paragraphs: [
          "Ai un model Revit MEP și un PDF cu observații de la proiectant. Unele cer mutarea traseelor, altele modificarea adnotărilor sau refacerea planșelor. Pentru a externaliza această rundă de lucru, trebuie să fie clar ce se modifică, unde se verifică și ce documente se predau.",
          "Acest ghid propune o organizare practică a reviziilor pentru modele HVAC, termice și electrice. Nu este un standard obligatoriu: regulile biroului de proiectare și scopul convenit au prioritate. Soluția tehnică rămâne responsabilitatea proiectantului.",
        ],
      },
      {
        heading: "Ce pregătești înainte să trimiți observațiile",
        paragraphs: [
          "Identifică pachetul de referință asupra căruia au fost formulate comentariile. O observație pe un PDF vechi poate intra în conflict cu modelul actual.",
        ],
        list: [
          "Modelul RVT relevant, versiunea Revit și referințele necesare pentru zonele afectate.",
          "PDF-ul comentat, cu data sau codul emiterii, și o listă lizibilă a observațiilor.",
          "Deciziile tehnice aprobate: poziții, dimensiuni și informații furnizate de proiectant pentru implementare.",
          "Planșele și vederile care intră în rundă, inclusiv secțiunile sau listele afectate.",
          "Regulile pentru indicator, numerotarea reviziilor, denumirea fișierelor și exportul DWG.",
          "Formatele cerute, termenul dorit și persoana care confirmă închiderea observațiilor.",
        ],
      },
      {
        heading: "Un registru simplu păstrează întrebările deschise vizibile",
        paragraphs: [
          "Poți atribui fiecărei observații un identificator și o stare. «Implementat» arată că intervenția a fost făcută; «verificat» cere controlul rezultatului. Un comentariu neclar rămâne în clarificare până când proiectantul transmite decizia.",
          "Exemplul de mai jos este ipotetic, fără legătură cu un proiect realizat. Stările sunt o propunere de organizare, nu categorii impuse de Revit.",
        ],
        table: {
          head: ["ID", "Observație", "Verificare", "Stare"],
          rows: [
            [
              "OBS-01",
              "Mutarea unui traseu de ventilare",
              "Plan HVAC și secțiune",
              "În clarificare: poziție de confirmat",
            ],
            [
              "OBS-02",
              "Corectarea unei etichete de echipament",
              "Vedere și planșă termice",
              "De implementat",
            ],
            [
              "OBS-03",
              "Actualizarea legendei electrice",
              "Planșele care folosesc legenda",
              "De verificat",
            ],
          ],
        },
      },
      {
        heading: "Implementează observația și verifică toate documentele afectate",
        paragraphs: [
          "Leagă intervenția de observația primită. Dacă se mută un traseu, controlează vederile în care apare, cotele, etichetele și reprezentarea pe planșe. Dacă se schimbă o informație de echipament, verifică și listele în care este folosită.",
          "O modificare vizibilă în model nu închide singură comentariul. Poate rămâne o notă veche, o vedere nepotrivită sau o planșă omisă din export. În registru, consemnează ce ai modificat și unde poate fi verificat. Separă corectarea documentației de o schimbare nouă de temă, care necesită clarificarea scopului.",
        ],
      },
      {
        heading: "Marchează reviziile fără să confunzi norul cu verificarea",
        paragraphs: [
          "Fluxul Autodesk include introducerea informațiilor în Sheet Issues/Revisions, implementarea schimbării, adăugarea norilor de revizie și verificarea informațiilor afișate pe planșe. Un nor nou primește implicit cea mai recentă revizie; atribuirea poate fi schimbată și trebuie controlată.",
          "Norul indică zona modificată, iar eticheta identifică revizia atribuită. Aceste adnotări nu confirmă acceptarea soluției tehnice. Verifică istoricul din indicator și numerotarea conform regulilor proiectului înainte de emitere.",
          "Un tabel din categoria Revision Clouds permite examinarea norilor și a vederilor sau planșelor asociate. Este un instrument distinct de istoricul reviziilor din indicator.",
        ],
        note: "Norii de revizie din modele Revit legate nu sunt incluși în tabelul Revision Clouds creat în modelul gazdă. Verifică separat documentația modelelor legate.",
        links: [
          {
            label: "Autodesk: Workflow — Revisions",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-312CD63E-12FD-4CA7-A05B-CD7DADBAACA7.htm",
          },
          {
            label: "Autodesk: Revision Clouds",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-73DF5264-6C8B-4E58-AE5B-007FB54C1FDA.htm",
          },
          {
            label: "Autodesk: Create a Revision Cloud Schedule",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-D7A5FFC1-E6B3-4FC1-A764-4BF26F543EC5.htm",
          },
        ],
      },
      {
        heading: "Pregătește o predare coerentă în RVT, DWG și PDF",
        paragraphs: [
          "Stabilește un pachet de emitere: modelul de referință, lista planșelor și exporturile aferente. O structură cu directoare RVT, DWG și PDF, plus o notă de predare, poate ajuta la identificarea versiunii curente. Folosește însă convenția de fișiere a clientului.",
          "Revit poate exporta vederi și planșe în PDF, salva seturi pentru reutilizare și aplica reguli de denumire. Confirmă lista selectată și verifică PDF-urile rezultate: indicator, codul reviziei, lizibilitatea și zonele modificate.",
          "Pentru DWG, controlează configurația de export, versiunea AutoCAD și opțiunea de export al vederilor și legăturilor ca referințe externe. Aceasta influențează dacă pachetul conține fișiere care se referă unele la altele. Predă referințele necesare și verifică rezultatul în aplicația destinatarului.",
        ],
        links: [
          {
            label: "Autodesk: Exporting to PDF",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-E9058256-8A36-4FB8-9809-5AA896FC2237.htm",
          },
          {
            label: "Autodesk: Export to DWG or DXF",
            href: "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-DocumentPresent/files/GUID-42C75024-4D71-4831-8910-2747168624A3.htm",
          },
        ],
      },
      {
        heading: "Checklist pentru primirea rundei de revizie",
        list: [
          "Fiecare observație are un răspuns, o verificare indicată sau o întrebare încă deschisă.",
          "Lista planșelor din pachet corespunde scopului și nu amestecă exporturi vechi cu cele curente.",
          "Modelul, indicatorii și fișierele exportate permit identificarea aceleiași emiteri.",
          "DWG-urile includ referințele necesare, iar PDF-urile au fost deschise și controlate.",
          "Nota de predare precizează modificările, excluderile și punctele care așteaptă confirmarea proiectantului.",
        ],
      },
      {
        heading: "Ai nevoie de implementarea observațiilor în Revit MEP?",
        paragraphs: [
          "NOD BIM preia corectări și completări pe modele existente, implementarea observațiilor și reorganizarea planșelor HVAC, termice și electrice. Trimite modelul, comentariile și livrabilele dorite pentru evaluarea lucrării. Fișierul RVT editabil se include când face parte din scopul convenit; calculele, verificarea și semnătura de specialitate rămân la proiectanții responsabili.",
        ],
        links: [
          {
            label: "Externalizare Revit MEP și implementarea observațiilor",
            href: "/revit-mep",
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
    slug: "revit-vs-autocad-experiment",
    title: "Experiment: aceeași modificare în Revit vs AutoCAD — ce se întâmplă cu timpul tău",
    metaTitle: "Experiment: aceeași modificare în Revit vs AutoCAD",
    description:
      "Aceeași modificare de traseu făcută în paralel în Revit și AutoCAD: câte desene actualizezi manual, unde apar erorile și de ce DWG-ul poate costa mai mult.",
    date: "2026-08-21",
    readingTime: 7,
    tags: ["Revit MEP", "AutoCAD", "Experiment"],
    sections: [
      {
        paragraphs: [
          "Discuția „Revit vs AutoCAD” e de obicei religioasă, nu tehnică. Am vrut să o transform într-un experiment simplu: iau aceeași modificare reală — mutarea unui traseu de tubulatură dintr-un hol, cu tot ce decurge din ea — și o fac o dată într-un desen DWG clasic și o dată într-un model Revit MEP. Urmăresc ce se actualizează automat, ce se face manual și unde se strecoară erorile.",
        ],
      },
      {
        heading: "Modificarea aleasă",
        paragraphs: [
          "Scenariul este banal în practică: arhitectura mută un gol de ușă, iar traseul de tubulatură care traversa holul trebuie ridicat cu 15 cm și deviat. Consecințele: planul de nivel se schimbă, secțiunea prin hol se schimbă, legenda și lista de cantități se schimbă — și toate planșele trebuie predate actualizate.",
        ],
      },
      {
        heading: "Ce se întâmplă în AutoCAD (DWG)",
        list: [
          "Modifici traseul pe planul de nivel — desenezi manual noua poziție, ștergi vechea poziție.",
          "Actualizezi manual secțiunea prin hol — aceeași modificare, desenată a doua oară, din alt unghi.",
          "Cauți în legendă și în lista de cantități elementele atinse — lungimi de tubulatură, fitinguri — și le modifici manual.",
          "Verifici dacă nu ai uitat vreo vedere: cote, etichete, referințe încrucișate între planșe.",
        ],
        paragraphs: [
          "Fiecare pas este o nouă ocazie de eroare: un traseu mutat pe plan, dar nu și în secțiune; o cotă rămasă în urmă; o lungime de țeavă nemodificată în listă. În practică, exact aceste neconcordanțe sunt cele care revin ca observații de la verificatori.",
        ],
      },
      {
        heading: "Ce se întâmplă în Revit (RVT)",
        list: [
          "Modifici traseul o singură dată, în orice vedere — plan sau secțiune sau 3D.",
          "Toate vederile se actualizează automat din model: planul, secțiunea, vederea 3D.",
          "Listele de cantități se regenerează din model — lungimile și fitingurile se recalculează singure.",
          "Cotele legate de elemente se actualizează odată cu elementele.",
        ],
        paragraphs: [
          "Diferența nu este viteza de desenare, ci numărul de locuri în care aceeași informație trebuie menținută manual. În 2D, informația trăiește de N ori (o dată în fiecare vedere); în model, trăiește o singură dată.",
        ],
      },
      {
        heading: "Unde câștigă fiecare instrument",
        table: {
          head: ["Criteriu", "AutoCAD / DWG", "Revit / RVT"],
          rows: [
            [
              "Prima planșă simplă, fără modificări",
              "Rapid — desenezi direct ce vezi",
              "Mai lent — construiești modelul înainte de a extrage planșa",
            ],
            [
              "Modificări care ating mai multe vederi",
              "Fiecare vedere se actualizează manual",
              "Se actualizează automat din model",
            ],
            [
              "Coerența între planșe",
              "Depinde de disciplină și verificare manuală",
              "Garantată de model — sursă unică de informație",
            ],
            [
              "Liste de cantități",
              "Numărate manual, cu risc de eroare",
              "Generate din model, recalculabile oricând",
            ],
            ["Predarea editabilă (RVT)", "Nu se aplică", "Fișierul model rămâne livrabil editabil"],
          ],
        },
      },
      {
        heading: "Concluzia experimentului",
        paragraphs: [
          "Niciun instrument nu este „mai bun” în absolut. Regula practică pe care o folosesc: pentru o lucrare care va suferi modificări, care se predă în mai multe vederi sau care trebuie să rămână coerentă — modelul Revit plătește investiția inițială de fiecare dată. Pentru o corectură punctuală, o conversie sau un desen de unică folosință — DWG-ul rămâne unealta potrivită.",
          "De aceea ofer ambele: Revit MEP ca flux principal de modelare și documentație, AutoCAD/DWG pentru lucrările care se rezolvă cel mai curat în 2D. Dacă nu ești sigur care se potrivește lucrării tale, trimite-mi fișierele și îți spun exact ce aș folosi și de ce.",
        ],
        links: [{ label: "Desenare AutoCAD la comandă", href: "/autocad-dwg" }],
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
    slug: "lod-explicat-practic",
    title: "LOD explicat practic: ce înseamnă LOD 100–400 în instalații",
    metaTitle: "LOD explicat practic: LOD 100–400 în instalații",
    description:
      "LOD (Level of Development) pe un proiect de instalații: ce conține fiecare nivel, ce se cere într-o ofertă și cum eviți să plătești LOD 350 pentru LOD 200.",
    date: "2026-08-21",
    readingTime: 8,
    tags: ["BIM", "Standarde", "Revit MEP"],
    sections: [
      {
        paragraphs: [
          "„Vreau modelul la LOD 350” este o cerință care apare în aproape fiecare caiet de sarcini — și care, în practică, rareori înseamnă același lucru pentru ambele părți. LOD (Level of Development) descrie cât de dezvoltat și de fiabil este un element din model, nu cât de detaliat arată. Diferența dintre „dezvoltat” și „arătos” este exact locul unde se pierd banii.",
        ],
      },
      {
        heading: "Nivelurile, pe un exemplu concret: un ventiloconvector",
        table: {
          head: ["Nivel", "Ce conține elementul", "La ce folosește"],
          rows: [
            [
              "LOD 100",
              "Un simbol sau un volum generic, cu locul aproximativ",
              "Studii de fezabilitate, concept — doar ca să existe ceva acolo",
            ],
            [
              "LOD 200",
              "Element cu dimensiuni aproximative, poziție orientativă",
              "Predimensionare, coordonare grosieră între discipline",
            ],
            [
              "LOD 300",
              "Geometrie corectă, poziție exactă, sistem conectat, parametri tehnici",
              "Proiectul care se poate autoriza și executa — nivelul standard al planșelor",
            ],
            [
              "LOD 350",
              "LOD 300 + conexiunile la trasee verificate, suporturi, spații de mentenanță",
              "Coordonare finală interdisciplinară, verificarea montajului",
            ],
            [
              "LOD 400",
              "Tot ce e în 350 + detalii de fabricație și montaj exacte",
              "Prefabricare, execuție asistată direct din model",
            ],
          ],
        },
      },
      {
        heading: "Unde se pierd banii în practică",
        paragraphs: [
          "Problema clasică: se cere LOD 350 în contract, dar livrabilele cerute sunt planșe 2D la scara 1:50. Adică se plătește coordonare de montaj pentru o documentație care nu o folosește. Invers: se cere „doar modelul” la LOD 200, dar modelul trebuie să stea la baza listelor de cantități pentru licitație — liste care au nevoie de LOD 300 ca să fie corecte.",
          "Regula simplă: nivelul LOD se stabilește pornind de la ce se face cu modelul, nu de la un număr la modă. Un element la LOD 300 corect construit valorează mai mult decât unul „350” care doar are mai multe detalii desenate, dar fără sisteme și parametri.",
        ],
      },
      {
        heading: "Cum ceri corect într-o ofertă",
        list: [
          "Specifică scopul: „modelul servește la X” — restul derivă de acolo.",
          "Cere nivelul pe discipline, nu global: HVAC la 300 poate coexista cu sanitare la 200 într-o fază timpurie.",
          "Cere criterii de acceptare: „sisteme conectate, fără coliziuni la verificare, parametri X, Y, Z completați” — măsurabil, nu descriptiv.",
          "Întreabă explicit ce înseamnă LOD-ul ofertat: dacă răspunsul e vag, prețul va fi vag.",
        ],
        note: "În ofertele NOD BIM, nivelul de detaliu este parte din scopul lucrării, stabilit în scris înainte de start — exact ca să nu existe „LOD 350” care înseamnă altceva pentru fiecare.",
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
    slug: "cat-costa-modelarea-bim-pe-tip-de-cladire",
    title: "Cât costă modelarea BIM: cum se stabilește oferta",
    metaTitle: "Cost modelare BIM: volum, planșe și ofertă",
    description:
      "Ce informații trebuie să conțină un brief BIM: număr de planșe, discipline, model existent și revizii. Cum compari ofertele pentru același scop.",
    date: "2026-08-24",
    updatedAt: "2026-11-02",
    readingTime: 9,
    tags: ["Prețuri", "BIM", "Revit MEP"],
    sections: [
      {
        paragraphs: [
          "Modelarea BIM nu are un preț unic — dar nici nu e un mister. Dacă prețurile din piață par aleatorii, e pentru că aproape nimeni nu le explică public. Oferta se stabilește după livrabilele cerute și fișierele primite, nu doar după destinația clădirii. Mai jos sunt datele necesare pentru a delimita lucrarea.",
        ],
      },
      {
        heading: "Ce trebuie stabilit înainte de preț",
        table: {
          head: ["Date de intrare", "Ce clarifici în brief"],
          rows: [
            ["Clădire și niveluri", "Planurile de arhitectură și nivelurile incluse"],
            ["Discipline", "HVAC, termice sau electrice, din soluția aprobată"],
            ["Model existent", "RVT/DWG/PDF disponibile și versiunea Revit"],
            ["Planșe și detaliu", "Numărul, formatele și vederile necesare"],
            ["Revizii și termen", "Observațiile incluse și calendarul de predare"],
          ],
        },
        note: `O planșă completă de instalații la NOD BIM pornește ${estimateLabel("instalatii", 1)}; cinci planșe pornesc ${estimateLabel("instalatii", 5)}. Acestea sunt praguri pentru planșe, nu o ofertă pentru orice model BIM. Volumul modelului și cerințele se evaluează înainte de contractare.`,
      },
      {
        heading: "Ce face ca modelarea să coste mai mult (sau mai puțin)",
        list: [
          "Numărul de discipline: HVAC + termice + electrice înseamnă coordonare triplă, nu doar triplul desenului.",
          "Starea fișierelor de intrare: un DWG curat poate reduce timpul de pregătire față de un PDF scanat.",
          "Nivelul de detaliu cerut: LOD 200 (concept) vs LOD 350 (coordonare de montaj) sunt alte lucrări.",
          "Reviziile incluse: rundele incluse se stabilesc în ofertă; schimbările majore de temă se evaluează separat.",
          "Termenul: urgența plătește ore suplimentare, nu altceva.",
        ],
      },
      {
        heading: "Cum compari ofertele corect",
        paragraphs: [
          "Nu compara prețul total — compară ce e în spatele lui: câte planșe, ce formate, câte runde de revizii, cine verifică modelul, termenul. O ofertă cu 30% mai ieftină care livrează doar jumătate din ce ai nevoie e, de fapt, mai scumpă.",
          "Regula pe care o folosesc eu: dacă oferta nu spune explicit ce primești la final, cere-o în scris înainte de orice plată.",
        ],
        note: "Pe site-ul NOD BIM prețurile orientative sunt publice — de la corectare de planșă la pachete complete — ca să poți compara direct.",
      },
      {
        heading: "Cum reduci costul fără a pierde din calitate",
        paragraphs: [
          "Trimite fișiere curate și complete, stabilește scopul (autorizație vs execuție) și termenul realist, și fă schimbările de temă înainte de începerea lucrării, nu pe parcurs. Modelarea BIM plătește investiția de fiecare dată, pentru că documentația rămâne coerentă din aceeași sursă.",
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
          { label: "Modelare Revit MEP pentru birouri de proiectare", href: "/revit-mep" },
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
  {
    slug: "template-revit-mep-bun",
    title: "Ce trebuie să conțină un template Revit MEP bun (și cum recunoști unul făcut prost)",
    metaTitle: "Ce conține un template Revit MEP bun",
    description:
      "Ce trebuie să conțină un template Revit MEP bun, semnalele unuia făcut prost și cât timp îți economisește la pornirea unui proiect.",
    date: "2026-08-24",
    readingTime: 8,
    tags: ["Revit MEP", "Workflow", "Template"],
    sections: [
      {
        paragraphs: [
          "Template-ul de proiect este baza din care pornește fiecare lucrare Revit: stiluri, filtre, parametri, indicator, legende. Unul bun îți economisește zile la fiecare proiect. Unul prost te costă săptămâni de corectat lucruri care ar fi trebuit să fie setate o singură dată.",
        ],
      },
      {
        heading: "Ce trebuie să conțină un template MEP serios",
        list: [
          "Indicator (cartuș) conform cu cerințele uzuale, cu format A3/A4 și variațiile la scară",
          "Stiluri de linie și obiecte cu grosimi logice pe discipline",
          "Filtre de vizibilitate pe sistem (rețea de aer, conducte, circuite electrice)",
          "View templates pe tip de vedere: plan, secțiune, 3D, sheet",
          "Parametri partajați cu un fișier .txt predat odată cu template-ul",
          "Seturi de legende și simboluri standard",
          "Schedules predefinite pentru liste de cantități",
          "Niveluri, axe și grille inițializate corect",
        ],
      },
      {
        heading: "Semnalele unui template făcut prost",
        list: [
          "Stiluri duplicate cu nume asemănătoare (Lini 1, Lini 2, Linie 1 copy)",
          "Filtre făcute pe deșertăciune, care se strică la prima modificare",
          "Familii locale în loc de familii încărcate din bibliotecă",
          "Parametri fără unități sau cu nume ambigue",
          "Indicator care nu se scalează la A3 cu textul suprapus",
        ],
      },
      {
        heading: "Cât economisești de fapt",
        paragraphs: [
          "În realitate, 2-4 ore la începutul fiecărui proiect plus, mai important, erori evitate: planșe cu simboluri inconsistente, liste incorecte, revizii care puteau fi evitate. La un volum de 10 proiecte pe an, template-ul bun e diferența dintre o jumătate de săptămână și patru săptămâni de muncă.",
          "Dacă proiectul tău nu are un template ținut la zi, orice lucrare nouă pornește cu handicap — și exact asta e prima verificare pe care o fac la orice preluare de model.",
        ],
        note: "Template-uri MEP curate, cu indicator și simboluri, sunt parte din gama de resurse pe care le pot pregăti la comandă — detalii la cerere prin formularul de contact.",
      },
    ],
  },
  {
    slug: "instalatii-centre-de-date",
    title: "Instalațiile unui centru de date: redundanță, Tier și ce se vede în modelul BIM",
    metaTitle: "Instalațiile unui centru de date: redundanță, Tier",
    description:
      "De ce instalațiile unui data center diferă de cele ale unui birou: N+1, 2N, Tier I–IV, răcirea de precizie și rolul modelului BIM în proiectare și operare.",
    date: "2026-08-21",
    readingTime: 10,
    tags: ["Centre de date", "HVAC", "Electrice", "BIM"],
    sections: [
      {
        paragraphs: [
          "Un centru de date nu este o clădire cu servere în ea. Este o mașinărie de continuitate, în care instalațiile nu sunt un capitol al proiectului, ci produsul principal. Dacă într-un birou o pană de curent înseamnă o cafea în plus, într-un data center înseamnă contracte încălcate. Acest articol explică principiile care fac instalațiile unui data center fundamental diferite — și de ce modelarea lor BIM este altfel decât orice altă modelare.",
        ],
      },
      {
        heading: "Redundanța: N, N+1, 2N — și de ce contează fiecare literă",
        paragraphs: [
          "În proiectarea instalațiilor, „N” reprezintă capacitatea necesară exactă pentru sarcină. Redundanța adaugă capacitate de rezervă, iar notațiile spun povestea completă:",
        ],
        list: [
          "N — fără redundanță: orice echipament care cade oprește serviciul. Suficient pentru birouri, inacceptabil pentru date.",
          "N+1 — un echipament de rezervă în plus față de necesar: dacă un chiller cade, celelalte acoperă sarcina.",
          "2N — dublarea completă a căii de alimentare/răcire: două sisteme independente, oricare dintre ele poate susține singur întreaga sarcină.",
          "2N+1 și peste — dublare completă plus rezerve suplimentare, pentru cele mai critice operațiuni.",
        ],
      },
      {
        paragraphs: [
          "Această logică se aplică pe tot lanțul: alimentare electrică (rețea + generatoare + UPS), răcire (chillere, pompe, ventilatoare), distribuție. Modelul BIM reflectă fiecare cale redundantă ca sistem separat — nu doar desenat separat, ci legat logic: din ce tablou se alimentează fiecare consumator, pe ce cale de răcire stă fiecare echipament.",
        ],
      },
      {
        heading: "Tier I–IV: ce înseamnă de fapt certificarea Uptime",
        paragraphs: [
          "Clasificarea Uptime Institute măsoară disponibilitatea așteptată a centrului de date, și fiecare nivel cere o altă arhitectură a instalațiilor:",
        ],
        table: {
          head: [
            "Nivel",
            "Redundanță tipică",
            "Disponibilitate țintă",
            "Ce înseamnă pentru instalații",
          ],
          rows: [
            [
              "Tier I",
              "N",
              "99,671%",
              "O singură cale de alimentare și răcire; întreruperi planificate pentru mentenanță",
            ],
            [
              "Tier II",
              "N+1 parțial",
              "99,741%",
              "Componente redundante, dar cale unică de distribuție",
            ],
            [
              "Tier III",
              "N+1, mentenanță concurentă",
              "99,982%",
              "Orice componentă poate fi scoasă din funcțiune fără oprirea centrului",
            ],
            [
              "Tier IV",
              "2N, toleranță la defect",
              "99,995%",
              "Două căi complete independente; un singur defect oriunde nu întrerupe serviciul",
            ],
          ],
        },
      },
      {
        paragraphs: [
          "Diferența dintre 99,982% și 99,995% pare mică pe hârtie — înseamnă, de fapt, diferența dintre ~1,6 ore și ~26 de minute de indisponibilitate pe an. Iar costul instalațiilor crește exponențial cu fiecare nouă zecimală. De aceea proiectarea începe întotdeauna de la întrebarea corectă: ce disponibilitate cere business-ul, nu ce disponibilitate se poate construi.",
        ],
      },
      {
        heading: "Ce se vede în modelul BIM al unui data center",
        paragraphs: [
          "Modelarea BIM într-un centru de date nu este despre „desenat frumos”. Modelul devine instrumentul de coordonare și de operare:",
        ],
        list: [
          "Căile redundante modelate ca sisteme distincte, colorate și filtrate logic — verifici în model că 2N este cu adevărat 2N, nu doar pe schema unifilară.",
          "Răcirea de precizie: culoare reci/calde, containere de aer, trasee de agent sub pardoseală — toate coordonate 3D, pentru că spațiul dintre grinzi și tăvi este la fel de prețios ca serverele.",
          "Liste de cabluri, tăvi, echipamente generate direct din model — numărul de elemente dintr-un data center face desenarea manuală impracticabilă.",
          "„As-built” operabil: modelul predat devine harta digitală pe care echipa de operare urmărește mentenanța și modificările ulterioare.",
        ],
      },
      {
        heading: "Ce înseamnă asta pentru tine",
        paragraphs: [
          "Dacă proiectezi sau construiești spații tehnice — camere de servere, centre mici, spații cu cerințe de continuitate — principiile de mai sus se aplică scalate: redundanță corect dimensionată, căi separate, documentație care reflectă realitatea. Iar dacă vrei un model Revit MEP care să țină evidența acestor logici, acesta este exact tipul de lucrare pe care îl modelez.",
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
  "cat-costa-o-plansa-de-instalatii",
  "cat-costa-modelarea-bim-pe-tip-de-cladire",
  "ce-fisiere-trimiti-pentru-modelare-mep",
  "cum-verifici-un-model-revit-primit",
  "lod-explicat-practic",
  "revit-vs-autocad-experiment",
  "template-revit-mep-bun",
  "clash-detection-ce-este",
  "documentatie-instalatii-dtac-pt",
  "pdf-in-dwg-vectorial-scanare-scara-oferta",
  "revit-mep-model-planse-pdf-dwg-livrabile",
  "dimensionare-conducte-revit-mep-ipoteze-verificare",
  "revit-tubulatura-hvac-grinda-izolatie",
  "culori-sisteme-hvac-filtre-revit-mep",
  "instalatii-existente-revit-mep-date-limite",
]);

export function isArticleIndexed(slug: string): boolean {
  return indexedArticleSlugs.has(slug);
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
