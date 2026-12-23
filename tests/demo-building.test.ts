import { expect, test } from "bun:test";
import {
  airVelocity,
  allRuns,
  beamClearance,
  findClashes,
  originalTrunk,
  resolvedTrunk,
  returnRuns,
  rooms,
  runBoxes,
  supplyRuns,
  terminals,
  levels,
} from "../src/lib/demo-building";

test("the demo building has no clashes between systems or with the structure", () => {
  expect(findClashes()).toEqual([]);
});
test("the taller original duct does clash with the beams", () => {
  const taller = allRuns.map((run) =>
    run.id === "VI-02" ? { ...run, size: { ...originalTrunk } } : run,
  );
  expect(findClashes(taller)).toContainEqual(["VI-02", "G 2"]);
  expect(beamClearance(originalTrunk.h).spare).toBeLessThan(0);
  expect(beamClearance(resolvedTrunk.h).spare).toBeGreaterThan(0);
});
test("air flows balance and velocities stay plausible", () => {
  const sum = (key: "supply" | "extract") =>
    rooms.reduce((total, room) => total + (room[key] ?? 0), 0);
  expect(sum("supply")).toBe(1400);
  expect(sum("extract")).toBe(1400);
  for (const kind of ["diffuser", "grille", "valve"] as const)
    for (const room of rooms) {
      const served = terminals.filter((t) => t.kind === kind && t.room === room.id);
      const total = served.reduce((flow, t) => flow + (t.flow ?? 0), 0);
      if (served.length)
        expect(total).toBe((kind === "diffuser" ? room.supply : room.extract) ?? 0);
    }
  for (const run of [...supplyRuns, ...returnRuns]) {
    expect(airVelocity(run)).toBeGreaterThan(1.5);
    expect(airVelocity(run)).toBeLessThan(4.5);
  }
});
test("runs are axis-parallel (drains keep their fall) and stay above the ceiling line", () => {
  for (const run of allRuns)
    run.points.slice(1).forEach((b, i) => {
      const a = run.points[i];
      const moved = [0, 1, 2].filter((axis) => a[axis] !== b[axis]);
      expect({ id: run.id, moved: moved.length }).toEqual({
        id: run.id,
        moved: run.system === "drain" && moved.length === 2 ? 2 : 1,
      });
    });
  for (const run of [supplyRuns[1], returnRuns[1]])
    for (const box of runBoxes(run))
      expect(box.min[2]).toBeGreaterThanOrEqual(levels.ceiling + levels.ceilingBuildUp + 40);
});
test("sprinkler heads keep EN 12845 ordinary-hazard spacing", () => {
  const heads = terminals.filter((t) => t.kind === "sprinklerHead");
  expect(heads).toHaveLength(29);
  for (const room of rooms) {
    const inRoom = heads.filter((head) => head.room === room.id);
    const area = ((room.x[1] - room.x[0]) * (room.y[1] - room.y[0])) / 1e6;
    expect(area / inRoom.length).toBeLessThanOrEqual(12);
  }
});
