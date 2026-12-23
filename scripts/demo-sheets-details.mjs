/** Planșele de secțiuni și detalii: coordonare, sanitare și planul CAD pe fundal închis. */
import {
  airVelocity,
  axes,
  beamClearance,
  fixtures,
  hangerAllowance,
  levels,
  originalTrunk,
  plumbingRuns,
  resolvedTrunk,
  returnRuns,
  risers,
  rooms,
  sprinklerRuns,
  supplyRuns,
  trayRuns,
  walls,
} from "../src/lib/demo-building.ts";
import {
  ACCENT,
  COL,
  COLOR,
  INK,
  Sheet,
  TINT,
  architecture,
  arrow,
  axisGrid,
  band,
  doors,
  drawCubicles,
  drawFixtures,
  frame,
  axonometry,
  northArrow,
  oblique,
  pipe,
  planParts,
  roomArea,
  roomTag,
  runLength,
  scaleBar,
  textWidth,
  view,
} from "./demo-sheets-lib.mjs";
import { cutDuct } from "./demo-sheets-content.mjs";

const byId = (runs, id) => runs.find((run) => run.id === id);
const GREEN = "#0c7a4a";
const RED = "#c01f2e";

function breakLine(S, x1, y1, x2, y2) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const [dx, dy] = [(x2 - x1) / len, (y2 - y1) / len];
  const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
  const at = (t, s) => [mx + dx * t - dy * s, my + dy * t + dx * s];
  S.poly(
    [
      [x1 - dx * 2, y1 - dy * 2],
      at(-2, 0),
      at(-1, 2.4),
      at(1, -2.4),
      at(2, 0),
      [x2 + dx * 2, y2 + dy * 2],
    ],
    { w: 0.25 },
  );
}

function ceiling(S, v, a, b) {
  S.box(v, a, levels.ceiling, b, levels.ceiling + levels.ceilingBuildUp, {
    w: 0.35,
    c: "#4b5768",
    fill: "#eef1f5",
  });
  const [lo, hi] = [Math.min(a, b), Math.max(a, b)];
  S.box(v, lo, levels.ceiling, hi, levels.ceiling + 15, { w: 0.25, c: "#4b5768", fill: "#c9d0d9" });
}

/* ---------- CO-01 ---------- */

export function coordinationSheet(lang) {
  const S = new Sheet({ lang });
  const L = (ro, en) => S.L(ro, en);
  frame(S, {
    code: "CO-01",
    no: 1,
    scale: "1:10, 1:20",
    title: L(
      "Coordonare. Secțiuni prin tavanul holului",
      "Coordination. Sections through the corridor ceiling",
    ),
  });
  const bod = L("c.i.", "BOD");
  const ax = L("ax", "CL");
  const supply = byId(supplyRuns, "VI-02");
  const back = byId(returnRuns, "VE-02");
  const tray = trayRuns[0];
  const main = sprinklerRuns[0];
  const ins = supply.insulation;
  const supplyY = supply.points[0][1];
  const returnY = back.points[0][1];
  const trayY = tray.points.at(-1)[1];
  const mainY = main.points.at(-1)[1];

  /* A–A: transversal prin hol, la grinda din axul 2, privire spre est */
  const v = view(38, 416, 10, { ou: 8000, flip: true });
  const [left, right] = [8000, 5150];
  S.solid(v, left, 2950, right, 3700, { w: 0, step: 2.2 });
  S.line(...v(left, 3700), ...v(right, 3700), { w: 0.7 });
  S.line(...v(left, 2950), ...v(5600, 2950), { w: 0.7 });
  S.line(...v(left, 3500), ...v(right, 3500), { w: 0.25, dash: "3 1.2" });
  // stâlpul B2 și peretele de pe axa C
  S.solid(v, 5600, 2480, 5200, 2950, { w: 0, step: 2.2 });
  S.poly([v(5600, 2480), v(5600, 2950)], { w: 0.7 });
  S.poly([v(5200, 2480), v(5200, 2950), v(right, 2950)], { w: 0.7 });
  S.solid(v, 7875, 2480, 7725, 2950, { w: 0.6, step: 1.3, fill: "#eceff3" });
  ceiling(S, v, 7725, 5600);
  ceiling(S, v, left, 7875);
  breakLine(S, ...v(left, 3720), ...v(left, 2480));
  breakLine(S, ...v(right, 3720), ...v(right, 2480));
  breakLine(S, ...v(7890, 2480), ...v(7710, 2480));
  breakLine(S, ...v(5615, 2480), ...v(5185, 2480));
  // suporturi
  const trapeze = (y, half, z) => {
    for (const s of [-1, 1]) {
      S.line(...v(y + s * half, 2950), ...v(y + s * half, z - 30), { w: 0.35, c: "#5a6778" });
      S.box(v, y + s * half - 14, 2944, y + s * half + 14, 2950, {
        w: 0.25,
        c: "#5a6778",
        fill: "#5a6778",
      });
    }
    S.box(v, y - half - 22, z - 26, y + half + 22, z - 5, {
      w: 0.35,
      c: "#5a6778",
      fill: "#dfe4ea",
    });
  };
  trapeze(supplyY, supply.size.w / 2 + ins + 22, 2800 - supply.size.h / 2 - ins);
  trapeze(returnY, back.size.w / 2 + 28, 2800 - back.size.h / 2);
  cutDuct(S, v, supplyY, 2800, supply.size.w, supply.size.h, "supply", ins, false);
  cutDuct(S, v, returnY, 2800, back.size.w, back.size.h, "return", 0, false);
  const label = (y, z, rows, c) => S.lines(...v(y, z), rows, { a: "middle", c, h: 2, gap: 1.6 });
  label(
    supplyY,
    2800,
    [
      L("Introducere VI-02 · 500×160", "Supply VI-02 · 500×160"),
      `1150 m³/h · ${bod} ${S.lev(2720)}`,
    ],
    COLOR.supply,
  );
  label(
    returnY,
    2800,
    [L("Evacuare VE-02 · 500×160", "Extract VE-02 · 500×160"), `1025 m³/h · ${bod} ${S.lev(2720)}`],
    COLOR.return,
  );
  // jgheab cu cabluri
  const { w: tw, h: th } = tray.size;
  S.poly(
    [
      v(trayY + tw / 2, 2700 + th / 2),
      v(trayY + tw / 2, 2700 - th / 2),
      v(trayY - tw / 2, 2700 - th / 2),
      v(trayY - tw / 2, 2700 + th / 2),
    ],
    { w: 0.8, c: COLOR.tray },
  );
  for (let i = 0; i < 7; i++)
    S.circle(...v(trayY + 82 - i * 23, 2683), 0.85, { w: 0.3, c: COLOR.wire, fill: "#fff" });
  for (const s of [-1, 1])
    S.line(...v(trayY + s * 118, 2950), ...v(trayY + s * 118, 2662), { w: 0.3, c: "#5a6778" });
  S.box(v, trayY - 130, 2654, trayY + 130, 2668, { w: 0.25, c: "#5a6778", fill: "#dfe4ea" });
  S.lines(...v(trayY, 2845), [L("Jgheab", "Tray"), "JC-01", tray.label], {
    a: "middle",
    c: COLOR.tray,
  });
  // principala de sprinklere, cu coborârea din fundal
  S.line(...v(mainY, 2870), ...v(mainY, 2600), { w: 0.8, c: COLOR.sprinkler });
  S.box(v, mainY - 40, 2588, mainY + 40, 2600, { w: 0.35, c: COLOR.sprinkler, fill: "#fff" });
  S.line(...v(mainY, 2588), ...v(mainY, 2560), { w: 0.7, c: COLOR.sprinkler });
  S.line(...v(mainY - 26, 2558), ...v(mainY + 26, 2558), { w: 0.5, c: COLOR.sprinkler });
  S.line(...v(mainY, 2950), ...v(mainY, 2905), { w: 0.35, c: "#5a6778" });
  S.circle(...v(mainY, 2870), 3.5, { w: 0.25, c: "#5a6778" });
  S.circle(...v(mainY, 2870), 3, { w: 0.7, c: COLOR.sprinkler, fill: "#fff" });
  S.circle(...v(mainY, 2870), 2.6, { w: 0.18, c: COLOR.sprinkler });
  S.lines(...v(7598, 2850), ["DN50", `${ax} ${S.lev(2870)}`], { a: "middle", c: COLOR.sprinkler });
  S.text(
    ...v(6780, 3170),
    L("Grindă G 2, beton armat, 300×550", "Beam G 2, reinforced concrete, 300×550"),
    { h: 2.5, a: "middle", b: true, mask: "#eef0f3" },
  );
  S.text(...v(6780, 3585), L("Placă, beton armat, 200 mm", "Slab, reinforced concrete, 200 mm"), {
    h: 2,
    a: "middle",
    mask: "#eef0f3",
  });
  S.lines(...v(5400, 2760), [L("Stâlp", "Column"), "B 2"], { a: "middle", mask: "#eef0f3" });
  S.text(...v(7180, 2540), L("Tavan fals casetat 600×600", "Suspended ceiling, 600×600 tiles"), {
    a: "middle",
  });
  // axe
  for (const { name, at } of axes.y.slice(1, 3)) {
    const [x] = v(at, 0);
    S.line(x, 31, x, v(0, 2440)[1], { w: 0.13, c: "#8a95a3", dash: "6 1 .8 1" });
    S.circle(x, 27, 4, { w: 0.35 });
    S.text(x, 28.3, name, { h: 2.6, a: "middle", b: true });
  }
  S.dimX(
    [7800, 5400].map((y) => v(y, 0)[0]),
    38,
    ["2400"],
  );
  // cote orizontale, fețe reale ale elementelor
  const edges = [
    7725,
    trayY + tw / 2 + 0,
    trayY - tw / 2,
    returnY + 250,
    returnY - 250,
    supplyY + 280,
    supplyY - 280,
    5600,
  ];
  const withMain = [7725, mainY + 30, mainY - 30, ...edges.slice(1)];
  S.dimX(
    withMain.map((y) => v(y, 0)[0]),
    176,
    withMain.slice(1).map((y, i) => String(withMain[i] - y)),
    { from: 171 },
  );
  S.dimX(
    [7725, 5600].map((y) => v(y, 0)[0]),
    183,
    ["2125"],
    { from: 176 },
  );
  // cote verticale
  const z = (h) => v(0, h)[1];
  const gapY = v((returnY - 250 + supplyY + 280) / 2 + 30, 0)[0];
  S.dimY([2650, 2720, 2880, 2950].map(z), gapY, ["70", "160", "70"], { c: INK });
  S.dimY([2650, 2670, 2730, 2950].map(z), v(7025, 0)[0], ["20", "60", "220"], { c: INK });
  const edge = v(right, 0)[0];
  const chain = [2600, 2650, 2690, 2910, 2950, 3500, 3700];
  S.dimY(
    chain.map(z),
    edge + 14,
    chain.slice(1).map((h, i) => String(h - chain[i])),
    { from: edge + 5 },
  );
  S.dimY([2650, 2950].map(z), edge + 25, ["300"], { from: edge + 14, c: ACCENT });
  for (const h of [2600, 2950, 3500, 3700]) S.level(edge + 34, z(h), h, { len: 13 });
  S.viewTitle(
    26,
    192.5,
    "1",
    L(
      "Secțiune A–A prin hol, la grinda din axul 2, privire spre est",
      "Section A–A through the corridor at the beam on grid 2, looking east",
    ),
    L("Scara 1:10", "Scale 1:10"),
  );
  scaleBar(S, 270, 193.5, 10, 1);

  /* B–B: longitudinal prin axul canalului de introducere, privire spre nord */
  const b = view(38, 396, 20, { ou: 5600 });
  const zb = (h) => b(0, h)[1];
  const xb = (x) => b(x, 0)[0];
  S.solid(b, 5600, 3500, 12400, 3700, { w: 0, step: 1.6 });
  for (const x of [6000, 12000]) S.solid(b, x - 150, 2950, x + 150, 3500, { w: 0, step: 1.6 });
  S.poly(
    [
      [5600, 3500],
      [5850, 3500],
      [5850, 2950],
      [6150, 2950],
      [6150, 3500],
      [11850, 3500],
      [11850, 2950],
      [12150, 2950],
      [12150, 3500],
      [12400, 3500],
    ].map((p) => b(...p)),
    { w: 0.6 },
  );
  S.line(...b(5600, 3700), ...b(12400, 3700), { w: 0.6 });
  ceiling(S, b, 5600, 12400);
  // Evacuarea VE-12 coboară dincolo de planul secțiunii
  S.box(b, 8900, 2800, 9100, 3120, { w: 0.25, c: COLOR.return, dash: "1.6 .8" });
  const taper = [
    [8550, 0],
    [8850, 0],
  ];
  const long = (x0, x1, run) => {
    S.box(b, x0, 2690, x1, 2910, { w: 0, fill: "#f7f2df" });
    S.box(b, x0, 2720, x1, 2880, { w: 0, fill: TINT.supply });
    for (const h of [2720, 2880]) S.line(...b(x0, h), ...b(x1, h), { w: 0.6, c: COLOR.supply });
    for (const h of [2690, 2910]) S.line(...b(x0, h), ...b(x1, h), { w: 0.25, c: COLOR.supply });
    return run;
  };
  long(5600, 12400);
  for (const [x] of taper) S.line(...b(x, 2720), ...b(x, 2880), { w: 0.35, c: COLOR.supply });
  S.circle(...b(8400, 2800), 5, { w: 0.35, c: COLOR.supply, dash: "1.6 .8" });
  for (const x of [7500, 10000, 11400]) arrow(S, ...b(x, 2800), 1, 0, COLOR.supply, 2);
  S.text(...b(6450, 2782), "VI-02 · 500×160 · 1150 m³/h", { c: COLOR.supply, b: true });
  S.text(...b(9250, 2782), "VI-03 · 400×160", { c: COLOR.supply, b: true });
  S.text(...b(10160, 2782), "900 m³/h", { c: COLOR.supply });
  S.circle(...b(9000, 3120), 5, { w: 0.6, c: COLOR.return, fill: TINT.return });
  S.line(...b(8860, 3120), ...b(9140, 3120), { w: 0.18, c: COLOR.return });
  S.line(...b(9000, 2980), ...b(9000, 3260), { w: 0.18, c: COLOR.return });
  S.tag(
    ...b(9070, 3190),
    ["VE-12 · Ø200 · 225 m³/h", `${ax} ${S.lev(3120)} · ${bod} ${S.lev(3020)}`],
    { c: COLOR.return, prefer: 20, radii: [9] },
  );
  S.circle(...b(10500, 3150), 0.95, { w: 0.5, c: COLOR.sprinkler, fill: "#fff" });
  S.tag(...b(10500, 3150), ["SP-12 · DN25", `${ax} ${S.lev(3150)}`], {
    c: COLOR.sprinkler,
    prefer: 20,
    radii: [7],
    dot: false,
  });
  S.tag(...b(8330, 2870), ["VI-12 · Ø200", L("ramură spre birou 2.02", "branch to office 2.02")], {
    c: COLOR.supply,
    prefer: 130,
    radii: [11],
  });
  S.dimY([2650, 2690, 2910, 2950].map(zb), xb(6260), ["40", "220", "40"], { c: INK, right: true });
  S.dimY([2910, 3020, 3220, 3500].map(zb), xb(8620), ["110", "200", "280"], { c: INK });
  S.dimX([6000, 9000, 12000].map(xb), zb(2600) + 7, ["3000", "3000"], { from: zb(2600) + 2 });
  S.dimX([6150, 8900, 9100, 11850].map(xb), zb(3700) - 4, ["2750", "200", "2750"], {
    from: zb(3700) - 1,
  });
  for (const { name, at } of axes.x.slice(1, 3)) {
    S.line(xb(at), zb(3700) - 7, xb(at), zb(2600) + 11, {
      w: 0.13,
      c: "#8a95a3",
      dash: "6 1 .8 1",
    });
    S.circle(xb(at), zb(2600) + 14.5, 3.2, { w: 0.35 });
    S.text(xb(at), zb(2600) + 15.6, name, { h: 2.2, a: "middle", b: true });
  }
  for (const h of [2600, 2950, 3500]) S.level(xb(12400) + 8, zb(h), h, { len: 13 });
  breakLine(S, xb(5600), zb(3720), xb(5600), zb(2580));
  breakLine(S, xb(12400), zb(3720), xb(12400), zb(2580));
  S.viewTitle(
    78,
    286.5,
    "2",
    L(
      "Secțiune B–B în lungul holului: traversare la +3,120, între grinzi",
      "Section B–B along the corridor: crossing at +3.120, between beams",
    ),
    L("Scara 1:20", "Scale 1:20"),
  );

  /* Bilanțul pe înălțime: tema inițială și varianta coordonată, 1:10 */
  S.line(24, 296, 409, 296, { w: 0.18, c: "#b9c1cc" });
  const variant = (x, duct, no, title, c) => {
    const { available, required, spare } = beamClearance(duct.h);
    const w = view(x + 43, 611, 10, { ou: 0 });
    const top = 2650 + hangerAllowance + 2 * ins + duct.h;
    S.solid(w, -350, 2950, 350, 3030, { w: 0, step: 1.8 });
    S.line(...w(-350, 2950), ...w(350, 2950), { w: 0.7 });
    ceiling(S, w, -350, 350);
    const half = duct.w / 2;
    S.box(w, -half - ins, 2690, half + ins, top, { w: 0.3, c: COLOR.supply, fill: "#f7f2df" });
    S.box(w, -half, 2690 + ins, half, 2690 + ins + duct.h, {
      w: 0.6,
      c: COLOR.supply,
      fill: TINT.supply,
    });
    S.box(w, -half - ins, 2662, half + ins, 2684, { w: 0.3, c: "#5a6778", fill: "#dfe4ea" });
    if (spare < 0) {
      S.box(w, -half - ins, 2950, half + ins, top, { w: 0.5, c: RED, fill: "#f6c9cd" });
      S.hatch(w(-half - ins, 0)[0], w(0, top)[1], (2 * (half + ins)) / 10, (top - 2950) / 10, 1.4, {
        c: RED,
        w: 0.2,
      });
    }
    S.lines(
      ...w(0, 2690 + ins + duct.h / 2),
      [`${duct.w}×${duct.h}`, `${S.num(airVelocity({ size: duct, flow: 1400 }), 2)} m/s`],
      { a: "middle", c: COLOR.supply, h: 2.2, gap: 1.6 },
    );
    const zw = (h) => w(0, h)[1];
    const stack = [2650, 2690, 2690 + ins, 2690 + ins + duct.h, top];
    S.dimY(
      stack.map(zw),
      x + 81.5,
      stack.slice(1).map((h, i) => String(h - stack[i])),
      { from: x + 78.8, right: true },
    );
    S.dimY([2650, 2950].map(zw), x + 4.2, [String(available)], { from: x + 7.4, c: ACCENT });
    S.viewTitle(x, 360, no, title, L("Scara 1:10", "Scale 1:10"));
    const verdict =
      spare < 0
        ? L(
            `necesar ${required} mm, disponibil ${available} mm: lipsesc ${-spare} mm`,
            `needs ${required} mm, has ${available} mm: ${-spare} mm short`,
          )
        : L(
            `necesar ${required} mm, disponibil ${available} mm: rezervă ${spare} mm`,
            `needs ${required} mm, has ${available} mm: ${spare} mm spare`,
          );
    S.text(x, 369.6, verdict, { b: true, c });
  };
  variant(24, originalTrunk, "3", L("Tema inițială", "Initial brief"), RED);
  variant(118, resolvedTrunk, "4", L("Varianta coordonată", "Coordinated option"), GREEN);
  const [o, r] = [originalTrunk, resolvedTrunk].map((d) => ({ d, ...beamClearance(d.h) }));
  const row = (text, f) => [text, f(o), f(r)];
  S.table(212, 300, {
    title: L("Bilanț pe înălțime sub grindă, mm", "Height budget under the beam, mm"),
    total: true,
    cols: [
      { t: "", w: 62 },
      { t: L("Inițial", "Initial"), w: 18, a: "end" },
      { t: L("Coordonat", "Coord."), w: 20, a: "end" },
    ],
    rows: [
      row(L("Secțiune canal, 1400 m³/h", "Duct size, 1400 m³/h"), (q) => `${q.d.w}×${q.d.h}`),
      row(L("Arie interioară, m²", "Internal area, m²"), (q) => S.num((q.d.w * q.d.h) / 1e6, 3)),
      row(L("Viteză, m/s", "Velocity, m/s"), (q) =>
        S.num(airVelocity({ size: q.d, flow: 1400 }), 2),
      ),
      row(L("Înălțime canal", "Duct height"), (q) => String(q.d.h)),
      row(L("Izolație, 2 × 30", "Insulation, 2 × 30"), () => String(2 * ins)),
      row(L("Traversa suportului", "Support rail allowance"), () => String(hangerAllowance)),
      row(L("Necesar", "Required"), (q) => String(q.required)),
      row(
        L("Disponibil: grindă – structura tavanului", "Available: beam – ceiling build-up"),
        (q) => String(q.available),
      ),
      row(L("Diferență", "Difference"), (q) => (q.spare < 0 ? "−" : "+") + Math.abs(q.spare)),
    ],
  });
  const clearance = [
    [L("VI-02, cu izolație", "VI-02, insulated"), 2690, 2910],
    ["VE-02", 2720, 2880],
    ["JC-01", 2670, 2730],
    [L("Sprinklere DN50", "Sprinkler DN50"), 2840, 2900],
  ];
  S.table(318, 300, {
    title: L("Distanțe la grindă, mm", "Clearances at the beam, mm"),
    head: 2,
    cols: [
      { t: L("Element", "Item"), w: 30 },
      { t: L("Jos,|m", "Bottom,|m"), w: 16, a: "end" },
      { t: L("Sus,|m", "Top,|m"), w: 15, a: "end" },
      { t: L("La|grindă", "To|beam"), w: 15, a: "end" },
      { t: L("La|tavan", "To|ceiling"), w: 15, a: "end" },
    ],
    rows: clearance.map(([name, lo, hi]) => [
      name,
      S.lev(lo),
      S.lev(hi),
      String(2950 - hi),
      String(lo - 2650),
    ]),
  });
  S.table(318, 341, {
    title: L("Distanțe pe orizontală, mm", "Horizontal clearances, mm"),
    cols: [
      { t: L("Între", "Between"), w: 73 },
      { t: "mm", w: 18, a: "end" },
    ],
    rows: [
      [L("Stâlp B 2 – VI-02 izolat", "Column B 2 – VI-02 insulated"), "70"],
      ["VI-02 – VE-02", "220"],
      ["VE-02 – JC-01", "150"],
      [L("JC-01 – sprinklere DN50", "JC-01 – sprinkler DN50"), "120"],
      [L("Sprinklere DN50 – perete axa C", "Sprinkler DN50 – wall on grid C"), "245"],
    ],
  });
  let top = 378;
  top = S.heading(24, top + 1, 385, L("Ce arată planșa", "What this sheet shows")) + 4.2;
  for (const text of [
    L(
      "Sub grindă rămân 300 mm liberi între beton și structura tavanului. Canalul 400×250 din tema inițială cere 350 mm; varianta 600×160, cu arie apropiată, cere 260 mm.",
      "The beam leaves 300 mm between concrete and ceiling build-up. The 400×250 duct in the initial brief needs 350 mm; the 600×160 option, with a similar area, needs 260 mm.",
    ),
    L(
      "Racordurile care traversează holul trec pe la +3,120, între grinzi, peste canalele principale: 110 mm liberi peste izolație.",
      "Branches crossing the corridor run at +3.120, between beams, above the trunk ducts: 110 mm clear above the insulation.",
    ),
  ])
    for (const [i, line] of S.wrap(text, 378, 1.8).entries()) {
      if (!i) S.circle(25, top - 0.9, 0.5, { w: 0, fill: ACCENT });
      S.text(28, top, line);
      top += 3.3;
    }

  /* Plan-cheie 1:125 */
  let y = S.heading(COL.x, 15, COL.w, L("Plan-cheie, scara 1:125", "Key plan, scale 1:125"));
  const k = view(COL.x + 11, y + 113.5, 125);
  axisGrid(S, k, { top: y + 5.5, left: COL.x + 2.6, r: 2.6 });
  architecture(S, k, { withFurniture: false, heavy: 0.6 });
  const duct = (run, c) =>
    planParts(run).flat.forEach((pts) =>
      band(
        S,
        k,
        pts.map(([p, q]) => [p, q]),
        run.size.w ?? run.size.d,
        {
          R: run.size.w ? 600 : 200,
          c,
          fill: c === COLOR.supply ? TINT.supply : TINT.return,
          w: 0.25,
        },
      ),
    );
  supplyRuns.slice(0, 4).forEach((run) => duct(run, COLOR.supply));
  returnRuns.slice(0, 3).forEach((run) => duct(run, COLOR.return));
  returnRuns.slice(3).forEach((run) => duct(run, COLOR.return));
  pipe(
    S,
    k,
    planParts(main).flat[0].map(([p, q]) => [p, q]),
    { c: COLOR.sprinkler, w: 0.5 },
  );
  pipe(
    S,
    k,
    [
      [5750, 8400],
      [5750, 7200],
      [17400, 7200],
    ],
    { c: COLOR.tray, w: 0.8 },
  );
  for (const room of rooms) {
    const [x0, y0] = k(
      (room.x[0] + room.x[1]) / 2,
      room.id === "2.04" ? 6330 : (room.y[0] + room.y[1]) / 2,
    );
    const cx = room.id === "2.04" ? k(17000, 0)[0] : x0;
    S.text(cx, y0 + (room.id === "2.04" ? 0.9 : -0.4), room.id, {
      a: "middle",
      b: true,
      mask: true,
    });
    if (room.id !== "2.04")
      S.wrap(room.name[lang], 15, 1.5).forEach((line, i) =>
        S.text(cx, y0 + 2.6 + i * 2.5, line, { a: "middle", h: 1.5, c: "#5a6778" }),
      );
  }
  const cutMark = (x1, y1, x2, y2, dx, dy, name) => {
    S.line(x1, y1, x2, y2, { w: 0.35, c: ACCENT, dash: "4 1 1 1" });
    for (const [cx, cy] of [
      [x1, y1],
      [x2, y2],
    ]) {
      S.circle(cx, cy, 2.3, { w: 0.35, c: ACCENT, fill: "#fff" });
      S.text(cx, cy + 0.9, name, { a: "middle", b: true, c: ACCENT });
      arrow(S, cx + dx * 3.1, cy + dy * 3.1, dx, dy, ACCENT, 1.7);
    }
  };
  cutMark(k(5900, 0)[0], k(0, 4750)[1], k(5900, 0)[0], k(0, 9000)[1], 1, 0, "A");
  cutMark(k(5250, 0)[0], k(0, 5950)[1], k(12700, 0)[0], k(0, 5950)[1], 0, -1, "B");
  northArrow(S, k(15000, 0)[0], y + 7.4, 2.8);
  y = k(0, 0)[1] + 4;

  y = S.legend(COL.x, y + 2, COL.w, [
    {
      label: L("Beton armat, secționat", "Reinforced concrete, cut"),
      draw: (x, cy) => {
        S.rect(x - 7, cy - 2, 14, 4, { w: 0.5, fill: "#d3d8df" });
        S.hatch(x - 7, cy - 2, 14, 4, 1.6);
      },
    },
    {
      label: L("Zidărie, secționată", "Masonry, cut"),
      draw: (x, cy) => {
        S.rect(x - 7, cy - 2, 14, 4, { w: 0.5, fill: "#eceff3" });
        S.hatch(x - 7, cy - 2, 14, 4, 1.1);
      },
    },
    {
      label: L("Introducere, izolație 30 mm", "Supply, 30 mm insulation"),
      draw: (x, cy) => {
        S.rect(x - 6, cy - 2.2, 12, 4.4, { w: 0.25, c: COLOR.supply, fill: "#f7f2df" });
        S.rect(x - 5, cy - 1.4, 10, 2.8, { w: 0.6, c: COLOR.supply, fill: TINT.supply });
      },
    },
    {
      label: L("Evacuare spre CTA", "Extract to AHU"),
      draw: (x, cy) =>
        S.rect(x - 5, cy - 1.6, 10, 3.2, { w: 0.6, c: COLOR.return, fill: TINT.return }),
    },
    {
      label: L("Jgheab de cabluri", "Cable tray"),
      draw: (x, cy) =>
        S.poly(
          [
            [x - 5, cy - 1.2],
            [x - 5, cy + 1.2],
            [x + 5, cy + 1.2],
            [x + 5, cy - 1.2],
          ],
          { w: 0.8, c: COLOR.tray },
        ),
    },
    {
      label: L("Conductă de sprinklere", "Sprinkler pipe"),
      draw: (x, cy) => S.circle(x, cy, 1.8, { w: 0.7, c: COLOR.sprinkler }),
    },
    {
      label: L("Suport cu tije, indicativ", "Rod support, indicative"),
      draw: (x, cy) => {
        for (const s of [-5, 5]) S.line(x + s, cy - 2.2, x + s, cy + 2, { w: 0.35, c: "#5a6778" });
        S.rect(x - 6, cy + 0.6, 12, 1.4, { w: 0.35, c: "#5a6778", fill: "#dfe4ea" });
      },
    },
    {
      label: L("Element dincolo de secțiune", "Element beyond the section"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.35, dash: "1.6 .8" }),
    },
  ]);
  y = S.table(COL.x, y + 4, {
    title: L("Elemente în secțiunea A–A", "Elements in section A–A"),
    cols: [
      { t: L("Marcă", "Mark"), w: 20 },
      { t: L("Sistem", "System"), w: 56 },
      { t: L("Secțiune, mm", "Size, mm"), w: 30 },
      { t: L("Ax, m", "Centre, m"), w: 26, a: "end" },
      { t: L("Debit, m³/h", "Flow, m³/h"), w: 26, a: "end" },
    ],
    rows: [
      [
        "VI-02",
        L("Introducere, izolat 30 mm", "Supply, 30 mm insulation"),
        "500×160",
        S.lev(2800),
        "1150",
      ],
      ["VE-02", L("Evacuare spre CTA", "Extract to AHU"), "500×160", S.lev(2800), "1025"],
      ["JC-01", L("Jgheab de cabluri", "Cable tray"), "200×60", S.lev(2700), "–"],
      ["SP-01", L("Principală sprinklere", "Sprinkler main"), "DN50", S.lev(2870), "–"],
    ],
  });
  S.notes(COL.x, y + 5, COL.w, [
    L(
      "Niveluri în metri față de pardoseala finită a etajului (±0,000).",
      "Levels in metres from the finished floor of this level (±0.000).",
    ),
    L(
      "Suporturile și prinderile sunt indicative; tipul și distanțele se stabilesc la execuție.",
      "Supports and fixings are indicative; type and spacing are set for construction.",
    ),
    L(
      "Modelul de date este verificat automat: nicio intersecție între sisteme diferite sau cu grinzile și stâlpii.",
      "The data model is checked automatically: no intersection between different systems or with beams and columns.",
    ),
    L(
      "La grindă, VI-02 rămâne 500×160. Tronsonul 600×160 (1400 m³/h) pornește din camera tehnică.",
      "At the beam VI-02 is 500×160. The 600×160 section (1400 m³/h) starts in the plant room.",
    ),
    L(
      "Structura este fictivă și nu a fost calculată.",
      "The structure is fictional and has not been calculated.",
    ),
  ]);
  const ay = S.heading(
    COL.x,
    252,
    COL.w,
    L(
      "Vedere axonometrică la grinda G 2, placa și tavanul omise",
      "Axonometric view at beam G 2, slab and ceiling omitted",
    ),
  );
  const region = [
    [4900, 5450, 2600],
    [9700, 7750, 3500],
  ];
  const p = oblique(
    COL.x - 4900 / 40 - (5450 * 0.42) / 40 + 1,
    ay + 14 + (3500 + 7750 * 0.3) / 40,
    40,
  );
  axonometry(
    S,
    p,
    40,
    [...supplyRuns, ...returnRuns, ...sprinklerRuns, ...trayRuns],
    [
      {
        min: [5850, 5450, 2950],
        max: [6150, 7750, 3500],
        c: "#2b3748",
        fill: "#d3d8df",
        side: "#b9c1cc",
        w: 0.4,
      },
    ],
    region,
  );
  const mark = (at, text, c, prefer, radii = [9, 12, 15]) =>
    S.tag(...p(at), [text], { c, prefer, radii });
  mark([5500, 5640, 2690], "VI-02", COLOR.supply, 270, [6]);
  mark([7300, 6450, 2880], "VE-02", COLOR.return, 90, [16]);
  mark([9000, 6300, 3220], "VE-12", COLOR.return, 90, [12]);
  mark([8400, 5450, 2700], "VI-12", COLOR.supply, 270, [6]);
  mark([9500, 7450, 2900], "SP-01", COLOR.sprinkler, 80, [9]);
  mark([9690, 7200, 2690], "JC-01", COLOR.tray, 340, [6]);
  mark([6000, 6600, 3500], "G 2", INK, 90, [12]);
  return S;
}

/* ---------- IS-01 ---------- */

export function plumbingSheet(lang) {
  const S = new Sheet({ lang });
  const L = (ro, en) => S.L(ro, en);
  frame(S, {
    code: "IS-01",
    no: 4,
    scale: "1:25",
    title: L("Sanitare. Grup sanitar și oficiu", "Plumbing. Toilets and kitchenette"),
  });
  const ax = L("ax", "CL");
  const [cw, hw, dr] = [COLOR.coldWater, COLOR.hotWater, COLOR.drain];
  const v = view(48, 532, 25, { ou: 6000 });
  const X = (x) => v(x, 0)[0];
  const Y = (y) => v(0, y)[1];
  for (const { name, at } of axes.x.slice(1, 3)) {
    S.line(X(at), 27, X(at), 229, { w: 0.13, c: "#8a95a3", dash: "6 1 .8 1" });
    S.circle(X(at), 23, 4, { w: 0.35 });
    S.text(X(at), 24.3, name, { h: 2.6, a: "middle", b: true });
  }
  for (const { name, at } of axes.y.slice(2)) {
    S.line(29, Y(at), 299, Y(at), { w: 0.13, c: "#8a95a3", dash: "6 1 .8 1" });
    S.circle(25, Y(at), 4, { w: 0.35 });
    S.text(25, Y(at) + 1.3, name, { h: 2.6, a: "middle", b: true });
  }
  const box = [X(5780), Y(12200), 6440 / 25, 4640 / 25];
  S.clip(...box, () => {
    architecture(S, v, { withFurniture: false });
    drawCubicles(S, v, "#7d8896", 0.25);
    drawFixtures(S, v, "#3d4a5c", 0.3, "#fff");
    S.circle(...v(11200, 9500), 16, { w: 0.18, c: "#c6ccd5" });
    for (const [dx, dy] of [
      [0, 560],
      [0, -560],
      [560, 0],
      [-560, 0],
    ])
      S.circle(...v(11200 + dx, 9500 + dy), 7, { w: 0.18, c: "#c6ccd5" });
  });
  // Canalizare
  const cm = plumbingRuns.slice(0, 2);
  const stub = (x, y0, d) =>
    band(
      S,
      v,
      [
        [x, y0],
        [x, 11720 - d / 2],
      ],
      d,
      { c: dr, fill: "#efe3d6", w: 0.3, caps: [true, false] },
    );
  stub(7000, 11640, 100);
  stub(7900, 11640, 100);
  band(
    S,
    v,
    [
      [10560, 11720],
      [7900, 11720],
    ],
    50,
    { c: dr, fill: "#efe3d6", w: 0.4, axis: true },
  );
  band(
    S,
    v,
    [
      [7990, 11720],
      [6250, 11720],
    ],
    110,
    { c: dr, fill: "#efe3d6", w: 0.4, axis: true },
  );
  for (const x of [8650, 9250, 10500])
    S.line(...v(x, 11695), ...v(x, x === 10500 ? 11530 : 11400), { w: 0.9, c: dr, dash: "2 .8" });
  for (const x of [7450, 9900]) arrow(S, X(x), Y(11720), -1, 0, dr, 1.6);
  // Apă: cele două conducte sunt una sub alta; în plan se decalează grafic
  const coldY = 11828;
  const hotY = 11793;
  S.poly([v(6420, 11560), v(6420, coldY), v(10460, coldY)], { w: 0.6, c: cw });
  S.poly([v(6520, 11560), v(6520, hotY), v(10540, hotY)], { w: 0.6, c: hw, dash: "3 .8" });
  for (const { x, kind } of fixtures) {
    S.line(...v(x - 40, coldY), ...v(x - 40, kind === "sink" ? 11640 : 11610), { w: 0.45, c: cw });
    S.circle(...v(x - 40, coldY), 0.5, { w: 0, fill: cw });
    if (kind === "wc") continue;
    S.line(...v(x + 40, hotY), ...v(x + 40, kind === "sink" ? 11640 : 11610), { w: 0.45, c: hw });
    S.circle(...v(x + 40, hotY), 0.5, { w: 0, fill: hw });
  }
  const riserColor = { drain: dr, coldWater: cw, hotWater: hw };
  for (const { at, system, id } of risers) {
    const d = id === "C1" ? 110 : id === "AR1" ? 32 : 25;
    S.circle(...v(...at), Math.max(d / 50, 0.9), { w: 0.5, c: riserColor[system], fill: "#fff" });
    if (id === "C1") S.circle(...v(...at), 1.2, { w: 0.25, c: dr });
  }
  // Ventilația grupului sanitar, contur
  S.box(v, 6337, 11287, 6463, 11413, { w: 0.3, c: COLOR.exhaust });
  S.line(...v(6337, 11287), ...v(6463, 11413), { w: 0.2, c: COLOR.exhaust });

  for (const [a, b_] of [
    [6000, 9600],
    [9600, 12000],
  ])
    S.block(X(a), Y(11900), X(b_), Y(11150), 3);
  S.block(X(6600), Y(11640), X(8330), Y(10250), 3);
  roomTag(S, v, rooms[5], [], [7450, 9500]);
  roomTag(S, v, rooms[6], [], [10300, 9500]);
  const within = [X(6090), Y(11840), X(11910), Y(7900)];
  const tag = (x, y, rows, c, prefer, radii = [14, 17, 20, 24, 28, 33]) =>
    S.tag(...v(x, y), rows, { c, prefer, radii, within });
  for (const { id, kind, x } of fixtures) {
    const below = { wc: 10750, basin: 11080, sink: 11130 }[kind];
    S.text(X(x), Y(below), id, { a: "middle", b: true, mask: true, h: 2.5 });
  }
  S.text(X(6357), Y(10950), L("Ghenă", "Shaft"), { a: "middle", b: true });
  S.lines(X(6330), Y(10700), ["C1", "AR1", "AC1"], { a: "middle", bold0: false });
  S.text(X(6330), Y(10380), L("detaliul 2", "detail 2"), { a: "middle", c: "#5a6778" });
  tag(8250, 11720, ["CM-02 · Ø50 · 2%", `${ax} ${S.lev(265)} … ${S.lev(213)}`], dr, 285);
  tag(
    7560,
    11690,
    ["CM-01 · Ø110 · 2%", `${ax} ${S.lev(213)} … ${S.lev(180)}`],
    dr,
    260,
    [34, 38, 42, 46],
  );
  S.poly([v(9760, coldY), v(9760, 11130), v(9785, 11100)], { w: 0.18, c: cw });
  S.circle(...v(9760, coldY), 0.35, { w: 0, fill: cw });
  S.lines(X(9790), Y(11060), ["AR-01 · Ø25", `${ax} ${S.lev(600)}`], { c: cw });
  tag(10690, hotY - 0, ["AC-01 · Ø20", `${ax} ${S.lev(700)}`], hw, 272, [26, 30, 33]);
  S.tag(...v(11400, 11690), ["R9", L("vezi IT-01", "see IT-01")], {
    c: "#5a6778",
    prefer: 260,
    within,
  });
  S.box(v, 11100, 11730, 11700, 11830, { w: 0.35, c: "#5a6778", fill: "#fff" });
  S.box(v, 6700, 7950, 7300, 8050, { w: 0.35, c: "#5a6778", fill: "#fff" });
  S.text(X(7000), Y(8130), "R10", { a: "middle", c: "#5a6778", b: true });
  // cote
  const stops = [6075, ...fixtures.slice(0, 4).map(({ x }) => x), 9525, 9675, 10500, 11925];
  S.dimX(
    stops.map(X),
    37,
    stops.slice(1).map((x, i) => String(x - stops[i])),
    { from: 43 },
  );
  S.dimX([6000, 12000].map(X), 30, ["6000"]);
  S.dimY([7875, 11850].map(Y), 37, ["3975"], { from: 43 });
  S.dimY([7800, 12000].map(Y), 32, ["4200"], {});
  const doorStops = [
    6075,
    ...doors
      .filter(({ room }) => ["2.06", "2.07"].includes(room?.id))
      .flatMap(({ a, b: e }) => [a, e]),
    11925,
  ];
  S.dimX(
    doorStops.map(X),
    Y(7560),
    doorStops.slice(1).map((x, i) => String(x - doorStops[i])),
    { from: Y(7680) },
  );
  S.viewTitle(
    26,
    236.6,
    "1",
    L("Plan grup sanitar și oficiu", "Toilets and kitchenette plan"),
    L("Scara 1:25", "Scale 1:25"),
  );
  scaleBar(S, 180, 236.8, 25, 2);
  northArrow(S, 274, 237, 2.8);

  /* Vedere desfășurată a peretelui D, 1:25 */
  const e = view(48, 391.5, 25, { ou: 6000 });
  const Z = (z) => e(0, z)[1];
  S.solid(e, 5850, 3500, 12150, 3700, { w: 0, step: 1.6 });
  S.poly([e(5850, 3700), e(12150, 3700)], { w: 0.5 });
  S.solid(e, 5850, 2950, 6150, 3500, { w: 0, step: 1.6 });
  S.solid(e, 11850, 2950, 12150, 3500, { w: 0, step: 1.6 });
  S.poly(
    [
      [6075, 2950],
      [6150, 2950],
      [6150, 3500],
      [11850, 3500],
      [11850, 2950],
      [11925, 2950],
    ].map((p) => e(...p)),
    { w: 0.5 },
  );
  for (const x of [6000, 9600, 12000])
    S.solid(e, x - 75, 0, x + 75, x === 9600 ? 3500 : 2950, { step: 1.2, fill: "#eceff3", w: 0.5 });
  for (const [a, b_] of [
    [6075, 9525],
    [9675, 11925],
  ])
    S.box(e, a, 2600, b_, 2650, { w: 0.3, c: "#4b5768", fill: "#eef1f5" });
  S.line(...e(5850, 0), ...e(12150, 0), { w: 0.7 });
  S.hatch(X(5850), Z(0), 252, 1.8, 1.6);
  // perete tehnic și obiecte, contur ușor
  S.box(e, 6640, 0, 9525, 1200, { w: 0.25, c: "#a9b3c0", fill: "#fafbfc" });
  S.line(...e(6640, 1200), ...e(6640, 2600), { w: 0.25, c: "#a9b3c0" });
  S.box(e, 9675, 0, 11050, 860, { w: 0.25, c: "#a9b3c0", fill: "#fafbfc" });
  S.box(e, 9675, 860, 11050, 900, { w: 0.35, c: "#7d8896", fill: "#e4e8ed" });
  S.path(`M${X(10500)} ${Z(900)}V${Z(1150)}h-3.4v1.4`, { w: 0.5, c: "#7d8896" });
  S.box(e, 11100, 150, 11700, 750, { w: 0.35, c: "#7d8896", fill: "#fff" });
  for (let x = 11150; x < 11700; x += 50)
    S.line(...e(x, 170), ...e(x, 730), { w: 0.1, c: "#7d8896" });
  const k = 1 / 25;
  for (const x of [7000, 7900]) {
    const [a, b_] = e(x - 180, 410);
    S.path(
      `M${a} ${b_}h${360 * k}v${60 * k}c0 ${170 * k} ${-60 * k} ${260 * k} ${-180 * k} ${260 * k}s${-180 * k} ${-90 * k} ${-180 * k} ${-260 * k}Z`,
      { w: 0.35, c: "#7d8896", fill: "#fff" },
    );
    S.box(e, x - 120, 980, x + 120, 1130, { w: 0.3, c: "#7d8896", fill: "#fff" });
    S.line(...e(x, 980), ...e(x, 1130), { w: 0.2, c: "#7d8896" });
  }
  for (const x of [8650, 9250]) {
    const [a, b_] = e(x - 250, 850);
    S.path(
      `M${a} ${b_}h${500 * k}v${50 * k}c0 ${90 * k} ${-90 * k} ${130 * k} ${-180 * k} ${130 * k}h${-140 * k}c${-90 * k} 0 ${-180 * k} ${-40 * k} ${-180 * k} ${-130 * k}Z`,
      { w: 0.35, c: "#7d8896", fill: "#fff" },
    );
    S.path(`M${X(x)} ${b_}v-3.4h2.6v1`, { w: 0.5, c: "#7d8896" });
    S.box(e, x - 220, 1250, x + 220, 1950, { w: 0.25, c: "#a9b3c0" });
  }
  // conducte
  const slope = (x) => (x <= 7900 ? 180 + (x - 6250) * 0.02 : 213 + (x - 7900) * 0.02);
  const drain = (x0, x1, d) =>
    S.poly(
      [
        e(x0, slope(x0) + d / 2),
        e(x1, slope(x1) + d / 2),
        e(x1, slope(x1) - d / 2),
        e(x0, slope(x0) - d / 2),
      ],
      { closed: true, w: 0.45, c: dr, fill: "#efe3d6" },
    );
  for (const x of [8650, 9250, 10500])
    S.box(e, x - 20, slope(x), x + 20, x === 10500 ? 700 : 560, {
      w: 0.35,
      c: dr,
      fill: "#efe3d6",
    });
  for (const x of [7000, 7900])
    S.circle(X(x), Z(slope(x) + 30), 2, { w: 0.4, c: dr, fill: "#efe3d6" });
  drain(7900, 10520, 50);
  drain(6250, 7990, 110);
  S.box(e, 6195, 0, 6305, 3500, { w: 0.45, c: dr, fill: "#efe3d6" });
  for (const x of [7560, 9450, 8300]) arrow(S, X(x), Z(slope(x)), -1, 0, dr, 1.5);
  S.line(X(6420), Z(0), X(6420), Z(3500), { w: 0.9, c: cw });
  S.line(X(6520), Z(0), X(6520), Z(3500), { w: 0.8, c: hw, dash: "3 .8" });
  S.line(X(6420), Z(600), X(10460), Z(600), { w: 0.7, c: cw });
  S.line(X(6520), Z(700), X(10540), Z(700), { w: 0.7, c: hw, dash: "3 .8" });
  for (const { x, kind } of fixtures) {
    S.line(X(x - 40), Z(600), X(x - 40), Z(kind === "wc" ? 980 : 800), { w: 0.5, c: cw });
    S.circle(X(x - 40), Z(600), 0.55, { w: 0, fill: cw });
    if (kind === "wc") continue;
    S.line(X(x + 40), Z(700), X(x + 40), Z(800), { w: 0.5, c: hw });
    S.circle(X(x + 40), Z(700), 0.55, { w: 0, fill: hw });
  }
  fixtures.forEach(({ id, x, kind }) =>
    S.text(X(x), Z(kind === "basin" ? 2010 : kind === "sink" ? 1230 : 1270), id, {
      a: "middle",
      b: true,
      h: 2.5,
    }),
  );
  for (const [x, id, text, c] of [
    [6250, "C1", "Ø110", dr],
    [6420, "AR1", "DN25", cw],
    [6520, "AC1", "DN20", hw],
  ]) {
    const i = ["C1", "AR1", "AC1"].indexOf(id);
    S.line(X(x), Z(3180 - i * 130), X(6800), Z(3180 - i * 130), { w: 0.18, c });
    S.circle(X(x), Z(3180 - i * 130), 0.4, { w: 0, fill: c });
    S.text(X(6830), Z(3180 - i * 130) + 0.9, `${id} · ${text}`, { c, b: true });
  }
  S.text(X(6900), Z(slope(6900)) + 0.8, "CM-01 · Ø110 · 2%", { c: dr, b: true, a: "middle" });
  S.text(X(8690), Z(330), "CM-02 · Ø50 · 2%", { c: dr, b: true, a: "start" });
  S.text(X(9860), Z(630), "AR-01 · Ø25", { c: cw, b: true, a: "middle", h: 1.6 });
  S.text(X(9860), Z(730), "AC-01 · Ø20", { c: hw, b: true, a: "middle", h: 1.6 });
  for (const [x, text] of [
    [6545, S.lev(180)],
    [7990, S.lev(213)],
    [10580, S.lev(265)],
  ])
    S.text(X(x), Z(text === S.lev(180) ? 60 : 60), `${ax} ${text}`, {
      c: dr,
      mask: "#fafbfc",
      h: 1.6,
    });
  S.dimY(
    [0, 600, 700, 1200, 2600, 3500, 3700].map(Z),
    38,
    ["600", "100", "500", "1400", "900", "200"],
    { from: 42 },
  );
  for (const z of [0, 2600, 3500]) S.level(300, Z(z), z, { len: 7, label: S.lev(z) });
  S.dimX([6250, 7900, 10500].map(X), Z(0) + 5.6, ["1650", "2600"], { from: Z(0) + 2.4 });
  S.viewTitle(
    26,
    403.6,
    "3",
    L("Vedere spre peretele de pe axa D", "Elevation of the wall on grid D"),
    L("Scara 1:25", "Scale 1:25"),
  );

  /* Detaliul ghenei, 1:10 */
  const g = view(322, 1347, 10, { ou: 6000 });
  S.solid(g, 5925, 11120, 6075, 11850, { step: 1.2, fill: "#eceff3" });
  S.solid(g, 5925, 11850, 6760, 12150, { step: 2, fill: "#e0e4ea", w: 0.6 });
  S.solid(g, 6000, 11800, 6200, 12150, { step: 1.4, w: 0.6 });
  S.box(g, 6640, 11180, 6665, 11850, { w: 0.4, fill: "#fff" });
  S.box(g, 6075, 11155, 6665, 11180, { w: 0.4, fill: "#fff" });
  band(
    S,
    g,
    [
      [6250, 11720],
      [6760, 11720],
    ],
    110,
    { c: dr, fill: "#efe3d6", w: 0.5, caps: [false, false], axis: true },
  );
  S.circle(...g(6250, 11700), 5.5, { w: 0.6, c: dr, fill: "#fff" });
  S.circle(...g(6250, 11700), 4.9, { w: 0.2, c: dr });
  S.poly([g(6420, 11560), g(6420, 11790), g(6760, 11790)], { w: 2.5, c: cw });
  S.poly([g(6420, 11560), g(6420, 11790), g(6760, 11790)], { w: 1.9, c: "#dceefa" });
  S.poly([g(6520, 11560), g(6520, 11755), g(6760, 11755)], { w: 2, c: hw });
  S.poly([g(6520, 11560), g(6520, 11755), g(6760, 11755)], { w: 1.4, c: "#fbe3e4" });
  S.circle(...g(6420, 11560), 1.6, { w: 0.5, c: cw, fill: "#fff" });
  S.circle(...g(6520, 11560), 1.25, { w: 0.5, c: hw, fill: "#fff" });
  S.circle(...g(6400, 11350), 6.25, { w: 0.5, c: COLOR.exhaust, fill: TINT.exhaust });
  S.lines(...g(6250, 11700), ["C1"], { a: "middle", c: dr });
  S.lines(...g(6400, 11350), ["VG-01", "Ø125"], { a: "middle", c: COLOR.exhaust, h: 1.6 });
  S.tag(...g(6420, 11560), ["AR1", "DN25"], { c: cw, prefer: 215, radii: [6, 8], dot: false });
  S.tag(...g(6520, 11560), ["AC1", "DN20"], { c: hw, prefer: 310, radii: [5, 7], dot: false });
  const gx = (x) => g(x, 0)[0];
  const gy = (y) => g(0, y)[1];
  S.dimX(
    [6075, 6250, 6400, 6420, 6520, 6640].map(gx).filter((_, i) => i !== 2),
    gy(11060),
    ["175", "170", "100", "120"],
    { from: gy(11140) },
  );
  S.dimY([11850, 11700, 11560, 11350, 11180].map(gy), gx(6760) + 6, ["150", "140", "210", "170"], {
    from: gx(6760) + 1,
    right: true,
  });
  S.viewTitle(316, 246.5, "2", L("Detaliu ghenă", "Shaft detail"), L("Scara 1:10", "Scale 1:10"));

  /* Tabele în zona din mijloc */
  const kinds = {
    wc: [L("Vas WC", "WC"), "Ø110", "✓", "–"],
    basin: [L("Lavoar", "Basin"), "Ø50", "✓", "✓"],
    sink: [L("Chiuvetă", "Sink"), "Ø50", "✓", "✓"],
  };
  const yes = L("da", "yes");
  S.table(308, 15, {
    title: L("Obiecte sanitare", "Sanitary fixtures"),
    head: 2,
    cols: [
      { t: L("Marcă", "Mark"), w: 14 },
      { t: L("Obiect", "Fixture"), w: 21 },
      { t: L("Încăpere", "Room"), w: 18 },
      { t: L("Rece|Ø25", "Cold|Ø25"), w: 12 },
      { t: L("Caldă|Ø20", "Hot|Ø20"), w: 13 },
      { t: L("Colector", "Drain to"), w: 23 },
    ],
    rows: fixtures.map(({ id, kind, room, x }) => [
      id,
      kinds[kind][0],
      room,
      yes,
      kinds[kind][3] === "✓" ? yes : "–",
      x <= 7900 ? "CM-01 Ø110" : "CM-02 Ø50",
    ]),
  });
  const length = (id) => S.num(runLength(byId(plumbingRuns, id)) / 1000, 2);
  S.table(308, 54, {
    title: L("Conducte, lungimi pe ax", "Pipes, centreline lengths"),
    cols: [
      { t: L("Tronson", "Run"), w: 18 },
      { t: L("Rol", "Service"), w: 40 },
      { t: L("Dim.", "Size"), w: 17 },
      { t: L("Lung., m", "Length, m"), w: 26, a: "end" },
    ],
    rows: [
      ["CM-01", L("Colector, 2%", "Drain, 2%"), "Ø110", length("CM-01")],
      ["CM-02", L("Colector, 2%", "Drain, 2%"), "Ø50", length("CM-02")],
      ["AR-01", L("Apă rece", "Cold water"), "Ø25", length("AR-01")],
      ["AC-01", L("Apă caldă", "Hot water"), "Ø20", length("AC-01")],
      ["C1", L("Coloană canalizare", "Drainage riser"), "Ø110", length("C1")],
      ["AR1", L("Coloană apă rece", "Cold water riser"), "DN25", length("AR1")],
      ["AC1", L("Coloană apă caldă", "Hot water riser"), "DN20", length("AC1")],
    ],
  });
  S.table(308, 100, {
    title: L("Căderi pe colectoare", "Drain falls"),
    head: 2,
    cols: [
      { t: L("Tronson", "Run"), w: 18 },
      { t: L("Lung.,|mm", "Length,|mm"), w: 18, a: "end" },
      { t: L("Pantă", "Fall"), w: 14, a: "end" },
      { t: L("Cădere,|mm", "Drop,|mm"), w: 17, a: "end" },
      { t: L("Ax sus,|m", "Upper|CL, m"), w: 17, a: "end" },
      { t: L("Ax jos,|m", "Lower|CL, m"), w: 17, a: "end" },
    ],
    rows: [
      ["CM-02", "2600", "2%", "52", S.lev(265), S.lev(213)],
      ["CM-01", "1650", "2%", "33", S.lev(213), S.lev(180)],
    ],
  });

  // racord CM-01 la C1, vedere laterală 1:5
  const c1 = view(344, 389, 5, { ou: 6250 });
  const cz = (z) => c1(0, z)[1];
  S.box(c1, 6195, 0, 6305, 620, { w: 0.5, c: dr, fill: "#efe3d6" });
  S.poly(
    [
      c1(6305, slope(6305) + 55),
      c1(6530, slope(6530) + 55),
      c1(6530, slope(6530) - 55),
      c1(6305, slope(6305) - 55),
    ],
    { w: 0.5, c: dr, fill: "#efe3d6" },
  );
  S.poly(
    [
      c1(6305, slope(6305) + 85),
      c1(6350, slope(6350) + 62),
      c1(6350, slope(6350) - 62),
      c1(6305, slope(6305) - 62),
    ],
    { closed: true, w: 0.5, c: dr, fill: "#e6d3bf" },
  );
  S.poly([c1(6170, slope(6170)), c1(6560, slope(6560))], { w: 0.18, c: dr, dash: "4 .8 .8 .8" });
  S.line(...c1(6250, -30), ...c1(6250, 650), { w: 0.18, c: dr, dash: "4 .8 .8 .8" });
  S.solid(c1, 6080, -40, 6195, 0, { w: 0, step: 1.4 });
  S.solid(c1, 6305, -40, 6560, 0, { w: 0, step: 1.4 });
  S.line(...c1(6080, 0), ...c1(6195, 0), { w: 0.6 });
  S.line(...c1(6305, 0), ...c1(6560, 0), { w: 0.6 });
  S.text(...c1(6320, 300), "CM-01 · Ø110", { c: dr, b: true });
  arrow(S, ...c1(6400, 268), -1, 0, dr, 1.8);
  S.text(...c1(6420, 264), "2%", { c: dr, b: true });
  S.text(...c1(6320, 560), "C1 · Ø110", { c: dr, b: true });
  S.dimY([0, 180].map(cz), 325, ["180"], { from: 332 });
  S.level(324, cz(180), 180, { dir: -1, len: 10, label: `${ax} ${S.lev(180)}` });
  S.viewTitle(
    318,
    403.6,
    "4",
    L("Racord CM-01 la coloana C1", "CM-01 connection to riser C1"),
    L("Scara 1:5", "Scale 1:5"),
  );

  /* Dreapta: legendă, schemă axonometrică, note */
  let y = S.legend(COL.x, 15, COL.w, [
    {
      label: L("Apă rece", "Cold water"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.7, c: cw }),
    },
    {
      label: L("Apă caldă", "Hot water"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.7, c: hw, dash: "3 .8" }),
    },
    {
      label: L("Canalizare, la scară, cu sensul pantei", "Drainage, to scale, with fall direction"),
      draw: (x, cy) => {
        S.rect(x - 7, cy - 1.5, 14, 3, { w: 0.4, c: dr, fill: "#efe3d6" });
        arrow(S, x, cy, -1, 0, dr, 1.4);
      },
    },
    {
      label: L("Racord de scurgere sub obiect", "Waste connection below fixture"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.9, c: dr, dash: "2 .8" }),
    },
    {
      label: L("Coloană", "Riser"),
      draw: (x, cy) => {
        S.circle(x - 4, cy, 2, { w: 0.5, c: dr });
        S.circle(x - 4, cy, 1.1, { w: 0.25, c: dr });
        S.circle(x + 1, cy, 0.9, { w: 0.5, c: cw });
        S.circle(x + 5, cy, 0.9, { w: 0.5, c: hw });
      },
    },
    {
      label: L("Coloană de ventilare VG-01", "Exhaust riser VG-01"),
      draw: (x, cy) => {
        S.rect(x - 2, cy - 2, 4, 4, { w: 0.3, c: COLOR.exhaust });
        S.line(x - 2, cy + 2, x + 2, cy - 2, { w: 0.2, c: COLOR.exhaust });
      },
    },
  ]);
  y = S.heading(
    COL.x,
    y + 5,
    COL.w,
    L("Schemă axonometrică, fără scară", "Axonometric diagram, not to scale"),
  );
  const iso = (x, dy, z) => [COL.x + 27 + (x - 6250) / 38 - dy / 22, y + 171 - z / 24 + dy / 32];
  const line = (pts, o) => {
    S.poly(
      pts.map((p) => iso(...p)),
      { ...o, w: o.w + 1.4, c: "#fff", dash: undefined },
    );
    S.poly(
      pts.map((p) => iso(...p)),
      { ...o, cap: o.dash ? undefined : "round" },
    );
  };
  const slab = (z) => {
    S.poly([iso(6000, 330, z), iso(10900, 330, z), iso(10900, -120, z), iso(6000, -120, z)], {
      closed: true,
      w: 0.18,
      c: "#9aa5b3",
      fill: "#f4f6f8",
    });
  };
  slab(0);
  slab(3500);
  S.text(...iso(10900, 330, 0).map((n_, i) => n_ + (i ? 3.4 : 0)), S.lev(0), {
    a: "end",
    c: "#5a6778",
  });
  S.text(...iso(10900, 330, 3500).map((n_, i) => n_ + (i ? 3.4 : 0)), S.lev(3500), {
    a: "end",
    c: "#5a6778",
  });
  const RX = [
    [6250, 0],
    [6470, -60],
    [6640, -60],
  ];
  line(
    [
      [RX[0][0], 0, -120],
      [RX[0][0], 0, 3750],
    ],
    { w: 1.5, c: dr },
  );
  line(
    [
      [RX[1][0], 0, -120],
      [RX[1][0], 0, 3750],
    ],
    { w: 0.8, c: cw },
  );
  line(
    [
      [RX[2][0], 0, -120],
      [RX[2][0], 0, 3750],
    ],
    { w: 0.8, c: hw, dash: "3 .8" },
  );
  for (const [x, up, c] of [
    [RX[0][0], false, dr],
    [RX[1][0], true, cw],
    [RX[2][0], true, hw],
  ]) {
    const [px, py] = iso(x, 0, 2700);
    arrow(S, px, py, 0, up ? -1 : 1, c, 1.8);
  }
  // Înălțimile sunt rărite ca racordurile să se citească: canalizare, apoi rece, apoi caldă.
  const [zd, zc, zh] = [(x) => 250 + (x - 6250) * 0.06, 900, 1250];
  line(
    [
      [10500, 0, zd(10500)],
      [7900, 0, zd(7900)],
    ],
    { w: 0.9, c: dr },
  );
  line(
    [
      [7900, 0, zd(7900)],
      [6250, 0, zd(6250)],
    ],
    { w: 1.5, c: dr },
  );
  line(
    [
      [RX[2][0], 0, zh],
      [10540, 0, zh],
    ],
    { w: 0.7, c: hw, dash: "3 .8" },
  );
  line(
    [
      [RX[1][0], 0, zc],
      [10460, 0, zc],
    ],
    { w: 0.7, c: cw },
  );
  for (const { id, kind, x } of fixtures) {
    const front = 230;
    line([[x, 0, zd(x)], [x, front, zd(x) + 20], ...(kind === "wc" ? [] : [[x, front, 620]])], {
      w: kind === "wc" ? 1.5 : 0.8,
      c: dr,
    });
    line(
      [
        [x - 60, 0, zc],
        [x - 60, front, zc],
        [x - 60, front, 1850],
      ],
      { w: 0.5, c: cw },
    );
    if (kind !== "wc")
      line(
        [
          [x + 110, 0, zh],
          [x + 110, front, zh],
          [x + 110, front, 1850],
        ],
        { w: 0.5, c: hw },
      );
    const [tx, ty] = iso(x, front, 1850);
    S.rect(tx - 4.6, ty - 4.4, 10, 4.4, { w: 0.35, fill: "#fff" });
    S.text(tx + 0.4, ty - 1.3, id, { a: "middle", b: true });
  }
  const isoTag = (p, rows, c, prefer, radii = [4, 6, 8, 11]) =>
    S.tag(...iso(...p), rows, { c, prefer, radii });
  for (const { points } of [
    {
      points: [
        [10500, 0, zd(10500)],
        [6250, 0, zd(6250)],
      ],
    },
  ]) {
    const [p, q] = points.map((pt) => iso(...pt));
    S.block(q[0], Math.min(p[1], q[1]) - 1, p[0], Math.max(p[1], q[1]) + 1, 3);
  }
  S.text(...iso(RX[0][0] - 90, 0, 3050), "C1 Ø110", { a: "end", b: true, c: dr });
  S.text(...iso(RX[2][0] + 90, 0, 3150), "AR1 DN25", { b: true, c: cw });
  S.text(...iso(RX[2][0] + 90, 0, 3010), "AC1 DN20", { b: true, c: hw });
  isoTag([7420, 0, zd(7420)], ["CM-01 Ø110 · 2%"], dr, 280);
  isoTag([9650, 0, zd(9650)], ["CM-02 Ø50 · 2%"], dr, 290);
  S.text(...iso(10640, 0, zc - 25), "AR-01 Ø25", { b: true, c: cw });
  S.text(...iso(10640, 0, zh - 25), "AC-01 Ø20", { b: true, c: hw });
  const ly = S.table(COL.x, y + 193, {
    title: L("Niveluri reale, ax", "Actual levels, centreline"),
    cols: [
      { t: L("Traseu", "Run"), w: 100 },
      { t: "m", w: 58, a: "end" },
    ],
    rows: [
      [L("AC-01, apă caldă", "AC-01, hot water"), S.lev(700)],
      [L("AR-01, apă rece", "AR-01, cold water"), S.lev(600)],
      [L("CM-02, la SP1", "CM-02, at SP1"), S.lev(265)],
      [L("CM-01, la WC2", "CM-01, at WC2"), S.lev(213)],
      [L("CM-01, la coloana C1", "CM-01, at riser C1"), S.lev(180)],
    ],
  });
  S.notes(COL.x, ly + 8, COL.w, [
    L(
      "Colectoarele au panta de 2% spre coloana C1. Nivelurile sunt date în axul conductei.",
      "Drains fall 2% towards riser C1. Levels are given at pipe centreline.",
    ),
    L(
      "În plan, AR-01 și AC-01 sunt desenate alăturat ca să se vadă amândouă; în realitate sunt una deasupra celeilalte.",
      "On plan, AR-01 and AC-01 are drawn side by side so both can be read; they actually run one above the other.",
    ),
    L(
      "Racordurile obiectelor, sifoanele, robineții, peretele tehnic, cabinele și ghena sunt indicative, completate doar în desen.",
      "Fixture connections, traps, valves, the service wall, cubicles and shaft are indicative and added on the drawing only.",
    ),
    L(
      "În schemă, distanțele pe verticală între conducte sunt mărite pentru lizibilitate.",
      "In the diagram, vertical spacing between pipes is enlarged for legibility.",
    ),
    L(
      "Debitele de calcul și dimensionarea revin proiectantului de specialitate.",
      "Design flows and sizing belong to the discipline engineer.",
    ),
  ]);
  return S;
}

/* ---------- AR-01: plan CAD pe fundal închis ---------- */

export function cadSheet(lang) {
  const P = {
    wall: "#f4f6f8",
    column: "#ffd23f",
    door: "#58d68d",
    window: "#4fd3e8",
    furniture: "#6b7684",
    beam: "#8d7bd6",
    axis: "#e35d5d",
    dim: "#e58adf",
    text: "#f0b26b",
  };
  const S = new Sheet({
    lang,
    theme: {
      wall: P.wall,
      wallFill: "#28323e",
      column: P.column,
      door: P.door,
      window: P.window,
      furniture: P.furniture,
      beam: P.beam,
      axis: P.axis,
      dim: P.dim,
      room: P.text,
      tagFill: "#0e141b",
    },
  });
  const L = (ro, en) => S.L(ro, en);
  const v = view(27, 152, 100);
  S.add(`<g stroke-width=".3">`);
  axisGrid(S, v, { top: 9, left: 7, r: 3.4 });
  architecture(S, v, { heavy: 1.1 });
  const xs = axes.x.map(({ at }) => v(at, 0)[0]);
  const ys = axes.y.map(({ at }) => v(0, at)[1]);
  const h = 2;
  S.dimX(xs, 25, ["6000", "6000", "6000"], { from: 28, h });
  S.dimX([xs[0], xs.at(-1)], 18.6, ["18000"], { from: 25, h });
  S.dimY(ys, 21.5, ["5400", "2400", "4200"], { from: 24, h });
  S.dimY([ys[0], ys.at(-1)], 15, ["12000"], { from: 21.5, h });
  const south = walls[0].openings.flatMap((o) => [o.at - o.width / 2, o.at + o.width / 2]);
  const stops = [0, ...south, 18000];
  S.dimX(
    stops.map((x) => v(x, 0)[0]),
    161,
    stops.slice(1).map((x, i) => String(x - stops[i])),
    { from: 155.5, below: true },
  );
  for (const room of rooms) {
    const at = {
      2.01: [3000, 3900],
      2.02: [9000, 3900],
      2.03: [15000, 4400],
      2.04: [9000, 6600],
      2.05: [3000, 10000],
      2.06: [7600, 9400],
      2.07: [10800, 10500],
      2.08: [15000, 8900],
    }[room.id];
    const [x, y] = v(...at);
    const rows =
      room.id === "2.04"
        ? [`${room.id}  ${room.name[lang]}  ${S.num(roomArea(room), 1)} m²`]
        : [room.id, room.name[lang], `${S.num(roomArea(room), 1)} m²`];
    const w = Math.max(...rows.map((r, i) => textWidth(r, h, i === 0))) + 2;
    S.rect(x - w / 2, y - rows.length * 1.8, w, rows.length * 3.6, { w: 0, fill: "#0e141b" });
    S.lines(x, y, rows, { a: "middle", c: P.text, h, gap: 1.5 });
  }
  S.add("</g>");
  const x = 217;
  const width = 47;
  S.text(x, 14, L("Straturi", "Layers"), { h: 3.2, b: true, c: "#fff" });
  const cols = [x, x + 31.5, x + width];
  S.text(cols[0], 21, L("Nume, culoare", "Name, colour"), { h: 1.7, c: "#9aa7b5" });
  S.text(cols[2], 21, L("Grosime, mm", "Weight, mm"), { h: 1.7, c: "#9aa7b5", a: "end" });
  S.line(x, 23, x + width, 23, { w: 0.25, c: "#5a6778" });
  const layers = [
    [L("A-PERETI", "A-WALL"), P.wall, 0.5],
    [L("A-STALPI", "A-COLS"), P.column, 0.5],
    [L("A-USI", "A-DOOR"), P.door, 0.35],
    [L("A-FERESTRE", "A-GLAZ"), P.window, 0.25],
    [L("A-MOBILIER", "A-FURN"), P.furniture, 0.13],
    [L("A-GRINZI", "A-BEAM"), P.beam, 0.13],
    [L("A-AXE", "A-GRID"), P.axis, 0.13],
    [L("A-COTE", "A-DIMS"), P.dim, 0.18],
    [L("A-TEXT", "A-TEXT"), P.text, 0.18],
  ];
  layers.forEach(([name, c, w], i) => {
    const y = 30.5 + i * 9;
    S.rect(x, y - 3, 3.6, 3.6, { w: 0, fill: c });
    S.text(x + 6, y, name, { h: 2.1, c: "#e8edf2" });
    S.text(x + width, y, S.num(w, 2), { h: 2.1, c: "#e8edf2", a: "end" });
    S.line(x, y + 3, x + width, y + 3, {
      w: w * 1.6,
      c,
      dash:
        name.endsWith("AXE") || name.endsWith("GRID")
          ? "6 1 .8 1"
          : /GRINZI|BEAM/.test(name)
            ? "2 1"
            : undefined,
    });
  });
  northArrow(S, x + 5.5, 131, 5, "#e8edf2");
  scaleBar(S, x + 17, 134, 100, 3, "#e8edf2");
  const rows = S.wrap(
    L(
      "Mostră demonstrativă. Clădire fictivă. Nu se folosește la execuție.",
      "Demonstration sample. Fictional building. Not for construction.",
    ),
    width,
    1.8,
  );
  rows.forEach((r, i) => S.text(x, 146 + i * 3.4, r, { h: 1.8, c: "#9aa7b5" }));
  S.text(x, 161, "NOD BIM", { h: 3, b: true, c: "#fff" });
  S.text(27, 172.5, L("Plan etaj 2, arhitectură", "Level 2 plan, architecture"), {
    h: 2.8,
    b: true,
    c: "#fff",
  });
  S.text(27, 176.8, L("Desenat la scara 1:100, cote în mm", "Drawn at 1:100, dimensions in mm"), {
    h: 1.8,
    c: "#9aa7b5",
  });
  return S;
}
