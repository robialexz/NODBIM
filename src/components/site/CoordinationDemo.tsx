import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  checkTrunk,
  columnFace,
  crossing,
  heightRange,
  runBox,
  trunkFace,
  trunkFlow,
  widthFor,
  type TrunkCheck,
} from "@/lib/coordination-demo";
import {
  axes,
  ductInsulation,
  hangerAllowance,
  levels,
  originalTrunk,
  resolvedTrunk,
} from "@/lib/demo-building";
import type { Locale } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/use-in-view";
import "./CoordinationDemo.css";

type View = "beam" | "between";
type Size = { w: number; h: number };

const presets = [
  { id: "brief", view: "beam", height: originalTrunk.h },
  { id: "proposal", view: "beam", height: resolvedTrunk.h },
  { id: "between", view: "between", height: resolvedTrunk.h },
] as const;

const texts = {
  ro: {
    title: "Canalul din temă nu trece pe sub grindă. Lipsesc 50 mm.",
    intro:
      "Pe holul unui etaj fictiv, canalul de introducere trebuie să treacă printre tavanul fals și grinda din ax 2. Schimbă înălțimea canalului și vezi pe secțiune ce încape. Aria rămâne aproape aceeași, deci și viteza aerului.",
    choose: "Varianta desenată",
    presets: {
      brief: ["Din temă: 400×250", "Sub grinda din ax 2"],
      proposal: ["Propunere: 600×160", "Sub aceeași grindă"],
      between: ["Între grinzi", "Secțiune la 2,2 m după ax 2"],
    },
    sectionBeam: "Secțiune prin hol la ax 2, privire spre est · cote în mm",
    sectionBetween: "Secțiune prin hol între ax 2 și 3, privire spre est · cote în mm",
    beam: "Grindă ax 2 · 300×550",
    beamBeyond: "Grinda din ax 3, în vedere",
    slab: "Placă 200",
    supply: ["Introducere", "izolație 30"],
    extract: ["Evacuare", "500×160"],
    tray: ["Jgheab", "200×60"],
    sprinkler: ["Sprinklere", "DN50"],
    branch: "Racord evacuare Ø200",
    clear: "liber",
    short: (mm: number) => `lipsesc ${mm}`,
    left: (mm: number) => `rămân ${mm}`,
    slider: "Înălțimea canalului",
    size: "Secțiune canal",
    velocity: `Viteză la ${trunkFlow} m³/h`,
    needed: "Înălțime necesară",
    of: "din",
    spare: "Rezervă sub grindă",
    spareBetween: "Rezervă sub racord",
    side: "Până la evacuare",
    stepsTitle: "Ce fac cu un astfel de conflict",
    steps: [
      [
        "Îl marchez",
        "Secțiune cotată la locul conflictului, cu elementele implicate: canalul de introducere și grinda G 2.",
      ],
      [
        "Trimit o propunere desenată",
        "600×160 în loc de 400×250, cu spațiul rămas și viteza aerului: 4,1 m/s față de 3,9 m/s.",
      ],
      [
        "Proiectantul decide",
        "Alege soluția și confirmă calculul, inclusiv pierderea de presiune și zgomotul. Abia apoi schimb modelul și planșele.",
      ],
    ],
    note: "Demonstrație pe un etaj fictiv, la debitul total de 1400 m³/h. În model, după prima derivație, canalul scade la 500×160 pentru 1150 m³/h și păstrează aceeași înălțime.",
  },
  en: {
    title: "The duct in the brief does not fit under the beam. It is 50 mm short.",
    intro:
      "In the corridor of a fictional office floor, the supply duct has to pass between the false ceiling and the beam on axis 2. Change the duct height and see on the section what fits. The area stays almost the same, and so does the air velocity.",
    choose: "Option drawn",
    presets: {
      brief: ["Brief: 400×250", "Under the beam on axis 2"],
      proposal: ["Proposal: 600×160", "Under the same beam"],
      between: ["Between beams", "Section 2.2 m past axis 2"],
    },
    sectionBeam: "Corridor section at axis 2, looking east · dimensions in mm",
    sectionBetween: "Corridor section between axes 2 and 3, looking east · dimensions in mm",
    beam: "Beam axis 2 · 300×550",
    beamBeyond: "Beam on axis 3, beyond",
    slab: "Slab 200",
    supply: ["Supply air", "insulation 30"],
    extract: ["Extract air", "500×160"],
    tray: ["Tray", "200×60"],
    sprinkler: ["Sprinklers", "DN50"],
    branch: "Extract branch Ø200",
    clear: "clear",
    short: (mm: number) => `${mm} short`,
    left: (mm: number) => `${mm} spare`,
    slider: "Duct height",
    size: "Duct size",
    velocity: `Velocity at ${trunkFlow} m³/h`,
    needed: "Height needed",
    of: "of",
    spare: "Spare under beam",
    spareBetween: "Spare under branch",
    side: "Gap to extract duct",
    stepsTitle: "What I do with a clash like this",
    steps: [
      [
        "I mark it",
        "A dimensioned section at the clash, naming the elements involved: the supply duct and beam G 2.",
      ],
      [
        "I send a drawn proposal",
        "600×160 instead of 400×250, with the space left and the air velocity: 4.1 m/s against 3.9 m/s.",
      ],
      [
        "The designer decides",
        "They choose the solution and confirm the calculation, including pressure loss and noise. Only then do I change the model and sheets.",
      ],
    ],
    note: "Demonstration on a fictional floor, at the full 1400 m³/h. In the model, after the first branch, the duct drops to 500×160 for 1150 m³/h and keeps the same height.",
  },
} as const;

const decimal = (value: number, digits: number, locale: Locale) =>
  value.toFixed(digits).replace(".", locale === "ro" ? "," : ".");
const elevation = (mm: number, locale: Locale) => `+${decimal(mm / 1000, 2, locale)}`;

function verdict(check: TrunkCheck, view: View, locale: Locale): string {
  const { status, spare, spareBetween, sideGap, required, available, width } = check;
  const ro = locale === "ro";
  if (view === "between" && status !== "wide") {
    const here =
      spareBetween < 0
        ? ro
          ? `Nici între grinzi nu încape: intră ${-spareBetween} mm în racordul Ø200.`
          : `It does not fit between beams either: it runs ${-spareBetween} mm into the Ø200 branch.`
        : ro
          ? `Între grinzi încape: rămân ${spareBetween} mm până la racordul Ø200.`
          : `It fits between beams: ${spareBetween} mm left below the Ø200 branch.`;
    const beam =
      spare < 0
        ? ro
          ? `La grindă lipsesc însă ${-spare} mm, iar canalul drept trece pe la ambele.`
          : `At the beam it is still ${-spare} mm short, and a straight duct has to pass both.`
        : ro
          ? `Golul urcă până la placă, dar înălțimea canalului o dă grinda, unde rămân ${spare} mm.`
          : `The void runs up to the slab, but the beam sets the duct height, with ${spare} mm left there.`;
    return `${here} ${beam}`;
  }
  switch (status) {
    case "clash":
      return ro
        ? `Nu încape: lipsesc ${-spare} mm. Canalul, izolația și suportul cer ${required} mm, iar sub grindă sunt ${available}.`
        : `Does not fit: ${-spare} mm short. Duct, insulation and hanger need ${required} mm and there are ${available} under the beam.`;
    case "wide":
      return sideGap < 0
        ? ro
          ? `Încape pe înălțime, dar nu pe lățime: canalul de ${width} mm intră ${-sideGap} mm în cel de evacuare.`
          : `Fits in height but not in width: the ${width} mm duct runs ${-sideGap} mm into the extract duct.`
        : ro
          ? `Încape pe înălțime, dar nu pe lățime: rămân ${sideGap} mm până la evacuare, iar tijele celor două suporturi cer ${check.minSideGap}.`
          : `Fits in height but not in width: ${sideGap} mm left to the extract duct, and the rods of the two hangers need ${check.minSideGap}.`;
    case "tight":
      return ro
        ? `La limită: rămân ${spare} mm sub grindă, prea puțin pentru toleranțele de montaj.`
        : `Too tight: ${spare} mm left under the beam, not enough for installation tolerances.`;
    case "ok":
      return ro
        ? `Încape: rămân ${spare} mm sub grindă și ${sideGap} mm până la canalul de evacuare.`
        : `Fits: ${spare} mm left under the beam and ${sideGap} mm to the extract duct.`;
  }
}

/** Duce desenul lin spre noua dimensiune; textele arată direct valoarea finală. */
function useGlide({ w, h }: Size): Size {
  const [shown, setShown] = useState<Size>({ w, h });
  const current = useRef(shown);
  useEffect(() => {
    const from = current.current;
    const show = (size: Size) => {
      current.current = size;
      setShown(size);
    };
    const start = performance.now();
    const duration = prefersReducedMotion() ? 0 : 320;
    let frame = requestAnimationFrame(function step(now) {
      const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
      const eased = 1 - (1 - t) ** 3;
      show({ w: from.w + (w - from.w) * eased, h: from.h + (h - from.h) * eased });
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [w, h]);
  return shown;
}

/* Desenul: 1 unitate = 1 mm. Privind spre est, nordul (axa C) este în stânga. */
const X = (y: number) => 8000 - y;
const Y = (z: number) => 3800 - z;
const [axisB, axisC] = [axes.y[1].at, axes.y[2].at];
const face = { north: X(axisC - 75), south: X(axisB + 75) };
const column = { left: X(columnFace), right: X(axisB - 200) };
const edge = { left: 60, right: 2860 };
const soffit = Y(levels.beamSoffit);
const slab = Y(levels.slabSoffit);
const slabTop = Y(levels.slabTop);
const ceilingTop = Y(levels.ceiling + levels.ceilingBuildUp);
const ceiling = Y(levels.ceiling);
const barTop = ceilingTop - hangerAllowance;
const wallEnd = ceiling + 70;
const trunkRight = X(trunkFace);
const boxRect = (id: string, segment = 0) => {
  const { min, max } = runBox(id, segment);
  return { x: X(max[1]), y: Y(max[2]), width: max[1] - min[1], height: max[2] - min[2] };
};
const extract = boxRect("VE-02");
const tray = boxRect("JC-01", 2);
const main = boxRect("SP-01", 2);
const mainX = main.x + main.width / 2;
const mainYc = main.y + main.height / 2;
const sprinklerBranch = boxRect("SP-12", 1);
const supplyBranch = { ...boxRect("VI-12"), width: edge.right - boxRect("VI-12").x };
const crossingTop = Y(crossing.max[2]);
const crossingBottom = Y(crossing.min[2]);

type SectionProps = {
  locale: Locale;
  view: View;
  shown: Size;
  check: TrunkCheck;
};

function Hanger({
  left,
  right,
  y,
  thick = 30,
}: Record<"left" | "right" | "y", number> & { thick?: number }) {
  return (
    <g className="coord-steel">
      <path
        className="coord-rod"
        d={`M${left} ${slab}V${y + thick + 14}M${right} ${slab}V${y + thick + 14}`}
      />
      <rect x={left - 22} y={y} width={right - left + 44} height={thick} />
      <path
        className="coord-nut"
        d={`M${left - 13} ${y + thick + 5}h26M${right - 13} ${y + thick + 5}h26`}
      />
    </g>
  );
}

/** Aceeași secțiune în două încadrări: întreagă pe ecran lat, apropiată pe telefon. */
function Section({
  locale,
  view,
  shown,
  check,
  narrow = false,
}: SectionProps & { narrow?: boolean }) {
  const id = useId();
  const text = texts[locale];
  const atBeam = view === "beam";
  const u = narrow ? (atBeam ? 65 : 90) : 42;
  const viewBox = narrow
    ? atBeam
      ? "1180 400 1890 1210"
      : "430 60 2770 1760"
    : "-330 -40 3660 1525";

  const insulatedW = shown.w + 2 * ductInsulation;
  const top = barTop - shown.h - 2 * ductInsulation;
  const left = trunkRight - insulatedW;
  const middle = left + insulatedW / 2;
  const limit = atBeam ? soffit : crossingBottom;
  const spare = atBeam ? check.spare : check.spareBetween;
  const tone = spare < 0 ? "bad" : atBeam && check.status === "tight" ? "warn" : "good";
  const sideOverlap = extract.x + extract.width - left;

  const gapFits = -sideOverlap > 2.2 * u;
  const chainX = narrow ? 2890 : 2960;
  const names = ceiling + 1.95 * u;
  const chainY = ceiling + 4.9 * u;
  const pattern = (name: string) => `${id}${name}`;
  const fill = (name: string) => `url(#${pattern(name)})`;

  const vertical = [
    { from: ceilingTop, to: barTop, label: String(hangerAllowance), tone: "" },
    { from: barTop, to: top, label: String(check.height + 2 * ductInsulation), tone: "" },
    { from: top, to: limit, label: String(spare), tone },
  ];
  const marks = [
    { z: levels.slabSoffit, up: true },
    ...(atBeam ? [{ z: levels.beamSoffit, up: true }] : [{ z: crossing.min[2], up: true }]),
    { z: levels.ceiling + levels.ceilingBuildUp, up: true },
    { z: levels.ceiling, up: false },
  ];
  const label = (lines: readonly string[], x: number, target: number, className = "") => (
    <g className={className}>
      <path className="coord-leader" d={`M${x} ${names - 0.95 * u}V${target}`} />
      <circle className="coord-dot" cx={x} cy={target} r={0.13 * u} />
      {lines.map((line, i) => (
        <text
          key={line}
          x={x}
          y={names + i * 1.12 * u}
          textAnchor="middle"
          className={i ? "is-sub" : ""}
        >
          {line}
        </text>
      ))}
    </g>
  );

  return (
    <svg
      className={`coord-section ${narrow ? "coord-section--narrow" : "coord-section--wide"}`}
      viewBox={viewBox}
      style={{ fontSize: u } satisfies CSSProperties}
      aria-hidden="true"
    >
      <defs>
        <Hatch
          id={pattern("concrete")}
          size={52}
          angle={45}
          className="coord-hatch-concrete"
          dots
        />
        <Hatch id={pattern("wall")} size={26} angle={-45} className="coord-hatch-wall" />
        <Hatch id={pattern("wool")} size={15} angle={30} className="coord-hatch-wool" />
        <Hatch id={pattern("clash")} size={20} angle={45} className="coord-hatch-clash" />
      </defs>

      {/* În vedere, dincolo de planul de secțiune */}
      <g className="coord-layer" data-off={atBeam}>
        <rect
          className="coord-beyond"
          x={edge.left}
          y={slab}
          width={edge.right - edge.left}
          height={soffit - slab}
        />
        <rect
          className="coord-beyond"
          x={column.left}
          y={slab}
          width={column.right - column.left}
          height={ceiling - slab}
        />
        <path
          className="coord-sprinkler-pipe"
          d={`M${edge.left} ${sprinklerBranch.y + 17}H${edge.right}M${mainX} ${sprinklerBranch.y + 17}V${mainYc}`}
        />
        <rect className="coord-supply" {...supplyBranch} />
        <path
          className="coord-center"
          d={`M${supplyBranch.x} ${supplyBranch.y + 100}h${supplyBranch.width}`}
        />
        <path
          className="coord-extract"
          d={`M${edge.right} ${crossingTop}H1400a200 200 0 0 0-200 200V${extract.y}H1400V${crossingBottom}H${edge.right}Z`}
        />
        <path
          className="coord-center"
          d={`M${edge.right} ${crossingTop + 100}H1400a100 100 0 0 0-100 100V${extract.y}M1400 ${crossingTop}v200M1200 ${crossingBottom}h200`}
        />
      </g>

      {/* Suporturi: tije până la placă, traversă sub canal */}
      <Hanger left={left - 40} right={trunkRight + 40} y={barTop} thick={hangerAllowance} />
      <Hanger
        left={extract.x - 40}
        right={extract.x + extract.width + 40}
        y={extract.y + extract.height}
      />
      <Hanger
        left={tray.x - 18}
        right={tray.x + tray.width + 18}
        y={tray.y + tray.height}
        thick={14}
      />
      <path className="coord-rod" d={`M${mainX} ${slab}V${main.y - 8}`} />

      {/* Trasee tăiate de secțiune */}
      <g>
        <path className="coord-sprinkler-pipe" d={`M${mainX} ${mainYc}V${ceiling}`} />
        <path
          className="coord-sprinkler-head"
          d={`M${mainX - 32} ${ceiling}h64v9h-64zM${mainX - 12} ${ceiling + 9}v22h24v-22M${mainX - 26} ${ceiling + 33}h52`}
        />
        <circle className="coord-clamp" cx={mainX} cy={mainYc} r="38" />
        <circle className="coord-main" cx={mainX} cy={mainYc} r="30" />
        <circle className="coord-bore" cx={mainX} cy={mainYc} r="22" />
        <rect className="coord-extract coord-cut" {...extract} />
        <path
          className="coord-diagonal coord-diagonal--extract"
          d={`M${extract.x} ${extract.y + extract.height}l${extract.width} ${-extract.height}`}
        />
        <path
          className="coord-tray"
          d={`M${tray.x} ${tray.y}v${tray.height}h${tray.width}v${-tray.height}`}
        />
        {[16, 12, 16, 12, 16, 12].map((r, i) => (
          <circle
            key={i}
            className="coord-cable"
            cx={tray.x + 30 + i * 29}
            cy={tray.y + tray.height - r - 5}
            r={r - 2}
          />
        ))}
      </g>

      {/* Structura tăiată */}
      <g className="coord-layer" data-off={!atBeam}>
        <path
          className="coord-concrete"
          fill={fill("concrete")}
          d={`M${edge.left} ${slabTop}H${edge.right}V${soffit}H${column.right}V${wallEnd}H${column.left}V${soffit}H${edge.left}Z`}
        />
        <path className="coord-hidden" d={`M${edge.left} ${slab}H${edge.right}`} />
        <rect
          className="coord-wall"
          fill={fill("wall")}
          x={edge.left}
          y={soffit}
          width={face.north - edge.left}
          height={wallEnd - soffit}
        />
        <rect
          className="coord-wall"
          fill={fill("wall")}
          x={column.right}
          y={soffit}
          width={edge.right - column.right}
          height={wallEnd - soffit}
        />
      </g>
      <g className="coord-layer" data-off={atBeam}>
        <rect
          className="coord-concrete"
          fill={fill("concrete")}
          x={edge.left}
          y={slabTop}
          width={edge.right - edge.left}
          height={slab - slabTop}
        />
        {[X(axisC), X(axisB)].map((center) => (
          <rect
            key={center}
            className="coord-wall"
            fill={fill("wall")}
            x={center - 75}
            y={slab}
            width="150"
            height={wallEnd - slab}
          />
        ))}
      </g>
      <path
        className="coord-break"
        d={`M${edge.left} ${slabTop - 30}V${wallEnd}M${edge.right} ${slabTop - 30}V${wallEnd}`}
      />

      {/* Tavan fals: plăci 600 × 600 pe profile T */}
      <g className="coord-ceiling">
        <rect
          x={face.north}
          y={ceiling - 18}
          width={(atBeam ? column.left : face.south) - face.north}
          height="18"
        />
        {[-900, -300, 300, 900].map((offset) => (
          <path
            key={offset}
            d={`M${X(6600) + offset - 12} ${ceiling}h24M${X(6600) + offset} ${ceiling}v-38`}
          />
        ))}
        <path
          className="coord-ceiling-line"
          d={`M${face.north} ${ceilingTop}H${atBeam ? column.left : face.south}`}
        />
      </g>

      {/* Canalul studiat */}
      {tone !== "bad" && (
        <rect
          className={`coord-gap is-${tone}`}
          x={left}
          y={limit}
          width={insulatedW}
          height={Math.max(0, top - limit)}
        />
      )}
      <rect className="coord-wool" x={left} y={top} width={insulatedW} height={barTop - top} />
      <rect fill={fill("wool")} x={left} y={top} width={insulatedW} height={barTop - top} />
      <rect
        className="coord-supply coord-cut"
        x={left + ductInsulation}
        y={top + ductInsulation}
        width={shown.w}
        height={shown.h}
      />
      <path
        className="coord-diagonal"
        d={`M${left + ductInsulation} ${top + ductInsulation}l${shown.w} ${shown.h}m0 ${-shown.h}l${-shown.w} ${shown.h}`}
      />
      {top < limit && (
        <rect
          className="coord-overlap"
          fill={fill("clash")}
          x={left}
          y={top}
          width={insulatedW}
          height={limit - top}
        />
      )}
      {sideOverlap > 0 && (
        <rect
          className="coord-overlap"
          fill={fill("clash")}
          x={left}
          y={extract.y}
          width={sideOverlap}
          height={extract.height}
        />
      )}
      <path className={`coord-limit is-${tone}`} d={`M${left - 130} ${limit}H${trunkRight}`} />

      {/* Etichete */}
      <g className="coord-text">
        <text
          className="is-strong is-supply"
          x={middle}
          y={top + (barTop - top) / 2 + 0.36 * u}
          textAnchor="middle"
        >
          {check.width}×{check.height}
        </text>
        <text
          className={`is-strong is-callout is-${tone}`}
          x={middle}
          y={Math.min(top, limit) - (atBeam ? 0.5 : 0.7) * u}
          textAnchor="middle"
        >
          {spare < 0 ? text.short(-spare) : text.left(spare)}
        </text>
        {atBeam ? (
          <text x={narrow ? 1220 : 880} y={narrow ? 520 : 480}>
            {text.beam}
          </text>
        ) : (
          <>
            <text className="is-sub" x={narrow ? 700 : 760} y={slab + (narrow ? 1.3 : 2.2) * u}>
              {text.beamBeyond}
            </text>
            <text x={1450} y={crossingTop - 0.4 * u}>
              {text.branch}
            </text>
          </>
        )}
        {!narrow && (
          <text x="880" y={slabTop + 100 + 0.36 * u}>
            {text.slab}
          </text>
        )}
        {label(text.supply, middle, barTop - ductInsulation / 2)}
        {label(
          text.extract,
          narrow ? 1330 : extract.x + extract.width / 2,
          extract.y + extract.height - 40,
        )}
        {!(narrow && atBeam) && (
          <>
            {label(
              narrow ? text.tray.slice(0, 1) : text.tray,
              tray.x + tray.width * (narrow ? 0.9 : 0.5),
              tray.y + tray.height - 18,
            )}
            {label(text.sprinkler.slice(narrow ? 1 : 0), mainX - (narrow ? 0 : 30), mainYc + 10)}
          </>
        )}
      </g>

      {/* Cote pe verticală: suport, canal izolat, rezervă */}
      <g className="coord-dims">
        <path
          className="coord-ext"
          d={`M${trunkRight + 60} ${top}H${chainX + 20}M${trunkRight + 60} ${barTop}H${chainX + 20}M${edge.right} ${limit}H${chainX + 20}M${column.left} ${ceilingTop}H${chainX + 20}`}
        />
        {vertical.map(({ from, to, label: value, tone: mark }, i) => (
          <g key={i} className={mark && `is-${mark}`}>
            <path d={`M${chainX} ${from}V${to}`} />
            <Ticks
              at={[
                [chainX, from],
                [chainX, to],
              ]}
              size={0.3 * u}
            />
            <text x={chainX + 0.4 * u} y={(from + to) / 2 + 0.36 * u}>
              {value.replace("-", "−")}
            </text>
          </g>
        ))}
        {!narrow && (
          <g>
            <path d={`M${chainX + 170} ${ceilingTop}V${limit}`} />
            <path
              className="coord-ext"
              d={`M${chainX + 20} ${ceilingTop}h170M${chainX + 20} ${limit}h170`}
            />
            <Ticks
              at={[
                [chainX + 170, ceilingTop],
                [chainX + 170, limit],
              ]}
              size={0.3 * u}
            />
            <text x={chainX + 170 + 0.4 * u} y={(ceilingTop + limit) / 2 + 0.36 * u}>
              {atBeam ? check.available : check.availableBetween}
            </text>
          </g>
        )}

        {/* Cote pe orizontală: canal izolat și distanța până la evacuare */}
        <path
          className="coord-ext"
          d={`M${left} ${wallEnd}V${chainY + 20}M${trunkRight} ${wallEnd}V${chainY + 20}M${extract.x + extract.width} ${wallEnd}V${chainY + 20}`}
        />
        <path d={`M${extract.x + extract.width} ${chainY}H${trunkRight}`} />
        <Ticks
          at={[
            [extract.x + extract.width, chainY],
            [left, chainY],
            [trunkRight, chainY],
          ]}
          size={0.3 * u}
        />
        <text x={middle} y={chainY - 0.35 * u} textAnchor="middle">
          {check.width + 2 * ductInsulation}
        </text>
        <text
          className={check.status === "wide" ? "is-bad" : ""}
          x={
            gapFits
              ? (extract.x + extract.width + left) / 2
              : extract.x - 0.3 * u + Math.min(extract.width, left - extract.x)
          }
          y={chainY + (gapFits ? -0.35 : 0.36) * u}
          textAnchor={gapFits ? "middle" : "end"}
        >
          {String(check.sideGap).replace("-", "−")}
        </text>
        {!narrow && (
          <>
            <path d={`M${face.north} ${chainY + 1.2 * u}H${atBeam ? column.left : face.south}`} />
            <Ticks
              at={[
                [face.north, chainY + 1.2 * u],
                [atBeam ? column.left : face.south, chainY + 1.2 * u],
              ]}
              size={0.3 * u}
            />
            <text x={face.north + 0.6 * u} y={chainY + 0.85 * u}>
              {(atBeam ? column.left : face.south) - face.north} {text.clear}
            </text>
          </>
        )}
      </g>

      {/* Cote de nivel și axe */}
      {narrow ? (
        atBeam && (
          <g className="coord-text">
            <text className="is-strong" x="1220" y={soffit - 0.35 * u}>
              {elevation(levels.beamSoffit, locale)}
            </text>
          </g>
        )
      ) : (
        <g className="coord-dims">
          {marks.map(({ z, up }) => (
            <g key={z}>
              <path d={`M-110 ${Y(z)}H${edge.left - 15}`} />
              <path className="coord-triangle" d={`M-60 ${Y(z)}l-14 ${up ? -22 : 22}h28z`} />
              <text x="-125" y={Y(z) + (up ? 0.1 : 0.75) * u} textAnchor="end">
                {elevation(z, locale)}
              </text>
            </g>
          ))}
          {[
            { name: axes.y[2].name, x: X(axisC) },
            { name: axes.y[1].name, x: X(axisB) },
          ].map(({ name, x }) => (
            <g key={name}>
              <path className="coord-axis" d={`M${x} 60V${wallEnd + 40}`} />
              <circle className="coord-bubble" cx={x} cy="20" r="40" />
              <text x={x} y={20 + 0.36 * u} textAnchor="middle">
                {name}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

function Hatch({
  id,
  size,
  angle,
  className,
  dots = false,
}: {
  id: string;
  size: number;
  angle: number;
  className: string;
  dots?: boolean;
}) {
  return (
    <pattern
      id={id}
      width={size}
      height={size}
      patternUnits="userSpaceOnUse"
      patternTransform={`rotate(${angle})`}
      className={className}
    >
      <rect width={size} height={size} />
      <path d={`M0 0V${size}`} />
      {dots && <circle cx={size * 0.55} cy={size * 0.4} r="3.5" />}
    </pattern>
  );
}

function Ticks({ at, size }: { at: readonly (readonly [number, number])[]; size: number }) {
  return (
    <path
      className="coord-tick"
      d={at.map(([x, y]) => `M${x - size / 2} ${y + size / 2}l${size} ${-size}`).join("")}
    />
  );
}

export default function CoordinationDemo({ locale }: { locale: Locale }) {
  const text = texts[locale];
  const id = useId();
  const [view, setView] = useState<View>("beam");
  const [height, setHeight] = useState<number>(originalTrunk.h);
  const check = checkTrunk(height);
  const shown = useGlide({ w: check.width, h: height });
  const atBeam = view === "beam";
  const spare = atBeam ? check.spare : check.spareBetween;
  const result = verdict(check, view, locale);
  const size = `${check.width}×${height} mm`;
  const readings: { term: string; value: ReactNode; bad?: boolean }[] = [
    { term: text.size, value: size },
    { term: text.velocity, value: `${decimal(check.velocity, 1, locale)} m/s` },
    {
      term: text.needed,
      value: `${check.required} ${text.of} ${atBeam ? check.available : check.availableBetween} mm`,
    },
    {
      term: atBeam ? text.spare : text.spareBetween,
      value: `${String(spare).replace("-", "−")} mm`,
      bad: spare < 0,
    },
    {
      term: text.side,
      value: `${String(check.sideGap).replace("-", "−")} mm`,
      bad: check.status === "wide",
    },
  ];

  return (
    <section id="sub-grinda" className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-[2.6rem]">{text.title}</h2>
          </div>
          <p className="max-w-xl leading-relaxed text-muted-foreground">{text.intro}</p>
        </div>

        <div className="coord-frame mt-8 md:mt-10">
          <fieldset className="coord-options">
            <legend className="sr-only">{text.choose}</legend>
            {presets.map((preset) => (
              <label key={preset.id} className="coord-option">
                <input
                  type="radio"
                  name={id}
                  className="sr-only"
                  checked={
                    view === preset.view && (preset.view === "between" || height === preset.height)
                  }
                  onChange={() => {
                    setView(preset.view);
                    setHeight(preset.height);
                  }}
                />
                <strong>{text.presets[preset.id][0]}</strong>
                <span>{text.presets[preset.id][1]}</span>
              </label>
            ))}
          </fieldset>

          <figure>
            <figcaption className="coord-caption">
              {atBeam ? text.sectionBeam : text.sectionBetween}
            </figcaption>
            <div
              role="img"
              aria-label={`${atBeam ? text.sectionBeam : text.sectionBetween}. ${size}. ${result}`}
            >
              <Section locale={locale} view={view} shown={shown} check={check} />
              <Section locale={locale} view={view} shown={shown} check={check} narrow />
            </div>
          </figure>

          <div className="coord-panel">
            <div className="coord-control">
              <label htmlFor={`${id}h`}>
                {text.slider}
                <output htmlFor={`${id}h`}>{height} mm</output>
              </label>
              <input
                id={`${id}h`}
                type="range"
                {...heightRange}
                value={height}
                aria-valuetext={size}
                onChange={(event) => setHeight(event.target.valueAsNumber)}
              />
              <p aria-hidden="true">
                <span>
                  {widthFor(heightRange.min)}×{heightRange.min}
                </span>
                <span>
                  {widthFor(heightRange.max)}×{heightRange.max}
                </span>
              </p>
            </div>
            <p className="coord-verdict" data-status={check.status} aria-live="polite">
              {result}
            </p>
          </div>
          <dl className="coord-readings">
            {readings.map(({ term, value, bad }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd data-bad={bad}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-12 text-2xl">{text.stepsTitle}</h3>
        <ol className="mt-5 grid gap-6 md:grid-cols-3 md:gap-8">
          {text.steps.map(([title, detail]) => (
            <li key={title} className="border-t border-border-strong pt-4">
              <strong className="font-semibold">{title}</strong>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.note}</p>
      </div>
    </section>
  );
}
