import type { Locale } from "./i18n";

/** Planșele etajului demonstrativ, generate de scripts/demo-sheets.mjs. */
export type SheetCode = "co-01" | "hv-01" | "it-01" | "is-01" | "ie-01" | "si-01";

type SheetText = { title: string; note: string; alt: string };

export const demoSet = {
  ro: "/resurse/nodbim-set-demonstrativ-ro.pdf",
  en: "/resurse/nodbim-set-demonstrativ-en.pdf",
  ifc: "/resurse/nodbim-etaj-demonstrativ.ifc",
} as const;

/** Planșa întreagă, A2 pe lat. */
export const sheetImage = (code: SheetCode, locale: Locale) => {
  const base = `/resurse/plansa-${code}-${locale}`;
  return {
    src: `${base}-960.webp`,
    srcSet: `${base}-960.webp 960w, ${base}-2400.webp 2400w`,
    width: 960,
    height: 679,
  };
};

export const sheetFull = (code: SheetCode, locale: Locale) =>
  `/resurse/plansa-${code}-${locale}-2400.webp`;

/** Decupaj 3:2 din zona cea mai relevantă a planșei. */
export const sheetDetail = (code: SheetCode | "ar-01", locale: Locale) => ({
  src: `/resurse/detaliu-${code}-${locale}-1200.webp`,
  width: 1200,
  height: 800,
});

export const demoSheets: { code: SheetCode; ro: SheetText; en: SheetText }[] = [
  {
    code: "co-01",
    ro: {
      title: "Coordonare sub grindă",
      note: "Secțiune 1:10 prin hol, la grinda din axul 2. Canalul de 400×250 avea nevoie de 350 mm, dar sub grindă sunt 300. Refăcut la 160 mm înălțime (aici 500×160), canalul intră și lasă 40 mm liberi.",
      alt: "Secțiune cotată prin holul etajului demonstrativ: grindă, tavan fals, canale de ventilare, jgheab de cabluri și conductă de sprinklere",
    },
    en: {
      title: "Coordination under the beam",
      note: "1:10 section through the corridor at the axis 2 beam. The 400×250 duct needed 350 mm, but only 300 mm is available. Reworked to 160 mm high (500×160 here), the duct fits and leaves 40 mm clear.",
      alt: "Dimensioned corridor section of the demonstration floor: beam, false ceiling, ventilation ducts, cable tray and sprinkler main",
    },
  },
  {
    code: "hv-01",
    ro: {
      title: "Ventilare",
      note: "Plan 1:50 cu 1400 m³/h introduși și evacuați, canale la scară, debite pe fiecare gură și viteze pe tronsoane.",
      alt: "Plan de ventilare al etajului demonstrativ, cu centrală de tratare a aerului, canale dimensionate, difuzoare și debite",
    },
    en: {
      title: "Ventilation",
      note: "1:50 plan with 1400 m³/h supplied and extracted, ducts drawn to scale, a flow rate at every terminal and velocities by section.",
      alt: "Ventilation plan of the demonstration floor with air handling unit, sized ducts, diffusers and flow rates",
    },
  },
  {
    code: "it-01",
    ro: {
      title: "Încălzire",
      note: "Plan 1:50 cu 10 radiatoare și câte un circuit Ø16 pentru fiecare, de la distribuitorul din camera tehnică.",
      alt: "Plan de încălzire al etajului demonstrativ, cu distribuitor, zece circuite tur și retur și radiatoare",
    },
    en: {
      title: "Heating",
      note: "1:50 plan with 10 radiators, each on its own Ø16 circuit from the plant room manifold.",
      alt: "Heating plan of the demonstration floor with manifold, ten flow and return circuits and radiators",
    },
  },
  {
    code: "is-01",
    ro: {
      title: "Sanitare",
      note: "Grup sanitar și oficiu la 1:25: apă rece, apă caldă și canalizare Ø110 cu pantă de 2% spre coloană.",
      alt: "Planșă de instalații sanitare pentru grupul sanitar și oficiu, cu obiecte sanitare, conducte, pante și coloane",
    },
    en: {
      title: "Plumbing and drainage",
      note: "Toilets and kitchenette at 1:25: cold water, hot water and a Ø110 drain falling 2% to the stack.",
      alt: "Plumbing sheet for the toilets and kitchenette with fixtures, pipework, falls and risers",
    },
  },
  {
    code: "ie-01",
    ro: {
      title: "Electrice",
      note: "Iluminat și jgheab de cabluri 200×60 la 1:50, cu 36 de corpuri grupate pe circuite din tabloul TE-01.",
      alt: "Plan de iluminat al etajului demonstrativ, cu corpuri de iluminat, circuite, jgheab de cabluri și tablou electric",
    },
    en: {
      title: "Electrical",
      note: "Lighting and 200×60 cable tray at 1:50, with 36 luminaires grouped by circuit from board TE-01.",
      alt: "Lighting plan of the demonstration floor with luminaires, circuits, cable tray and distribution board",
    },
  },
  {
    code: "si-01",
    ro: {
      title: "Sprinklere",
      note: "29 de capete la 1:50, principală DN50 pe hol și ramuri DN25 care trec pe deasupra canalelor, între grinzi.",
      alt: "Plan de sprinklere al etajului demonstrativ, cu coloană, conductă principală, ramuri și distanțe între capete",
    },
    en: {
      title: "Sprinklers",
      note: "29 heads at 1:50, a DN50 corridor main and DN25 branches passing above the ducts, between beams.",
      alt: "Sprinkler plan of the demonstration floor with riser, main, branches and head spacing",
    },
  },
];

/** Imaginile paginilor RO de servicii: decupajul în primul ecran, apoi planșa întreagă. */
export function serviceImages(code: SheetCode, sheetCode: SheetCode = code) {
  const text = (wanted: SheetCode) => demoSheets.find((sheet) => sheet.code === wanted)?.ro;
  return [
    {
      ...sheetDetail(code, "ro"),
      alt: `Detaliu: ${text(code)?.alt ?? ""}`,
      caption: text(code)?.title ?? "",
      meta: code.toUpperCase(),
    },
    {
      ...sheetImage(sheetCode, "ro"),
      alt: text(sheetCode)?.alt ?? "",
      caption: `${text(sheetCode)?.title ?? ""} · planșă A2`,
      meta: sheetCode.toUpperCase(),
    },
  ];
}
