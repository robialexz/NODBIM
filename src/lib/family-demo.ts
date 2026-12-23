/**
 * Echipamentul demonstrativ de pe /familii-revit: un recuperator de căldură fictiv, în trei mărimi.
 * Vederile 2D, modelul 3D și tabelul se desenează din aceleași valori (mm).
 */
export type Vec = readonly [x: number, y: number, z: number];

export type FamilyType = {
  /** Debit nominal, m³/h. */
  flow: number;
  length: number;
  width: number;
  height: number;
  /** Diametrul racordurilor de aer. */
  duct: number;
  /** Putere electrică absorbită, W. */
  power: number;
};

export const familyTypes: readonly [FamilyType, ...FamilyType[]] = [
  { flow: 350, length: 1000, width: 800, height: 270, duct: 160, power: 150 },
  { flow: 500, length: 1150, width: 900, height: 310, duct: 200, power: 230 },
  { flow: 1000, length: 1400, width: 1100, height: 390, duct: 250, power: 420 },
];

export const spigotLength = 60;
export const serviceDepth = 600;
const drainDiameter = 32;

export type Connector = {
  no: number;
  name: string;
  size: string;
  color: string;
  /** Centrul racordului pe carcasă și direcția în care iese. */
  at: Vec;
  normal: Vec;
  radius: number;
};

export function connectors({ length, width, height, duct }: FamilyType): Connector[] {
  const air = { size: `Ø${duct}`, radius: duct / 2 };
  const z = height / 2;
  const near = width * 0.27;
  const far = width * 0.73;
  return [
    { no: 1, name: "Aer proaspăt", color: "#2f8f4e", at: [0, near, z], normal: [-1, 0, 0], ...air },
    { no: 2, name: "Aer evacuat", color: "#8a5a35", at: [0, far, z], normal: [-1, 0, 0], ...air },
    {
      no: 3,
      name: "Introducere",
      color: "#1552bd",
      at: [length, far, z],
      normal: [1, 0, 0],
      ...air,
    },
    {
      no: 4,
      name: "Aspirație",
      color: "#c98a0a",
      at: [length, near, z],
      normal: [1, 0, 0],
      ...air,
    },
    {
      no: 5,
      name: "Condens",
      size: `Ø${drainDiameter}`,
      color: "#0e7f8c",
      at: [length * 0.2, 0, 40],
      normal: [0, -1, 0],
      radius: drainDiameter / 2,
    },
  ];
}

/** Cutia electrică, pe fața de service (y = 0). */
export function electricalBox({ length }: FamilyType): { min: Vec; max: Vec } {
  return { min: [length * 0.6, -80, 50], max: [length * 0.6 + 220, 0, 210] };
}

/** Cele două capace de filtru, pe fața de service. */
export function accessPanels({ length, height }: FamilyType): { min: Vec; max: Vec }[] {
  return [0.05, 0.31].map((at) => ({
    min: [length * at, 0, 75],
    max: [length * (at + 0.24), 0, height - 30],
  }));
}

export type Projected = readonly [x: number, y: number];

/** Proiecție ortografică: `azimuth` rotește echipamentul, camera îl privește de sus. */
export function camera(azimuth: number, elevation = 28) {
  const a = (azimuth * Math.PI) / 180;
  const e = (elevation * Math.PI) / 180;
  return {
    project: ([x, y, z]: Vec): Projected => [
      x * Math.cos(a) - y * Math.sin(a),
      -(z * Math.cos(e) + (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e)),
    ],
    /** Pozitiv când o față cu normala dată se vede. */
    facing: ([x, y, z]: Vec): number =>
      (-x * Math.sin(a) - y * Math.cos(a)) * Math.cos(e) + z * Math.sin(e),
  };
}

/** Înfășurătoarea convexă (lanț monoton), pentru conturul unui cilindru proiectat. */
export function hull(points: readonly Projected[]): Projected[] {
  const sorted = [...points].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const half = (list: readonly Projected[]) => {
    const out: Projected[] = [];
    for (const p of list) {
      for (;;) {
        const b = out.at(-1);
        const a = out.at(-2);
        if (!a || !b) break;
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}
