/**
 * Motorul de desen al planșelor demonstrative: 1 unitate SVG = 1 mm pe hârtie.
 * Geometria clădirii vine numai din src/lib/demo-building.ts.
 */
import {
  axes,
  beams,
  columns,
  rooms,
  runBoxes,
  segments,
  walls,
} from "../src/lib/demo-building.ts";

export const INK = "#0f1c2e";
export const ACCENT = "#1450c0";
const CAP = 0.698; // înălțimea majusculelor la IBM Plex Sans, raportată la corpul de literă

export const COLOR = {
  supply: "#1450c0",
  return: "#b4540a",
  exhaust: "#7b3fa0",
  heatingFlow: "#c8202c",
  heatingReturn: "#1f63c8",
  coldWater: "#0b74b8",
  hotWater: "#c8202c",
  drain: "#7a4a1e",
  sprinkler: "#c01f2e",
  tray: "#4f5d6e",
  wire: "#0c7a5a",
};
export const TINT = { supply: "#e2ebfa", return: "#fbe8da", exhaust: "#efe4f6", tray: "#e9ecf0" };

const LIGHT = {
  wall: "#6a7686",
  wallFill: "#d6dbe2",
  column: "#8b96a5",
  door: "#8a95a3",
  window: "#8a95a3",
  furniture: "#c6ccd5",
  beam: "#b3bbc6",
  axis: "#8a95a3",
  dim: "#3d4a5c",
  room: "#3d4a5c",
};

/** Lățimile caracterelor, măsurate în browser la pornire: { 400: {a: 0.55}, 600: {...} }. */
let advances = {};
let clipCount = 0;
export const setAdvances = (value) => (advances = value);
export const textWidth = (str, h, bold) =>
  ([...String(str)].reduce((sum, ch) => sum + (advances[bold ? 600 : 400]?.[ch] ?? 0.6), 0) * h) /
  CAP;

const n = (v) => +v.toFixed(3);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Fereastră de desen: coordonate model (u la dreapta, v în sus) → mm pe planșă. */
export function view(x, y, scale, { ou = 0, ov = 0, flip = false } = {}) {
  const v = (u, w) => [x + ((flip ? -1 : 1) * (u - ou)) / scale, y - (w - ov) / scale];
  v.k = 1 / scale;
  v.flip = flip;
  return v;
}

export class Sheet {
  constructor({ lang, theme = LIGHT }) {
    this.lang = lang;
    this.theme = theme;
    this.out = [];
    this.labels = [];
    this.obstacles = [];
    this.problems = [];
  }
  L(ro, en) {
    return this.lang === "ro" ? ro : en;
  }
  num(v, dec = 0) {
    const s = v.toFixed(dec);
    return this.lang === "ro" ? s.replace(".", ",") : s;
  }
  /** Cotă de nivel în metri: +2,720. */
  lev(z) {
    return (z < 0 ? "−" : z === 0 ? "±" : "+") + this.num(Math.abs(z) / 1000, 3);
  }
  add(s) {
    this.out.push(s);
    return this;
  }
  style({ w = 0.18, c = INK, fill = "none", dash, cap, op } = {}) {
    return (
      `fill="${fill}"` +
      (w ? ` stroke="${c}" stroke-width="${w}"` : "") +
      (dash ? ` stroke-dasharray="${dash}"` : "") +
      (cap ? ` stroke-linecap="${cap}" stroke-linejoin="round"` : "") +
      (op ? ` opacity="${op}"` : "")
    );
  }
  path(d, o) {
    return this.add(`<path d="${d}" ${this.style(o)}/>`);
  }
  line(x1, y1, x2, y2, o) {
    return this.path(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, o);
  }
  poly(pts, o = {}) {
    return this.path(
      "M" + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join("L") + (o.closed ? "Z" : ""),
      o,
    );
  }
  rect(x, y, w, h, o) {
    return this.add(
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${this.style(o)}/>`,
    );
  }
  circle(x, y, r, o) {
    return this.add(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${this.style(o)}/>`);
  }
  /** Dreptunghi dat în coordonate model. */
  box(v, u0, w0, u1, w1, o) {
    const [a, b] = v(u0, w0);
    const [c, d] = v(u1, w1);
    return this.rect(Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b), o);
  }
  hatch(x, y, w, h, step = 1.6, o = {}) {
    let d = "";
    for (let c = -h + step / 2; c < w; c += step) {
      const a = Math.max(0, c);
      const b = Math.min(w, c + h);
      if (b > a) d += `M${n(x + a)} ${n(y + h - (a - c))}L${n(x + b)} ${n(y + h - (b - c))}`;
    }
    return this.path(d, { w: 0.1, c: "#7d8896", ...o });
  }
  /** Beton sau zidărie secționată. */
  solid(v, u0, w0, u1, w1, { fill = "#d3d8df", w = 0.5, step = 1.6, c = "#2b3748" } = {}) {
    const [a, b] = v(u0, w0);
    const [p, q] = v(u1, w1);
    const r = [Math.min(a, p), Math.min(b, q), Math.abs(p - a), Math.abs(q - b)];
    this.rect(...r, { w: 0, fill });
    if (step) this.hatch(...r, step);
    if (w) this.rect(...r, { w, c });
    return this;
  }
  bbox(x, y, w, h, a, rot) {
    const along = a === "middle" ? [-w / 2, w / 2] : a === "end" ? [-w, 0] : [0, w];
    return rot
      ? { x0: x - h, x1: x, y0: y - along[1], y1: y - along[0] }
      : { x0: x + along[0], x1: x + along[1], y0: y - h, y1: y };
  }
  text(x, y, str, { h = 1.8, a = "start", rot = 0, c = INK, b = false, mask, free, ls } = {}) {
    const w = textWidth(str, h, b);
    const box = this.bbox(x, y, w, h, a, rot);
    if (mask)
      this.rect(box.x0 - 0.4, box.y0 - 0.4, box.x1 - box.x0 + 0.8, box.y1 - box.y0 + 0.9, {
        w: 0,
        fill: mask === true ? "#fff" : mask,
      });
    if (!free) this.labels.push({ ...box, str });
    return this.add(
      `<text x="${n(x)}" y="${n(y)}" font-size="${n(h / CAP)}" fill="${c}"` +
        (a === "start" ? "" : ` text-anchor="${a}"`) +
        (b ? ` font-weight="600"` : "") +
        (ls ? ` letter-spacing="${ls}"` : "") +
        (rot ? ` transform="rotate(-90 ${n(x)} ${n(y)})"` : "") +
        `>${esc(str)}</text>`,
    );
  }
  /** Rânduri centrate pe verticală în jurul lui y (sau x, la text rotit). */
  lines(x, y, rows, { h = 1.8, gap = 1.3, rot = 0, bold0 = true, ...o } = {}) {
    const total = rows.length * h + (rows.length - 1) * gap;
    rows.forEach((row, i) => {
      const off = -total / 2 + h + i * (h + gap);
      this.text(rot ? x + off : x, rot ? y : y + off, row, {
        h,
        rot,
        b: bold0 && i === 0,
        ...o,
      });
    });
    return this;
  }
  block(x0, y0, x1, y1, weight = 1) {
    this.obstacles.push({
      x0: Math.min(x0, x1),
      y0: Math.min(y0, y1),
      x1: Math.max(x0, x1),
      y1: Math.max(y0, y1),
      weight,
    });
    return this;
  }
  blockModel(v, u0, w0, u1, w1, weight, pad = 0) {
    const [a, b] = v(u0, w0);
    const [c, d] = v(u1, w1);
    return this.block(
      Math.min(a, c) - pad,
      Math.min(b, d) - pad,
      Math.max(a, c) + pad,
      Math.max(b, d) + pad,
      weight,
    );
  }
  cost(b) {
    const hit = (o, pad = 0) =>
      Math.max(0, Math.min(b.x1, o.x1) - Math.max(b.x0, o.x0) + pad) *
      Math.max(0, Math.min(b.y1, o.y1) - Math.max(b.y0, o.y0) + pad);
    let sum = 0;
    for (const o of this.obstacles) sum += hit(o) * o.weight;
    for (const o of this.labels) if (hit(o, 1)) sum += 400 + hit(o, 1) * 50;
    return sum;
  }
  /**
   * Etichetă cu linie de indicație, așezată automat în poziția cu cele mai puține suprapuneri.
   * ponytail: căutare brută pe 24 de direcții; destul pentru ~100 de etichete pe planșă.
   */
  tag(ax, ay, rows, opts = {}) {
    const { h = 1.8, gap = 1.2, c = INK, radii = [3, 5, 7, 9, 12, 15, 19, 24], within } = opts;
    const { leader = true, prefer, bold0 = true, dot = true } = opts;
    const w = Math.max(...rows.map((r, i) => textWidth(r, h, bold0 && i === 0)));
    const t = rows.length * h + (rows.length - 1) * gap;
    let best;
    for (const r of radii)
      for (let k = 0; k < 24; k++) {
        const ang = (k * Math.PI) / 12;
        const dx = Math.cos(ang);
        const dy = -Math.sin(ang);
        const side = dx >= 0 ? 1 : -1;
        const ex = ax + dx * r;
        const ey = ay + dy * r;
        const b = {
          x0: side > 0 ? ex + 0.8 : ex - 0.8 - w,
          x1: side > 0 ? ex + 0.8 + w : ex - 0.8,
          y0: ey - t / 2,
          y1: ey + t / 2,
        };
        let cost = this.cost({ x0: b.x0 - 0.5, x1: b.x1 + 0.5, y0: b.y0 - 0.5, y1: b.y1 + 0.5 });
        cost += r * 0.5;
        if (prefer !== undefined) {
          const diff = Math.abs(((ang * 180) / Math.PI - prefer + 540) % 360) - 180;
          cost += Math.abs(diff) * 0.03;
        }
        for (let s = 0.15; s <= 1; s += 0.1) {
          const p = [ax + (ex - ax) * s, ay + (ey - ay) * s];
          for (const o of this.labels)
            if (p[0] > o.x0 - 0.3 && p[0] < o.x1 + 0.3 && p[1] > o.y0 - 0.3 && p[1] < o.y1 + 0.3)
              cost += 60;
        }
        if (
          within &&
          (b.x0 < within[0] || b.y0 < within[1] || b.x1 > within[2] || b.y1 > within[3])
        )
          cost += 5000;
        if (!best || cost < best.cost) best = { cost, b, side, ex, ey };
      }
    const { b, side, ex, ey } = best;
    if (best.cost > 400) this.problems.push(`etichetă înghesuită: ${rows[0]} (${best.cost | 0})`);
    this.rect(b.x0 - 0.5, b.y0 - 0.5, w + 1, t + 1.1, { w: 0, fill: "#fff" });
    if (leader) {
      this.line(ax, ay, ex, ey, { w: 0.18, c });
      this.line(ex, ey, ex + side * 0.5, ey, { w: 0.18, c });
      if (dot) this.circle(ax, ay, 0.35, { w: 0, fill: c });
      this.block(ax, ay, ex, ey, 0.4);
    }
    rows.forEach((row, i) =>
      this.text(b.x0, b.y0 + h + i * (h + gap), row, { h, c, b: bold0 && i === 0 }),
    );
    return this;
  }
  /** Lanț de cote orizontal: xs în mm pe planșă, valorile în mm reali. */
  dimX(xs, y, values, { from, c = this.theme.dim, h = 1.8, below = false } = {}) {
    this.line(xs[0] - 1.2, y, xs.at(-1) + 1.2, y, { w: 0.18, c });
    xs.forEach((x) => {
      if (from !== undefined) this.line(x, from, x, y + (from < y ? 1.2 : -1.2), { w: 0.13, c });
      this.line(x - 0.8, y + 0.8, x + 0.8, y - 0.8, { w: 0.35, c });
    });
    let flip = false;
    values.forEach((value, i) => {
      const gap = Math.abs(xs[i + 1] - xs[i]);
      const mid = (xs[i] + xs[i + 1]) / 2;
      const tight = textWidth(value, h) > gap - 1;
      flip = tight ? !flip : false;
      const up = below ? y + h + 0.8 : y - 0.8;
      this.text(mid, tight && flip ? (below ? up + h + 0.7 : up - h - 0.7) : up, value, {
        a: "middle",
        h,
        c,
      });
    });
    return this;
  }
  dimY(ys, x, values, { from, c = this.theme.dim, h = 1.8, right = false } = {}) {
    this.line(x, ys[0] + (ys[0] > ys.at(-1) ? 1.2 : -1.2), x, ys.at(-1), { w: 0.18, c });
    ys.forEach((y) => {
      if (from !== undefined) this.line(from, y, x + (from < x ? 1.2 : -1.2), y, { w: 0.13, c });
      this.line(x - 0.8, y + 0.8, x + 0.8, y - 0.8, { w: 0.35, c });
    });
    values.forEach((value, i) => {
      const gap = Math.abs(ys[i + 1] - ys[i]);
      const mid = (ys[i] + ys[i + 1]) / 2;
      // Cotele care nu încap între liniuțe se scriu orizontal, lângă linie.
      if (textWidth(value, h) > gap - 0.8)
        this.text(x + (right ? 1.3 : -1.3), mid + h / 2, value, {
          h,
          c,
          a: right ? "start" : "end",
        });
      else this.text(right ? x + h + 0.8 : x - 0.8, mid, value, { a: "middle", rot: 1, h, c });
    });
    return this;
  }
  level(x, y, z, { dir = 1, c = this.theme.dim, len = 13, label } = {}) {
    this.poly(
      [
        [x, y],
        [x - 1.2, y - 1.7],
        [x + 1.2, y - 1.7],
      ],
      { closed: true, w: 0.18, c, fill: c },
    );
    this.line(x, y - 1.7, x + dir * len, y - 1.7, { w: 0.18, c });
    this.line(x - 2, y, x + 2, y, { w: 0.18, c });
    this.text(x + dir * 1.8, y - 2.4, label ?? this.lev(z), { c, a: dir > 0 ? "start" : "end" });
    return this;
  }
  viewTitle(x, y, no, title, scale) {
    this.circle(x + 3.4, y, 3.4, { w: 0.35 });
    this.text(x + 3.4, y + 1.25, no, { h: 2.5, a: "middle", b: true });
    this.text(x + 9, y - 0.6, title, { h: 2.5, b: true });
    const w = textWidth(title, 2.5, true);
    this.line(x + 6.8, y + 0.9, x + 10 + Math.max(w, 26), y + 0.9, { w: 0.35 });
    this.text(x + 9, y + 4, scale);
    return this;
  }
  heading(x, y, w, title) {
    this.text(x, y + 2.5, title, { h: 2.5, b: true });
    this.line(x, y + 4, x + w, y + 4, { w: 0.35 });
    return y + 4;
  }
  table(x, y, { title, cols, rows, rh = 4.3, total = false, head = 1 }) {
    const w = cols.reduce((sum, col) => sum + col.w, 0);
    let top = title ? this.heading(x, y, w, title) : y;
    const cell = (str, i, cx, ty, b) => {
      const { w: cw, a = "start" } = cols[i];
      const tw = textWidth(str, 1.8, b);
      if (tw > cw - 1.2) this.problems.push(`celulă prea îngustă: ${str} (${tw.toFixed(1)}/${cw})`);
      const tx = a === "end" ? cx + cw - 1 : a === "middle" ? cx + cw / 2 : cx + 1;
      this.text(tx, ty, str, { a, b, h: 1.8 });
    };
    const hh = head * 3 + 1.8;
    this.rect(x, top, w, hh, { w: 0, fill: "#eef1f5" });
    let cx = x;
    cols.forEach((col, i) => {
      const parts = String(col.t).split("|");
      parts.forEach((part, k) =>
        cell(part, i, cx, top + hh / 2 + 0.9 + (k - (parts.length - 1) / 2) * 2.9, true),
      );
      cx += col.w;
    });
    top += hh;
    this.line(x, top, x + w, top, { w: 0.25 });
    rows.forEach((row, r) => {
      const last = total && r === rows.length - 1;
      cx = x;
      if (last) this.line(x, top, x + w, top, { w: 0.25 });
      row.forEach((str, i) => {
        if (str !== "") cell(str, i, cx, top + rh / 2 + 0.9, last);
        cx += cols[i].w;
      });
      top += rh;
      if (!last && r < rows.length - 1) this.line(x, top, x + w, top, { w: 0.1, c: "#b9c1cc" });
    });
    this.line(x, top, x + w, top, { w: 0.35 });
    return top;
  }
  wrap(str, w, h, bold) {
    const rows = [];
    let row = "";
    for (const word of str.split(" ")) {
      const next = row ? `${row} ${word}` : word;
      if (row && textWidth(next, h, bold) > w) {
        rows.push(row);
        row = word;
      } else row = next;
    }
    return [...rows, row];
  }
  notes(x, y, w, items, title = this.L("Note", "Notes")) {
    let top = this.heading(x, y, w, title) + 4;
    items.forEach((item, i) => {
      this.text(x, top, `${i + 1}.`);
      for (const row of this.wrap(item, w - 5, 1.8)) {
        this.text(x + 5, top, row);
        top += 3.2;
      }
      top += 0.7;
    });
    return top - 3;
  }
  /** Legendă pe coloane; fiecare simbol se desenează într-o casetă de 14 × 5 mm. */
  legend(x, y, w, items, cols = 2) {
    const top = this.heading(x, y, w, this.L("Legendă", "Legend")) + 1.6;
    const per = Math.ceil(items.length / cols);
    items.forEach(({ draw, label }, i) => {
      const lx = x + Math.floor(i / per) * (w / cols);
      const ly = top + (i % per) * 6.2 + 2.8;
      draw(lx + 7, ly);
      const rows = this.wrap(label, w / cols - 18.5, 1.8);
      if (rows.length > 2) this.problems.push(`legendă lungă: ${label}`);
      this.lines(lx + 17, ly, rows, { bold0: false, gap: 0.9 });
    });
    return top + per * 6.2;
  }
  /** Desenează conținutul decupat la un dreptunghi de pe planșă. */
  clip(x, y, w, h, draw) {
    const id = `c${++clipCount}`;
    this.add(
      `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">`,
    );
    const keep = [...this.obstacles];
    draw();
    this.obstacles = keep;
    return this.add("</g>");
  }
  overlaps() {
    const found = [];
    this.labels.forEach((a, i) =>
      this.labels.slice(i + 1).forEach((b) => {
        if (a.x0 < b.x1 - 0.1 && b.x0 < a.x1 - 0.1 && a.y0 < b.y1 - 0.1 && b.y0 < a.y1 - 0.1)
          found.push(`text peste text: «${a.str}» / «${b.str}»`);
      }),
    );
    return [...this.problems, ...found];
  }
  svg(width = 594, height = 420, background = "#fff") {
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" ` +
      `font-family="'IBM Plex Sans'"><rect width="${width}" height="${height}" ` +
      `fill="${background}"/>${this.out.join("")}</svg>`
    );
  }
}

/* ---------- trasee cu lățime reală ---------- */

const unit = ([ax, ay], [bx, by]) => {
  const len = Math.hypot(bx - ax, by - ay) || 1;
  return [(bx - ax) / len, (by - ay) / len];
};

/** Paralela la stânga traseului, la distanța s, cu coturi de rază R pe axă. */
function offset(v, pts, s, R, first) {
  let d = "";
  const put = (cmd, u, w) => {
    const [x, y] = v(u, w);
    d += `${cmd}${n(x)} ${n(y)}`;
  };
  const d0 = unit(pts[0], pts[1]);
  put(first ? "M" : "L", pts[0][0] - d0[1] * s, pts[0][1] + d0[0] * s);
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i];
    const a = unit(pts[i - 1], p);
    const b = unit(p, pts[i + 1]);
    const turn = a[0] * b[1] - a[1] * b[0];
    const r = Math.max(R - s * Math.sign(turn), 0) * v.k;
    put("L", p[0] - a[0] * R - a[1] * s, p[1] - a[1] * R + a[0] * s);
    put(
      `A${n(r)} ${n(r)} 0 0 ${turn > 0 === v.flip ? 1 : 0} `,
      p[0] + b[0] * R - b[1] * s,
      p[1] + b[1] * R + b[0] * s,
    );
  }
  const e = unit(pts.at(-2), pts.at(-1));
  put("L", pts.at(-1)[0] - e[1] * s, pts.at(-1)[1] + e[0] * s);
  return d;
}

/** Canal sau conductă la scară: umplere, contururi, capete, ax și izolație opționale. */
export function band(S, v, pts, width, o = {}) {
  const { R = width, c, fill = "#fff", w = 0.4, caps = [true, true], axis, insulation, gap } = o;
  const back = [...pts].reverse();
  const half = width / 2;
  if (gap)
    S.path(offset(v, pts, half + gap, R, true) + offset(v, back, half + gap, R) + "Z", {
      w: 0,
      fill: "#fff",
    });
  S.path(offset(v, pts, half, R, true) + offset(v, back, half, R) + "Z", { w: 0, fill });
  S.path(offset(v, pts, half, R, true) + offset(v, back, half, R, true), { w, c });
  [pts, back].forEach((line, i) => {
    if (!caps[1 - i]) return;
    const [end, prev] = [line.at(-1), line.at(-2)];
    const e = unit(prev, end);
    S.line(
      ...v(end[0] - e[1] * half, end[1] + e[0] * half),
      ...v(end[0] + e[1] * half, end[1] - e[0] * half),
      { w, c },
    );
  });
  if (insulation)
    S.path(
      offset(v, pts, half + insulation, R, true) + offset(v, back, half + insulation, R, true),
      { w: 0.13, c, dash: "1.1 .5" },
    );
  if (axis) S.path(offset(v, pts, 0, R, true), { w: 0.13, c, dash: "3 .7 .5 .7" });
  pts.slice(1).forEach((b, i) => {
    const a = pts[i];
    S.blockModel(
      v,
      Math.min(a[0], b[0]),
      Math.min(a[1], b[1]),
      Math.max(a[0], b[0]),
      Math.max(a[1], b[1]),
      3,
      half * v.k + 1,
    );
  });
}

/** Conductă pe o singură linie, cu colțuri rotunjite. */
export function pipe(S, v, pts, o = {}) {
  const { R = 60, weight = 2 } = o;
  S.path(offset(v, pts, 0, R, true), { w: 0.5, cap: o.dash ? undefined : "round", ...o });
  pts.slice(1).forEach((b, i) => {
    const a = pts[i];
    S.blockModel(
      v,
      Math.min(a[0], b[0]),
      Math.min(a[1], b[1]),
      Math.max(a[0], b[0]),
      Math.max(a[1], b[1]),
      weight,
      0.5,
    );
  });
}

export function arrow(S, x, y, dx, dy, c, size = 2.2) {
  const px = -dy;
  const py = dx;
  S.poly(
    [
      [x + dx * size, y + dy * size],
      [x - dx * size * 0.4 + px * size * 0.42, y - dy * size * 0.4 + py * size * 0.42],
      [x - dx * size * 0.4 - px * size * 0.42, y - dy * size * 0.4 - py * size * 0.42],
    ],
    { closed: true, w: 0, fill: c },
  );
}

/** Părțile orizontale ale unui traseu 3D, plus capetele verticale. */
export function planParts(run) {
  const flat = [];
  const vertical = [];
  let current = [run.points[0]];
  run.points.slice(1).forEach((p, i) => {
    const q = run.points[i];
    if (p[0] === q[0] && p[1] === q[1]) {
      vertical.push({ at: [p[0], p[1]], z: [q[2], p[2]] });
      if (current.length > 1) flat.push(current);
      current = [p];
    } else current.push(p);
  });
  if (current.length > 1) flat.push(current);
  return { flat, vertical };
}

export const runLength = (run) =>
  run.points
    .slice(1)
    .reduce((sum, p, i) => sum + Math.hypot(...p.map((value, k) => value - run.points[i][k])), 0);

/* ---------- arhitectura ---------- */

const alongX = (wall) => wall.from[1] === wall.to[1];
const isExterior = (wall) => wall.thickness === 300;

/** Pentru fiecare ușă: camera în care se deschide, balamaua și clanța. */
export const doors = walls.flatMap((wall) =>
  wall.openings
    .filter((o) => o.kind === "door")
    .map((o) => {
      const [a, b] = [o.at - o.width / 2, o.at + o.width / 2];
      if (!alongX(wall)) return { wall, o, a, b, x: wall.from[0], into: 1 };
      const y = wall.from[1];
      const into = y === 5400 ? -1 : 1;
      const room = rooms.find(
        (r) => o.at > r.x[0] && o.at < r.x[1] && (into < 0 ? r.y[1] === y : r.y[0] === y),
      );
      const hingeLow = o.at - room.x[0] < room.x[1] - o.at;
      return { wall, o, a, b, y, into, room, hinge: hingeLow ? a : b, latch: hingeLow ? b : a };
    }),
);

export function roomFaces(room) {
  const face = (axis, value, sign) => {
    const wall = walls.find(
      (w) => alongX(w) === (axis === "y") && w.from[axis === "y" ? 1 : 0] === value,
    );
    return value + (sign * wall.thickness) / 2;
  };
  return {
    x: [face("x", room.x[0], 1), face("x", room.x[1], -1)],
    y: [face("y", room.y[0], 1), face("y", room.y[1], -1)],
  };
}
/** Arie între fețele pereților, m². */
export const roomArea = (room) => {
  const f = roomFaces(room);
  return ((f.x[1] - f.x[0]) * (f.y[1] - f.y[0])) / 1e6;
};

export function drawFixtures(S, v, c, w = 0.18, fill = "#fff") {
  const o = { w, c, fill };
  // Perete tehnic în fața conductelor și cabine ușoare: orientative, nu există în datele modelului.
  const wc = (x) => {
    S.box(v, x - 190, 11640, x + 190, 11500, o);
    const [a, b] = v(x - 180, 11490);
    const k = v.k;
    S.path(
      `M${n(a)} ${n(b)}h${n(360 * k)}v${n(190 * k)}a${n(180 * k)} ${n(210 * k)} 0 0 1 ${n(-360 * k)} 0Z`,
      o,
    );
    const [e, f] = v(x, 11260);
    S.add(
      `<ellipse cx="${n(e)}" cy="${n(f)}" rx="${n(115 * k)}" ry="${n(150 * k)}" ${S.style(o)}/>`,
    );
  };
  const basin = (x) => {
    const [a, b] = v(x - 250, 11640);
    const k = v.k;
    S.path(
      `M${n(a)} ${n(b)}h${n(500 * k)}v${n(300 * k)}a${n(150 * k)} ${n(130 * k)} 0 0 1 ${n(-150 * k)} ${n(130 * k)}h${n(-200 * k)}a${n(150 * k)} ${n(130 * k)} 0 0 1 ${n(-150 * k)} ${n(-130 * k)}Z`,
      o,
    );
    const [e, f] = v(x, 11400);
    S.add(
      `<ellipse cx="${n(e)}" cy="${n(f)}" rx="${n(185 * k)}" ry="${n(125 * k)}" ${S.style(o)}/>`,
    );
    S.circle(...v(x, 11400), 22 * k, o);
    S.line(...v(x, 11600), ...v(x, 11510), { ...o, w: w * 2 });
  };
  wc(7000);
  wc(7900);
  basin(8650);
  basin(9250);
  S.line(...v(6640, 11640), ...v(9525, 11640), { w, c });
  // Oficiu: blat, chiuvetă cu picurător.
  S.box(v, 9675, 11850, 11050, 11250, { w, c });
  S.box(v, 10280, 11720, 10720, 11340, o);
  S.circle(...v(10500, 11530), 28 * v.k, o);
  S.line(...v(10500, 11760), ...v(10500, 11640), { ...o, w: w * 2 });
  for (let i = 0; i < 5; i++)
    S.line(...v(10790 + i * 45, 11690), ...v(10790 + i * 45, 11370), { w: w * 0.7, c });
}

export function drawCubicles(S, v, c, w = 0.18) {
  for (const x of [6600, 7450, 8330]) S.box(v, x - 15, 11640, x + 15, 10350, { w, c });
  for (const [a, b] of [
    [6600, 7450],
    [7450, 8330],
  ]) {
    const mid = (a + b) / 2;
    S.line(...v(a, 10350), ...v(mid - 325, 10350), { w: w * 1.6, c });
    S.line(...v(mid + 325, 10350), ...v(b, 10350), { w: w * 1.6, c });
    const [hx, hy] = v(mid - 325, 10350);
    const r = 650 * v.k;
    S.line(hx, hy, hx, hy + r, { w, c });
    S.path(`M${n(hx)} ${n(hy + r)}A${n(r)} ${n(r)} 0 0 0 ${n(hx + r)} ${n(hy)}`, { w: w * 0.6, c });
  }
  S.box(v, 6075, 11850, 6640, 11180, { w: w * 1.6, c });
}

function furniture(S, v) {
  const c = S.theme.furniture;
  const o = { w: 0.13, c };
  const chair = (x, y, dir) => {
    S.box(v, x - 230, y - 220, x + 230, y + 220, o);
    S.box(v, x - 200, y + dir * 220, x + 200, y + dir * 280, o);
  };
  const cluster = (x, y) => {
    S.box(v, x - 800, y, x + 800, y + 800, o);
    S.box(v, x - 800, y - 800, x + 800, y, o);
    chair(x, y + 1080, 1);
    chair(x, y - 1080, -1);
  };
  for (const x of [1500, 4500, 7500, 10500]) cluster(x, 1950);
  for (const x of [13500, 16500]) cluster(x, 10150);
  S.box(v, 13200, 1900, 16800, 3100, o);
  for (const x of [13700, 14550, 15450, 16300]) {
    chair(x, 3400, 1);
    chair(x, 1600, -1);
  }
  S.circle(...v(11200, 9500), 400 * v.k, o);
  drawFixtures(S, v, c, 0.13, "none");
  drawCubicles(S, v, c, 0.13);
}

/** Pereți, goluri, stâlpi, grinzi punctate. `clip` limitează la un fragment, în coordonate model. */
export function architecture(S, v, { withFurniture = true, withBeams = true, heavy = 1 } = {}) {
  const T = S.theme;
  if (withFurniture) furniture(S, v);
  if (withBeams)
    for (const { min, max } of beams)
      S.box(v, min[0], min[1], max[0], max[1], { w: 0.13, c: T.beam, dash: "2 1" });
  const pieces = walls.flatMap((wall) => {
    const horizontal = alongX(wall);
    const [from, to] = horizontal ? [wall.from[0], wall.to[0]] : [wall.from[1], wall.to[1]];
    const ext = isExterior(wall) ? 150 : 0;
    const cuts = [...wall.openings].sort((p, q) => p.at - q.at);
    const stops = [
      from - ext,
      ...cuts.flatMap((o) => [o.at - o.width / 2, o.at + o.width / 2]),
      to + ext,
    ];
    const fixed = horizontal ? wall.from[1] : wall.from[0];
    const half = wall.thickness / 2;
    return stops.flatMap((a, i) => {
      if (i % 2) return [];
      const b = stops[i + 1];
      return [horizontal ? [a, fixed - half, b, fixed + half] : [fixed - half, a, fixed + half, b]];
    });
  });
  for (const p of pieces) S.box(v, ...p, { w: 0.5 * heavy, c: T.wall });
  for (const p of pieces) S.box(v, ...p, { w: 0, fill: T.wallFill });
  for (const p of pieces) S.blockModel(v, ...p, 0.5);
  for (const wall of walls) {
    const horizontal = alongX(wall);
    const fixed = horizontal ? wall.from[1] : wall.from[0];
    const half = wall.thickness / 2;
    for (const o of wall.openings) {
      const [a, b] = [o.at - o.width / 2, o.at + o.width / 2];
      if (o.kind === "window")
        for (const s of [-half, -25, 25, half]) {
          const from = horizontal ? v(a, fixed + s) : v(fixed + s, a);
          const to = horizontal ? v(b, fixed + s) : v(fixed + s, b);
          S.line(...from, ...to, { w: Math.abs(s) === half ? 0.25 : 0.13, c: T.window });
        }
    }
  }
  for (const { min, max } of columns) {
    S.box(v, min[0], min[1], max[0], max[1], { w: 0.5 * heavy, c: T.wall, fill: T.column });
    S.blockModel(v, min[0], min[1], max[0], max[1], 1);
  }
  const leaf = (hx, hy, ex, ey, lx, ly, r) => {
    // h = balama, e = capătul foii deschise, l = capătul golului
    const [x1, y1] = v(hx, hy);
    const [x2, y2] = v(ex, ey);
    const [x3, y3] = v(lx, ly);
    const cross = (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1);
    S.line(x1, y1, x2, y2, { w: 0.35, c: T.door });
    S.path(`M${n(x2)} ${n(y2)}A${n(r)} ${n(r)} 0 0 ${cross > 0 ? 1 : 0} ${n(x3)} ${n(y3)}`, {
      w: 0.13,
      c: T.door,
    });
  };
  for (const { o, a, b, x, y, into, hinge, latch } of doors) {
    if (y === undefined) {
      const half = o.width / 2;
      leaf(x + 150, a, x + 150 + half, a, x + 150, o.at, half * v.k);
      leaf(x + 150, b, x + 150 + half, b, x + 150, o.at, half * v.k);
    } else if (o.width > 1000) {
      const half = o.width / 2;
      const f = y + into * 75;
      leaf(a, f, a, f + into * half, o.at, f, half * v.k);
      leaf(b, f, b, f + into * half, o.at, f, half * v.k);
    } else {
      const f = y + into * 75;
      leaf(hinge, f, hinge, f + into * o.width, latch, f, o.width * v.k);
    }
  }
}

export function axisGrid(S, v, { top, left, r = 4, names = true, right = 0 } = {}) {
  const c = S.theme.axis;
  const dash = "6 1 .8 1";
  const xEnd = v(0, 0)[1] + 5;
  const yEnd = v(18000, 0)[0] + 5 + right;
  for (const { name, at } of axes.x) {
    const [x] = v(at, 0);
    S.line(x, top + r, x, xEnd, { w: 0.13, c, dash });
    if (names) {
      S.circle(x, top, r, { w: 0.35, c: S.theme.dim });
      S.text(x, top + r * 0.32, name, { h: r * 0.64, a: "middle", b: true, c: S.theme.dim });
    }
  }
  for (const { name, at } of axes.y) {
    const [, y] = v(0, at);
    S.line(left + r, y, yEnd, y, { w: 0.13, c, dash });
    if (names) {
      S.circle(left, y, r, { w: 0.35, c: S.theme.dim });
      S.text(left, y + r * 0.32, name, { h: r * 0.64, a: "middle", b: true, c: S.theme.dim });
    }
  }
}

/** Planul complet la 1:50: arhitectură, axe, cote. */
export function planBase(S, options) {
  const v = view(46, 286, 50);
  axisGrid(S, v, { top: 17, left: 25 });
  architecture(S, v, options);
  const xs = axes.x.map(({ at }) => v(at, 0)[0]);
  const ys = axes.y.map(({ at }) => v(0, at)[1]);
  const gaps = (list) => list.slice(1).map(({ at }, i) => String(at - list[i].at));
  S.dimX(xs, 36, gaps(axes.x), { from: 41 });
  S.dimX([xs[0], xs.at(-1)], 29, ["18000"], { from: 36 });
  S.dimY(ys, 39, gaps(axes.y), { from: 42 });
  S.dimY([ys[0], ys.at(-1)], 33, ["12000"], { from: 39 });
  const south = walls[0].openings.flatMap((o) => [o.at - o.width / 2, o.at + o.width / 2]);
  const stops = [0, ...south, 18000];
  S.dimX(
    stops.map((x) => v(x, 0)[0]),
    294.5,
    stops.slice(1).map((x, i) => String(x - stops[i])),
    { from: 291 },
  );
  return v;
}

/** Eticheta camerei: număr, nume, arie și rânduri specifice planșei. */
export function roomTag(S, v, room, extra = [], at) {
  const rows = [room.name[S.lang], `${S.num(roomArea(room), 1)} m²`, ...extra];
  const w = Math.max(10, ...rows.map((r) => textWidth(r, 1.8))) + 1;
  const hgt = 5.2 + rows.length * 3;
  const f = roomFaces(room);
  const [x0, y1] = v(f.x[0], f.y[0]);
  const [x1, y0] = v(f.x[1], f.y[1]);
  const mid = at ? v(...at) : [(x0 + x1) / 2, (y0 + y1) / 2];
  let best;
  for (let x = x0 + w / 2 + 1; x <= x1 - w / 2 - 1; x += 1.5)
    for (let y = y0 + hgt / 2 + 1; y <= y1 - hgt / 2 - 1; y += 1.5) {
      const cost =
        S.cost({ x0: x - w / 2, x1: x + w / 2, y0: y - hgt / 2, y1: y + hgt / 2 }) +
        Math.hypot(x - mid[0], y - mid[1]) * (at ? 3 : 0.25);
      if (!best || cost < best.cost) best = { cost, x, y };
    }
  const { x, y } = best;
  const top = y - hgt / 2;
  const c = S.theme.room;
  S.rect(x - w / 2, top, w, hgt, { w: 0, fill: S.theme.tagFill ?? "#fff" });
  S.rect(x - 5.4, top + 0.2, 10.8, 4, { w: 0.25, c });
  S.text(x, top + 3.1, room.id, { a: "middle", b: true, c });
  rows.forEach((row, i) =>
    S.text(x, top + 7 + i * 3, row, { a: "middle", c: i > 1 ? INK : c, b: i === 0 }),
  );
}

export function northArrow(S, x, y, r = 5, c = INK) {
  S.circle(x, y, r, { w: 0.25, c });
  S.poly(
    [
      [x, y - r],
      [x - r * 0.42, y + r * 0.72],
      [x, y + r * 0.35],
    ],
    { closed: true, w: 0.18, c, fill: c },
  );
  S.poly(
    [
      [x, y - r],
      [x + r * 0.42, y + r * 0.72],
      [x, y + r * 0.35],
    ],
    { closed: true, w: 0.18, c, fill: "none" },
  );
  S.text(x, y - r - 1, "N", { h: 2.5, a: "middle", b: true, c });
}

export function scaleBar(S, x, y, scale, meters, c = INK) {
  const step = 1000 / scale;
  if (meters === 1) {
    for (let i = 0; i < 10; i++)
      S.rect(x + i * 10, y, 10, 1.3, { w: 0.18, c, fill: i % 2 ? "none" : c });
    for (const m of [0, 0.5, 1])
      S.text(x + m * 100, y - 0.9, m === 1 ? "1 m" : S.num(m, m ? 1 : 0), { a: "middle", c });
    return;
  }
  for (let i = 0; i < meters; i++)
    S.rect(x + i * step, y, step, 1.3, { w: 0.18, c, fill: i % 2 ? "none" : c });
  for (let i = 0; i <= meters; i++)
    S.text(x + i * step, y - 0.9, i === meters ? `${i} m` : String(i), { a: "middle", c });
}

/** Chenar, enunțul de mostră și cartușul. */
export function frame(S, { code, title, scale, no, count = 6 }) {
  const L = (ro, en) => S.L(ro, en);
  S.rect(0.1, 0.1, 593.8, 419.8, { w: 0.13, c: "#b9c1cc" });
  S.rect(20, 10, 564, 400, { w: 0.7 });
  const [x, y, w, h] = [418, 344, 166, 66];
  S.rect(x, y, w, h, { w: 0.7, fill: "#fff" });
  S.rect(x, y, w, 7.4, { w: 0, fill: "#eaf0fb" });
  S.text(
    x + w / 2,
    y + 4.7,
    L(
      "Mostră demonstrativă. Clădire fictivă. Nu se folosește la execuție.",
      "Demonstration sample. Fictional building. Not for construction.",
    ),
    { h: 2, a: "middle", b: true, c: ACCENT },
  );
  const line = (x1, y1, x2, y2, lw = 0.25) => S.line(x1, y1, x2, y2, { w: lw });
  line(x, y + 7.4, x + w, y + 7.4, 0.35);
  line(x, y + 24, x + w, y + 24, 0.35);
  line(x, y + 42, x + w, y + 42, 0.35);
  line(x + 50, y + 7.4, x + 50, y + 42);
  const field = (fx, fy, label, value, { size = 2, bold = true, c = INK } = {}) => {
    S.text(fx + 1.8, fy + 3.1, label, { h: 1.35, c: "#5a6778" });
    S.text(fx + 1.8, fy + 7, value, { h: size, b: bold, c });
  };
  S.text(x + 5, y + 16.4, "NOD BIM", { h: 5, b: true });
  S.text(
    x + 5,
    y + 21,
    L("Desenare Revit și AutoCAD · nodbim.com", "Revit and AutoCAD drafting · nodbim.com"),
    {
      h: 1.35,
      c: "#5a6778",
    },
  );
  S.text(x + 52, y + 10.8, L("Proiect", "Project"), { h: 1.35, c: "#5a6778" });
  S.text(
    x + 52,
    y + 16,
    L("Etaj de birouri, clădire demonstrativă", "Office floor, demonstration building"),
    {
      h: 2.5,
      b: true,
    },
  );
  S.text(x + 52, y + 21, L("Etaj 2 · axele 1–4 / A–D", "Level 2 · grids 1–4 / A–D"));
  S.text(x + 1.8, y + 27.2, L("Cod planșă", "Sheet no."), { h: 1.35, c: "#5a6778" });
  S.text(x + 5, y + 37, code, { h: 6, b: true, c: ACCENT });
  S.text(x + 52, y + 27.2, L("Titlu planșă", "Sheet title"), { h: 1.35, c: "#5a6778" });
  const rows = S.wrap(title, 110, 3.2, true);
  rows.forEach((row, i) =>
    S.text(x + 52, y + (rows.length > 1 ? 32.4 : 35) + i * 5.6, row, { h: 3.2, b: true }),
  );
  const cells = [
    [30, L("Scara", "Scale"), scale],
    [20, "Format", "A2"],
    [28, L("Data", "Date"), "12.2026"],
    [30, L("Faza", "Stage"), L("Mostră", "Sample")],
    [34, L("Desenat", "Drawn by"), "NOD BIM"],
    [24, L("Planșa", "Sheet"), `${no} / ${count}`],
  ];
  let cx = x;
  line(x, y + 51, x + w, y + 51);
  for (const [cw, label, value] of cells) {
    field(cx, y + 42, label, value);
    cx += cw;
    if (cx < x + w) line(cx, y + 42, cx, y + 51);
  }
  const by = L(
    "se completează de proiectantul autorizat",
    "to be completed by the licensed designer",
  );
  field(x, y + 51, L("Verificat", "Checked by"), by, { size: 1.8, bold: false });
  line(x + 83, y + 51, x + 83, y + 59.4);
  field(x + 83, y + 51, L("Proiectant de specialitate", "Discipline engineer"), by, {
    size: 1.8,
    bold: false,
  });
  line(x, y + 59.4, x + w, y + 59.4);
  S.text(
    x + 1.8,
    y + 63.6,
    L(
      "Generată din același model de date ca modelul 3D de pe nodbim.com. Cote în mm, niveluri în m.",
      "Generated from the same data model as the 3D model on nodbim.com. Dimensions in mm, levels in m.",
    ),
    { h: 1.5, c: "#3d4a5c" },
  );
}

export const COL = { x: 422, w: 158 };

/* ---------- vedere axonometrică ---------- */

/** Proiecție oblică: x la dreapta, y în adâncime spre dreapta-sus, z în sus. */
export const oblique =
  (x0, y0, scale) =>
  ([x, y, z]) => [x0 + (x + y * 0.42) / scale, y0 - (z + y * 0.3) / scale];

/** Trasee și volume, din spate în față; `region` = [min, max] taie traseele lungi. */
export function axonometry(S, p, k, runs, solids = [], region) {
  const cut = (box) =>
    region
      ? {
          min: box.min.map((value, i) => Math.max(value, region[0][i])),
          max: box.max.map((value, i) => Math.min(value, region[1][i])),
        }
      : box;
  const items = runs.flatMap((run) => {
    const boxes = runBoxes(run);
    return segments(run).map(([a, b], i) => ({
      ...cut(boxes[i]),
      run,
      a,
      b,
      c: COLOR[run.system],
      fill: TINT[run.system] ?? "#fbe3e4",
    }));
  });
  const left = [...items, ...solids].filter(({ min, max }) =>
    min.every((value, i) => value < max[i]),
  );
  // a se desenează înaintea lui b dacă este în spate, dedesubt sau la stânga.
  const before = (a, b) =>
    a.min[1] >= b.max[1] - 1 || a.max[2] <= b.min[2] + 1 || a.max[0] <= b.min[0] + 1;
  const face = (pts, c, fill, w) => S.poly(pts.map(p), { closed: true, w, c, fill });
  while (left.length) {
    let next = left.findIndex((b) => left.every((a) => a === b || !before(a, b) || before(b, a)));
    if (next < 0) next = 0;
    const [{ min, max, run, a, b, c, fill, side = fill, w = 0.25 }] = left.splice(next, 1);
    if (run && "d" in run.size) {
      const line = [a, b].map((q) =>
        q.map((value, i) =>
          region ? Math.min(Math.max(value, region[0][i]), region[1][i]) : value,
        ),
      );
      const d = Math.max(run.size.d / k, 0.5);
      if (d > 0.9) {
        S.poly(line.map(p), { w: d + 0.3, c, cap: "round" });
        S.poly(line.map(p), { w: d - 0.3, c: fill, cap: "round" });
      } else S.poly(line.map(p), { w: d, c, cap: "round" });
      continue;
    }
    const [x0, y0, z0] = min;
    const [x1, y1, z1] = max;
    face(
      [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ],
      c,
      fill,
      w,
    );
    face(
      [
        [x1, y0, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x1, y0, z1],
      ],
      c,
      side,
      w,
    );
    face(
      [
        [x0, y0, z0],
        [x1, y0, z0],
        [x1, y0, z1],
        [x0, y0, z1],
      ],
      c,
      fill,
      w,
    );
  }
}
