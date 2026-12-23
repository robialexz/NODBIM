// Exportă clădirea demonstrativă ca IFC4: `bun scripts/demo-ifc.mjs`.
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import {
  allRuns,
  beams,
  columns,
  equipment,
  levels,
  radiators,
  rooms,
  segments,
  terminals,
  walls,
} from "../src/lib/demo-building.ts";

const lines = [];
const add = (text) => {
  lines.push(`#${lines.length + 1}=${text};`);
  return `#${lines.length}`;
};
const real = (value) => {
  const text = String(Math.round(value * 1000) / 1000);
  return text.includes(".") ? text : `${text}.`;
};
const list = (refs) => `(${refs.join(",")})`;
/** Textul STEP este ASCII; diacriticele se scriu cu \X2\. */
const str = (text) =>
  `'${text.replaceAll("'", "''").replace(/[^\x20-\x7e]/g, (c) => `\\X2\\${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}\\X0\\`)}'`;

/** GUID IFC stabil, ca exportul să nu se schimbe fără motiv. */
const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
const guid = (key) => {
  let value = BigInt(`0x${createHash("sha256").update(key).digest("hex").slice(0, 32)}`);
  let id = "";
  for (let i = 0; i < 22; i++) {
    id = alphabet[Number(value % 64n)] + id;
    value /= 64n;
  }
  return `'${id}'`;
};

const point = (p) => add(`IFCCARTESIANPOINT((${p.map(real).join(",")}))`);
const direction = (d) => add(`IFCDIRECTION((${d.map(real).join(",")}))`);
const origin = point([0, 0, 0]);
const world = add(`IFCAXIS2PLACEMENT3D(${origin},$,$)`);
const flat = add(`IFCAXIS2PLACEMENT2D(${point([0, 0])},$)`);
const up = direction([0, 0, 1]);
const context = add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,0.01,${world},$)`);
const body = add(
  `IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${context},$,.MODEL_VIEW.,$)`,
);
const units = add(
  `IFCUNITASSIGNMENT(${list([
    add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),
    add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),
    add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),
  ])})`,
);
const project = add(
  `IFCPROJECT(${guid("project")},$,${str("Etaj de birouri, clădire demonstrativă")},${str("Clădire fictivă, realizată de NOD BIM pentru prezentare. Nu se folosește la execuție.")},$,$,$,(${context}),${units})`,
);
const place = (parent) => add(`IFCLOCALPLACEMENT(${parent},${world})`);
const sitePlace = place("$");
const site = add(
  `IFCSITE(${guid("site")},$,'Amplasament fictiv',$,$,${sitePlace},$,$,.ELEMENT.,$,$,$,$,$)`,
);
const buildingPlace = place(sitePlace);
const building = add(
  `IFCBUILDING(${guid("building")},$,'NOD BIM demo',$,$,${buildingPlace},$,$,.ELEMENT.,$,$,$)`,
);
const storeyPlace = place(buildingPlace);
const storey = add(
  `IFCBUILDINGSTOREY(${guid("storey")},$,'Etaj 2',$,$,${storeyPlace},$,$,.ELEMENT.,0.)`,
);
const aggregate = (key, parent, children) =>
  add(`IFCRELAGGREGATES(${guid(`agg-${key}`)},$,$,$,${parent},${list(children)})`);
aggregate("project", project, [site]);
aggregate("site", site, [building]);
aggregate("building", building, [storey]);

const style = (name, hex, transparency = 0) => {
  const rgb = hex.match(/\w\w/g).map((v) => real(parseInt(v, 16) / 255));
  const colour = add(`IFCCOLOURRGB($,${rgb.join(",")})`);
  const shading = add(
    `IFCSURFACESTYLERENDERING(${colour},${real(transparency)},$,$,$,$,$,$,.NOTDEFINED.)`,
  );
  return add(`IFCSURFACESTYLE('${name}',.BOTH.,(${shading}))`);
};

/** Corp extrudat din `start`, pe direcția `axis`, cu profil dreptunghiular sau circular. */
function extrude(profile, start, axis, depth, surface) {
  const [dx, dy, dz] = axis;
  // Axa locală x a profilului rămâne orizontală, ca lățimea canalului să fie pe orizontală.
  const reference = Math.abs(dz) > 0.9 ? [1, 0, 0] : [-dy, dx, 0];
  const position = add(
    `IFCAXIS2PLACEMENT3D(${point(start)},${direction(axis)},${direction(reference)})`,
  );
  const solid = add(`IFCEXTRUDEDAREASOLID(${profile},${position},${up},${real(depth)})`);
  add(`IFCSTYLEDITEM(${solid},(${surface}),$)`);
  return solid;
}
const profiles = new Map();
const profile = (size) => {
  const key = "d" in size ? `d${size.d}` : `${size.w}x${size.h}`;
  if (!profiles.has(key))
    profiles.set(
      key,
      "d" in size
        ? add(`IFCCIRCLEPROFILEDEF(.AREA.,$,${flat},${real(size.d / 2)})`)
        : add(`IFCRECTANGLEPROFILEDEF(.AREA.,$,${flat},${real(size.w)},${real(size.h)})`),
    );
  return profiles.get(key);
};
const boxSolid = ({ min, max }, surface) =>
  extrude(
    profile({ w: max[0] - min[0], h: max[1] - min[1] }),
    [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, min[2]],
    [0, 0, 1],
    max[2] - min[2],
    surface,
  );

const contained = [];
function element(type, key, name, solids, tail) {
  const shape = add(`IFCSHAPEREPRESENTATION(${body},'Body','SweptSolid',${list(solids)})`);
  const definition = add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${shape}))`);
  const ref = add(
    `${type}(${guid(key)},$,${str(name)},$,$,${place(storeyPlace)},${definition},${str(key)}${tail})`,
  );
  contained.push(ref);
  return ref;
}
function properties(key, ref, values) {
  const props = Object.entries(values).map(([name, value]) =>
    add(`IFCPROPERTYSINGLEVALUE(${str(name)},$,IFCLABEL(${str(value)}),$)`),
  );
  const set = add(`IFCPROPERTYSET(${guid(`pset-${key}`)},$,'NODBIM_Demo',$,${list(props)})`);
  add(`IFCRELDEFINESBYPROPERTIES(${guid(`rel-${key}`)},$,$,$,(${ref}),${set})`);
}

const concrete = style("Beton", "B9C1C8");
const wallStyle = style("Pereti", "E4E8EC", 0.45);
const metal = style("Echipamente", "8A98A5");

element(
  "IFCSLAB",
  "PL-2",
  "Placă etaj 2",
  [boxSolid({ min: [-150, -150, -200], max: [18150, 12150, 0] }, concrete)],
  ",.FLOOR.",
);
for (const column of columns)
  element("IFCCOLUMN", column.id, `Stâlp ${column.id}`, [boxSolid(column, concrete)], ",.COLUMN.");
for (const beam of beams)
  element("IFCBEAM", beam.id, `Grindă ${beam.id}`, [boxSolid(beam, concrete)], ",.BEAM.");

walls.forEach((wall, index) => {
  const [x0, y0] = wall.from;
  const alongX = wall.to[0] !== x0;
  const length = alongX ? wall.to[0] - x0 : wall.to[1] - y0;
  const half = wall.thickness / 2;
  const piece = (a, b, z0, z1) =>
    boxSolid(
      alongX
        ? { min: [x0 + a, y0 - half, z0], max: [x0 + b, y0 + half, z1] }
        : { min: [x0 - half, y0 + a, z0], max: [x0 + half, y0 + b, z1] },
      wallStyle,
    );
  const solids = [];
  // Pereții se opresc sub grinzi; golurile rămân între bucățile de perete.
  const top = levels.beamSoffit;
  let from = 0;
  for (const opening of wall.openings.toSorted((a, b) => a.at - b.at)) {
    const a = opening.at - opening.width / 2;
    const b = opening.at + opening.width / 2;
    if (a > from) solids.push(piece(from, a, 0, top));
    if (opening.sill > 0) solids.push(piece(a, b, 0, opening.sill));
    solids.push(piece(a, b, opening.head, top));
    from = b;
  }
  if (from < length) solids.push(piece(from, length, 0, top));
  element("IFCWALL", `P-${index + 1}`, `Perete ${wall.thickness} mm`, solids, ",.SOLIDWALL.");
});

const spaces = rooms.map((room) => {
  const box = { min: [room.x[0], room.y[0], 0], max: [room.x[1], room.y[1], levels.ceiling] };
  const solid = boxSolid(box, wallStyle);
  const shape = add(`IFCSHAPEREPRESENTATION(${body},'Body','SweptSolid',(${solid}))`);
  return add(
    `IFCSPACE(${guid(`room-${room.id}`)},$,${str(room.id)},$,$,${place(storeyPlace)},${add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${shape}))`)},${str(room.name.ro)},.ELEMENT.,.INTERNAL.,$)`,
  );
});
aggregate("spaces", storey, spaces);

const systems = {
  supply: ["Introducere aer", "3D7FD0", "SUPPLYAIR", "IFCDUCTSEGMENT"],
  return: ["Evacuare aer", "D99A3D", "RETURNAIR", "IFCDUCTSEGMENT"],
  exhaust: ["Evacuare grup sanitar", "7F9A86", "EXHAUST", "IFCDUCTSEGMENT"],
  heatingFlow: [`Încălzire tur`, "D9483B", "HEATING", "IFCPIPESEGMENT"],
  heatingReturn: [`Încălzire retur`, "3C6FB5", "HEATING", "IFCPIPESEGMENT"],
  coldWater: ["Apă rece", "2F9BD6", "DOMESTICCOLDWATER", "IFCPIPESEGMENT"],
  hotWater: ["Apă caldă", "E0625A", "DOMESTICHOTWATER", "IFCPIPESEGMENT"],
  drain: ["Canalizare menajeră", "8A6A4A", "DRAINAGE", "IFCPIPESEGMENT"],
  sprinkler: ["Sprinklere", "C8322B", "FIREPROTECTION", "IFCPIPESEGMENT"],
  tray: ["Jgheab de cabluri", "9AA3AB", "ELECTRICAL", "IFCCABLECARRIERSEGMENT"],
};
const groupMembers = (key, name, type, members) => {
  const system = add(`IFCDISTRIBUTIONSYSTEM(${guid(`sys-${key}`)},$,${str(name)},$,$,$,.${type}.)`);
  add(`IFCRELASSIGNSTOGROUP(${guid(`grp-${key}`)},$,$,$,${list(members)},$,${system})`);
  add(`IFCRELSERVICESBUILDINGS(${guid(`srv-${key}`)},$,$,$,${system},(${building}))`);
};
for (const [key, [name, colour, type, entity]] of Object.entries(systems)) {
  const surface = style(key, colour);
  const members = allRuns
    .filter((run) => run.system === key)
    .map((run) => {
      const half = "d" in run.size ? 0 : run.size.w / 2;
      const parts = segments(run);
      const solids = parts.map(([a, b], i) => {
        const delta = b.map((v, axis) => v - a[axis]);
        const length = Math.hypot(...delta);
        const axis = delta.map((v) => v / length);
        // La coturile în plan, canalul dreptunghiular se prelungește până la colțul exterior.
        const planar = (part) => part && Math.abs(part[0][2] - part[1][2]) < 1;
        const before = planar(parts[i - 1]) && planar(parts[i]) ? half : 0;
        const after = planar(parts[i + 1]) && planar(parts[i]) ? half : 0;
        return extrude(
          profile(run.size),
          a.map((v, n) => v - axis[n] * before),
          axis,
          length + before + after,
          surface,
        );
      });
      const kind = entity === "IFCCABLECARRIERSEGMENT" ? "CABLETRAYSEGMENT" : "RIGIDSEGMENT";
      const ref = element(entity, run.id, `${name} ${run.label}`, solids, `,.${kind}.`);
      properties(run.id, ref, {
        Dimensiune: run.label,
        ...(run.flow ? { Debit: `${run.flow} m³/h` } : {}),
        ...(run.insulation ? { Izolație: `${run.insulation} mm` } : {}),
      });
      return ref;
    });
  groupMembers(key, name, type, members);
}

const terminalTypes = {
  diffuser: ["IFCAIRTERMINAL", "Difuzor 600×600", ",.DIFFUSER.", { w: 595, h: 595 }],
  grille: ["IFCAIRTERMINAL", "Grilă de evacuare 600×600", ",.GRILLE.", { w: 595, h: 595 }],
  valve: ["IFCAIRTERMINAL", "Valvă de evacuare Ø125", ",.REGISTER.", { d: 160 }],
  luminaire: [
    "IFCLIGHTFIXTURE",
    "Corp de iluminat LED 600×600",
    ",.DIRECTIONSOURCE.",
    { w: 595, h: 595 },
  ],
  sprinklerHead: [
    "IFCFIRESUPPRESSIONTERMINAL",
    "Cap de sprinkler pendent",
    ",.SPRINKLER.",
    { d: 60 },
  ],
};
terminals.forEach((terminal, index) => {
  const [entity, name, tail, size] = terminalTypes[terminal.kind];
  const solid = extrude(profile(size), [...terminal.at, levels.ceiling - 40], [0, 0, 1], 40, metal);
  const key = `T-${String(index + 1).padStart(3, "0")}`;
  const ref = element(entity, key, name, [solid], tail);
  properties(key, ref, {
    Încăpere: terminal.room,
    ...(terminal.flow ? { Debit: `${terminal.flow} m³/h` } : {}),
  });
});
for (const { id, at, length } of radiators)
  element(
    "IFCSPACEHEATER",
    id,
    `Radiator tip 22, 600×${length}`,
    [
      boxSolid(
        { min: [at[0] - length / 2, at[1] - 50, 150], max: [at[0] + length / 2, at[1] + 50, 750] },
        metal,
      ),
    ],
    ",.RADIATOR.",
  );
const equipmentTypes = {
  "CTA-01": ["IFCUNITARYEQUIPMENT", ",.AIRHANDLER."],
  "TE-01": ["IFCELECTRICDISTRIBUTIONBOARD", ",.DISTRIBUTIONBOARD."],
  "DC-01": ["IFCPIPEFITTING", ",.JUNCTION."],
};
for (const item of equipment) {
  const [entity, tail] = equipmentTypes[item.id] ?? ["IFCBUILDINGELEMENTPROXY", ",$"];
  element(entity, item.id, item.name.ro, [boxSolid(item, metal)], tail);
}
add(`IFCRELCONTAINEDINSPATIALSTRUCTURE(${guid("contained")},$,$,$,${list(contained)},${storey})`);

const target = new URL("../public/resurse/nodbim-etaj-demonstrativ.ifc", import.meta.url);
writeFileSync(
  target,
  `ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');
FILE_NAME('nodbim-etaj-demonstrativ.ifc','2026-12-23T00:00:00',('NOD BIM'),('NOD BIM'),'NOD BIM demo-ifc','NOD BIM','');
FILE_SCHEMA(('IFC4'));
ENDSEC;
DATA;
${lines.join("\n")}
ENDSEC;
END-ISO-10303-21;
`,
);
console.log(`${contained.length} elemente, ${lines.length} entități`);
