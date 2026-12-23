/** Conținutul planșelor de plan: ventilare, încălzire, electrice, sprinklere. */
import {
  airVelocity,
  equipment,
  exhaustRuns,
  heatingRuns,
  levels,
  manifold,
  radiators,
  returnRuns,
  rooms,
  segments,
  sprinklerRuns,
  supplyRuns,
  terminals,
  trayRuns,
} from "../src/lib/demo-building.ts";
import {
  COL,
  COLOR,
  INK,
  Sheet,
  TINT,
  architecture,
  arrow,
  axonometry,
  band,
  doors,
  frame,
  northArrow,
  oblique,
  pipe,
  planBase,
  planParts,
  roomArea,
  roomFaces,
  roomTag,
  runLength,
  scaleBar,
  view,
} from "./demo-sheets-lib.mjs";
import { cadSheet, coordinationSheet, plumbingSheet } from "./demo-sheets-details.mjs";

const round = (size) => "d" in size;
const byId = (runs, id) => runs.find((run) => run.id === id);
const PLAN_AREA = [44, 44, 408, 288];

function start(lang, meta) {
  const S = new Sheet({ lang });
  frame(S, { ...meta, title: meta.title[lang] });
  return S;
}

/** Titlul planului, scara grafică și nordul, sub planul la 1:50. */
function planFooter(S, title) {
  S.viewTitle(46, 303.4, "1", title, S.L("Scara 1:50", "Scale 1:50"));
  scaleBar(S, 300, 303.6, 50, 5);
  northArrow(S, 283, 304, 3.4);
}

function sectionMark(S, x, y, dx, dy, label) {
  S.circle(x, y, 2.6, { w: 0.35, fill: "#fff" });
  arrow(S, x + dx * 3.4, y + dy * 3.4, dx, dy, INK, 1.8);
  S.text(x, y + 0.9, label, { a: "middle", b: true });
}

/* ---------- HV-01 ---------- */

function ventilation(lang) {
  const S = start(lang, {
    code: "HV-01",
    no: 2,
    scale: "1:50",
    title: { ro: "Ventilare. Plan etaj 2", en: "Ventilation. Level 2 plan" },
  });
  const L = (ro, en) => S.L(ro, en);
  const v = planBase(S);
  const bod = L("c.i.", "BOD");
  const low = (run, z = planParts(run).flat[0][0][2]) =>
    `${bod} ${S.lev(z - (round(run.size) ? run.size.d : run.size.h) / 2)}`;
  const flow = (run) => `${run.flow} m³/h`;
  const style = (system) => ({ c: COLOR[system], fill: TINT[system] });

  // CTA
  const ahu = equipment[0];
  S.box(v, ahu.min[0], ahu.min[1], ahu.max[0], ahu.max[1], { w: 0.6, fill: "#f3f5f8" });
  S.blockModel(v, ahu.min[0], ahu.min[1], ahu.max[0], ahu.max[1], 6);

  // Canalele principale: la fiecare nod secțiunea se schimbă printr-o reducție de 300 mm.
  const trunk = (runs, system, insulation) => {
    const o = style(system);
    runs.forEach((run, i) => {
      const next = runs[i + 1];
      const pts = planParts(run).flat[0].map(([x, y]) => [x, y]);
      const dir = system === "supply" ? 1 : -1;
      const isSupply = system === "supply";
      // Introducere: reducția după ramificație. Evacuare: reducția înainte de racord.
      const [before, after] = isSupply ? [150, 450] : [-450, -150]; // pe sensul aerului
      const mainEnd =
        run.id === "VE-03"
          ? pts.at(-1)
          : [pts.at(-1)[0] + dir * (next ? before : 100), pts.at(-1)[1]];
      const line = [...pts.slice(0, -1), mainEnd];
      if (i) line[0] = [line[0][0] + dir * after, line[0][1]];
      if (run.id === "VE-01") line[0] = [line[0][0], line[0][1]];
      if (run.id === "VI-01") line[0] = [line[0][0], line[0][1] + 80];
      if (run.id === "VE-03") line[line.length - 1] = [mainEnd[0], mainEnd[1] + 80];
      band(S, v, line, run.size.w, { ...o, R: 600, insulation, caps: [!i, !next], w: 0.45 });
      if (next) {
        const [x, y] = pts.at(-1);
        const [a, b] = [x + dir * before, x + dir * after];
        const [p, q] = [run.size.w / 2, next.size.w / 2];
        S.poly([v(a, y + p), v(b, y + q), v(b, y - q), v(a, y - p)], {
          closed: true,
          w: 0.45,
          ...o,
        });
      }
    });
  };
  trunk(supplyRuns.slice(0, 4), "supply", supplyRuns[0].insulation);
  trunk(returnRuns.slice(0, 3), "return");

  const cross = (x, y, w, h, c, both) => {
    S.box(v, x - w / 2, y - h / 2, x + w / 2, y + h / 2, { w: 0.35, c, fill: "#fff" });
    S.line(...v(x - w / 2, y - h / 2), ...v(x + w / 2, y + h / 2), { w: 0.25, c });
    if (both) S.line(...v(x - w / 2, y + h / 2), ...v(x + w / 2, y - h / 2), { w: 0.25, c });
  };
  cross(900, 9500, 600, 160, COLOR.supply, true);
  cross(2000, 9500, 600, 160, COLOR.return, false);

  const tube = (system, pts, d, o = {}) =>
    band(S, v, pts, d, { ...style(system), R: d, axis: true, w: 0.35, ...o });
  const drop = (system, x, y, d) =>
    S.circle(...v(x, y), (d / 2) * v.k, { w: 0.35, c: COLOR[system], fill: "#fff" });
  const shoe = (x, face, d) =>
    S.poly(
      [
        v(x - d / 2 - 60, face),
        v(x - d / 2, face - 130),
        v(x + d / 2, face - 130),
        v(x + d / 2 + 60, face),
      ],
      {
        w: 0.35,
        ...style("supply"),
      },
    );

  // Introducere în birourile de sud: ramura din canalul principal, apoi teu spre două anemostate.
  for (const i of [1, 2, 3]) {
    const main = byId(supplyRuns, `VI-1${i}`);
    const [a, b] = ["a", "b"].map((s) => byId(supplyRuns, `VI-1${i}${s}`));
    const [x, y] = main.points[0];
    const face = y - supplyRuns[i - 1].size.w / 2;
    tube(
      "supply",
      [
        [a.points[1][0], 2700],
        [b.points[1][0], 2700],
      ],
      a.size.d,
      { caps: [false, false] },
    );
    tube(
      "supply",
      [
        [x, face - 130],
        [x, 2700 + a.size.d / 2],
      ],
      main.size.d,
      { caps: [true, false] },
    );
    shoe(x, face, main.size.d);
  }
  // Exhaust
  const vg = exhaustRuns[0];
  tube(
    "exhaust",
    planParts(vg).flat[0].map(([x, y]) => [x, y]),
    vg.size.d,
  );
  cross(6400, 11350, 125, 125, COLOR.exhaust, true);
  // 2.08
  const va = byId(supplyRuns, "VI-14");
  tube(
    "supply",
    [
      [13500, 9900],
      [16500, 9900],
    ],
    160,
    { caps: [false, false] },
  );
  tube(
    "supply",
    [
      [15600, 8400],
      [15600, 9820],
    ],
    200,
    { caps: [true, false] },
  );
  // Traversările de la +3,120, deasupra canalelor principale
  const over = (system, pts, d) => tube(system, pts, d, { gap: 40 });
  over(
    "supply",
    [
      [15600, 5950],
      [15600, 8400],
    ],
    va.size.d,
  );
  drop("supply", 15600, 5950, 200);
  drop("supply", 15600, 8400, 200);
  for (const run of returnRuns.slice(3, 6)) {
    const [x, y] = run.points[1];
    over(
      "return",
      [
        [x, y],
        [x, 6700],
      ],
      run.size.d,
    );
    drop("return", x, 6700, run.size.d);
  }
  over(
    "return",
    [
      [15000, 8250],
      [15000, 6830],
    ],
    200,
  );

  // Piese terminale
  const kinds = {
    diffuser: ["supply", 600],
    grille: ["return", 600],
    valve: ["exhaust", 200],
  };
  const symbol = (kind, x, y, k) => {
    const [system, size] = kinds[kind];
    const c = COLOR[system];
    const s = (size / 2) * k;
    if (kind === "valve") {
      S.circle(x, y, s, { w: 0.35, c, fill: "#fff" });
      S.circle(x, y, s * 0.5, { w: 0.25, c });
      return;
    }
    S.rect(x - s, y - s, 2 * s, 2 * s, { w: 0.4, c, fill: "#fff" });
    if (kind === "diffuser") {
      for (const f of [0.72, 0.44])
        S.rect(x - s * f, y - s * f, 2 * s * f, 2 * s * f, { w: 0.18, c });
      S.line(x - s, y - s, x + s, y + s, { w: 0.18, c });
      S.line(x - s, y + s, x + s, y - s, { w: 0.18, c });
    } else
      for (let i = 1; i < 8; i++)
        S.line(x - s + (i * s) / 4, y - s, x - s + (i * s) / 4, y + s, { w: 0.18, c });
  };
  const air = terminals.filter(({ kind }) => kinds[kind]);
  for (const { kind, at } of air) {
    const [x, y] = v(...at);
    symbol(kind, x, y, v.k);
    const s = (kinds[kind][1] / 2) * v.k;
    S.block(x - s, y - s, x + s, y + s, 8);
    const c = COLOR[kinds[kind][0]];
    if (kind === "diffuser")
      for (const [dx, dy] of [
        [0, 1],
        [0, -1],
      ]) {
        arrow(S, x + dx * (s + 3), y + dy * (s + 3), dx, dy, c, 1.3);
        S.line(x, y + dy * (s + 0.8), x, y + dy * (s + 2.6), { w: 0.25, c });
        S.block(x - 1, y + dy * s, x + 1, y + dy * (s + 4.5), 4);
      }
  }
  // Sensul aerului în canale
  for (const [x, y, dx, dy, s] of [
    [900, 7350, 0, 1, "supply"],
    [4000, 5950, 1, 0, "supply"],
    [7600, 5950, 1, 0, "supply"],
    [13650, 5950, 1, 0, "supply"],
    [2000, 7350, 0, -1, "return"],
    [4200, 6700, -1, 0, "return"],
    [8300, 6700, -1, 0, "return"],
    [13900, 6700, -1, 0, "return"],
  ])
    arrow(S, ...v(x, y), dx, dy, COLOR[s], 2);

  // Marcaje de secțiune
  sectionMark(S, 41, v(0, 8500)[1], 0, -1, "2");
  sectionMark(S, v(6000, 0)[0] - 4.5, v(0, 8500)[1], 0, -1, "2");
  S.block(v(5700, 0)[0], v(0, 8800)[1], v(6000, 0)[0], v(0, 8200)[1], 5);
  sectionMark(S, v(9000, 0)[0] + 5.5, v(0, 4500)[1], -1, 0, "3");
  sectionMark(S, v(9000, 0)[0] + 5.5, v(0, 7500)[1], -1, 0, "3");
  for (const y of [4500, 7500]) S.blockModel(v, 8900, y - 150, 9450, y + 150, 20);

  // Etichete în canale
  const inDuct = (x, y, run, rot = 0) =>
    S.lines(...v(x, y), [`${run.size.w}×${run.size.h} · ${run.flow} m³/h`, low(run)], {
      a: "middle",
      c: COLOR[run.system],
      rot,
    });
  inDuct(900, 8350, supplyRuns[0], 1);
  inDuct(2000, 8350, returnRuns[2], 1);
  inDuct(5800, 5950, supplyRuns[1]);
  inDuct(11700, 5950, supplyRuns[2]);
  inDuct(6200, 6700, returnRuns[1]);
  inDuct(11700, 6700, returnRuns[0]);

  const within = PLAN_AREA;
  for (const room of rooms.filter(({ id }) => id !== "2.04"))
    roomTag(
      S,
      v,
      room,
      [
        ...(room.supply ? [`${L("Intr.", "Sup.")} ${room.supply} m³/h`] : []),
        ...(room.extract ? [`${L("Evac.", "Ext.")} ${room.extract} m³/h`] : []),
      ],
      {
        2.01: [900, 3900],
        2.02: [6900, 3900],
        2.03: [12900, 3900],
        2.05: [4400, 9900],
        2.06: [7500, 8900],
        2.07: [11300, 8700],
        2.08: [13100, 11200],
      }[room.id],
    );
  roomTag(S, v, rooms[3], [], [17200, 6600]);

  const tag = (x, y, rows, system, o = {}) =>
    S.tag(...v(x, y), rows, { c: COLOR[system], within, ...o });
  for (const { kind, at, flow: q } of air) {
    const [system, size] = kinds[kind];
    const run = [...supplyRuns, ...returnRuns, ...exhaustRuns].find(({ points }) =>
      [points[0], points.at(-1)].some(
        (p) => p[0] === at[0] && p[1] === at[1] && p[2] === levels.ceiling,
      ),
    );
    tag(
      at[0] + size / 2,
      at[1] - size / 4,
      [`${q} m³/h`, `${{ diffuser: "DA", grille: "GE", valve: "VV" }[kind]} Ø${run.size.d}`],
      system,
      { prefer: 340 },
    );
  }
  for (const i of [1, 2, 3]) {
    const main = byId(supplyRuns, `VI-1${i}`);
    tag(
      main.points[0][0] + main.size.d / 2,
      3900,
      [`${main.label} · ${flow(main)}`, low(main)],
      "supply",
      { prefer: 0 },
    );
    const b = byId(supplyRuns, `VI-1${i}b`);
    tag(b.points[0][0] + 900, 2700 - b.size.d / 2, [`${b.label} · ${flow(b)}`, low(b)], "supply", {
      prefer: 290,
    });
    const back = byId(returnRuns, `VE-1${i}`);
    tag(
      back.points[0][0] + back.size.d / 2,
      5320,
      [`${back.label} · ${flow(back)}`, low(back, back.points[1][2])],
      "return",
      { prefer: 20 },
    );
  }
  const r14 = byId(returnRuns, "VE-14");
  tag(15000 - 100, 7950, [`${r14.label} · ${flow(r14)}`, low(r14, 3120)], "return", {
    prefer: 180,
  });
  tag(15700, 7450, [`${va.label} · ${flow(va)}`, low(va, 3120)], "supply", { prefer: 0 });
  tag(15700, 9200, [`${va.label} · ${flow(va)}`, low(va, 2800)], "supply", { prefer: 0 });
  const v14a = byId(supplyRuns, "VI-14a");
  tag(14600, 9980, [`${v14a.label} · ${flow(v14a)}`, low(v14a)], "supply", { prefer: 90 });
  const v4 = supplyRuns[3];
  tag(15100, 5850, [`${v4.size.w}×${v4.size.h} · ${flow(v4)}`, low(v4)], "supply", { prefer: 300 });
  tag(7300, 10260, [`Ø125 · ${flow(vg)}`, low(vg, 2800)], "exhaust", { prefer: 90 });
  tag(9900, 10260, ["Ø125 · 50 m³/h", low(vg, 2800)], "exhaust", { prefer: 90 });
  tag(6400, 11350, ["VG-01 · Ø125", L("spre acoperiș", "to roof")], "exhaust", { prefer: 30 });
  tag(
    2700,
    9850,
    ["CTA-01", `${L("intr.", "sup.")} 1400 / ${L("evac.", "ext.")} 1250 m³/h`],
    "none",
    { c: INK, prefer: 60 },
  );
  planFooter(S, L("Plan ventilare, etaj 2", "Ventilation plan, level 2"));

  /* Secțiunea 2–2 prin camera tehnică, 1:50 */
  const s = view(46, 390, 50);
  sectionShell(S, s);
  S.box(s, 500, 200, 2900, 1200, { w: 0.6, fill: "#f3f5f8" });
  S.box(s, 500, 0, 2900, 200, { w: 0.25 });
  S.line(...s(1450, 200), ...s(1450, 1200), { w: 0.25 });
  S.line(...s(2550, 200), ...s(2550, 1200), { w: 0.25 });
  S.lines(...s(2000, 700), ["CTA-01", "1400 m³/h"], { a: "middle" });
  for (const [x, system] of [
    [900, "supply"],
    [2000, "return"],
  ]) {
    S.box(s, x - 300, 1200, x + 300, 2720, { w: 0.4, c: COLOR[system], fill: TINT[system] });
    cutDuct(S, s, x, 2800, 600, 160, system, system === "supply" ? 30 : 0);
    arrow(S, ...s(x, 1700), 0, system === "supply" ? -1 : 1, COLOR[system], 1.8);
  }
  S.box(s, 5500, 200, 5900, 2000, { w: 0.5, fill: "#fff" });
  S.lines(...s(5700, 1100), ["TE-01"], { a: "middle", rot: 1 });
  S.line(...s(1500, 3150), ...s(4500, 3150), { w: 0.5, c: COLOR.sprinkler });
  S.circle(...s(5000, 2870), 0.8, { w: 0.35, c: COLOR.sprinkler, fill: "#fff" });
  for (const x of [1500, 4500]) {
    S.line(...s(x, 3150), ...s(x, 2600), { w: 0.4, c: COLOR.sprinkler });
    S.circle(...s(x, 2585), 0.5, { w: 0, fill: COLOR.sprinkler });
  }
  S.tag(...s(1200, 2100), [`VI-01 · 600×160`, `1400 m³/h`], {
    c: COLOR.supply,
    prefer: 0,
    radii: [28],
    h: 1.8,
  });
  S.tag(...s(2300, 1700), ["VE-03 · 600×160", "1250 m³/h"], {
    c: COLOR.return,
    prefer: 0,
    radii: [8],
  });
  S.text(...s(3500, 3230), "DN25", { c: COLOR.sprinkler });
  for (const z of [0, 1200, 2600, 2950, 3700]) S.level(s(6350, 0)[0], s(0, z)[1], z, { len: 12 });
  S.dimX(
    [0, 900, 2000, 6000].map((x) => s(x, 0)[0]),
    s(0, 0)[1] + 6.4,
    ["900", "1100", "4000"],
  );
  S.viewTitle(
    46,
    402.4,
    "2",
    L("Secțiune 2–2, camera tehnică", "Section 2–2, plant room"),
    L("Scara 1:50", "Scale 1:50"),
  );

  /* Secțiunea 3–3: traversarea evacuării peste introducere, 1:20 */
  const q = view(208, 509.5, 20, { ou: 4500 });
  crossingSection(S, q);
  S.viewTitle(
    208,
    402.4,
    "3",
    L("Secțiune 3–3, traversarea VE-12 peste VI-03", "Section 3–3, VE-12 crossing above VI-03"),
    L("Scara 1:20", "Scale 1:20"),
  );

  /* Coloana din dreapta */
  let y = S.legend(COL.x, 15, COL.w, [
    {
      label: L("Introducere, canal izolat 30 mm", "Supply duct, 30 mm insulation"),
      draw: (x, cy) => legendDuct(S, x, cy, "supply", true),
    },
    {
      label: L("Evacuare spre CTA", "Extract to AHU"),
      draw: (x, cy) => legendDuct(S, x, cy, "return"),
    },
    {
      label: L("Evacuare grup sanitar, oficiu", "Toilet and kitchenette exhaust"),
      draw: (x, cy) => legendDuct(S, x, cy, "exhaust"),
    },
    {
      label: L("Canal vertical, urcă sau coboară", "Vertical duct, rises or drops"),
      draw: (x, cy) => {
        S.circle(x - 3, cy, 1.8, { w: 0.35, c: COLOR.supply });
        S.rect(x + 0.5, cy - 1.2, 6, 2.4, { w: 0.35, c: COLOR.supply });
        S.line(x + 0.5, cy - 1.2, x + 6.5, cy + 1.2, { w: 0.25, c: COLOR.supply });
        S.line(x + 0.5, cy + 1.2, x + 6.5, cy - 1.2, { w: 0.25, c: COLOR.supply });
      },
    },
    {
      label: L("Sensul aerului", "Airflow direction"),
      draw: (x, cy) => {
        arrow(S, x - 3, cy, 1, 0, COLOR.supply, 2);
        arrow(S, x + 3, cy, -1, 0, COLOR.return, 2);
      },
    },
    {
      label: L("DA: anemostat 600×600", "DA: ceiling diffuser 600×600"),
      draw: (x, cy) => symbol("diffuser", x, cy, 0.008),
    },
    {
      label: L("GE: grilă de evacuare 600×600", "GE: extract grille 600×600"),
      draw: (x, cy) => symbol("grille", x, cy, 0.008),
    },
    {
      label: L("VV: valvă de evacuare", "VV: exhaust valve"),
      draw: (x, cy) => symbol("valve", x, cy, 0.02),
    },
    {
      label: L("Secțiune, sensul privirii", "Section, viewing direction"),
      draw: (x, cy) => sectionMark(S, x, cy + 0.8, 0, -1, "2"),
    },
    {
      label: L("Grindă peste etaj, contur ascuns", "Beam above, hidden outline"),
      draw: (x, cy) => S.rect(x - 7, cy - 1.5, 14, 3, { w: 0.18, c: "#8a95a3", dash: "2 1" }),
    },
  ]);

  const net = (list) => list.reduce((sum, room) => sum + (room ?? 0), 0);
  y = S.table(COL.x, y + 4, {
    title: L("Bilanț de aer pe încăperi", "Room air balance"),
    total: true,
    cols: [
      { t: L("Nr.", "No."), w: 14 },
      { t: L("Încăpere", "Room"), w: 40 },
      { t: L("Arie, m²", "Area, m²"), w: 22, a: "end" },
      { t: L("Introducere, m³/h", "Supply, m³/h"), w: 32, a: "end" },
      { t: L("Evacuare, m³/h", "Extract, m³/h"), w: 28, a: "end" },
      { t: L("Dif.", "Diff."), w: 22, a: "end" },
    ],
    rows: [
      ...rooms
        .filter((r) => r.supply || r.extract)
        .map((r) => {
          const d = (r.supply ?? 0) - (r.extract ?? 0);
          return [
            r.id,
            r.name[lang],
            S.num(roomArea(r), 1),
            String(r.supply ?? "–"),
            String(r.extract ?? "–"),
            (d < 0 ? "−" : "+") + Math.abs(d),
          ];
        }),
      [
        "",
        "Total",
        "",
        String(net(rooms.map((r) => r.supply))),
        String(net(rooms.map((r) => r.extract))),
        "0",
      ],
    ],
  });

  const vgSplit = [
    { ...vg, flow: 50, points: [vg.points[0], vg.points[1], [8400, 10200, 2800]] },
    { ...vg, points: [[8400, 10200, 2800], ...vg.points.slice(2)] },
    exhaustRuns[1],
  ];
  const groups = new Map();
  for (const run of [...supplyRuns, ...returnRuns, ...vgSplit]) {
    const key = [run.system, run.label, run.flow].join();
    const g = groups.get(key) ?? { run, count: 0, length: 0 };
    g.count++;
    g.length += runLength(run);
    groups.set(key, g);
  }
  const names = {
    supply: L("Introducere", "Supply"),
    return: L("Evacuare", "Extract"),
    exhaust: L("Ev. sanitar", "Toilet exh."),
  };
  y = S.table(COL.x, y + 5, {
    title: L(
      "Canale: secțiuni, debite, viteze și lungimi pe ax",
      "Ducts: sizes, flows, velocities and centreline lengths",
    ),
    cols: [
      { t: L("Sistem", "System"), w: 30 },
      { t: L("Secțiune, mm", "Size, mm"), w: 28 },
      { t: L("Debit, m³/h", "Flow, m³/h"), w: 28, a: "end" },
      { t: L("Viteză, m/s", "Velocity, m/s"), w: 28, a: "end" },
      { t: L("Buc.", "Qty"), w: 16, a: "end" },
      { t: L("Lungime, m", "Length, m"), w: 28, a: "end" },
    ],
    rows: [...groups.values()].map(({ run, count, length }) => [
      names[run.system],
      run.label,
      String(run.flow),
      S.num(airVelocity(run), 2),
      String(count),
      S.num(length / 1000, 1),
    ]),
  });
  const count = (kind, d) => air.filter((t) => t.kind === kind && (!d || t.flow === d)).length;
  y = S.table(COL.x, y + 5, {
    title: L("Echipamente și piese terminale", "Equipment and terminals"),
    cols: [
      { t: L("Marcă", "Mark"), w: 20 },
      { t: L("Denumire", "Description"), w: 90 },
      { t: L("Debit, m³/h", "Flow, m³/h"), w: 32, a: "end" },
      { t: L("Buc.", "Qty"), w: 16, a: "end" },
    ],
    rows: [
      [
        "CTA-01",
        L(
          "Centrală de tratare a aerului, 2400×1000×1000 mm",
          "Air handling unit, 2400×1000×1000 mm",
        ),
        "1400 / 1250",
        "1",
      ],
      [
        "DA Ø200",
        L("Anemostat 600×600, racord Ø200", "Diffuser 600×600, Ø200 neck"),
        "300",
        String(count("diffuser", 300)),
      ],
      [
        "DA Ø160",
        L("Anemostat 600×600, racord Ø160", "Diffuser 600×600, Ø160 neck"),
        "125 / 150",
        String(count("diffuser", 125) + count("diffuser", 150)),
      ],
      [
        "GE",
        L(
          "Grilă de evacuare 600×600, racord Ø200 / Ø250",
          "Extract grille 600×600, Ø200 / Ø250 neck",
        ),
        "225–550",
        String(count("grille")),
      ],
      [
        "VV Ø125",
        L("Valvă circulară de evacuare", "Circular exhaust valve"),
        "50 / 100",
        String(count("valve")),
      ],
    ],
  });
  S.notes(COL.x, y + 5, COL.w, [
    L(
      "c.i.: cota inferioară a canalului, fără izolație, față de pardoseala finită a etajului (±0,000).",
      "BOD: bottom of duct, without insulation, from the finished floor of this level (±0.000).",
    ),
    L(
      "Racordurile CTA la exterior, clapetele, atenuatoarele și ventilatorul VG-01 nu sunt modelate.",
      "AHU outdoor connections, dampers, silencers and the VG-01 fan are not modelled.",
    ),
    L("Mobilierul și cabinele sunt orientative.", "Furniture and cubicles are indicative."),
  ]);
  const ay = S.heading(
    COL.x,
    262,
    COL.w,
    L(
      "Vedere axonometrică a rețelei, din datele 3D",
      "Axonometric view of the network, from the 3D data",
    ),
  );
  const p = oblique(COL.x + 1, ay + 63, 149);
  const outline = (z, o) =>
    S.poly(
      [
        [0, 0, z],
        [18000, 0, z],
        [18000, 12000, z],
        [0, 12000, z],
      ].map(p),
      { closed: true, w: 0.13, c: "#aab4c1", ...o },
    );
  outline(0, { fill: "#f7f8fa" });
  for (const [a, b] of [
    [
      [0, 5400, 0],
      [18000, 5400, 0],
    ],
    [
      [0, 7800, 0],
      [18000, 7800, 0],
    ],
    [
      [6000, 0, 0],
      [6000, 5400, 0],
    ],
    [
      [12000, 0, 0],
      [12000, 5400, 0],
    ],
    [
      [6000, 7800, 0],
      [6000, 12000, 0],
    ],
    [
      [9600, 7800, 0],
      [9600, 12000, 0],
    ],
    [
      [12000, 7800, 0],
      [12000, 12000, 0],
    ],
  ])
    S.line(...p(a), ...p(b), { w: 0.13, c: "#c3cad4" });
  for (const { at, kind } of air) {
    const r = kinds[kind][1] / 2;
    S.poly(
      [
        [-r, -r],
        [r, -r],
        [r, r],
        [-r, r],
      ].map(([dx, dy]) => p([at[0] + dx, at[1] + dy, levels.ceiling])),
      { closed: true, w: 0.25, c: COLOR[kinds[kind][0]], fill: "#fff" },
    );
  }
  axonometry(
    S,
    p,
    149,
    [...supplyRuns, ...returnRuns, ...exhaustRuns],
    [{ min: ahu.min, max: ahu.max, c: INK, fill: "#f3f5f8", side: "#dfe4ea", w: 0.4 }],
  );
  return S;
}

function legendDuct(S, x, y, system, insulated) {
  const c = COLOR[system];
  S.rect(x - 7, y - 1.4, 14, 2.8, { w: 0, fill: TINT[system] });
  for (const s of [-1, 1]) {
    S.line(x - 7, y + 1.4 * s, x + 7, y + 1.4 * s, { w: 0.45, c });
    if (insulated) S.line(x - 7, y + 2.1 * s, x + 7, y + 2.1 * s, { w: 0.13, c, dash: "1.1 .5" });
  }
}

/** Canal dreptunghiular secționat: diagonale la introducere, una singură la evacuare. */
export function cutDuct(S, v, u, z, w, h, system, insulation = 0, diagonals = true) {
  const c = COLOR[system];
  if (insulation) {
    S.box(
      v,
      u - w / 2 - insulation,
      z - h / 2 - insulation,
      u + w / 2 + insulation,
      z + h / 2 + insulation,
      { w: 0.25, c, fill: "#f7f2df" },
    );
  }
  S.box(v, u - w / 2, z - h / 2, u + w / 2, z + h / 2, { w: 0.6, c, fill: TINT[system] });
  if (!diagonals) return;
  S.line(...v(u - w / 2, z - h / 2), ...v(u + w / 2, z + h / 2), { w: 0.18, c });
  if (system === "supply")
    S.line(...v(u - w / 2, z + h / 2), ...v(u + w / 2, z - h / 2), { w: 0.18, c });
}

/** Structura camerei tehnice, văzută spre nord la 1:50. */
function sectionShell(S, s) {
  const step = 1.2;
  S.solid(s, -150, 0, 150, 2950, { step, fill: "#e4e8ed" });
  S.solid(s, 5925, 0, 6075, 2950, { step, fill: "#e4e8ed" });
  S.solid(s, -150, 3500, 6150, 3700, { step, w: 0 });
  for (const x of [0, 6000]) S.solid(s, x - 150, 2950, x + 150, 3500, { step, w: 0 });
  S.poly(
    [
      [-150, 3700],
      [6150, 3700],
      [6150, 2950],
      [5850, 2950],
      [5850, 3500],
      [150, 3500],
      [150, 2950],
      [-150, 2950],
    ].map((p) => s(...p)),
    { closed: true, w: 0.5, c: "#2b3748" },
  );
  S.line(...s(-300, 0), ...s(6300, 0), { w: 0.6 });
  S.hatch(s(-300, 0)[0], s(0, 0)[1], 132, 1.8, 1.4);
  S.box(s, 150, 2600, 5925, 2650, { w: 0.25, c: "#5a6778", fill: "#eef1f5" });
}

/** Secțiune transversală prin hol la x = 9000, spre vest. */
function crossingSection(S, q) {
  const L = (ro, en) => S.L(ro, en);
  const c = COLOR.return;
  S.solid(q, 4500, 3500, 7950, 3700, { step: 1.4 });
  for (const y of [5400, 7800])
    S.solid(q, y - 75, 2480, y + 75, 3500, { step: 1.4, fill: "#e4e8ed" });
  for (const [a, b] of [
    [4500, 5325],
    [5475, 7725],
    [7875, 7950],
  ])
    S.box(q, a, 2600, b, 2650, { w: 0.25, c: "#5a6778", fill: "#eef1f5" });
  // traversarea: urcă din grilă, trece peste VI-03, coboară în VE-02
  band(
    S,
    q,
    [
      [4950, 2660],
      [4950, 3120],
      [6700, 3120],
      [6700, 2880],
    ],
    200,
    { c, fill: TINT.return, R: 200, axis: true, w: 0.45, caps: [true, false] },
  );
  S.box(q, 4650, 2600, 5250, 2660, { w: 0.45, c, fill: "#fff" });
  for (let i = 1; i < 12; i++)
    S.line(...q(4650 + i * 50, 2600), ...q(4650 + i * 50, 2660), { w: 0.18, c });
  cutDuct(S, q, 5950, 2800, 400, 160, "supply", 30, false);
  cutDuct(S, q, 6700, 2800, 500, 160, "return", 0, false);
  S.text(...q(5950, 2780), "VI-03 400×160", { a: "middle", c: COLOR.supply, b: true });
  S.text(...q(6700, 2780), "VE-02 500×160", { a: "middle", c, b: true });
  S.box(q, 7100, 2670, 7300, 2730, { w: 0.45, c: COLOR.tray, fill: TINT.tray });
  S.circle(...q(7450, 2870), 1.5, { w: 0.45, c: COLOR.sprinkler, fill: "#fff" });
  S.line(...q(7450, 2840), ...q(7450, 2600), { w: 0.6, c: COLOR.sprinkler });
  S.circle(...q(7450, 2585), 0.8, { w: 0, fill: COLOR.sprinkler });
  S.text(...q(5500, 3320), "VE-12 · Ø200 · 225 m³/h", { c, b: true });
  S.text(...q(6900, 3010), "JC-01 200×60", { c: COLOR.tray });
  S.line(...q(7200, 2995), ...q(7200, 2730), { w: 0.18, c: COLOR.tray });
  S.text(...q(7350, 3150), "DN50", { c: COLOR.sprinkler });
  S.line(...q(7450, 3130), ...q(7450, 2900), { w: 0.18, c: COLOR.sprinkler });
  S.text(...q(4620, 2870), "GE Ø200", { a: "start", c });
  const x = q(5820, 0)[0];
  S.dimY(
    [2910, 3020].map((z) => q(0, z)[1]),
    x,
    ["110"],
    { c: INK },
  );
  S.dimY(
    [3220, 3500].map((z) => q(0, z)[1]),
    q(6250, 0)[0],
    ["280"],
    { c: INK },
  );
  S.text(q(4500, 0)[0], q(0, 2480)[1] + 4, L("2.02 Birou", "2.02 Office"), { c: "#5a6778" });
  S.text(q(6100, 0)[0], q(0, 2480)[1] + 4, L("2.04 Hol", "2.04 Corridor"), { c: "#5a6778" });
  for (const z of [2600, 3500]) S.level(q(8000, 0)[0] + 3, q(0, z)[1], z, { len: 12 });
  S.level(q(8000, 0)[0] + 3, q(0, 3120)[1], 3120, {
    len: 12,
    label: `${L("ax", "CL")} ${S.lev(3120)}`,
  });
  S.dimX(
    [5400, 5950, 6700, 7200, 7450, 7800].map((y) => q(y, 0)[0]),
    393,
    ["550", "750", "500", "250", "350"],
  );
}

/* ---------- IT-01 ---------- */

function heating(lang) {
  const S = start(lang, {
    code: "IT-01",
    no: 3,
    scale: "1:50",
    title: { ro: "Încălzire cu radiatoare. Plan etaj 2", en: "Radiator heating. Level 2 plan" },
  });
  const L = (ro, en) => S.L(ro, en);
  const v = planBase(S);
  const colors = { heatingFlow: COLOR.heatingFlow, heatingReturn: COLOR.heatingReturn };
  const pipeStyle = (run, w) => ({
    c: colors[run.system],
    w,
    dash: run.system === "heatingReturn" ? "2 .8" : undefined,
  });
  const plan = (run) => planParts(run).flat[0].map(([x, y]) => [x, y]);
  const drawPipes = (view_, w, R) =>
    heatingRuns.forEach((run) => pipe(S, view_, plan(run), { ...pipeStyle(run, w), R }));
  const radiator = (vv, { at: [x, y], length }, w = 0.35) => {
    S.box(vv, x - length / 2, y - 50, x + length / 2, y + 50, { w, fill: "#fff" });
    S.line(...vv(x - length / 2, y), ...vv(x + length / 2, y), { w: 0.18 });
    for (let u = 100; u < length; u += 100)
      S.line(...vv(x - length / 2 + u, y - 50), ...vv(x - length / 2 + u, y + 50), { w: 0.1 });
  };
  drawPipes(v, 0.45, 60);
  radiators.forEach((r) => {
    radiator(v, r);
    S.blockModel(
      v,
      r.at[0] - r.length / 2,
      r.at[1] - 50,
      r.at[0] + r.length / 2,
      r.at[1] + 50,
      60,
      0.8,
    );
  });
  const [mx, my] = manifold.at;
  const drawManifold = (vv, w) => {
    S.box(vv, mx - 450, my - 70, mx + 450, my + 70, { w, fill: "#fff" });
    S.line(...vv(mx - 420, my + 25), ...vv(mx + 420, my + 25), {
      w: w * 1.6,
      c: COLOR.heatingFlow,
    });
    S.line(...vv(mx - 420, my - 25), ...vv(mx + 420, my - 25), {
      w: w * 1.6,
      c: COLOR.heatingReturn,
    });
  };
  drawManifold(v, 0.4);
  S.blockModel(v, mx - 450, my - 70, mx + 450, my + 70, 10);
  // Numărul circuitului, pe traseu
  const chip = (x, y, i, r = 1.75) => {
    S.circle(x, y, r, { w: 0.18, fill: "#fff" });
    S.text(x, y + 0.63 * (r / 1.75), String(i + 1), { a: "middle", b: true, h: 1.25 * (r / 1.75) });
  };
  const length = (i) =>
    heatingRuns
      .filter((_, k) => Math.floor(k / 2) === i)
      .reduce((sum, run) => sum + runLength(run), 0) / 1000;
  radiators.forEach((r, i) => {
    const lane = 5700 + i * 160;
    const from = mx - 405 + i * 90;
    if (Math.abs(r.at[0] - from) > 900) {
      const x = from + Math.sign(r.at[0] - from) * (i === 0 ? 1500 : 900 + (i % 2) * 260);
      const [cx, cy] = v(x, lane);
      chip(cx, cy, i, 1.45);
      S.block(cx - 2, cy - 2, cx + 2, cy + 2, 10);
    }
  });
  const within = PLAN_AREA;
  const spots = {
    2.01: [3000, 3600],
    2.02: [9000, 3600],
    2.03: [15000, 4300],
    2.04: [17300, 6600],
    2.05: [2000, 9900],
    2.06: [8100, 9300],
    2.07: [10500, 9700],
    2.08: [15000, 9800],
  };
  rooms.forEach((room) => roomTag(S, v, room, [], spots[room.id]));
  radiators.forEach((r, i) => {
    const north = r.at[1] > 6000;
    S.tag(
      ...v(r.at[0] - r.length / 4, r.at[1] + (north ? -50 : 50)),
      [`${r.id} · 22/600/${r.length}`, `C${i + 1} · ${S.num(length(i), 1)} m`],
      { within, prefer: r.id === "R10" ? 60 : north ? 235 : 125 },
    );
  });
  S.tag(...v(mx, my + 70), ["DC-01", L("10 circuite Ø16×2", "10 circuits Ø16×2")], {
    within,
    prefer: 80,
    radii: [6],
  });
  sectionMark(S, v(7200, 0)[0], v(0, 5050)[1], 1, 0, "3");
  sectionMark(S, v(7200, 0)[0], v(0, 7560)[1], 1, 0, "3");
  planFooter(S, L("Plan încălzire, etaj 2", "Heating plan, level 2"));

  /* Fragment 1:25 la distribuitor */
  const f = view(26, 645.5, 25, { ou: 3650 });
  const clip = [26, 317.5, 154, 78];
  S.clip(...clip, () => {
    for (const run of heatingRuns)
      pipe(S, f, plan(run), { ...pipeStyle(run, 0.6), R: 60, weight: 0 });
    architecture(S, f, { withFurniture: false });
    for (const run of heatingRuns) {
      const [[x0, y0], [x1, y1]] = plan(run);
      S.line(...f(x0, y0), ...f(x1, y1 + 60), pipeStyle(run, 0.6));
    }
    drawManifold(f, 0.5);
    radiator(f, radiators[9]);
  });
  S.rect(...clip, { w: 0.25, c: "#5a6778" });
  radiators.forEach((_, i) => {
    const [cx, cy] = f(mx - 405 + i * 90, 7600 - (i % 2) * 105);
    chip(cx, cy, i, 1.7);
  });
  const lane = (i) => 5700 + i * 160;
  for (const i of [4, 5, 6, 7, 8, 9]) chip(...f(6250 + 400 * ((i + 1) % 2), lane(i)), i, 1.7);
  S.text(...f(mx, 8060), "DC-01", { a: "middle", b: true, mask: true });
  S.text(...f(7000, 8100), "R10", { a: "middle", b: true, mask: true });
  S.dimX(
    [mx - 405, mx - 315].map((x) => f(x, 0)[0]),
    f(0, 7350)[1],
    [""],
    {},
  );
  S.text(f(mx - 405, 0)[0] - 1.6, f(0, 7350)[1] + 0.6, "90", { a: "end", mask: true });
  S.viewTitle(
    26,
    402.6,
    "2",
    L("Fragment la distribuitor DC-01", "Enlarged plan at manifold DC-01"),
    L("Scara 1:25", "Scale 1:25"),
  );

  /* Secțiunea 3–3 prin pachetul de circuite, x = 7200, spre est */
  const k = view(190, 335, 5, { ou: 7050, flip: true });
  S.solid(k, 7050, -45, 5950, 0, { step: 0, fill: "#e9ecf0", w: 0 });
  S.line(...k(7050, 0), ...k(5950, 0), { w: 0.6 });
  S.line(...k(7050, -45), ...k(5950, -45), { w: 0.25, dash: "3 1" });
  const crossing = heatingRuns.filter(
    (run) => plan(run)[2][0] > 7200 && run.id !== "IT-02" && run.id !== "IR-02",
  );
  for (const run of crossing)
    S.circle(...k(plan(run)[1][1], 30 - 30 - 22), 1.6, {
      w: 0.5,
      c: colors[run.system],
      fill: "#fff",
    });
  const lanes = [...new Set(crossing.map((run) => Number(run.id.slice(3)) - 1))];
  for (const i of lanes) S.text(k(lane(i), 0)[0], 330.5, `C${i + 1}`, { a: "middle", b: true });
  const seen = lanes.map(lane).sort((a, b) => b - a);
  S.dimX(
    seen.map((y) => k(y, 0)[0]),
    353,
    seen.slice(1).map((y, i) => String(seen[i] - y)),
    { from: 346 },
  );
  S.dimX(
    [seen[0] + 30, seen[0] - 30].map((y) => k(y, 0)[0]),
    360,
    ["60"],
    { from: 348 },
  );
  S.text(
    k(seen[0] - 60, 0)[0],
    360.6,
    L(
      "tur–retur, între axe; circuit–circuit 160 mm",
      "flow to return centres; circuit pitch 160 mm",
    ),
  );
  S.viewTitle(
    190,
    371.5,
    "3",
    L(
      "Secțiune 3–3 prin pachetul de circuite din hol",
      "Section 3–3 through the corridor pipe bundle",
    ),
    L("Scara 1:5", "Scale 1:5"),
  );
  const bySize = [600, 1000, 1200].map((len) => radiators.filter((r) => r.length === len));
  S.table(190, 382, {
    cols: [
      { t: L("Radiator tip 22, h = 600 mm", "Type 22 radiator, h = 600 mm"), w: 58 },
      { t: "L = 600", w: 26, a: "end" },
      { t: "L = 1000", w: 26, a: "end" },
      { t: "L = 1200", w: 26, a: "end" },
      { t: "Total", w: 24, a: "end" },
    ],
    rows: [
      [L("Bucăți", "Quantity"), ...bySize.map((g) => String(g.length)), String(radiators.length)],
    ],
  });

  /* Dreapta */
  let y = S.legend(COL.x, 15, COL.w, [
    {
      label: L("Tur, Ø16×2, în șapă", "Flow, Ø16×2, in screed"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.6, c: COLOR.heatingFlow }),
    },
    {
      label: L("Retur, Ø16×2, în șapă", "Return, Ø16×2, in screed"),
      draw: (x, cy) =>
        S.line(x - 7, cy, x + 7, cy, { w: 0.6, c: COLOR.heatingReturn, dash: "2 .8" }),
    },
    {
      label: L(
        "Radiator tip 22 / înălțime / lungime, mm",
        "Radiator type 22 / height / length, mm",
      ),
      draw: (x, cy) => {
        S.rect(x - 7, cy - 1, 14, 2, { w: 0.35 });
        S.line(x - 7, cy, x + 7, cy, { w: 0.18 });
      },
    },
    {
      label: L("Distribuitor–colector", "Manifold"),
      draw: (x, cy) => {
        S.rect(x - 7, cy - 1.6, 14, 3.2, { w: 0.4 });
        S.line(x - 6, cy - 0.6, x + 6, cy - 0.6, { w: 0.6, c: COLOR.heatingFlow });
        S.line(x - 6, cy + 0.6, x + 6, cy + 0.6, { w: 0.6, c: COLOR.heatingReturn });
      },
    },
    { label: L("Numărul circuitului", "Circuit number"), draw: (x, cy) => chip(x, cy, 3, 1.75) },
    {
      label: L("Secțiune, sensul privirii", "Section, viewing direction"),
      draw: (x, cy) => sectionMark(S, x, cy, 1, 0, "3"),
    },
  ]);
  const lengths = radiators.map((_, i) => length(i));
  y = S.table(COL.x, y + 5, {
    title: L("Circuite distribuitor DC-01", "Manifold DC-01 circuits"),
    total: true,
    cols: [
      { t: L("Circuit", "Circuit"), w: 18 },
      { t: L("Radiator", "Radiator"), w: 20 },
      { t: L("Încăpere", "Room"), w: 46 },
      { t: L("Tip / H / L, mm", "Type / H / L, mm"), w: 34 },
      { t: L("Conductă", "Pipe"), w: 18 },
      { t: L("Tur + retur, m", "Flow + ret., m"), w: 22, a: "end" },
    ],
    rows: [
      ...radiators.map((r, i) => [
        `C${i + 1}`,
        r.id,
        `${r.room} ${rooms.find(({ id }) => id === r.room).name[lang]}`,
        `22 / 600 / ${r.length}`,
        "Ø16×2",
        S.num(lengths[i], 1),
      ]),
      [
        "Total",
        "",
        "",
        "",
        "",
        S.num(
          lengths.reduce((a, b) => a + b, 0),
          1,
        ),
      ],
    ],
  });

  /* Vederea distribuitorului, 1:10 */
  const e = view(448, 262, 10, { ou: mx - 450 });
  const top = y + 8;
  const ground = top + 100;
  const m = (x, z) => [e(x, 0)[0], ground - z / 10];
  S.text(COL.x, y + 6.5, L("Vedere distribuitor DC-01", "Manifold DC-01 elevation"), {
    h: 2.5,
    b: true,
  });
  S.text(COL.x + COL.w, y + 6.5, L("Scara 1:10", "Scale 1:10"), { a: "end" });
  S.line(COL.x, y + 8, COL.x + COL.w, y + 8, { w: 0.35 });
  S.line(COL.x + 14, ground, COL.x + COL.w - 18, ground, { w: 0.6 });
  S.hatch(COL.x + 14, ground, COL.w - 32, 2, 1.6);
  S.rect(m(mx - 450, 900)[0], m(0, 900)[1], 90, 55, { w: 0.5, fill: "#fafbfc" });
  const bar = (z, system) => {
    const [bx, by] = m(mx - 430, z);
    S.rect(bx - 2, by - 1.6, 90, 3.2, { w: 0.45, c: colors[system], fill: "#fff" });
  };
  radiators.forEach((_, i) => {
    const x = mx - 405 + i * 90;
    for (const [dx, z, system] of [
      [-30, 760, "heatingFlow"],
      [30, 520, "heatingReturn"],
    ]) {
      const [px, py] = m(x + dx, z);
      S.line(px, py, px, ground + 1.4, {
        w: 0.7,
        c: colors[system],
        dash: system === "heatingReturn" ? "2 .8" : undefined,
      });
    }
  });
  bar(760, "heatingFlow");
  bar(520, "heatingReturn");
  radiators.forEach((_, i) => {
    const x = mx - 405 + i * 90;
    S.rect(m(x - 30, 0)[0] - 1.3, m(0, 800)[1] - 0.6, 2.6, 2.2, {
      w: 0.3,
      c: COLOR.heatingFlow,
      fill: "#fff",
    });
    S.rect(m(x + 30, 0)[0] - 1.3, m(0, 560)[1] - 0.6, 2.6, 2.2, {
      w: 0.3,
      c: COLOR.heatingReturn,
      fill: "#fff",
    });
    chip(m(x, 0)[0], m(0, 260)[1], i, 1.9);
  });
  S.dimX(
    [mx - 450, mx + 450].map((x) => m(x, 0)[0]),
    m(0, 960)[1],
    ["900"],
    { from: m(0, 910)[1] },
  );
  S.dimY(
    [0, 350, 900].map((z) => m(0, z)[1]),
    COL.x + 18,
    ["350", "550"],
    { from: COL.x + 25 },
  );
  S.text(m(mx + 470, 0)[0], m(0, 750)[1], L("tur", "flow"), { c: COLOR.heatingFlow, b: true });
  S.text(m(mx + 470, 0)[0], m(0, 510)[1], L("retur", "return"), {
    c: COLOR.heatingReturn,
    b: true,
  });
  S.level(COL.x + COL.w - 16, ground, 0, { len: 11 });
  S.notes(COL.x, ground + 7, COL.w, [
    L(
      "Lungimile sunt măsurate pe axul conductelor, tur și retur, inclusiv urcarea la radiator, fără pierderi de montaj.",
      "Lengths follow the pipe centrelines, flow and return, including the rise to the radiator, without fitting allowance.",
    ),
    L(
      "Conductele se desfac pe benzi paralele: tur și retur la 60 mm, circuite la 160 mm în hol.",
      "Pipes run in parallel lanes: flow to return 60 mm, circuit pitch 160 mm in the corridor.",
    ),
    L(
      "Puterile termice, debitele, reglajele și alimentarea distribuitorului revin proiectantului de specialitate; nu sunt calculate în mostră.",
      "Heat outputs, flow rates, balancing and the manifold supply belong to the discipline engineer; the sample does not calculate them.",
    ),
    L("Mobilierul este orientativ.", "Furniture is indicative."),
  ]);
  const ry = S.heading(
    COL.x,
    243,
    COL.w,
    L("Racord la radiator, R1 (22/600/1000)", "Radiator connection, R1 (22/600/1000)"),
  );
  S.text(COL.x + COL.w, ry - 1.5, L("Scara 1:10", "Scale 1:10"), { a: "end" });
  const g = view(COL.x + 28, ry + 87, 10);
  S.line(...g(-120, 0), ...g(1120, 0), { w: 0.6 });
  S.hatch(g(-120, 0)[0], g(0, 0)[1], 124, 2, 1.6);
  S.box(g, 0, 150, 1000, 750, { w: 0.5, fill: "#fafbfc" });
  for (let x = 33.3; x < 990; x += 33.3)
    S.line(...g(x, 175), ...g(x, 725), { w: 0.13, c: "#8a95a3" });
  for (const z of [175, 725]) S.line(...g(0, z), ...g(1000, z), { w: 0.18, c: "#8a95a3" });
  for (const [x, system] of [
    [470, "heatingFlow"],
    [530, "heatingReturn"],
  ]) {
    S.line(...g(x, 150), ...g(x, -14), {
      w: 1.1,
      c: colors[system],
      dash: system === "heatingReturn" ? "2 .8" : undefined,
    });
    S.box(g, x - 16, 118, x + 16, 146, { w: 0.35, c: colors[system], fill: "#fff" });
  }
  S.text(...g(440, 60), L("tur", "flow"), { a: "end", c: colors.heatingFlow, b: true });
  S.text(...g(560, 60), L("retur", "return"), { c: colors.heatingReturn, b: true });
  S.text(...g(500, 450), "R1 · 22/600/1000", { a: "middle", b: true, mask: true, h: 2.5 });
  S.dimX(
    [0, 1000].map((x) => g(x, 0)[0]),
    g(0, 790)[1],
    ["1000"],
    { from: g(0, 755)[1] },
  );
  S.dimY(
    [0, 150, 750].map((z) => g(0, z)[1]),
    g(-160, 0)[0],
    ["150", "600"],
    { from: g(-130, 0)[0] },
  );
  S.dimX(
    [470, 530].map((x) => g(x, 0)[0]),
    g(0, -50)[1],
    ["60"],
    { below: true },
  );
  return S;
}

/* ---------- IE-01 ---------- */

const circuits = [
  { id: "C1", room: "2.01", home: [5750, 7120], from: [5250, 4050] },
  { id: "C2", room: "2.02", home: [6750, 7120], from: [6750, 4050] },
  { id: "C3", room: "2.03", home: [12750, 7120], from: [12750, 4050] },
  { id: "C4", room: "2.08", home: [12750, 7280], from: [12750, 8850] },
  { id: "C5", room: "2.04", home: [7200, 7120], from: [7200, 6600] },
  { id: "C6", room: "2.06", also: "2.07", home: [7800, 7280], from: [7800, 9600] },
  { id: "C7", room: "2.05", home: [5600, 8600], from: [5250, 8850] },
];

function lighting(lang) {
  const S = start(lang, {
    code: "IE-01",
    no: 5,
    scale: "1:50",
    title: {
      ro: "Electrice. Iluminat și jgheab, plan etaj 2",
      en: "Electrical. Lighting and cable tray, level 2",
    },
  });
  const L = (ro, en) => S.L(ro, en);
  const v = planBase(S);
  const within = PLAN_AREA;
  const c = COLOR.wire;
  const all = terminals.filter(({ kind }) => kind === "luminaire");
  const luminaire = (x, y, s = 6) => {
    S.rect(x - s, y - s, 2 * s, 2 * s, { w: 0.45, fill: "#fffbe8" });
    S.line(x - s, y - s, x + s, y + s, { w: 0.18 });
    S.line(x - s, y + s, x + s, y - s, { w: 0.18 });
  };
  const arc = (a, b, bend = 0.12, o = {}) => {
    const [x1, y1] = v(...a);
    const [x2, y2] = v(...b);
    const [cx, cy] = [(x1 + x2) / 2 - (y2 - y1) * bend, (y1 + y2) / 2 + (x2 - x1) * bend];
    S.path(
      `M${x1.toFixed(2)} ${y1.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      { w: 0.35, c, ...o },
    );
    for (let t = 0; t <= 1; t += 0.1) {
      const px = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * cx + t * t * x2;
      const py = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * y2;
      S.block(px - 1, py - 1, px + 1, py + 1, 4);
    }
    return [(x1 + 2 * cx + x2) / 4, (y1 + 2 * cy + y2) / 4];
  };
  // Jgheabul la scară, cu traverse
  const tray = trayRuns[0];
  const tp = [
    [5750, 8400],
    [5750, 7200],
    [17400, 7200],
  ];
  band(S, v, tp, tray.size.w, { c: COLOR.tray, fill: TINT.tray, R: 200, w: 0.45 });
  for (let x = 6100; x < 17350; x += 250)
    S.line(...v(x, 7110), ...v(x, 7290), { w: 0.13, c: COLOR.tray });
  for (let y = 7500; y < 8350; y += 250)
    S.line(...v(5660, y), ...v(5840, y), { w: 0.13, c: COLOR.tray });
  const te = equipment[1];
  S.box(v, te.min[0], te.min[1], te.max[0], te.max[1], { w: 0.6, fill: "#fff" });
  S.poly([v(te.min[0], te.min[1]), v(te.max[0], te.min[1]), v(te.max[0], te.max[1])], {
    closed: true,
    w: 0,
    fill: INK,
  });
  S.blockModel(v, te.min[0], te.min[1], te.max[0], te.max[1], 10);

  const lit = (room) => all.filter((t) => t.room === room).map(({ at }) => at);
  const group = ({ room, also }) => [...lit(room), ...(also ? lit(also) : [])];
  // Legături între corpuri: rândul de sus, coborâre, rândul de jos
  const homes = [];
  for (const circuit of circuits) {
    const pts = group(circuit);
    const order =
      pts.length === 6
        ? (() => {
            const near = pts
              .filter((p) => p[1] === circuit.from[1])
              .sort((p, q) => Math.abs(p[0] - circuit.from[0]) - Math.abs(q[0] - circuit.from[0]));
            const far = pts
              .filter((p) => p[1] !== circuit.from[1])
              .sort((p, q) => Math.abs(q[0] - circuit.from[0]) - Math.abs(p[0] - circuit.from[0]));
            return [...near, ...far];
          })()
        : pts;
    order.slice(1).forEach((p, i) => arc(order[i], p, i % 2 ? 0.1 : 0.12));
    const mid = arc(circuit.from, circuit.home, circuit.id === "C5" ? 0 : 0.06, { w: 0.5 });
    const [hx, hy] = v(...circuit.home);
    const [fx, fy] = v(...circuit.from);
    const len = Math.hypot(hx - fx, hy - fy);
    arrow(
      S,
      hx - ((hx - fx) / len) * 1.4,
      hy - ((hy - fy) / len) * 1.4,
      (hx - fx) / len,
      (hy - fy) / len,
      c,
      2,
    );
    homes.push({ circuit, mid });
  }
  // Întreruptoare lângă clanța ușii
  const roomSwitch = doors
    .filter((d) => d.y !== undefined)
    .map((d) => {
      const x = d.o.width > 1000 ? d.b + 180 : d.latch + Math.sign(d.latch - d.hinge) * 160;
      return { at: [x, d.y + d.into * 75], dir: d.into, room: d.room.id };
    });
  const switches = [
    ...roomSwitch,
    { at: [150, 7380], side: 1, room: "2.04", two: true },
    { at: [17850, 5750], side: -1, room: "2.04", two: true },
  ];
  const switchSymbol = (x, y, dx, dy, two) => {
    const [ex, ey] = [x + dx * 1.2, y + dy * 1.2];
    S.line(x, y, ex, ey, { w: 0.35 });
    S.circle(ex, ey, 0.75, { w: 0, fill: INK });
    const [tx, ty] = [ex + dx * 3 + dy * 1.6, ey + dy * 3 - dx * 1.6];
    S.line(ex, ey, tx, ty, { w: 0.35 });
    S.line(tx, ty, tx + dy * 1.3 - dx * 0, ty - dx * 1.3 + dy * 0.6, { w: 0.35 });
    if (two) S.line(ex, ey, ex - dx * 0 - dy * 2.4 + dx * 1.4, ey + dx * 2.4, { w: 0.35 });
  };
  for (const { at, dir, side, room, two } of switches) {
    const [x, y] = v(...at);
    const [dx, dy] = side ? [side, 0] : [0, -dir];
    const near = lit(room).sort(
      (p, q) => Math.hypot(p[0] - at[0], p[1] - at[1]) - Math.hypot(q[0] - at[0], q[1] - at[1]),
    )[0];
    const start_ = [at[0] + (side ?? 0) * 60, at[1] + (dir ?? 0) * 60];
    arc(start_, near, side ? 0.05 : 0.18, { w: 0.25, dash: "1.4 .8" });
    switchSymbol(x, y, dx, dy, two);
    S.block(x - 3, y - 3 + dy * 2, x + 3, y + 3 + dy * 2, 10);
  }
  for (const { at } of all) {
    const [x, y] = v(...at);
    luminaire(x, y);
    S.block(x - 6, y - 6, x + 6, y + 6, 10);
  }
  for (const circuit of circuits)
    for (const at of group(circuit)) {
      const [x, y] = v(...at);
      S.circle(x, y, 2, { w: 0.25, c, fill: "#fff" });
      S.text(x, y + 0.65, circuit.id, { h: 1.35, a: "middle", b: true, c });
    }
  // Cotarea corpurilor într-o încăpere-tip
  const xs = [75, 750, 3000, 5250, 5925];
  S.dimX(
    xs.map((x) => v(x, 0)[0]),
    v(0, 330)[1],
    xs.slice(1).map((x, i) => String(x - xs[i])),
    {},
  );
  S.blockModel(v, 75, 250, 5925, 500, 10);
  const ys = [150, 1350, 4050, 5325];
  S.dimY(
    ys.map((y) => v(0, y)[1]),
    v(3700, 0)[0],
    ys.slice(1).map((y, i) => String(y - ys[i])),
    {},
  );
  S.blockModel(v, 3500, 150, 3750, 5325, 10);

  const spots = {
    2.01: [1900, 2700],
    2.02: [10200, 2700],
    2.03: [16200, 2700],
    2.04: [15900, 6300],
    2.05: [2000, 9900],
    2.06: [7100, 10900],
    2.07: [10800, 10800],
    2.08: [16200, 9900],
  };
  rooms.forEach((room) =>
    roomTag(
      S,
      v,
      room,
      [
        lit(room.id).length === 1
          ? L("1 corp", "1 luminaire")
          : `${lit(room.id).length} ${L("corpuri", "luminaires")}`,
      ],
      spots[room.id],
    ),
  );
  for (const { circuit, mid } of homes)
    S.tag(...mid, [`TE-01 / ${circuit.id}`], {
      c,
      within,
      dot: false,
      prefer: 0,
      radii: [2, 3, 5, 7, 9, 12, 16],
    });
  S.tag(...v(5500, 8300), ["TE-01", L("tablou electric", "distribution board")], {
    within,
    prefer: 180,
  });
  S.tag(...v(10300, 7290), [`JC-01 · ${tray.label}`, `${L("ax", "CL")} ${S.lev(2700)}`], {
    c: COLOR.tray,
    within,
    prefer: 60,
  });
  sectionMark(S, v(5450, 0)[0], v(0, 7000)[1], 1, 0, "3");
  planFooter(S, L("Plan iluminat și jgheab, etaj 2", "Lighting and cable tray plan, level 2"));

  /* Schema monofilară de principiu */
  const [bx, by] = [24, 322];
  S.rect(bx, by, 218, 58, { w: 0.35, dash: "3 1" });
  S.text(bx + 3, by + 5, "TE-01", { h: 2.5, b: true });
  S.text(
    bx + 16,
    by + 5,
    L(
      "Tablou electric etaj 2, circuite de iluminat",
      "Level 2 distribution board, lighting circuits",
    ),
  );
  S.line(bx + 12, by + 16, bx + 212, by + 16, { w: 1 });
  S.line(bx + 20, by + 16, bx + 20, by + 50, { w: 0.5 });
  S.path(`M${bx + 20} ${by + 50}V${by + 62}`, { w: 0.5 });
  arrow(S, bx + 20, by + 46, 0, -1, INK, 1.8);
  S.text(bx + 23, by + 52, L("alimentare", "supply"));
  const breaker = (x, y) => {
    S.line(x, by + 16, x, y - 4, { w: 0.4 });
    S.line(x, y - 4, x - 2.6, y + 2, { w: 0.5 });
    S.line(x - 0.9, y - 4.9, x + 0.9, y - 3.1, { w: 0.35 });
    S.line(x - 0.9, y - 3.1, x + 0.9, y - 4.9, { w: 0.35 });
    S.line(x, y + 3, x, by + 62, { w: 0.4 });
  };
  circuits.forEach((circuit, i) => {
    const x = bx + 50 + i * 25;
    breaker(x, by + 29);
    S.text(x + 2, by + 30, `Q${i + 1}`, { b: true });
    S.text(x + 2, by + 45, circuit.id, { b: true, c });
    S.rect(x - 2, by + 62, 4, 4, { w: 0.4, fill: "#fffbe8" });
    S.line(x - 2, by + 62, x + 2, by + 66, { w: 0.18 });
    S.line(x - 2, by + 66, x + 2, by + 62, { w: 0.18 });
    S.text(x, by + 70, `${group(circuit).length} ${L("buc.", "pcs")}`, { a: "middle" });
    S.text(x, by + 73.4, circuit.also ? `${circuit.room}, ${circuit.also}` : circuit.room, {
      a: "middle",
      c: "#5a6778",
    });
  });
  S.viewTitle(
    24,
    402.6,
    "2",
    L("Schemă monofilară de principiu, TE-01", "TE-01 single-line principle diagram"),
    L("Fără scară", "Not to scale"),
  );

  /* Secțiunea 3–3: urcarea jgheabului din tablou, spre est */
  const s = view(258, 392, 50, { ou: 9300, flip: true });
  S.solid(s, 9300, 3500, 5200, 3700, { step: 1.2 });
  S.line(...s(9300, 0), ...s(5200, 0), { w: 0.6 });
  S.hatch(s(9300, 0)[0], 392, 82, 1.8, 1.4);
  S.solid(s, 7725, 0, 7875, 3500, { step: 1.2, fill: "#e4e8ed" });
  S.solid(s, 5325, 0, 5475, 3500, { step: 1.2, fill: "#e4e8ed" });
  for (const [a, b] of [
    [7875, 9300],
    [5475, 7725],
  ])
    S.box(s, a, 2600, b, 2650, { w: 0.25, c: "#5a6778", fill: "#eef1f5" });
  S.box(s, 8100, 200, 8700, 2000, { w: 0.6, fill: "#fff" });
  S.lines(...s(8400, 1100), ["TE-01"], { a: "middle", rot: 1 });
  band(
    S,
    s,
    [
      [8400, 2000],
      [8400, 2700],
      [7200, 2700],
    ],
    60,
    { c: COLOR.tray, fill: TINT.tray, R: 150, w: 0.45, caps: [true, false] },
  );
  S.box(s, 7300, 2670, 7100, 2730, { w: 0.6, c: COLOR.tray, fill: TINT.tray });
  S.box(s, 6900, 2570, 6300, 2600, { w: 0.4, fill: "#fffbe8" });
  S.text(...s(7000, 2850), "JC-01", { c: COLOR.tray, b: true });
  S.text(...s(6600, 1500), L("2.04 Hol", "2.04 Corridor"), { a: "middle", c: "#5a6778" });
  for (const z of [0, 2000, 2700, 3500]) S.level(345, s(0, z)[1], z, { len: 11 });
  S.viewTitle(
    258,
    402.6,
    "3",
    L("Secțiune 3–3, tablou și jgheab", "Section 3–3, board and tray"),
    L("Scara 1:50", "Scale 1:50"),
  );

  /* Secțiunea jgheabului, 1:5 */
  const j = view(367, 345, 5);
  S.poly([j(0, 60), j(0, 0), j(200, 0), j(200, 60)], { w: 0.7, c: COLOR.tray });
  circuits.forEach((_, i) => S.circle(...j(18 + i * 24, 8), 1.5, { w: 0.35, c, fill: "#fff" }));
  S.dimX([367, 407], 351, ["200"], { from: 346.5, below: true });
  S.dimY([345, 333], 363, ["60"], { from: 366 });
  S.text(363, 325, L("Jgheab JC-01, 1:5", "Cable tray JC-01, 1:5"), { b: true });
  S.text(363, 361, L("7 cabluri de iluminat;", "7 lighting cables;"));
  S.text(363, 364.4, L("restul lățimii: rezervă", "remaining width: spare"));

  /* Dreapta */
  let y = S.legend(COL.x, 15, COL.w, [
    {
      label: L(
        "Corp de iluminat 600×600, în tavan; Cn: circuitul",
        "Luminaire 600×600, in ceiling; Cn: circuit",
      ),
      draw: (x, cy) => {
        luminaire(x, cy, 2.4);
        S.circle(x, cy, 1.3, { w: 0.25, c, fill: "#fff" });
      },
    },
    {
      label: L("Legătură între corpurile circuitului", "Wiring between luminaires"),
      draw: (x, cy) =>
        S.path(`M${x - 7} ${cy + 1}Q${x} ${cy - 2.6} ${x + 7} ${cy + 1}`, { w: 0.35, c }),
    },
    {
      label: L("Plecare spre tablou, prin jgheab", "Home run to board, via tray"),
      draw: (x, cy) => {
        S.line(x - 7, cy, x + 5, cy, { w: 0.5, c });
        arrow(S, x + 5, cy, 1, 0, c, 2);
      },
    },
    {
      label: L("Comandă de la întreruptor", "Switching line"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.25, c, dash: "1.4 .8" }),
    },
    {
      label: L("Întreruptor simplu, lângă ușă", "One-way switch, at door"),
      draw: (x, cy) => switchSymbol(x - 1, cy + 2.4, 0, -1),
    },
    {
      label: L("Întreruptor cap-scară, hol", "Two-way switch, corridor"),
      draw: (x, cy) => switchSymbol(x - 1, cy + 2.4, 0, -1, true),
    },
    {
      label: L("Jgheab de cabluri 200×60, la scară", "Cable tray 200×60, to scale"),
      draw: (x, cy) => {
        S.rect(x - 7, cy - 2, 14, 4, { w: 0.45, c: COLOR.tray, fill: TINT.tray });
        for (let i = -4; i < 7; i += 5)
          S.line(x + i, cy - 2, x + i, cy + 2, { w: 0.13, c: COLOR.tray });
      },
    },
    {
      label: L("Tablou electric", "Distribution board"),
      draw: (x, cy) => {
        S.rect(x - 4, cy - 2, 8, 4, { w: 0.6 });
        S.poly(
          [
            [x - 4, cy + 2],
            [x + 4, cy + 2],
            [x + 4, cy - 2],
          ],
          { closed: true, w: 0, fill: INK },
        );
      },
    },
  ]);
  y = S.table(COL.x, y + 5, {
    title: L("Circuite de iluminat, TE-01", "Lighting circuits, TE-01"),
    total: true,
    cols: [
      { t: L("Circuit", "Circuit"), w: 20 },
      { t: L("Încăperi", "Rooms"), w: 88 },
      { t: L("Întreruptoare", "Switches"), w: 26, a: "end" },
      { t: L("Corpuri", "Luminaires"), w: 24, a: "end" },
    ],
    rows: [
      ...circuits.map((circuit) => {
        const ids = [circuit.room, circuit.also].filter(Boolean);
        return [
          circuit.id,
          ids.map((id) => `${id} ${rooms.find((r) => r.id === id).name[lang]}`).join(", "),
          String(switches.filter((s_) => ids.includes(s_.room)).length),
          String(group(circuit).length),
        ];
      }),
      ["Total", "", String(switches.length), String(all.length)],
    ],
  });
  y = S.table(COL.x, y + 6, {
    title: L("Corpuri de iluminat pe încăperi", "Luminaires by room"),
    cols: [
      { t: L("Nr.", "No."), w: 16 },
      { t: L("Încăpere", "Room"), w: 52 },
      { t: L("Arie, m²", "Area, m²"), w: 26, a: "end" },
      { t: L("Corpuri", "Luminaires"), w: 28, a: "end" },
      { t: L("m² / corp", "m² / luminaire"), w: 36, a: "end" },
    ],
    rows: rooms.map((r) => [
      r.id,
      r.name[lang],
      S.num(roomArea(r), 1),
      String(lit(r.id).length),
      S.num(roomArea(r) / lit(r.id).length, 1),
    ]),
  });
  y = S.table(COL.x, y + 6, {
    title: L("Jgheab de cabluri", "Cable tray"),
    cols: [
      { t: L("Marcă", "Mark"), w: 20 },
      { t: L("Secțiune, mm", "Size, mm"), w: 34 },
      { t: L("Orizontal, m", "Horizontal, m"), w: 36, a: "end" },
      { t: L("Vertical, m", "Vertical, m"), w: 34, a: "end" },
      { t: "Total, m", w: 34, a: "end" },
    ],
    rows: [
      [
        "JC-01",
        "200×60",
        S.num((runLength(tray) - 700) / 1000, 2),
        S.num(0.7, 2),
        S.num(runLength(tray) / 1000, 2),
      ],
    ],
  });
  S.notes(COL.x, y + 6, COL.w, [
    L(
      "Gruparea circuitelor și plecările spre tablou sunt ilustrative: arată cum se desenează, nu un calcul.",
      "Circuit grouping and home runs are illustrative: they show the drafting, not a calculation.",
    ),
    L(
      "Puterile, protecțiile, secțiunile cablurilor, nivelul de iluminare și căderile de tensiune se stabilesc de proiectantul de specialitate.",
      "Loads, protection, cable sizes, lighting levels and voltage drop are set by the discipline engineer.",
    ),
    L(
      "Prizele, iluminatul de siguranță și curenții slabi nu fac parte din mostră.",
      "Sockets, emergency lighting and low-current systems are not part of the sample.",
    ),
    L(
      "Jgheabul trece la 20 mm peste structura tavanului; vezi secțiunea din planșa CO-01.",
      "The tray runs 20 mm above the ceiling build-up; see the section on sheet CO-01.",
    ),
  ]);
  const fy = S.heading(
    COL.x,
    218,
    COL.w,
    L("Fragment la tablou și jgheab", "Enlarged plan at board and tray"),
  );
  S.text(COL.x + COL.w, fy - 1.5, L("Scara 1:25", "Scale 1:25"), { a: "end" });
  const f = view(COL.x, fy + 2 + 9230 / 25, 25, { ou: 4400 });
  const area = [COL.x, fy + 2, COL.w, 110];
  S.clip(...area, () => {
    architecture(S, f, { withFurniture: false });
    band(S, f, tp, tray.size.w, { c: COLOR.tray, fill: TINT.tray, R: 200, w: 0.6 });
    for (let x = 6100; x < 9000; x += 250)
      S.line(...f(x, 7110), ...f(x, 7290), { w: 0.18, c: COLOR.tray });
    for (let y_ = 7500; y_ < 8350; y_ += 250)
      S.line(...f(5660, y_), ...f(5840, y_), { w: 0.18, c: COLOR.tray });
    S.box(f, te.min[0], te.min[1], te.max[0], te.max[1], { w: 0.7, fill: "#fff" });
    S.poly([f(te.min[0], te.min[1]), f(te.max[0], te.min[1]), f(te.max[0], te.max[1])], {
      closed: true,
      w: 0,
      fill: INK,
    });
    // plecările intră în jgheab și merg în paralel până la tablou
    const lanes = [
      ["C1", 5750, 5700],
      ["C2", 6750, 5700],
      ["C5", 7200, 6900],
      ["C3", 9000, 7200],
      ["C4", 9000, 7200],
      ["C6", 7800, 9000],
    ];
    lanes.forEach(([id, x, y0], i) => {
      const lane = 7130 + i * 26;
      const up = 5680 + i * 26;
      const pts =
        id === "C1"
          ? [
              [up, y0],
              [up, 8090],
            ]
          : id === "C3" || id === "C4"
            ? [
                [10900, lane],
                [up, lane],
                [up, 8090],
              ]
            : [
                [x, y0],
                [x, lane],
                [up, lane],
                [up, 8090],
              ];
      pipe(S, f, pts, { c, w: 0.4, R: 270 - 26 * i, weight: 0 });
    });
    for (const [x, y_] of [
      [5250, 8850],
      [7200, 6600],
    ]) {
      const [px, py] = f(x, y_);
      luminaire(px, py, 12);
    }
  });
  S.rect(...area, { w: 0.25, c: "#5a6778" });
  const put = (x, y_, rows, o = {}) =>
    S.lines(...f(x, y_), rows, { a: "middle", mask: true, ...o });
  put(6750, 6570, ["C2"], { c });
  put(5690, 6570, ["C1"], { c });
  put(7800, 8500, ["C6"], { c });
  put(7990, 7440, ["C3, C4"], { c });
  put(7200, 6600, ["C5"], { c });
  put(5250, 8850, ["C7"], { c });
  put(6350, 8400, ["TE-01", "400×600"]);
  put(6500, 6950, ["JC-01 · 200×60"], { c: COLOR.tray });
  S.dimY(
    [7300, 7725].map((q) => f(0, q)[1]),
    f(8150, 0)[0],
    ["425"],
    { c: INK },
  );
  return S;
}

/* ---------- SI-01 ---------- */

function sprinklers(lang) {
  const S = start(lang, {
    code: "SI-01",
    no: 6,
    scale: "1:50",
    title: { ro: "Stingere cu sprinklere. Plan etaj 2", en: "Sprinklers. Level 2 plan" },
  });
  const L = (ro, en) => S.L(ro, en);
  const v = planBase(S);
  const within = PLAN_AREA;
  const c = COLOR.sprinkler;
  const heads = terminals.filter(({ kind }) => kind === "sprinklerHead");
  const inRoom = (id) => heads.filter((h) => h.room === id).map(({ at }) => at);
  const head = (x, y, r = 1.5) => {
    S.circle(x, y, r, { w: 0.4, c, fill: "#fff" });
    S.circle(x, y, r * 0.4, { w: 0, fill: c });
  };
  // Aria aferentă fiecărui cap: camera împărțită la jumătatea distanței dintre capete
  for (const room of rooms) {
    const f = roomFaces(room);
    const cuts = (axis) => {
      const values = [...new Set(inRoom(room.id).map((p) => p[axis]))].sort((a, b) => a - b);
      return values.slice(1).map((value, i) => (value + values[i]) / 2);
    };
    for (const x of cuts(0))
      S.line(...v(x, f.y[0]), ...v(x, f.y[1]), { w: 0.18, c: "#e0a3a8", dash: "1.2 1.2" });
    for (const y of cuts(1))
      S.line(...v(f.x[0], y), ...v(f.x[1], y), { w: 0.18, c: "#e0a3a8", dash: "1.2 1.2" });
  }
  const main = sprinklerRuns[0];
  for (const run of sprinklerRuns)
    for (const flat of planParts(run).flat)
      pipe(
        S,
        v,
        flat.map(([x, y]) => [x, y]),
        { c, w: run === main ? 1.1 : 0.55, R: 40, weight: 4 },
      );
  // Derivațiile verticale din principală la +3,150
  for (const [x, y] of [
    [5000, 7450],
    [7800, 7450],
    [10500, 7450],
    [10800, 7450],
    [16500, 7450],
  ])
    S.circle(...v(x, y), 1, { w: 0.4, c, fill: "#fff" });
  for (const { at } of heads) {
    const [x, y] = v(...at);
    head(x, y);
    S.block(x - 2, y - 2, x + 2, y + 2, 12);
  }
  const [rx, ry] = v(5000, 11500);
  S.circle(rx, ry, 2, { w: 0.6, c, fill: "#fff" });
  S.circle(rx, ry, 0.8, { w: 0, fill: c });
  const valve = (x, y) => {
    S.poly(
      [
        [x - 1.8, y - 2.6],
        [x + 1.8, y - 2.6],
        [x - 1.8, y + 2.6],
        [x + 1.8, y + 2.6],
      ],
      { closed: true, w: 0.4, c, fill: "#fff" },
    );
  };
  const flowSwitch = (x, y) => {
    S.rect(x - 1.9, y - 1.9, 3.8, 3.8, { w: 0.4, c, fill: "#fff" });
    S.text(x, y + 0.75, "F", { a: "middle", b: true, h: 1.6, c });
  };
  valve(...v(5000, 10700));
  flowSwitch(...v(5000, 10250));
  S.blockModel(v, 4850, 10100, 5150, 11650, 10);

  // Cote între capete
  const dims = (id, y, x) => {
    const f = roomFaces(rooms.find((r) => r.id === id));
    const uniq = (axis) => [...new Set(inRoom(id).map((p) => p[axis]))].sort((a, b) => a - b);
    const xs = [f.x[0], ...uniq(0), f.x[1]];
    const ys = [f.y[0], ...uniq(1), f.y[1]];
    if (y !== undefined) {
      S.dimX(
        xs.map((u) => v(u, 0)[0]),
        v(0, y)[1],
        xs.slice(1).map((u, i) => String(u - xs[i])),
        { c: INK },
      );
      S.blockModel(v, xs[0], y - 40, xs.at(-1), y + 180, 12);
    }
    if (x !== undefined) {
      S.dimY(
        ys.map((w) => v(0, w)[1]),
        v(x, 0)[0],
        ys.slice(1).map((w, i) => String(w - ys[i])),
        { c: INK },
      );
      S.blockModel(v, x - 180, ys[0], x + 40, ys.at(-1), 12);
    }
  };
  dims("2.01", 330, 600);
  dims("2.02", 330, 6600);
  dims("2.03", 330, 12600);
  dims("2.05", 11690, 600);
  dims("2.08", 11690, 17500);
  dims("2.06", undefined, 9100);
  dims("2.07", undefined, 11550);
  dims("2.04", 6900);

  const spots = {
    2.01: [3000, 2700],
    2.02: [9000, 2700],
    2.03: [15000, 2700],
    2.04: [9000, 6100],
    2.05: [2600, 9900],
    2.06: [6900, 9600],
    2.07: [10200, 10100],
    2.08: [14600, 9900],
  };
  rooms.forEach((room) =>
    roomTag(
      S,
      v,
      room,
      [
        `${inRoom(room.id).length} ${L("capete", "heads")}`,
        `${S.num(roomArea(room) / inRoom(room.id).length, 1)} m²/${L("cap", "head")}`,
      ],
      spots[room.id],
    ),
  );
  const ax = L("ax", "CL");
  const tag = (x, y, rows, prefer) => S.tag(...v(x, y), rows, { c, within, prefer });
  tag(
    5000,
    11500,
    [L("Coloană DN50", "Riser DN50"), L("vane: vezi schema 2", "valves: see diagram 2")],
    20,
  );
  tag(5000, 9000, ["DN50", `${ax} ${S.lev(2870)}`], 0);
  tag(12000, 7450, ["DN50", `${ax} ${S.lev(2870)}`], 70);
  for (const [x, y, p] of [
    [4500, 3300, 0],
    [10500, 3300, 0],
    [16500, 3300, 0],
    [7800, 10300, 40],
    [10800, 9600, 40],
    [16500, 9400, 30],
    [3000, 7450, 290],
  ])
    tag(x, y, ["DN25", `${ax} ${S.lev(3150)}`], p);
  planFooter(S, L("Plan sprinklere, etaj 2", "Sprinkler plan, level 2"));

  /* Schema axonometrică din aceleași coordonate 3D */
  const [ox, oy] = [30, 393];
  const iso = ([x, y, z]) => [ox + (x + y * 0.42) / 100, oy - (z + y * 0.3) / 100];
  const isoLine = (pts, o) => S.poly(pts.map(iso), o);
  isoLine(
    [
      [0, 0, 0],
      [18000, 0, 0],
      [18000, 12000, 0],
      [0, 12000, 0],
    ],
    { closed: true, w: 0.18, c: "#9aa5b3" },
  );
  for (const y of [5400, 7800])
    isoLine(
      [
        [0, y, 0],
        [18000, y, 0],
      ],
      { w: 0.13, c: "#b9c1cc", dash: "2 1" },
    );
  isoLine(
    [
      [0, 0, 2600],
      [18000, 0, 2600],
      [18000, 12000, 2600],
      [0, 12000, 2600],
    ],
    { closed: true, w: 0.13, c: "#b9c1cc" },
  );
  for (const [x, y] of [
    [0, 0],
    [18000, 0],
    [18000, 12000],
    [0, 12000],
  ])
    isoLine(
      [
        [x, y, 0],
        [x, y, 2600],
      ],
      { w: 0.13, c: "#b9c1cc" },
    );
  const byDepth = [...sprinklerRuns].sort(
    (a, b) => Math.max(...b.points.map((p) => p[1])) - Math.max(...a.points.map((p) => p[1])),
  );
  for (const run of byDepth) {
    isoLine(run.points, { w: run === main ? 2.2 : 1.3, c: "#fff" });
    isoLine(run.points, { w: run === main ? 1.1 : 0.5, c, cap: "round" });
  }
  for (const { at } of heads) {
    const [x, y] = iso([...at, levels.ceiling]);
    S.poly(
      [
        [x - 1, y + 1.5],
        [x + 1, y + 1.5],
        [x, y],
      ],
      { closed: true, w: 0.25, c, fill: "#fff" },
    );
  }
  const riserAt = (z) => iso([5000, 11500, z]);
  valve(...riserAt(900));
  flowSwitch(...riserAt(1700));
  S.viewTitle(
    26,
    402.6,
    "2",
    L("Schemă axonometrică a rețelei", "Axonometric diagram of the network"),
    L("Fără scară pe adâncime; x și z la 1:100", "Depth not to scale; x and z at 1:100"),
  );

  /* Detaliul de coborâre la cap, 1:20 */
  const d = view(276, 510, 20, { ou: 0 });
  // tăietură prin hol, spre vest: y 6900–7950 → 0–1050; principală la y = 7450
  S.solid(d, 0, 3500, 2300, 3700, { step: 1.4 });
  S.box(d, 0, 2600, 2300, 2650, { w: 0.25, c: "#5a6778", fill: "#eef1f5" });
  const drop = (x, z, w) => {
    S.line(...d(x, z), ...d(x, 2625), { w, c });
    S.box(d, x - 45, 2585, x + 45, 2600, { w: 0.35, c, fill: "#fff" });
    S.line(...d(x, 2585), ...d(x, 2550), { w: 0.7, c });
    S.line(...d(x - 30, 2548), ...d(x + 30, 2548), { w: 0.5, c });
  };
  drop(500, 2870, 0.9);
  S.circle(...d(500, 2870), 1.5, { w: 0.5, c, fill: "#fff" });
  S.line(...d(1250, 3150), ...d(2300, 3150), { w: 1.2, c });
  drop(1500, 3150, 0.9);
  for (const x of [1250, 2150]) {
    S.line(...d(x, 3500), ...d(x, 3167), { w: 0.35 });
    S.circle(...d(x, 3150), 1.1, { w: 0.35 });
  }
  S.tag(...d(530, 2890), ["DN50", L("hol", "corridor")], { c, prefer: 80, radii: [9], dot: false });
  S.tag(...d(1700, 3150), [L("Ramură DN25", "DN25 branch"), L("în birouri", "in offices")], {
    c,
    prefer: 300,
    radii: [5],
    dot: false,
  });
  S.dimY(
    [2600, 2870].map((z) => d(0, z)[1]),
    d(230, 0)[0],
    ["270"],
    { c: INK },
  );
  S.dimY(
    [2600, 3150].map((z) => d(0, z)[1]),
    d(1200, 0)[0],
    ["550"],
    { c: INK },
  );
  for (const z of [2600, 3500]) S.level(394, d(0, z)[1], z, { len: 12 });
  S.level(394, d(0, 3150)[1], 3150, { len: 13, label: `${ax} ${S.lev(3150)}` });
  S.level(394, d(0, 2870)[1], 2870, { len: 13, label: `${ax} ${S.lev(2870)}` });
  S.viewTitle(
    276,
    402.6,
    "3",
    L("Coborâre la capul de sprinkler", "Sprinkler drop"),
    L("Scara 1:20", "Scale 1:20"),
  );

  /* Dreapta */
  let y = S.legend(COL.x, 15, COL.w, [
    {
      label: L("Conductă principală DN50", "Main pipe DN50"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 1.1, c }),
    },
    {
      label: L("Ramură DN25", "Branch DN25"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.55, c }),
    },
    {
      label: L("Cap de sprinkler în tavan", "Ceiling sprinkler head"),
      draw: (x, cy) => head(x, cy),
    },
    {
      label: L("Urcare din principală la ramură", "Rise from main to branch"),
      draw: (x, cy) => {
        S.line(x - 7, cy, x + 7, cy, { w: 0.55, c });
        S.circle(x, cy, 1, { w: 0.4, c, fill: "#fff" });
      },
    },
    {
      label: L("Coloană DN50", "Riser DN50"),
      draw: (x, cy) => {
        S.circle(x, cy, 2, { w: 0.6, c });
        S.circle(x, cy, 0.8, { w: 0, fill: c });
      },
    },
    {
      label: L("Vană de sector, poziție propusă", "Zone valve, proposed position"),
      draw: (x, cy) => valve(x, cy),
    },
    {
      label: L("Indicator de curgere, poziție propusă", "Flow switch, proposed position"),
      draw: (x, cy) => flowSwitch(x, cy),
    },
    {
      label: L("Limita ariei aferente unui cap", "Limit of area served by one head"),
      draw: (x, cy) => S.line(x - 7, cy, x + 7, cy, { w: 0.25, c: "#e0a3a8", dash: "1.2 1.2" }),
    },
  ]);
  const stats = rooms.map((room) => {
    const pts = inRoom(room.id);
    const f = roomFaces(room);
    const near =
      pts.length > 1
        ? pts.flatMap((p, i) =>
            pts
              .slice(i + 1)
              .filter((q) => p[0] === q[0] || p[1] === q[1])
              .map((q) => Math.hypot(p[0] - q[0], p[1] - q[1])),
          )
        : [];
    const axisMax = (axis) => {
      const vals = [...new Set(pts.map((p) => p[axis]))].sort((a, b) => a - b);
      return {
        gap: Math.max(0, ...vals.slice(1).map((q, i) => q - vals[i])),
        wall: Math.max(vals[0] - f[axis ? "y" : "x"][0], f[axis ? "y" : "x"][1] - vals.at(-1)),
      };
    };
    const [a, b] = [axisMax(0), axisMax(1)];
    return {
      room,
      count: pts.length,
      area: roomArea(room),
      gap: near.length ? Math.max(a.gap, b.gap) : 0,
      wall: Math.max(a.wall, b.wall),
    };
  });
  const max = (key) => Math.max(...stats.map((s) => s[key]));
  y = S.table(COL.x, y + 5, {
    title: L("Capete pe încăperi, distanțe din model", "Heads by room, distances from the model"),
    total: true,
    cols: [
      { t: L("Încăpere", "Room"), w: 45 },
      { t: L("Arie,|m²", "Area,|m²"), w: 16, a: "end" },
      { t: L("Capete", "Heads"), w: 16, a: "end" },
      { t: L("Arie / cap,|m²", "Area / head,|m²"), w: 25, a: "end" },
      { t: L("Max. între|capete, mm", "Max. head|spacing, mm"), w: 28, a: "end" },
      { t: L("Max. până la|perete, mm", "Max. to|wall, mm"), w: 28, a: "end" },
    ],
    head: 2,
    rows: [
      ...stats.map((s) => [
        `${s.room.id} ${s.room.name[lang]}`,
        S.num(s.area, 1),
        String(s.count),
        S.num(s.area / s.count, 1),
        String(s.gap),
        String(s.wall),
      ]),
      [
        L("Total / maxim", "Total / maximum"),
        S.num(
          stats.reduce((a, s) => a + s.area, 0),
          1,
        ),
        String(heads.length),
        S.num(Math.max(...stats.map((s) => s.area / s.count)), 1),
        String(max("gap")),
        String(max("wall")),
      ],
    ],
  });
  // Două ramuri pornesc din aceeași urcare: segmentele identice se numără o dată.
  const lengths = { DN50: 0, DN25: 0 };
  const seen = new Set();
  for (const run of sprinklerRuns)
    for (const [a, b] of segments(run)) {
      const key = [run.label, a.join(), b.join()].join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      lengths[run.label] += Math.hypot(...a.map((value, i) => value - b[i])) / 1000;
    }
  y = S.table(COL.x, y + 6, {
    title: L("Conducte și armături", "Pipes and fittings"),
    cols: [
      { t: L("Element", "Item"), w: 100 },
      { t: L("U.M.", "Unit"), w: 24 },
      { t: L("Cantitate", "Quantity"), w: 34, a: "end" },
    ],
    rows: [
      [
        L("Conductă DN50, coloană și principală", "Pipe DN50, riser and main"),
        "m",
        S.num(lengths.DN50, 1),
      ],
      [
        L("Conductă DN25, ramuri și coborâri", "Pipe DN25, branches and drops"),
        "m",
        S.num(lengths.DN25, 1),
      ],
      [
        L("Cap de sprinkler, montaj în tavan", "Sprinkler head, ceiling mounted"),
        L("buc.", "pcs"),
        String(heads.length),
      ],
      [L("Vană de sector DN50", "Zone valve DN50"), L("buc.", "pcs"), "1"],
      [L("Indicator de curgere DN50", "Flow switch DN50"), L("buc.", "pcs"), "1"],
    ],
  });
  y = S.table(COL.x, y + 6, {
    title: L("Niveluri", "Levels"),
    cols: [
      { t: L("Element", "Item"), w: 100 },
      { t: L("Nivel, m", "Level, m"), w: 58, a: "end" },
    ],
    rows: [
      [
        L(
          "Principală DN50 în hol, sub grinzi, ax",
          "DN50 main in the corridor, below beams, centreline",
        ),
        S.lev(2870),
      ],
      [
        L(
          "Ramuri DN25, între grinzi, peste canalele de aer, ax",
          "DN25 branches, between beams, above ducts, centreline",
        ),
        S.lev(3150),
      ],
      [
        L("Fața inferioară a grinzilor 300×550", "Underside of 300×550 beams"),
        S.lev(levels.beamSoffit),
      ],
      [
        L("Fața inferioară a tavanului fals", "Underside of suspended ceiling"),
        S.lev(levels.ceiling),
      ],
    ],
  });
  S.notes(COL.x, y + 6, COL.w, [
    L(
      "Aria pe cap este aria camerei, între fețele pereților, împărțită la numărul de capete.",
      "Area per head is the room area, between wall faces, divided by the number of heads.",
    ),
    L(
      "Clasa de risc, dimensionarea hidraulică și verificarea față de normativ revin proiectantului autorizat; mostra nu le conține.",
      "Hazard class, hydraulic sizing and code verification belong to the licensed designer; the sample does not contain them.",
    ),
    L(
      "Vana de sector și indicatorul de curgere au poziție orientativă și nu există în modelul de date.",
      "The zone valve and flow switch positions are indicative and are not in the data model.",
    ),
  ]);
  const fy = S.heading(
    COL.x,
    218,
    COL.w,
    L("Fragment la ramificațiile din hol", "Enlarged plan at the corridor branches"),
  );
  S.text(COL.x + COL.w, fy - 1.5, L("Scara 1:25", "Scale 1:25"), { a: "end" });
  const f = view(COL.x, fy + 2 + 9250 / 25, 25, { ou: 4150 });
  const area = [COL.x, fy + 2, COL.w, 110];
  S.clip(...area, () => {
    architecture(S, f, { withFurniture: false });
    for (const run of [...sprinklerRuns.slice(1), main])
      for (const flat of planParts(run).flat)
        band(
          S,
          f,
          flat.map(([x, y_]) => [x, y_]),
          run.size.d,
          {
            c,
            fill: run === main ? "#f8dcdf" : "#fff",
            w: 0.45,
            R: run === main ? 60 : 1,
            axis: run === main,
          },
        );
    for (const [x, y_] of [
      [5000, 7450],
      [7800, 7450],
    ])
      S.circle(...f(x, y_), 1.7, { w: 0.5, c, fill: "#fff" });
    for (const { at } of heads) head(...f(...at), 2.4);
  });
  S.rect(...area, { w: 0.25, c: "#5a6778" });
  const put = (x, y_, rows, o = {}) =>
    S.lines(...f(x, y_), rows, { a: "middle", mask: true, c, ...o });
  put(6750, 7640, [`DN50 · ${ax} ${S.lev(2870)}`]);
  put(5330, 8500, ["DN50", `${ax} ${S.lev(2870)}`]);
  put(4780, 7090, ["DN25", `${ax} ${S.lev(3150)}`]);
  put(7470, 8300, ["DN25", `${ax} ${S.lev(3150)}`]);
  put(5400, 7230, [L("cap în hol", "corridor head")], { bold0: false });
  put(7800, 7230, [L("urcare la +3,150", "rise to +3.150")], { bold0: false });
  S.dimX(
    [4500, 5000, 5400, 7800].map((x) => f(x, 0)[0]),
    f(0, 6800)[1],
    ["500", "400", "2400"],
    { c: INK },
  );
  S.dimY(
    [7450, 7725].map((q) => f(0, q)[1]),
    f(6300, 0)[0],
    ["275"],
    { c: INK },
  );
  return S;
}

/** `crop` = [x, y, lățime] pe planșă, în mm; raportul este 3:2. */
export const sheets = [
  { code: "co-01", crop: [142, 99.7, 134], build: coordinationSheet },
  { code: "hv-01", crop: [148.5, 130.5, 145], build: ventilation },
  { code: "it-01", crop: [118, 112, 120], build: heating },
  { code: "is-01", crop: [46, 44, 150], build: plumbingSheet },
  { code: "ie-01", crop: [118, 100.3, 120], build: lighting },
  { code: "si-01", crop: [62, 44, 113], build: sprinklers },
  {
    code: "ar-01",
    crop: [0, 0, 270],
    raster: { width: 270, height: 180, background: "#0e141b" },
    build: cadSheet,
  },
];
