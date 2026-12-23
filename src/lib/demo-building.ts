/**
 * Clădirea demonstrativă NOD BIM: aripa unui etaj de birouri, fictivă.
 * O singură sursă pentru modelul 3D, planșe, secțiunea de coordonare și IFC.
 *
 * Coordonate în mm: x spre est (axele 1–4), y spre nord (axele A–D), z în sus
 * de la pardoseala finită. Traseele sunt linii mediane cu segmente paralele cu axele.
 */
export type Point = readonly [x: number, y: number, z: number];
type Text = { ro: string; en: string };

export type System =
  | "supply" // introducere aer
  | "return" // evacuare aer viciat spre CTA
  | "exhaust" // evacuare grup sanitar
  | "heatingFlow"
  | "heatingReturn"
  | "coldWater"
  | "hotWater"
  | "drain"
  | "sprinkler"
  | "tray"; // jgheab de cabluri

/** Tronson: secțiune dreptunghiulară (w × h) sau circulară (d), plus izolația pe fiecare față. */
export type Run = {
  id: string;
  system: System;
  points: readonly Point[];
  size: { w: number; h: number } | { d: number };
  insulation?: number;
  /** Debit de aer, m³/h. */
  flow?: number;
  label: string;
};

export type Box = { id: string; min: Point; max: Point };

export const levels = {
  floor: 0,
  /** Fața inferioară a tavanului fals. */
  ceiling: 2600,
  ceilingBuildUp: 50,
  beamSoffit: 2950,
  slabSoffit: 3500,
  slabTop: 3700,
} as const;

export const axes = {
  x: [
    { name: "1", at: 0 },
    { name: "2", at: 6000 },
    { name: "3", at: 12000 },
    { name: "4", at: 18000 },
  ],
  y: [
    { name: "A", at: 0 },
    { name: "B", at: 5400 },
    { name: "C", at: 7800 },
    { name: "D", at: 12000 },
  ],
} as const;

export type Room = {
  id: string;
  name: Text;
  /** Între axele pereților. */
  x: readonly [number, number];
  y: readonly [number, number];
  supply?: number;
  extract?: number;
};

export const rooms: readonly Room[] = [
  {
    id: "2.01",
    name: { ro: "Birou", en: "Office" },
    x: [0, 6000],
    y: [0, 5400],
    supply: 250,
    extract: 225,
  },
  {
    id: "2.02",
    name: { ro: "Birou", en: "Office" },
    x: [6000, 12000],
    y: [0, 5400],
    supply: 250,
    extract: 225,
  },
  {
    id: "2.03",
    name: { ro: "Sală de ședințe", en: "Meeting room" },
    x: [12000, 18000],
    y: [0, 5400],
    supply: 600,
    extract: 550,
  },
  { id: "2.04", name: { ro: "Hol", en: "Corridor" }, x: [0, 18000], y: [5400, 7800] },
  { id: "2.05", name: { ro: "Cameră tehnică", en: "Plant room" }, x: [0, 6000], y: [7800, 12000] },
  {
    id: "2.06",
    name: { ro: "Grup sanitar", en: "Toilets" },
    x: [6000, 9600],
    y: [7800, 12000],
    extract: 100,
  },
  {
    id: "2.07",
    name: { ro: "Oficiu", en: "Kitchenette" },
    x: [9600, 12000],
    y: [7800, 12000],
    extract: 50,
  },
  {
    id: "2.08",
    name: { ro: "Birou", en: "Office" },
    x: [12000, 18000],
    y: [7800, 12000],
    supply: 300,
    extract: 250,
  },
];

/** Pereți pe axa mediană; `openings` se măsoară de-a lungul peretelui, din `from`. */
export type Wall = {
  from: readonly [number, number];
  to: readonly [number, number];
  thickness: number;
  openings: readonly {
    kind: "door" | "window";
    at: number;
    width: number;
    sill: number;
    head: number;
  }[];
};
const window_ = (at: number) => ({
  kind: "window" as const,
  at,
  width: 1800,
  sill: 900,
  head: 2400,
});
const door = (at: number, width = 900) => ({
  kind: "door" as const,
  at,
  width,
  sill: 0,
  head: 2100,
});

/** `at` este mijlocul golului. */
export const walls: readonly Wall[] = [
  {
    from: [0, 0],
    to: [18000, 0],
    thickness: 300,
    openings: [1500, 4500, 7500, 10500, 13500, 16500].map(window_),
  },
  { from: [0, 12000], to: [18000, 12000], thickness: 300, openings: [13500, 16500].map(window_) },
  { from: [0, 0], to: [0, 12000], thickness: 300, openings: [door(6600, 1200)] },
  { from: [18000, 0], to: [18000, 12000], thickness: 300, openings: [window_(6600)] },
  {
    from: [0, 5400],
    to: [18000, 5400],
    thickness: 150,
    openings: [door(5200), door(6900), door(12900)],
  },
  {
    from: [0, 7800],
    to: [18000, 7800],
    thickness: 150,
    openings: [door(3600, 1200), door(9000), door(10200), door(12900)],
  },
  { from: [6000, 0], to: [6000, 5400], thickness: 150, openings: [] },
  { from: [12000, 0], to: [12000, 5400], thickness: 150, openings: [] },
  { from: [6000, 7800], to: [6000, 12000], thickness: 150, openings: [] },
  { from: [9600, 7800], to: [9600, 12000], thickness: 150, openings: [] },
  { from: [12000, 7800], to: [12000, 12000], thickness: 150, openings: [] },
];

export const columns: readonly Box[] = axes.x.flatMap(({ name: nx, at: x }) =>
  axes.y
    .filter(({ name }) => name !== "C")
    .map(({ name: ny, at: y }) => ({
      id: `S ${ny}${nx}`,
      min: [x - 200, y - 200, 0] as const,
      max: [x + 200, y + 200, levels.slabSoffit] as const,
    })),
);

/** Grinzi 300 × 550 mm pe axele 1–4 și pe fațadele A și D. */
export const beams: readonly Box[] = [
  ...axes.x.map(({ name, at }) => ({
    id: `G ${name}`,
    min: [at - 150, 0, levels.beamSoffit] as const,
    max: [at + 150, 12000, levels.slabSoffit] as const,
  })),
  ...[axes.y[0], axes.y[3]].map(({ name, at }) => ({
    id: `G ${name}`,
    min: [0, at - 150, levels.beamSoffit] as const,
    max: [18000, at + 150, levels.slabSoffit] as const,
  })),
];

export const ductInsulation = 30;
/** Rezerva dintre canalul izolat și structura tavanului: traversa suportului. */
export const hangerAllowance = 40;
const trunkZ = 2800;
/** Între grinzi, traversările trec pe deasupra canalelor principale. */
const crossingZ = 3120;
const supplyY = 5950;
const returnY = 6700;

const rect = (w: number, h = 160) => ({ size: { w, h }, label: `${w}×${h}` });
const round = (d: number) => ({ size: { d }, label: `Ø${d}` });

export const supplyRuns: readonly Run[] = [
  {
    id: "VI-01",
    system: "supply",
    flow: 1400,
    insulation: ductInsulation,
    ...rect(600),
    points: [
      [900, 9500, 1200],
      [900, 9500, trunkZ],
      [900, supplyY, trunkZ],
      [2400, supplyY, trunkZ],
    ],
  },
  {
    id: "VI-02",
    system: "supply",
    flow: 1150,
    insulation: ductInsulation,
    ...rect(500),
    points: [
      [2400, supplyY, trunkZ],
      [8400, supplyY, trunkZ],
    ],
  },
  {
    id: "VI-03",
    system: "supply",
    flow: 900,
    insulation: ductInsulation,
    ...rect(400),
    points: [
      [8400, supplyY, trunkZ],
      [14400, supplyY, trunkZ],
    ],
  },
  {
    id: "VI-04",
    system: "supply",
    flow: 300,
    insulation: ductInsulation,
    ...rect(200),
    points: [
      [14400, supplyY, trunkZ],
      [15600, supplyY, trunkZ],
    ],
  },
  ...[
    { x: 2400, d: 200, flow: 250 },
    { x: 8400, d: 200, flow: 250 },
    { x: 14400, d: 250, flow: 600 },
  ].flatMap(({ x, d, flow }, i): Run[] => [
    {
      id: `VI-1${i + 1}`,
      system: "supply",
      flow,
      ...round(d),
      points: [
        [x, supplyY, trunkZ],
        [x, 2700, trunkZ],
      ],
    },
    {
      id: `VI-1${i + 1}a`,
      system: "supply",
      flow: flow / 2,
      ...round(d === 250 ? 200 : 160),
      points: [
        [x, 2700, trunkZ],
        [x - 900, 2700, trunkZ],
        [x - 900, 2700, levels.ceiling],
      ],
    },
    {
      id: `VI-1${i + 1}b`,
      system: "supply",
      flow: flow / 2,
      ...round(d === 250 ? 200 : 160),
      points: [
        [x, 2700, trunkZ],
        [x + 2100, 2700, trunkZ],
        [x + 2100, 2700, levels.ceiling],
      ],
    },
  ]),
  {
    id: "VI-14",
    system: "supply",
    flow: 300,
    ...round(200),
    points: [
      [15600, supplyY, trunkZ],
      [15600, supplyY, crossingZ],
      [15600, 8400, crossingZ],
      [15600, 8400, trunkZ],
      [15600, 9900, trunkZ],
    ],
  },
  {
    id: "VI-14a",
    system: "supply",
    flow: 150,
    ...round(160),
    points: [
      [15600, 9900, trunkZ],
      [13500, 9900, trunkZ],
      [13500, 9900, levels.ceiling],
    ],
  },
  {
    id: "VI-14b",
    system: "supply",
    flow: 150,
    ...round(160),
    points: [
      [15600, 9900, trunkZ],
      [16500, 9900, trunkZ],
      [16500, 9900, levels.ceiling],
    ],
  },
];

export const returnRuns: readonly Run[] = [
  {
    id: "VE-01",
    system: "return",
    flow: 800,
    ...rect(400),
    points: [
      [15300, returnY, trunkZ],
      [9000, returnY, trunkZ],
    ],
  },
  {
    id: "VE-02",
    system: "return",
    flow: 1025,
    ...rect(500),
    points: [
      [9000, returnY, trunkZ],
      [3000, returnY, trunkZ],
    ],
  },
  {
    id: "VE-03",
    system: "return",
    flow: 1250,
    ...rect(600),
    points: [
      [3000, returnY, trunkZ],
      [2000, returnY, trunkZ],
      [2000, 9500, trunkZ],
      [2000, 9500, 1200],
    ],
  },
  ...[
    { x: 3000, d: 200, flow: 225 },
    { x: 9000, d: 200, flow: 225 },
    { x: 15000, d: 250, flow: 550 },
  ].map(({ x, d, flow }, i): Run => ({
    id: `VE-1${i + 1}`,
    system: "return",
    flow,
    ...round(d),
    points: [
      [x, 4950, levels.ceiling],
      [x, 4950, crossingZ],
      [x, returnY, crossingZ],
      [x, returnY, trunkZ],
    ],
  })),
  {
    id: "VE-14",
    system: "return",
    flow: 250,
    ...round(200),
    points: [
      [15000, 8250, levels.ceiling],
      [15000, 8250, crossingZ],
      [15000, returnY, crossingZ],
      [15000, returnY, trunkZ],
    ],
  },
];

export const exhaustRuns: readonly Run[] = [
  {
    id: "VG-01",
    system: "exhaust",
    flow: 150,
    ...round(125),
    points: [
      [10800, 10200, levels.ceiling],
      [10800, 10200, trunkZ],
      [6400, 10200, trunkZ],
      [6400, 11350, trunkZ],
      [6400, 11350, levels.slabTop],
    ],
  },
  {
    id: "VG-02",
    system: "exhaust",
    flow: 100,
    ...round(125),
    points: [
      [8400, 10200, levels.ceiling],
      [8400, 10200, trunkZ],
    ],
  },
];

export type Terminal = {
  kind: "diffuser" | "grille" | "valve" | "luminaire" | "sprinklerHead";
  at: readonly [number, number];
  room: string;
  flow?: number;
};

const southRooms = [
  { id: "2.01", x: 0, supply: 250, extract: 225 },
  { id: "2.02", x: 6000, supply: 250, extract: 225 },
  { id: "2.03", x: 12000, supply: 600, extract: 550 },
];

/** Piese terminale în planul tavanului; plăcile au 600 × 600 mm. */
export const terminals: readonly Terminal[] = [
  ...southRooms.flatMap(({ id, x, supply, extract }): Terminal[] => [
    { kind: "diffuser", at: [x + 1500, 2700], room: id, flow: supply / 2 },
    { kind: "diffuser", at: [x + 4500, 2700], room: id, flow: supply / 2 },
    { kind: "grille", at: [x + 3000, 4950], room: id, flow: extract },
  ]),
  { kind: "diffuser", at: [13500, 9900], room: "2.08", flow: 150 },
  { kind: "diffuser", at: [16500, 9900], room: "2.08", flow: 150 },
  { kind: "grille", at: [15000, 8250], room: "2.08", flow: 250 },
  { kind: "valve", at: [8400, 10200], room: "2.06", flow: 100 },
  { kind: "valve", at: [10800, 10200], room: "2.07", flow: 50 },
  ...[
    ...southRooms.map((room) => ({ ...room, y: [1350, 4050] })),
    { id: "2.05", x: 0, y: [8850, 10950] },
    { id: "2.08", x: 12000, y: [8850, 10950] },
  ].flatMap(({ id, x, y }): Terminal[] =>
    y.flatMap((v) => [
      ...[750, 3000, 5250].map((u): Terminal => ({ kind: "luminaire", at: [x + u, v], room: id })),
      ...[1500, 4500].map((u): Terminal => ({ kind: "sprinklerHead", at: [x + u, v], room: id })),
    ]),
  ),
  ...[7800, 10800].flatMap((x): Terminal[] => {
    const room = x === 7800 ? "2.06" : "2.07";
    return [
      { kind: "sprinklerHead", at: [x, 8850], room },
      { kind: "sprinklerHead", at: [x, 10950], room },
      { kind: "luminaire", at: [x, 9600], room },
    ];
  }),
  ...[1450, 5400, 9000, 12600, 16200].map((x): Terminal => ({
    kind: "sprinklerHead",
    at: [x, 7450],
    room: "2.04",
  })),
  ...[3600, 7200, 10800, 14400].map((x): Terminal => ({
    kind: "luminaire",
    at: [x, 6600],
    room: "2.04",
  })),
];

const mainY = 7450;
const mainZ = 2870;
const branchZ = 3150;
/** Rețea de sprinklere: coloană și principală DN50, ramuri DN25 deasupra canalelor. */
export const sprinklerRuns: readonly Run[] = [
  {
    id: "SP-01",
    system: "sprinkler",
    size: { d: 60 },
    label: "DN50",
    points: [
      [5000, 11500, 0],
      [5000, 11500, mainZ],
      [5000, mainY, mainZ],
      [16500, mainY, mainZ],
    ],
  },
  ...[
    { x: 4500, from: 5000, y: [4050, 1350] as const, west: 1500 },
    { x: 10500, from: 10500, y: [4050, 1350] as const, west: 7500 },
    { x: 16500, from: 16500, y: [4050, 1350] as const, west: 13500 },
    { x: 4500, from: 5000, y: [8850, 10950] as const, west: 1500 },
    { x: 16500, from: 16500, y: [8850, 10950] as const, west: 13500 },
    { x: 7800, from: 7800, y: [8850, 10950] as const, west: undefined },
    { x: 10800, from: 10800, y: [8850, 10950] as const, west: undefined },
  ].flatMap(({ x, from, y, west }, i): Run[] => {
    const dn25 = { system: "sprinkler" as const, size: { d: 34 }, label: "DN25" };
    return [
      {
        id: `SP-1${i + 1}`,
        ...dn25,
        points: [
          [from, mainY, mainZ],
          [from, mainY, branchZ],
          ...(from === x ? [] : [[x, mainY, branchZ] as const]),
          [x, y[1], branchZ],
        ],
      },
      ...y.flatMap((v, j): Run[] => [
        {
          id: `SP-1${i + 1}.${j + 1}`,
          ...dn25,
          points: [
            [x, v, branchZ],
            [x, v, levels.ceiling],
          ],
        },
        ...(west === undefined
          ? []
          : [
              {
                id: `SP-1${i + 1}.${j + 1}v`,
                ...dn25,
                points: [
                  [x, v, branchZ],
                  [west, v, branchZ],
                  [west, v, levels.ceiling],
                ] as const,
              },
            ]),
      ]),
    ];
  }),
  {
    id: "SP-20",
    system: "sprinkler",
    size: { d: 34 },
    label: "DN25",
    points: [
      [4500, mainY, branchZ],
      [1450, mainY, branchZ],
      [1450, mainY, levels.ceiling],
    ],
  },
  ...[5400, 9000, 12600, 16200].map((x, i): Run => ({
    id: `SP-2${i + 1}`,
    system: "sprinkler",
    size: { d: 34 },
    label: "DN25",
    points: [
      [x, mainY, mainZ],
      [x, mainY, levels.ceiling],
    ],
  })),
];

export const trayRuns: readonly Run[] = [
  {
    id: "JC-01",
    system: "tray",
    size: { w: 200, h: 60 },
    label: "200×60",
    points: [
      [5750, 8400, 2000],
      [5750, 8400, 2700],
      [5750, 7200, 2700],
      [17400, 7200, 2700],
    ],
  },
];

/** Radiatoare tip 22, înălțime 600 mm; `at` este mijlocul, lângă fața peretelui. */
export const radiators = [
  ...[1500, 4500, 7500, 10500, 13500, 16500].map((x, i) => ({
    id: `R${i + 1}`,
    room: `2.0${Math.floor(i / 2) + 1}`,
    at: [x, 220] as const,
    length: i > 3 ? 1200 : 1000,
  })),
  { id: "R7", room: "2.08", at: [16500, 11780] as const, length: 1200 },
  { id: "R8", room: "2.08", at: [13500, 11780] as const, length: 1200 },
  { id: "R9", room: "2.07", at: [11400, 11780] as const, length: 600 },
  { id: "R10", room: "2.06", at: [7000, 8000] as const, length: 600 },
] as const;

/** Distribuitor–colector cu 10 circuite, pe peretele camerei tehnice dinspre hol. */
export const manifold = {
  id: "DC-01",
  at: [4700, 7950] as const,
  width: 900,
  circuits: 10,
  z: [350, 900] as const,
};

/** Circuit Ø16 × 2 în șapă pentru fiecare radiator: tur și retur la 60 mm distanță. */
export const heatingRuns: readonly Run[] = radiators.flatMap((radiator, i): Run[] => {
  const [x, y] = radiator.at;
  const start = manifold.at[0] - 405 + i * 90;
  const lane = 5700 + i * 160;
  // Turul și returul rămân paralele și la colțuri, fără să se încrucișeze.
  const west = x < start;
  const north = y > lane;
  const pipe = (system: "heatingFlow" | "heatingReturn", shift: number): Run => {
    const laneY = lane + (west ? -shift : shift);
    const endX = x + (north ? -shift : shift);
    return {
      id: `${system === "heatingFlow" ? "IT" : "IR"}-${String(i + 1).padStart(2, "0")}`,
      system,
      size: { d: 16 },
      label: "Ø16×2",
      points: [
        [start + shift, manifold.at[1], 30],
        [start + shift, laneY, 30],
        [endX, laneY, 30],
        [endX, y, 30],
        [endX, y, 150],
      ],
    };
  };
  return [pipe("heatingFlow", -30), pipe("heatingReturn", 30)];
});

/** Obiecte sanitare lipite de peretele de pe axa D. */
export const fixtures = [
  { id: "WC1", kind: "wc", room: "2.06", x: 7000 },
  { id: "WC2", kind: "wc", room: "2.06", x: 7900 },
  { id: "LV1", kind: "basin", room: "2.06", x: 8650 },
  { id: "LV2", kind: "basin", room: "2.06", x: 9250 },
  { id: "SP1", kind: "sink", room: "2.07", x: 10500 },
] as const;

/** Coloanele din ghena grupului sanitar. */
export const risers = [
  { id: "C1", system: "drain", at: [6250, 11700], label: "Ø110" },
  { id: "AR1", system: "coldWater", at: [6420, 11560], label: "DN25" },
  { id: "AC1", system: "hotWater", at: [6520, 11560], label: "DN20" },
] as const;

export const plumbingRuns: readonly Run[] = [
  // Colectoarele coboară cu 2% spre coloana C1: 1650 mm × 2% = 33 mm, apoi 2600 mm × 2% = 52 mm.
  {
    id: "CM-01",
    system: "drain",
    size: { d: 110 },
    label: "Ø110 · 2%",
    points: [
      [7900, 11720, 213],
      [6250, 11720, 180],
    ],
  },
  {
    id: "CM-02",
    system: "drain",
    size: { d: 50 },
    label: "Ø50 · 2%",
    points: [
      [10500, 11720, 265],
      [7900, 11720, 213],
    ],
  },
  {
    id: "AR-01",
    system: "coldWater",
    size: { d: 25 },
    label: "Ø25",
    points: [
      [6420, 11560, 600],
      [6420, 11780, 600],
      [10460, 11780, 600],
    ],
  },
  {
    id: "AC-01",
    system: "hotWater",
    size: { d: 20 },
    label: "Ø20",
    points: [
      [6520, 11560, 700],
      [6520, 11780, 700],
      [10540, 11780, 700],
    ],
  },
  ...risers.map((riser): Run => ({
    id: riser.id,
    system: riser.system,
    size: { d: riser.id === "C1" ? 110 : riser.id === "AR1" ? 32 : 25 },
    label: riser.label,
    points: [
      [riser.at[0], riser.at[1], 0],
      [riser.at[0], riser.at[1], levels.slabSoffit],
    ],
  })),
];

export const equipment: readonly (Box & { name: Text })[] = [
  {
    id: "CTA-01",
    name: { ro: "Centrală de tratare a aerului, 1400 m³/h", en: "Air handling unit, 1400 m³/h" },
    min: [500, 9000, 200],
    max: [2900, 10000, 1200],
  },
  {
    id: "TE-01",
    name: { ro: "Tablou electric", en: "Distribution board" },
    min: [5500, 8100, 200],
    max: [5900, 8700, 2000],
  },
  {
    id: "DC-01",
    name: { ro: "Distribuitor–colector, 10 circuite", en: "Manifold, 10 circuits" },
    min: [4250, 7880, 350],
    max: [5150, 8020, 900],
  },
];

export const allRuns: readonly Run[] = [
  ...supplyRuns,
  ...returnRuns,
  ...exhaustRuns,
  ...sprinklerRuns,
  ...trayRuns,
  ...heatingRuns,
  ...plumbingRuns,
];

/** Viteza aerului în canal, m/s. */
export function airVelocity(run: Pick<Run, "size" | "flow">): number {
  const area = "d" in run.size ? (Math.PI * run.size.d ** 2) / 4 : run.size.w * run.size.h;
  return (run.flow ?? 0) / 3600 / (area / 1e6);
}

/** Perechile de puncte consecutive ale traseului. */
export function segments(run: Pick<Run, "points">): [Point, Point][] {
  return run.points.flatMap((a, i) => {
    const b = run.points[i + 1];
    return b ? [[a, b] as [Point, Point]] : [];
  });
}

/** Gabaritul fiecărui segment, cu izolație. La canalele verticale, lățimea se așază pe x. */
export function runBoxes(run: Run): Box[] {
  const pad = run.insulation ?? 0;
  const [w, h] = "d" in run.size ? [run.size.d, run.size.d] : [run.size.w, run.size.h];
  return segments(run).map(([a, b]) => {
    const alongX = a[0] !== b[0];
    const alongZ = !alongX && a[1] === b[1];
    const half: Point = [
      alongX ? 0 : w / 2 + pad,
      alongX ? w / 2 + pad : alongZ ? h / 2 + pad : 0,
      alongZ ? 0 : h / 2 + pad,
    ];
    return {
      id: run.id,
      min: [
        Math.min(a[0], b[0]) - half[0],
        Math.min(a[1], b[1]) - half[1],
        Math.min(a[2], b[2]) - half[2],
      ],
      max: [
        Math.max(a[0], b[0]) + half[0],
        Math.max(a[1], b[1]) + half[1],
        Math.max(a[2], b[2]) + half[2],
      ],
    };
  });
}

const overlaps = (a: Box, b: Box) =>
  ([0, 1, 2] as const).every((i) => a.min[i] < b.max[i] - 0.5 && b.min[i] < a.max[i] - 0.5);

/** Perechile de elemente care se intersectează: trasee din sisteme diferite sau traseu cu structura. */
export function findClashes(runs: readonly Run[] = allRuns): [string, string][] {
  const items = runs.map((run) => ({ run, boxes: runBoxes(run) }));
  const found: [string, string][] = [];
  items.forEach(({ run, boxes }, i) => {
    for (const solid of [...beams, ...columns])
      if (boxes.some((box) => overlaps(box, solid))) found.push([run.id, solid.id]);
    for (const other of items.slice(i + 1))
      if (
        other.run.system !== run.system &&
        boxes.some((box) => other.boxes.some((candidate) => overlaps(box, candidate)))
      )
        found.push([run.id, other.run.id]);
  });
  return found;
}

/** Varianta din tema inițială: aceeași arie de aer, dar canal mai înalt. */
export const originalTrunk = { w: 400, h: 250 } as const;
export const resolvedTrunk = { w: 600, h: 160 } as const;

/** Bilanțul pe înălțime sub grindă pentru un canal izolat. */
export function beamClearance(height: number) {
  const available = levels.beamSoffit - levels.ceiling - levels.ceilingBuildUp;
  const required = height + 2 * ductInsulation + hangerAllowance;
  return { available, required, spare: available - required };
}
