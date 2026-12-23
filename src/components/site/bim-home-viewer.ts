import { axes, levels, rooms, type Point } from "../../lib/demo-building";
import { describe, entries, uiCopy, type Locale } from "./bim-home-copy";
import { buildModel, type Group, type ModelElement } from "./bim-home-geometry";
import {
  createRenderer,
  createView,
  CUT_OFF,
  pick,
  type Camera,
  type Scene,
  type View,
} from "./bim-home-renderer";

const CUT_MIN = 0.3;
const HOME: Camera = { yaw: 1.08, pitch: 0.64, zoom: 1, focus: [9, 6, 0.55], cut: CUT_OFF };
const SECTION_VIEW = { yaw: 0.4, pitch: 0.3, zoom: 1.6 };
const BUILD_MS = 9000;
const MIN_ZOOM = 0.7;
const MAX_ZOOM = 14;
const FLOW_FRAME_MS = 30;

// Grupurile fiecărui sistem și etapa de la care există în model.
const LAYERS = {
  architecture: { stage: 0, groups: ["floor", "walls", "columns", "beams", "furniture"] },
  supply: { stage: 1, groups: ["supply"] },
  return: { stage: 1, groups: ["return", "exhaust"] },
  ahu: { stage: 1, groups: ["ahu", "doors"] },
  heating: { stage: 2, groups: ["heating"] },
  plumbing: { stage: 2, groups: ["plumbing"] },
  fire: { stage: 3, groups: ["fire"] },
  electric: { stage: 3, groups: ["electric"] },
} as const satisfies Record<string, { stage: number; groups: readonly Group[] }>;
type LayerKey = keyof typeof LAYERS;

type Tag = readonly [id: string, at: Point];
type Detail = {
  stage: number;
  view: Partial<Camera>;
  tags: readonly Tag[];
  fade?: readonly Group[];
  solid?: readonly Group[];
};
const DETAILS = {
  "beam-section": {
    stage: 4,
    view: { yaw: 0.16, pitch: 0.13, zoom: 6.4, focus: [6.6, 6.65, 2.98], cut: 6.62 },
    tags: [
      ["G 2", [6.15, 6.4, 3.2]],
      ["VI-02", [6.62, 5.95, 2.4]],
      ["VE-02", [6.62, 6.62, 2.4]],
      ["JC-01", [6.62, 7.15, 2.4]],
      ["SP-01", [6.62, 7.5, 3.05]],
    ],
    solid: ["beams"],
    fade: ["electric"],
  },
  crossing: {
    stage: 4,
    view: { yaw: 0.62, pitch: 0.5, zoom: 5, focus: [10.4, 6.3, 2.95] },
    tags: [
      ["SP-12", [10.5, 6.35, 3.17]],
      ["VI-03", [11.3, 5.95, 2.92]],
      ["VE-01", [11.2, 6.7, 2.88]],
      ["SP-01", [9.6, 7.45, 2.9]],
    ],
  },
  "ahu-inside": {
    stage: 1,
    view: { yaw: 1.42, pitch: 0.3, zoom: 5.4, focus: [1.75, 9.9, 1] },
    tags: [
      ["VI-01", [0.9, 9.6, 1.55]],
      ["VE-03", [2, 9.6, 1.55]],
    ],
    fade: ["doors", "walls", "columns", "beams", "electric", "fire", "hangers"],
  },
  manifold: {
    stage: 2,
    view: { yaw: 1.95, pitch: 0.42, zoom: 8.5, focus: [4.7, 7.9, 0.48] },
    tags: [
      ["DC-01", [5.1, 7.95, 0.92]],
      ["IT-01", [4.265, 7.95, 0.2]],
      ["IR-10", [5.135, 7.95, 0.2]],
    ],
    fade: ["supply", "return", "electric", "fire", "hangers", "beams"],
  },
  diffuser: {
    stage: 1,
    view: { yaw: 0.85, pitch: 0.42, zoom: 5, focus: [2, 3.1, 2.65] },
    tags: [
      ["VI-11a", [1.75, 2.7, 2.88]],
      ["VI-11", [2.4, 3.9, 2.9]],
    ],
    fade: ["beams"],
  },
  wc: {
    stage: 2,
    view: { yaw: -1.25, pitch: 0.42, zoom: 5, focus: [7.7, 11.6, 0.55] },
    tags: [
      ["CM-01", [7.45, 11.7, 0.25]],
      ["C1", [6.25, 11.7, 1]],
      ["AR-01", [8.3, 11.78, 0.62]],
      ["WC1", [7, 11.25, 0.42]],
    ],
    fade: ["prewall", "supply", "return", "exhaust", "electric", "fire", "hangers", "beams"],
  },
  panel: {
    stage: 3,
    view: { yaw: 2.7, pitch: 0.36, zoom: 5, focus: [5.8, 8.1, 1.7] },
    tags: [
      ["TE-01", [5.6, 8.35, 2]],
      ["JC-01", [5.75, 7.6, 2.74]],
    ],
    fade: ["supply", "return", "beams", "hangers", "fire"],
  },
} as const satisfies Record<string, Detail>;
type DetailKey = keyof typeof DETAILS;

/** Etichetele vederii generale, cu etapa de la care apar. */
const TAGS: readonly (readonly [stage: number, ...tag: Tag])[] = [
  [1, "CTA-01", [1.7, 10, 1.2]],
  [1, "VI-02", [4.9, 5.95, 2.9]],
  [1, "VE-02", [7.4, 6.7, 2.9]],
  [2, "DC-01", [4.7, 7.95, 0.9]],
  [2, "CM-01", [7.4, 11.7, 0.3]],
  [3, "SP-01", [12.4, 7.45, 2.9]],
  [3, "JC-01", [15.2, 7.2, 2.72]],
];

const STAGE_RANGES = [
  [0.11, 0.2],
  [0.2, 0.5],
  [0.5, 0.68],
  [0.68, 0.9],
  [0.9, 1],
] as const;
const STAGE_VIEWS: readonly Partial<Camera>[] = [
  { yaw: 1.22, pitch: 0.86 },
  { yaw: 1.0, pitch: 0.7, zoom: 1.08, focus: [8.8, 6.2, 1.2] },
  { yaw: 1.2, pitch: 0.8, zoom: 1.35, focus: [6.6, 7.4, 0.3] },
  { yaw: 0.95, pitch: 0.62, zoom: 1.08, focus: [8.8, 6.4, 1.2] },
  {},
];
/** Sistemele deja modelate rămân în fundal cât se urmărește unul nou. */
const STAGE_FADE: readonly (readonly Group[])[] = [
  [],
  [],
  ["supply", "return", "exhaust", "beams"],
  ["supply", "return", "exhaust", "heating", "plumbing"],
  [],
];
const TRANSLUCENT: Partial<Record<Group, number>> = { beams: 0.3, prewall: 0.3 };
const BUILDING = new Set<Group>(["floor", "walls", "columns", "beams", "furniture", "prewall"]);
const GHOST = 0.13;
const LAST = STAGE_RANGES.length - 1;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const has = <T extends object>(object: T, key: string | undefined): key is string & keyof T =>
  key !== undefined && Object.hasOwn(object, key);

type Focus = { layer: LayerKey } | { element: number } | null;
type Gesture = { moved: boolean; pan: boolean; x: number; y: number; span: number };

const idOf = ({ item }: ModelElement) => {
  switch (item.kind) {
    case "run":
      return item.run.id;
    case "equipment":
      return item.id;
    case "fixture":
      return item.fixture.id;
    case "beam":
      return item.box.id;
    default:
      return undefined;
  }
};

export function mountBimViewer(root: HTMLElement, locale: Locale): () => void {
  const find = <T extends Element>(selector: string, type: new () => T): T => {
    const found = root.querySelector(selector);
    if (!(found instanceof type)) throw new Error(`Lipsește ${selector}`);
    return found;
  };
  const all = (attribute: string) => [
    ...root.querySelectorAll<HTMLButtonElement>(`button[data-${attribute}]`),
  ];
  const ui = uiCopy(locale);
  const summaries = entries(locale);
  const canvas = find("#bim-canvas", HTMLCanvasElement);
  const viewer = find(".viewer", HTMLElement);
  const frameBox = find(".viewer-frame", HTMLElement);
  const pins = find("#canvas-pins", HTMLElement);
  const tooltip = find("#canvas-tooltip", HTMLElement);
  const cutInput = find("#canvas-cut", HTMLInputElement);
  const stageLabel = find("#viewer-stage", HTMLElement);
  const unavailable = find("#canvas-unavailable", HTMLElement);
  const propertyHint = find("#property-hint", HTMLElement);
  const propertySet = find("#property-set", HTMLElement);
  const propertyId = find("#property-id", HTMLElement);
  const propertyName = find("#property-name", HTMLElement);
  const propertyData = find("#property-data", HTMLElement);
  const stages = all("stage");
  const beats = [...root.querySelectorAll<HTMLElement>("[data-beat]")];
  const layerButtons = all("layer");
  const detailButtons = all("detail");
  const tools = all("control");
  const tool = (name: string) => tools.find((button) => button.dataset["control"] === name);
  const wide = matchMedia("(min-width: 801px)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  const model = buildModel();
  const renderer = createRenderer(canvas, model);
  if (!renderer) {
    unavailable.hidden = false;
    canvas.tabIndex = -1;
    for (const button of [...tools, ...layerButtons, ...detailButtons, cutInput])
      button.disabled = true;
    return () => undefined;
  }

  const listeners = new AbortController();
  const { signal } = listeners;

  const cam: Camera = { ...HOME };
  let goal: Camera = { ...HOME };
  let progress = 1;
  let targetProgress = 1;
  let currentStage = LAST;
  let beatIndex = -1;
  let detail: DetailKey | null = null;
  let focus: Focus = null;
  let build: { start: number; orbit: boolean } | null = null;
  let waiting = !reduce.matches; // construirea pornește când modelul intră în ecran
  let flowing = !reduce.matches;
  let onScreen = false;
  let expanded = false;
  let dirty = true;
  let frame = 0;
  let lastTime = 0;
  let view: View | null = null;
  let gesture: Gesture = { moved: true, pan: false, x: 0, y: 0, span: 1 };
  const pointers = new Map<number, [number, number]>();
  const alphas = new Map<Group, number>();

  const focused = () => (focus && "element" in focus ? focus.element : undefined);
  const layerOf = () => (focus && "layer" in focus ? focus.layer : undefined);

  function alphaGoal(group: Group): number {
    if (group.startsWith("axis")) {
      if (detail || !view || view.width < 500 || goal.zoom > 2.2) return 0;
      const [x, y] = view.toward;
      const facing = { axisN: y > 0, axisS: y <= 0, axisE: x > 0, axisW: x <= 0 };
      return has(facing, group) && facing[group] ? 1 : 0;
    }
    const base = TRANSLUCENT[group] ?? 1;
    if (detail) {
      const { fade, solid }: Detail = DETAILS[detail];
      if (solid?.includes(group)) return 1;
      if (fade?.includes(group)) return BUILDING.has(group) ? base * GHOST : 0;
    }
    const layer = layerOf();
    if (layer) {
      const mine: readonly Group[] = LAYERS[layer].groups;
      if (mine.includes(group)) return group === "beams" ? 0.75 : base;
      return BUILDING.has(group) ? (group === "beams" ? 0.12 : base) : GHOST;
    }
    if (focused() !== undefined) return BUILDING.has(group) ? base : 0.2;
    if (STAGE_FADE[currentStage]?.includes(group) && !detail) return base * GHOST;
    return base;
  }
  const alpha = (group: Group) => alphas.get(group) ?? 1;
  const scene = (now: View): Scene => ({
    view: now,
    cut: cam.cut,
    progress,
    alpha,
    selected: focused(),
    time: flowing ? performance.now() / 1000 : undefined,
  });

  function showProperties() {
    const element = model.elements[focused() ?? -1];
    const key = layerOf() ?? detail;
    const entry = element ? describe(element, locale) : key ? summaries[key] : null;
    for (const button of layerButtons)
      button.setAttribute("aria-pressed", String(button.dataset["layer"] === layerOf()));
    for (const button of detailButtons)
      button.setAttribute("aria-pressed", String(button.dataset["detail"] === detail));
    for (const { button, element: index } of tags)
      button.setAttribute("aria-pressed", String(index === focused()));
    propertyHint.hidden = !!entry;
    propertySet.hidden = !entry;
    if (entry) {
      propertyId.textContent = entry.id;
      propertyName.textContent = entry.name;
      propertyData.replaceChildren(
        ...entry.fields.map(([label, value]) => {
          const field = document.createElement("div");
          const term = document.createElement("dt");
          const description = document.createElement("dd");
          term.textContent = label;
          description.textContent = value;
          field.append(term, description);
          return field;
        }),
      );
    }
    schedule();
  }
  function setFocus(next: Focus) {
    focus = next;
    showProperties();
  }
  const toggleElement = (element: number) => setFocus(focused() === element ? null : { element });

  function moveCamera(next: Partial<Camera>) {
    if (build) build.orbit = false;
    goal = { ...goal, ...next };
    // Drumul cel mai scurt după mai multe rotații complete.
    if (next.yaw !== undefined)
      cam.yaw -= Math.round((cam.yaw - goal.yaw) / (2 * Math.PI)) * 2 * Math.PI;
    if (reduce.matches) Object.assign(cam, goal);
    cutInput.value = String(Math.round(((CUT_OFF - goal.cut) / (CUT_OFF - CUT_MIN)) * 100));
    schedule();
  }
  function resetView() {
    detail = null;
    setFocus(null);
    moveCamera(HOME);
  }

  function markStage(next: number) {
    if (currentStage === next) return;
    currentStage = next;
    stages.forEach((button, index) => {
      if (index === next) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    for (const button of layerButtons) {
      const key = button.dataset["layer"];
      button.disabled = has(LAYERS, key) && LAYERS[key].stage > next;
    }
    const layer = layerOf();
    if (layer && LAYERS[layer].stage > next) setFocus(null);
  }
  function showStage(next: number, nextProgress: number = STAGE_RANGES[next]?.[1] ?? 1) {
    build = null;
    waiting = false;
    markStage(next);
    stageLabel.textContent = ui.stages[next] ?? "";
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
    resetView();
    progress = targetProgress = 0;
    build = { start: performance.now(), orbit: true };
    stageLabel.textContent = ui.building;
    schedule();
  }

  function scrollStage() {
    tooltip.hidden = true;
    if (reduce.matches || expanded) return;
    const readLine = wide.matches
      ? innerHeight * 0.51
      : Math.min(innerHeight - 44, viewer.getBoundingClientRect().bottom + 54);
    let index = beats.length - 1;
    while (index >= 0 && (beats[index]?.getBoundingClientRect().top ?? 0) > readLine) index -= 1;
    const changed = index !== beatIndex;
    beatIndex = index;
    const beat = beats[index];
    if (!beat) {
      if (changed) {
        resetView();
        showStage(LAST);
      }
      return;
    }
    if (changed) {
      detail = null;
      setFocus(null);
      moveCamera({ ...HOME, ...STAGE_VIEWS[index] });
    }
    // Un detaliu ales de vizitator rămâne pe ecran până la capitolul următor.
    if (detail) return;
    const rect = beat.getBoundingClientRect();
    const position = clamp((readLine - rect.top) / (rect.height * 0.7), 0, 1);
    const [start, end] = STAGE_RANGES[index] ?? [1, 1];
    showStage(index, start + (end - start) * (position * position * (3 - 2 * position)));
  }
  function setStageFromButton(index: number, moveToModel = false) {
    if (!reduce.matches && !expanded) {
      beats[index]?.scrollIntoView({ block: "start" });
      scrollStage();
      return;
    }
    if (moveToModel) {
      viewer.scrollIntoView({ block: "start" });
      stages[index]?.focus({ preventScroll: true });
    }
    detail = null;
    setFocus(null);
    showStage(index);
    moveCamera({ ...HOME, ...STAGE_VIEWS[index] });
  }
  function toggleDetail(key: DetailKey) {
    if (detail === key) {
      resetView();
      return;
    }
    if (build || DETAILS[key].stage > currentStage) showStage(LAST);
    waiting = false;
    detail = key;
    setFocus(null);
    moveCamera({ ...HOME, ...DETAILS[key].view });
  }

  // Etichetele HTML: taguri de elemente, încăperi, axe și cote pe secțiune.
  const span = (className: string, text: string) => {
    const label = document.createElement("span");
    label.className = className;
    label.textContent = text;
    label.setAttribute("aria-hidden", "true");
    label.hidden = true;
    pins.append(label);
    return label;
  };
  const roomLabels = rooms.map((room) => {
    const at: Point = [
      (room.x[0] + room.x[1]) / 2000,
      (room.y[0] + room.y[1]) / 2000 + (room.id === "2.04" ? -0.5 : 0),
      0,
    ];
    const label = span("room-label", room.name[locale]);
    const number = document.createElement("b");
    number.textContent = room.id;
    label.prepend(number);
    return { label, at };
  });
  const bubbles = (["x", "y"] as const).flatMap((axis) =>
    axes[axis].map(({ name, at }) => ({ label: span("axis-bubble", name), axis, at: at / 1000 })),
  );
  const heights = [
    { label: span("level-label", ui.beam), z: levels.beamSoffit / 1000 },
    { label: span("level-label", ui.ceiling), z: levels.ceiling / 1000 },
  ];
  const tags = [
    ...TAGS.map(([stage, id, at]) => ({ id, at, stage, detail: null })),
    ...Object.entries(DETAILS).flatMap(([key, { stage, tags: list }]) =>
      list.map(([id, at]) => ({ id, at, stage, detail: key })),
    ),
  ].flatMap(({ id, at, stage, detail: owner }) => {
    const element = model.elements.findIndex((item) => idOf(item) === id);
    const found = model.elements[element];
    if (!found) return [];
    const button = document.createElement("button");
    button.className = "pin";
    button.type = "button";
    button.hidden = true;
    const entry = describe(found, locale);
    button.textContent = entry?.id ?? id;
    button.title = entry?.name ?? id;
    button.setAttribute("aria-label", `${entry?.id ?? id}, ${entry?.name ?? ""}`);
    button.addEventListener("click", () => toggleElement(element), { signal });
    pins.append(button);
    return [{ button, element, at, stage, owner }];
  });

  function place(label: HTMLElement, visible: boolean, x = 0, y = 0) {
    label.hidden = !visible;
    if (visible) label.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  function placeLabels(now: View) {
    const { width, height, project, toward } = now;
    const taken: [number, number, number, number][] = [];
    /** Rezervă locul etichetei; cele care s-ar suprapune rămân ascunse. */
    const claim = (x: number, y: number, w: number, h: number) => {
      const inside = x - w / 2 > 2 && x + w / 2 < width - 2 && y - h / 2 > 34 && y < height - 50;
      const clear = taken.every(
        ([a, b, c, d]) => Math.abs(a - x) > (c + w) / 2 + 3 || Math.abs(b - y) > (d + h) / 2 + 2,
      );
      if (inside && clear) taken.push([x, y, w, h]);
      return inside && clear;
    };
    const cutting = cam.cut < CUT_OFF - 0.05;
    const phone = width < 500;
    for (const { button, element, at, stage, owner } of tags) {
      const [x, y] = project(at);
      const group = model.elements[element]?.group;
      const layer = layerOf();
      const wanted = layer
        ? LAYERS[layer].groups.some((mine) => mine === group)
        : focused() === undefined || focused() === element;
      const active =
        owner === detail &&
        (owner !== null || (wanted && !cutting)) &&
        stage <= currentStage &&
        !build &&
        !(cutting && at[0] > cam.cut + 0.01);
      const few =
        owner !== null ||
        stage === currentStage ||
        (currentStage === LAST && (!phone || stage === 1));
      place(
        button,
        active && few && claim(x, y - 18, 14 + (button.textContent?.length ?? 0) * 6.6, 22),
        x,
        y - 18,
      );
    }
    const overview = !detail && goal.zoom < 2.2;
    for (const { label, at } of roomLabels) {
      const [x, y] = project(at);
      const named =
        (currentStage === 0 || layerOf() === "architecture") && !build && progress > 0.1;
      const visible = overview && named && !(cutting && at[0] > cam.cut);
      const letters = label.textContent?.length ?? 0;
      place(label, visible && claim(x, y, phone ? 26 : letters * 6 + 8, 16), x, y);
    }
    for (const { label, axis, at } of bubbles) {
      const point: Point =
        axis === "x"
          ? [at, toward[1] > 0 ? 13.35 : -1.35, 0]
          : [toward[0] > 0 ? (cutting ? cam.cut + 0.7 : 19.35) : -1.35, at, 0];
      const [x, y] = project(point);
      // Colțul din stânga jos aparține comenzii de secțiune.
      const inside =
        x > 12 && x < width - 12 && y > 12 && y < height - (x < 220 || x > width - 220 ? 56 : 12);
      const kept = axis === "y" || !cutting || at < cam.cut;
      place(label, overview && !phone && inside && kept, x, y);
    }
    for (const { label, z } of heights) {
      const [x0, y0] = project([cam.cut, 0, z]);
      const [x1, y1] = project([cam.cut, 12.15, z]);
      const x = Math.min(x1 + 6, width - 118);
      const y = x1 - x0 > 60 ? y0 + ((y1 - y0) * (x - x0)) / (x1 - x0) : 0;
      const visible = cutting && toward[0] > 0.3 && x1 - x0 > 60;
      place(label, visible && claim(x + 56, y, 108, 12), x, y);
    }
  }

  /** Apropie valorile de țintă; întoarce true cât timp mai e de mers. */
  function advance(time: number): boolean {
    const elapsed = Math.min(64, time - lastTime);
    const step = 1 - Math.exp(-elapsed / 130);
    let moving = false;
    if (build) {
      const t = clamp((time - build.start) / BUILD_MS, 0, 1);
      progress = targetProgress = t;
      if (build.orbit) cam.yaw = goal.yaw - 0.7 * (1 - t) ** 2;
      markStage(STAGE_RANGES.findIndex(([, end]) => progress <= end));
      if (t === 1) {
        build = null;
        stageLabel.textContent = ui.stages[LAST] ?? "";
      }
      moving = true;
    } else if (progress !== targetProgress) {
      const distance = targetProgress - progress;
      progress = Math.abs(distance) < 0.003 ? targetProgress : progress + distance * step;
      moving = true;
    }
    const approach = (from: number, to: number) => {
      if (from === to) return to;
      moving = true;
      return Math.abs(to - from) < 0.002 || reduce.matches ? to : from + (to - from) * step;
    };
    if (!build?.orbit) cam.yaw = approach(cam.yaw, goal.yaw);
    cam.pitch = approach(cam.pitch, goal.pitch);
    cam.zoom = approach(cam.zoom, goal.zoom);
    cam.cut = approach(cam.cut, goal.cut);
    const [x, y, z] = cam.focus;
    cam.focus = [
      approach(x, goal.focus[0]),
      approach(y, goal.focus[1]),
      approach(z, goal.focus[2]),
    ];
    for (const group of model.groups.keys()) {
      // Pe durata construirii, sistemele rămân pline.
      const target =
        build && !group.startsWith("axis") ? (TRANSLUCENT[group] ?? 1) : alphaGoal(group);
      alphas.set(group, approach(alphas.get(group) ?? target, target));
    }
    return moving;
  }

  function draw(time: number) {
    frame = 0;
    // Particulele singure nu cer mai mult de 30 de cadre pe secundă.
    if (!dirty && time - lastTime < FLOW_FRAME_MS) {
      request();
      return;
    }
    const changed = dirty;
    const moving = advance(time);
    lastTime = time;
    dirty = moving;
    if (changed || moving || !view) {
      view = createView(cam, HOME, canvas.clientWidth, canvas.clientHeight);
      placeLabels(view);
    }
    renderer?.render(scene(view));
    const [plus, minus] = [tool("plus"), tool("minus")];
    if (plus) plus.disabled = goal.zoom >= MAX_ZOOM;
    if (minus) minus.disabled = goal.zoom <= MIN_ZOOM;
    if (moving || flowing) request();
  }
  // În afara ecranului nu se desenează; observatorul reia desenul la revenire.
  function request() {
    if (!frame && onScreen) frame = requestAnimationFrame(draw);
  }
  function schedule() {
    if (!frame) lastTime = performance.now();
    dirty = true;
    request();
  }

  const limit = ([x, y, z]: Point): Point => [
    clamp(x, -0.5, 18.5),
    clamp(y, -0.5, 12.5),
    clamp(z, 0, 3.7),
  ];
  const shifted = (by: Point, factor: number) =>
    limit([
      goal.focus[0] + by[0] * factor,
      goal.focus[1] + by[1] * factor,
      goal.focus[2] + by[2] * factor,
    ]);
  /** Mărește păstrând pe loc punctul de sub cursor. */
  function zoomAt(factor: number, x: number, y: number) {
    if (!view) return;
    const zoom = clamp(goal.zoom * factor, MIN_ZOOM, MAX_ZOOM);
    const by = view.pan(x - view.width / 2, y - view.height / 2);
    moveCamera({ zoom, focus: shifted(by, (cam.zoom / goal.zoom) * (1 - goal.zoom / zoom)) });
  }
  function rotate(dx: number, dy: number) {
    moveCamera({ yaw: goal.yaw - dx, pitch: clamp(goal.pitch + dy, 0.12, 1.5) });
  }
  function drag(dx: number, dy: number) {
    if (view) moveCamera({ focus: shifted(view.pan(-dx, -dy), 1) });
  }

  function setExpanded(next: boolean) {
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
    const label = next ? ui.collapse : ui.expand;
    const button = tool("expand");
    button?.setAttribute("aria-label", label);
    button?.setAttribute("aria-pressed", String(next));
    if (button) button.title = label;
    button?.focus({ preventScroll: true });
    schedule();
  }

  const centred = (factor: number) =>
    zoomAt(factor, canvas.clientWidth / 2, canvas.clientHeight / 2);
  const controls: Record<string, () => void> = {
    left: () => rotate(-Math.PI / 12, 0),
    right: () => rotate(Math.PI / 12, 0),
    up: () => rotate(0, 0.12),
    down: () => rotate(0, -0.12),
    plus: () => centred(1.4),
    minus: () => centred(1 / 1.4),
    reset: resetView,
    play: startBuild,
    flow: () => {
      flowing = !flowing;
      tool("flow")?.setAttribute("aria-pressed", String(flowing));
      schedule();
    },
    expand: () => setExpanded(!expanded),
  };

  tool("flow")?.setAttribute("aria-pressed", String(flowing));
  const expandTool = tool("expand");
  if (expandTool) expandTool.hidden = typeof frameBox.showPopover !== "function";
  const onClick = (button: HTMLElement, handler: () => void) =>
    button.addEventListener("click", handler, { signal });
  stages.forEach((button, index) => onClick(button, () => setStageFromButton(index)));
  for (const button of all("open-stage"))
    onClick(button, () => setStageFromButton(Number(button.dataset["openStage"]), true));
  for (const button of tools) onClick(button, () => controls[button.dataset["control"] ?? ""]?.());
  for (const button of detailButtons) {
    const key = button.dataset["detail"];
    if (has(DETAILS, key)) onClick(button, () => toggleDetail(key));
  }
  for (const button of layerButtons) {
    const key = button.dataset["layer"];
    if (!has(LAYERS, key)) continue;
    onClick(button, () => {
      // Un sistem se vede pe tot etajul, nu în cadrul unui detaliu.
      if (detail) resetView();
      setFocus(layerOf() === key ? null : { layer: key });
    });
  }
  cutInput.addEventListener(
    "input",
    () => {
      const cut = CUT_OFF - (Number(cutInput.value) / 100) * (CUT_OFF - CUT_MIN);
      if (detail || cut === CUT_OFF) {
        moveCamera(cut === CUT_OFF ? HOME : { cut });
        return;
      }
      // Planul taie dinspre est: vederea se întoarce spre fața secționată și o urmează.
      const turn = goal.cut === CUT_OFF ? SECTION_VIEW : {};
      moveCamera({ cut, focus: [cut - 1.2, 6, 1.75], ...turn });
    },
    { signal },
  );

  const keys: Record<string, string> = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
    "+": "plus",
    "=": "plus",
    "-": "minus",
    "0": "reset",
  };
  canvas.addEventListener(
    "keydown",
    (event) => {
      const action = keys[event.key];
      // În pagină, sus și jos rămân pentru derulare; cu Shift înclină modelul.
      if ((action === "up" || action === "down") && !expanded && !event.shiftKey) return;
      if (!action || event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      controls[action]?.();
    },
    { signal },
  );
  // Popover-ul manual nu blochează pagina de dedesubt pentru tastatură.
  document.addEventListener(
    "focusin",
    ({ target }) => {
      if (expanded && target instanceof Node && !frameBox.contains(target)) tool("expand")?.focus();
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape") return;
      if (expanded) setExpanded(false);
      else if ((focus || detail) && root.contains(document.activeElement)) resetView();
    },
    { signal },
  );

  const local = (event: MouseEvent): [number, number] => {
    const bounds = canvas.getBoundingClientRect();
    return [event.clientX - bounds.left, event.clientY - bounds.top];
  };
  const pickAt = (x: number, y: number) => (view ? pick(model, scene(view), x, y) : null);
  const pinch = () => {
    const [a = [0, 0], b = a] = [...pointers.values()];
    return {
      x: (a[0] + b[0]) / 2,
      y: (a[1] + b[1]) / 2,
      span: Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])),
    };
  };
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (pointers.size === 2 || (event.pointerType === "mouse" && event.button === 1)) return;
      canvas.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, local(event));
      tooltip.hidden = true;
      const two = pointers.size === 2;
      gesture = { ...pinch(), moved: two, pan: event.button === 2 || event.shiftKey };
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      const [x, y] = local(event);
      const previous = pointers.get(event.pointerId);
      if (!previous) {
        const hit = event.pointerType === "mouse" && !build ? pickAt(x, y) : null;
        const element = hit && model.elements[hit.element];
        const entry = element ? describe(element, locale) : null;
        tooltip.hidden = !entry;
        canvas.style.cursor = entry ? "pointer" : "";
        if (entry) {
          tooltip.textContent = `${entry.id} · ${entry.name}`;
          tooltip.style.transform = `translate(${Math.min(x + 14, canvas.clientWidth - 260)}px, ${y + 16}px)`;
        }
        return;
      }
      const [dx, dy] = [x - previous[0], y - previous[1]];
      if (pointers.size === 2) {
        pointers.set(event.pointerId, [x, y]);
        const next = pinch();
        zoomAt(next.span / gesture.span, next.x, next.y);
        drag(next.x - gesture.x, next.y - gesture.y);
        gesture = { ...next, moved: true, pan: false };
        return;
      }
      if (!gesture.moved && Math.hypot(dx, dy) <= 6) return;
      gesture.moved = true;
      pointers.set(event.pointerId, [x, y]);
      if (gesture.pan) drag(dx, dy);
      else rotate(dx * 0.009, dy * 0.006);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerup",
    (event) => {
      if (!pointers.has(event.pointerId) || gesture.moved || event.button !== 0 || build) return;
      const hit = pickAt(...local(event));
      if (hit) toggleElement(hit.element);
      else setFocus(null);
    },
    { signal },
  );
  canvas.addEventListener(
    "lostpointercapture",
    (event) => {
      pointers.delete(event.pointerId);
      // Degetul rămas după ciupire continuă cu rotire, fără să selecteze.
      if (pointers.size === 1) gesture = { ...gesture, moved: true, pan: false };
    },
    { signal },
  );
  canvas.addEventListener("pointerleave", () => (tooltip.hidden = true), { signal });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault(), { signal });
  canvas.addEventListener(
    "dblclick",
    (event) => {
      const hit = pickAt(...local(event));
      if (!hit) {
        resetView();
        return;
      }
      setFocus({ element: hit.element });
      moveCamera({ focus: limit(hit.point), zoom: clamp(goal.zoom * 1.7, 2.6, MAX_ZOOM) });
    },
    { signal },
  );
  // În pagină, rotița derulează; Ctrl/⌘ sau ciupirea pe trackpad mărește.
  canvas.addEventListener(
    "wheel",
    (event) => {
      if (!event.ctrlKey && !event.metaKey && !expanded) return;
      event.preventDefault();
      const delta = clamp(event.deltaY * (event.deltaMode === 1 ? 16 : 1), -60, 60);
      zoomAt(Math.exp(-delta * (event.ctrlKey ? 0.012 : 0.005)), ...local(event));
    },
    { signal, passive: false },
  );
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      unavailable.hidden = false;
    },
    { signal },
  );
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      renderer.restore();
      unavailable.hidden = true;
      schedule();
    },
    { signal },
  );

  addEventListener("scroll", scrollStage, { signal, passive: true });
  addEventListener(
    "resize",
    () => {
      scrollStage();
      schedule();
    },
    { signal },
  );
  wide.addEventListener("change", scrollStage, { signal });
  reduce.addEventListener(
    "change",
    () => {
      if (!reduce.matches) {
        scrollStage();
        return;
      }
      flowing = false;
      tool("flow")?.setAttribute("aria-pressed", "false");
      showStage(LAST);
      resetView();
    },
    { signal },
  );

  function updateLayout() {
    if (!expanded)
      root.style.setProperty("--mobile-chapter-offset", viewer.offsetHeight + 8 + "px");
    schedule();
  }
  const sizes = new ResizeObserver(updateLayout);
  sizes.observe(viewer);
  sizes.observe(canvas);
  const visibility = new IntersectionObserver(
    (records) => {
      const record = records[records.length - 1];
      onScreen = !!record?.isIntersecting;
      if (onScreen && waiting && record && record.intersectionRatio > 0.4) startBuild();
      else if (onScreen) schedule();
    },
    { threshold: [0, 0.45] },
  );
  visibility.observe(canvas);
  if (waiting) progress = targetProgress = 0;
  updateLayout();
  scrollStage();
  return () => {
    setExpanded(false);
    listeners.abort();
    sizes.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    pins.replaceChildren();
    // Contextul se eliberează doar dacă pagina chiar a părăsit modelul.
    setTimeout(() => {
      if (!canvas.isConnected) renderer.release();
    });
  };
}
