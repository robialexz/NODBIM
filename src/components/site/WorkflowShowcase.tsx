import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { prefersReducedMotion, useInView } from "@/lib/use-in-view";
import "./WorkflowShowcase.css";

type P3 = readonly [number, number, number];
type Face = { id: string; vertices: readonly [P3, P3, P3, ...P3[]]; fill: string; level: number };
type Materials = { top: string; front: string; side: string; back: string; bottom: string };
type ProjectedFace = { id: string; points: string; fill: string; depth: number };

const structure: Materials = {
  top: "#dce4df",
  front: "#a6b5ae",
  side: "#80938b",
  back: "#94a69e",
  bottom: "#71847c",
};
const airSupply: Materials = {
  top: "#edbd83",
  front: "#d6985d",
  side: "#a86d46",
  back: "#b67e50",
  bottom: "#aa7049",
};
const airReturn: Materials = {
  top: "#abc3ca",
  front: "#84a4af",
  side: "#5c7f8e",
  back: "#6e8e9b",
  bottom: "#547787",
};
const unit: Materials = {
  top: "#a9bab1",
  front: "#758d84",
  side: "#526c64",
  back: "#607971",
  bottom: "#465c57",
};
const detail: Materials = {
  top: "#d7e1dc",
  front: "#a9b9b2",
  side: "#526b64",
  back: "#71857f",
  bottom: "#465c57",
};

function box(id: string, a: P3, b: P3, material: Materials, level: number): Face[] {
  const [x0, y0, z0] = a;
  const [x1, y1, z1] = b;
  return [
    {
      id: id + "-top",
      fill: material.top,
      level,
      vertices: [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ],
    },
    {
      id: id + "-front",
      fill: material.front,
      level,
      vertices: [
        [x0, y0, z0],
        [x1, y0, z0],
        [x1, y0, z1],
        [x0, y0, z1],
      ],
    },
    {
      id: id + "-right",
      fill: material.side,
      level,
      vertices: [
        [x1, y0, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x1, y0, z1],
      ],
    },
    {
      id: id + "-back",
      fill: material.back,
      level,
      vertices: [
        [x0, y1, z0],
        [x0, y1, z1],
        [x1, y1, z1],
        [x1, y1, z0],
      ],
    },
    {
      id: id + "-left",
      fill: material.side,
      level,
      vertices: [
        [x0, y0, z0],
        [x0, y0, z1],
        [x0, y1, z1],
        [x0, y1, z0],
      ],
    },
    {
      id: id + "-bottom",
      fill: material.bottom,
      level,
      vertices: [
        [x0, y0, z0],
        [x0, y1, z0],
        [x1, y1, z0],
        [x1, y0, z0],
      ],
    },
  ];
}

function subtract(a: P3, b: P3): P3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}
function cross(a: P3, b: P3): P3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function normalize(p: P3): P3 {
  const size = Math.hypot(p[0], p[1], p[2]);
  return size ? [p[0] / size, p[1] / size, p[2] / size] : [0, 0, 1];
}

function tube(
  id: string,
  a: P3,
  b: P3,
  radius: number,
  shades: readonly string[],
  level: number,
): Face[] {
  const axis = normalize(subtract(b, a));
  const reference: P3 = Math.abs(axis[2]) < 0.92 ? [0, 0, 1] : [0, 1, 0];
  const u = normalize(cross(axis, reference));
  const v = cross(axis, u);
  const count = 8;
  const ring = (center: P3): P3[] =>
    Array.from({ length: count }, (_, i) => {
      const angle = (2 * Math.PI * i) / count;
      return [
        center[0] + radius * (u[0] * Math.cos(angle) + v[0] * Math.sin(angle)),
        center[1] + radius * (u[1] * Math.cos(angle) + v[1] * Math.sin(angle)),
        center[2] + radius * (u[2] * Math.cos(angle) + v[2] * Math.sin(angle)),
      ];
    });
  const first = ring(a);
  const second = ring(b);
  const result: Face[] = [];
  for (let i = 0; i < count; i += 1) {
    const next = (i + 1) % count;
    const a0 = first[i],
      a1 = first[next],
      b0 = second[i],
      b1 = second[next];
    if (!a0 || !a1 || !b0 || !b1) continue;
    result.push(
      {
        id: id + "-side-" + i,
        vertices: [a0, a1, b1, b0],
        fill: shades[i % shades.length] ?? "#748a83",
        level,
      },
      { id: id + "-cap-a-" + i, vertices: [a, a1, a0], fill: shades[0] ?? "#748a83", level },
      { id: id + "-cap-b-" + i, vertices: [b, b0, b1], fill: shades[0] ?? "#748a83", level },
    );
  }
  return result;
}

function buildModel(): Face[] {
  const f: Face[] = [
    ...box("floor", [-4.2, -3, 0], [4.2, 3, 0.28], structure, 0),
    ...box("column-a", [-3.7, 2.05, 0.28], [-3.38, 2.38, 3.65], structure, 0),
    ...box("column-b", [3.1, 2.05, 0.28], [3.42, 2.38, 3.65], structure, 0),
    ...box("beam", [-3.7, 2.02, 3.35], [3.42, 2.42, 3.7], structure, 0),
    ...box("ahu-base", [0.74, -0.82, 0.28], [2.48, 0.73, 0.5], detail, 1),
    ...box("ahu", [0.82, -0.73, 0.5], [2.4, 0.64, 1.78], unit, 1),
    ...box("ahu-panel", [2.4, -0.2, 0.72], [2.48, 0.42, 1.47], detail, 1),
    ...box("ahu-display", [2.48, -0.02, 1.12], [2.51, 0.25, 1.35], airReturn, 1),
    ...box("supply-main", [-3.15, -1.42, 2.57], [0.83, -0.8, 3.1], airSupply, 1),
    ...box("supply-branch", [-1.92, -1.42, 2.56], [-1.43, 1.62, 3.05], airSupply, 1),
    ...box("supply-riser", [0.65, -0.47, 1.62], [1.18, 0.12, 2.77], airSupply, 1),
    ...box("supply-neck", [0.44, -1.23, 2.61], [0.95, -0.84, 2.99], airSupply, 1),
    ...box("supply-terminal", [-2.18, 1.45, 2.34], [-1.2, 1.83, 2.52], detail, 1),
    ...box("return-main", [-3.16, -0.03, 3.03], [2.04, 0.51, 3.52], airReturn, 1),
    ...box("return-riser", [1.77, -0.42, 1.58], [2.25, 0.08, 3.16], airReturn, 1),
    ...box("return-terminal", [1.55, 0.53, 2.77], [2.42, 0.88, 2.95], detail, 1),
    ...box("cable-tray", [-3.2, 2.55, 2.12], [3.12, 2.74, 2.38], unit, 3),
  ];
  // Aproape de placă și fără intersecții; mai sus, tubulatura le ascundea complet.
  const hot: readonly P3[] = [
    [-3.12, 0.95, 0.6],
    [1.42, 0.95, 0.6],
    [1.42, 0.64, 0.6],
  ];
  const cold: readonly P3[] = [
    [-3.12, 1.3, 0.6],
    [1.72, 1.3, 0.6],
    [1.72, 0.64, 0.6],
  ];
  for (const [prefix, route, palette] of [
    ["heating-supply", hot, ["#a95849", "#ca7965", "#bc6654", "#914739"]],
    ["heating-return", cold, ["#557d99", "#7198b1", "#628aa6", "#42677f"]],
  ] as const) {
    for (let i = 0; i < route.length - 1; i += 1) {
      const start = route[i],
        end = route[i + 1];
      if (start && end) f.push(...tube(prefix + "-" + i, start, end, 0.085, palette, 2));
    }
  }
  for (const [index, x] of [-2.5, -1.25, 0, 1.25, 2.5].entries()) {
    f.push(
      ...box("tray-rung-" + index, [x - 0.045, 2.42, 2.13], [x + 0.045, 2.78, 2.19], detail, 3),
    );
  }
  f.push(
    ...box("hanger-a", [-2.6, 2.52, 2.37], [-2.53, 2.59, 3.35], detail, 3),
    ...box("hanger-b", [2.48, 2.52, 2.37], [2.55, 2.59, 3.35], detail, 3),
  );
  return f;
}

const MODEL = buildModel();
const PITCH = Math.PI / 6;
const TURN = Math.PI / 7;
const TEXT = {
  ro: {
    eyebrow: "Automatizare Revit · exemplu de flux",
    title: "Mai puțini pași repetați. Un model mai consecvent.",
    intro:
      "Un flux demonstrativ arată cum pot fi legate datele proiectului de modelare, verificări și livrare. Pașii se adaptează standardelor și cerințelor fiecărei echipe.",
    steps: [
      ["Pregătește datele", "Șabloane, niveluri și reguli de proiect"],
      ["Construiește sistemele", "Trasee HVAC și echipamente coordonate"],
      ["Verifică modelul", "Parametri, vederi și liste de control"],
      ["Pregătește livrarea", "RVT, DWG și PDF conform setului agreat"],
    ],
    shop: "Explorează resursele Revit",
    note: "Ilustrație conceptuală · fluxul automatizabil depinde de proiect și standardele echipei.",
    model: "Model demonstrativ",
    view: "Model MEP · coordonare 3D",
    label: "Exemplu de automatizare",
    drag: "Trage modelul pentru a-l roti",
    left: "Rotește la stânga",
    right: "Rotește la dreapta",
    pause: "Oprește rotirea automată",
    play: "Pornește rotirea automată",
    stages: ["Structură", "Ventilație", "Hidronică", "Model complet"],
    legend: ["Introducere aer", "Retur aer", "Tur agent termic", "Retur agent termic"],
    alt: "Model 3D MEP demonstrativ. Trage pentru rotire; controalele permit selectarea etapelor și a rotației.",
  },
  en: {
    eyebrow: "Revit automation · workflow example",
    title: "Fewer repeated steps. A more consistent model.",
    intro:
      "This illustrative workflow connects project data with modelling, checks and handoff. Each step is adapted to the team’s project standards and requirements.",
    steps: [
      ["Prepare project data", "Templates, levels and project rules"],
      ["Build the systems", "Coordinated HVAC routes and equipment"],
      ["Check the model", "Parameters, views and review lists"],
      ["Prepare the handoff", "RVT, DWG and PDF to the agreed set"],
    ],
    shop: "Explore Revit resources",
    note: "Concept illustration · automatable steps depend on the project and team standards.",
    model: "Illustrative model",
    view: "MEP model · 3D coordination",
    label: "Automation example",
    drag: "Drag the model to rotate it",
    left: "Rotate left",
    right: "Rotate right",
    pause: "Pause automatic rotation",
    play: "Resume automatic rotation",
    stages: ["Structure", "Ventilation", "Hydronic", "Complete model"],
    legend: ["Supply air", "Return air", "Heating supply", "Heating return"],
    alt: "Illustrative 3D MEP model. Drag to rotate; controls select the build stages and rotation.",
  },
} as const;

function project(p: P3, yaw: number) {
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw);
  const x = p[0] * cy - p[1] * sy,
    y = p[0] * sy + p[1] * cy;
  return {
    x: 340 + x * 42,
    y: 318 - (y * Math.sin(PITCH) + p[2] * Math.cos(PITCH)) * 42,
    depth: -y * Math.cos(PITCH) + p[2] * Math.sin(PITCH),
  };
}
function wrap(angle: number) {
  const turn = 2 * Math.PI;
  return ((angle % turn) + turn) % turn;
}

export default function WorkflowShowcase({ en }: { en: boolean }) {
  const copy = en ? TEXT.en : TEXT.ro;
  const [yaw, setYaw] = useState(-0.54);
  const [stage, setStage] = useState(3);
  const [spinning, setSpinning] = useState(false);
  const drag = useRef<{ id: number; x: number } | null>(null);

  const panel = useInView<HTMLDivElement>(0.5);
  const [building, setBuilding] = useState(false);
  const buildDone = useRef(false);

  // Construiește modelul o dată, la prima apariție; orice interacțiune oprește secvența.
  useEffect(() => {
    if (!panel.seen || buildDone.current || prefersReducedMotion()) return;
    setBuilding(true);
    const timers = [0, 1, 2, 3, 4].map((step) =>
      window.setTimeout(() => {
        if (buildDone.current) return;
        if (step < 4) setStage(step);
        else {
          buildDone.current = true;
          setBuilding(false);
        }
      }, step * 1300),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [panel.seen]);

  const stopBuild = () => {
    buildDone.current = true;
    if (!building) return;
    setBuilding(false);
    setStage(3);
  };

  useEffect(() => {
    if (!spinning) return;
    let frame = 0,
      last = 0;
    const tick = (time: number) => {
      if (time - last > 40) {
        last = time;
        setYaw((current) => wrap(current + 0.0025));
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [spinning]);

  const projected = useMemo(
    () =>
      MODEL.map((face) => {
        if (face.level > stage) return null;
        const n = normalize(
          cross(
            subtract(face.vertices[1], face.vertices[0]),
            subtract(face.vertices[2], face.vertices[0]),
          ),
        );
        const ry = n[0] * Math.sin(yaw) + n[1] * Math.cos(yaw);
        if (-ry * Math.cos(PITCH) + n[2] * Math.sin(PITCH) <= 0.015) return null;
        const points = face.vertices.map((vertex) => project(vertex, yaw));
        return {
          id: face.id,
          fill: face.fill,
          // Totul stă deasupra plăcii, deci ea se desenează prima; altfel acoperă conductele.
          depth: face.id.startsWith("floor-")
            ? -Infinity
            : points.reduce((sum, p) => sum + p.depth, 0) / points.length,
          points: points.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" "),
        };
      })
        .filter((face): face is ProjectedFace => face !== null)
        .sort((a, b) => (a.depth === b.depth ? 0 : a.depth - b.depth)),
    [stage, yaw],
  );

  const turn = (amount: number) => {
    setSpinning(false);
    setYaw((current) => wrap(current + amount));
  };
  const pointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    stopBuild();
    drag.current = { id: event.pointerId, x: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
    setSpinning(false);
  };
  const pointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    drag.current = { ...current, x: event.clientX };
    setYaw((angle) => wrap(angle + dx * 0.01));
  };
  const pointerUp = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return (
    <section
      className="workflow-showcase"
      aria-labelledby={en ? "workflow-title-en" : "workflow-title-ro"}
      onClickCapture={stopBuild}
      onKeyDownCapture={stopBuild}
    >
      <div className="workflow-showcase__inner">
        <div className="workflow-showcase__copy">
          <p className="workflow-showcase__eyebrow">{copy.eyebrow}</p>
          <h2 id={en ? "workflow-title-en" : "workflow-title-ro"}>{copy.title}</h2>
          <p className="workflow-showcase__intro">{copy.intro}</p>
          <ol
            className="workflow-showcase__steps"
            aria-label={en ? "Automation workflow stages" : "Etapele fluxului de automatizare"}
          >
            {copy.steps.map(([title, detail], index) => (
              <li key={title}>
                <button
                  className="workflow-showcase__step"
                  type="button"
                  aria-pressed={stage === index}
                  onClick={() => setStage(index)}
                >
                  <span className="workflow-showcase__step-index">0{index + 1}</span>
                  <span className="workflow-showcase__step-copy">
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </span>
                  <span className="workflow-showcase__step-mark" aria-hidden="true">
                    {stage > index ? "✓" : stage === index ? "●" : "·"}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <a className="workflow-showcase__shop" href={en ? "/en/shop" : "/magazin"}>
            {copy.shop}
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </a>
          <p className="workflow-showcase__note">{copy.note}</p>
        </div>

        <div className="workflow-showcase__panel" ref={panel.ref}>
          <header className="workflow-showcase__panel-head">
            <div>
              <span>{copy.label}</span>
              <strong>{copy.view}</strong>
            </div>
            <span className="workflow-showcase__tag">{copy.model}</span>
          </header>
          <svg
            className="workflow-showcase__model"
            data-building={building}
            viewBox="0 0 680 500"
            role="img"
            aria-label={copy.alt}
            onPointerDown={pointerDown}
            onPointerMove={pointerMove}
            onPointerUp={pointerUp}
            onPointerCancel={pointerUp}
          >
            <ellipse cx="340" cy="409" rx="211" ry="37" fill="#52685e" opacity=".12" />
            <g fill="none" stroke="#bec8c2" strokeWidth=".7" opacity=".42" aria-hidden="true">
              <path d="M117 331 340 202l223 129M132 342l208-120 208 120M149 352l191-110 191 110" />
            </g>
            {projected.map((face) => (
              <polygon
                key={face.id}
                points={face.points}
                fill={face.fill}
                stroke="#3f5550"
                strokeWidth=".75"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <g className="workflow-showcase__axis" aria-hidden="true">
              <circle cx="44" cy="444" r="3" fill="#638278" />
              <text x="56" y="448">
                XYZ
              </text>
            </g>
          </svg>

          <div
            className="workflow-showcase__legend"
            aria-label={en ? "MEP systems" : "Sisteme MEP"}
          >
            {copy.legend.map((item, index) => (
              <span key={item}>
                <i
                  className={"workflow-showcase__swatch workflow-showcase__swatch--" + index}
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
          </div>
          <div
            className="workflow-showcase__controls"
            role="group"
            aria-label={en ? "Model rotation controls" : "Comenzi de rotire a modelului"}
          >
            <button
              type="button"
              onClick={() => turn(-TURN)}
              aria-label={copy.left}
              title={copy.left}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 11a8 8 0 1 1 1.8 6.1M4 4v7h7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              className="workflow-showcase__spin"
              type="button"
              onClick={() => setSpinning((value) => !value)}
              aria-label={spinning ? copy.pause : copy.play}
              aria-pressed={spinning}
            >
              {spinning ? (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 5v14m6-14v14"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m8 5 11 7-11 7V5Z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={() => turn(TURN)}
              aria-label={copy.right}
              title={copy.right}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20 11a8 8 0 1 0-1.8 6.1M20 4v7h-7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span>{copy.drag}</span>
          </div>
          <div
            className="workflow-showcase__stage"
            role="group"
            aria-label={en ? "Model build stages" : "Etapele modelului"}
          >
            {copy.stages.map((label, index) => (
              <button
                type="button"
                key={label}
                aria-pressed={stage === index}
                onClick={() => setStage(index)}
              >
                <span>0{index + 1}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
