import {
  airVelocity,
  axes,
  columns,
  equipment,
  hangerAllowance,
  heatingRuns,
  levels,
  manifold,
  radiators,
  rooms,
  runBoxes,
  segments,
  supplyRuns,
  terminals,
  type Run,
} from "../../lib/demo-building";
import type { ModelElement } from "./bim-home-geometry";

export type Locale = "ro" | "en";
export type Entry = {
  id: string;
  name: string;
  fields: readonly (readonly [label: string, value: string])[];
};

const UI = {
  ro: {
    stages: [
      "Arhitectură",
      "Ventilație",
      "Încălzire, sanitare",
      "Sprinklere, electrice",
      "Model complet",
    ],
    building: "Se construiește",
    expand: "Deschide pe tot ecranul",
    collapse: "Închide ecranul complet",
    ceiling: "Tavan +2,60",
    beam: "Sub grindă +2,95",
  },
  en: {
    stages: [
      "Architecture",
      "Ventilation",
      "Heating, plumbing",
      "Sprinklers, electrical",
      "Complete model",
    ],
    building: "Building",
    expand: "Open full screen",
    collapse: "Close full screen",
    ceiling: "Ceiling +2.60",
    beam: "Beam soffit +2.95",
  },
} as const;
export const uiCopy = (locale: Locale) => UI[locale];

const SYSTEMS: Record<Run["system"], readonly [ro: string, en: string]> = {
  supply: ["Canal de introducere", "Supply duct"],
  return: ["Canal de evacuare", "Extract duct"],
  exhaust: ["Evacuare grup sanitar", "Toilet exhaust"],
  heatingFlow: ["Circuit de radiator, tur", "Radiator circuit, flow"],
  heatingReturn: ["Circuit de radiator, retur", "Radiator circuit, return"],
  coldWater: ["Apă rece", "Cold water"],
  hotWater: ["Apă caldă", "Hot water"],
  drain: ["Canalizare menajeră", "Foul drainage"],
  sprinkler: ["Conductă de sprinklere", "Sprinkler pipe"],
  tray: ["Jgheab de cabluri", "Cable tray"],
};
const TERMINALS = {
  diffuser: ["Difuzor turbionar 600×600", "Swirl diffuser 600×600"],
  grille: ["Grilă de evacuare 600×600", "Extract grille 600×600"],
  valve: ["Valvă de evacuare", "Exhaust valve"],
  luminaire: ["Corp de iluminat 600×600", "Luminaire 600×600"],
  sprinklerHead: ["Cap de sprinkler pendent", "Pendent sprinkler head"],
} as const;
const FIXTURES = {
  wc: ["Vas WC suspendat", "Wall-hung WC"],
  basin: ["Lavoar", "Washbasin"],
  sink: ["Spălător oficiu", "Kitchenette sink"],
} as const;

const count = (kind: keyof typeof TERMINALS) =>
  terminals.filter((terminal) => terminal.kind === kind).length;

function formatter(locale: Locale) {
  const number = (value: number, digits = 0) =>
    value.toLocaleString(locale === "ro" ? "ro-RO" : "en-GB", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
      useGrouping: false,
    });
  return {
    number,
    text: (ro: string, en: string) => (locale === "ro" ? ro : en),
    level: (mm: number) => `${mm < 0 ? "−" : "+"}${number(Math.abs(mm) / 1000, 2)} m`,
    room: (id: string) => {
      const room = rooms.find((item) => item.id === id);
      return room ? `${id} ${room.name[locale]}` : id;
    },
  };
}
type Format = ReturnType<typeof formatter>;
type Field = readonly [string, string];

const lengthOf = (run: Run) =>
  segments(run).reduce((sum, [a, b]) => sum + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), 0);

function runEntry(run: Run, { text, number, level }: Format): Entry {
  const [ro, en] = SYSTEMS[run.system];
  const fields: Field[] = [];
  const size = run.label.replace("×", " × ").replace(" · 2%", "");
  fields.push([text("Secțiune", "Size"), "w" in run.size ? `${size} mm` : size]);
  if (run.flow) {
    fields.push([text("Debit", "Airflow"), `${number(run.flow)} m³/h`]);
    fields.push([text("Viteză", "Velocity"), `${number(airVelocity(run), 1)} m/s`]);
  }
  if (run.system === "heatingFlow" || run.system === "heatingReturn") {
    const radiator = radiators[heatingRuns.indexOf(run) >> 1];
    if (radiator) fields.push([text("Radiator", "Radiator"), radiator.id]);
    fields.push([text("Lungime", "Length"), `${number(lengthOf(run) / 1000, 1)} m`]);
    fields.push([text("Pleacă din", "Fed from"), manifold.id]);
    return { id: run.id, name: text(ro, en), fields };
  }
  if (run.label.includes("2%")) fields.push([text("Pantă", "Fall"), "2%"]);

  // Cotele se citesc pe partea orizontală cea mai lungă.
  const [longest] = segments(run)
    .map(([a, b], i) => ({ a, b, i, plan: Math.hypot(b[0] - a[0], b[1] - a[1]) }))
    .sort((p, q) => q.plan - p.plan);
  const box = longest && runBoxes(run)[longest.i];
  if (!longest || !box || longest.plan < 100) {
    const [from, to] = [Math.min(...run.points.map((p) => p[2])), box?.max[2] ?? 0];
    fields.push([text("Pe verticală", "Rises"), `${level(from)} … ${level(to)}`]);
    return { id: run.id, name: text(ro, en), fields };
  }
  const { a, b } = longest;
  if (run.insulation) fields.push([text("Izolație", "Insulation"), `${number(run.insulation)} mm`]);
  fields.push([text("Cotă ax", "Centreline"), level((a[2] + b[2]) / 2)]);
  fields.push([text("Față inferioară", "Underside"), level(box.min[2])]);
  if (box.max[2] > 2000) {
    const spare = levels.beamSoffit - box.max[2];
    fields.push(
      spare > 0
        ? [text("Până la grindă", "To beam"), `${number(spare)} mm`]
        : [text("Traversare", "Crossing"), text("între grinzi", "between beams")],
    );
  }
  return { id: run.id, name: text(ro, en), fields };
}

const areaOf = ({ x, y }: (typeof rooms)[number]) => ((x[1] - x[0]) * (y[1] - y[0])) / 1e6;
const sizeOf = (min: readonly number[], max: readonly number[]) =>
  max.map((value, i) => Math.round(value - (min[i] ?? 0)));

/** Proprietățile elementului selectat, citite din datele clădirii. */
export function describe({ item }: ModelElement, locale: Locale): Entry | null {
  const format = formatter(locale);
  const { text, number, level, room } = format;
  switch (item.kind) {
    case "run":
      return runEntry(item.run, format);
    case "hanger": {
      const single = "d" in item.run.size;
      return {
        id: text(`Suport ${item.run.id}`, `Support ${item.run.id}`),
        name: single
          ? text("Colier cu tijă", "Pipe clip and rod")
          : text("Traversă cu două tije", "Trapeze with two rods"),
        fields: [
          [text("Susține", "Carries"), `${item.run.id}, ${item.run.label}`],
          [text("Prins de placă la", "Fixed to slab at"), level(levels.slabSoffit)],
          ...(single
            ? []
            : [[text("Rezervă traversă", "Bar allowance"), `${hangerAllowance} mm`] as const]),
        ],
      };
    }
    case "terminal": {
      const { terminal } = item;
      const fields: Field[] = [[text("Cotă", "Level"), level(levels.ceiling)]];
      if (terminal.flow)
        fields.unshift([text("Debit", "Airflow"), `${number(terminal.flow)} m³/h`]);
      const [ro, en] = TERMINALS[terminal.kind];
      return { id: room(terminal.room), name: text(ro, en), fields };
    }
    case "radiator": {
      const { radiator } = item;
      const at = radiators.indexOf(radiator);
      const [flow, back] = [heatingRuns[at * 2], heatingRuns[at * 2 + 1]];
      return {
        id: radiator.id,
        name: text("Radiator din oțel, tip 22", "Steel panel radiator, type 22"),
        fields: [
          [text("Înălțime × lungime", "Height × length"), `600 × ${radiator.length} mm`],
          [text("Încăpere", "Room"), room(radiator.room)],
          ...(flow && back
            ? [[text("Circuit", "Circuit"), `${flow.id} / ${back.id}, ${flow.label}`] as const]
            : []),
        ],
      };
    }
    case "fixture": {
      const [ro, en] = FIXTURES[item.fixture.kind];
      return {
        id: item.fixture.id,
        name: text(ro, en),
        fields: [
          [text("Încăpere", "Room"), room(item.fixture.room)],
          [
            text("Racord canalizare", "Drain connection"),
            item.fixture.kind === "wc" ? "CM-01, Ø110" : "CM-02, Ø50",
          ],
        ],
      };
    }
    case "equipment": {
      const box = equipment.find(({ id }) => id === item.id);
      if (!box) return null;
      const [w = 0, d = 0, h = 0] = sizeOf(box.min, box.max);
      const fields: Field[] = [[text("Gabarit", "Envelope"), `${w} × ${d} × ${h} mm`]];
      if (item.id === "CTA-01")
        fields.push(
          [text("Introducere", "Supply"), `${number(supplyRuns[0]?.flow ?? 0)} m³/h`],
          [text("Racorduri", "Connections"), "VI-01, VE-03"],
        );
      if (item.id === "DC-01")
        fields.push(
          [text("Circuite", "Circuits"), `${manifold.circuits} × Ø16×2`],
          [text("Alimentează", "Feeds"), "R1–R10"],
        );
      if (item.id === "TE-01") fields.push([text("Plecare", "Outgoing"), "JC-01, 200 × 60 mm"]);
      fields.push([text("Încăpere", "Room"), room("2.05")]);
      return { id: item.id, name: box.name[locale], fields };
    }
    case "column":
    case "beam": {
      const { id, min, max } = item.box;
      const [w = 0, d = 0, h = 0] = sizeOf(min, max);
      const column = item.kind === "column";
      return {
        id: column ? id : text(id, id.replace("G", "B")),
        name: column ? text("Stâlp", "Column") : text("Grindă", "Beam"),
        fields: [
          [text("Secțiune", "Section"), column ? `${w} × ${d} mm` : `${Math.min(w, d)} × ${h} mm`],
          column
            ? [text("Până la placă", "Up to slab"), level(levels.slabSoffit)]
            : [text("Față inferioară", "Soffit"), level(levels.beamSoffit)],
        ],
      };
    }
    case "wall": {
      const { thickness, openings } = item.wall;
      const doors = openings.filter(({ kind }) => kind === "door").length;
      return {
        id: text(`Perete ${thickness}`, `Wall ${thickness}`),
        name:
          thickness > 200
            ? text("Perete exterior", "External wall")
            : text("Perete interior", "Partition"),
        fields: [
          [text("Grosime", "Thickness"), `${thickness} mm`],
          [text("Uși / ferestre", "Doors / windows"), `${doors} / ${openings.length - doors}`],
          [text("În vedere", "In this view"), text("secționat la +1,10 m", "cut at +1.10 m")],
        ],
      };
    }
    case "room": {
      const { id, name, supply, extract } = item.room;
      const fields: Field[] = [
        [text("Arie între axe", "Area on gridlines"), `${number(areaOf(item.room), 1)} m²`],
        [text("Tavan fals", "Ceiling"), level(levels.ceiling)],
      ];
      if (supply) fields.push([text("Introducere", "Supply"), `${number(supply)} m³/h`]);
      if (extract) fields.push([text("Evacuare", "Extract"), `${number(extract)} m³/h`]);
      return { id, name: name[locale], fields };
    }
    case "plain":
      return null;
  }
}

/** Rezumatul sistemelor din legendă și al detaliilor. */
export function entries(locale: Locale) {
  const { text, number } = formatter(locale);
  const flow = number(supplyRuns[0]?.flow ?? 0);
  const entry = (id: string, name: string, fields: readonly Field[]): Entry => ({
    id,
    name,
    fields,
  });
  const beam = `300 × ${levels.slabSoffit - levels.beamSoffit} mm`;
  return {
    architecture: entry(
      text("Axe 1–4 / A–D", "Grid 1–4 / A–D"),
      text("Arhitectură și structură", "Architecture and structure"),
      [
        [text("Încăperi", "Rooms"), String(rooms.length)],
        [text("Stâlpi", "Columns"), `${columns.length}, 400 × 400 mm`],
        [text("Grinzi", "Beams"), beam],
        [text("Dimensiuni", "Footprint"), `${(axes.x[3].at / 1000).toFixed(0)} × 12 m`],
      ],
    ),
    supply: entry("VI-01 … VI-14", text("Introducere aer", "Supply air"), [
      [text("Debit", "Airflow"), `${flow} m³/h`],
      [text("Canal principal", "Trunk"), "600 × 160 → 200 × 160 mm"],
      [text("Difuzoare", "Diffusers"), String(count("diffuser"))],
    ]),
    return: entry("VE-01 … VG-02", text("Evacuare aer", "Extract air"), [
      [text("Spre CTA", "To AHU"), "1250 m³/h"],
      [text("Grup sanitar și oficiu", "Toilets and kitchenette"), "150 m³/h"],
      [text("Grile / valve", "Grilles / valves"), `${count("grille")} / ${count("valve")}`],
    ]),
    ahu: entry("CTA-01", text("Centrală de tratare a aerului", "Air handling unit"), [
      [text("Introducere", "Supply"), `${flow} m³/h`],
      [text("Gabarit", "Envelope"), "2400 × 1000 × 1000 mm"],
      [text("Încăpere", "Room"), text("2.05 Cameră tehnică", "2.05 Plant room")],
    ]),
    heating: entry("DC-01, R1–R10", text("Încălzire cu radiatoare", "Radiator heating"), [
      [text("Radiatoare", "Radiators"), String(radiators.length)],
      [text("Circuite", "Circuits"), text("Ø16×2, tur și retur", "Ø16×2, flow and return")],
    ]),
    plumbing: entry("CM, AR, AC", text("Apă și canalizare", "Water and drainage"), [
      [text("Colector", "Drain"), text("Ø110, pantă 2%", "Ø110, 2% fall")],
      [text("Apă rece / caldă", "Cold / hot water"), "Ø25 / Ø20"],
    ]),
    fire: entry("SP-01 … SP-24", text("Rețea de sprinklere", "Sprinkler network"), [
      [text("Principală", "Main"), "DN50, +2,87 m".replace(",87", text(",87", ".87"))],
      [text("Ramuri", "Branches"), text("DN25, +3,15 m", "DN25, +3.15 m")],
      [text("Capete", "Heads"), String(count("sprinklerHead"))],
    ]),
    electric: entry("TE-01, JC-01", text("Instalație electrică", "Electrical services"), [
      [text("Jgheab", "Tray"), text("200 × 60 mm, +2,70 m", "200 × 60 mm, +2.70 m")],
      [text("Corpuri de iluminat", "Luminaires"), String(count("luminaire"))],
    ]),
    "beam-section": entry(
      text("Axa 2, hol", "Grid 2, corridor"),
      text("Sub grindă", "Under the beam"),
      [
        [text("Tavan – grindă", "Ceiling to beam"), `${levels.beamSoffit - levels.ceiling} mm`],
        [text("VI-02 cu izolație", "VI-02 insulated"), "560 × 220 mm"],
        [text("Până la grindă", "Clear to beam"), "40 mm"],
      ],
    ),
    crossing: entry("SP-12 / VI-03", text("Sprinkler peste canal", "Sprinkler over duct"), [
      [text("Ax ramură DN25", "DN25 centreline"), text("+3,15 m", "+3.15 m")],
      [text("Peste izolația canalului", "Above duct insulation"), "223 mm"],
      [text("Trece", "Runs"), text("între grinzile 2 și 3", "between beams 2 and 3")],
    ]),
    "ahu-inside": entry("CTA-01", text("Interiorul centralei", "Inside the air handling unit"), [
      [
        text("Compartimente", "Sections"),
        text("ventilatoare, baterie, recuperator, filtre", "fans, coil, heat exchanger, filters"),
      ],
      [text("Reprezentare", "Shown"), text("schematică", "schematic")],
    ]),
    manifold: entry("DC-01", text("Distribuitor–colector", "Manifold"), [
      [text("Circuite", "Circuits"), `${manifold.circuits} × Ø16×2`],
      [text("Pas între plecări", "Outlet spacing"), "90 mm"],
      [text("Alimentează", "Feeds"), "R1–R10"],
    ]),
    diffuser: entry("VI-11a", text("Racord la difuzor", "Diffuser connection"), [
      [text("Racord", "Connection"), "Ø160"],
      [text("Debit", "Airflow"), "125 m³/h"],
      [text("Placă", "Plate"), "600 × 600 mm"],
    ]),
    wc: entry("CM-01 / WC1", text("Peretele din spatele vaselor", "Behind the WC wall"), [
      [text("Colector", "Drain"), text("Ø110, pantă 2%", "Ø110, 2% fall")],
      [text("Apă rece / caldă", "Cold / hot water"), "Ø25 / Ø20"],
      [text("Coloane", "Risers"), "C1, AR1, AC1"],
    ]),
    panel: entry("TE-01 / JC-01", text("Tablou și jgheab", "Board and cable tray"), [
      [text("Tablou", "Board"), "400 × 600 × 1800 mm"],
      [text("Jgheab", "Tray"), "200 × 60 mm"],
      [text("Pe sub grinzi la", "Below beams at"), text("+2,70 m", "+2.70 m")],
    ]),
  } as const;
}
