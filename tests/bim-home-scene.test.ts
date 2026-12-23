import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { describe as describeElement, entries } from "../src/components/site/bim-home-copy";
import { buildModel, FACE_STRIDE } from "../src/components/site/bim-home-geometry";
import { CUT_OFF, sliceModel } from "../src/components/site/bim-home-renderer";
import {
  allRuns,
  beamClearance,
  ductInsulation,
  equipment,
  levels,
  originalTrunk,
  radiators,
  resolvedTrunk,
  runBoxes,
  supplyRuns,
  terminals,
} from "../src/lib/demo-building";

const read = (name: string) =>
  readFileSync(new URL(`../src/components/site/${name}`, import.meta.url), "utf8");
const romanian = read("BimHomeScene.html");
const english = read("BimHomeScene.en.html");

/** Atributele de care se leagă modelul 3D, în ordinea din pagină. */
const hooks = (html: string) =>
  [
    ...html.matchAll(
      /(?:data-(?:stage|beat|layer|detail|control|open-stage)|id)="((?:canvas-|bim-|property-|viewer-)?[\w-]+)"/g,
    ),
  ]
    .map((match) => match[0])
    .filter((hook) => !hook.startsWith("id=") || /"(canvas|bim|property|viewer)-/.test(hook));

test("Romanian and English scenes expose the same viewer controls", () => {
  const found = hooks(romanian);
  expect(found).toEqual(hooks(english));
  expect(found.filter((hook) => hook.startsWith("data-detail"))).toHaveLength(7);
  expect(found.filter((hook) => hook.startsWith("data-beat"))).toHaveLength(5);
  // Fiecare buton de sistem sau detaliu are proprietăți de afișat.
  const keys = found.flatMap((hook) => /^data-(?:layer|detail)="(.+)"$/.exec(hook)?.[1] ?? []);
  for (const locale of ["ro", "en"] as const)
    expect(Object.keys(entries(locale)).sort()).toEqual([...keys].sort());
});

const model = buildModel();

test("every run, terminal and piece of equipment in the data has geometry", () => {
  const drawn = model.elements.filter(({ faces }) => faces[1] > faces[0]).map(({ item }) => item);
  const runs = new Set(drawn.flatMap((item) => (item.kind === "run" ? [item.run] : [])));
  expect(allRuns.filter((run) => !runs.has(run)).map(({ id }) => id)).toEqual([]);
  expect(drawn.filter(({ kind }) => kind === "terminal")).toHaveLength(terminals.length);
  expect(drawn.filter(({ kind }) => kind === "radiator")).toHaveLength(radiators.length);
  for (const { id } of equipment)
    expect(drawn.some((item) => item.kind === "equipment" && item.id === id)).toBe(true);
  expect([model.faces, model.lines, model.flows].some((data) => data.some(Number.isNaN))).toBe(
    false,
  );
});

test("insulated trunks with their flanges stay under the beams", () => {
  for (const { item, min, max } of model.elements) {
    if (item.kind !== "run" || item.run.system !== "supply" || !("w" in item.run.size)) continue;
    const boxes = runBoxes(item.run);
    expect(min[2] * 1000).toBeGreaterThan(Math.min(...boxes.map((box) => box.min[2])) - 60);
    expect(max[2] * 1000).toBeLessThan(levels.beamSoffit);
  }
});

test("solids face outwards and the section plane fills what it cuts", () => {
  // Volumul semnat este pozitiv când fețele sunt orientate spre exterior.
  const at = (i: number) => (model.index[i] ?? 0) * FACE_STRIDE;
  const value = (i: number) => model.faces[i] ?? 0;
  const inverted = model.solids.filter(({ faces: [start, end], shell }) => {
    if (shell < 0) return false;
    let volume = 0;
    for (let i = start; i < end; i += 3) {
      const [a, b, c] = [at(i), at(i + 1), at(i + 2)];
      volume +=
        value(a) * (value(b + 1) * value(c + 2) - value(b + 2) * value(c + 1)) -
        value(a + 1) * (value(b) * value(c + 2) - value(b + 2) * value(c)) +
        value(a + 2) * (value(b) * value(c + 1) - value(b + 1) * value(c));
    }
    return volume < -1e-7;
  });
  expect(inverted.map(({ element }) => model.elements[element]?.group)).toEqual([]);

  const cut = sliceModel(model, 6.62, 1);
  const groups = new Set(cut.owners.map((owner) => model.elements[owner]?.group));
  for (const group of ["floor", "walls", "supply", "return", "fire"] as const)
    expect(groups.has(group)).toBe(true);
  expect(sliceModel(model, CUT_OFF, 1).owners).toHaveLength(0);
});

test("clicked elements report their own data in both languages", () => {
  const element = model.elements.find(({ item }) => item.kind === "run" && item.run.id === "VI-02");
  if (!element) throw new Error("VI-02 lipsește din model");
  const [ro, en] = [describeElement(element, "ro"), describeElement(element, "en")];
  expect(ro?.fields.map(([, value]) => value)).toEqual([
    "500 × 160 mm",
    "1150 m³/h",
    "4,0 m/s",
    "30 mm",
    "+2,80 m",
    "+2,69 m",
    "40 mm",
  ]);
  expect(en?.fields).toHaveLength(ro?.fields.length ?? 0);
  expect(en?.fields[2]?.[1]).toBe("4.0 m/s");
});

test("the numbers in the page copy match the building data", () => {
  const count = (kind: string) => terminals.filter((terminal) => terminal.kind === kind).length;
  const { available, required } = beamClearance(originalTrunk.h);
  const main = supplyRuns[0];
  const facts = [
    `${levels.beamSoffit - levels.ceiling} mm`,
    `${main?.flow} m³/h`,
    `${ductInsulation} mm`,
    `${beamClearance(resolvedTrunk.h).spare} mm`,
    `${available} mm`,
    `${required} mm`,
  ];
  for (const html of [romanian, english])
    for (const fact of facts) expect(html.replace(/\s+/g, " ")).toContain(fact);
  expect(romanian).toContain(`${count("sprinklerHead")} de capete`);
  expect(english).toContain(`${count("sprinklerHead")} sprinkler heads`);
  expect(romanian).toContain(`${count("luminaire")} de corpuri`);
  expect(romanian).toContain(
    `${count("diffuser")} difuzoare, ${count("grille")} grile și ${count("valve")} valve`,
  );
  expect(romanian + english).not.toContain("—");
});
