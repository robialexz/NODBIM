import {
  airVelocity,
  allRuns,
  beamClearance,
  columns,
  ductInsulation,
  levels,
  resolvedTrunk,
  runBoxes,
  type Box,
} from "./demo-building";

/** Limitele cursorului, în mm. */
export const heightRange = { min: 120, max: 300, step: 10 } as const;
/** Debitul total al etajului: situația cea mai grea pentru canalul principal. */
export const trunkFlow = 1400;
/** Sub această rezervă, toleranțele de montaj nu mai au loc. */
const minSpare = 20;
/** Câte o tijă de suport de fiecare canal, la 40 mm de fața lui. */
const minSideGap = 80;

/** Gabaritul unui segment din clădirea demonstrativă. */
export function runBox(id: string, segment = 0): Box {
  const run = allRuns.find((candidate) => candidate.id === id);
  const box = run && runBoxes(run)[segment];
  if (!box) throw new Error(`Segment inexistent: ${id}[${segment}]`);
  return box;
}

const column = columns.find(({ id }) => id === "S B2");
if (!column) throw new Error("Stâlpul B2 lipsește");
/** Fața stâlpului B2 spre hol. */
export const columnFace = column.max[1];
/** Canalul se lățește dinspre stâlp spre canalul de evacuare; 20 mm rămân până la stâlp. */
export const trunkFace = columnFace + 20;
/** Primul racord Ø200 care traversează holul între axele 2 și 3. */
export const crossing = runBox("VE-12", 1);

/** Lățimea care păstrează aria canalului 600 × 160, rotunjită la 50 mm. */
export const widthFor = (height: number) =>
  Math.round((resolvedTrunk.w * resolvedTrunk.h) / height / 50) * 50;

type TrunkStatus = "clash" | "wide" | "tight" | "ok";

export function checkTrunk(height: number) {
  const width = widthFor(height);
  const { available, required, spare } = beamClearance(height);
  const sideGap = runBox("VE-02").min[1] - (trunkFace + width + 2 * ductInsulation);
  const status: TrunkStatus =
    spare < 0 ? "clash" : sideGap < minSideGap ? "wide" : spare < minSpare ? "tight" : "ok";
  const availableBetween = crossing.min[2] - levels.ceiling - levels.ceilingBuildUp;
  return {
    height,
    width,
    velocity: airVelocity({ size: { w: width, h: height }, flow: trunkFlow }),
    available,
    required,
    spare,
    sideGap,
    minSideGap,
    status,
    availableBetween,
    spareBetween: availableBetween - required,
  };
}
export type TrunkCheck = ReturnType<typeof checkTrunk>;
