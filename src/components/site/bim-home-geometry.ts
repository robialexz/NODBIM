import {
  allRuns,
  axes,
  beams,
  columns,
  equipment,
  exhaustRuns,
  fixtures,
  hangerAllowance,
  heatingRuns,
  levels,
  manifold,
  plumbingRuns,
  radiators,
  returnRuns,
  rooms,
  runBoxes,
  segments,
  sprinklerRuns,
  supplyRuns,
  terminals,
  trayRuns,
  walls,
  type Box,
  type Point,
  type Room,
  type Run,
  type Terminal,
  type Wall,
} from "../../lib/demo-building";

/**
 * Geometria modelului din prima pagină, generată o singură dată din datele clădirii
 * demonstrative. Intrare în mm, buffere în m. Fiecare solid este închis și aproape convex,
 * ca planul de secțiune să îl poată umple.
 */
type Item =
  | { kind: "run" | "hanger"; run: Run }
  | { kind: "terminal"; terminal: Terminal }
  | { kind: "radiator"; radiator: (typeof radiators)[number] }
  | { kind: "fixture"; fixture: (typeof fixtures)[number] }
  | { kind: "equipment"; id: string }
  | { kind: "column" | "beam"; box: Box }
  | { kind: "wall"; wall: Wall }
  | { kind: "room"; room: Room }
  | { kind: "plain" };

type Range = readonly [start: number, end: number];
export type ModelElement = {
  item: Item;
  group: Group;
  faces: Range;
  lines: Range;
  min: Point;
  max: Point;
};
type Solid = {
  faces: Range;
  element: number;
  x: Range;
  color: number;
  /** Grosimea peretelui la canale, în m; zero la piesele pline, negativ la cele fără capete. */
  shell: number;
};
export type Group =
  | "floor"
  | "walls"
  | "columns"
  | "furniture"
  | "ahu"
  | "supply"
  | "return"
  | "exhaust"
  | "heating"
  | "plumbing"
  | "fire"
  | "electric"
  | "hangers"
  | "doors"
  | "prewall"
  | "beams"
  | "axisN"
  | "axisS"
  | "axisE"
  | "axisW"
  | "frame";
type GroupRange = { faces: Range; lines: Range; flows: Range };

/** Numere pe vârf: poziție 3, normală 3, culoare, naștere, rază. */
export const FACE_STRIDE = 9;
/** Numere pe muchie: a 3, b 3, normalele fețelor vecine 6, culoare, nașteri 2, mărime. */
export const LINE_STRIDE = 16;
/** Numere pe segment de curgere: a 3, b 3, distanțe 2, culoare, lățime, ridicare, naștere. */
export const FLOW_STRIDE = 12;

const WALL_CUT = 1100;
const COLORS = {
  floor: 0xfbf9f2,
  slab: 0xd3d4cb,
  wet: 0xe3eaea,
  plant: 0xebebe3,
  corridor: 0xf1efe6,
  wall: 0xf8f6ef,
  wallCut: 0x707a73,
  glass: 0xb9d3da,
  door: 0xd9cdb8,
  column: 0xd2d5ce,
  columnCut: 0x7c847e,
  beam: 0xb9c0b9,
  furniture: 0xdedcd2,
  furnitureDark: 0xc3c2b8,
  supply: 0x5b95c4,
  supplyFit: 0x4580b0,
  return: 0xdf9c4c,
  returnFit: 0xc68335,
  exhaust: 0x8fa58f,
  exhaustFit: 0x778f78,
  heatingFlow: 0xe0532f,
  heatingReturn: 0x3f63b8,
  coldWater: 0x2f9fce,
  hotWater: 0xd43f5c,
  drain: 0x94623f,
  sprinkler: 0xc9322b,
  tray: 0xd3a63f,
  cable: 0x3a4247,
  lamp: 0xfdf3c4,
  steel: 0x8b9592,
  casing: 0xd5dbd8,
  casingDark: 0x8e9b97,
  plate: 0xf7f8f5,
  filter: 0xe9dfb8,
  brass: 0xc9a04f,
  ink: 0x1f3a31,
  current: 0x7a5600,
  axis: 0x6a7a70,
  white: 0xffffff,
} as const;

const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: Point, s: number): Point => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Point, b: Point): Point => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const span = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
const unit = (a: Point): Point => mul(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const X: Point = [1, 0, 0];
const Y: Point = [0, 1, 0];
const Z: Point = [0, 0, 1];
const O: Point = [0, 0, 0];

type Profile = readonly (readonly [number, number])[];
const rectangle = (w: number, h: number): Profile => [
  [w / 2, -h / 2],
  [w / 2, h / 2],
  [-w / 2, h / 2],
  [-w / 2, -h / 2],
];
const circle = (d: number, sides: number, u = 0, v = 0): Profile =>
  Array.from({ length: sides }, (_, i) => {
    const angle = ((i + 0.5) * 2 * Math.PI) / sides;
    return [u + (Math.cos(angle) * d) / 2, v + (Math.sin(angle) * d) / 2] as const;
  });
const uShape = (w: number, h: number, t: number): Profile => [
  [w / 2, -h / 2],
  [w / 2, h / 2],
  [w / 2 - t, h / 2],
  [w / 2 - t, t - h / 2],
  [t - w / 2, t - h / 2],
  [t - w / 2, h / 2],
  [-w / 2, h / 2],
  [-w / 2, -h / 2],
];
const extentOf = (profile: Profile, axis: 0 | 1) => {
  const values = profile.map((p) => p[axis]);
  return Math.max(...values) - Math.min(...values);
};
/** Secțiunea nominală, cu izolația adăugată pe fiecare față. */
const profileOf = (run: Run): Profile => {
  const pad = 2 * (run.insulation ?? 0);
  return "d" in run.size
    ? circle(run.size.d + pad, run.size.d > 90 ? 16 : 8)
    : rectangle(run.size.w + pad, run.size.h + pad);
};
const ringAt = (at: Point, u: Point, v: Point, profile: Profile): Point[] =>
  profile.map(([a, b]) => [
    at[0] + u[0] * a + v[0] * b,
    at[1] + u[1] * a + v[1] * b,
    at[2] + u[2] * a + v[2] * b,
  ]);

/** Direcțiile secțiunii: lățimea pe orizontală, înălțimea pe z; la verticale, lățimea pe x. */
function frameOf(t: Point): [Point, Point] {
  const u = unit(cross(Math.abs(t[2]) > 0.9 ? Y : Z, t));
  return [u, cross(t, u)];
}
const spread =
  (from: number, to: number, source: Point, reach: number) =>
  (p: Point): number =>
    from +
    (to - from) *
      Math.min(
        1,
        (Math.abs(p[0] - source[0]) + Math.abs(p[1] - source[1]) + Math.abs(p[2] - source[2])) /
          reach,
      );
const startOf = (run: Run) => run.points[0] ?? O;
const endOf = (run: Run) => run.points[run.points.length - 1] ?? O;

type Finish = { smooth?: boolean; openEnds?: boolean; rims?: boolean; shell?: number };
type LoftOptions = Finish & { color: number; cap?: number };
type SweepOptions = Finish & {
  color: number;
  fitting?: number;
  /** Cât se scurtează traseul la capete. */
  trim?: readonly [number, number];
  /** Secțiunea tronsonului vecin, pentru reducție. */
  before?: Profile | undefined;
  after?: Profile | undefined;
  /** Pasul îmbinărilor pe tronsoanele drepte și cu cât ies în afară. */
  joint?: { every: number; out: number; length: number };
  slabs?: number;
  bend?: number;
};

export function buildModel() {
  const faces: number[] = [];
  const index: number[] = [];
  const lines: number[] = [];
  const flows: number[] = [];
  const elements: ModelElement[] = [];
  const solids: Solid[] = [];
  const groups = new Map<Group, GroupRange>();
  let birth = (_: Point) => 0;
  let group: Group = "floor";

  function vertex(p: Point, n: Point, color: number, radius = 0) {
    faces.push(p[0] / 1000, p[1] / 1000, p[2] / 1000, n[0], n[1], n[2], color, birth(p), radius);
    return faces.length / FACE_STRIDE - 1;
  }
  function quad(a: Point, b: Point, c: Point, d: Point, n: Point, color: number) {
    const v = vertex(a, n, color);
    vertex(b, n, color);
    vertex(c, n, color);
    vertex(d, n, color);
    index.push(v, v + 1, v + 2, v, v + 2, v + 3);
  }
  function line(a: Point, b: Point, color: number, size = 1000, n1 = O, n2 = O) {
    lines.push(a[0] / 1000, a[1] / 1000, a[2] / 1000, b[0] / 1000, b[1] / 1000, b[2] / 1000);
    lines.push(n1[0], n1[1], n1[2], n2[0], n2[1], n2[2], color, birth(a), birth(b), size / 1000);
  }

  /** Suprafața dintre secțiuni succesive, cu capete și muchii caracteristice. */
  function loft(rings: readonly Point[][], options: LoftOptions) {
    const { color, smooth = false, cap = color, openEnds, rims = true, shell = 0 } = options;
    const first = rings[0];
    const last = rings[rings.length - 1];
    if (!first || !last) return;
    const start = index.length;
    const count = first.length;
    const [p0 = O, p1 = O, p2 = O] = first;
    const radius = smooth ? span(p0, mul(first.reduce(add), 1 / count)) : 0;
    const size = smooth ? radius * 2 : Math.min(span(p0, p1), span(p1, p2));
    const base = faces.length / FACE_STRIDE;
    if (smooth)
      for (const ring of rings) {
        const centre = mul(ring.reduce(add), 1 / count);
        for (const p of ring) vertex(p, unit(sub(p, centre)), color, radius / 1000);
      }
    for (let k = 0; k < rings.length - 1; k++) {
      const facet = (i: number) => {
        const a = rings[k]?.[i % count] ?? O;
        const b = rings[k]?.[(i + 1) % count] ?? O;
        const c = rings[k + 1]?.[(i + 1) % count] ?? O;
        const d = rings[k + 1]?.[i % count] ?? O;
        return { a, b, c, d, n: unit(cross(sub(c, a), sub(d, b))) };
      };
      let before = facet(count - 1).n;
      for (let i = 0; i < count; i++) {
        const { a, b, c, d, n } = facet(i);
        if (smooth) {
          const [p, q] = [base + k * count + i, base + k * count + ((i + 1) % count)];
          index.push(p, q, q + count, p, q + count, p + count);
          line(a, d, color, size, before, n);
        } else {
          quad(a, b, c, d, n, color);
          line(a, d, color, size);
        }
        before = n;
      }
    }
    if (!openEnds)
      for (const ring of [[...first].reverse(), last]) {
        const [a = O, b = O, c = O] = ring;
        const n = unit(cross(sub(b, a), sub(c, a)));
        const v = faces.length / FACE_STRIDE;
        for (const p of ring) vertex(p, n, cap);
        for (let i = 1; i < count - 1; i++) index.push(v, v + i, v + i + 1);
      }
    if (rims)
      for (const ring of [first, last])
        ring.forEach((p, i) => line(p, ring[(i + 1) % count] ?? p, color, size));
    let [x0, x1] = [Infinity, -Infinity];
    for (const ring of rings)
      for (const [x] of ring) [x0, x1] = [Math.min(x0, x / 1000), Math.max(x1, x / 1000)];
    solids.push({
      faces: [start, index.length],
      element: elements.length,
      x: [x0, x1],
      color: cap,
      shell: shell / 1000,
    });
  }

  function box(min: Point, max: Point, color: number, cap = color) {
    const [x, y] = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2];
    const profile = rectangle(max[0] - min[0], max[1] - min[1]);
    const rings = [min[2], max[2]].map((z) => ringAt([x, y, z], X, Y, profile));
    loft(rings, { color, cap });
  }
  /** Cutie centrată în plan, dată prin mijloc și dimensiuni. */
  const block = (x: number, y: number, z: number, w: number, d: number, h: number, color: number) =>
    box([x - w / 2, y - d / 2, z], [x + w / 2, y + d / 2, z + h], color);
  function tube(a: Point, b: Point, d: number, color: number, sides = 12, d2 = d, rims = true) {
    const [u, v] = frameOf(unit(sub(b, a)));
    const rings = [ringAt(a, u, v, circle(d, sides)), ringAt(b, u, v, circle(d2, sides))];
    loft(rings, { color, smooth: true, rims });
  }

  function element(item: Item, build: () => void) {
    const from = { index: index.length, faces: faces.length, lines: lines.length };
    build();
    const min: [number, number, number] = [Infinity, Infinity, Infinity];
    const max: [number, number, number] = [-Infinity, -Infinity, -Infinity];
    for (let i = from.faces; i < faces.length; i += FACE_STRIDE)
      for (const axis of [0, 1, 2] as const) {
        const value = faces[i + axis] ?? 0;
        if (value < min[axis]) min[axis] = value;
        if (value > max[axis]) max[axis] = value;
      }
    elements.push({
      item,
      group,
      faces: [from.index, index.length],
      lines: [from.lines / LINE_STRIDE, lines.length / LINE_STRIDE],
      min,
      max,
    });
  }

  /** Grupurile sunt continue în buffere, deci fiecare se desenează cu un singur apel. */
  function section(name: Group, when: (p: Point) => number, build: () => void) {
    const from = { index: index.length, lines: lines.length, flows: flows.length };
    group = name;
    birth = when;
    build();
    groups.set(name, {
      faces: [from.index, index.length],
      lines: [from.lines / LINE_STRIDE, lines.length / LINE_STRIDE],
      flows: [from.flows / FLOW_STRIDE, flows.length / FLOW_STRIDE],
    });
  }

  /** Duce profilul în lungul traseului, cu coturi reale; întoarce linia mediană rotunjită. */
  function sweep(points: readonly Point[], profile: Profile, options: SweepOptions): Point[] {
    const { color, fitting = color, smooth = false, trim = [0, 0], joint, slabs = 5 } = options;
    const finish: Finish = {
      smooth,
      shell: options.shell ?? 0,
      openEnds: options.openEnds ?? false,
      rims: !smooth || !!joint,
    };
    const path = segments({ points });
    const [width, height] = [extentOf(profile, 0), extentOf(profile, 1)];
    const centreline: Point[] = [];
    let [u, v]: [Point, Point] = [X, Y];
    let used = trim[0];
    path.forEach(([a, b], i) => {
      const t = unit(sub(b, a));
      if (i === 0) [u, v] = frameOf(t);
      const next = path[i + 1];
      const t2 = next ? unit(sub(next[1], next[0])) : t;
      let radius = 0;
      if (next) {
        const inPlane = Math.abs(dot(u, t2)) > 0.5 ? width : height;
        const nextLength = span(...next);
        radius = Math.min(
          options.bend ?? (smooth ? width : inPlane / 2 + 150),
          i === 0 ? span(a, b) - trim[0] : span(a, b) / 2,
          path[i + 2] ? nextLength / 2 : nextLength - trim[1],
        );
      }
      const from = add(a, mul(t, used));
      const to = add(b, mul(t, next ? -radius : -trim[1]));
      const length = dot(sub(to, from), t);
      const piece = (s0: number, s1: number, p: Profile, q = p, paint = color) =>
        loft([ringAt(add(from, mul(t, s0)), u, v, p), ringAt(add(from, mul(t, s1)), u, v, q)], {
          color: paint,
          ...finish,
        });
      if (length > 1) {
        let [head, tail] = [0, length];
        if (i === 0 && options.before) {
          piece(0, 150, options.before);
          piece(150, 450, options.before, profile, fitting);
          head = 450;
        }
        if (!next && options.after) {
          tail = length - 450;
          piece(tail, length - 150, profile, options.after, fitting);
          piece(length - 150, length, options.after);
        }
        if (tail - head > 1) piece(head, tail, profile);
        if (joint) {
          const parts = Math.max(1, Math.round((tail - head) / joint.every));
          const [kx, ky] = [1 + (2 * joint.out) / width, 1 + (2 * joint.out) / height];
          const collar = profile.map(([x, y]) => [x * kx, y * ky] as const);
          const half = joint.length / 2;
          for (let k = 0; k <= parts; k++) {
            const at = head + ((tail - head) * k) / parts;
            const s = clamp(at, half, Math.max(half, length - half));
            piece(s - half, s + half, collar, collar, fitting);
          }
        }
        centreline.push(from, to);
      }
      if (next && radius > 1) {
        const axis = cross(t, t2);
        const centre = add(b, mul(sub(t2, t), radius));
        const turn = (w: Point, angle: number) =>
          add(
            mul(sub(mul(t2, Math.cos(angle)), mul(t, Math.sin(angle))), dot(w, t2)),
            mul(axis, dot(w, axis)),
          );
        const rings = Array.from({ length: slabs + 1 }, (_, k) => {
          const angle = (k * Math.PI) / 2 / slabs;
          const out = sub(mul(t, Math.sin(angle)), mul(t2, Math.cos(angle)));
          const at = add(centre, mul(out, radius));
          if (k > 0 && k < slabs) centreline.push(at);
          return ringAt(at, turn(u, angle), turn(v, angle), profile);
        });
        loft(rings, { color: fitting, ...finish });
        [u, v] = [turn(u, Math.PI / 2), turn(v, Math.PI / 2)];
      }
      used = radius;
    });
    return centreline;
  }

  function flow(path: readonly Point[], color: number, width: number, lift: number) {
    let distance = 0;
    for (const [a, b] of segments({ points: path })) {
      const length = span(a, b) / 1000;
      if (length < 0.001) continue;
      flows.push(a[0] / 1000, a[1] / 1000, a[2] / 1000, b[0] / 1000, b[1] / 1000, b[2] / 1000);
      flows.push(distance, distance + length, color, width / 1000, lift / 1000);
      flows.push(Math.max(birth(a), birth(b)));
      distance += length;
    }
  }

  // Arhitectura crește de la vest la est.
  const rise = (p: Point) => 0.02 + (p[0] / 18000) * 0.06 + Math.max(0, p[2]) * 0.00002;
  section("floor", rise, () => {
    element({ kind: "plain" }, () => box([-150, -150, -250], [18150, 12150, -6], COLORS.slab));
    for (const room of rooms)
      element({ kind: "room", room }, () => {
        const wet = room.id === "2.06" || room.id === "2.07";
        const dry = room.id === "2.05" ? COLORS.plant : COLORS.floor;
        const color = wet ? COLORS.wet : room.id === "2.04" ? COLORS.corridor : dry;
        const [[x0, x1], [y0, y1]] = [room.x, room.y];
        quad([x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0], Z, color);
        if (!wet) return;
        for (let x = x0 + 600; x < x1; x += 600) line([x, y0, 1], [x, y1, 1], color, 60);
        for (let y = y0 + 600; y < y1; y += 600) line([x0, y, 1], [x1, y, 1], color, 60);
      });
  });

  function buildWall({ from, to, thickness, openings }: Wall) {
    const horizontal = from[1] === to[1];
    const length = horizontal ? to[0] - from[0] : to[1] - from[1];
    const half = thickness / 2;
    // Pereții exteriori est–vest închid colțurile; ceilalți se opresc la fața perechii lor.
    const reach = thickness < 200 ? -75 : horizontal ? half : -half;
    const at = (s: number, side: number, z: number): Point =>
      horizontal ? [from[0] + s, from[1] + side, z] : [from[0] + side, from[1] + s, z];
    const part = (a: Point, b: Point, color: number, cap = color) =>
      box(
        [Math.min(a[0], b[0]), Math.min(a[1], b[1]), a[2]],
        [Math.max(a[0], b[0]), Math.max(a[1], b[1]), b[2]],
        color,
        cap,
      );
    let start = -reach;
    for (const { kind, at: middle, width, sill } of [
      ...openings,
      { kind: "end" as const, at: length + reach, width: 0, sill: 0 },
    ]) {
      const [s0, s1] = [middle - width / 2, middle + width / 2];
      part(at(start, -half, 0), at(s0, half, WALL_CUT), COLORS.wall, COLORS.wallCut);
      if (kind === "window") {
        part(at(s0, -half, 0), at(s1, half, sill), COLORS.wall);
        part(at(s0, -25, sill), at(s1, 25, WALL_CUT), COLORS.glass);
      } else if (kind === "door") {
        // Foaia deschisă la 90° și arcul de deschidere pe pardoseală.
        const inward = horizontal && from[1] < 7800 ? -1 : 1;
        const leaf = (s: number, d: number, z: number) => at(s, inward * (half + d), z);
        part(leaf(s0, 0, 0), leaf(s0 + 45, width, WALL_CUT), COLORS.door);
        const arc = (k: number) => {
          const angle = (k * Math.PI) / 20;
          return leaf(s0 + Math.sin(angle) * width, Math.cos(angle) * width, 2);
        };
        for (let k = 0; k < 10; k++) line(arc(k), arc(k + 1), COLORS.steel, 120);
      }
      start = s1;
    }
  }
  section("walls", rise, () => {
    for (const wall of walls) element({ kind: "wall", wall }, () => buildWall(wall));
  });
  const columnBirth = (p: Point) => 0.05 + (p[0] / 18000) * 0.06 + p[2] * 0.000014;
  section("columns", columnBirth, () => {
    for (const column of columns)
      element({ kind: "column", box: column }, () =>
        box(column.min, column.max, COLORS.column, COLORS.columnCut),
      );
  });

  function chair(x: number, y: number, facing: 1 | -1) {
    block(x, y, 400, 460, 460, 60, COLORS.furnitureDark);
    block(x, y - facing * 215, 460, 440, 40, 420, COLORS.furnitureDark);
    block(x, y, 0, 60, 60, 400, COLORS.steel);
  }
  function buildFurniture() {
    for (const [x, y] of [
      [1900, 1750],
      [4100, 1750],
      [7900, 1750],
      [10100, 1750],
      [13900, 10400],
      [16100, 10400],
    ] as const) {
      block(x, y, 710, 1600, 800, 30, COLORS.furniture);
      for (const s of [-1, 1]) block(x + s * 760, y, 0, 40, 720, 710, COLORS.furnitureDark);
      block(x, y - 200, 740, 560, 30, 380, COLORS.cable);
      chair(x, y + 650, -1);
    }
    block(15000, 2700, 710, 3600, 1200, 40, COLORS.furniture);
    for (const x of [13800, 16200]) block(x, 2700, 0, 120, 800, 710, COLORS.furnitureDark);
    for (const x of [13800, 14600, 15400, 16200]) {
      chair(x, 1850, 1);
      chair(x, 3550, -1);
    }
    for (const x of [750, 6800]) block(x, 5090, 0, 1100, 420, 1000, COLORS.furniture);
    // Blatul oficiului și masa înaltă.
    box([9720, 11250, 0], [11050, 11850, 870], COLORS.furniture);
    box([9700, 11230, 870], [11070, 11850, 910], COLORS.furnitureDark);
    tube([10800, 9300, 0], [10800, 9300, 1050], 60, COLORS.steel, 8);
    tube([10800, 9300, 1050], [10800, 9300, 1080], 750, COLORS.furniture, 20);
  }
  function buildFixture({ kind, x }: (typeof fixtures)[number]) {
    if (kind === "wc") {
      const bowl = (z: number, width: number, depth: number) =>
        Array.from({ length: 14 }, (_, i): Point => {
          const angle = (i * 2 * Math.PI) / 14;
          const y = Math.min(0.7, Math.sin(angle)) / 0.7;
          return [
            x + (Math.cos(angle) * width) / 2,
            11600 + ((Math.max(-1, y) - 1) * depth) / 2,
            z,
          ];
        });
      loft([bowl(80, 220, 380), bowl(300, 360, 540), bowl(400, 370, 550)], {
        color: COLORS.white,
        smooth: true,
      });
      loft([bowl(402, 380, 560), bowl(430, 380, 560)], { color: COLORS.plate, smooth: true });
      block(x, 11594, 1000, 250, 12, 95, COLORS.steel);
      return;
    }
    const basin = kind === "basin";
    const [y, z] = basin ? [11370, 720] : [11520, 780];
    if (basin) {
      box([x - 280, y - 230, z], [x + 280, 11600, z + 130], COLORS.white);
      tube([x, y - 20, z + 128], [x, y - 20, z + 133], 340, COLORS.casing, 18);
      tube([x, y, z - 170], [x, y, z], 45, COLORS.steel, 8);
    } else box([x - 250, y - 200, z + 126], [x + 250, y + 200, z + 135], COLORS.casing);
    const tap = basin ? 11560 : 11780;
    sweep(
      [
        [x, tap, z + 130],
        [x, tap, z + 330],
        [x, tap - 180, z + 330],
      ],
      circle(28, 8),
      { color: COLORS.steel, smooth: true },
    );
  }
  const furnish = (p: Point) => 0.14 + (p[0] / 18000) * 0.05;
  section("furniture", furnish, () => {
    element({ kind: "plain" }, buildFurniture);
    for (const fixture of fixtures)
      element({ kind: "fixture", fixture }, () => buildFixture(fixture));
  });

  const boxOf = (id: string) => equipment.find((item) => item.id === id);
  function buildAhu() {
    const casing = boxOf("CTA-01");
    if (!casing) return;
    const [x0, y0, z0] = casing.min;
    const [x1, y1, z1] = casing.max;
    const c = COLORS;
    for (const y of [y0 + 40, y1 - 40]) box([x0, y - 40, z0], [x1, y + 40, z0 + 90], c.casingDark);
    for (const x of [x0 + 150, (x0 + x1) / 2, x1 - 150])
      for (const y of [y0 + 60, y1 - 60]) tube([x, y, 0], [x, y, z0], 70, c.steel, 8);
    // Carcasa fără panourile din față: podea, spate, capac, capete și pereți despărțitori.
    const floor = z0 + 130;
    box([x0, y0, z0 + 90], [x1, y1, floor], c.casing);
    box([x0, y0, floor], [x1, y0 + 45, z1 - 45], c.casing);
    box([x0, y0, z1 - 45], [x1, y1, z1], c.casing);
    for (const x of [x0 + 22, 1230, 1790, x1 - 22])
      box([x - 22, y0 + 45, floor], [x + 22, y1 - 2, z1 - 45], c.casing);
    // Ventilatoarele: sub racordul de introducere și după filtrele de evacuare.
    for (const [x, color] of [
      [800, c.supply],
      [2620, c.return],
    ] as const) {
      const [y, z] = [y0 + 500, floor + 370];
      tube([x - 130, y, z], [x - 60, y, z], 520, c.casingDark, 24);
      tube([x - 60, y, z], [x + 60, y, z], 440, color, 24);
      const blade = (r: number, angle: number): Point => [
        x + 61,
        y + Math.cos(angle) * r,
        z + Math.sin(angle) * r,
      ];
      for (let k = 0; k < 9; k++)
        line(blade(80, k * 0.698), blade(215, k * 0.698 + 0.45), c.ink, 300);
      tube([x + 60, y, z], [x + 220, y, z], 190, c.cable, 14);
      block(x + 130, y, floor, 200, 220, 275, c.steel);
    }
    // Bateria de încălzire, cu lamele.
    box([1080, y0 + 90, floor + 60], [1160, y1 - 60, z1 - 90], c.heatingFlow);
    for (let x = 1090; x < 1160; x += 16)
      line([x, y1 - 59, floor + 60], [x, y1 - 59, z1 - 90], c.ink, 200);
    // Recuperatorul în plăci, așezat pe colț.
    const [cx, cz, r] = [1510, (floor + z1 - 45) / 2, 268];
    const diamond = (y: number): Point[] => [
      [cx + r, y, cz],
      [cx, y, cz - r],
      [cx - r, y, cz],
      [cx, y, cz + r],
    ];
    loft([diamond(y0 + 60), diamond(y1 - 70)], { color: c.plate });
    for (let k = -5; k <= 5; k++) {
      const s = (k * r) / 6;
      line(
        [cx + (s - r) / 2, y1 - 69, cz + (s + r) / 2],
        [cx + (s + r) / 2, y1 - 69, cz + (s - r) / 2],
        k % 2 ? c.supply : c.return,
        300,
      );
    }
    // Filtrele cu saci de pe aspirația aerului viciat.
    for (let z = floor + 60; z < z1 - 160; z += 125) {
      const wedge = (y: number): Point[] => [
        [2240, y, z],
        [2240, y, z + 110],
        [1960, y, z + 62],
        [1960, y, z + 48],
      ];
      loft([wedge(y1 - 90), wedge(y0 + 90)], { color: c.filter });
    }
    box([2240, y0 + 60, floor + 20], [2275, y1 - 40, z1 - 60], c.casingDark);
    for (const x of [900, 2000]) box([x - 340, 9380, z1], [x + 340, 9620, z1 + 50], c.casingDark);
  }
  section("ahu", spread(0.2, 0.24, [500, 9000, 0], 4000), () =>
    element({ kind: "equipment", id: "CTA-01" }, buildAhu),
  );

  function airRun(run: Run, color: number, fitting: number, options: Partial<SweepOptions>) {
    const profile = profileOf(run);
    const smooth = "d" in run.size;
    const path = sweep(run.points, profile, {
      color,
      fitting,
      smooth,
      shell: run.insulation ?? 14,
      joint: smooth
        ? { every: 1500, out: 9, length: 30 }
        : { every: 1200, out: run.insulation ? 10 : 24, length: 36 },
      ...options,
    });
    const width = "d" in run.size ? run.size.d : Math.min(260, run.size.w * 0.5);
    flow(path, COLORS.white, Math.max(110, width * 0.62), extentOf(profile, 0) / 2 + 60);
  }

  const airSource: Point = [900, 9500, 1200];
  section("supply", spread(0.22, 0.38, airSource, 23000), () => {
    const { supply: color, supplyFit: fitting } = COLORS;
    const trunks = supplyRuns.filter(({ size }) => "w" in size);
    for (const run of supplyRuns)
      element({ kind: "run", run }, () => {
        const order = trunks.indexOf(run);
        const previous = trunks[order - 1];
        if (order >= 0) {
          airRun(run, color, fitting, {
            trim: [0, order === trunks.length - 1 ? -150 : 0],
            before: previous && profileOf(previous),
          });
          return;
        }
        const d = "d" in run.size ? run.size.d : 0;
        if (/[ab]$/.test(run.id)) {
          airRun(run, color, fitting, { trim: [d * 0.95, 0] });
          return;
        }
        // Racordul pleacă din fața canalului principal, nu din axa lui.
        const [x, y] = startOf(run);
        const trunk = trunks.find((item) => endOf(item)[0] === x && endOf(item)[1] === y);
        const half = trunk ? extentOf(profileOf(trunk), 0) / 2 : 0;
        airRun(run, color, fitting, { trim: [run.id === "VI-14" ? 110 : half, 60] });
        const [ex, ey, ez] = endOf(run);
        tube([ex - d * 0.8, ey, ez], [ex + d * 0.8, ey, ez], d + 6, fitting, 16);
      });
    for (const terminal of terminals)
      if (terminal.kind === "diffuser")
        element({ kind: "terminal", terminal }, () => {
          const [x, y] = terminal.at;
          const z = levels.ceiling;
          block(x, y, z, 595, 595, 14, COLORS.plate);
          tube([x, y, z + 14], [x, y, z + 60], 470, fitting, 20, 210);
          for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ] as const)
            flow(
              [
                [x + dx * 180, y + dy * 180, z - 40],
                [x + dx * 560, y + dy * 560, z - 260],
              ],
              color,
              110,
              0,
            );
        });
  });

  section("return", spread(0.32, 0.46, [2000, 9500, 1200], 23000), () => {
    const { return: color, returnFit: fitting } = COLORS;
    const trunks = returnRuns.filter(({ size }) => "w" in size);
    for (const run of returnRuns)
      element({ kind: "run", run }, () => {
        const order = trunks.indexOf(run);
        const next = order < 0 ? undefined : trunks[order + 1];
        airRun(run, color, fitting, {
          trim: order < 0 ? [210, 80] : [0, 0],
          after: next && profileOf(next),
        });
        if (order >= 0) return;
        const [x, y] = endOf(run);
        const d = "d" in run.size ? run.size.d : 0;
        tube([x, y, 2880], [x, y, 2900], d + 70, fitting, 16);
      });
    for (const terminal of terminals)
      if (terminal.kind === "grille")
        element({ kind: "terminal", terminal }, () => {
          const [x, y] = terminal.at;
          block(x, y, levels.ceiling, 595, 595, 14, COLORS.plate);
          block(x, y, levels.ceiling + 14, 460, 460, 200, color);
        });
  });

  section("exhaust", spread(0.42, 0.5, [6400, 11350, 3700], 8000), () => {
    for (const run of exhaustRuns)
      element({ kind: "run", run }, () =>
        airRun(run, COLORS.exhaust, COLORS.exhaustFit, {
          trim: [0, run.id === "VG-02" ? 60 : 0],
        }),
      );
    for (const terminal of terminals)
      if (terminal.kind === "valve")
        element({ kind: "terminal", terminal }, () => {
          const [x, y] = terminal.at;
          tube([x, y, 2596], [x, y, 2612], 200, COLORS.plate, 18);
          tube([x, y, 2575], [x, y, 2596], 110, COLORS.plate, 14);
        });
  });

  function buildManifold() {
    const [x, y] = manifold.at;
    const [z0, z1] = manifold.z;
    const half = manifold.width / 2;
    box([x - half, y - 70, z0], [x + half, y - 58, z1], COLORS.plate);
    for (const s of [-1, 1])
      box([x + s * half - 12, y - 70, 0], [x + s * half + 12, y - 40, z1], COLORS.casingDark);
    for (const bar of [
      { z: 770, y, color: COLORS.heatingFlow, shift: -30 },
      { z: 520, y: y - 34, color: COLORS.heatingReturn, shift: 30 },
    ]) {
      tube([x - half + 20, bar.y, bar.z], [x + half - 20, bar.y, bar.z], 42, COLORS.brass);
      tube([x + half - 20, bar.y, bar.z], [x + half + 70, bar.y, bar.z], 54, bar.color);
      for (let i = 0; i < manifold.circuits; i++) {
        const at = x - 405 + i * 90 + bar.shift;
        tube([at, bar.y, bar.z + 20], [at, bar.y, bar.z + 75], 30, COLORS.plate, 8);
        tube([at, y, bar.z - 55], [at, y, bar.z - 18], 28, COLORS.brass, 8);
        tube([at, y, 30], [at, y, bar.z - 50], 16, bar.color, 6, 16, false);
      }
    }
  }
  section("heating", spread(0.5, 0.6, [4700, 7950, 900], 21000), () => {
    element({ kind: "equipment", id: "DC-01" }, buildManifold);
    for (const run of heatingRuns)
      element({ kind: "run", run }, () => {
        const leaving = run.system === "heatingFlow";
        const color = leaving ? COLORS.heatingFlow : COLORS.heatingReturn;
        const path = sweep(run.points, circle(16, 6), { color, smooth: true, slabs: 3, bend: 80 });
        flow(leaving ? path : path.reverse(), color, 70, 30);
      });
    for (const radiator of radiators)
      element({ kind: "radiator", radiator }, () => {
        const [x, y] = radiator.at;
        const [x0, x1] = [x - radiator.length / 2, x + radiator.length / 2];
        const front = y > 11000 ? -51 : 51;
        for (const s of [-38, 38]) box([x0, y + s - 12, 150], [x1, y + s + 12, 750], COLORS.white);
        box([x0, y - 26, 170], [x1, y + 26, 735], COLORS.casing);
        for (let at = x0 + 50; at < x1 - 20; at += 50)
          line([at, y + front, 180], [at, y + front, 720], COLORS.steel, 60);
        tube([x1, y, 690], [x1 + 70, y, 690], 38, COLORS.brass, 8);
      });
  });

  section("plumbing", spread(0.6, 0.68, [6250, 11700, 1700], 6500), () => {
    for (const run of plumbingRuns)
      element({ kind: "run", run }, () => {
        const d = "d" in run.size ? run.size.d : 0;
        const drain = run.system === "drain";
        const color = drain
          ? COLORS.drain
          : run.system === "hotWater"
            ? COLORS.hotWater
            : COLORS.coldWater;
        const path = sweep(run.points, circle(d, d > 40 ? 14 : 8), {
          color,
          smooth: true,
          ...(drain ? { joint: { every: 1000, out: 8, length: 60 } } : {}),
        });
        flow(run.id === "C1" ? path.reverse() : path, color, Math.max(70, d * 0.8), d / 2 + 20);
        // Legăturile obiectelor sanitare, în peretele fals.
        const branch = (x: number, y: number, from: number, to: number, size: number) =>
          sweep(
            [
              [x, y, from],
              [x, y, to],
              [x, 11600, to],
            ],
            circle(size, size > 30 ? 12 : 6),
            { color, smooth: true, bend: size },
          );
        for (const { kind, x } of fixtures) {
          const wc = kind === "wc";
          if (run.id === (wc ? "CM-01" : "CM-02"))
            branch(x, 11720, 215, wc ? 330 : 500, wc ? 90 : 40);
          if (run.id === "AR-01") branch(x - 40, 11780, 600, wc ? 900 : 560, 18);
          if (run.id === "AC-01" && !wc) branch(x + 40, 11780, 700, 560, 18);
        }
      });
  });

  section("fire", spread(0.68, 0.8, [5000, 11500, 0], 24000), () => {
    const color = COLORS.sprinkler;
    for (const run of sprinklerRuns)
      element({ kind: "run", run }, () => {
        const d = "d" in run.size ? run.size.d : 0;
        sweep(run.points, circle(d, 8), { color, smooth: true, slabs: 3, bend: d * 1.3 });
        if (run !== sprinklerRuns[0]) {
          const [first = O, second = O] = run.points;
          const t = unit(sub(second, first));
          tube(add(first, mul(t, -d * 0.7)), add(first, mul(t, d * 1.4)), d * 1.6, color, 8);
          return;
        }
        // Cuplajele conductei principale și ansamblul de control de pe coloană.
        for (let x = 6900; x < 16400; x += 3000)
          tube([x - 35, 7450, 2870], [x + 35, 7450, 2870], 88, color, 10);
        const [x, y] = startOf(run);
        for (const z of [560, 700, 1120, 1260]) tube([x, y, z], [x, y, z + 24], 150, color, 14);
        tube([x, y, 584], [x, y, 700], 95, COLORS.steel);
        tube([x, y, 724], [x, y, 1120], 128, color, 14);
        tube([x, y, 910], [x - 210, y, 910], 44, COLORS.steel, 8);
        tube([x - 205, y, 910], [x - 225, y, 910], 230, color, 18);
        tube([x, y - 60, 1010], [x, y - 130, 1010], 16, COLORS.brass, 8);
        tube([x, y - 130, 1010], [x, y - 165, 1010], 100, COLORS.plate, 14);
      });
    for (const terminal of terminals)
      if (terminal.kind === "sprinklerHead")
        element({ kind: "terminal", terminal }, () => {
          const [x, y] = terminal.at;
          tube([x, y, 2596], [x, y, 2606], 76, COLORS.plate, 10);
          tube([x, y, 2560], [x, y, 2596], 18, COLORS.brass, 6);
          tube([x, y, 2552], [x, y, 2560], 44, COLORS.brass, 10);
        });
  });

  function buildBoard() {
    const board = boxOf("TE-01");
    if (!board) return;
    const { min, max } = board;
    box(min, max, COLORS.casing);
    box([min[0] + 20, min[1] + 20, 0], [max[0], max[1] - 20, min[2]], COLORS.casingDark);
    // Ușa cu întrerupător general și fereastra aparatelor, spre cameră.
    const x = min[0] - 14;
    box([x, min[1] + 25, 240], [min[0], max[1] - 25, 1960], COLORS.plate);
    box([x - 18, min[1] + 60, 1050], [x, min[1] + 85, 1210], COLORS.cable);
    box([x - 4, min[1] + 130, 1500], [x, max[1] - 90, 1750], COLORS.casing);
    for (let k = 0; k < 8; k++)
      box(
        [x - 14, min[1] + 150 + k * 44, 1560],
        [x - 4, min[1] + 182 + k * 44, 1690],
        k ? COLORS.cable : COLORS.sprinkler,
      );
  }
  function buildTray(run: Run) {
    if (!("w" in run.size)) return;
    const { w, h } = run.size;
    const { tray: color, cable } = COLORS;
    const shape = { color, openEnds: true, shell: -1, bend: 200, slabs: 4 };
    const path = sweep(run.points, uShape(w, h, 7), shape);
    // Perforațiile sunt fețe lipite de fund, fără volum.
    for (const [a, b] of segments(run)) {
      const t = unit(sub(b, a));
      const [u, v] = frameOf(t);
      for (let s = 260; s < span(a, b) - 220; s += 300)
        for (const k of [-10, 30, 70]) {
          const at = (ds: number, du: number) =>
            add(add(a, mul(t, s + ds)), add(mul(u, k + du), mul(v, 9 - h / 2)));
          quad(at(-45, 7), at(45, 7), at(45, -7), at(-45, -7), v, cable);
        }
    }
    for (const [offset, d] of [
      [-74, 26],
      [-46, 20],
    ] as const)
      sweep(run.points, circle(d, 6, offset, d / 2 + 8 - h / 2), {
        ...shape,
        color: cable,
        smooth: true,
        shell: 0,
        openEnds: false,
      });
    flow(path, COLORS.current, 100, 70);
  }
  section("electric", spread(0.8, 0.9, [5750, 8400, 200], 16000), () => {
    element({ kind: "equipment", id: "TE-01" }, buildBoard);
    for (const run of trayRuns) element({ kind: "run", run }, () => buildTray(run));
    for (const terminal of terminals)
      if (terminal.kind === "luminaire")
        element({ kind: "terminal", terminal }, () =>
          block(...terminal.at, levels.ceiling, 595, 595, 38, COLORS.lamp),
        );
  });

  /** Suporturi tip trapez, cu tijele mutate până nu ating alt traseu sau o grindă. */
  function buildHangers() {
    const obstacles = allRuns.map((run) => ({ run, boxes: runBoxes(run) }));
    const free = (own: Run, x: number, y: number, bottom: number) =>
      obstacles
        .flatMap(({ run, boxes }) => (run === own ? [] : boxes))
        .concat(beams)
        .every(
          ({ min, max }) =>
            x + 25 < min[0] ||
            x - 25 > max[0] ||
            y + 25 < min[1] ||
            y - 25 > max[1] ||
            max[2] < bottom,
        );
    const rod = (x: number, y: number, z: number) =>
      tube([x, y, z], [x, y, levels.slabSoffit], 12, COLORS.steel, 6);
    for (const run of [...supplyRuns, ...returnRuns, ...trayRuns]) {
      if (!("w" in run.size)) continue;
      const profile = profileOf(run);
      const reach = extentOf(profile, 0) / 2 + 45;
      const under = extentOf(profile, 1) / 2;
      for (const [a, b] of segments(run)) {
        const t = unit(sub(b, a));
        const length = span(a, b);
        if (Math.abs(t[2]) > 0.5 || length < 1100) continue;
        const side = mul(cross(Z, t), reach);
        for (let s = 700; s < length - 300; s += 2300)
          for (let at = s; at < Math.min(s + 900, length - 200); at += 100) {
            const middle = add(a, mul(t, at));
            const [p, q] = [add(middle, side), sub(middle, side)];
            const base = middle[2] - under - hangerAllowance;
            if (!free(run, p[0], p[1], base) || !free(run, q[0], q[1], base)) continue;
            element({ kind: "hanger", run }, () => {
              const drop: Point = [0, 0, -under - hangerAllowance / 2];
              sweep([add(p, drop), add(q, drop)], rectangle(40, hangerAllowance - 2), {
                color: COLORS.steel,
              });
              rod(p[0], p[1], base - 25);
              rod(q[0], q[1], base - 25);
            });
            break;
          }
      }
    }
    const main = sprinklerRuns[0];
    if (main)
      for (const x of [5600, 8300, 11400, 13900, 16100])
        element({ kind: "hanger", run: main }, () => {
          tube([x - 12, 7450, 2870], [x + 12, 7450, 2870], 82, COLORS.steel, 10);
          rod(x, 7450, 2905);
        });
  }
  section("hangers", (p) => 0.9 + (p[0] / 18000) * 0.07, buildHangers);

  section("doors", spread(0.23, 0.25, [500, 10000, 0], 4000), () =>
    element({ kind: "equipment", id: "CTA-01" }, () => {
      for (const [x0, x1] of [
        [500, 1230],
        [1230, 1790],
        [1790, 2900],
      ] as const) {
        box([x0 + 12, 9998, 345], [x1 - 12, 10026, 1145], COLORS.plate);
        for (const z of [470, 990]) block(x0 + 40, 10034, z, 26, 18, 90, COLORS.casingDark);
        block(x1 - 70, 10045, 690, 28, 40, 150, COLORS.cable);
        tube([x0 + 330, 10024, 880], [x0 + 330, 10034, 880], 190, COLORS.casingDark, 18);
        tube([x0 + 330, 10030, 880], [x0 + 330, 10037, 880], 150, COLORS.glass, 18);
      }
    }),
  );
  section("prewall", furnish, () => {
    element({ kind: "plain" }, () => box([6600, 11602, 0], [9525, 11848, 1200], COLORS.wall));
  });
  section(
    "beams",
    (p) => 0.13 + (p[0] / 18000) * 0.05,
    () => {
      for (const beam of beams)
        element({ kind: "beam", box: beam }, () => box(beam.min, beam.max, COLORS.beam));
    },
  );

  // Capetele de axe; se arată doar cele de pe laturile dinspre privitor.
  const stub = (x: number, y: number, dx: number, dy: number) => {
    for (const [s, e] of [
      [0.1, 0.4],
      [0.47, 0.53],
      [0.6, 0.9],
    ] as const)
      line([x + dx * s, y + dy * s, 0], [x + dx * e, y + dy * e, 0], COLORS.axis);
  };
  const always = () => 0;
  section("axisN", always, () => axes.x.forEach(({ at }) => stub(at, 12150, 0, 900)));
  section("axisS", always, () => axes.x.forEach(({ at }) => stub(at, -150, 0, -900)));
  section("axisE", always, () => axes.y.forEach(({ at }) => stub(18150, at, 900, 0)));
  section("axisW", always, () => axes.y.forEach(({ at }) => stub(-150, at, -900, 0)));

  // Conturul construcției în planul de secțiune, mutat odată cu planul: placa, tavanul și
  // pereții deasupra golurilor.
  section("frame", always, () =>
    element({ kind: "plain" }, () => {
      const plate = (y0: number, y1: number, z0: number, z1: number, color: number) =>
        box([-4, y0, z0], [0, y1, z1], color);
      const { ceiling, ceilingBuildUp, slabSoffit, slabTop } = levels;
      plate(-150, 12150, slabSoffit, slabTop, COLORS.columnCut);
      const crossed = walls
        .filter(({ from, to }) => from[1] === to[1])
        .map(({ from, thickness }) => [from[1] - thickness / 2, from[1] + thickness / 2] as const)
        .sort((a, b) => a[0] - b[0]);
      crossed.forEach(([y0, y1], i) => {
        plate(y0, y1, 2400, slabSoffit, COLORS.columnCut);
        const next = crossed[i + 1];
        if (next) plate(y1, next[0], ceiling, ceiling + ceilingBuildUp, COLORS.plate);
      });
    }),
  );

  return {
    faces: new Float32Array(faces),
    index: new Uint32Array(index),
    lines: new Float32Array(lines),
    flows: new Float32Array(flows),
    elements,
    solids,
    groups,
  };
}
export type Model = ReturnType<typeof buildModel>;
