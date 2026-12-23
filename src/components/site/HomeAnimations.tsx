import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Building2, FileText, Mail, Pause, Play, ReceiptText } from "lucide-react";
import { prefersReducedMotion, useInView } from "@/lib/use-in-view";
import "./HomeAnimations.css";

function PauseButton({
  className = "",
  playing,
  onToggle,
  pauseLabel,
  playLabel,
}: {
  className?: string;
  playing: boolean;
  onToggle: () => void;
  pauseLabel: string;
  playLabel: string;
}) {
  const Icon = playing ? Pause : Play;
  return (
    <button
      type="button"
      className={`sheet-tour__pause ${className}`}
      onClick={onToggle}
      aria-label={playing ? pauseLabel : playLabel}
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}

/** Pornește animațiile CSS din interior doar cât timp blocul este pe ecran. */
export function LiveBlock({
  className = "",
  pausable = false,
  children,
}: {
  className?: string;
  /** Animațiile care se repetă primesc buton de oprire. */
  pausable?: boolean;
  children: ReactNode;
}) {
  const { ref, inView, seen } = useInView<HTMLDivElement>(0.2);
  const [playing, setPlaying] = useState(true);
  return (
    <div ref={ref} className={`live ${className}`} data-live={inView && playing} data-seen={seen}>
      {children}
      {pausable && (
        <PauseButton
          className="ml-auto mt-3"
          playing={playing}
          onToggle={() => setPlaying((value) => !value)}
          pauseLabel="Oprește animația"
          playLabel="Pornește animația"
        />
      )}
    </div>
  );
}

const disciplines = [
  {
    to: "/hvac",
    label: "Ventilare și climatizare",
    art: (
      <>
        <path className="art-line" d="M4 14h100v24H4zM30 10v32M70 10v32M78 38l-6 12h28l-6-12" />
        <path className="art-flow art-air" d="M8 21h90M8 26h78v22M8 31h72" />
        <path className="art-flow art-air" d="M80 53l-7 13M86 53v14M92 53l7 13" />
      </>
    ),
  },
  {
    to: "/instalatii-termice",
    label: "Instalații termice",
    art: (
      <>
        <path
          className="art-line"
          d="M34 26h8v32h-8zM46 26h8v32h-8zM58 26h8v32h-8zM70 26h8v32h-8zM82 26h8v32h-8z"
        />
        <path className="art-line" d="M42 31h4m8 0h4m8 0h4m8 0h4M42 53h4m8 0h4m8 0h4m8 0h4" />
        <path className="art-flow art-hot" d="M2 31h32" />
        <path className="art-flow art-cold" d="M34 53H2" />
        <g className="art-heat">
          <path d="M46 20q-4-4 0-8t0-8" />
          <path d="M62 20q-4-4 0-8t0-8" />
          <path d="M78 20q-4-4 0-8t0-8" />
        </g>
      </>
    ),
  },
  {
    to: "/instalatii-sanitare",
    label: "Instalații sanitare și canalizare",
    art: (
      <>
        <path className="art-line" d="M4 10h50q10 0 10 10v3h-8v-3q0-2-2-2H4zM34 10V4m-7 0h14" />
        <path className="art-line" d="M36 46h48q-2 12-14 12H50q-12 0-14-12zM60 58v8h40" />
        <path className="art-flow art-cold" d="M6 14h50q4 0 4 8v24" />
        <path className="art-flow art-cold" d="M60 50v16h40" />
      </>
    ),
  },
  {
    to: "/instalatii-electrice",
    label: "Instalații electrice",
    art: (
      <>
        <path className="art-line" d="M6 16h24v40H6zM12 24h12M12 32h12M12 40h12" />
        <path className="art-line" d="M30 36h16V18h30M46 36v18h30" />
        <path className="art-flow art-current" d="M30 36h16V18h30M46 36v18h30" />
        <g className="art-glow">
          <circle cx="86" cy="18" r="9" />
          <circle cx="86" cy="54" r="9" />
        </g>
        <path className="art-line" d="M80 12l12 12m0-12L80 24M80 48l12 12m0-12L80 60" />
      </>
    ),
  },
  {
    to: "/instalatii-stingere-incendiu",
    label: "Stingere incendiu",
    art: (
      <>
        <path className="art-line" d="M4 8h100v8H4zM50 16h8v8h-8zM46 28h16M54 24v4" />
        <path className="art-flow art-fire" d="M6 12h48v14" />
        <path
          className="art-flow art-cold"
          d="M46 32Q30 38 20 64M50 32Q42 42 38 66M54 32v35M58 32q8 10 12 34M62 32q16 6 26 32"
        />
      </>
    ),
  },
  {
    to: "/pdf-in-dwg",
    label: "Redesenare PDF în DWG",
    art: (
      <>
        <path
          className="art-rough"
          d="M15 9l78 3-2 50-78-3zM50 11l-1 22M14 36l22 1m12 0l44 1M68 38l-1 23"
        />
        <path
          className="art-clean"
          pathLength="1"
          d="M14 10h78v50H14zM50 10v24M14 36h22M48 36h44M68 36v24"
        />
        <path className="art-scan" d="M8 4v62" />
      </>
    ),
  },
] as const;

export function DisciplineTiles() {
  return (
    <LiveBlock pausable>
      <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {disciplines.map(({ to, label, art }) => (
          <li key={to}>
            <Link to={to} className="discipline-tile">
              <svg viewBox="0 0 108 70" fill="none" aria-hidden="true">
                {art}
              </svg>
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </LiveBlock>
  );
}

/** Dreptunghiurile sunt în pixelii previzualizării de 960 × 679. */
const sheetRegions = [
  {
    title: "Plan",
    text: "Cazane, pompe, vas tampon și vas de expansiune pe traseele tur–retur",
    box: [8, 100, 606, 442],
  },
  {
    title: "Echipamente",
    text: "Cinci poziții, cu etichetă, descriere și cantitate",
    box: [637, 105, 298, 170],
  },
  {
    title: "Legendă",
    text: "Turul cu roșu, returul cu albastru, traseul orientativ punctat",
    box: [637, 285, 298, 115],
  },
  {
    title: "Note de proiect",
    text: "Dimensiunile camerei și ce trebuie verificat înainte de execuție",
    box: [637, 409, 298, 142],
  },
] as const;
const SHEET_W = 960;
const SHEET_H = 679;

function sheetTransform(region: number | null) {
  const target = region === null ? undefined : sheetRegions[region];
  if (!target) return "none";
  const [x, y, w, h] = target.box;
  const scale = Math.min(2.4, (SHEET_W * 0.92) / w, (SHEET_H * 0.92) / h);
  // Imaginea nu lasă margini goale când zona este lângă un colț.
  const shift = (center: number, size: number) =>
    Math.min(0, Math.max(size * (1 - scale), size / 2 - center * scale)) / size;
  const tx = shift(x + w / 2, SHEET_W) * 100;
  const ty = shift(y + h / 2, SHEET_H) * 100;
  return `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) scale(${scale.toFixed(3)})`;
}

export function SheetTour() {
  const { ref, inView } = useInView<HTMLElement>(0.5);
  const [region, setRegion] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!inView || !playing || prefersReducedMotion()) return;
    const timer = window.setTimeout(
      () =>
        setRegion((current) =>
          current === null ? 0 : current + 1 < sheetRegions.length ? current + 1 : null,
        ),
      region === null ? 1600 : 3600,
    );
    return () => window.clearTimeout(timer);
  }, [inView, playing, region]);

  return (
    <figure
      ref={ref}
      data-ui="home-evidence"
      className="min-w-0 overflow-hidden border border-border-strong bg-white"
    >
      <div className="sheet-tour__view">
        <div className="sheet-tour__sheet" style={{ transform: sheetTransform(region) }}>
          <img
            src="/resurse/nodbim-hvac-sample-sheet-2200.webp"
            alt="Previzualizare a mostrei HVAC: plan, tabel de echipamente, legendă și notă de proiect"
            width={SHEET_W}
            height={SHEET_H}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
          <svg
            className="sheet-tour__frames"
            viewBox={`0 0 ${SHEET_W} ${SHEET_H}`}
            aria-hidden="true"
          >
            {sheetRegions.map(({ title, box: [x, y, width, height] }, index) => (
              <rect
                key={title}
                x={x}
                y={y}
                width={width}
                height={height}
                data-active={region === index}
              />
            ))}
          </svg>
        </div>
      </div>
      <div className="grid sm:grid-cols-2">
        {sheetRegions.map(({ title, text }, index) => (
          <button
            key={title}
            type="button"
            className="sheet-tour__region"
            aria-pressed={region === index}
            onClick={() => {
              setPlaying(false);
              setRegion(region === index ? null : index);
            }}
          >
            <strong>{title}</strong>
            <span>{text}</span>
          </button>
        ))}
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-t border-border px-4 py-2 text-sm text-muted-foreground">
        Exemplu demonstrativ, cu date sintetice. Nu este proiect de client.
        <PauseButton
          playing={playing}
          onToggle={() => setPlaying((value) => !value)}
          pauseLabel="Oprește turul planșei"
          playLabel="Pornește turul planșei"
        />
      </figcaption>
    </figure>
  );
}

const flowNodes = [
  { label: "Cerere", Icon: Mail, x: 6, y: 6 },
  { label: "Ofertă", Icon: FileText, x: 304, y: 6 },
  { label: "Șantier · Dalux", Icon: Building2, x: 304, y: 238 },
  { label: "Factură", Icon: ReceiptText, x: 6, y: 238 },
] as const;

export function DigitalFlow() {
  return (
    <LiveBlock className="min-w-0 text-graphite-foreground" pausable>
      <svg
        className="digital-flow"
        viewBox="0 0 480 340"
        fill="none"
        role="img"
        aria-label="Flux digital: cerere, ofertă, șantier în Dalux și factură, legate prin n8n și AI"
      >
        <path className="digital-flow__track" d="M91 54h298v232H91" />
        <path
          className="digital-flow__spokes"
          d="M205 145 150 102M275 145l55-43M275 195l55 43M205 195l-55 43"
        />
        <path className="digital-flow__pulse" pathLength="100" d="M91 54h298v232H91" />
        <circle className="digital-flow__ring" cx="240" cy="170" r="48" />
        <circle className="digital-flow__hub" cx="240" cy="170" r="48" />
        <text className="digital-flow__hub-text" x="240" y="177" textAnchor="middle">
          n8n + AI
        </text>
        {flowNodes.map(({ label, Icon, x, y }, index) => (
          <g key={label}>
            <rect className="digital-flow__node" x={x} y={y} width="170" height="96" rx="6" />
            <rect
              className="digital-flow__lit"
              x={x}
              y={y}
              width="170"
              height="96"
              rx="6"
              style={{ animationDelay: `${index * 2}s` }}
            />
            <Icon x={x + 73} y={y + 18} width={24} height={24} color="#a9c4f5" />
            <text x={x + 85} y={y + 72} textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </LiveBlock>
  );
}
