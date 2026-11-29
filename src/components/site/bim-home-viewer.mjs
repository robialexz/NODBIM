// Canvas renderer and IFC export from the NODBIM HVAC demonstration.
export function mountBimViewer(root, locale = "ro") {
  const listeners = new AbortController();
  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, { ...options, signal: listeners.signal });
  }

  let getBimMeshes;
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
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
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

    function collar(p, axis, radius, color, at, width = 0.07) {
      const d = mul(axis, width / 2);
      roundTube(minus(p, d), plus(p, d), radius, color, "pipes", at, 12);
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
        [-4.9, -1.3, 2.9, 0.88, 0.6, 3.85, 0.86],
        [-1.95, -1.3, 2.9, 0.88, 0.6, 3.8, 0.86],
        [2.01, -1.3, 2.9, 1.12, 0.72, 3.8, 0.9],
        [4.8, -1.3, 2.9, 1.12, 0.72, 3.82, 0.9],
        [-3.65, -2.41, 2.89, 0.73, 0.5, 3.83, 0.92],
        [0.38, -2.41, 2.89, 0.73, 0.5, 3.83, 0.92],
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
        [-0.53, 0.32, 3.55, 0.53, 0.36, 0.95],
        [-2.16, 1.82, 2.85, 0.65, 0.43, 0.95],
        [0.88, 2.11, 2.85, 0.62, 0.42, 0.96],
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

    function projectedFrustum(yaw) {
      const angle = 0.6 + yaw;
      const sx = Math.cos(angle),
        sy = -Math.sin(angle);
      const dx = Math.sin(angle),
        dy = Math.cos(angle);
      const pitch = 0.555;
      const elevation = Math.sin(pitch),
        rise = Math.cos(pitch);
      const camera = [dx * rise, dy * rise, elevation];
      const horizontal = (p) => p[0] * sx + p[1] * sy;
      const vertical = (p) => (p[0] * dx + p[1] * dy) * elevation - p[2] * rise;
      return { horizontal, vertical, camera };
    }

    function projectSetup(width, height, yaw, zoom) {
      const { horizontal, vertical, camera } = projectedFrustum(yaw);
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
      const rows = footprint.map(vertical);
      const columns = footprint.map(horizontal);
      const loX = Math.min(...columns),
        hiX = Math.max(...columns);
      const loY = Math.min(...rows),
        hiY = Math.max(...rows);
      const fit = Math.min((width * 0.94) / (hiX - loX), (height * 0.89) / (hiY - loY));
      const scale = fit * zoom;
      const centerX = width * 0.5 - (hiX + loX) * 0.5 * scale;
      const centerY = height * 0.5 - (hiY + loY) * 0.5 * scale;
      const project = (point) => [
        centerX + horizontal(point) * scale,
        centerY + vertical(point) * scale,
      ];
      return { camera, project, scale };
    }

    function drawPolygon(ctx, polygon, project, camera, progress, selection) {
      if (dot(polygon.normal, camera) < -0.00001) return;
      let fade = 1;
      if (polygon.sweep) {
        const { normal, lo, hi, start, end } = polygon.sweep;
        if (progress < start) return;
        if (progress < end) {
          const fraction = (progress - start) / (end - start);
          const plane = lo + (hi - lo) * fraction;
          const side = sidesOf(polygon, normal, plane);
          if (side === 1) return;
          if (side === 2) {
            const clipped = clipPolygon(polygon, normal, plane)[1];
            if (clipped.vertices.length < 3) return;
            clipped.edges = clipped.vertices.map((point, i) =>
              nearOriginalEdge(
                point,
                clipped.vertices[(i + 1) % clipped.vertices.length],
                clipped.original,
              ),
            );
            polygon = clipped;
          }
        }
      } else if (polygon.at > 0) {
        fade = clamp((progress - polygon.at + 0.024) / 0.027, 0, 1);
        if (!fade) return;
      }
      const [r, g, b] = polygon.fill;
      const active = selection === polygon.group;
      const dim = selection && !active && polygon.group !== "structure";
      const blend = dim ? 0.31 : 0;
      const fill = [r, g, b].map((v, i) =>
        Math.round(v * (1 - blend) + [223, 226, 222][i] * blend),
      );
      const points = polygon.vertices.map(project);
      ctx.globalAlpha = fade;
      ctx.fillStyle = "rgb(" + fill.join(",") + ")";
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 0.34;
      ctx.stroke();
      if (!polygon.stroke) return;
      ctx.strokeStyle = active ? "rgba(21,61,74,.53)" : "rgba(39,52,62,.27)";
      ctx.lineWidth = active ? 0.84 : 0.53;
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        if (polygon.edges && !polygon.edges[i]) continue;
        ctx.moveTo(...points[i]);
        ctx.lineTo(...points[(i + 1) % points.length]);
      }
      ctx.stroke();
    }

    function drawTree(ctx, node, project, camera, progress, selection) {
      const render = (polygons) => {
        for (const polygon of polygons)
          drawPolygon(ctx, polygon, project, camera, progress, selection);
      };
      if (node.leaf) {
        render(node.leaf.slice().sort((a, b) => dot(a.center, camera) - dot(b.center, camera)));
        return;
      }
      const towardFront = dot(node.normal, camera) >= 0;
      drawTree(ctx, towardFront ? node.back : node.front, project, camera, progress, selection);
      render(node.coplanar);
      drawTree(ctx, towardFront ? node.front : node.back, project, camera, progress, selection);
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
      hangers: ["Suporturi suspendate", "IfcDiscreteAccessory", 0.86],
    };
    const componentNames = {
      "supply-.41": "Ramificație de introducere S01",
      "supply-.43": "Ramificație de introducere S02",
      "supply-.45": "Ramificație de introducere S03",
      "supply-.47": "Ramificație de introducere S04",
      "return-.61": "Ramificație de extracție E01",
      "return-.64": "Ramificație de extracție E02",
      "pipes-.67": "Conductă izolată tur",
      "pipes-.73": "Conductă izolată retur",
      "pipes-.78": "Console și coliere hidronice",
      "pipes-.81": "Armături de izolare hidronice",
      "ahu-.66": "Racorduri apă ale centralei",
      "hangers-.86": "Suporturi magistrală S01",
      "hangers-.90": "Suporturi magistrală S02",
      "hangers-.92": "Suporturi extracție",
      "hangers-.95": "Suporturi ramificații S02 și E02",
      "hangers-.96": "Suport ramificație S03",
    };
    const componentClasses = {
      "pipes-.78": "IfcDiscreteAccessory",
      "pipes-.81": "IfcValve",
      "ahu-.66": "IfcPipeFitting",
    };

    function getMeshes() {
      const byId = new Map();
      for (const polygon of [...base, ...model]) {
        const [defaultName, defaultClass] = componentInfo[polygon.group];
        const suffix = polygon.at ? String(polygon.at).slice(1) : "";
        const key =
          polygon.id ||
          (base.includes(polygon) ? "slab" : suffix ? polygon.group + "-" + suffix : polygon.group);
        if (!byId.has(key)) {
          const name =
            polygon.name ||
            (key === "slab" ? "Radier din beton" : componentNames[key] || defaultName);
          const ifcClass =
            polygon.ifcClass ||
            (key === "slab" ? "IfcSlab" : componentClasses[key] || defaultClass);
          byId.set(key, {
            id: key,
            name,
            ifcClass,
            group: polygon.group,
            at: polygon.at,
            faces: [],
          });
        }
        const result = byId.get(key).faces;
        const { vertices, normal } = polygon;
        const constant = dot(normal, vertices[0]);
        if (vertices.some((vertex) => Math.abs(dot(vertex, normal) - constant) > 1e-6)) {
          for (let i = 1; i < vertices.length - 1; i++) {
            result.push([vertices[0], vertices[i], vertices[i + 1]].map((p) => [...p]));
          }
        } else result.push(vertices.map((p) => [...p]));
      }
      return [...byId.values()];
    }

    buildStructure();
    buildAhu();
    buildSupply();
    buildReturn();
    buildHydronic();
    buildHangers();
    const tree = partition(model);
    prepareTree(tree);
    const viewObjects = Object.entries(anchors).map(([id, origin]) => {
      const [name, ifcClass, at] = componentInfo[id];
      return { id, name, ifcClass, at, origin };
    });

    getBimMeshes = getMeshes;
    drawBim = function drawBim(canvas, options = {}) {
      const {
        progress: rawProgress = 1,
        yaw: rawYaw = 0,
        zoom: rawZoom = 1,
        selected = null,
      } = options;
      const progress = clamp(Number(rawProgress) || 0, 0, 1);
      const yaw = Number.isFinite(Number(rawYaw)) ? Number(rawYaw) : 0;
      const zoom = clamp(Number(rawZoom) || 1, 0.3, 3);
      const selection = ids[selected] || selected;
      const layout = canvas.getBoundingClientRect();
      const width = layout.width || canvas.width;
      const height = layout.height || canvas.height;
      if (!width || !height) return { anchors: {}, objects: [] };
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const pixelWidth = Math.round(width * ratio),
        pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      const ctx = canvas.getContext("2d");
      const { project, camera, scale } = projectSetup(width, height, yaw, zoom);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      const draw = (polygon) => drawPolygon(ctx, polygon, project, camera, progress, selection);
      base.forEach(draw);
      floorDetails(ctx, project, progress);
      drawTree(ctx, tree, project, camera, progress, selection);
      ctx.globalAlpha = 1;
      const objects = viewObjects
        .filter((object) => progress + 0.015 >= object.at)
        .map((object) => {
          const [x, y] = project(object.origin);
          return { ...object, x, y };
        });
      const projected = Object.fromEntries(
        objects.map((object) => [object.id, { x: object.x, y: object.y, world: object.origin }]),
      );
      return {
        anchors: projected,
        objects,
        scale,
        pick(x, y, radius = 27) {
          let best = null;
          let distance = radius;
          for (const object of objects) {
            const offset = Math.hypot(object.x - x, object.y - y);
            if (offset > distance) continue;
            distance = offset;
            best = object;
          }
          return best;
        },
      };
    };
  })();

  // IFC4 Reference View uses the same metre-based polygons as the browser model.
  function buildIfc(meshes) {
    let sequence = 0;
    const lines = [];
    const entity = (expression) => {
      lines.push("#" + ++sequence + "=" + expression + ";");
      return "#" + sequence;
    };
    const decimal = (v) => {
      if (!Number.isFinite(v)) throw Error("Invalid coordinate");
      const rounded = Number(v.toFixed(5));
      return Number.isInteger(rounded) ? rounded + "." : String(rounded);
    };
    const quote = (s) =>
      "'" +
      String(s)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\x20-\x7e]/g, " ")
        .replace(/'/g, "''") +
      "'";
    const uid = () => {
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      let n = bytes.reduce((acc, b) => acc * 256n + BigInt(b), 0n);
      let out = "";
      const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
      for (let i = 0; i < 22; i++) {
        out = alphabet[Number(n % 64n)] + out;
        n /= 64n;
      }
      return quote(out);
    };
    const origin = entity("IFCCARTESIANPOINT((0.,0.,0.))");
    const axes = entity("IFCAXIS2PLACEMENT3D(" + origin + ",$,$)");
    const placement = entity("IFCLOCALPLACEMENT($," + axes + ")");
    const ctx = entity("IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,0.00001," + axes + ",$)");
    const unit = entity("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)");
    const units = entity("IFCUNITASSIGNMENT((" + unit + "))");
    const project = entity(
      "IFCPROJECT(" + uid() + ",$,'NODBIM - demonstrator',$,$,$,$,(" + ctx + ")," + units + ")",
    );
    const building = entity(
      "IFCBUILDING(" + uid() + ",$,'Technical bay',$,$," + placement + ",$,$,.ELEMENT.,$,$,$)",
    );
    const storey = entity(
      "IFCBUILDINGSTOREY(" +
        uid() +
        ",$,'Mechanical level',$,$," +
        placement +
        ",$,$,.ELEMENT.,0.)",
    );
    const aggregate = (parent, child) =>
      entity("IFCRELAGGREGATES(" + uid() + ",$,$,$," + parent + ",(" + child + "))");
    aggregate(project, building);
    aggregate(building, storey);
    const allowed = new Set(
      "IFCSLAB IFCCOLUMN IFCBEAM IFCWALL IFCDUCTSEGMENT IFCDUCTFITTING IFCPIPESEGMENT IFCPIPEFITTING IFCVALVE IFCAIRTERMINAL IFCUNITARYEQUIPMENT IFCBUILDINGELEMENTPROXY IFCMEMBER IFCPLATE IFCMECHANICALFASTENER IFCDUCTSILENCER IFCDAMPER IFCFLOWMETER IFCDISCRETEACCESSORY".split(
        " ",
      ),
    );
    const tints = {
      structure: [0.76, 0.79, 0.81],
      ahu: [0.66, 0.73, 0.76],
      supply: [0.78, 0.64, 0.41],
      return: [0.51, 0.63, 0.74],
      pipes: [0.33, 0.56, 0.56],
      diffuser: [0.63, 0.71, 0.77],
      hangers: [0.39, 0.47, 0.54],
    };
    const styles = new Map();
    function styleFor(group) {
      if (!styles.has(group)) {
        const tint = tints[group] || [0.65, 0.69, 0.71];
        const rgb = entity("IFCCOLOURRGB($," + tint.map(decimal).join(",") + ")");
        const shading = entity("IFCSURFACESTYLESHADING(" + rgb + ",0.)");
        styles.set(group, entity("IFCSURFACESTYLE(" + quote(group) + ",.BOTH.,(" + shading + "))"));
      }
      return styles.get(group);
    }
    const elements = [];
    for (const mesh of meshes) {
      const coords = [],
        indices = new Map(),
        polygons = [];
      for (const face of mesh.faces) {
        const ids = face.map((point) => {
          const key = point.map(decimal).join(",");
          if (!indices.has(key)) {
            indices.set(key, coords.length + 1);
            coords.push("(" + key + ")");
          }
          return indices.get(key);
        });
        if (new Set(ids).size >= 3)
          polygons.push(entity("IFCINDEXEDPOLYGONALFACE((" + ids.join(",") + "))"));
      }
      if (!polygons.length) continue;
      const points = entity("IFCCARTESIANPOINTLIST3D((" + coords.join(",") + "))");
      const set = entity("IFCPOLYGONALFACESET(" + points + ",$,(" + polygons.join(",") + "),$)");
      entity("IFCSTYLEDITEM(" + set + ",(" + styleFor(mesh.group) + "),$)");
      const shape = entity(
        "IFCSHAPEREPRESENTATION(" + ctx + ",'Body','Tessellation',(" + set + "))",
      );
      const rep = entity("IFCPRODUCTDEFINITIONSHAPE($,$,(" + shape + "))");
      const type = String(mesh.ifcClass || "").toUpperCase();
      const cls = allowed.has(type) ? type : "IFCBUILDINGELEMENTPROXY";
      const extra = cls === "IFCMECHANICALFASTENER" ? ",$,$,$" : ",$";
      elements.push(
        entity(
          cls +
            "(" +
            uid() +
            ",$," +
            quote(mesh.name) +
            ",$,$," +
            placement +
            "," +
            rep +
            "," +
            quote(mesh.id) +
            extra +
            ")",
        ),
      );
    }
    if (!elements.length) throw Error("Empty model");
    entity(
      "IFCRELCONTAINEDINSPATIALSTRUCTURE(" +
        uid() +
        ",$,$,$,(" +
        elements.join(",") +
        ")," +
        storey +
        ")",
    );
    return [
      "ISO-10303-21;",
      "HEADER;",
      "FILE_DESCRIPTION(('NODBIM synthetic mechanical coordination study'),'2;1');",
      "FILE_NAME('NODBIM-MEP.ifc','2026-11-25T00:00:00',('NODBIM'),('NODBIM'),'NODBIM','NODBIM','');",
      "FILE_SCHEMA(('IFC4'));",
      "ENDSEC;",
      "DATA;",
      ...lines,
      "ENDSEC;",
      "END-ISO-10303-21;",
    ].join("\n");
  }

  root.querySelector("#download-ifc").disabled = false;
  listen(root.querySelector("#download-ifc"), "click", () => {
    const model = buildIfc(getBimMeshes());
    const url = URL.createObjectURL(new Blob([model], { type: "application/x-step" }));
    const link = document.createElement("a");
    link.download = "NODBIM-MEP-demo.ifc";
    link.href = url;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  });

  return (() => {
    const canvas = root.querySelector("#bim-canvas");
    const viewer = root.querySelector(".viewer");
    const pins = root.querySelector("#canvas-pins");
    const stageLabel = root.querySelector("#viewer-stage");
    const stages = [...root.querySelectorAll("[data-stage]")];
    const beats = [...root.querySelectorAll("[data-beat]")];
    const layerButtons = [...root.querySelectorAll("[data-layer]")];
    const tools = [...root.querySelectorAll("[data-control]")];
    const rendered = typeof drawBim === "function" && !!canvas.getContext("2d");
    const wide = matchMedia("(min-width: 801px)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const labels =
      locale === "en"
        ? ["Architecture", "Ventilation", "Hydronics", "Coordinated model"]
        : ["Arhitectură", "Ventilație", "Hidronică", "Model complet"];
    const progressByStage = [0.07, 0.65, 0.84, 1];
    const properties =
      locale === "en"
        ? {
            architecture: {
              id: "ARH-01",
              name: "Architectural reference",
              minimum: 0,
              fields: { Type: "Slab, columns and beams", Role: "Clearance reference" },
            },
            supply: {
              id: "V-01",
              name: "Supply ductwork",
              minimum: 1,
              fields: { System: "Supply air", Sections: "880 × 600 / 1120 × 720 mm" },
            },
            return: {
              id: "V-02",
              name: "Return ductwork",
              minimum: 1,
              fields: { System: "Return air", Sections: "730 × 500 / 960 × 640 mm" },
            },
            hydronic: {
              id: "H-01",
              name: "Flow and return pipework",
              minimum: 2,
              fields: { System: "Water circuit", "Insulation outside diameter": "174 mm" },
            },
            ahu: {
              id: "CTA-01",
              name: "Air handling unit",
              minimum: 1,
              fields: { Configuration: "4 modules", Envelope: "3370 × 1510 × 1405 mm" },
            },
          }
        : {
            architecture: {
              id: "ARH-01",
              name: "Referință arhitecturală",
              minimum: 0,
              fields: { Tip: "Planșeu, stâlpi și grinzi", Rol: "Referință de gabarit" },
            },
            supply: {
              id: "V-01",
              name: "Tubulatură de introducere",
              minimum: 1,
              fields: { Sistem: "Introducere aer", Secțiuni: "880 × 600 / 1120 × 720 mm" },
            },
            return: {
              id: "V-02",
              name: "Tubulatură de retur",
              minimum: 1,
              fields: { Sistem: "Retur aer", Secțiuni: "730 × 500 / 960 × 640 mm" },
            },
            hydronic: {
              id: "H-01",
              name: "Conducte tur–retur",
              minimum: 2,
              fields: { Sistem: "Circuit de apă", "Ø exterior izolație": "174 mm" },
            },
            ahu: {
              id: "CTA-01",
              name: "Centrală de tratare a aerului",
              minimum: 1,
              fields: { Configurație: "4 module", Gabarit: "3370 × 1510 × 1405 mm" },
            },
          };
    const propertyHint = root.querySelector("#property-hint");
    const propertySet = root.querySelector("#property-set");
    const propertyId = root.querySelector("#property-id");
    const propertyName = root.querySelector("#property-name");
    const propertyData = root.querySelector("#property-data");
    let yaw = 0;
    let zoom = 1;
    let targetProgress = 1;
    let progress = 1;
    let currentStage = 3;
    let selected = null;
    let frame = 0;
    let pointer;
    let lastView;
    const anchorId = { architecture: "structure", hydronic: "pipes" };

    function setSelection(next) {
      selected = next;
      const entry = properties[next];
      for (const button of layerButtons) {
        button.setAttribute("aria-pressed", String(button.dataset.layer === next));
      }
      propertyHint.hidden = !!entry;
      propertySet.hidden = !entry;
      if (entry) {
        propertyId.textContent = entry.id;
        propertyName.textContent = entry.name;
        propertyData.replaceChildren(
          ...Object.entries(entry.fields).map(([key, value]) => {
            const field = document.createElement("div");
            const name = document.createElement("dt");
            const description = document.createElement("dd");
            name.textContent = key;
            description.textContent = value;
            field.append(name, description);
            return field;
          }),
        );
      }
      schedule();
    }

    function stageAvailability() {
      for (const button of layerButtons) {
        button.disabled = properties[button.dataset.layer].minimum > currentStage;
      }
      if (selected && properties[selected].minimum > currentStage) setSelection(null);
    }

    function showStage(next, nextProgress = progressByStage[next], instant = false) {
      if (currentStage !== next) {
        currentStage = next;
        for (const [index, button] of stages.entries()) {
          if (index === next) button.setAttribute("aria-current", "step");
          else button.removeAttribute("aria-current");
        }
        stageLabel.textContent = labels[next];
        stageAvailability();
      }
      targetProgress = nextProgress;
      if (instant || reduce.matches) progress = targetProgress;
      schedule();
    }

    function scrollStage() {
      if (reduce.matches) return;
      const readLine = wide.matches
        ? innerHeight * 0.51
        : Math.min(innerHeight - 44, viewer.getBoundingClientRect().bottom + 54);
      let index = beats.length - 1;
      while (index >= 0 && beats[index].getBoundingClientRect().top > readLine) index -= 1;
      if (index < 0) {
        showStage(3);
        return;
      }
      const rect = beats[index].getBoundingClientRect();
      const position = Math.max(0, Math.min(1, (readLine - rect.top) / rect.height));
      const progressRange = [
        [0.03, 0.27],
        [0.27, 0.66],
        [0.66, 0.86],
        [0.86, 1],
      ];
      const [start, end] = progressRange[index];
      showStage(index, start + (end - start) * (position * position * (3 - 2 * position)));
    }

    function setStageFromButton(index, moveToModel = false) {
      if (!reduce.matches) {
        beats[index].scrollIntoView({ block: "start" });
        scrollStage();
        return;
      }
      if (moveToModel) {
        viewer.scrollIntoView({ block: "start" });
        stages[index].focus({ preventScroll: true });
      }
      showStage(index, progressByStage[index], true);
    }

    function drawPins(output) {
      const anchors = output?.anchors || output;
      for (const button of pins.children) {
        const key = button.dataset.pin;
        const anchor = anchors?.[anchorId[key] || key];
        const x = anchor?.x ?? anchor?.[0];
        const y = anchor?.y ?? anchor?.[1];
        const visible =
          anchor?.visible !== false &&
          properties[key].minimum <= currentStage &&
          Number.isFinite(x) &&
          Number.isFinite(y) &&
          x >= 16 &&
          y >= 32 &&
          x <= canvas.clientWidth - 16 &&
          y <= canvas.clientHeight - 54;
        button.hidden = !visible;
        if (visible) {
          button.style.left = x + "px";
          button.style.top = y + "px";
        }
        button.setAttribute("aria-pressed", String(selected === key));
      }
    }

    function draw() {
      frame = 0;
      if (progress !== targetProgress) {
        const distance = targetProgress - progress;
        progress += Math.abs(distance) < 0.006 ? distance : distance * 0.22;
      }
      try {
        lastView = drawBim(canvas, { progress, yaw, zoom, selected });
        drawPins(lastView);
      } catch (error) {
        root.querySelector("#canvas-unavailable").hidden = false;
        console.error(error);
        return;
      }
      for (const button of tools) {
        if (button.dataset.control === "plus") button.disabled = zoom >= 1.5;
        if (button.dataset.control === "minus") button.disabled = zoom <= 0.7;
      }
      if (progress !== targetProgress) schedule();
    }

    function schedule() {
      if (rendered && !frame) frame = requestAnimationFrame(draw);
    }

    function control(action) {
      switch (action) {
        case "left":
          yaw -= Math.PI / 12;
          break;
        case "right":
          yaw += Math.PI / 12;
          break;
        case "plus":
          zoom = Math.min(1.5, zoom + 0.15);
          break;
        case "minus":
          zoom = Math.max(0.7, zoom - 0.15);
          break;
        case "reset":
          yaw = 0;
          zoom = 1;
          break;
      }
      schedule();
    }

    for (const button of stages) {
      listen(button, "click", () => setStageFromButton(Number(button.dataset.stage)));
    }
    for (const button of root.querySelectorAll("[data-open-stage]")) {
      listen(button, "click", () => setStageFromButton(Number(button.dataset.openStage), true));
    }

    if (!rendered) {
      root.querySelector("#canvas-unavailable").hidden = false;
      canvas.tabIndex = -1;
      for (const button of tools) button.disabled = true;
      for (const button of layerButtons) button.disabled = true;
      return () => listeners.abort();
    }

    for (const button of tools) {
      listen(button, "click", () => control(button.dataset.control));
    }
    for (const layer of layerButtons) {
      const key = layer.dataset.layer;
      const entry = properties[key];
      const toggle = () => setSelection(selected === key ? null : key);
      listen(layer, "click", toggle);
      if (key === "architecture") continue;
      const pin = document.createElement("button");
      pin.className = "pin";
      pin.type = "button";
      pin.dataset.pin = key;
      pin.hidden = true;
      pin.textContent = { supply: "V1", return: "V2", hydronic: "H1", ahu: "CTA" }[key];
      pin.setAttribute("aria-label", entry.name);
      pin.title = entry.name;
      listen(pin, "click", toggle);
      pins.append(pin);
    }

    listen(canvas, "keydown", (event) => {
      const action = {
        ArrowLeft: "left",
        ArrowRight: "right",
        "+": "plus",
        "=": "plus",
        "-": "minus",
        0: "reset",
      }[event.key];
      if (action) {
        event.preventDefault();
        control(action);
      }
      if (event.key === "Escape") setSelection(null);
    });
    listen(canvas, "pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      pointer = { id: event.pointerId, x: event.clientX, dragging: false };
    });
    listen(canvas, "pointermove", (event) => {
      if (pointer?.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x;
      if (!pointer.dragging && Math.abs(dx) <= 7) return;
      pointer.dragging = true;
      yaw += dx * 0.009;
      pointer.x = event.clientX;
      schedule();
    });
    listen(canvas, "pointerup", (event) => {
      if (!pointer || pointer.dragging) return;
      const bounds = canvas.getBoundingClientRect();
      const object = lastView?.pick?.(event.clientX - bounds.left, event.clientY - bounds.top);
      const key = { structure: "architecture", pipes: "hydronic" }[object?.id] || object?.id;
      if (properties[key]?.minimum <= currentStage) setSelection(selected === key ? null : key);
    });
    listen(canvas, "lostpointercapture", () => {
      pointer = null;
    });
    listen(window, "scroll", scrollStage, { passive: true });
    listen(window, "resize", () => {
      scrollStage();
      schedule();
    });
    listen(wide, "change", scrollStage);
    listen(reduce, "change", scrollStage);
    function updateLayout() {
      root.style.setProperty("--mobile-chapter-offset", viewer.offsetHeight + 8 + "px");
      schedule();
    }
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(updateLayout) : null;
    observer?.observe(viewer);
    updateLayout();
    scrollStage();
    schedule();
    return () => {
      listeners.abort();
      observer?.disconnect();
      cancelAnimationFrame(frame);
      pins.replaceChildren();
    };
  })();
}
