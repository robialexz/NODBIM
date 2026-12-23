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

/* Fragmentele folosesc date din src/lib/demo-building.ts; textele repetă etichetele traseelor. */
const arrows = (points: readonly (readonly [number, number])[]) =>
  points.map(([x, y]) => `M${x - 3} ${y - 3}l4 3l-4 3`).join("");
const spread = (from: number, step: number, count: number) =>
  Array.from({ length: count }, (_, i) => from + i * step);

const disciplines = [
  {
    to: "/hvac",
    label: "Ventilare și climatizare",
    note: "Reducție de la 600 la 500 mm, racord Ø200, difuzor turbionar",
    art: (
      <>
        {/* Plan 1:13: canal 600 și 500 mm cu izolație, racord Ø200, ramură Ø160 */}
        <path className="art-insulation" d="M8 17h162l22 4h120M8 69h117M160 69h10l22-4h120" />
        <path className="art-duct" d="M8 20h162l22 4h120v38H192l-22 4H8z" />
        <path className="art-line" d="M170 20v46M192 24v38M60 20v46M250 24v38" />
        <path className="art-duct" d="M125 66h35l-10 12v52h85v12H60v-12h75V78z" />
        <path className="art-line" d="M135 78h15M135 104h15M135 130v12M150 130v12" />
        <path
          className="art-break"
          d="M8 14v23l-4 4 8 5-4 4v22M312 18v20l-4 4 8 5-4 4v18M60 124v8l-3 3 6 4-3 3v8"
        />
        <rect className="art-sheet" x="235" y="113" width="46" height="46" />
        <rect className="art-line" x="239" y="117" width="38" height="38" />
        <circle className="art-line" cx="258" cy="136" r="16" />
        <path
          className="art-line"
          d={spread(0, 45, 8)
            .map((deg) => {
              const a = (deg * Math.PI) / 180;
              const at = (r: number, turn: number) =>
                `${(258 + r * Math.cos(a + turn)).toFixed(1)} ${(136 + r * Math.sin(a + turn)).toFixed(1)}`;
              return `M${at(4, 0)}L${at(14, 0.5)}`;
            })
            .join("")}
        />
        <path className="art-flow art-air" d="M12 58h300M142 58v78h112M142 136H64" />
        <path
          className="art-air"
          d={arrows([
            [52, 58],
            [240, 58],
            [205, 136],
          ])}
        />
        <text x="16" y="40" className="is-on-duct">
          600×160 · 1400 m³/h
        </text>
        <text x="200" y="40" className="is-on-duct">
          500×160 · 1150
        </text>
        <text x="128" y="98" textAnchor="end">
          Ø200 · 250 m³/h
        </text>
        <text x="160" y="160">
          Ø160
        </text>
        <text x="258" y="176" textAnchor="middle">
          125 m³/h
        </text>
      </>
    ),
  },
  {
    to: "/instalatii-termice",
    label: "Instalații termice",
    note: "Circuite Ø16×2 tur și retur, de la distribuitor la radiatoare",
    art: (
      <>
        {/* Plan: perete exterior cu fereastră, radiatoare tip 22, circuite din distribuitor */}
        <path className="art-poche" d="M8 12h52v18H8zM132 12h56v18h-56zM260 12h52v18h-52z" />
        <path
          className="art-line"
          d="M60 12h72M60 18h72M60 24h72M60 30h72M188 12h72M188 18h72M188 24h72M188 30h72"
        />
        {[96, 224].map((x) => (
          <g key={x}>
            <rect className="art-sheet" x={x - 34} y="36" width="68" height="9" />
            <path
              className="art-line"
              d={spread(x - 30, 6, 11)
                .map((v) => `M${v} 36v9`)
                .join("")}
            />
          </g>
        ))}
        <path
          className="art-hot art-pipe"
          d="M156 154V96H124V45M171 154V84H252V45M186 154v-46h134M141 154v-34H8"
        />
        <path
          className="art-cold art-pipe"
          d="M161 154V91H129V45M176 154V89H257V45M191 154v-41h129M146 154v-39H8"
        />
        <path className="art-flow art-flow--light" d="M156 154V96H124V45M171 154V84H252V45" />
        <path className="art-flow art-flow--light" d="M129 45V91h32v63M257 45v44H176v65" />
        <rect className="art-sheet" x="110" y="154" width="112" height="16" />
        <path className="art-hot art-pipe" d="M114 159h104" />
        <path className="art-cold art-pipe" d="M114 165h104" />
        <path
          className="art-line"
          d={spread(126, 5, 17)
            .map((v) => `M${v} 151v6`)
            .join("")}
        />
        <text x="96" y="58" textAnchor="middle">
          R1 · 1000
        </text>
        <text x="216" y="58" textAnchor="middle">
          R2 · 1000
        </text>
        <text x="12" y="108">
          Ø16×2
        </text>
        <text x="230" y="166">
          DC-01
        </text>
        <text x="230" y="179">
          10 circuite
        </text>
      </>
    ),
  },
  {
    to: "/instalatii-sanitare",
    label: "Instalații sanitare și canalizare",
    note: "Perete tehnic cu WC suspendat, scurgere Ø110 la 2%",
    art: (
      <>
        {/* Vedere la scară pe peretele din ax D: coloana C1, două WC-uri, lavoar */}
        <path className="art-ground" d="M8 164h304" />
        <path className="art-frame" d="M88 164V52h50v112M178 164V52h50v112" />
        <path className="art-drain" d="M33 8h11v156H33zM44 140.5l161-3v11l-161 3z" />
        <path className="art-line" d="M30 24h17M30 28h17M205 139l73-1.4v5l-73 1.4M278 137.6V112" />
        <path className="art-cold art-pipe" d="M55 8v96h230V88M113 104V74M203 104V74" />
        <path className="art-hot art-pipe" d="M65 8v86h206v-6" />
        <path className="art-flow art-flow--light" d="M55 8v96h230V88" />
        <path className="art-flow art-flow--light" d="M65 8v86h206v-6" />
        {[113, 203].map((x) => (
          <g key={x}>
            <rect className="art-sheet" x={x - 12} y="56" width="24" height="16" rx="1.5" />
            <path className="art-line" d={`M${x} 56v16`} />
            <path className="art-sheet" d={`M${x - 18} 122h36v5q0 15-11 20h-14q-11-5-11-20z`} />
            <path className="art-line" d={`M${x - 18} 126h36`} />
          </g>
        ))}
        <path className="art-sheet" d="M250 79h56v5q-2 13-14 14h-28q-12-1-14-14z" />
        <path className="art-line" d="M278 79v-9h-7M278 98v14" />
        <text x="16" y="20" textAnchor="middle">
          C1
        </text>
        <text x="110" y="180">
          Ø110 · 2%
        </text>
        <path className="art-line" d="M104 176H72m6-3l-6 3 6 3" />
        <text x="74" y="30" className="is-hot">
          Ø20
        </text>
        <text x="74" y="44" className="is-cold">
          Ø25
        </text>
        <text x="278" y="62" textAnchor="middle">
          LV1
        </text>
      </>
    ),
  },
  {
    to: "/instalatii-electrice",
    label: "Instalații electrice",
    note: "Tablou TE-01, jgheab 200×60 și circuitul de iluminat al unui birou",
    art: (
      <>
        {/* Plan de iluminat: jgheabul de pe hol și corpurile 600 × 600 din birou */}
        <path className="art-line" d="M34 34h278M34 46h278" />
        <path
          className="art-line"
          d={spread(46, 12, 22)
            .map((x) => `M${x} 34v12`)
            .join("")}
        />
        <rect className="art-sheet" x="10" y="10" width="24" height="38" />
        <path className="art-solid" d="M10 48V10h24z" />
        <path className="art-poche" d="M62 60h18v7H62zM106 60h206v7H106zM62 67h7v115h-7z" />
        <path className="art-line" d="M80 63.500v26a26 26 0 0 0 26-26" />
        <path
          className="art-wire"
          d="M34 40h84v32q4 14 0 26M118 98q42-18 76 0M194 98q42-18 76 0M118 98q-16 26 0 52M118 150q42-18 76 0M194 150q42-18 76 0"
        />
        <path
          className="art-flow art-current"
          d="M34 40h84v32q4 14 0 26M118 98q42-18 76 0M194 98q42-18 76 0M118 98q-16 26 0 52M118 150q42-18 76 0M194 150q42-18 76 0"
        />
        {[98, 150].flatMap((y) =>
          [118, 194, 270].map((x) => (
            <g key={`${x}-${y}`} className="art-lamp">
              <rect x={x - 12} y={y - 12} width="24" height="24" />
              <path d={`M${x - 12} ${y - 12}l24 24m0-24l-24 24`} />
            </g>
          )),
        )}
        <text x="42" y="24">
          TE-01
        </text>
        <text x="312" y="26" textAnchor="end">
          Jgheab 200×60
        </text>
        <text x="194" y="182" textAnchor="middle">
          Circuit iluminat · 6 corpuri
        </text>
      </>
    ),
  },
  {
    to: "/instalatii-stingere-incendiu",
    label: "Stingere incendiu",
    note: "Ramură DN25 peste canal, capete pendente la 3 m",
    art: (
      <>
        {/* Secțiune 1:14 prin biroul 2.01, la y = 4050: placă +3,50, tavan +2,60 */}
        <path className="art-poche" d="M8 14h304v14H8z" />
        <path className="art-line" d="M70 28v22M160 28v22M250 28v22" />
        <path
          className="art-line"
          d="M66 50a4 4 0 0 0 8 0M156 50a4 4 0 0 0 8 0M246 50a4 4 0 0 0 8 0"
        />
        <circle className="art-duct" cx="115" cy="78" r="7.5" />
        <path className="art-line" d="M110 73l10 10m0-10l-10 10M107 78V28M123 78V28" />
        <path className="art-fire art-main" d="M260 93V52H50v41" />
        <circle className="art-solid-fire" cx="260" cy="52" r="4" />
        <path className="art-flow art-flow--light" d="M260 52H50v41M260 52v41" />
        <path className="art-line" d="M8 93h36M56 93h198M266 93h46M8 97h36M56 97h198M266 97h46" />
        <path className="art-lamp" d="M132 93h46v5h-46z" />
        {[50, 260].map((x) => (
          <g key={x}>
            <path
              className="art-solid-fire"
              d={`M${x - 6} 93h12v3h-12zM${x - 2} 96h4v5h-4zM${x - 6} 103h12v1.500h-12z`}
            />
            <path
              className="art-spray"
              d={`M${x - 5} 107q-24 4-34 26M${x - 2} 107q-10 8-13 26M${x + 2} 107q10 8 13 26M${x + 5} 107q24 4 34 26`}
            />
          </g>
        ))}
        <path className="art-dim" d="M50 140v20M260 140v20M50 155h210M47 158l6-6M257 158l6-6" />
        <text x="155" y="150" textAnchor="middle">
          3000
        </text>
        <text x="172" y="45">
          DN25 · +3,15
        </text>
        <text x="130" y="82">
          Ø200
        </text>
        <text x="312" y="88" textAnchor="end">
          +2,60
        </text>
      </>
    ),
  },
  {
    to: "/pdf-in-dwg",
    label: "Redesenare PDF în DWG",
    note: "Scanarea strâmbă devine plan cotat, pe layere",
    art: (
      <>
        {/* Biroul 2.02 la scară: scanarea dedesubt, desenul curat deasupra */}
        <g className="art-rough" transform="rotate(-2.5 160 92)">
          <path d="M91 29l13-1M124 27l105 1-1 126-138-1 1-124M96 34l1 112 128 1V33M104 32l1 20q18-2 19-21M107 147v7M147 146v8M173 147v7M213 146v8" />
          <path d="M140 80l38 1M144 93l28-1M93 16l134-2M92 10l2 9M226 9l2 9M66 31l1 118M61 30h10M61 150h10" />
        </g>
        <g className="art-clean">
          <rect className="art-page" x="0" y="0" width="320" height="190" />
          <path
            className="art-poche"
            d="M91.8 28.3h11.7v3.4h-8.3v115h11.6v6.6h-15zM123.5 28.3h104.7v125h-14.8v-6.6h11.4v-115H123.5zM146.8 146.7h26.6v6.6h-26.6z"
          />
          <path
            className="art-line"
            d="M106.8 146.7h40m-40 3.3h40m-40 3.3h40M173.4 146.7h40m-40 3.3h40m-40 3.3h40M103.5 31.7v20a20 20 0 0 0 20-20"
          />
          <path
            className="art-dim"
            d="M93.5 26V11M226.5 26V11M93.5 16h133M90.5 19l6-6M223.5 19l6-6M88 30H61M88 150H61M66 30v120M63 33l6-6M63 153l6-6M93.5 157v12M226.5 157v12"
          />
          <text x="160" y="12" textAnchor="middle">
            6000
          </text>
          <text x="61" y="90" textAnchor="middle" transform="rotate(-90 61 90)">
            5400
          </text>
          <text x="160" y="86" textAnchor="middle">
            2.02 Birou
          </text>
          <text x="160" y="100" textAnchor="middle">
            30,3 m²
          </text>
          {[
            { name: "2", x: 93.5 },
            { name: "3", x: 226.5 },
          ].map(({ name, x }) => (
            <g key={name}>
              <circle className="art-sheet" cx={x} cy="177.5" r="8.5" />
              <text x={x} y="181.5" textAnchor="middle">
                {name}
              </text>
            </g>
          ))}
        </g>
        <path className="art-scan" d="M0 0v190" />
      </>
    ),
  },
] as const;

export function DisciplineTiles() {
  return (
    <LiveBlock pausable>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {disciplines.map(({ to, label, note, art }) => (
          <li key={to}>
            <Link to={to} className="discipline-tile">
              <svg viewBox="0 0 320 190" fill="none" aria-hidden="true">
                {art}
              </svg>
              <span className="discipline-tile__text">
                <strong>{label}</strong>
                <span>{note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </LiveBlock>
  );
}

/** Dreptunghiurile sunt în pixelii planșei HV-01 de 2400 × 1697. */
const sheetRegions = [
  {
    title: "Trasee pe plan",
    text: "Dimensiune, debit și cotă inferioară pe fiecare tronson, cu sensul aerului",
    box: [225, 540, 800, 250],
  },
  {
    title: "Tabel de canale",
    text: "Debit, viteză și lungime pe secțiuni: 600×160 la 1400 m³/h înseamnă 4,05 m/s",
    box: [1698, 395, 655, 362],
  },
  {
    title: "Legendă",
    text: "Introducere, evacuare, guri de aer, canale verticale și grinda de deasupra",
    box: [1698, 52, 655, 160],
  },
  {
    title: "Indicator",
    text: "Cod HV-01, scara 1:50, format A2 și loc pentru proiectantul de specialitate",
    box: [1685, 1385, 682, 276],
  },
] as const;
const SHEET_W = 2400;
const SHEET_H = 1697;

function sheetTransform(region: number | null) {
  const target = region === null ? undefined : sheetRegions[region];
  if (!target) return "none";
  const [x, y, w, h] = target.box;
  const scale = Math.min(3.4, (SHEET_W * 0.92) / w, (SHEET_H * 0.92) / h);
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
            src="/resurse/plansa-hv-01-ro-2400.webp"
            alt="Planșa HV-01, ventilare etaj 2: plan 1:50 cu canale și debite, două secțiuni, legendă, tabele și indicator"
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
        Mostră demonstrativă pentru o clădire fictivă. Nu este proiect de client.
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
