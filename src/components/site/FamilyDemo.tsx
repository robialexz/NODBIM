import { useId, useState } from "react";
import {
  accessPanels,
  camera,
  connectors,
  electricalBox,
  familyTypes,
  hull,
  serviceDepth,
  spigotLength,
  type Connector,
  type FamilyType,
  type Projected,
  type Vec,
} from "@/lib/family-demo";

const path = (points: readonly Projected[]) =>
  `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

const shift = ([x, y, z]: Vec, [nx, ny, nz]: Vec, by: number): Vec => [
  x + nx * by,
  y + ny * by,
  z + nz * by,
];

/** Plin când racordul se vede, doar contur când este pe fața ascunsă. */
function Balloon({
  at: [x, y],
  connector,
  visible,
}: {
  at: Projected;
  connector: Connector;
  visible: boolean;
}) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r="46"
        fill={visible ? connector.color : "#fff"}
        stroke={visible ? "#fff" : connector.color}
        strokeWidth="8"
      />
      <text
        x={x}
        y={y + 19}
        textAnchor="middle"
        fontSize="54"
        fontWeight="600"
        fill={visible ? "#fff" : connector.color}
      >
        {connector.no}
      </text>
    </g>
  );
}

/** Linie de cotă orizontală sau verticală, cu ticuri la 45°. */
function Dimension({ from, to, label }: { from: Projected; to: Projected; label: string }) {
  const vertical = from[0] === to[0];
  const x = (from[0] + to[0]) / 2 - (vertical ? 22 : 0);
  const y = (from[1] + to[1]) / 2 - (vertical ? 0 : 22);
  return (
    <g>
      <path
        d={`M${from}L${to}${[from, to].map(([a, b]) => `M${a - 18} ${b + 18}l36 -36`).join("")}`}
        stroke="#536478"
        strokeWidth="4"
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        fontSize="64"
        fill="#101d30"
        transform={vertical ? `rotate(-90 ${x} ${y})` : undefined}
      >
        {label}
      </text>
    </g>
  );
}

/** Vedere de sus și vedere laterală, ca în fișa tehnică. */
function Views2D({ type }: { type: FamilyType }) {
  const { length: L, width: W, height: H, duct } = type;
  const box = electricalBox(type);
  const list = connectors(type);
  const left = -L / 2;
  const side = 1120;
  return (
    <svg
      viewBox="-1000 -760 2000 1920"
      className="h-auto w-full"
      role="img"
      aria-label={`Vedere de sus și vedere laterală cu cote: ${L} × ${W} × ${H} mm, racorduri Ø${duct}`}
    >
      <g fill="none" stroke="#101d30" strokeWidth="7" fontFamily="var(--font-mono)">
        {/* Vedere de sus: fața de service este în jos */}
        <g transform={`translate(${left} ${W - 550})`}>
          <rect x="0" y={-W} width={L} height={W} />
          <path d={`M0 ${-W}L${L} 0M0 0L${L} ${-W}`} strokeWidth="3" strokeDasharray="24 14" />
          <rect x={box.min[0]} y="0" width={box.max[0] - box.min[0]} height="80" />
          {list.map((c) => {
            const [x, y] = c.at;
            return c.normal[0] ? (
              <g key={c.no}>
                <rect
                  x={c.normal[0] < 0 ? -spigotLength : x}
                  y={-y - c.radius}
                  width={spigotLength}
                  height={c.radius * 2}
                />
                <path
                  d={`M${c.normal[0] < 0 ? -110 : L - 60} ${-y}h170`}
                  strokeWidth="3"
                  strokeDasharray="40 10 8 10"
                />
              </g>
            ) : (
              <rect key={c.no} x={x - c.radius} y="0" width={c.radius * 2} height={spigotLength} />
            );
          })}
          <g stroke="none">
            <Dimension from={[0, -W - 90]} to={[L, -W - 90]} label={String(L)} />
            <Dimension from={[-190, -W]} to={[-190, 0]} label={String(W)} />
            <text x={L + 125} y={-W * 0.27 + 18} fontSize="64" fill="#101d30">
              {`Ø${duct}`}
            </text>
          </g>
        </g>
        {/* Vedere laterală, dinspre fața de service */}
        <g transform={`translate(${left} ${side})`}>
          <rect x="0" y={-H} width={L} height={H} />
          {[-spigotLength, L].map((x) => (
            <rect key={x} x={x} y={-H / 2 - duct / 2} width={spigotLength} height={duct} />
          ))}
          <rect
            x={box.min[0]}
            y={-box.max[2]}
            width={box.max[0] - box.min[0]}
            height={box.max[2] - box.min[2]}
          />
          {accessPanels(type).map(({ min, max }) => (
            <rect
              key={min[0]}
              x={min[0]}
              y={-max[2]}
              width={max[0] - min[0]}
              height={max[2] - min[2]}
              strokeWidth="4"
            />
          ))}
          <circle cx={L * 0.2} cy="-40" r="16" />
          <g stroke="none">
            <Dimension from={[-190, -H]} to={[-190, 0]} label={String(H)} />
          </g>
        </g>
      </g>
    </svg>
  );
}

const shade = (normal: Vec) => (normal[2] ? "#f1f5fa" : normal[0] ? "#c3cfdd" : "#d9e2ec");

/** Fețele vizibile ale unui paralelipiped. */
function Solid({ min, max, cam }: { min: Vec; max: Vec; cam: ReturnType<typeof camera> }) {
  const [x0, y0, z0] = min;
  const [x1, y1, z1] = max;
  const x = cam.facing([1, 0, 0]) > 0 ? 1 : -1;
  const y = cam.facing([0, 1, 0]) > 0 ? 1 : -1;
  const fx = x > 0 ? x1 : x0;
  const fy = y > 0 ? y1 : y0;
  const faces: [Vec, Vec[]][] = [
    [
      [x, 0, 0],
      [
        [fx, y0, z0],
        [fx, y1, z0],
        [fx, y1, z1],
        [fx, y0, z1],
      ],
    ],
    [
      [0, y, 0],
      [
        [x0, fy, z0],
        [x1, fy, z0],
        [x1, fy, z1],
        [x0, fy, z1],
      ],
    ],
    [
      [0, 0, 1],
      [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ],
    ],
  ];
  return faces.map(([normal, points], i) => (
    <path
      key={i}
      d={path(points.map(cam.project))}
      fill={shade(normal)}
      stroke="#101d30"
      strokeWidth="6"
      strokeLinejoin="round"
    />
  ));
}

function Spigot({ connector: c, cam }: { connector: Connector; cam: ReturnType<typeof camera> }) {
  const ring = (by: number) =>
    Array.from({ length: 28 }, (_, i) => {
      const t = (i / 28) * 2 * Math.PI;
      const across = c.radius * Math.cos(t);
      const [x, y, z] = shift(c.at, c.normal, by);
      return cam.project([
        x + (c.normal[0] ? 0 : across),
        y + (c.normal[0] ? across : 0),
        z + c.radius * Math.sin(t),
      ]);
    });
  const end = ring(spigotLength);
  return (
    <g stroke="#101d30" strokeWidth="5" strokeLinejoin="round">
      <path d={path(hull([...ring(0), ...end]))} fill="#aebccc" />
      {cam.facing(c.normal) > 0 && <path d={path(end)} fill={c.color} />}
    </g>
  );
}

function Model3D({ type, azimuth }: { type: FamilyType; azimuth: number }) {
  const { length: L, width: W, height: H } = type;
  const cam = camera(azimuth);
  const list = connectors(type);
  const box = electricalBox(type);
  const serviceVisible = cam.facing([0, -1, 0]) > 0;
  const [cx, cy] = cam.project([L / 2, W / 2, H / 2]);
  const zone = path(
    hull(
      [0, L].flatMap((x) =>
        [0, -serviceDepth].flatMap((y) => [0, H].map((z) => cam.project([x, y, z]))),
      ),
    ),
  );
  const outside = (front: boolean) => (
    <>
      {front && serviceVisible && (
        <path
          d={accessPanels(type)
            .map(({ min: [x0, , z0], max: [x1, , z1] }) =>
              path(
                [
                  [x0, 0, z0] as const,
                  [x1, 0, z0] as const,
                  [x1, 0, z1] as const,
                  [x0, 0, z1] as const,
                ].map(cam.project),
              ),
            )
            .join("")}
          fill="#e6ecf3"
          stroke="#101d30"
          strokeWidth="4"
        />
      )}
      {front === serviceVisible && <Solid min={box.min} max={box.max} cam={cam} />}
      {list
        .filter((c) => cam.facing(c.normal) > 0 === front)
        .map((c) => (
          <Spigot key={c.no} connector={c} cam={cam} />
        ))}
    </>
  );
  const serviceZone = (
    <path
      d={zone}
      fill="#1552bd"
      fillOpacity="0.09"
      stroke="#1552bd"
      strokeWidth="5"
      strokeDasharray="26 16"
    />
  );
  return (
    <svg
      viewBox="-1400 -850 2800 1700"
      className="h-auto w-full"
      role="img"
      aria-label={`Model 3D al echipamentului de ${type.flow} m³/h, cu cinci racorduri numerotate, cutie electrică și spațiu de service`}
    >
      <g
        transform={`translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`}
        fontFamily="var(--font-mono)"
      >
        {!serviceVisible && serviceZone}
        {outside(false)}
        <Solid min={[0, 0, 0]} max={[L, W, H]} cam={cam} />
        {outside(true)}
        {serviceVisible && serviceZone}
        {list.map((c) => (
          <Balloon
            key={c.no}
            connector={c}
            visible={cam.facing(c.normal) > 0}
            at={cam.project(shift(c.at, c.normal, spigotLength + 130))}
          />
        ))}
      </g>
    </svg>
  );
}

/** Aceeași fișă tehnică, în 2D și în 3D; mărimea aleasă schimbă ambele desene și parametrii. */
export function FamilyDemo() {
  const id = useId();
  const [selected, setSelected] = useState(1);
  const [azimuth, setAzimuth] = useState(-32);
  const type = familyTypes[selected] ?? familyTypes[0];
  const parameters: [string, string][] = [
    ["Debit nominal", `${type.flow} m³/h`],
    ["Lungime", `${type.length} mm`],
    ["Lățime", `${type.width} mm`],
    ["Înălțime", `${type.height} mm`],
    ["Putere absorbită", `${type.power} W`],
    ["Tensiune", "230 V"],
    ["Spațiu de service", `${serviceDepth} mm`],
  ];

  return (
    <div>
      <h2 className="max-w-3xl text-3xl md:text-4xl">
        Din fișa tehnică, o familie cu mai multe mărimi
      </h2>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
        Alege altă mărime: se schimbă cotele, racordurile și parametrii, așa cum se schimbă tipul
        unei familii în Revit.
      </p>
      <fieldset className="mt-7">
        <legend className="tech-label text-muted-foreground">Tipul familiei</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {familyTypes.map((option, i) => (
            <label
              key={option.flow}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-border-strong bg-background px-4 has-[:checked]:border-primary has-[:checked]:shadow-[inset_0_0_0_1px_var(--primary)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary"
            >
              <input
                type="radio"
                name={`${id}-type`}
                checked={i === selected}
                onChange={() => setSelected(i)}
                className="accent-primary outline-none"
              />
              {`${option.flow} m³/h`}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-px border border-border-strong bg-border-strong lg:grid-cols-[1fr_1.35fr]">
        <figure className="min-w-0 bg-white p-4 text-[#101d30] md:p-6">
          <figcaption className="tech-label text-[#536478]">Ce trimiți · desen 2D cotat</figcaption>
          <div className="mx-auto mt-4 max-w-md">
            <Views2D type={type} />
          </div>
        </figure>
        <figure className="flex min-w-0 flex-col bg-white p-4 text-[#101d30] md:p-6">
          <figcaption className="tech-label text-[#536478]">Ce primești · model 3D</figcaption>
          <div className="my-auto">
            <Model3D type={type} azimuth={azimuth} />
          </div>
          <label className="flex min-h-11 items-center gap-4 text-sm">
            Rotește
            <input
              type="range"
              min={-180}
              max={180}
              value={azimuth}
              onChange={(e) => setAzimuth(Number(e.target.value))}
              aria-valuetext={`${azimuth} grade`}
              className="min-h-11 w-full accent-primary"
            />
          </label>
        </figure>
      </div>

      <div className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-2">
        <div>
          <h3 className="text-xl">Parametrii tipului</h3>
          <dl className="mt-3 text-sm">
            {parameters.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4 border-b border-border py-2">
                <dt>{name}</dt>
                <dd className="font-mono text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="text-xl">Racorduri</h3>
          <ul className="mt-3 text-sm">
            {connectors(type).map((c) => (
              <li key={c.no} className="flex items-center gap-3 border-b border-border py-2">
                <span
                  className="grid size-5 shrink-0 place-items-center rounded-full font-mono text-xs text-white"
                  style={{ backgroundColor: c.color }}
                >
                  {c.no}
                </span>
                {c.name}
                <span className="ml-auto font-mono text-muted-foreground">{c.size}</span>
              </li>
            ))}
            <li className="flex justify-between gap-3 border-b border-border py-2">
              Conexiune electrică, în cutia laterală
              <span className="font-mono text-muted-foreground">230 V</span>
            </li>
          </ul>
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Exemplu demonstrativ: un recuperator de căldură fictiv, desenat direct în pagină. Nu este un
        produs real și nu este un fișier exportat din Revit.
      </p>
    </div>
  );
}
