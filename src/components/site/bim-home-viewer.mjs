// Canvas renderer from the NODBIM HVAC demonstration.
const PROGRESS_MAX = 1.34;
const CUT_OFF = 4.3;
const CUT_MIN = -2.9;
const HOME = { yaw: 0, pitch: 0.555, zoom: 1, focus: [0, 0.2, 1.87], cut: CUT_OFF };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function mountBimViewer(root, locale = "ro") {
  const listeners = new AbortController();
  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, { ...options, signal: listeners.signal });
  }

  let drawBim;
  (() => {
    const palette = {
      concrete: "#c7cfd5",
      concreteEdge: "#84939f",
      slab: "#dbe0e4",
      footing: "#a6b2be",
      steel: "#64788a",
      hardware: "#3a4e60",
      supply: "#c7a269",
      brass: "#a98249",
      supplyRim: "#dac393",
      return: "#83a1bd",
      returnRim: "#abc0d2",
      returnDark: "#537796",
      electric: "#51687b",
      dark: "#263b4a",
      rubber: "#4b5960",
      ahu: "#aabac3",
      ahuRim: "#d0dce0",
      ahuDark: "#6a8294",
      valve: "#ad8650",
      teal: "#548e8e",
      tealLight: "#7eaaa6",
      blue: "#648399",
      blueLight: "#a3b7c1",
      label: "#edf1ef",
      fire: "#b2473c",
      fireRim: "#d08a7e",
      tray: "#8d999f",
      cabinet: "#c5cccb",
      cable: "#3f4c55",
      lamp: "#f6e7a6",
      filter: "#dcd5bd",
    };
    const base = [];
    const model = [];
    const shadows = [];
    let currentComponent = null;
    let currentSweep = null;
    function component(id, name, ifcClass, build) {
      const previous = currentComponent;
      currentComponent = { id, name, ifcClass };
      build();
      currentComponent = previous;
    }
    const anchors = {
      ahu: [3.29, 1.52, 1.66],
      supply: [-0.8, -1.35, 3.03],
      return: [-3.5, -2.54, 3.14],
      diffuser: [-2.15, 2.79, 2.62],
      pipes: [2.2, 3.06, 0.52],
      structure: [-5.65, -2.9, 3.8],
      hangers: [2.25, -1.3, 3.54],
      fire: [-1.4, 3.55, 3.3],
      electric: [0.43, 0.42, 1.55],
    };
    const ids = {
      "ahu-01": "ahu",
      "uta-01": "ahu",
      duct: "supply",
      ducts: "supply",
      "supply-duct": "supply",
      "return-duct": "return",
      hydronic: "pipes",
      pipe: "pipes",
      diffusers: "diffuser",
      supports: "hangers",
      architecture: "structure",
    };
    const plus = (a, b) => a.map((v, i) => v + b[i]);
    const minus = (a, b) => a.map((v, i) => v - b[i]);
    const mul = (a, s) => a.map((v) => v * s);
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    function sweep(a, b, at, build) {
      const normal = unit(minus(b, a));
      const previous = currentSweep;
      currentSweep = {
        normal,
        lo: dot(normal, a) - 0.12,
        hi: dot(normal, b) + 0.12,
        start: at - 0.065,
        end: at + 0.01,
      };
      build();
      currentSweep = previous;
    }
    const cross = (a, b) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ];
    const unit = (v) => mul(v, 1 / (Math.hypot(...v) || 1));
    const mix = (a, b, t) => plus(mul(a, 1 - t), mul(b, t));
    const center = (p) => mul(p.reduce(plus), 1 / p.length);
    const light = unit([-0.38, 0.52, 0.83]);

    function face(vertices, color, group, at, stroke = true, target = model) {
      const normal = unit(cross(minus(vertices[1], vertices[0]), minus(vertices[2], vertices[0])));
      const rgb = color
        .slice(1)
        .match(/../g)
        .map((v) => parseInt(v, 16));
      const topLight = 0.77 + 0.2 * dot(normal, light) + 0.052 * Math.max(0, normal[2]);
      const fill = rgb.map((v) => Math.round(clamp(v * topLight + 10, 0, 255)));
      target.push({
        vertices,
        original: vertices,
        normal,
        fill,
        group,
        at,
        stroke,
        sweep: currentSweep,
        ...currentComponent,
      });
    }

    function solid(a, b, color, group, at, options = {}) {
      const { stroke = true, target = model, top = color } = options;
      const [x, y, z] = a;
      const [X, Y, Z] = b;
      const vertices = [
        [x, y, z],
        [X, y, z],
        [X, Y, z],
        [x, Y, z],
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ];
      const sides = [
        [3, 2, 1, 0],
        [4, 5, 6, 7],
        [0, 1, 5, 4],
        [1, 2, 6, 5],
        [2, 3, 7, 6],
        [3, 0, 4, 7],
      ];
      sides.forEach((side, i) =>
        face(
          side.map((j) => vertices[j]),
          i === 1 ? top : color,
          group,
          at,
          stroke,
          target,
        ),
      );
    }

    function basis(direction) {
      const axis = unit(direction);
      const u = unit(cross(Math.abs(axis[2]) > 0.95 ? [0, 1, 0] : [0, 0, 1], axis));
      return [axis, u, cross(axis, u)];
    }

    function rectangularRing(point, u, v, width, height) {
      return [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([w, h]) => plus(point, plus(mul(u, (width * w) / 2), mul(v, (height * h) / 2))));
    }

    function roundRing(point, u, v, radius, segments) {
      return Array.from({ length: segments }, (_, i) => {
        const angle = (2 * Math.PI * i) / segments;
        return plus(
          point,
          plus(mul(u, radius * Math.cos(angle)), mul(v, radius * Math.sin(angle))),
        );
      });
    }

    function loft(rings, color, group, at, { cap = true, stroke = true } = {}) {
      const count = rings[0].length;
      for (let k = 1; k < rings.length; k++) {
        const start = rings[k - 1];
        const end = rings[k];
        for (let i = 0; i < count; i++) {
          const j = (i + 1) % count;
          face([start[i], start[j], end[j], end[i]], color, group, at, stroke);
        }
      }
      if (cap) {
        face([...rings[0]].reverse(), color, group, at, stroke);
        face(rings[rings.length - 1], color, group, at, stroke);
      }
    }

    function rectDuct(a, b, w, h, color, group, at, endW = w, endH = h) {
      const [, u, v] = basis(minus(b, a));
      loft(
        [rectangularRing(a, u, v, w, h), rectangularRing(b, u, v, endW, endH)],
        color,
        group,
        at,
      );
    }

    function rectFlange(p, axis, w, h, metal, group, at, thick = 0.073) {
      const [d, u, v] = basis(axis);
      const start = plus(p, mul(d, -thick / 2));
      const end = plus(p, mul(d, thick / 2));
      const outer = 0.095;
      const outerA = rectangularRing(start, u, v, w + outer, h + outer);
      const outerB = rectangularRing(end, u, v, w + outer, h + outer);
      const innerA = rectangularRing(start, u, v, w - 0.018, h - 0.018);
      const innerB = rectangularRing(end, u, v, w - 0.018, h - 0.018);
      loft([outerA, outerB], metal, group, at, { cap: false });
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        face([outerA[j], outerA[i], innerA[i], innerA[j]], metal, group, at, false);
        face([outerB[i], outerB[j], innerB[j], innerB[i]], metal, group, at, false);
        const bolt = mix(outerB[i], p, 0.04);
        roundTube(bolt, plus(bolt, mul(d, 0.025)), 0.024, palette.steel, group, at, 6);
      }
    }

    function roundTube(a, b, radius, color, group, at, segments = 10, endRadius = radius) {
      const [, u, v] = basis(minus(b, a));
      loft(
        [roundRing(a, u, v, radius, segments), roundRing(b, u, v, endRadius, segments)],
        color,
        group,
        at,
        { stroke: false },
      );
    }

    function pathDirections(points) {
      return points.map((p, i) =>
        unit(minus(points[Math.min(i + 1, points.length - 1)], points[Math.max(i - 1, 0)])),
      );
    }

    function curvedPipe(points, radius, color, at) {
      const directions = pathDirections(points);
      const rings = points.map((p, i) => {
        const d = directions[i];
        const u = [d[1], -d[0], 0];
        return roundRing(p, u, [0, 0, -1], radius, 10);
      });
      loft(rings, color, "pipes", at, { stroke: false });
    }

    function xyElbow(cx, cy, z, radius, begin, end) {
      return Array.from({ length: 8 }, (_, i) => {
        const angle = begin + ((end - begin) * i) / 7;
        return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle), z];
      });
    }

    function collar(p, axis, radius, color, at, width = 0.07, group = "pipes") {
      const d = mul(axis, width / 2);
      roundTube(minus(p, d), plus(p, d), radius, color, group, at, 12);
    }

    function floorShadow(x, y, width, height, at, strength = 0.09) {
      shadows.push({ x, y, width, height, at, strength });
    }

    function buildStructure() {
      component("slab", "Placă de beton", "IfcSlab", () => {
        solid([-6.47, -3.72, -0.35], [6.47, 4.12, -0.3], palette.footing, "structure", 0, {
          target: base,
        });
        solid([-6.5, -3.75, -0.31], [6.5, 4.15, 0], palette.concreteEdge, "structure", 0, {
          target: base,
          top: palette.slab,
        });
      });
      const bays = [
        [-6.06, -3.34, 4.07],
        [-1.94, -3.34, 4.07],
        [2.01, -3.34, 4.07],
        [6.05, -3.34, 4.07],
        [-6.06, 3.64, 3.94],
        [6.05, 3.64, 1.04],
      ];
      bays.forEach(([x, y, h], i) =>
        component("column-" + (i + 1), "Stâlp din beton C0" + (i + 1), "IfcColumn", () => {
          floorShadow(x + 0.17, y + 0.2, 0.92, 0.82, 0, 0.12);
          solid(
            [x - 0.33, y - 0.32, 0],
            [x + 0.33, y + 0.32, 0.15],
            palette.footing,
            "structure",
            0,
          );
          solid(
            [x - 0.23, y - 0.23, 0.15],
            [x + 0.23, y + 0.23, h],
            palette.concrete,
            "structure",
            0,
          );
          solid(
            [x - 0.27, y - 0.27, h - 0.15],
            [x + 0.27, y + 0.27, h],
            palette.footing,
            "structure",
            0,
          );
          for (const z of [0.4, 1.59, 2.77]) {
            if (z > h - 0.15) continue;
            for (const offset of [-0.153, 0.153]) {
              roundTube(
                [x + offset, y + 0.229, z],
                [x + offset, y + 0.241, z],
                0.022,
                palette.footing,
                "structure",
                0,
                8,
              );
            }
          }
        }),
      );
      component("beam-1", "Grindă longitudinală principală", "IfcBeam", () =>
        solid([-6.28, -3.54, 3.69], [6.27, -3.14, 4.01], palette.concrete, "structure", 0),
      );
      component("beam-2", "Grindă transversală G02", "IfcBeam", () =>
        solid([-6.26, -3.1, 3.68], [-5.86, 3.91, 3.99], palette.concrete, "structure", 0),
      );
      component("beam-3", "Grindă transversală G03", "IfcBeam", () =>
        solid([1.82, -3.14, 3.73], [2.2, 1.82, 3.98], palette.concrete, "structure", 0),
      );
      component("beam-4", "Grindă transversală G04", "IfcBeam", () =>
        solid([-2.13, -3.14, 3.73], [-1.75, 2.93, 3.98], palette.concrete, "structure", 0),
      );
      component("beam-5", "Grindă transversală G05", "IfcBeam", () =>
        solid([5.86, -3.14, 3.73], [6.25, -0.34, 3.97], palette.concrete, "structure", 0),
      );
      component("column-6", "Stâlp din beton C06", "IfcColumn", () =>
        solid([5.78, 3.43, 0.89], [6.32, 3.86, 1.04], palette.concreteEdge, "structure", 0),
      );
    }

    function buildAhu() {
      const group = "ahu",
        at = 0.1;
      floorShadow(3.32, 1.4, 4.3, 2.36, at, 0.21);
      solid([1.56, 0.1, 0], [5.28, 2.04, 0.14], palette.footing, group, at, {
        top: palette.concrete,
      });
      for (const y of [0.3, 1.72]) {
        solid([1.67, y, 0.14], [5.18, y + 0.13, 0.245], palette.hardware, group, at);
        for (const x of [1.75, 2.61, 3.97, 5.02]) {
          solid(
            [x - 0.065, y - 0.08, 0.14],
            [x + 0.065, y + 0.19, 0.29],
            palette.rubber,
            group,
            at,
          );
        }
      }
      const modules = [
        [1.73, 2.36, "#a2b2be"],
        [2.39, 3.12, "#b4c2ca"],
        [3.15, 4.08, "#9baeb9"],
        [4.11, 5.1, "#a7b7c1"],
      ];
      for (const [x, X, c] of modules) {
        solid([x, 0.32, 0.26], [X, 1.83, 1.61], c, group, at, { top: palette.ahuRim });
        for (const y of [0.31, 1.79]) {
          solid([x - 0.006, y, 0.26], [x + 0.05, y + 0.055, 1.63], palette.ahuDark, group, at);
          solid([X - 0.044, y, 0.26], [X + 0.007, y + 0.055, 1.63], palette.ahuDark, group, at);
          for (const z of [0.27, 1.55]) {
            solid([x, y, z], [X, y + 0.055, z + 0.065], palette.ahuDark, group, at);
          }
          solid(
            [x + 0.072, y + 0.004, 0.37],
            [X - 0.074, y + 0.062, 1.49],
            palette.ahuDark,
            group,
            at,
          );
          solid([x + 0.091, y + 0.055, 0.39], [X - 0.092, y + 0.077, 1.47], c, group, at);
        }
        solid([x - 0.012, 0.31, 1.603], [X + 0.012, 1.845, 1.665], palette.ahuRim, group, at);
        solid([X - 0.012, 0.33, 1.665], [X + 0.012, 1.82, 1.687], palette.steel, group, at, {
          stroke: false,
        });
        for (const y of [0.355, 1.81]) {
          for (const xx of [x + 0.042, X - 0.04]) {
            roundTube([xx, y, 1.665], [xx, y, 1.677], 0.014, palette.steel, group, at, 6);
          }
        }
        for (const zz of [0.58, 1.25]) {
          solid([x + 0.1, 1.836, zz], [x + 0.145, 1.89, zz + 0.1], palette.hardware, group, at);
          roundTube(
            [X - 0.182, 1.883, zz],
            [X - 0.182, 1.883, zz + 0.13],
            0.023,
            palette.hardware,
            group,
            at,
            8,
          );
          for (const z of [zz + 0.009, zz + 0.122]) {
            roundTube(
              [X - 0.182, 1.852, z],
              [X - 0.182, 1.883, z],
              0.019,
              palette.hardware,
              group,
              at,
              8,
            );
          }
        }
      }
      solid([2.62, 1.877, 0.97], [2.87, 1.89, 1.13], palette.dark, group, at);
      solid([2.65, 1.89, 1.015], [2.84, 1.895, 1.1], palette.blueLight, group, at, {
        stroke: false,
      });
      for (const x of [2.68, 2.73, 2.79]) {
        roundTube([x, 1.886, 0.993], [x, 1.899, 0.993], 0.012, palette.tealLight, group, at, 8);
      }
      roundTube([3.63, 1.861, 1.09], [3.63, 1.883, 1.09], 0.142, palette.steel, group, at, 18);
      roundTube([3.63, 1.883, 1.09], [3.63, 1.902, 1.09], 0.113, palette.dark, group, at, 18);
      roundTube([3.63, 1.902, 1.09], [3.63, 1.909, 1.09], 0.076, "#607f8b", group, at, 14);
      solid([4.33, 1.868, 0.59], [4.91, 1.883, 1.23], palette.steel, group, at);
      for (let i = 0; i < 8; i++) {
        const z = 0.66 + i * 0.065;
        solid([4.38, 1.882, z], [4.86, 1.902, z + 0.022], palette.hardware, group, at, {
          stroke: false,
        });
      }
      solid([5.1, 0.47, 0.38], [5.2, 1.69, 1.51], palette.ahuDark, group, at);
      rectDuct([5.19, 1.08, 0.97], [5.46, 1.08, 0.97], 1.1, 0.9, palette.rubber, group, at);
      rectFlange([5.39, 1.08, 0.97], [1, 0, 0], 1.1, 0.9, palette.ahuRim, group, at);
      for (const x of [4.28, 4.68]) {
        roundTube([x, 1.84, 0.45], [x, 2.03, 0.45], 0.102, palette.valve, group, 0.66, 14);
        collar([x, 1.95, 0.45], [0, 1, 0], 0.133, palette.ahuDark, 0.66);
      }
    }

    function ductRun({ a, b, section, w, h, group, at }) {
      const supply = group === "supply";
      const body = supply ? palette.supply : palette.return;
      const trim = supply ? palette.supplyRim : palette.returnRim;
      const axis = unit(minus(b, a));
      const fractions = section || [0, 0.26, 0.53, 0.79, 1];
      const fromEquipment = supply && Math.abs(b[0] - a[0]) > 2;
      sweep(fromEquipment ? b : a, fromEquipment ? a : b, at, () => {
        rectDuct(a, b, w, h, body, group, at);
        fractions.forEach((f) => rectFlange(mix(a, b, f), axis, w, h, trim, group, at));
      });
    }

    function buildSupply() {
      const group = "supply",
        at = 0.27,
        y = -1.3,
        z = 2.9;
      ductRun({
        a: [-5.38, y, z],
        b: [-0.15, y, z],
        section: [0, 0.24, 0.5, 0.76, 1],
        w: 0.88,
        h: 0.6,
        group,
        at,
      });
      rectDuct([-0.15, y, z], [0.48, y, z], 0.88, 0.6, palette.supply, group, at, 1.12, 0.72);
      ductRun({
        a: [0.48, y, z],
        b: [5.5, y, z],
        section: [0, 0.24, 0.5, 0.76, 1],
        w: 1.12,
        h: 0.72,
        group,
        at,
      });
      rectDuct([5.5, y, z], [5.84, y, z], 1.12, 0.72, palette.supply, group, at, 0.94, 0.7);
      ductRun({
        a: [5.79, -1.28, z],
        b: [5.79, 0.84, z],
        w: 0.9,
        h: 0.7,
        group,
        at,
        section: [0.06, 0.5, 0.96],
      });
      rectDuct(
        [5.79, 0.82, z],
        [5.79, 1.08, 2.55],
        0.9,
        0.7,
        palette.supply,
        group,
        at,
        0.88,
        0.75,
      );
      rectDuct(
        [5.79, 1.08, 2.58],
        [5.79, 1.08, 1.2],
        0.88,
        0.75,
        palette.supply,
        group,
        at,
        0.88,
        0.75,
      );
      rectFlange([5.79, 1.08, 2.15], [0, 0, 1], 0.88, 0.75, palette.supplyRim, group, at);
      rectDuct(
        [5.79, 1.08, 1.27],
        [5.57, 1.08, 0.97],
        0.88,
        0.75,
        palette.supply,
        group,
        at,
        1.1,
        0.86,
      );
      rectDuct([5.58, 1.08, 0.97], [5.41, 1.08, 0.97], 1.1, 0.86, palette.supply, group, at);
      const branches = [
        { x: -4.29, y: 1.08, w: 0.57, h: 0.37, at: 0.41 },
        { x: -2.16, y: 2.88, w: 0.65, h: 0.43, at: 0.43 },
        { x: 0.88, y: 2.88, w: 0.62, h: 0.42, at: 0.45 },
        { x: 3.35, y: 0.04, w: 0.65, h: 0.4, at: 0.47 },
      ];
      for (const branch of branches) {
        const { x, y: tail, w, h, at: branchAt } = branch;
        rectDuct(
          [x, y + 0.24, z],
          [x, y + 0.78, z - 0.05],
          w + 0.22,
          h + 0.13,
          palette.supply,
          group,
          branchAt,
          w,
          h,
        );
        rectFlange(
          [x, y + 0.55, z - 0.025],
          [0, 1, 0],
          w + 0.11,
          h + 0.07,
          palette.supplyRim,
          group,
          branchAt,
        );
        ductRun({
          a: [x, y + 0.78, z - 0.05],
          b: [x, tail, z - 0.05],
          w,
          h,
          group,
          at: branchAt,
          section: tail > 2 ? [0, 0.32, 0.63, 1] : [0, 0.5, 1],
        });
        solid(
          [x - w * 0.43, tail - 0.35, z - 0.34],
          [x + w * 0.43, tail + 0.05, z - 0.14],
          palette.brass,
          "diffuser",
          0.55,
        );
        rectDuct(
          [x, tail - 0.15, z - 0.32],
          [x, tail - 0.15, z - 0.52],
          w * 0.83,
          0.41,
          palette.supplyRim,
          "diffuser",
          0.55,
          w * 1.33,
          0.64,
        );
        solid(
          [x - w * 0.72, tail - 0.51, z - 0.58],
          [x + w * 0.72, tail + 0.21, z - 0.52],
          palette.steel,
          "diffuser",
          0.55,
        );
        solid(
          [x - w * 0.67, tail - 0.477, z - 0.598],
          [x + w * 0.67, tail + 0.177, z - 0.575],
          palette.returnRim,
          "diffuser",
          0.55,
        );
        solid(
          [x - w * 0.64, tail + 0.167, z - 0.605],
          [x + w * 0.64, tail + 0.183, z - 0.551],
          palette.hardware,
          "diffuser",
          0.55,
          { stroke: false },
        );
        for (let i = 0; i < 7; i++) {
          const lineY = tail - 0.42 + i * 0.083;
          solid(
            [x - w * 0.59, lineY, z - 0.606],
            [x + w * 0.59, lineY + 0.025, z - 0.594],
            palette.hardware,
            "diffuser",
            0.55,
            { stroke: false },
          );
        }
        floorShadow(x + 0.28, tail + 0.2, 1.13, 0.88, branchAt, 0.085);
      }
      floorShadow(0.65, -1.19, 10.95, 1.27, at, 0.085);
    }

    function buildReturn() {
      const group = "return",
        y = -2.41,
        z = 2.89,
        at = 0.58;
      ductRun({
        a: [-5.48, y, z],
        b: [0.8, y, z],
        w: 0.73,
        h: 0.5,
        group,
        at,
        section: [0, 0.23, 0.49, 0.72, 1],
      });
      rectDuct([0.8, y, z], [1.46, y, z], 0.73, 0.5, palette.return, group, at, 0.96, 0.64);
      rectFlange([1.5, y, z], [1, 0, 0], 0.96, 0.64, palette.returnRim, group, at);
      const low = 2.13;
      rectDuct([1.46, y, z], [1.46, y + 0.17, z - 0.13], 0.96, 0.64, palette.return, group, at);
      rectDuct(
        [1.46, y + 0.16, z - 0.11],
        [1.46, -1.95, low + 0.09],
        0.96,
        0.64,
        palette.return,
        group,
        at,
      );
      rectDuct([1.46, -1.97, low + 0.1], [1.46, -1.81, low], 0.96, 0.64, palette.return, group, at);
      ductRun({
        a: [1.46, -1.86, low],
        b: [1.46, 0.93, low],
        w: 0.96,
        h: 0.64,
        group,
        at,
        section: [0.06, 0.39, 0.7, 0.96],
      });
      rectDuct(
        [1.46, 0.93, low],
        [1.46, 1.12, low - 0.3],
        0.96,
        0.64,
        palette.return,
        group,
        at,
        0.86,
        0.64,
      );
      rectDuct([1.46, 1.12, low - 0.28], [1.46, 1.12, 1.25], 0.86, 0.64, palette.return, group, at);
      rectFlange([1.46, 1.12, 1.69], [0, 0, 1], 0.86, 0.64, palette.returnRim, group, at);
      rectDuct(
        [1.46, 1.12, 1.29],
        [1.61, 1.12, 0.96],
        0.86,
        0.64,
        palette.return,
        group,
        at,
        1.02,
        0.73,
      );
      rectDuct([1.6, 1.12, 0.96], [1.77, 1.12, 0.96], 1.02, 0.73, palette.ahuDark, group, at);
      rectFlange([1.7, 1.12, 0.96], [1, 0, 0], 1.02, 0.73, palette.returnRim, group, at);
      for (const [x, tail, stage] of [
        [-4.91, 2.98, 0.61],
        [-0.53, 1.72, 0.64],
      ]) {
        const high = 3.55;
        rectDuct(
          [x, y + 0.22, z],
          [x, y + 0.42, z + 0.48],
          0.64,
          0.43,
          palette.return,
          group,
          stage,
          0.53,
          0.36,
        );
        rectDuct(
          [x, y + 0.41, z + 0.46],
          [x, -1.87, high],
          0.53,
          0.36,
          palette.return,
          group,
          stage,
        );
        ductRun({
          a: [x, -1.89, high],
          b: [x, tail - 0.38, high],
          w: 0.53,
          h: 0.36,
          group,
          at: stage,
          section: [0.08, 0.42, 0.7, 1],
        });
        rectDuct(
          [x, tail - 0.39, high],
          [x, tail - 0.12, high - 0.19],
          0.53,
          0.36,
          palette.return,
          group,
          stage,
          0.53,
          0.49,
        );
        rectDuct(
          [x, tail - 0.12, high - 0.18],
          [x, tail - 0.12, z - 0.28],
          0.53,
          0.49,
          palette.returnRim,
          group,
          stage,
          0.71,
          0.64,
        );
        solid(
          [x - 0.43, tail - 0.47, z - 0.36],
          [x + 0.43, tail + 0.24, z - 0.285],
          palette.returnDark,
          group,
          stage,
        );
        solid(
          [x - 0.39, tail - 0.44, z - 0.374],
          [x + 0.39, tail + 0.21, z - 0.355],
          palette.returnRim,
          group,
          stage,
        );
        for (let i = 0; i < 6; i++) {
          const yBar = tail - 0.38 + i * 0.104;
          solid(
            [x - 0.37, yBar, z - 0.384],
            [x + 0.37, yBar + 0.035, z - 0.368],
            palette.returnDark,
            group,
            stage,
            { stroke: false },
          );
        }
        floorShadow(x + 0.28, tail + 0.15, 0.99, 0.86, stage, 0.075);
      }
      floorShadow(-1.2, -2.08, 8.5, 1.09, at, 0.07);
    }

    function valve(x, y, z, color, at) {
      const group = "pipes";
      roundTube([x - 0.17, y, z], [x + 0.17, y, z], 0.111, palette.valve, group, at, 12);
      for (const dx of [-0.15, 0.15]) collar([x + dx, y, z], [1, 0, 0], 0.149, color, at, 0.055);
      roundTube([x, y, z + 0.07], [x, y, z + 0.24], 0.051, palette.hardware, group, at, 8);
      roundTube([x, y, z + 0.23], [x, y, z + 0.27], 0.071, palette.valve, group, at, 8);
      const wheelZ = z + 0.29;
      const spokes = [];
      for (let i = 0; i < 14; i++) {
        const a = (i * Math.PI) / 7;
        spokes.push([x + 0.143 * Math.cos(a), y + 0.143 * Math.sin(a), wheelZ]);
      }
      for (let i = 0; i < 14; i++) {
        roundTube(spokes[i], spokes[(i + 1) % 14], 0.016, palette.hardware, group, at, 6);
      }
      for (let i = 0; i < 14; i += 5)
        roundTube([x, y, wheelZ], spokes[i], 0.014, palette.hardware, group, at, 6);
    }

    function buildHydronic() {
      const group = "pipes";
      const routes = [
        {
          y: 2.66,
          z: 0.46,
          x: 4.28,
          rad: 0.31,
          color: palette.teal,
          trim: palette.tealLight,
          at: 0.67,
        },
        {
          y: 3.23,
          z: 0.46,
          x: 4.68,
          rad: 0.33,
          color: palette.blue,
          trim: palette.blueLight,
          at: 0.73,
        },
      ];
      for (const { y, z, x, rad, color, trim, at } of routes) {
        const radius = 0.087,
          x0 = -5.19;
        const elbow = xyElbow(x - rad, y - rad, z, rad, Math.PI / 2, 0);
        const route = [[x0, y, z], ...elbow, [x, 2.04, z]];
        sweep([x, y, z], [x0, y, z], at, () => {
          curvedPipe(route, radius, color, at);
          for (const cx of [-4.68, -3.29, -1.88, -0.42, 1.19, 2.45, 3.42]) {
            collar([cx, y, z], [1, 0, 0], radius + 0.023, trim, at, 0.057);
          }
          collar([x, 2.19, z], [0, 1, 0], radius + 0.03, trim, at, 0.072);
          roundTube([x0 - 0.1, y, z], [x0 + 0.09, y, z], 0.114, palette.hardware, group, at, 12);
          roundTube([x0 - 0.12, y, z], [x0 - 0.075, y, z], 0.135, trim, group, at, 12);
        });
        valve(x > 4.5 ? 2.55 : 2.91, y, z, trim, 0.81);
        floorShadow(-0.52, y + 0.07, 9.95, 0.29, at, 0.11);
      }
      for (const x of [-4.28, -2.34, -0.18, 1.63, 3.58]) {
        solid([x - 0.13, 2.49, 0.02], [x + 0.13, 3.38, 0.075], palette.steel, group, 0.78);
        for (const [y, z] of [
          [2.66, 0.46],
          [3.23, 0.46],
        ]) {
          solid(
            [x - 0.035, y - 0.039, 0.075],
            [x + 0.035, y + 0.039, z - 0.058],
            palette.ahuDark,
            group,
            0.78,
          );
          collar([x, y, z], [1, 0, 0], 0.115, palette.hardware, 0.78, 0.055);
        }
      }
    }

    function buildHangers() {
      const group = "hangers";
      for (const [x, y, z, w, h, top, at] of [
        [-4.9, -1.3, 2.9, 0.88, 0.6, 3.85, 1.22],
        [-1.95, -1.3, 2.9, 0.88, 0.6, 3.8, 1.22],
        [2.01, -1.3, 2.9, 1.12, 0.72, 3.8, 1.26],
        [4.8, -1.3, 2.9, 1.12, 0.72, 3.82, 1.26],
        [-3.65, -2.41, 2.89, 0.73, 0.5, 3.83, 1.28],
        [0.38, -2.41, 2.89, 0.73, 0.5, 3.83, 1.28],
      ]) {
        const bottom = z - h / 2 - 0.085;
        solid(
          [x - 0.038, y - w / 2 - 0.13, bottom],
          [x + 0.038, y + w / 2 + 0.13, bottom + 0.06],
          palette.steel,
          group,
          at,
        );
        for (const yy of [y - w / 2 - 0.085, y + w / 2 + 0.085]) {
          roundTube([x, yy, bottom - 0.022], [x, yy, top], 0.017, palette.steel, group, at, 8);
          roundTube(
            [x, yy, bottom - 0.028],
            [x, yy, bottom + 0.021],
            0.032,
            palette.hardware,
            group,
            at,
            6,
          );
          solid(
            [x - 0.064, yy - 0.064, top - 0.025],
            [x + 0.064, yy + 0.064, top + 0.025],
            palette.steel,
            group,
            at,
          );
        }
      }
      for (const [x, y, z, w, h, at] of [
        [-0.53, 0.32, 3.55, 0.53, 0.36, 1.31],
        [-2.16, 1.82, 2.85, 0.65, 0.43, 1.31],
        [0.88, 2.11, 2.85, 0.62, 0.42, 1.32],
      ]) {
        const bottom = z - h / 2 - 0.095;
        solid(
          [x - w / 2 - 0.13, y - 0.038, bottom],
          [x + w / 2 + 0.13, y + 0.038, bottom + 0.06],
          palette.steel,
          group,
          at,
        );
        for (const xx of [x - w / 2 - 0.082, x + w / 2 + 0.082]) {
          roundTube([xx, y, bottom - 0.023], [xx, y, 3.84], 0.016, palette.steel, group, at, 8);
          solid(
            [xx - 0.055, y - 0.055, 3.82],
            [xx + 0.055, y + 0.055, 3.86],
            palette.steel,
            group,
            at,
          );
        }
      }
    }

    function buildFire() {
      const group = "fire",
        y = 3.55,
        z = 3.3,
        x0 = -5.5,
        x1 = 4.95;
      solid([x0 - 0.17, y - 0.17, 0], [x0 + 0.17, y + 0.17, 0.05], palette.steel, group, 0.9);
      sweep([x0, y, 0], [x0, y, z], 0.93, () => {
        roundTube([x0, y, 0.05], [x0, y, z + 0.06], 0.068, palette.fire, group, 0.93);
        roundTube([x0, y, 0.95], [x0, y, 1.33], 0.125, palette.fire, group, 0.93, 14);
        for (const cz of [0.4, 0.93, 1.35, 2.1, 2.9])
          collar(
            [x0, y, cz],
            [0, 0, 1],
            cz === 0.93 || cz === 1.35 ? 0.16 : 0.093,
            palette.fireRim,
            0.93,
            0.06,
            group,
          );
        roundTube([x0, y + 0.1, 1.14], [x0, y + 0.23, 1.14], 0.028, palette.brass, group, 0.93, 8);
        roundTube(
          [x0, y + 0.23, 1.14],
          [x0, y + 0.265, 1.14],
          0.085,
          palette.label,
          group,
          0.93,
          14,
        );
      });
      sweep([x0, y, z], [x1, y, z], 1, () => {
        roundTube([x0 - 0.06, y, z], [x1, y, z], 0.065, palette.fire, group, 1);
        for (const cx of [-5.3, -4.4, -2.5, -0.6, 1.7, 3.9, 4.92])
          collar([cx, y, z], [1, 0, 0], 0.09, palette.fireRim, 1, 0.07, group);
      });
      for (const x of [4.5, 2.9, 1.2, -1.9, -4.7])
        roundTube([x, y, z + 0.06], [x, y, 3.84], 0.014, palette.steel, group, 1.02, 6);
      for (const x of [4.7, 2.3, 0.2, -3.3]) {
        sweep([x, y, z], [x, 0.35, z], 1.05, () => {
          roundTube([x, y, z], [x, 0.35, z], 0.042, palette.fire, group, 1.05, 8);
          collar([x, y - 0.1, z], [0, 1, 0], 0.066, palette.fireRim, 1.05, 0.06, group);
          collar([x, 0.37, z], [0, 1, 0], 0.056, palette.fireRim, 1.05, 0.05, group);
        });
        for (const head of [2.3, 0.6]) {
          collar([x, head, z], [0, 1, 0], 0.06, palette.fireRim, 1.07, 0.1, group);
          roundTube([x, head, z], [x, head, 3.1], 0.021, palette.fire, group, 1.07, 8);
          roundTube([x, head, 3.1], [x, head, 3.04], 0.045, palette.brass, group, 1.07, 8);
          for (const dx of [-0.028, 0.028])
            roundTube(
              [x + dx, head, 3.04],
              [x + dx, head, 2.98],
              0.008,
              palette.brass,
              group,
              1.07,
              6,
            );
          roundTube([x, head, 2.98], [x, head, 2.966], 0.075, palette.brass, group, 1.07, 12);
        }
      }
    }

    function buildElectric() {
      const group = "electric",
        y = 0.2,
        z = 2.32;
      solid([0.06, -0.02, 0], [0.8, 0.44, 0.1], palette.hardware, group, 1.09);
      solid([0.08, 0, 0.1], [0.78, 0.42, 1.9], palette.cabinet, group, 1.09, {
        top: palette.label,
      });
      for (const [x, X] of [
        [0.1, 0.42],
        [0.44, 0.76],
      ]) {
        solid([x, 0.42, 0.14], [X, 0.437, 1.86], palette.label, group, 1.1);
        solid([x + 0.05, 0.437, 0.22], [X - 0.05, 0.443, 0.4], palette.tray, group, 1.1);
      }
      solid([0.385, 0.437, 0.95], [0.41, 0.462, 1.13], palette.hardware, group, 1.1);
      solid([0.5, 0.437, 1.42], [0.7, 0.445, 1.6], palette.dark, group, 1.1);
      for (const [x, color] of [
        [0.18, "#57a274"],
        [0.25, "#d8a83c"],
        [0.32, "#c05748"],
      ])
        roundTube([x, 0.437, 1.56], [x, 0.455, 1.56], 0.022, color, group, 1.1, 10);
      for (const x of [0.2, 0.62])
        solid([x, y - 0.03, 1.9], [x + 0.03, y + 0.03, z + 0.07], palette.tray, group, 1.11);
      for (const x of [0.32, 0.42, 0.52])
        roundTube([x, y, 1.9], [x, y, z + 0.04], 0.026, palette.cable, group, 1.11, 6);
      sweep([0.66, y, z], [-5.5, y, z], 1.17, () => {
        for (const dy of [-0.17, 0.15])
          solid([-5.5, y + dy, z], [0.66, y + dy + 0.02, z + 0.1], palette.tray, group, 1.17);
        for (let x = -5.4; x < 0.66; x += 0.38)
          solid(
            [x, y - 0.15, z + 0.005],
            [x + 0.045, y + 0.15, z + 0.025],
            palette.tray,
            group,
            1.17,
            {
              stroke: false,
            },
          );
        for (const [dy, color] of [
          [-0.08, palette.cable],
          [0, "#8a4b3e"],
          [0.08, "#4e6d80"],
        ])
          roundTube(
            [-5.45, y + dy, z + 0.055],
            [0.6, y + dy, z + 0.055],
            0.027,
            color,
            group,
            1.17,
            6,
          );
      });
      for (const x of [-5.35, -3.65, -1.4, -0.1]) {
        solid([x - 0.02, y - 0.22, z - 0.04], [x + 0.02, y + 0.22, z], palette.steel, group, 1.18);
        for (const dy of [-0.2, 0.2])
          roundTube([x, y + dy, z - 0.04], [x, y + dy, 3.84], 0.011, palette.steel, group, 1.18, 6);
      }
      for (const x of [-3.05, -1.25]) {
        roundTube([x, y + 0.17, z + 0.06], [x, 0.95, 2.53], 0.014, palette.cable, group, 1.19, 6);
        solid([x - 0.07, 0.92, 2.45], [x + 0.07, 2.08, 2.5], palette.lamp, group, 1.2, {
          stroke: false,
        });
        solid([x - 0.085, 0.9, 2.5], [x + 0.085, 2.1, 2.57], palette.label, group, 1.2);
        for (const yy of [1.1, 1.9])
          roundTube([x, yy, 2.57], [x, yy, 3.84], 0.009, palette.steel, group, 1.2, 6);
      }
      roundTube([0.78, 0.36, 0.35], [1.74, 0.36, 0.35], 0.03, palette.hardware, group, 1.2, 8);
    }

    // Interiorul CTA se desenează numai când secțiunea deschide carcasa.
    function buildAhuInterior() {
      const group = "ahu",
        at = 0.1,
        first = model.length;
      for (let i = 0; i < 6; i++)
        solid([1.98, 0.4, 0.4 + i * 0.2], [2.13, 1.76, 0.425 + i * 0.2], palette.ahuRim, group, at);
      solid([2.42, 0.37, 0.29], [2.46, 1.78, 1.58], palette.steel, group, at);
      for (let i = 0; i < 5; i++) {
        const z = 0.45 + i * 0.243;
        rectDuct(
          [2.46, 1.08, z],
          [3.02, 1.08, z],
          1.36,
          0.215,
          palette.filter,
          group,
          at,
          1.3,
          0.04,
        );
      }
      solid([3.3, 0.5, 0.29], [3.93, 1.3, 0.42], palette.hardware, group, at);
      roundTube([3.615, 0.72, 0.935], [3.615, 1.4, 0.935], 0.47, palette.ahuRim, group, at, 22);
      roundTube([3.615, 0.42, 0.935], [3.615, 0.72, 0.935], 0.15, palette.dark, group, at, 14);
      roundTube([3.615, 0.76, 0.935], [3.615, 0.78, 0.935], 0.4, palette.steel, group, at, 20);
      roundTube([3.615, 0.78, 0.935], [3.615, 1.0, 0.935], 0.1, palette.hardware, group, at, 12);
      solid([4.28, 0.42, 0.3], [4.72, 1.76, 0.35], palette.steel, group, at);
      solid([4.28, 0.42, 1.52], [4.72, 1.76, 1.57], palette.steel, group, at);
      for (let i = 0; i < 8; i++)
        for (const [j, x] of [4.36, 4.5, 4.64].entries())
          roundTube(
            [x, 0.45, 0.45 + i * 0.14],
            [x, 1.74, 0.45 + i * 0.14],
            0.042,
            j === 1 ? palette.blue : palette.teal,
            group,
            at,
            8,
          );
      for (const face of model.slice(first)) face.interior = true;
    }

    const tolerance = 0.00004;
    function sidesOf(polygon, normal, constant) {
      let front = false,
        back = false;
      for (const point of polygon.vertices) {
        const distance = dot(normal, point) - constant;
        if (distance > tolerance) front = true;
        if (distance < -tolerance) back = true;
        if (front && back) return 2;
      }
      return front ? 1 : back ? -1 : 0;
    }

    function clipPolygon(polygon, normal, constant) {
      const front = [],
        back = [];
      for (let i = 0; i < polygon.vertices.length; i++) {
        const a = polygon.vertices[i];
        const b = polygon.vertices[(i + 1) % polygon.vertices.length];
        const da = dot(normal, a) - constant;
        const db = dot(normal, b) - constant;
        if (da >= -tolerance) front.push(a);
        if (da <= tolerance) back.push(a);
        if ((da > tolerance && db < -tolerance) || (da < -tolerance && db > tolerance)) {
          const point = mix(a, b, da / (da - db));
          front.push(point);
          back.push(point);
        }
      }
      return [
        { ...polygon, vertices: front },
        { ...polygon, vertices: back },
      ];
    }

    function partition(polygons, depth = 0) {
      if (polygons.length <= 13 || depth > 36) return { leaf: polygons };
      let split;
      let minCost = Infinity;
      const stride = Math.max(1, Math.floor(polygons.length / 14));
      for (let i = 0; i < polygons.length; i += stride) {
        const candidate = polygons[i];
        const normal = candidate.normal;
        const constant = dot(normal, candidate.vertices[0]);
        let front = 0,
          back = 0,
          crossing = 0;
        for (const polygon of polygons) {
          const side = sidesOf(polygon, normal, constant);
          if (side === 2) crossing++;
          else if (side === 1) front++;
          else if (side === -1) back++;
        }
        const cost = crossing * 3.7 + Math.abs(front - back) * 0.63;
        if (cost < minCost) {
          split = { normal, constant };
          minCost = cost;
        }
      }
      const front = [],
        back = [],
        coplanar = [];
      for (const polygon of polygons) {
        const side = sidesOf(polygon, split.normal, split.constant);
        if (side === 2) {
          const [one, two] = clipPolygon(polygon, split.normal, split.constant);
          if (one.vertices.length > 2) front.push(one);
          if (two.vertices.length > 2) back.push(two);
        } else if (side === 1) front.push(polygon);
        else if (side === -1) back.push(polygon);
        else coplanar.push(polygon);
      }
      return {
        normal: split.normal,
        coplanar,
        front: partition(front, depth + 1),
        back: partition(back, depth + 1),
      };
    }

    function nearOriginalEdge(a, b, original) {
      for (let i = 0; i < original.length; i++) {
        const first = original[i],
          last = original[(i + 1) % original.length];
        const line = minus(last, first);
        if (
          Math.hypot(...cross(line, minus(a, first))) < 1e-6 &&
          Math.hypot(...cross(line, minus(b, first))) < 1e-6
        )
          return true;
      }
      return false;
    }

    function prepareTree(node) {
      for (const polygon of node.leaf || node.coplanar) {
        polygon.center = center(polygon.vertices);
        if (!polygon.stroke) continue;
        polygon.edges = polygon.vertices.map(
          (point, i) =>
            polygon.vertices === polygon.original ||
            nearOriginalEdge(
              point,
              polygon.vertices[(i + 1) % polygon.vertices.length],
              polygon.original,
            ),
        );
      }
      if (node.front) prepareTree(node.front);
      if (node.back) prepareTree(node.back);
    }

    function projectSetup(width, height, { yaw, pitch, zoom, focus }) {
      const angle = 0.6 + yaw;
      const sx = Math.cos(angle),
        sy = -Math.sin(angle);
      const dx = Math.sin(angle),
        dy = Math.cos(angle);
      const elevation = Math.sin(pitch),
        rise = Math.cos(pitch);
      const camera = [dx * rise, dy * rise, elevation];
      const right = [sx, sy, 0];
      const down = [dx * elevation, dy * elevation, -rise];
      const footprint = [
        [-6.52, -3.77, -0.35],
        [-6.52, 4.16, -0.35],
        [6.52, -3.77, -0.35],
        [6.52, 4.16, -0.35],
        [-6.25, -3.55, 4.08],
        [-6.25, 3.92, 4.02],
        [6.26, -3.53, 4.08],
        [6.31, 3.88, 1.04],
      ];
      const rows = footprint.map((p) => dot(p, down));
      const columns = footprint.map((p) => dot(p, right));
      const fit = Math.min(
        (width * 0.94) / (Math.max(...columns) - Math.min(...columns)),
        (height * 0.89) / (Math.max(...rows) - Math.min(...rows)),
      );
      const scale = fit * zoom;
      const originX = width * 0.5 - dot(focus, right) * scale;
      const originY = height * 0.5 - dot(focus, down) * scale;
      const [rx, ry] = right.map((v) => v * scale);
      const [ux, uy, uz] = down.map((v) => v * scale);
      const project = ([x, y, z]) => [
        originX + x * rx + y * ry,
        originY + x * ux + y * uy + z * uz,
      ];
      const pan = (x, y) => plus(mul(right, x / scale), mul(down, y / scale));
      return { camera, project, scale, pan };
    }

    function clipToPlane(polygon, normal, constant) {
      const side = sidesOf(polygon, normal, constant);
      if (side === 1) return null;
      if (side !== 2) return polygon;
      const clipped = clipPolygon(polygon, normal, constant)[1];
      if (clipped.vertices.length < 3) return null;
      clipped.edges = clipped.vertices.map((point, i) =>
        nearOriginalEdge(
          point,
          clipped.vertices[(i + 1) % clipped.vertices.length],
          clipped.original,
        ),
      );
      return clipped;
    }

    function contains(points, x, y) {
      let sign = 0;
      for (let i = 0; i < points.length; i++) {
        const [ax, ay] = points[i];
        const [bx, by] = points[(i + 1) % points.length];
        const side = (bx - ax) * (y - ay) - (by - ay) * (x - ax);
        if (!side) continue;
        if (sign && side > 0 !== sign > 0) return false;
        sign = side;
      }
      return sign !== 0;
    }

    const fillColors = new WeakMap();
    /** Culoarea unei fețe, calculată o singură dată pentru fiecare stare. */
    function fillColor(fill, dim, inside) {
      let colors = fillColors.get(fill);
      if (!colors) fillColors.set(fill, (colors = []));
      const blend = dim ? 0.55 : 0;
      const shade = inside ? 0.62 : 1;
      return (colors[(dim ? 2 : 0) + (inside ? 1 : 0)] ??=
        "rgb(" +
        fill.map((v, i) => Math.round(v * shade * (1 - blend) + [223, 226, 222][i] * blend)) +
        ")");
    }

    function drawPolygon(polygon, view) {
      const { ctx, project, camera, progress, selection, cut, width, height, hits, lines } = view;
      const open = cut < CUT_OFF && !polygon.ground;
      if (polygon.interior && cut > 1.85) return;
      // Într-o secțiune deschisă se văd și fețele interioare.
      const inside = dot(polygon.normal, camera) < -0.00001;
      if (inside && !open) return;
      let fade = 1;
      if (polygon.sweep) {
        const { normal, lo, hi, start, end } = polygon.sweep;
        if (progress < start) return;
        if (progress < end) {
          const fraction = (progress - start) / (end - start);
          polygon = clipToPlane(polygon, normal, lo + (hi - lo) * fraction);
          if (!polygon) return;
        }
      } else if (polygon.at > 0) {
        fade = clamp((progress - polygon.at + 0.024) / 0.027, 0, 1);
        if (!fade) return;
      }
      if (open) {
        polygon = clipToPlane(polygon, [0, 1, 0], cut);
        if (!polygon) return;
      }
      const points = polygon.vertices.map(project);
      let left = Infinity,
        right = -Infinity,
        top = Infinity,
        bottom = -Infinity;
      for (const [x, y] of points) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
      if (right < 0 || left > width || bottom < 0 || top > height) return;
      if (fade === 1) hits.push({ polygon, points });
      const active = selection === polygon.group;
      const dim = selection && !active && polygon.group !== "structure";
      const color = fillColor(polygon.fill, dim, inside);
      ctx.globalAlpha = fade;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.34;
      ctx.stroke();
      if (!polygon.stroke || inside) return;
      ctx.strokeStyle = active ? "rgba(21,61,74,.53)" : "rgba(39,52,62,.27)";
      ctx.lineWidth = (active ? 0.84 : 0.53) * lines;
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        if (polygon.edges && !polygon.edges[i]) continue;
        const next = points[(i + 1) % points.length];
        ctx.moveTo(points[i][0], points[i][1]);
        ctx.lineTo(next[0], next[1]);
      }
      ctx.stroke();
    }

    function drawTree(node, view) {
      const { camera } = view;
      const render = (polygons) => {
        for (const polygon of polygons) drawPolygon(polygon, view);
      };
      if (node.leaf) {
        render(node.leaf.slice().sort((a, b) => dot(a.center, camera) - dot(b.center, camera)));
        return;
      }
      const towardFront = dot(node.normal, camera) >= 0;
      drawTree(towardFront ? node.back : node.front, view);
      render(node.coplanar);
      drawTree(towardFront ? node.front : node.back, view);
    }

    function floorDetails(ctx, project, progress) {
      const outline = [
        [-6.49, -3.74, 0.001],
        [6.49, -3.74, 0.001],
        [6.49, 4.14, 0.001],
        [-6.49, 4.14, 0.001],
      ].map(project);
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(...outline[0]);
      for (const p of outline.slice(1)) ctx.lineTo(...p);
      ctx.closePath();
      ctx.clip();
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = "rgba(81,101,113,.15)";
      ctx.beginPath();
      for (let x = -6.5; x <= 6.51; x += 1.3) {
        ctx.moveTo(...project([x, -3.74, 0.001]));
        ctx.lineTo(...project([x, 4.14, 0.001]));
      }
      for (let y = -3.75; y <= 4.18; y += 1.32) {
        ctx.moveTo(...project([-6.5, y, 0.001]));
        ctx.lineTo(...project([6.5, y, 0.001]));
      }
      ctx.stroke();
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = "rgba(78,95,108,.34)";
      ctx.beginPath();
      for (const x of [-6.32, -2.0, 2.0, 6.32]) {
        ctx.moveTo(...project([x, -3.55, 0.002]));
        ctx.lineTo(...project([x, 3.96, 0.002]));
      }
      ctx.moveTo(...project([-6.41, -3.45, 0.002]));
      ctx.lineTo(...project([6.39, -3.45, 0.002]));
      ctx.moveTo(...project([-6.41, 3.93, 0.002]));
      ctx.lineTo(...project([6.39, 3.93, 0.002]));
      ctx.stroke();
      for (const { x, y, width, height, at, strength } of shadows) {
        const fade = at === 0 ? 1 : clamp((progress - at + 0.024) / 0.027, 0, 1);
        if (!fade) continue;
        for (let i = 0; i < 4; i++) {
          const inset = i * 0.085;
          const a = width * (0.5 - inset);
          const b = height * (0.5 - inset);
          const points = [
            [x - a, y - b],
            [x + a, y - b],
            [x + a, y + b],
            [x - a, y + b],
          ].map((p) => project([...p, 0.002]));
          ctx.fillStyle = "rgba(73,86,95," + strength * fade * 0.27 + ")";
          ctx.beginPath();
          ctx.moveTo(...points[0]);
          for (const p of points.slice(1)) ctx.lineTo(...p);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }

    const componentInfo = {
      structure: ["Structură", "IfcColumn", 0],
      ahu: ["Centrală de tratare a aerului", "IfcUnitaryEquipment", 0.1],
      supply: ["Canal de introducere", "IfcDuctSegment", 0.27],
      return: ["Canal de extracție", "IfcDuctSegment", 0.58],
      diffuser: ["Difuzor de tavan", "IfcAirTerminal", 0.55],
      pipes: ["Circuit hidronic", "IfcPipeSegment", 0.67],
      hangers: ["Suporturi suspendate", "IfcDiscreteAccessory", 1.22],
      fire: ["Rețea de sprinklere", "IfcPipeSegment", 1],
      electric: ["Tablou și jgheab electric", "IfcCableCarrierSegment", 1.1],
    };
    buildStructure();
    buildAhu();
    buildSupply();
    buildReturn();
    buildHydronic();
    buildFire();
    buildElectric();
    buildHangers();
    buildAhuInterior();
    for (const face of base) face.ground = true;
    const tree = partition(model);
    prepareTree(tree);
    const viewObjects = Object.entries(anchors).map(([id, origin]) => {
      const [name, ifcClass, at] = componentInfo[id];
      return { id, name, ifcClass, at, origin };
    });

    drawBim = function drawBim(canvas, { progress, selected, ...cam }) {
      const selection = ids[selected] || selected;
      const layout = canvas.getBoundingClientRect();
      const width = layout.width || canvas.width;
      const height = layout.height || canvas.height;
      if (!width || !height) return null;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const pixelWidth = Math.round(width * ratio),
        pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      const ctx = canvas.getContext("2d");
      const { project, camera, scale, pan } = projectSetup(width, height, cam);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      const hits = [];
      const view = {
        ctx,
        project,
        camera,
        progress,
        selection,
        width,
        height,
        hits,
        cut: cam.cut,
        lines: Math.sqrt(Math.max(1, cam.zoom)),
      };
      for (const polygon of base) drawPolygon(polygon, view);
      floorDetails(ctx, project, progress);
      drawTree(tree, view);
      ctx.globalAlpha = 1;
      return {
        project,
        camera,
        scale,
        pan,
        width,
        height,
        ratio,
        anchors: Object.fromEntries(
          viewObjects
            .filter((object) => progress + 0.015 >= object.at && object.origin[1] <= cam.cut)
            .map((object) => {
              const [x, y] = project(object.origin);
              return [object.id, { x, y }];
            }),
        ),
        /** Elementul vizibil de sub cursor și punctul lui din model. */
        pick(x, y) {
          for (let i = hits.length - 1; i >= 0; i--) {
            const { polygon, points } = hits[i];
            if (!contains(points, x, y)) continue;
            const start = plus(cam.focus, pan(x - width / 2, y - height / 2));
            const facing = dot(polygon.normal, camera);
            const distance = facing
              ? dot(polygon.normal, minus(polygon.vertices[0], start)) / facing
              : 0;
            return { group: polygon.group, point: plus(start, mul(camera, distance)) };
          }
          return null;
        },
      };
    };
  })();

  return mountControls(root, locale, listen, listeners, drawBim);
}

// Axele traseelor, în sensul de curgere; le urmează particulele animate.
const FLOWS = (() => {
  const supply = [
    [5.4, 1.08, 0.97],
    [5.79, 1.08, 1.3],
    [5.79, 1.08, 2.6],
    [5.79, 0.7, 2.9],
    [5.79, -1.3, 2.9],
    [-5.3, -1.3, 2.9],
  ];
  const flows = [
    { group: "supply", at: 0.28, points: supply },
    {
      group: "return",
      at: 0.6,
      points: [
        [-5.4, -2.41, 2.89],
        [1.46, -2.41, 2.89],
        [1.46, -1.9, 2.13],
        [1.46, 1.12, 2.13],
        [1.46, 1.12, 1.1],
        [1.75, 1.12, 0.96],
      ],
    },
    {
      group: "pipes",
      at: 0.69,
      points: [
        [-5.19, 2.66, 0.46],
        [3.97, 2.66, 0.46],
        [4.28, 2.35, 0.46],
        [4.28, 1.9, 0.46],
      ],
    },
    {
      group: "pipes",
      at: 0.75,
      points: [
        [4.68, 1.9, 0.46],
        [4.68, 2.9, 0.46],
        [4.35, 3.23, 0.46],
        [-5.19, 3.23, 0.46],
      ],
    },
    {
      group: "electric",
      at: 1.18,
      points: [
        [0.42, 0.2, 1.9],
        [0.42, 0.2, 2.38],
        [-5.45, 0.2, 2.38],
      ],
    },
  ];
  for (const [x, tail] of [
    [-4.29, 1.08],
    [-2.16, 2.88],
    [0.88, 2.88],
    [3.35, 0.04],
  ]) {
    const y = tail - 0.15;
    flows.push({
      group: "supply",
      at: 0.5,
      points: [
        [x, -1.1, 2.9],
        [x, y, 2.85],
        [x, y, 2.3],
      ],
    });
    for (const side of [-1, 0, 1])
      flows.push({
        group: "supply",
        at: 0.57,
        plume: true,
        points: [
          [x + side * 0.25, y, 2.22],
          [x + side * 0.7, y, 1.1],
        ],
      });
  }
  for (const [x, tail] of [
    [-4.91, 2.98],
    [-0.53, 1.72],
  ])
    flows.push({
      group: "return",
      at: 0.66,
      points: [
        [x, tail - 0.12, 1.7],
        [x, tail - 0.12, 3.5],
        [x, -1.9, 3.55],
        [x, -2.41, 2.9],
      ],
    });
  return flows.map((flow) => {
    const lengths = [0];
    for (let i = 1; i < flow.points.length; i++) {
      const [a, b] = [flow.points[i - 1], flow.points[i]];
      lengths.push(lengths[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
    }
    return { ...flow, lengths, length: lengths[lengths.length - 1] };
  });
})();

function pointOnFlow({ points, lengths }, distance) {
  let i = 1;
  while (i < points.length - 1 && lengths[i] < distance) i++;
  const t = clamp((distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1]), 0, 1);
  return points[i].map((v, axis) => points[i - 1][axis] * (1 - t) + v * t);
}

const FLOW_COLORS = {
  supply: "#7a4c12",
  return: "#1f4a6b",
  pipes: "#0f4b48",
  electric: "#8a6400",
};

function drawFlows(canvas, view, { time, progress, cut, highlight, moving }) {
  const { width, height, ratio, project, scale, camera } = view;
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = "round";
  const weight = clamp(scale / 38, 0.8, 3);

  if (moving) {
    for (const flow of FLOWS) {
      if (progress < flow.at) continue;
      const gap = 0.62;
      for (let d = (time * 0.00085) % gap; d < flow.length; d += gap) {
        const from = pointOnFlow(flow, d);
        if (from[1] > cut) continue;
        const to = pointOnFlow(flow, Math.min(flow.length, d + 0.19));
        const edge = Math.min(1, d / 0.3, (flow.length - d) / 0.3);
        const quiet = highlight && highlight !== flow.group ? 0.12 : 1;
        const [x1, y1] = project(from);
        const [x2, y2] = project(to);
        ctx.globalAlpha = Math.max(0, edge) * quiet * (flow.plume ? 1 - d / flow.length : 1);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = FLOW_COLORS[flow.group];
        ctx.lineWidth = 3.4 * weight;
        ctx.stroke();
        ctx.strokeStyle = flow.group === "electric" ? "#ffe07a" : "#ffffff";
        ctx.lineWidth = 1.7 * weight;
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;

  // Rotorul ventilatorului, vizibil numai cu CTA deschisă în secțiune.
  if (cut < 1.4 && cut > 0.8 && camera[1] > 0.1 && progress > 0.1) {
    const wheelY = Math.min(cut, 1);
    const turn = moving ? time * 0.004 : 0;
    const at = (radius, angle) =>
      project([3.615 + radius * Math.cos(angle), wheelY, 0.935 + radius * Math.sin(angle)]);
    ctx.strokeStyle = "#e6eef0";
    ctx.lineWidth = Math.max(1, scale * 0.028);
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const angle = turn + (i * Math.PI) / 6;
      ctx.moveTo(...at(0.13, angle));
      ctx.quadraticCurveTo(...at(0.27, angle + 0.05), ...at(0.37, angle + 0.42));
    }
    for (let i = 0; i <= 32; i++) {
      const point = at(0.385, (i * Math.PI) / 16);
      if (i) ctx.lineTo(...point);
      else ctx.moveTo(...point);
    }
    ctx.stroke();
  }

  if (cut < CUT_OFF - 0.05) {
    const outline = [
      [-6.5, cut, 0],
      [6.5, cut, 0],
      [6.5, cut, 4.15],
      [-6.5, cut, 4.15],
    ].map(project);
    ctx.setLineDash([7, 5]);
    ctx.strokeStyle = "rgba(26,110,88,.7)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(...outline[3]);
    for (const point of outline) ctx.lineTo(...point);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

const COPY = {
  ro: {
    stages: ["Arhitectură", "Ventilație", "Hidronică", "Stingere și electrice", "Model complet"],
    building: "Se construiește",
    expand: "Deschide pe tot ecranul",
    collapse: "Închide ecranul complet",
    groups: {
      structure: "Structură",
      ahu: "Centrală de tratare a aerului",
      supply: "Tubulatură de introducere",
      return: "Tubulatură de retur",
      diffuser: "Difuzor de introducere",
      pipes: "Conducte tur–retur",
      hangers: "Suport suspendat",
      fire: "Rețea de sprinklere",
      electric: "Instalație electrică",
    },
    entries: {
      architecture: [
        "ARH-01",
        "Referință arhitecturală",
        { Tip: "Planșeu, stâlpi și grinzi", Rol: "Referință de gabarit" },
      ],
      supply: [
        "V-01",
        "Tubulatură de introducere",
        { Sistem: "Introducere aer", Secțiuni: "880 × 600 / 1120 × 720 mm" },
      ],
      return: [
        "V-02",
        "Tubulatură de retur",
        { Sistem: "Retur aer", Secțiuni: "730 × 500 / 960 × 640 mm" },
      ],
      hydronic: [
        "H-01",
        "Conducte tur–retur",
        { Sistem: "Circuit de apă", "Ø exterior izolație": "174 mm" },
      ],
      ahu: [
        "CTA-01",
        "Centrală de tratare a aerului",
        { Configurație: "4 module", Gabarit: "3370 × 1510 × 1405 mm" },
      ],
      fire: [
        "S-01",
        "Rețea de sprinklere",
        { Configurație: "4 ramuri, 8 capete", Coloană: "Cu robinet și manometru" },
      ],
      electric: [
        "E-01",
        "Tablou, jgheab și iluminat",
        { Jgheab: "340 × 100 mm", Alimentează: "CTA și corpurile de iluminat" },
      ],
      "ahu-inside": [
        "CTA-01 / SECȚIUNE",
        "Interiorul centralei",
        { "Pe sensul aerului": "Registru, filtre, ventilator, baterie" },
      ],
      valve: [
        "H-01 / VANE",
        "Vane pe tur și retur",
        { Poziție: "Lângă baterie", Acționare: "Roată de manevră" },
      ],
      diffuser: [
        "V-01 / DIFUZOR",
        "Difuzor de introducere",
        { Racord: "650 × 430 mm", Placă: "936 × 720 mm" },
      ],
      flange: [
        "V-01 / FLANȘĂ",
        "Îmbinare între tronsoane",
        { Secțiune: "1120 × 720 mm", Rol: "Tronsoane demontabile" },
      ],
      hanger: [
        "V-01 / SUPORT",
        "Suport suspendat",
        { Tip: "Traversă și două tije", Susține: "Canal 620 × 420 mm" },
      ],
      sprinkler: [
        "S-01 / CAP",
        "Cap de sprinkler",
        { Montaj: "Pendent, sub ramură", Coordonare: "Între canale și grinzi" },
      ],
      panel: [
        "E-01 / TABLOU",
        "Tablou electric",
        { Gabarit: "700 × 420 × 1800 mm", Ieșire: "Pe sus, în jgheab" },
      ],
    },
  },
  en: {
    stages: [
      "Architecture",
      "Ventilation",
      "Hydronics",
      "Sprinklers and electrical",
      "Complete model",
    ],
    building: "Building",
    expand: "Open full screen",
    collapse: "Close full screen",
    groups: {
      structure: "Structure",
      ahu: "Air handling unit",
      supply: "Supply ductwork",
      return: "Return ductwork",
      diffuser: "Supply diffuser",
      pipes: "Flow and return pipework",
      hangers: "Suspended support",
      fire: "Sprinkler network",
      electric: "Electrical services",
    },
    entries: {
      architecture: [
        "ARH-01",
        "Architectural reference",
        { Type: "Slab, columns and beams", Role: "Clearance reference" },
      ],
      supply: [
        "V-01",
        "Supply ductwork",
        { System: "Supply air", Sections: "880 × 600 / 1120 × 720 mm" },
      ],
      return: [
        "V-02",
        "Return ductwork",
        { System: "Return air", Sections: "730 × 500 / 960 × 640 mm" },
      ],
      hydronic: [
        "H-01",
        "Flow and return pipework",
        { System: "Water circuit", "Insulation outside diameter": "174 mm" },
      ],
      ahu: [
        "AHU-01",
        "Air handling unit",
        { Configuration: "4 modules", Envelope: "3370 × 1510 × 1405 mm" },
      ],
      fire: [
        "S-01",
        "Sprinkler network",
        { Layout: "4 branches, 8 heads", Riser: "With valve and gauge" },
      ],
      electric: [
        "E-01",
        "Panel, cable tray and lighting",
        { Tray: "340 × 100 mm", Feeds: "AHU and luminaires" },
      ],
      "ahu-inside": [
        "AHU-01 / SECTION",
        "Inside the air handling unit",
        { "Along the airflow": "Damper, filters, fan, coil" },
      ],
      valve: [
        "H-01 / VALVES",
        "Flow and return valves",
        { Position: "Next to the coil", Operation: "Handwheel" },
      ],
      diffuser: [
        "V-01 / DIFFUSER",
        "Supply diffuser",
        { Connection: "650 × 430 mm", Plate: "936 × 720 mm" },
      ],
      flange: [
        "V-01 / FLANGE",
        "Joint between duct sections",
        { Section: "1120 × 720 mm", Role: "Removable sections" },
      ],
      hanger: [
        "V-01 / SUPPORT",
        "Suspended support",
        { Type: "Cross-bar and two rods", Carries: "620 × 420 mm duct" },
      ],
      sprinkler: [
        "S-01 / HEAD",
        "Sprinkler head",
        { Mounting: "Pendent, below the branch", Coordination: "Between ducts and beams" },
      ],
      panel: [
        "E-01 / PANEL",
        "Electrical panel",
        { Envelope: "700 × 420 × 1800 mm", Outlet: "From the top, into the tray" },
      ],
    },
  },
};

// Grupul evidențiat și etapa de la care există fiecare sistem în model.
const LAYERS = {
  architecture: { group: "structure", minimum: 0 },
  supply: { group: "supply", minimum: 1, pin: true },
  return: { group: "return", minimum: 1, pin: true },
  hydronic: { group: "pipes", minimum: 2, pin: true },
  ahu: { group: "ahu", minimum: 1, pin: true },
  fire: { group: "fire", minimum: 3, pin: true },
  electric: { group: "electric", minimum: 3, pin: true },
};
const DETAILS = {
  "ahu-inside": {
    minimum: 1,
    view: { yaw: -0.38, pitch: 0.32, zoom: 2.9, focus: [3.4, 1.1, 0.95], cut: 1.1 },
  },
  valve: {
    group: "pipes",
    minimum: 2,
    view: { yaw: -0.25, pitch: 0.5, zoom: 4.4, focus: [2.75, 2.95, 0.55] },
  },
  diffuser: {
    group: "diffuser",
    minimum: 1,
    view: { yaw: -0.2, pitch: 0.36, zoom: 3.4, focus: [-2.16, 2.75, 2.5], cut: 3.3 },
  },
  flange: {
    group: "supply",
    minimum: 1,
    view: { yaw: 0.15, pitch: 0.75, zoom: 3.6, focus: [3, -1.3, 3] },
  },
  hanger: {
    group: "hangers",
    minimum: 4,
    view: { yaw: -0.25, pitch: 0.3, zoom: 4.2, focus: [0.88, 2.11, 2.85], cut: 3.3 },
  },
  sprinkler: {
    group: "fire",
    minimum: 3,
    view: { yaw: -0.2, pitch: 0.3, zoom: 5, focus: [-3.3, 2.3, 3.12], cut: 3.3 },
  },
  panel: {
    group: "electric",
    minimum: 3,
    view: { yaw: -0.45, pitch: 0.32, zoom: 2.8, focus: [0.2, 0.42, 1.35], cut: 0.9 },
  },
};
const STAGE_PROGRESS = [0.07, 0.65, 0.84, 1.21, PROGRESS_MAX];
const STAGE_RANGES = [
  [0.03, 0.27],
  [0.27, 0.66],
  [0.66, 0.88],
  [0.88, 1.21],
  [1.21, PROGRESS_MAX],
];
const STAGE_VIEWS = [
  { yaw: -0.4, pitch: 0.5 },
  { yaw: 0.12, zoom: 1.25, focus: [-0.4, -0.2, 2.4] },
  { yaw: -0.15, zoom: 1.65, focus: [1.8, 2.2, 0.9] },
  { yaw: -0.3, zoom: 1.3, focus: [-0.3, 1.6, 2.4] },
  {},
];
const BUILD_MS = 9000;
const MIN_ZOOM = 0.7;
const MAX_ZOOM = 7;

function mountControls(root, locale, listen, listeners, drawBim) {
  const copy = COPY[locale];
  const canvas = root.querySelector("#bim-canvas");
  const viewer = root.querySelector(".viewer");
  const frameBox = root.querySelector(".viewer-frame");
  const pins = root.querySelector("#canvas-pins");
  const tooltip = root.querySelector("#canvas-tooltip");
  const cutInput = root.querySelector("#canvas-cut");
  const stageLabel = root.querySelector("#viewer-stage");
  const unavailable = root.querySelector("#canvas-unavailable");
  const stages = [...root.querySelectorAll("[data-stage]")];
  const beats = [...root.querySelectorAll("[data-beat]")];
  const layerButtons = [...root.querySelectorAll("[data-layer]")];
  const detailButtons = [...root.querySelectorAll("[data-detail]")];
  const tools = [...root.querySelectorAll("[data-control]")];
  const tool = (name) => tools.find((button) => button.dataset.control === name);
  const propertyHint = root.querySelector("#property-hint");
  const propertySet = root.querySelector("#property-set");
  const propertyId = root.querySelector("#property-id");
  const propertyName = root.querySelector("#property-name");
  const propertyData = root.querySelector("#property-data");
  const wide = matchMedia("(min-width: 801px)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const LAST = copy.stages.length - 1;

  const cam = { ...HOME };
  let goal = { ...HOME };
  let progress = PROGRESS_MAX;
  let targetProgress = PROGRESS_MAX;
  let currentStage = LAST;
  let beatIndex = -1;
  let active = null; // cheia din LAYERS sau DETAILS
  let build = null; // { start, orbit } cât timp rulează construirea
  let waiting = !reduce.matches; // construirea pornește când modelul intră în ecran
  let flowing = !reduce.matches;
  let onScreen = false;
  let expanded = false;
  let dirty = true;
  let frame = 0;
  let lastTime = 0;
  let lastView = null;
  let gesture = null;
  const pointers = new Map();

  if (!canvas.getContext("2d")) {
    unavailable.hidden = false;
    canvas.tabIndex = -1;
    for (const button of [...tools, ...layerButtons, ...detailButtons, cutInput])
      button.disabled = true;
    return () => listeners.abort();
  }

  const flowCanvas = document.createElement("canvas");
  flowCanvas.className = "flow-canvas";
  flowCanvas.setAttribute("aria-hidden", "true");
  canvas.after(flowCanvas);

  const entryOf = (key) => LAYERS[key] || DETAILS[key];

  function setActive(next) {
    active = next;
    const entry = copy.entries[next];
    for (const button of layerButtons)
      button.setAttribute("aria-pressed", String(button.dataset.layer === next));
    for (const button of detailButtons)
      button.setAttribute("aria-pressed", String(button.dataset.detail === next));
    propertyHint.hidden = !!entry;
    propertySet.hidden = !entry;
    if (entry) {
      const [id, name, fields] = entry;
      propertyId.textContent = id;
      propertyName.textContent = name;
      propertyData.replaceChildren(
        ...Object.entries(fields).map(([key, value]) => {
          const field = document.createElement("div");
          const term = document.createElement("dt");
          const description = document.createElement("dd");
          term.textContent = key;
          description.textContent = value;
          field.append(term, description);
          return field;
        }),
      );
    }
    schedule();
  }

  function moveCamera(view) {
    if (build) build.orbit = false;
    goal = { ...goal, ...view };
    // Drumul cel mai scurt după mai multe rotații complete.
    if (view.yaw !== undefined)
      cam.yaw -= Math.round((cam.yaw - goal.yaw) / (2 * Math.PI)) * 2 * Math.PI;
    if (reduce.matches) Object.assign(cam, goal);
    cutInput.value = String(Math.round(((CUT_OFF - goal.cut) / (CUT_OFF - CUT_MIN)) * 100));
    schedule();
  }

  function resetView() {
    setActive(null);
    moveCamera(HOME);
  }

  function markStage(next) {
    if (currentStage === next) return;
    currentStage = next;
    for (const [index, button] of stages.entries()) {
      if (index === next) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    }
    for (const button of layerButtons)
      button.disabled = LAYERS[button.dataset.layer].minimum > next;
    if (active && entryOf(active).minimum > next) setActive(null);
  }

  function showStage(next, nextProgress = STAGE_PROGRESS[next]) {
    build = null;
    waiting = false;
    markStage(next);
    stageLabel.textContent = copy.stages[next];
    targetProgress = nextProgress;
    if (reduce.matches) progress = targetProgress;
    schedule();
  }

  function startBuild() {
    waiting = false;
    if (reduce.matches) {
      showStage(LAST);
      return;
    }
    setActive(null);
    moveCamera(HOME);
    progress = targetProgress = 0;
    build = { start: performance.now(), orbit: true };
    stageLabel.textContent = copy.building;
    schedule();
  }

  function scrollStage() {
    tooltip.hidden = true;
    if (reduce.matches || expanded) return;
    const readLine = wide.matches
      ? innerHeight * 0.51
      : Math.min(innerHeight - 44, viewer.getBoundingClientRect().bottom + 54);
    let index = beats.length - 1;
    while (index >= 0 && beats[index].getBoundingClientRect().top > readLine) index -= 1;
    const changed = index !== beatIndex;
    beatIndex = index;
    if (index < 0) {
      if (changed) {
        resetView();
        showStage(LAST);
      }
      return;
    }
    if (changed) {
      if (DETAILS[active]) setActive(null);
      moveCamera({ ...HOME, ...STAGE_VIEWS[index] });
    }
    // Un detaliu ales de vizitator rămâne pe ecran până la capitolul următor.
    if (DETAILS[active]) return;
    const rect = beats[index].getBoundingClientRect();
    const position = clamp((readLine - rect.top) / rect.height, 0, 1);
    const [start, end] = STAGE_RANGES[index];
    showStage(index, start + (end - start) * (position * position * (3 - 2 * position)));
  }

  function setStageFromButton(index, moveToModel = false) {
    if (!reduce.matches && !expanded) {
      beats[index].scrollIntoView({ block: "start" });
      scrollStage();
      return;
    }
    if (moveToModel) {
      viewer.scrollIntoView({ block: "start" });
      stages[index].focus({ preventScroll: true });
    }
    showStage(index);
  }

  function toggleLayer(key) {
    setActive(active === key ? null : key);
  }

  function toggleDetail(key) {
    if (active === key) {
      resetView();
      return;
    }
    const detail = DETAILS[key];
    if (build || detail.minimum > currentStage) showStage(LAST);
    waiting = false;
    setActive(key);
    moveCamera({ ...HOME, ...detail.view });
  }

  function placePins() {
    for (const button of pins.children) {
      const key = button.dataset.pin;
      const anchor = lastView.anchors[LAYERS[key].group];
      const visible =
        !!anchor &&
        !DETAILS[active] &&
        LAYERS[key].minimum <= currentStage &&
        anchor.x >= 16 &&
        anchor.y >= 32 &&
        anchor.x <= lastView.width - 16 &&
        anchor.y <= lastView.height - 54;
      button.hidden = !visible;
      if (visible) {
        button.style.left = anchor.x + "px";
        button.style.top = anchor.y + "px";
      }
      button.setAttribute("aria-pressed", String(active === key));
    }
  }

  /** Apropie valorile de țintă; întoarce true cât timp mai e de mers. */
  function advance(time) {
    const elapsed = Math.min(64, time - lastTime);
    const step = 1 - Math.exp(-elapsed / 130);
    let moving = false;
    if (build) {
      const t = clamp((time - build.start) / BUILD_MS, 0, 1);
      progress = targetProgress = t * PROGRESS_MAX;
      if (build.orbit) cam.yaw = goal.yaw - 0.75 * (1 - t) ** 2;
      markStage(STAGE_RANGES.findIndex(([, end]) => progress <= end));
      if (t === 1) {
        build = null;
        stageLabel.textContent = copy.stages[LAST];
      }
      moving = true;
    } else if (progress !== targetProgress) {
      const distance = targetProgress - progress;
      progress = Math.abs(distance) < 0.004 ? targetProgress : progress + distance * step;
      moving = true;
    }
    const approach = (from, to) => {
      if (from === to) return to;
      moving = true;
      return Math.abs(to - from) < 0.002 ? to : from + (to - from) * step;
    };
    if (!build?.orbit) cam.yaw = approach(cam.yaw, goal.yaw);
    cam.pitch = approach(cam.pitch, goal.pitch);
    cam.zoom = approach(cam.zoom, goal.zoom);
    cam.cut = approach(cam.cut, goal.cut);
    cam.focus = cam.focus.map((value, i) => approach(value, goal.focus[i]));
    return moving;
  }

  function draw(time) {
    frame = 0;
    const moving = advance(time);
    lastTime = time;
    const highlight = entryOf(active)?.group;
    try {
      if (dirty || moving || !lastView) {
        dirty = false;
        lastView = drawBim(canvas, { ...cam, progress, selected: highlight });
        if (lastView) placePins();
      }
      if (lastView)
        drawFlows(flowCanvas, lastView, {
          time,
          progress,
          cut: cam.cut,
          highlight,
          moving: flowing,
        });
    } catch (error) {
      unavailable.hidden = false;
      console.error(error);
      return;
    }
    tool("plus").disabled = goal.zoom >= MAX_ZOOM;
    tool("minus").disabled = goal.zoom <= MIN_ZOOM;
    if (moving || flowing) request();
  }

  // În afara ecranului nu se desenează; observatorul reia desenul la revenire.
  function request() {
    if (!frame && onScreen) frame = requestAnimationFrame(draw);
  }

  function schedule() {
    dirty = true;
    if (!frame) lastTime = performance.now();
    request();
  }

  /** Mărește păstrând pe loc punctul de sub cursor. */
  function zoomAt(factor, x, y) {
    if (!lastView) return;
    const zoom = clamp(goal.zoom * factor, MIN_ZOOM, MAX_ZOOM);
    const shift = lastView.pan(x - lastView.width / 2, y - lastView.height / 2);
    const keep = 1 - goal.zoom / zoom;
    const scaleNow = cam.zoom / goal.zoom;
    moveCamera({ zoom, focus: limit(goal.focus.map((v, i) => v + shift[i] * scaleNow * keep)) });
  }

  function limit([x, y, z]) {
    return [clamp(x, -6.5, 6.5), clamp(y, -3.7, 4.1), clamp(z, 0, 4)];
  }

  function rotate(dx, dy) {
    moveCamera({
      yaw: goal.yaw + dx,
      pitch: clamp(goal.pitch + dy, 0.12, 1.45),
    });
  }

  function drag(dx, dy) {
    const shift = lastView?.pan(-dx, -dy);
    if (shift) moveCamera({ focus: limit(goal.focus.map((v, i) => v + shift[i])) });
  }

  function setExpanded(next) {
    if (expanded === next) return;
    expanded = next;
    // Popover nativ: cadrul ajunge deasupra paginii fără să fie mutat din loc.
    if (next) {
      viewer.style.minHeight = viewer.offsetHeight + "px";
      frameBox.setAttribute("popover", "manual");
      frameBox.showPopover();
    } else {
      frameBox.hidePopover();
      frameBox.removeAttribute("popover");
      viewer.style.minHeight = "";
    }
    document.documentElement.style.overflow = next ? "hidden" : "";
    const label = next ? copy.collapse : copy.expand;
    const button = tool("expand");
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", String(next));
    button.title = label;
    button.focus({ preventScroll: true });
    schedule();
  }

  function control(action) {
    const centre = [canvas.clientWidth / 2, canvas.clientHeight / 2];
    switch (action) {
      case "left":
        return rotate(-Math.PI / 12, 0);
      case "right":
        return rotate(Math.PI / 12, 0);
      case "up":
        return rotate(0, 0.12);
      case "down":
        return rotate(0, -0.12);
      case "plus":
        return zoomAt(1.4, ...centre);
      case "minus":
        return zoomAt(1 / 1.4, ...centre);
      case "reset":
        return resetView();
      case "play":
        return startBuild();
      case "flow":
        flowing = !flowing;
        tool("flow").setAttribute("aria-pressed", String(flowing));
        return schedule();
      case "expand":
        return setExpanded(!expanded);
    }
  }

  tool("flow").setAttribute("aria-pressed", String(flowing));
  tool("expand").hidden = typeof frameBox.showPopover !== "function";
  for (const button of stages)
    listen(button, "click", () => setStageFromButton(Number(button.dataset.stage)));
  for (const button of root.querySelectorAll("[data-open-stage]"))
    listen(button, "click", () => setStageFromButton(Number(button.dataset.openStage), true));
  for (const button of tools) listen(button, "click", () => control(button.dataset.control));
  for (const button of detailButtons)
    listen(button, "click", () => toggleDetail(button.dataset.detail));
  for (const layer of layerButtons) {
    const key = layer.dataset.layer;
    listen(layer, "click", () => toggleLayer(key));
    if (!LAYERS[key].pin) continue;
    const pin = document.createElement("button");
    pin.className = "pin";
    pin.type = "button";
    pin.dataset.pin = key;
    pin.hidden = true;
    // V-01 devine V1; centrala rămâne CTA sau AHU.
    pin.textContent = copy.entries[key][0].replace(key === "ahu" ? /-.*/ : "-0", "");
    pin.setAttribute("aria-label", copy.entries[key][1]);
    pin.title = copy.entries[key][1];
    listen(pin, "click", () => toggleLayer(key));
    pins.append(pin);
  }
  listen(cutInput, "input", () =>
    moveCamera({ cut: CUT_OFF - (Number(cutInput.value) / 100) * (CUT_OFF - CUT_MIN) }),
  );

  listen(canvas, "keydown", (event) => {
    const action = {
      ArrowLeft: "left",
      ArrowRight: "right",
      ArrowUp: "up",
      ArrowDown: "down",
      "+": "plus",
      "=": "plus",
      "-": "minus",
      0: "reset",
    }[event.key];
    // În pagină, sus și jos rămân pentru derulare; cu Shift înclină modelul.
    if ((action === "up" || action === "down") && !expanded && !event.shiftKey) return;
    if (!action || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    control(action);
  });
  // Popover-ul manual nu blochează pagina de dedesubt pentru tastatură.
  listen(document, "focusin", (event) => {
    if (expanded && !frameBox.contains(event.target)) tool("expand").focus();
  });
  listen(document, "keydown", (event) => {
    if (event.key !== "Escape") return;
    if (expanded) setExpanded(false);
    else if (active && root.contains(document.activeElement)) resetView();
  });

  const local = (event) => {
    const bounds = canvas.getBoundingClientRect();
    return [event.clientX - bounds.left, event.clientY - bounds.top];
  };
  const pinch = () => {
    const [a, b] = [...pointers.values()];
    return {
      x: (a[0] + b[0]) / 2,
      y: (a[1] + b[1]) / 2,
      span: Math.hypot(a[0] - b[0], a[1] - b[1]),
    };
  };
  listen(canvas, "pointerdown", (event) => {
    if (pointers.size === 2 || (event.pointerType === "mouse" && event.button === 1)) return;
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, local(event));
    tooltip.hidden = true;
    gesture =
      pointers.size === 2
        ? { ...pinch(), moved: true }
        : { moved: false, pan: event.button === 2 || event.shiftKey };
  });
  listen(canvas, "pointermove", (event) => {
    const [x, y] = local(event);
    const previous = pointers.get(event.pointerId);
    if (!previous) {
      const hit = event.pointerType === "mouse" ? lastView?.pick(x, y) : null;
      tooltip.hidden = !hit;
      canvas.style.cursor = hit ? "pointer" : "";
      if (hit) {
        tooltip.textContent = copy.groups[hit.group];
        tooltip.style.transform = `translate(${Math.min(x + 14, canvas.clientWidth - 190)}px, ${y + 16}px)`;
      }
      return;
    }
    const dx = x - previous[0];
    const dy = y - previous[1];
    if (pointers.size === 2) {
      pointers.set(event.pointerId, [x, y]);
      const next = pinch();
      zoomAt(next.span / Math.max(1, gesture.span), next.x, next.y);
      drag(next.x - gesture.x, next.y - gesture.y);
      gesture = { ...next, moved: true };
      return;
    }
    if (!gesture.moved && Math.hypot(dx, dy) <= 6) return;
    gesture.moved = true;
    pointers.set(event.pointerId, [x, y]);
    if (gesture.pan) drag(dx, dy);
    else rotate(dx * 0.009, dy * 0.006);
  });
  listen(canvas, "pointerup", (event) => {
    if (!pointers.has(event.pointerId) || gesture.moved || event.button !== 0) return;
    const hit = lastView?.pick(...local(event));
    const key = Object.keys(LAYERS).find((name) => LAYERS[name].group === hit?.group);
    if (key && LAYERS[key].minimum <= currentStage) toggleLayer(key);
  });
  listen(canvas, "lostpointercapture", (event) => {
    pointers.delete(event.pointerId);
    // Degetul rămas după ciupire continuă cu rotire, fără să selecteze.
    if (pointers.size === 1) gesture = { moved: true, pan: false };
  });
  listen(canvas, "pointerleave", () => {
    tooltip.hidden = true;
  });
  listen(canvas, "contextmenu", (event) => event.preventDefault());
  listen(canvas, "dblclick", (event) => {
    const hit = lastView?.pick(...local(event));
    if (!hit) {
      resetView();
      return;
    }
    moveCamera({
      focus: limit(hit.point),
      zoom: Math.min(MAX_ZOOM, Math.max(2.4, goal.zoom * 1.7)),
    });
  });
  // În pagină, rotița derulează; Ctrl/⌘ sau ciupirea pe trackpad mărește.
  listen(
    canvas,
    "wheel",
    (event) => {
      if (!event.ctrlKey && !event.metaKey && !expanded) return;
      event.preventDefault();
      const delta = clamp(event.deltaY * (event.deltaMode === 1 ? 16 : 1), -60, 60);
      zoomAt(Math.exp(-delta * (event.ctrlKey ? 0.012 : 0.005)), ...local(event));
    },
    { passive: false },
  );

  listen(window, "scroll", scrollStage, { passive: true });
  listen(window, "resize", () => {
    scrollStage();
    schedule();
  });
  listen(wide, "change", scrollStage);
  listen(reduce, "change", () => {
    if (reduce.matches) {
      flowing = false;
      tool("flow").setAttribute("aria-pressed", "false");
      showStage(LAST);
      resetView();
    } else scrollStage();
  });

  function updateLayout() {
    if (!expanded)
      root.style.setProperty("--mobile-chapter-offset", viewer.offsetHeight + 8 + "px");
    schedule();
  }
  const sizes = new ResizeObserver(updateLayout);
  sizes.observe(viewer);
  sizes.observe(canvas);
  const visibility = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1];
      onScreen = entry.isIntersecting;
      if (onScreen && waiting && entry.intersectionRatio > 0.4) startBuild();
      else if (onScreen) schedule();
    },
    { threshold: [0, 0.45] },
  );
  visibility.observe(canvas);
  if (waiting) progress = targetProgress = 0.03;
  updateLayout();
  scrollStage();
  return () => {
    setExpanded(false);
    listeners.abort();
    sizes.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    flowCanvas.remove();
    pins.replaceChildren();
  };
}
